#!/usr/bin/env python3
"""Generate an AI-narrated lecture video for one week, fully offline.

Pipeline (no API keys, no network calls, no system package installs beyond
pip): parses that week's "## Slide outline with speaker notes" section from
course/lectures/week-NN.md into slides, renders each slide as a PNG with
Pillow, synthesizes narration per slide with pyttsx3 (the OS's built-in TTS
engine), and assembles slides + narration into an MP4 with moviepy (using
the ffmpeg binary bundled by imageio-ffmpeg -- no system ffmpeg install).

Usage:
  python3 scripts/video/lecture_video.py 1a            # a lecture id: reads course/lectures/scripts/week-01-a-scenes.json
  python3 scripts/video/lecture_video.py 1a --dry-run  # list the scenes and runtime, make nothing
  python3 scripts/video/lecture_video.py 1             # legacy: the old one-per-week slide outline (course/legacy/lectures)

A lecture id writes media/week-01/week-01-a-lecture.mp4 (plus slide PNGs and narration audio next to it).
The site build picks that exact file up and swaps the "Video coming soon" panel for a player, so a
finished video exported from HeyGen or another tool just needs to be saved under the same name.
This offline path is a fast draft with slide cards and system text-to-speech, not the final video.
"""
import os
import re
import sys

from PIL import Image, ImageDraw, ImageFont
import pyttsx3
from moviepy import ImageClip, AudioFileClip, concatenate_videoclips

# REPO is the repository root (two folders above this file); COURSE holds the course source files.
REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
COURSE = os.path.join(REPO, "course")

# Video frame size in pixels (720p, 16:9).
WIDTH, HEIGHT = 1280, 720
# Slide colours as (red, green, blue). They copy the site's dark-theme CSS variables so the video matches the website.
BG = (15, 20, 26)            # matches docs/assets/style.css --ground (dark mode)
INK = (232, 237, 244)        # matches --ink (dark mode)
INK_SOFT = (186, 197, 209)   # matches --ink-soft (dark mode)
ACCENT = (91, 155, 255)      # matches --accent (dark mode)
MUTED = (132, 146, 161)      # matches --muted (dark mode)

# Slide outline parsing (legacy per-week format): the heading that starts the slide list, a '### N. Title' slide heading, and a '- bullet' line.
SECTION_HEADER = "## Slide outline with speaker notes"
SLIDE_RE = re.compile(r"^###\s+(\d+)\.\s*(.+)$")
BULLET_RE = re.compile(r"^\s*-\s+(.+)$")

# Font files to try, in order, for macOS, Linux and Windows. The first one that exists is used;
# otherwise Pillow's built-in default font is the fallback (see _load_font).
FONT_CANDIDATES_TITLE = [
    "/System/Library/Fonts/Supplemental/Georgia Bold.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf",
    "C:\\Windows\\Fonts\\georgiab.ttf",
]
FONT_CANDIDATES_BODY = [
    "/System/Library/Fonts/Supplemental/Arial.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    "C:\\Windows\\Fonts\\arial.ttf",
]


def _load_font(candidates, size):
    """Return a Pillow font of the given size from the first path in candidates that exists, or the default font if none do."""
    for path in candidates:
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def parse_slides(md_text):
    """Return [{"number", "title", "bullets": [str, ...]}, ...] parsed from
    the "## Slide outline with speaker notes" section of a lecture's markdown.
    """
    # Find the line after the section heading; the slide list runs from there to the next '---' divider.
    lines = md_text.split("\n")
    start = None
    for i, line in enumerate(lines):
        if line.strip() == SECTION_HEADER:
            start = i + 1
            break
    if start is None:
        raise ValueError("no 'Slide outline with speaker notes' section found")

    slides = []
    current = None
    for line in lines[start:]:
        if line.strip() == "---":
            break
        # A new slide heading closes the previous slide and starts a new one; bullets attach to the current slide.
        m = SLIDE_RE.match(line.strip())
        if m:
            if current:
                slides.append(current)
            current = {"number": int(m.group(1)), "title": m.group(2).strip(), "bullets": []}
            continue
        bm = BULLET_RE.match(line)
        if bm and current is not None:
            current["bullets"].append(bm.group(1).strip())
    if current:
        slides.append(current)
    return slides


def clean_for_narration(text):
    """Strip markdown emphasis/bold/code markers so TTS doesn't read symbols aloud."""
    text = re.sub(r"\*\*(.+?)\*\*", r"\1", text)
    text = re.sub(r"\*(.+?)\*", r"\1", text)
    text = re.sub(r"`(.+?)`", r"\1", text)
    text = text.replace("\u201c", '"').replace("\u201d", '"').replace("\u2019", "'")
    return text


def wrap_text(draw, text, font, max_width):
    """Break text into lines that each fit within max_width pixels when drawn with font. Returns a list of strings.

    draw is a Pillow ImageDraw used only to measure text width.
    """
    words = text.split()
    lines, cur = [], ""
    for w in words:
        trial = (cur + " " + w).strip()
        if draw.textlength(trial, font=font) <= max_width:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


# Font sizes tried from largest to smallest. CONTENT_BOTTOM is the lowest y position bullet text may reach.
TITLE_SIZE_CANDIDATES = [50, 44, 38, 34]
BODY_SIZE_CANDIDATES = [32, 28, 24, 20, 17]
CONTENT_BOTTOM = HEIGHT - 90  # leaves room for the footer bar


def _fits(draw, bullets, font, line_height, max_width, max_height):
    """Return True if the wrapped bullets, drawn with this font and line height, fit within max_height pixels.

    A half line of extra space is counted after each bullet.
    """
    y = 0
    for bullet in bullets:
        clean = clean_for_narration(bullet)
        for _ in wrap_text(draw, "\u2022  " + clean, font, max_width):
            y += line_height
        y += line_height // 2
    return y <= max_height


def render_slide(slide, week_num, week_topic, total_slides, out_path):
    """Draw one 1280x720 slide as a PNG file.

    Inputs: slide (dict with number, title, bullets), week_num and week_topic (shown in the footer),
    total_slides (for the 'n / total' counter) and out_path (where to save the image).
    """
    img = Image.new("RGB", (WIDTH, HEIGHT), BG)
    draw = ImageDraw.Draw(img)
    footer_font = _load_font(FONT_CANDIDATES_BODY, 20)

    # Left and right margin in pixels; text is wrapped to the remaining width.
    margin = 80
    max_width = WIDTH - 2 * margin

    # Pick the largest title size that fits on one line; if even the
    # smallest candidate doesn't, wrap to two lines rather than truncate.
    title_font = None
    title_lines = None
    for size in TITLE_SIZE_CANDIDATES:
        candidate = _load_font(FONT_CANDIDATES_TITLE, size)
        wrapped = wrap_text(draw, slide["title"], candidate, max_width)
        if len(wrapped) == 1:
            title_font, title_lines = candidate, wrapped
            break
    if title_font is None:
        title_font = _load_font(FONT_CANDIDATES_TITLE, TITLE_SIZE_CANDIDATES[-1])
        title_lines = wrap_text(draw, slide["title"], title_font, max_width)[:2]

    # Line height is 115% of the font size. The accent rule is drawn under the title, then the bullets start 50 px below it.
    title_line_height = int(title_font.size * 1.15)
    for i, line in enumerate(title_lines):
        draw.text((margin, 60 + i * title_line_height), line, font=title_font, fill=INK)
    rule_y = 60 + len(title_lines) * title_line_height + 30
    draw.line([(margin, rule_y), (WIDTH - margin, rule_y)], fill=ACCENT, width=3)

    # Pick the largest body size whose wrapped bullets fit between the title
    # rule and the footer; fall back to the smallest candidate if even that
    # overflows (a very dense slide), rather than silently overlapping text.
    content_top = rule_y + 50
    max_height = CONTENT_BOTTOM - content_top
    chosen_font = None
    chosen_line_height = None
    for size in BODY_SIZE_CANDIDATES:
        font = _load_font(FONT_CANDIDATES_BODY, size)
        # Body line height is 145% of the font size, for readability.
        line_height = int(size * 1.45)
        if _fits(draw, slide["bullets"], font, line_height, max_width, max_height):
            chosen_font, chosen_line_height = font, line_height
            break
    if chosen_font is None:
        chosen_font = _load_font(FONT_CANDIDATES_BODY, BODY_SIZE_CANDIDATES[-1])
        chosen_line_height = int(BODY_SIZE_CANDIDATES[-1] * 1.45)

    y = content_top
    for bullet in slide["bullets"]:
        clean = clean_for_narration(bullet)
        for line in wrap_text(draw, "\u2022  " + clean, chosen_font, max_width):
            draw.text((margin, y), line, font=chosen_font, fill=INK_SOFT)
            y += chosen_line_height
        y += chosen_line_height // 2

    # Footer: course and week on the left, slide counter on the right (110 px in from the right margin).
    footer = f"IST 420 \u00b7 Systems Analysis and Design \u2014 Week {week_num}: {week_topic}"
    draw.text((margin, HEIGHT - 60), footer, font=footer_font, fill=MUTED)
    draw.text((WIDTH - margin - 110, HEIGHT - 60), f"{slide['number']} / {total_slides}", font=footer_font, fill=MUTED)

    img.save(out_path)


def narrate(text, out_path, rate=175):
    """Convert text to speech and save it as an audio file at out_path using the operating system's built-in voice (pyttsx3).

    rate is the speaking speed in words per minute.
    """
    engine = pyttsx3.init()
    engine.setProperty("rate", rate)
    engine.save_to_file(text, out_path)
    engine.runAndWait()


def build_week_video(week_num):
    """Build the legacy one-video-per-week lecture from its slide outline.

    Renders a PNG and a narration audio file for each slide, joins them into week-NN-lecture.mp4 under
    media/, and returns the video path. Prefers the file in course/legacy/lectures when it exists.
    """
    num = f"{week_num:02d}"
    md_path = os.path.join(COURSE, "legacy", "lectures", f"week-{num}.md")
    if not os.path.exists(md_path):
        md_path = os.path.join(COURSE, "lectures", f"week-{num}.md")
    with open(md_path, encoding="utf-8") as f:
        md_text = f.read()

    first_line = md_text.split("\n", 1)[0]
    # The first line looks like '# Week 3, Topic' with a long dash or hyphen as the separator; capture the topic for the slide footer.
    m = re.match(r"^#\s+Week\s+\d+\s+[\u2014-]\s+(.+?)\s*$", first_line)
    week_topic = m.group(1) if m else ""

    slides = parse_slides(md_text)
    out_dir = os.path.join(REPO, "media", f"week-{num}")
    slides_dir = os.path.join(out_dir, "slides")
    audio_dir = os.path.join(out_dir, "audio")
    os.makedirs(slides_dir, exist_ok=True)
    os.makedirs(audio_dir, exist_ok=True)

    clips = []
    for slide in slides:
        n = slide["number"]
        img_path = os.path.join(slides_dir, f"slide-{n:02d}.png")
        audio_path = os.path.join(audio_dir, f"slide-{n:02d}.aiff")

        render_slide(slide, week_num, week_topic, len(slides), img_path)

        # Narration is the slide title followed by its bullets, with markdown symbols removed.
        narration = slide["title"] + ". " + " ".join(clean_for_narration(b) for b in slide["bullets"])
        narrate(narration, audio_path)

        audio_clip = AudioFileClip(audio_path)
        # Each slide is shown for the length of its narration plus half a second, with the narration as its sound track.
        image_clip = ImageClip(img_path).with_duration(audio_clip.duration + 0.5).with_audio(audio_clip)
        clips.append(image_clip)
        print(f"slide {n:02d}: {slide['title']!r} ({audio_clip.duration:.1f}s)")

    # Join all slide clips into one video, then encode as H.264 video with AAC audio at 24 frames per second.
    final = concatenate_videoclips(clips, method="compose")
    video_path = os.path.join(out_dir, f"week-{num}-lecture.mp4")
    final.write_videofile(video_path, fps=24, codec="libx264", audio_codec="aac", logger=None)
    for c in clips:
        c.close()
    final.close()
    print(f"wrote {os.path.relpath(video_path, REPO)}")
    return video_path


def build_lecture_video(lec_id, dry_run=False):
    """One video per lecture, from the scenes JSON that scripts/site/script_tools.py writes."""
    import json
    # A lecture id is the week number plus A or B, for example '4b' means week 4 lecture B.
    m = re.fullmatch(r"(\d+)([ab])", lec_id.lower())
    if not m:
        raise SystemExit(f"lecture id must look like 4b (got {lec_id!r})")
    wk, letter = int(m.group(1)), m.group(2)
    page = f"week-{wk:02d}-{letter}"
    path = os.path.join(COURSE, "lectures", "scripts", f"{page}-scenes.json")
    if not os.path.exists(path):
        raise SystemExit(f"{path} not found; run scripts/site/script_tools.py {lec_id} first")
    with open(path, encoding="utf-8") as f:
        data = json.load(f)
    scenes = data["scenes"]
    total = sum(sc["duration_sec"] for sc in scenes)
    print(f"{page}: {len(scenes)} scenes, {data['words']} words, about {total / 60:.1f} min")
    # Dry run: print a schedule of the scenes and stop without making any files.
    if dry_run:
        for sc in scenes:
            tag = " (silent pause %ds)" % sc["pause_sec"] if sc.get("pause_sec") else ""
            print(f"  scene {sc['scene']:>3} [{sc['visual_type']}] {sc['duration_sec']:>5.0f}s  {sc['segment_title'][:50]}{tag}")
        return None

    out_dir = os.path.join(REPO, "media", f"week-{wk:02d}", page)
    slides_dir = os.path.join(out_dir, "slides")
    audio_dir = os.path.join(out_dir, "audio")
    os.makedirs(slides_dir, exist_ok=True)
    os.makedirs(audio_dir, exist_ok=True)
    clips = []
    for sc in scenes:
        n = sc["scene"]
        # A pause scene shows the question and a countdown; other scenes show a short version of the visual description
        # (at most 260 characters) because the offline draft has no real artwork.
        if sc.get("question"):
            bullets = [sc["question"], f"Pause and try. Countdown: {sc['pause_sec']} seconds."]
        else:
            bullets = [sc["visual"][:260]]
        slide = {"number": n, "title": sc["segment_title"], "bullets": bullets}
        img_path = os.path.join(slides_dir, f"scene-{n:03d}.png")
        audio_path = os.path.join(audio_dir, f"scene-{n:03d}.aiff")
        render_slide(slide, wk, data["title"], len(scenes), img_path)
        narrate(sc["narration"], audio_path)
        audio = AudioFileClip(audio_path)
        # Silent time after the narration: the scene's pause length, or 0.4 seconds of breathing room.
        extra = sc.get("pause_sec") or 0.4
        clips.append(ImageClip(img_path).with_duration(audio.duration + extra).with_audio(audio))
        print(f"scene {n:03d}: {audio.duration:.1f}s + {extra}s")
    # Same assembly as in build_week_video: join the scene clips and encode the MP4.
    final = concatenate_videoclips(clips, method="compose")
    video_path = os.path.join(REPO, "media", f"week-{wk:02d}", f"{page}-lecture.mp4")
    final.write_videofile(video_path, fps=24, codec="libx264", audio_codec="aac", logger=None)
    for c in clips:
        c.close()
    final.close()
    print(f"wrote {os.path.relpath(video_path, REPO)}")
    return video_path


# Command line: exactly one non-flag argument is required. A lecture id like 4b (or 4B) builds a single lecture; a plain number builds the legacy week video.
if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if len(args) != 1:
        print(__doc__)
        sys.exit(1)
    if re.fullmatch(r"\d+[abAB]", args[0]):
        build_lecture_video(args[0], dry_run="--dry-run" in sys.argv)
    else:
        build_week_video(int(args[0]))
