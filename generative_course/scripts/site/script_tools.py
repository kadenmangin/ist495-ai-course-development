#!/usr/bin/env python3
"""Parse, check and expand lecture scripts.

A lecture script is hand-written markdown in course/lectures/scripts/
(week-NN-a-script.md). This tool is the part of the build that:

  * parses it into segments and scenes,
  * computes word counts, scene timestamps and total runtime (so nobody
    hand-types them),
  * checks every rule in course/AUTHORING.md (scene length, structure,
    narration hygiene, visual variety, motion cues, word budget),
  * with fixing on (the default) rewrites the header (WORDS, RUNTIME), each
    scene heading and the CHAPTER LIST section so they match the computed values,
  * writes the generated companions next to the script:
      week-NN-a-scenes.json   (data for an agent or HeyGen-style workflow)
      week-NN-a-narration.txt (narration only, one scene per paragraph)
    and a placeholder caption file media/week-NN/week-NN-a.vtt.

Usage:
  python3 scripts/site/script_tools.py            # check + regenerate all scripts that exist
  python3 scripts/site/script_tools.py 1a 4b      # only these lectures
  python3 scripts/site/script_tools.py --no-fix   # check only, do not rewrite files
"""
import json
import os
import re
import sys

# Allow 'plan' and 'common' to be imported when this file is run directly as a script.
sys.path.insert(0, os.path.dirname(__file__))
import plan  # noqa: E402
from common import EM_DASH, MEDIA, SCRIPTS_DIR, read, write  # noqa: E402

# Field labels that may appear inside a scene (the label is followed by a colon), and the subset every scene must fill in.
FIELDS = ["VISUAL", "MOTION", "AVATAR", "CAPTION NOTES", "NARRATION", "TRANSITION",
          "ROLE", "PAUSE", "QUESTION", "REVEAL"]
REQUIRED = ["VISUAL", "MOTION", "AVATAR", "CAPTION NOTES", "NARRATION", "TRANSITION"]
# FIELD_RE matches a line beginning with one of the field labels and captures the label and the text after it.
FIELD_RE = re.compile(r"^(%s):\s?(.*)$" % "|".join(re.escape(f) for f in FIELDS))
# SEGMENT_RE: a segment heading such as '## SEGMENT 3 [content]: Title' (captures number, kind, title).
SEGMENT_RE = re.compile(r"^##\s+SEGMENT\s+(\d+)\s*\[([a-z-]+)\]\s*:\s*(.+?)\s*$")
# SCENE_RE: a scene heading such as '### Scene 7 ...'. SECTION_RE: an upper-case section heading
# (for example '## CHAPTER LIST') for the trailing inventory sections.
SCENE_RE = re.compile(r"^###\s+Scene\s+(\d+)\b.*$", re.I)
SECTION_RE = re.compile(r"^##\s+([A-Z][A-Z \-&]+)\s*$")
# VISUAL_TYPE_RE reads the leading [type] tag of a VISUAL field.
# MOTION_CUE_RE finds motion cues written as: on "phrase" (straight or curly quotes).
VISUAL_TYPE_RE = re.compile(r"^\[([a-z-]+)\]\s*")
MOTION_CUE_RE = re.compile(r"\bon\s+[\"“‘']")

# Allowed visual type tags, and the allowed kinds of segment in a lecture script, in their expected roles.
VISUAL_TYPES = {"slide", "diagram-build", "side-by-side", "whiteboard", "flow-animation",
                "screen-recording", "chart", "timeline", "pause-card", "avatar-only"}
SEGMENT_KINDS = ["cold-open", "objectives", "content", "pause", "example", "mistakes", "summary"]

# The authoring rules from course/AUTHORING.md as numbers. Ranges are (min, max).
# scene_sec / recap_sec: seconds of narration per scene (a recap is shorter). scene_chars: max narration
# characters per scene. pause_sec: length of the silent pause in a pause scene. words and runtime_min:
# total narration words and total minutes for a lecture. segment_sec: allowed duration per segment kind.
LIMITS = {
    "scene_sec": (45, 120),
    "recap_sec": (12, 30),
    "scene_chars": 1200,
    "pause_sec": (90, 150),
    "pause_narration_words": 80,
    "words": (7500, 8500),
    "runtime_min": (57, 63),
    "content_segments": (5, 7),
    "segment_sec": {
        "cold-open": (50, 100),
        "objectives": (35, 65),
        "content": (240, 660),
        "example": (300, 660),
        "mistakes": (120, 270),
        "summary": (90, 210),
    },
    "visual_types_min": 4,
    "motion_cues_per_segment": 3,
}


def script_path(page):
    """Return the path of the hand-written script markdown for a lecture page name (for example 'week-02-a')."""
    return os.path.join(SCRIPTS_DIR, f"{page}-script.md")


def out_path(page, suffix):
    """Return the path of a generated companion file (suffix such as 'scenes.json') next to the script."""
    return os.path.join(SCRIPTS_DIR, f"{page}-{suffix}")


def fmt_time(sec):
    """Format seconds as mm:ss, rounded to the nearest second."""
    sec = int(round(sec))
    return f"{sec // 60:02d}:{sec % 60:02d}"


# ----------------------------------------------------------------- parse ---
def parse(text):
    """Return dict(header, segments, onscreen, assets, lines)."""
    lines = text.split("\n")
    header = {}
    segments = []
    cur_seg = None
    cur_scene = None
    cur_field = None
    section = None
    # The three trailing sections whose bullet lists are collected instead of being parsed as scenes.
    sections = {"ON-SCREEN TEXT INVENTORY": [], "ASSETS NEEDED": [], "CHAPTER LIST": []}

    # One pass over the script, tracking which segment, scene and field we are currently inside.
    for i, line in enumerate(lines):
        s = line.rstrip()
        # The first line '# Title' is the lecture title.
        if i == 0 and s.startswith("# "):
            header["title"] = s[2:].strip()
            continue
        # Header lines before the first segment. The line numbers are remembered so rewrite() can update them in place.
        m = re.match(r"^(STATUS|WORDS|RUNTIME):\s*(.*)$", s)
        if m and cur_seg is None and section is None:
            header[m.group(1).lower()] = m.group(2).strip()
            header["_line_" + m.group(1).lower()] = i
            continue
        sm = SEGMENT_RE.match(s)
        if sm:
            cur_seg = {"n": int(sm.group(1)), "kind": sm.group(2), "title": sm.group(3),
                       "scenes": [], "line": i}
            segments.append(cur_seg)
            cur_scene = None
            cur_field = None
            section = None
            continue
        sec = SECTION_RE.match(s)
        if sec and sec.group(1).strip() in sections:
            section = sec.group(1).strip()
            cur_scene = None
            cur_field = None
            header["_line_section_" + section] = i
            continue
        # Lines under an inventory section heading are just collected as text.
        if section:
            sections[section].append(s)
            continue
        sc = SCENE_RE.match(s)
        if sc and cur_seg is not None:
            cur_scene = {"n": int(sc.group(1)), "fields": {}, "line": i}
            cur_seg["scenes"].append(cur_scene)
            cur_field = None
            continue
        if cur_scene is not None:
            fm = FIELD_RE.match(s)
            if fm:
                cur_field = fm.group(1)
                cur_scene["fields"][cur_field] = fm.group(2)
                continue
            # A non-empty line that is not a new field continues the previous field (narration often wraps over several lines).
            if cur_field and s.strip():
                cur_scene["fields"][cur_field] += " " + s.strip()
    for sg in segments:
        for sc in sg["scenes"]:
            sc["fields"] = {k: v.strip() for k, v in sc["fields"].items()}

    def bullets(ls):
        """Return the text of each '- ' list item in the given lines."""
        return [l.strip()[2:].strip() for l in ls if l.strip().startswith("- ")]

    return {
        "header": header,
        "segments": segments,
        "onscreen": bullets(sections["ON-SCREEN TEXT INVENTORY"]),
        "assets": bullets(sections["ASSETS NEEDED"]),
        "lines": lines,
    }


def compute(parsed, wpm):
    """Add words, seconds, start/end to every scene and segment."""
    t = 0.0
    total_words = 0
    for sg in parsed["segments"]:
        sg["start"] = t
        for sc in sg["scenes"]:
            f = sc["fields"]
            words = len(f.get("NARRATION", "").split())
            pause = 0
            if "PAUSE" in f:
                pause = int(re.sub(r"\D", "", f["PAUSE"]) or 0)
            # Scene length = time to speak the words at wpm words per minute, plus any silent pause.
            # Segments and scenes are laid end to end, so each start time is the sum of earlier durations.
            dur = words / wpm * 60.0 + pause
            sc.update({"words": words, "pause": pause, "start": t, "duration": dur,
                       "end": t + dur, "segment": sg["n"], "kind": sg["kind"]})
            t += dur
            total_words += words
        sg["end"] = t
    parsed["total_words"] = total_words
    parsed["total_seconds"] = t
    return parsed


# ----------------------------------------------------------------- check ---
def check(parsed, lec, wpm):
    """Check a parsed script against the authoring rules and return a list of problem descriptions (empty means OK).

    Inputs: parsed (output of parse and compute), lec (the lecture entry from the plan), wpm (speaking
    rate in words per minute, used to estimate durations).
    """
    errs = []
    h = parsed["header"]
    status = h.get("status", "")
    # The STATUS line must match how the lecture was sourced: written to fill a gap, or based on the deck.
    want = "gap-filled, review needed" if lec["source"] == "gap" else "deck-based"
    if status != want:
        errs.append(f"STATUS must be '{want}' (got '{status}')")

    segs = parsed["segments"]
    if not segs:
        return ["no segments found (expected '## SEGMENT n [kind]: title')"]
    # Structural rules: the order and number of segment kinds are fixed.
    kinds = [s["kind"] for s in segs]
    for k in kinds:
        if k not in SEGMENT_KINDS:
            errs.append(f"unknown segment kind '{k}'")
    if kinds[0] != "cold-open":
        errs.append("first segment must be [cold-open]")
    if len(kinds) < 2 or kinds[1] != "objectives":
        errs.append("second segment must be [objectives]")
    if kinds[-1] != "summary":
        errs.append("last segment must be [summary]")
    lo, hi = LIMITS["content_segments"]
    if not lo <= kinds.count("content") <= hi:
        errs.append(f"need {lo} to {hi} [content] segments (found {kinds.count('content')})")
    if kinds.count("pause") != 2:
        errs.append(f"need exactly 2 [pause] segments (found {kinds.count('pause')})")
    for k in ("example", "mistakes", "summary", "cold-open", "objectives"):
        if kinds.count(k) != 1:
            errs.append(f"need exactly 1 [{k}] segment (found {kinds.count(k)})")
    nums = [s["n"] for s in segs]
    if nums != list(range(1, len(segs) + 1)):
        errs.append("segment numbers must run 1..N in order")

    # Per-scene rules. visual_types collects the variety of visual styles; scene_nums checks continuous numbering.
    visual_types = set()
    scene_nums = []
    for sg in segs:
        if not sg["scenes"]:
            errs.append(f"segment {sg['n']} has no scenes")
            continue
        cues = 0
        for idx, sc in enumerate(sg["scenes"]):
            f = sc["fields"]
            tag = f"scene {sc['n']}"
            scene_nums.append(sc["n"])
            for fld in REQUIRED:
                if not f.get(fld, "").strip():
                    errs.append(f"{tag}: empty or missing {fld}")
            vt = VISUAL_TYPE_RE.match(f.get("VISUAL", ""))
            if not vt:
                errs.append(f"{tag}: VISUAL must start with a [type] tag")
            else:
                if vt.group(1) not in VISUAL_TYPES:
                    errs.append(f"{tag}: unknown visual type [{vt.group(1)}]")
                visual_types.add(vt.group(1))
            narr = f.get("NARRATION", "")
            if len(narr) > LIMITS["scene_chars"]:
                errs.append(f"{tag}: narration is {len(narr)} chars (max {LIMITS['scene_chars']})")
            # Narration is read aloud by a voice or avatar, so it must not contain parentheses, dashes, markdown or URLs.
            if "(" in narr or ")" in narr:
                errs.append(f"{tag}: narration contains parentheses")
            if EM_DASH in narr:
                errs.append(f"{tag}: narration contains an em dash")
            if re.search(r"[*#|`]|https?://", narr):
                errs.append(f"{tag}: narration contains markdown or URL characters")
            # A pause scene shows a question, stays silent for the pause time, then reveals the answer.
            is_pause = "PAUSE" in f
            is_recap = f.get("ROLE", "").lower() == "recap"
            if is_pause:
                if sg["kind"] != "pause":
                    errs.append(f"{tag}: PAUSE field outside a [pause] segment")
                p = sc["pause"]
                if not LIMITS["pause_sec"][0] <= p <= LIMITS["pause_sec"][1]:
                    errs.append(f"{tag}: PAUSE {p}s outside {LIMITS['pause_sec']}")
                if sc["words"] > LIMITS["pause_narration_words"]:
                    errs.append(f"{tag}: pause narration too long ({sc['words']} words)")
                for fld in ("QUESTION", "REVEAL"):
                    if not f.get(fld, "").strip():
                        errs.append(f"{tag}: pause scene needs {fld}")
            else:
                narr_sec = sc["words"] / wpm * 60
                lo_s, hi_s = LIMITS["recap_sec"] if is_recap else LIMITS["scene_sec"]
                if not lo_s <= narr_sec <= hi_s:
                    errs.append(f"{tag}: {narr_sec:.0f}s of narration, need {lo_s} to {hi_s}"
                                f"{' (recap)' if is_recap else ''}")
            if is_recap and idx != len(sg["scenes"]) - 1:
                errs.append(f"{tag}: recap must be the last scene of its segment")
            # Count motion cues (on "phrase") so content and example segments have enough on-screen movement.
            cues += len(MOTION_CUE_RE.findall(f.get("MOTION", "")))
        if sg["kind"] == "content":
            last = sg["scenes"][-1]["fields"]
            if last.get("ROLE", "").lower() != "recap":
                errs.append(f"segment {sg['n']}: content segment must end with a ROLE: recap scene")
        if sg["kind"] in ("content", "example") and cues < LIMITS["motion_cues_per_segment"]:
            errs.append(f"segment {sg['n']}: only {cues} motion cues (need "
                        f"{LIMITS['motion_cues_per_segment']}, written as: on \"phrase\")")
        if sg["kind"] in LIMITS["segment_sec"]:
            lo_s, hi_s = LIMITS["segment_sec"][sg["kind"]]
            dur = sg["end"] - sg["start"]
            if not lo_s <= dur <= hi_s:
                errs.append(f"segment {sg['n']} [{sg['kind']}]: {dur:.0f}s, need {lo_s} to {hi_s}")
    if scene_nums != list(range(1, len(scene_nums) + 1)):
        errs.append("scene numbers must run 1..N across the whole script, in order")
    if len(visual_types) < LIMITS["visual_types_min"]:
        errs.append(f"only {len(visual_types)} visual types used (need {LIMITS['visual_types_min']}): "
                    f"{sorted(visual_types)}")

    # Whole-lecture totals and the minimum sizes of the on-screen text and asset lists.
    w_lo, w_hi = LIMITS["words"]
    if not w_lo <= parsed["total_words"] <= w_hi:
        errs.append(f"narration is {parsed['total_words']} words (need {w_lo} to {w_hi})")
    r_lo, r_hi = LIMITS["runtime_min"]
    mins = parsed["total_seconds"] / 60
    if not r_lo <= mins <= r_hi:
        errs.append(f"runtime is {mins:.1f} min (need {r_lo} to {r_hi})")
    if len(parsed["onscreen"]) < 5:
        errs.append("ON-SCREEN TEXT INVENTORY needs at least 5 bullets")
    if len(parsed["assets"]) < 3:
        errs.append("ASSETS NEEDED needs at least 3 bullets")
    raw = "\n".join(parsed["lines"])
    if EM_DASH in raw:
        errs.append("script contains an em dash (style rule: none)")
    if re.search(r"\bTODO\b|lorem ipsum", raw, re.I):
        errs.append("script contains TODO or lorem ipsum")
    return errs


# --------------------------------------------------------------- rewrite ---
def chapter_lines(parsed):
    """Build the '- mm:ss Title' lines of the CHAPTER LIST from the segments' computed start times."""
    labels = {"cold-open": "Cold open", "pause": "Pause and try", "example": "Worked example",
              "mistakes": "Common mistakes", "summary": "Summary and preview"}
    out = []
    for sg in parsed["segments"]:
        label = labels.get(sg["kind"])
        t = sg["title"]
        # Prefix the title with a label for cold-open and pause segments unless it already starts with that label.
        title = f"{label}: {t}" if label and sg["kind"] in ("cold-open", "pause") and not t.lower().startswith(label.lower()) else t
        out.append(f"- {fmt_time(sg['start'])} {title}")
    return out


def rewrite(parsed):
    """New script text with WORDS, RUNTIME, scene headings and CHAPTER LIST
    regenerated from the computed values."""
    lines = list(parsed["lines"])
    h = parsed["header"]
    total = parsed["total_seconds"]
    # Runtime is shown as minutes:seconds.
    runtime = f"{int(total // 60)}:{int(round(total)) % 60:02d}"
    if "_line_words" in h:
        lines[h["_line_words"]] = f"WORDS: {parsed['total_words']}"
    if "_line_runtime" in h:
        lines[h["_line_runtime"]] = f"RUNTIME: {runtime}"
    for sg in parsed["segments"]:
        for sc in sg["scenes"]:
            body = (f"### Scene {sc['n']}  ·  {fmt_time(sc['start'])} to {fmt_time(sc['end'])}"
                    f"  ·  {int(round(sc['duration']))} sec  ·  ~{sc['words']} words")
            if sc["pause"]:
                body += f"  ·  includes {sc['pause']} sec silent pause"
            # Overwrite each scene heading with computed numbers so nobody has to type timings by hand.
            lines[sc["line"]] = body
    text = "\n".join(lines)
    # Replace the existing CHAPTER LIST section (everything up to the next '## ' heading) or append one if missing.
    chapters = "## CHAPTER LIST\n" + "\n".join(chapter_lines(parsed)) + "\n"
    if re.search(r"^## CHAPTER LIST\s*$", text, re.M):
        text = re.sub(r"^## CHAPTER LIST\s*\n(?:(?!^## ).*\n?)*", chapters + "\n", text, flags=re.M)
    else:
        text = text.rstrip("\n") + "\n\n" + chapters
    if not text.endswith("\n"):
        text += "\n"
    return text


# --------------------------------------------------------------- outputs ---
def scenes_json(parsed, lec, wpm):
    """Build the machine-readable description of a script (chapters, every scene with its fields and timings).

    Intended for an agent or video-generation workflow. Returns a dict that process() writes as JSON.
    """
    chapters = [{"start": round(sg["start"], 1), "time": fmt_time(sg["start"]),
                 "title": sg["title"], "kind": sg["kind"]} for sg in parsed["segments"]]
    scenes = []
    for sg in parsed["segments"]:
        for sc in sg["scenes"]:
            f = sc["fields"]
            vt = VISUAL_TYPE_RE.match(f.get("VISUAL", ""))
            entry = {
                "scene": sc["n"], "segment": sg["n"], "segment_kind": sg["kind"],
                "segment_title": sg["title"],
                "start": round(sc["start"], 1), "end": round(sc["end"], 1),
                "duration_sec": round(sc["duration"], 1), "words": sc["words"],
                "visual_type": vt.group(1) if vt else "",
                "visual": VISUAL_TYPE_RE.sub("", f.get("VISUAL", "")),
                "motion": f.get("MOTION", ""), "avatar": f.get("AVATAR", ""),
                "caption_notes": f.get("CAPTION NOTES", ""),
                "narration": f.get("NARRATION", ""), "transition": f.get("TRANSITION", ""),
                "role": f.get("ROLE", "").lower() or None,
            }
            if "PAUSE" in f:
                entry.update({"pause_sec": sc["pause"], "question": f.get("QUESTION", ""),
                              "reveal": f.get("REVEAL", "")})
            scenes.append(entry)
    return {
        "lecture": lec["id"], "page": lec["page"], "week": lec["week"],
        "title": lec["title"], "status": parsed["header"].get("status", ""),
        "words": parsed["total_words"], "runtime_sec": round(parsed["total_seconds"], 1),
        "words_per_minute": wpm, "chapters": chapters, "scenes": scenes,
        "onscreen_text": parsed["onscreen"], "assets_needed": parsed["assets"],
    }


def narration_txt(parsed):
    """Return only the narration text, one scene per paragraph, for use by a voice-over tool."""
    paras = []
    for sg in parsed["segments"]:
        for sc in sg["scenes"]:
            n = sc["fields"].get("NARRATION", "").strip()
            if n:
                paras.append(n)
    return "\n\n".join(paras) + "\n"


def split_sentences(text):
    """Split text into sentences at ., ! or ? followed by whitespace."""
    return [p for p in re.split(r"(?<=[.!?])\s+", text.strip()) if p]


def vtt_ts(sec):
    """Format seconds as a WebVTT timestamp, hh:mm:ss.mmm."""
    ms = int(round(sec * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d}.{ms:03d}"


def placeholder_vtt(parsed, wpm):
    """Build a placeholder WebVTT caption file.

    Each scene's narration is split into sentences, and the scene's time span is shared among them in
    proportion to sentence length. Timings are estimates until real audio exists.
    """
    out = ["WEBVTT - placeholder timing", "",
           "NOTE placeholder timing: cue times are estimated from word counts at "
           f"{wpm} words per minute. Regenerate captions from the final audio before publishing.",
           ""]
    n = 0
    for sg in parsed["segments"]:
        for sc in sg["scenes"]:
            narr = sc["fields"].get("NARRATION", "").strip()
            if not narr:
                continue
            sentences = split_sentences(narr)
            narr_sec = sc["words"] / wpm * 60
            # 'or 1' avoids dividing by zero.
            total_chars = sum(len(s) for s in sentences) or 1
            t = sc["start"]
            for sent in sentences:
                d = narr_sec * len(sent) / total_chars
                n += 1
                out += [str(n), f"{vtt_ts(t)} --> {vtt_ts(t + d)}", sent, ""]
                t += d
    return "\n".join(out)


# ------------------------------------------------------------------ main ---
def process(lec, fix=True):
    """Parse, check and (when fix is True) regenerate everything for one lecture.

    Returns (parsed_script_or_None, list_of_error_strings). With fix on, it rewrites the script header,
    scene headings and chapter list, then writes scenes.json, narration.txt and a placeholder caption file.
    """
    path = script_path(lec["page"])
    if not os.path.exists(path):
        return None, ["script file missing"]
    wpm = plan.load()["course"]["words_per_minute"]
    text = read(path)
    # Tokens like [[plan:weeks]] are expanded for parsing so counts are correct; the file itself keeps the tokens.
    parsed = compute(parse(plan.expand(text)), wpm)
    parsed["lines"] = text.split("\n")   # rewrite the original lines so [[plan:...]] tokens stay in the file
    errs = check(parsed, lec, wpm)
    if fix and parsed["segments"]:
        # Only write the script when something actually changed, then re-parse so outputs use the updated text.
        new_text = rewrite(parsed)
        if new_text != text:
            write(path, new_text)
            parsed = compute(parse(plan.expand(new_text)), wpm)
        write(out_path(lec["page"], "scenes.json"),
              json.dumps(scenes_json(parsed, lec, wpm), indent=2, ensure_ascii=False) + "\n")
        write(out_path(lec["page"], "narration.txt"), narration_txt(parsed))
        vtt = os.path.join(MEDIA, f"week-{lec['week']:02d}", f"{lec['page']}.vtt")
        # Never overwrite real captions: only (re)write files that are still placeholders.
        if not os.path.exists(vtt) or "placeholder timing" in read(vtt)[:80]:
            write(vtt, placeholder_vtt(parsed, wpm))
    return parsed, errs


def process_all(ids=None, fix=True):
    """Run process() for every video lecture in the plan, or only those whose ids are in ids. Returns {lecture_id: (parsed, errors)}."""
    results = {}
    for lec in plan.video_lectures():
        if ids and lec["id"] not in ids:
            continue
        results[lec["id"]] = process(lec, fix=fix)
    return results


def main(argv):
    # Anything starting with '--' is a flag; the rest are lecture ids such as 1a or 4b.
    """Command-line entry point. argv holds lecture ids to limit the run and/or --no-fix.

    Prints one line per script and a summary; returns exit status 1 if any script has errors, else 0.
    """
    fix = "--no-fix" not in argv
    ids = [a for a in argv if not a.startswith("--")]
    results = process_all(ids or None, fix=fix)
    bad = missing = 0
    for lec_id, (parsed, errs) in results.items():
        if parsed is None:
            missing += 1
            continue
        mins = parsed["total_seconds"] / 60
        print(f"{'OK ' if not errs else 'ERR'} {lec_id:>3}  {parsed['total_words']:>5} words  "
              f"{mins:5.1f} min  {sum(len(s['scenes']) for s in parsed['segments']):>3} scenes")
        for e in errs:
            print(f"      - {e}")
        bad += bool(errs)
    print(f"{len(results) - missing} script(s) checked, {bad} with errors, {missing} not written yet.")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
