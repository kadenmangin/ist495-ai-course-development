#!/usr/bin/env python3
"""Check lecture markdown against the contract in course/AUTHORING.md.

Usage:
  python3 scripts/site/lecture_check.py            # every lecture file that exists
  python3 scripts/site/lecture_check.py 4a 4b      # only these lectures
Exit code 1 if any lecture has errors."""
import os
import re
import sys

# Allow importing sibling modules (plan, common, lectures) when this file is run directly.
sys.path.insert(0, os.path.dirname(__file__))
import plan  # noqa: E402
from common import DIAGRAMS_DIR, EM_DASH, WIDGETS_DIR, read, split_front_matter  # noqa: E402
from lectures import (LectureError, render_check, CO_RE, H2_RE, SVG_LINE, TAIL_H2, TERM_RE, WIDGET_LINE, lecture_md_path,  # noqa: E402
                      split_sections)

# The first four sections every lecture page must have, in this exact order.
HEAD = ["Overview", "Why it matters", "Learning objectives", "Key terms"]
# A sentence ends at . ! or ? followed by whitespace or the end of the text.
SENT_END = re.compile(r"[.!?](?:\s|$)")


def count_list_items(body):
    """Count the bullet (- * +) or numbered (1.) list items in a block of Markdown."""
    return len([l for l in body.split("\n") if re.match(r"^\s*(?:[-*+]|\d+\.)\s+\S", l)])


def check_svg(path):
    """Check one diagram file and return a list of problems.

    Rules: it needs a viewBox (so it scales) and a <title> (accessibility), no hard-coded colours (so dark mode works through the dg-* classes), and no scripts, images or external links.
    """
    errs = []
    svg = read(path)
    if "viewBox" not in svg:
        errs.append(f"{os.path.basename(path)}: missing viewBox")
    if "<title>" not in svg:
        errs.append(f"{os.path.basename(path)}: missing <title>")
    # Matches fill or stroke set to a hex colour such as #fff or #a1b2c3d4 (3 to 8 hex digits).
    if re.search(r'(?:fill|stroke)\s*[=:]\s*"?#[0-9a-fA-F]{3,8}', svg):
        errs.append(f"{os.path.basename(path)}: hard-coded colour; use dg-* classes so dark mode works")
    # Any external address is rejected, except the standard SVG namespace (www.w3.org).
    if re.search(r"<script|<image|https?://(?!www\.w3\.org)", svg):
        errs.append(f"{os.path.basename(path)}: scripts, images or external URLs are not allowed")
    return errs


def check_lecture(lec):
    """Check one lecture's Markdown against the authoring contract in course/AUTHORING.md and return a list of error strings (empty means it passes).

    lec: the lecture's entry from plan.json. Checks front matter, section order, counts of objectives, terms, mistakes and quiz-yourself questions, diagrams and widgets, activity points, minimum length and style rules.
    """
    errs = []
    path = lecture_md_path(lec)
    if not os.path.exists(path):
        return ["lecture file missing"]
    text = read(path)
    # plan.expand fills in [[plan:...]] tokens first, so counts and dates come from plan.json rather than being hand-typed.
    meta, body = split_front_matter(plan.expand(text))
    where = lec["page"]

    # Front matter must be complete and agree with the file name and the plan.
    for key in ("week", "lecture", "title", "status", "minutes", "objectives"):
        if not meta.get(key):
            errs.append(f"front matter missing '{key}'")
    if meta.get("week") and meta["week"] != str(lec["week"]):
        errs.append("front matter week does not match file name")
    if meta.get("lecture") and meta["lecture"].lower() != lec["letter"]:
        errs.append("front matter lecture does not match file name")
    # Lectures built from an instructor deck are "deck-based"; lectures written to fill a gap are "gap-filled".
    want = "gap-filled" if lec["source"] == "gap" else "deck-based"
    if meta.get("status") != want:
        errs.append(f"front matter status must be '{want}'")
    objs = plan.objectives()
    for co in re.findall(r"CO-\d+", meta.get("objectives", "")):
        if co not in objs:
            errs.append(f"unknown objective {co} in front matter")

    # Split the page at its H2 headings: sections is a list of (heading, body).
    pre, sections = split_sections(body)
    heads = [h for h, _ in sections]
    if len(heads) < len(HEAD) + 1 + len(TAIL_H2):
        errs.append(f"too few sections ({len(heads)})")
    if heads[:len(HEAD)] != HEAD:
        errs.append(f"first sections must be exactly {HEAD}")
    if heads[-len(TAIL_H2):] != TAIL_H2:
        errs.append(f"last sections must be exactly {TAIL_H2}")
    # The concept sections sit between the fixed opening sections and the fixed closing ones.
    concept = heads[len(HEAD):len(heads) - len(TAIL_H2)]
    if not concept:
        errs.append("need at least one concept section between Key terms and the worked example")
    if len(set(heads)) != len(heads):
        errs.append("duplicate H2 headings")
    sec = dict(sections)

    # Overview: 5 to 8 sentences. Why it matters: at least 30 words.
    ov = sec.get("Overview", "")
    n_sent = len(SENT_END.findall(ov))
    if not 5 <= n_sent <= 8:
        errs.append(f"Overview has {n_sent} sentences (need 5 to 8)")
    if len(sec.get("Why it matters", "").split()) < 30:
        errs.append("Why it matters is too thin")

    # Learning objectives: 3 to 5 bullets, each ending with a course-objective tag like (CO-2).
    lo = sec.get("Learning objectives", "")
    n_obj = count_list_items(lo)
    if not 3 <= n_obj <= 5:
        errs.append(f"{n_obj} learning objectives (need 3 to 5)")
    for line in lo.split("\n"):
        if re.match(r"^\s*(?:[-*+]|\d+\.)\s+", line) and not CO_RE.search(line.rstrip()):
            errs.append(f"objective must end with a (CO-n) tag: {line.strip()[:50]}")

    # Key terms: 6 to 12 lines, each in the required term format.
    terms = [l for l in sec.get("Key terms", "").split("\n") if l.strip()]
    if not 6 <= len(terms) <= 12:
        errs.append(f"{len(terms)} key terms (need 6 to 12)")
    for l in terms:
        if not TERM_RE.match(l.strip()):
            errs.append(f"key term line malformed: {l.strip()[:50]}")

    # Collect the {{svg: ...}} diagram and {{widget: ...}} interactive references used anywhere in the page.
    svgs, widgets = [], []
    for h, b in sections:
        for line in b.split("\n"):
            s = line.strip()
            m = SVG_LINE.match(s)
            if m:
                svgs.append(m.group(1).split("|")[0].strip())
            m = WIDGET_LINE.match(s)
            if m:
                widgets.append(m.group(1).split("|")[0].strip())
    if not svgs:
        errs.append("need at least one {{svg: ...}} diagram")
    if not widgets:
        errs.append("need at least one {{widget: ...}} interactive element")
    # Every referenced file must exist; diagrams are also checked for content rules.
    for f in svgs:
        p = os.path.join(DIAGRAMS_DIR, os.path.basename(f))
        if not os.path.exists(p):
            errs.append(f"svg file missing: {f}")
        else:
            errs += check_svg(p)
    # A widget file must exist and must register itself under its own name.
    for w in widgets:
        p = os.path.join(WIDGETS_DIR, f"{w}.js")
        if not os.path.exists(p):
            errs.append(f"widget file missing: docs/assets/widgets/{w}.js")
        elif f'register("{w}"' not in read(p) and f"register('{w}'" not in read(p):
            errs.append(f"widget file {w}.js does not call ISTW.register(\"{w}\", ...)")

    # Worked example: must use the running case and be at least 150 words.
    if "Pulse Fitness" not in sec.get("Pulse Fitness worked example", ""):
        errs.append("worked example must mention Pulse Fitness")
    if len(sec.get("Pulse Fitness worked example", "").split()) < 150:
        errs.append("worked example is too thin (under 150 words)")
    # Common mistakes: 3 to 5 bullets. Check yourself: 3 to 5 questions.
    n_mis = count_list_items(sec.get("Common mistakes", ""))
    if not 3 <= n_mis <= 5:
        errs.append(f"{n_mis} common mistakes (need 3 to 5)")
    n_chk = len(re.findall(r"^\{\{check\b", sec.get("Check yourself", ""), re.M))
    if not 3 <= n_chk <= 5:
        errs.append(f"{n_chk} check-yourself questions (need 3 to 5)")
    # Each {{check ...}} block is rendered once to confirm it has exactly one correct answer.
    block = None
    for line in sec.get("Check yourself", "").split("\n"):
        if line.strip().startswith("{{check"):
            block = []
        elif line.strip() == "}}" and block is not None:
            try:
                render_check(block, where)
            except LectureError as e:
                errs.append(str(e) + " (mark the single right answer with ' | correct' at the end of its a: line)")
            block = None
        elif block is not None:
            block.append(line)

    # In-class activity must name its team size, steps, deliverable, rubric and 30-minute length.
    act = sec.get("In-class activity", "")
    for need in ("Team size", "Steps", "Deliverable", "Rubric", "30 minutes"):
        if need.lower() not in act.lower():
            errs.append(f"activity missing '{need}'")
    # The rubric table's last column holds the points; they must add up to 25.
    pts = [int(m) for m in re.findall(r"\|\s*(\d+)\s*\|\s*$", act, re.M)]
    if pts and sum(pts) != 25:
        errs.append(f"activity rubric points sum to {sum(pts)} (need 25)")
    if not pts:
        errs.append("activity rubric table needs a final numeric Points column that sums to 25")

    src = sec.get("Sources & further reading", "")
    if count_list_items(src) < 2:
        errs.append("Sources & further reading needs at least 2 bullets")

    # Word count of the notes, ignoring {{...}} directives.
    words = len(re.sub(r"\{\{.*?\}\}", " ", body, flags=re.S).split())
    if words < 1500:
        errs.append(f"lecture notes are thin ({words} words; need at least 1500)")
    if EM_DASH in text:
        errs.append("contains an em dash (style rule: none)")
    # Counts such as "15 weeks" must come from plan tokens, not be typed by hand.
    for noun, n, rx in plan.hardcoded_count_patterns():
        m = rx.search(re.sub(r"\{\{.*?\}\}", " ", text, flags=re.S))
        if m:
            errs.append(f"hand-typed course count '{m.group(0)}': use a [[plan:...]] token (see AUTHORING.md section 11)")
    if re.search(r"\bTODO\b|lorem ipsum|\bTBD\b", text, re.I):
        errs.append("contains TODO, TBD or lorem ipsum")
    if re.search(r"!\[|<img|src=\"https?://|<script", text):
        errs.append("images, scripts and external src are not allowed in lecture markdown")
    if lec["source"] == "gap" and "gap-filled" not in text.lower() + meta.get("status", ""):
        errs.append("gap-filled lecture must say so")
    return errs


def main(argv):
    """Check the named lectures (or every lecture file that exists), print one line per lecture with its errors, and return 1 if any failed, otherwise 0."""
    ids = [a for a in argv if not a.startswith("--")]
    bad = checked = 0
    for lec in plan.lectures():
        if lec["kind"] != "lecture" or (ids and lec["id"] not in ids):
            continue
        if not os.path.exists(lecture_md_path(lec)):
            continue
        checked += 1
        errs = check_lecture(lec)
        print(f"{'OK ' if not errs else 'ERR'} {lec['id']:>3} {lec['title'][:60]}")
        for e in errs:
            print(f"      - {e}")
        bad += bool(errs)
    print(f"{checked} lecture(s) checked, {bad} with errors.")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
