"""Render lecture pages, week overview pages, the exam-information page and the
script / transcript / outline pages from course/ sources.

Lecture markdown contract: see course/AUTHORING.md.

This module is imported by the site build (build_all() is the entry point). For each lecture it
reads the markdown source, turns the special {{svg}}, {{widget}} and {{check}} directives into HTML,
splits the text into sections, adds the video panel and navigation links, and writes the finished
page into the docs/ folder that is published as the course website."""
import json
import os
import re
import shutil

import markdown as md

import plan
from common import (COURSE, DIAGRAMS_DIR, DOCS, LECTURES, MEDIA, REPO, SCRIPTS_DIR, esc, read, read_json,
                    slugify, split_front_matter, write)
import flow
from render import crumbs, md_to_html, page, prevnext

# Patterns for the lecture markdown contract (see course/AUTHORING.md).
# SVG_LINE / WIDGET_LINE match a whole-line directive such as {{svg: file | alt | caption}}
# or {{widget: name | caption}}; the text inside the braces is captured as group 1.
SVG_LINE = re.compile(r"^\{\{svg:\s*(.+?)\}\}\s*$")
WIDGET_LINE = re.compile(r"^\{\{widget:\s*(.+?)\}\}\s*$")
# H2_RE / H3_RE capture the heading text of '## ' and '### ' lines.
H2_RE = re.compile(r"^##\s+(.+?)\s*$")
H3_RE = re.compile(r"^###\s+(.+?)\s*$")
# CO_RE finds a trailing course-outcome tag such as '(CO-1, CO-3)' at the end of a line.
CO_RE = re.compile(r"\((CO-\d+(?:\s*,\s*CO-\d+)*)\)\s*$")
# TERM_RE matches a key-term bullet: '- **Term**: definition' (colon, en dash or hyphen accepted).
TERM_RE = re.compile(r"^-\s+\*\*(.+?)\*\*\s*[:–-]\s*(.+)$")

# Section headings every lecture must start with, and the closing sections that follow the body.
REQUIRED_H2 = ["Overview", "Why it matters", "Learning objectives", "Key terms"]
TAIL_H2 = ["Pulse Fitness worked example", "Common mistakes", "Check yourself", "In-class activity",
           "Summary", "What's next", "Sources & further reading"]


class LectureError(Exception):
    """Raised when a lecture source file or directive is malformed; the build reports it and skips that lecture."""
    pass


def lecture_md_path(lec):
    """Return the path of the markdown source file for a lecture entry from the course plan."""
    return os.path.join(LECTURES, f"{lec['page']}.md")


def anchors(text):
    """All anchor ids a quiz item may link to inside a lecture page."""
    # Anchor ids are generated the same way the page renderer generates them (slugified headings,
    # 'fig-' + diagram name, 'widget-' + widget name).
    ids = set()
    body = split_front_matter(text)[1]
    in_fence = False
    for line in body.split("\n"):
        # Toggle on code fences so '#' lines inside code blocks are not mistaken for headings.
        if line.strip().startswith("```"):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        m = H2_RE.match(line) or H3_RE.match(line)
        if m:
            ids.add(slugify(m.group(1)))
        # Figures and widgets also get anchors, derived from the first field of the directive (the file or widget name).
        for rx, prefix in ((SVG_LINE, "fig-"), (WIDGET_LINE, "widget-")):
            dm = rx.match(line.strip())
            if dm:
                first = dm.group(1).split("|")[0].strip()
                ids.add(prefix + os.path.splitext(os.path.basename(first))[0])
    return ids


# ----------------------------------------------------------- directives ---
def inline_svg(filename, alt, stem):
    """Load a diagram SVG from the diagrams folder and make it safe to embed inline in a lecture page.

    Inputs: filename (looked up by base name only), alt text for accessibility, and stem (a short
    unique prefix for this figure). Returns the cleaned SVG markup as a string; raises LectureError
    if the file is missing or is not an SVG.
    """
    path = os.path.join(DIAGRAMS_DIR, os.path.basename(filename))
    if not os.path.exists(path):
        raise LectureError(f"diagram not found: {filename}")
    svg = read(path)
    # Strip the XML prolog and DOCTYPE, which are not allowed inside an HTML document.
    svg = re.sub(r"<\?xml[^>]*\?>", "", svg)
    svg = re.sub(r"<!DOCTYPE[^>]*>", "", svg).strip()
    # Prefix every id and every reference to an id (url(#...), href="#...") with the figure name.
    # Several SVGs can share one page, and without this their ids (gradients, markers) would collide.
    pre = stem + "-"
    svg = re.sub(r'\bid="([^"]+)"', lambda m: f'id="{pre}{m.group(1)}"', svg)
    svg = re.sub(r"url\(#([^)]+)\)", lambda m: f"url(#{pre}{m.group(1)})", svg)
    svg = re.sub(r'(xlink:)?href="#([^"]+)"', lambda m: f'{m.group(1) or ""}href="#{pre}{m.group(2)}"', svg)
    # Rewrite the root <svg> tag: drop fixed width/height so CSS can scale it, and add role and aria-label for screen readers.
    m = re.match(r"<svg\b([^>]*)>", svg)
    if not m:
        raise LectureError(f"{filename} is not an svg")
    attrs = re.sub(r'\s(width|height)="[^"]*"', "", m.group(1))
    if "role=" not in attrs:
        attrs += ' role="img"'
    attrs += f' aria-label="{esc(alt)}"'
    svg = f"<svg{attrs}>" + svg[m.end():]
    # Add a <title> child (used as a hover tooltip and by assistive tech) if the diagram lacks one.
    if "<title>" not in svg:
        svg = svg.replace(">", f"><title>{esc(alt)}</title>", 1)
    return svg


def figure_html(arg, widgets_used):
    """Split a directive argument on '|' into trimmed parts. (Currently only returns the parts; widgets_used is unused.)"""
    parts = [p.strip() for p in arg.split("|")]
    return parts


def render_check(block_lines, where):
    """Turn a {{check ...}} block into a small self-check multiple-choice question.

    block_lines uses 'q:' for the question, 'a:' for each option (the right one ends with '| correct')
    and 'why:' for the explanation. where names the lecture for error messages. Returns HTML; the
    browser-side lecture.js script makes the buttons interactive. Raises LectureError if the block
    is incomplete (need a question, 2+ options, exactly one correct option, and an explanation).
    """
    q, opts, why = None, [], ""
    for ln in block_lines:
        ln = ln.strip()
        if ln.startswith("q:"):
            q = ln[2:].strip()
        elif ln.startswith("a:"):
            txt = ln[2:].strip()
            # Mark the option as correct only when it carries the '| correct' suffix, and remove that suffix from the visible text.
            correct = False
            if txt.endswith("| correct"):
                txt, correct = txt[: -len("| correct")].rstrip(" |").strip(), True
            opts.append((txt, correct))
        elif ln.startswith("why:"):
            why = ln[4:].strip()
    if not q or len(opts) < 2 or sum(1 for _, c in opts if c) != 1 or not why:
        raise LectureError(f"{where}: bad check block (need q:, 2+ a: lines with exactly one '| correct', and why:)")
    # Index of the single correct option; stored on the container so the script can check answers.
    correct_i = [i for i, (_, c) in enumerate(opts) if c][0]
    btns = "".join(f'<button type="button" class="copt" data-i="{i}">{esc(t)}</button>'
                   for i, (t, _) in enumerate(opts))
    return (f'<div class="check" data-correct="{correct_i}"><p class="cq">{esc(q)}</p>'
            f'<div class="copts">{btns}</div>'
            f'<p class="cwhy"><b class="cverdict"></b> {esc(why)}</p></div>')


def extract_directives(body, where, widgets_used):
    """Replace directives with unique tokens; return (new_body, {token: html})."""
    # n numbers the tokens (@@D0@@, @@D1@@, ...); each directive becomes a blank-line-padded token
    # so markdown treats it as its own paragraph.
    out, store = [], {}
    lines = body.split("\n")
    i = 0
    n = 0
    while i < len(lines):
        s = lines[i].strip()
        m = SVG_LINE.match(s)
        w = WIDGET_LINE.match(s)
        # A multi-line check block: collect lines until a line that is just '}}'.
        if s.startswith("{{check") and not s.endswith("}}"):
            j = i + 1
            block = []
            while j < len(lines) and lines[j].strip() != "}}":
                block.append(lines[j])
                j += 1
            if j >= len(lines):
                raise LectureError(f"{where}: unterminated {{{{check block")
            token = f"@@D{n}@@"
            store[token] = render_check(block, where)
            out += ["", token, ""]
            n += 1
            i = j + 1
            continue
        # A {{svg: file | alt | caption}} directive: exactly three non-empty fields are required.
        if m:
            parts = [p.strip() for p in m.group(1).split("|")]
            if len(parts) != 3 or not all(parts):
                raise LectureError(f"{where}: svg directive needs 'file | alt text | caption'")
            fname, alt, cap = parts
            stem = os.path.splitext(os.path.basename(fname))[0]
            token = f"@@D{n}@@"
            store[token] = (f'<figure class="diagram" id="fig-{stem}">{inline_svg(fname, alt, stem)}'
                            f'<figcaption>{esc(cap)}</figcaption></figure>')
            out += ["", token, ""]
            n += 1
        # A {{widget: name | caption}} directive: becomes a mount point that the widget's JavaScript fills in.
        elif w:
            parts = [p.strip() for p in w.group(1).split("|")]
            if len(parts) != 2 or not all(parts):
                raise LectureError(f"{where}: widget directive needs 'name | caption'")
            name, cap = parts
            widgets_used.append(name)
            token = f"@@D{n}@@"
            store[token] = (f'<figure class="widget" id="widget-{name}" data-widget="{esc(name)}">'
                            f'<div class="widget-tag">Interactive</div><div class="widget-mount"></div>'
                            f'<noscript><p class="widget-help">This interactive element needs JavaScript. '
                            f'The caption describes what it shows.</p></noscript>'
                            f'<figcaption>{esc(cap)}</figcaption></figure>')
            out += ["", token, ""]
            n += 1
        else:
            out.append(lines[i])
        i += 1
    return "\n".join(out), store


def restore(html, store):
    """Swap each placeholder token in rendered HTML back for its stored fragment (also removing the <p> wrapper markdown added)."""
    for token, frag in store.items():
        html = html.replace(f"<p>{token}</p>", frag).replace(token, frag)
    return html


# --------------------------------------------------------------- sections ---
def split_sections(body):
    """Return (preamble, [(heading, body), ...]) split on H2 (outside fences)."""
    secs, pre, cur = [], [], None
    in_fence = False
    for line in body.split("\n"):
        if line.strip().startswith("```"):
            in_fence = not in_fence
        m = None if in_fence else H2_RE.match(line)
        if m:
            cur = [m.group(1), []]
            secs.append(cur)
        elif cur is None:
            pre.append(line)
        else:
            cur[1].append(line)
    return "\n".join(pre), [(h, "\n".join(b)) for h, b in secs]


def inline_md(text):
    """Convert a short markdown snippet to HTML and remove the single wrapping <p>, so it can sit inside another element."""
    html = md.markdown(text, extensions=["sane_lists"])
    return re.sub(r"^<p>(.*)</p>$", r"\1", html.strip(), flags=re.S)


def render_terms(body, where):
    """Render the 'Key terms' section as a grid of term cards.

    Every non-empty line must look like '- **Term**: definition'; otherwise LectureError is raised
    (where names the lecture). Returns an HTML <dl>.
    """
    cards = []
    for line in body.split("\n"):
        line = line.strip()
        if not line:
            continue
        m = TERM_RE.match(line)
        if not m:
            raise LectureError(f"{where}: key term line must look like '- **Term**: definition' (got: {line[:60]})")
        cards.append(f'<div class="termcard"><dt>{esc(m.group(1))}</dt><dd>{inline_md(m.group(2))}</dd></div>')
    return f'<dl class="termgrid">{"".join(cards)}</dl>'


def render_objectives(body):
    """Render the 'Learning objectives' list and turn trailing '(CO-1, CO-2)' tags into small badges. Returns HTML."""
    html = md_to_html(body)
    html = html.replace("<ol>", '<ol class="objectives">').replace("<ul>", '<ul class="objectives">')

    def tag(m):
        """Wrap each CO-n code in the matched text in a badge span. (Defined but not used by the final substitution below.)"""
        text = m.group(0)
        return re.sub(r"CO-\d+", lambda c: f'<span class="co-tag">{c.group(0)}</span>', text)
    # Replace a '(CO-n, ...)' group at the end of a list item with one badge per outcome code.
    return re.sub(r"\((CO-\d+(?:\s*,\s*CO-\d+)*)\)(?=\s*</li>)", lambda m: "".join(
        f'<span class="co-tag">{c.strip()}</span>' for c in m.group(1).split(",")), html)


def render_sections(sections, where, widgets_used):
    """Convert the lecture's sections to HTML.

    sections is the list from split_sections; where names the lecture for errors; widgets_used collects
    the widget names found. Key terms and objectives get special renderers, other sections use the
    general markdown renderer. Returns the combined HTML.
    """
    html = []
    for heading, body in sections:
        sid = slugify(heading)
        # 'lsec' is the CSS class of a lecture section; the in-class activity gets an extra class for styling.
        cls = "lsec"
        if heading == "In-class activity":
            cls += " activity"
        # Directives are pulled out first, markdown is rendered, then the directives are restored (see extract_directives).
        body, store = extract_directives(body, f"{where} [{heading}]", widgets_used)
        if heading == "Key terms":
            inner = render_terms(body, where)
        elif heading == "Learning objectives":
            inner = render_objectives(body)
        else:
            inner = md_to_html(body, toc=True)
        inner = restore(inner, store)
        html.append(f'<section class="{cls}" id="{sid}"><h2>{esc(heading)}</h2>{inner}</section>')
    return "\n".join(html)


# ------------------------------------------------------------- video panel ---
def fmt_clock(seconds):
    """Format a number of seconds as m:ss, for example 125 becomes '2:05'."""
    return f"{seconds // 60}:{seconds % 60:02d}"


def parts_minutes(lec):
    """Total length of a multi-part lecture video, in whole minutes (rounded)."""
    return round(sum(p["seconds"] for p in lec["parts"]) / 60)


def parts_panel(lec):
    """A lecture recorded as several video files: one player, a part list, auto-advance."""
    parts = lec["parts"]
    dest = os.path.join(DOCS, "media")
    for p in parts:
        src = os.path.join(MEDIA, p["file"])
        if not os.path.exists(src):
            raise LectureError(f"{lec['page']}: video part not found: media/{p['file']}")
        os.makedirs(os.path.join(dest, os.path.dirname(p["file"])), exist_ok=True)
        target = os.path.join(dest, p["file"])
        # Copy only when the published file is missing or has a different size, to keep rebuilds fast.
        if not os.path.exists(target) or os.path.getsize(target) != os.path.getsize(src):
            shutil.copy2(src, target)
    total = sum(p["seconds"] for p in parts)
    items = "".join(
        f'<li><button type="button" class="vp-part" data-src="../media/{esc(p["file"])}"'
        f'{" aria-current=true" if i == 0 else ""}><span class="t">{esc(p["title"])}</span>'
        f'<span class="d">{fmt_clock(p["seconds"])}</span></button></li>'
        for i, p in enumerate(parts))
    return (f'<div class="videopanel multipart" id="video"><div class="vp-head"><b>Lecture video</b>'
            f'<span class="vp-sub">{len(parts)} parts &middot; {fmt_clock(total)} total</span></div>'
            f'<video controls preload="metadata" playsinline><source src="../media/{esc(parts[0]["file"])}" '
            f'type="video/mp4">Your browser cannot play this video.</video>'
            f'<p class="vp-now" aria-live="polite">Now playing: {esc(parts[0]["title"])} of {len(parts)}. '
            f'The next part starts automatically.</p>'
            f'<ol class="vp-parts" aria-label="Video parts">{items}</ol></div>')


def video_panel(lec, depth=1):
    """Build the video block for a lecture page.

    Uses the multi-part player when the lecture defines 'parts'. Otherwise shows the single recorded
    video (with captions and chapters if available) or a 'Video coming soon' placeholder when the
    video file does not exist yet. depth is accepted for symmetry with other builders but unused.
    Returns HTML.
    """
    if lec.get("parts"):
        return parts_panel(lec)
    page_name, wk = lec["page"], lec["week"]
    mp4 = os.path.join(MEDIA, f"week-{wk:02d}", f"{page_name}-lecture.mp4")
    vtt = os.path.join(MEDIA, f"week-{wk:02d}", f"{page_name}.vtt")
    # The scenes JSON (produced by the script tools) supplies the chapter list and signals that a transcript exists.
    scenes_path = os.path.join(SCRIPTS_DIR, f"{page_name}-scenes.json")
    minutes = plan.load()["course"]["target_minutes"]
    chapters = ""
    if os.path.exists(scenes_path):
        data = read_json(scenes_path)
        items = "".join(f'<li><span class="t">{c["time"]}</span>{esc(c["title"])}</li>' for c in data["chapters"])
        chapters = f'<ol class="chapters" aria-label="Chapters">{items}</ol>'
    transcript = (f'<a href="{page_name}-transcript.html">Read the transcript</a>'
                  if os.path.exists(scenes_path) else "")
    # A finished video exists: publish it (and its captions file) into docs/media and embed a player.
    if os.path.exists(mp4):
        dest = os.path.join(DOCS, "media", f"week-{wk:02d}")
        os.makedirs(dest, exist_ok=True)
        shutil.copy2(mp4, dest)
        track = ""
        if os.path.exists(vtt):
            shutil.copy2(vtt, dest)
            track = (f'<track kind="captions" src="../media/week-{wk:02d}/{page_name}.vtt" '
                     f'srclang="en" label="English" default>')
        return (f'<div class="videopanel" id="video"><div class="vp-head"><b>Lecture video</b>'
                f'<span class="vp-sub">{minutes} min {transcript and "&middot; " + transcript}</span></div>'
                f'<video controls preload="metadata"><source src="../media/week-{wk:02d}/{page_name}-lecture.mp4" '
                f'type="video/mp4">{track}Your browser cannot play this video. Use the transcript instead.</video>'
                f'{chapters}</div>')
    return (f'<div class="videopanel" id="video"><div class="vp-head"><b>Lecture video</b>'
            f'<span class="vp-sub">{minutes} min</span></div>'
            f'<div class="soon"><b>Video coming soon</b><span>This lecture will have a {minutes}-minute narrated '
            f'video. Until it is published, use the lecture notes below'
            f'{" and the " + transcript if transcript else ""}.</span></div>{chapters}</div>')


def embed_panel(lec):
    """Return an HTML section embedding an external or local video page (an iframe) when the lecture defines 'embed'; otherwise an empty string."""
    e = lec.get("embed")
    if not e:
        return ""
    return ('<section class="videoembed"><h2>' + esc(e["title"]) + "</h2><p>" + esc(e["blurb"]) + "</p>"
            f'<div class="videoframe"><iframe src="../{e["src"]}" title="{esc(e["title"])}" loading="lazy" '
            'allow="autoplay; fullscreen" allowfullscreen></iframe></div>'
            f'<p class="videolink"><a href="../{e["src"]}" target="_blank" rel="noopener">'
            "Open the video in its own tab ↗</a></p></section>")


# ------------------------------------------------------------ lecture page ---
def build_lecture(lec, all_lecs):
    """Render one lecture page to docs/lectures/<page>.html.

    Inputs: lec (the lecture entry from the course plan) and all_lecs (every lecture, used for
    previous/next links). Returns None if the markdown source does not exist yet, otherwise a dict
    listing the interactive widgets the page uses (so their JavaScript can be copied to the site).
    Raises LectureError for malformed source.
    """
    path = lecture_md_path(lec)
    if not os.path.exists(path):
        return None
    where = lec["page"]
    # plan.expand substitutes course-wide values (such as exam length) into the markdown before it is parsed.
    meta, body = split_front_matter(plan.expand(read(path)))
    pre, sections = split_sections(body)
    widgets = []
    sections_html = render_sections(sections, where, widgets)
    letter = lec["letter"].upper()
    status = lec["source"]
    # Badge shows whether the lecture was built from the instructor's deck or is a gap-filling draft needing review.
    badge = ('<span class="badge gap">Gap-filled draft: needs instructor review</span>'
             if status == "gap" else '<span class="badge deck">Built from the class deck</span>')
    minutes = meta.get("minutes", str(plan.load()["course"]["target_minutes"]))
    if lec.get("parts"):
        minutes = str(parts_minutes(lec))
    # Links to the script, transcript and outline pages only appear when a scenes file exists.
    scripts_exist = os.path.exists(os.path.join(SCRIPTS_DIR, f"{lec['page']}-scenes.json"))
    tools = ""
    if scripts_exist:
        tools = ('<div class="lec-tools"><b>Lecture materials:</b>'
                 f'<a href="{lec["page"]}-script.html">Script and scenes</a>'
                 f'<a href="{lec["page"]}-transcript.html">Transcript</a>'
                 f'<a href="{lec["page"]}-outline.html">Slides outline</a>'
                 f'<a href="scripts/{lec["page"]}-scenes.json">scenes.json</a>'
                 f'<a href="scripts/{lec["page"]}-narration.txt">narration.txt</a></div>')
    # Find this lecture's neighbours for the previous/next navigation.
    idx = [l["id"] for l in all_lecs].index(lec["id"])
    prev_l = all_lecs[idx - 1] if idx > 0 else None
    next_l = all_lecs[idx + 1] if idx < len(all_lecs) - 1 else None
    flow_href = f"lectures/{lec['page']}.html"
    # Prefer the course-flow navigation when it defines one for this page; otherwise fall back to simple previous/next links.
    pn = flow.nav_html(flow_href) or prevnext(f"{prev_l['page']}.html" if prev_l else None,
                  f"Week {prev_l['week']} Lecture {prev_l['letter'].upper()}" if prev_l else "",
                  f"{next_l['page']}.html" if next_l else None,
                  f"Week {next_l['week']} Lecture {next_l['letter'].upper()}" if next_l else "")
    head = (crumbs(("Course Home", "../index.html"), ("Lectures", f"week-{lec['week']:02d}.html"),
                   (f"Week {lec['week']} Lecture {letter}", None))
            + f'<h1 class="lec-title">Week {lec["week"]} · Lecture {letter}: {esc(lec["title"])}</h1>'
            + f'<div class="lec-meta"><span class="badge">~{minutes} min video + 30 min activity</span>{badge}</div>')
    body_html = head + video_panel(lec) + embed_panel(lec) + sections_html + tools + pn
    css = ["lecture.css"]
    # Widgets get the course plan data (weights, deadlines and so on) as a JavaScript global; '</' is escaped so the data cannot close the script tag early.
    plan_script = ('<script>window.ISTW_PLAN = ' + json.dumps(plan.widget_data(), ensure_ascii=False).replace("</", "<\\/") + ";</script>\n"
                   if widgets else "")
    # Page scripts: shared widget code, one file per distinct widget used (dict.fromkeys removes duplicates, keeping order), then the lecture script.
    js = ["assets/widgets-core.js"] + [f"assets/widgets/{w}.js" for w in dict.fromkeys(widgets)] + ["assets/lecture.js"]
    out = page(f"Week {lec['week']} Lecture {letter}: {lec['title']}",
               f"Lecture {letter} of week {lec['week']} of IST 420: {lec['title']}.",
               body_html, depth=1, active="Lectures", main_class="lecture", css=css, js=js, head_extra=plan_script)
    write(os.path.join(DOCS, "lectures", f"{lec['page']}.html"), out)
    return {"widgets": list(dict.fromkeys(widgets))}


# ------------------------------------------------------------ exam info ---
def build_exam_info(lec, all_lecs):
    """Render the midterm exam information page for the exam-session 'lecture'.

    lec is the plan entry and all_lecs the full list (for navigation). Writes the page to docs/lectures/.
    """
    p = plan.load()
    ex = p["exams"]["midterm"]
    # First and last week the midterm covers.
    lo, hi = ex["covers_weeks"]
    items = ex["target_items"]
    body = (crumbs(("Course Home", "../index.html"), ("Lectures", f"week-{lec['week']:02d}.html"),
                   (f"Week {lec['week']} Lecture {lec['letter'].upper()}", None))
            + f'<h1 class="lec-title">Week {lec["week"]} · Lecture B: Midterm exam session</h1>'
            + '<div class="lec-meta"><span class="badge">No lecture video</span></div>'
            + '<section class="lsec"><h2>Exam information</h2>'
            + f"<ul><li><b>Covers:</b> Weeks {lo} to {hi}.</li><li><b>Time:</b> {ex['minutes']} minutes.</li>"
            + f"<li><b>Format:</b> about {items} items drawn from a shared bank. Question order and answer order are "
              "shuffled for each attempt, and each question has several variants.</li>"
            + "<li><b>Allowed:</b> one double-sided page of notes. No phones, laptops or smartwatches.</li>"
            + "<li><b>Grading:</b> auto-graded in the browser; short answers that the rules cannot decide are marked "
              "for instructor review.</li></ul>"
            + '<p><a class="cta" href="../exams/midterm.html">Open the midterm exam</a></p></section>'
            + '<section class="lsec"><h2>How to prepare</h2><p>Work through the Week 9 Lecture A review, redo your '
              "weekly quizzes (each attempt shows different variants), and re-read the lecture summaries for "
              f"Weeks {lo} to {hi}.</p></section>")
    idx = [l["id"] for l in all_lecs].index(lec["id"])
    prev_l, next_l = all_lecs[idx - 1], all_lecs[idx + 1]
    flow_href = f"lectures/{lec['page']}.html"
    body += flow.nav_html(flow_href) or prevnext(
        f"{prev_l['page']}.html", f"Week {prev_l['week']} Lecture {prev_l['letter'].upper()}",
        f"{next_l['page']}.html", f"Week {next_l['week']} Lecture {next_l['letter'].upper()}")
    out = page(f"Week {lec['week']} Lecture B: Midterm exam session", "Midterm exam information.",
               body, depth=1, active="Lectures", main_class="lecture", css=["lecture.css"])
    write(os.path.join(DOCS, "lectures", f"{lec['page']}.html"), out)


# ---------------------------------------------------------- week overview ---
def build_week(w, all_lecs):
    """Render the overview page for one week: its lecture cards, what is due that week, and the discussion prompt.

    w is the week entry from the plan; all_lecs the full lecture list. Writes docs/lectures/week-NN.html.
    """
    n = w["n"]
    p = plan.load()
    lecs = [l for l in all_lecs if l["week"] == n]
    cards = []
    for l in lecs:
        # A card links to its page only if the lecture exists (or is the exam info page); otherwise it links to '#'.
        exists = os.path.exists(lecture_md_path(l)) or l["kind"] == "exam-info"
        badge = ('<span class="badge gap">Gap-filled draft</span>' if l["source"] == "gap"
                 else '<span class="badge deck">From the class deck</span>')
        kind_badge = '<span class="badge">Exam session</span>' if l["kind"] == "exam-info" else '<span class="badge">60 min video</span>'
        link = f'{l["page"]}.html' if exists else "#"
        cards.append(f'<a class="lec-card" href="{link}"><div class="lc-top"><span class="badge">Lecture '
                     f'{l["letter"].upper()}</span>{kind_badge}{badge}</div><h3>{esc(l["title"])}</h3>'
                     f'<p>{esc(l["scope"])}</p></a>')
    due = []
    # Labs and assignments due or assigned this week, as listed by the plan.
    for kind, ident, title, verb in plan.due_items(n):
        href = ("../labs/" if kind == "lab" else "../assignments/") + ident + ".html"
        due.append(f'<li><b>{verb.capitalize()}:</b> <a href="{href}">{esc(title)}</a> '
                   f'<span class="badge">{kind}</span></li>')
    if n in plan.quiz_weeks():
        due.append(f'<li><b>Quiz:</b> <a href="../quizzes/week-{n:02d}-quiz.html">Week {n} quiz</a> '
                   "(covers both lectures)</li>")
    if n == plan.midterm_week():
        due.append('<li><b>Midterm exam:</b> <a href="../exams/midterm.html">open the midterm</a></li>')
    if not due:
        due.append("<li>Nothing is due this week.</li>")
    disc = (f'<section class="lsec"><h2>Discussion post</h2><p>{esc(w["discussion"])}</p></section>'
            if w.get("discussion") else "")
    body = (crumbs(("Course Home", "../index.html"), ("Lectures", None), (f"Week {n}", None))
            + f'<h1 class="lec-title">Week {n}: {esc(w["title"])}</h1>'
            + f'<div class="lec-meta"><span class="badge">Reading: {esc(w["reading"])}</span></div>'
            + '<section class="lsec"><h2>Lectures</h2>' + "".join(cards) + "</section>"
            + '<section class="lsec"><h2>What is due or assigned this week</h2><ul class="duelist">'
            + "".join(due) + "</ul></section>" + disc)
    flow_href = f"lectures/week-{n:02d}.html"
    body += flow.nav_html(flow_href) or prevnext(
        f"week-{n-1:02d}.html" if n > 1 else None, f"Week {n-1}" if n > 1 else "",
        f"week-{n+1:02d}.html" if n < plan.n_weeks() else None,
        f"Week {n+1}" if n < plan.n_weeks() else "")
    out = page(f"Week {n} overview", f"Week {n} of IST 420: {w['title']}.", body, depth=1, active="Lectures",
               main_class="lecture", css=["lecture.css"])
    write(os.path.join(DOCS, "lectures", f"week-{n:02d}.html"), out)


# ------------------------------------------------------------ script pages ---
def build_script_pages(lec, all_lecs):
    """Render the three production pages for a lecture: script and scenes, transcript, and slides outline.

    Reads <page>-scenes.json from the scripts folder (returns False if absent), writes the pages to
    docs/lectures/ and copies the raw script files for download. Returns True when pages were written.
    """
    sp = os.path.join(SCRIPTS_DIR, f"{lec['page']}-scenes.json")
    if not os.path.exists(sp):
        return False
    d = read_json(sp)
    letter = lec["letter"].upper()
    title = f"Week {lec['week']} Lecture {letter}"
    crumb = crumbs(("Course Home", "../index.html"), ("Lectures", f"week-{lec['week']:02d}.html"),
                   (title, f"{lec['page']}.html"), ("Script", None))

    def tm(s):
        """Format seconds as mm:ss."""
        s = int(round(s))
        return f"{s // 60:02d}:{s % 60:02d}"

    scenes = []
    for sc in d["scenes"]:
        # Each scene is shown as a definition list of its production fields; the question rows only appear for scenes that pause for an on-screen question.
        rows = [("Visual", f"[{sc['visual_type']}] {sc['visual']}"), ("Motion", sc["motion"]),
                ("Avatar", sc["avatar"]), ("Caption notes", sc["caption_notes"])]
        if sc.get("question"):
            rows += [("On-screen question", sc["question"]), ("Silent pause", f"{sc['pause_sec']} sec"),
                     ("Reveal", sc["reveal"])]
        rows += [("Narration", sc["narration"]), ("Transition", sc["transition"])]
        dl = "".join(f'<dt>{k}</dt><dd{" class=narr" if k == "Narration" else ""}>{esc(v)}</dd>' for k, v in rows)
        scenes.append(f'<div class="scene" id="scene-{sc["scene"]}"><h3>Scene {sc["scene"]} · '
                      f'{tm(sc["start"])} to {tm(sc["end"])} · {int(sc["duration_sec"])} sec · '
                      f'~{sc["words"]} words</h3><dl>{dl}</dl></div>')
    status = esc(d["status"])
    body = (crumb + f'<h1 class="lec-title">{esc(lec["title"])}: script and scenes</h1>'
            f'<div class="lec-meta"><span class="badge">{d["words"]} narrated words</span>'
            f'<span class="badge">{tm(d["runtime_sec"])} runtime</span><span class="badge">{status}</span></div>'
            + "".join(scenes))
    write(os.path.join(DOCS, "lectures", f"{lec['page']}-script.html"),
          page(f"{title} script", f"Production script for {title}.", body, depth=1, active="Lectures",
               main_class="lecture", css=["lecture.css"]))

    # Transcript page: one paragraph per scene that has narration, stamped with its estimated start time.
    paras = "".join(f'<p><span class="co-tag">{tm(sc["start"])}</span> {esc(sc["narration"])}</p>'
                    for sc in d["scenes"] if sc["narration"])
    body = (crumbs(("Course Home", "../index.html"), ("Lectures", f"week-{lec['week']:02d}.html"),
                   (title, f"{lec['page']}.html"), ("Transcript", None))
            + f'<h1 class="lec-title">{esc(lec["title"])}: transcript</h1>'
            '<p class="widget-help">Timestamps are estimates from word counts until the final audio exists.</p>'
            + paras)
    write(os.path.join(DOCS, "lectures", f"{lec['page']}-transcript.html"),
          page(f"{title} transcript", f"Transcript for {title}.", body, depth=1, active="Lectures",
               main_class="lecture", css=["lecture.css"]))

    # Slides outline page: chapter list, text that must appear on screen, and assets still to be produced.
    chap = "".join(f'<li><span class="co-tag">{c["time"]}</span> {esc(c["title"])}</li>' for c in d["chapters"])
    onscreen = "".join(f"<li>{esc(t)}</li>" for t in d["onscreen_text"])
    assets = "".join(f"<li>{esc(t)}</li>" for t in d["assets_needed"])
    body = (crumbs(("Course Home", "../index.html"), ("Lectures", f"week-{lec['week']:02d}.html"),
                   (title, f"{lec['page']}.html"), ("Slides outline", None))
            + f'<h1 class="lec-title">{esc(lec["title"])}: slides outline</h1>'
            f'<section class="lsec"><h2>Chapters</h2><ul class="duelist">{chap}</ul></section>'
            f'<section class="lsec"><h2>On-screen text</h2><ul>{onscreen}</ul></section>'
            f'<section class="lsec"><h2>Assets needed</h2><ul>{assets}</ul></section>')
    write(os.path.join(DOCS, "lectures", f"{lec['page']}-outline.html"),
          page(f"{title} slides outline", f"Slides outline for {title}.", body, depth=1, active="Lectures",
               main_class="lecture", css=["lecture.css"]))
    dest = os.path.join(DOCS, "lectures", "scripts")
    os.makedirs(dest, exist_ok=True)
    # Copy the raw script, scenes and narration files so the page can link to them for download.
    for suffix in ("script.md", "scenes.json", "narration.txt"):
        src = os.path.join(SCRIPTS_DIR, f"{lec['page']}-{suffix}")
        if os.path.exists(src):
            shutil.copy2(src, dest)
    return True


def build_all():
    """Build every week overview and lecture page (plus script pages).

    Prints a one-line summary and returns the set of widget names used across all lectures. Lectures
    that fail or have no source yet are skipped and listed in the summary.
    """
    all_lecs = plan.lectures()
    built, skipped, widgets = 0, [], set()
    for w in plan.weeks():
        build_week(w, all_lecs)
    for lec in all_lecs:
        if lec["kind"] == "exam-info":
            build_exam_info(lec, all_lecs)
            built += 1
            continue
        try:
            r = build_lecture(lec, all_lecs)
        except LectureError as e:
            print("ERROR", e)
            skipped.append(lec["id"])
            continue
        if r is None:
            skipped.append(lec["id"])
            continue
        widgets.update(r["widgets"])
        build_script_pages(lec, all_lecs)
        built += 1
    print(f"wrote {plan.n_weeks()} week overviews, {built} lecture pages"
          + (f"; not written yet or failed: {', '.join(skipped)}" if skipped else ""))
    return widgets
