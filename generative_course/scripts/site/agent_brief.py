#!/usr/bin/env python3
"""Print a self-contained work brief for one authoring task, derived from course/plan.json.

  python3 scripts/site/agent_brief.py 4b            # write lecture 4B (page, script, diagrams, widget)
  python3 scripts/site/agent_brief.py bank 4        # write the Week 4 quiz bank (after 4A and 4B exist)
  python3 scripts/site/agent_brief.py exam midterm  # write the midterm bank (after Weeks 1-8 lectures exist)
  python3 scripts/site/agent_brief.py exam final
"""
import glob
import os
import sys

# Allow importing sibling modules (plan, common, lectures) when this file is run directly.
sys.path.insert(0, os.path.dirname(__file__))
import plan
from common import LECTURES, REPO, read
from lectures import anchors

# Command shown in the briefs so the writing agent activates the course's Python environment.
PY = "source course/.venv/bin/activate"


def lecture_brief(lid):
    """Build the work brief (Markdown text) for writing one lecture.

    lid: lecture id such as "4b". The brief lists what to read, the lecture's scope and visual, the files to create, the quality bar and the checks that must pass.
    """
    lec = plan.lecture(lid)
    w = plan.week(lec["week"])
    # The other lecture in the same week, named in the brief so the agent does not duplicate its content.
    other = [l for l in plan.lectures() if l["week"] == lec["week"] and l["id"] != lid][0]
    # Zero-padded week number and the lecture letter, used to build file names such as week-04-b.md.
    nn, x = f"{lec['week']:02d}", lec["letter"]
    deck = ""
    # Lectures based on an instructor deck point to that deck file; gap-filled lectures have no deck.
    if lec["source"] == "deck":
        files = glob.glob(os.path.join(REPO, "reference", "class_decks", f"{lec['deck']}[-_]*"))
        deck = files[0] if files else "(deck file not found; use my_notes.txt)"
    # Neighbouring lectures, so the brief can ask for a recap of the previous and a preview of the next.
    prev_l = None
    ls = plan.lectures()
    i = [l["id"] for l in ls].index(lid)
    prev_l = ls[i - 1] if i > 0 else None
    next_l = ls[i + 1] if i < len(ls) - 1 else None
    # Earlier course material the agent may consult for phrasing (listed but not used further below).
    legacy = sorted(glob.glob(os.path.join(REPO, "course", "legacy", "lectures", "week-*.md")))
    # The brief is built as a list of lines and joined at the end.
    out = [f"# Work brief: Lecture {lid.upper()} (Week {lec['week']}, Lecture {x.upper()})",
           "",
           f"Repo root: `{REPO}`. Activate the environment with `{PY}` from the repo root.",
           "",
           "## Read first, in this order",
           f"1. `course/AUTHORING.md` (the contract; follow it exactly).",
           f"2. `course/plan.json` entry for week {lec['week']} and the `objectives` map.",
           f"3. `course/assignments/CASE-pulse-fitness.md` and, for models, `course/assignments/assignment-04-solutions.md`, "
           f"`assignment-03-solutions.md`.",
           (f"4. The instructor's deck for this lecture: `{deck}` (topics, order and depth only; rewrite everything in your own words)."
            if lec["source"] == "deck" else
            "4. This lecture has **no deck** (gap-filled). Draft it from `reference/my_notes.txt` (find the matching section), "
            "the legacy course content in `course/legacy/lectures/` (earlier Pulse Fitness phrasing of related topics) and your own "
            "knowledge of the DWT textbook topics. Set `status: gap-filled` and `STATUS: gap-filled, review needed`."),
           "5. `reference/my_notes.txt`: the instructor's own notes (contains errors; see AUTHORING.md section 8).",
           "",
           "## This lecture",
           f"- **Title:** {lec['title']}",
           f"- **Week topic:** {w['title']}  |  **Reading:** {w['reading']}",
           f"- **Source:** {lec['source']}" + (f" (deck {lec['deck']})" if lec["source"] == "deck" else ""),
           f"- **Scope to cover:** {lec['scope']}",
           f"- **Signature visual / interactive:** {lec['visual']}",
           f"- **Widget file to create:** `docs/assets/widgets/{lec.get('widget') or 'NAME'}.js` registered as "
           f"`{lec.get('widget') or 'NAME'}` (you may build something better than the description if it teaches the same idea; "
           "keep the file name).",
           f"- **Sibling lecture this week (do not duplicate it):** {other['id'].upper()}: {other['title']}. Scope: {other['scope']}",
           (f"- **Previous lecture:** {prev_l['id'].upper()}: {prev_l['title']}" if prev_l else "- This is the first lecture of the course."),
           (f"- **Next lecture (preview it in the summary and in the script's last segment):** {next_l['id'].upper()}: {next_l['title']}"
            if next_l else "- This is the last lecture of the course."),
           "",
           "## Files you write (and only these)",
           f"- `course/lectures/week-{nn}-{x}.md`",
           f"- `course/lectures/scripts/week-{nn}-{x}-script.md`",
           f"- `course/lectures/diagrams/w{nn}{x}-*.svg` (at least one; two or three is better; optional generator scripts in `course/lectures/diagrams/src/`)",
           f"- `docs/assets/widgets/{lec.get('widget') or 'NAME'}.js`",
           "",
           "## Quality bar",
           "- Write like an excellent lecturer who respects the student: accurate, concrete, Pulse Fitness examples that carry real reasoning.",
           "- The script must reach 7,500 to 8,500 narrated words through real teaching (worked reasoning, contrasts, short Pulse Fitness stories, "
           "analogies, common-error walkthroughs), never by repeating yourself. It must teach the same content as the lecture page, in the same order.",
           "- Diagrams: accurate UML where UML applies. View your SVG source for sanity; keep text inside shapes.",
           "- Widget: it must teach a specific idea interactively and pass `node scripts/dev/widget_smoke.js <name>`.",
           "- Do not run `build_pages.py`, `build_quizzes.py`, or the video pipeline. Do not edit shared files (plan.json, scripts/site/*, CSS, widgets-core.js).",
           "- Do not write quiz items; the quiz bank is a separate task done after both lectures of the week exist.",
           "",
           "## Done means",
           f"`python3 scripts/site/lecture_check.py {lid}` clean, `python3 scripts/site/script_tools.py {lid}` clean (it also writes scenes.json, narration.txt and the placeholder .vtt),"
           f" `python3 scripts/site/check_originality.py {lid}` clean, `node scripts/dev/widget_smoke.js {lec.get('widget') or 'NAME'}` passing."
           " Reply with the short report described in AUTHORING.md section 10."]
    return "\n".join(out)


def bank_brief(n):
    """Build the work brief for writing a week's quiz bank (n is the week number)."""
    n = int(n)
    w = plan.week(n)
    lines = [f"# Work brief: Week {n} quiz bank", "",
             f"Repo root: `{REPO}`. Activate with `{PY}`.", "",
             "Read `course/AUTHORING.md` section 7 (quiz and exam banks) and section 8 (corrections) first, then the two lecture pages "
             "below (the quiz covers both). Write `course/quizbank/week-%02d.json`." % n, "",
             f"Quiz id: `week-{n:02d}-quiz`; title: `Week {n} Quiz: {w['title']}`; `\"week\": {n}`; `\"minutes\": 15`; `\"kind\": \"quiz\"`.",
             "About 10 items worth 10 points in total (ten 1-point items). Draw items from BOTH lectures roughly evenly; mix types "
             "(mostly mc, one or two multi, a numeric where the topic has numbers, one short answer); at least one Analysis item; "
             "2 or 3 variants per item. Items cite `ref` anchors from the lists below.", ""]
    # List each lecture of this week with the anchors (headings) the quiz items are allowed to cite.
    for lec in plan.lectures():
        if lec["week"] != n:
            continue
        p = os.path.join(LECTURES, f"{lec['page']}.md")
        if os.path.exists(p):
            a = sorted(anchors(read(p)))
            lines += [f"## Lecture {lec['id'].upper()}: {lec['title']}", f"File: `course/lectures/{lec['page']}.md` (read it in full).",
                      f"Allowed `ref` anchors (use as `{lec['page']}#anchor`): " + ", ".join(f"`{x}`" for x in a), ""]
        else:
            lines += [f"## Lecture {lec['id'].upper()}: {lec['title']}", "(lecture file not written yet)", ""]
    lines += ["Done means: `python3 scripts/site/bank.py week-%02d` clean and `python3 scripts/site/check_originality.py` clean. "
              "Reply with the short report from AUTHORING.md section 10." % n]
    return "\n".join(lines)


def exam_brief(kind):
    """Build the work brief for writing an exam bank; kind is "midterm" or "final". Coverage rules come from the exams section of plan.json."""
    ex = plan.load()["exams"][kind]
    lines = [f"# Work brief: {kind} exam bank", "", f"Repo root: `{REPO}`. Activate with `{PY}`.", "",
             "Read `course/AUTHORING.md` section 7 and 8, then skim every lecture page the exam covers (and the weekly banks in "
             "`course/quizbank/`). Write `course/quizbank/%s.json`." % kind, "",
             f"Bank id `{kind}`, `\"kind\": \"exam\"`, title `{kind.capitalize()} Exam`, `\"minutes\": {ex['minutes']}`. About {ex['target_items']} items, "
             "points summing to exactly 100 (mix of 1.5, 2 and 2.5 point items; short answers worth more). 2 or 3 variants per item. "
             "Add an optional `\"section\"` string on each item (for example \"Section I: Concepts\", \"Section II: Diagrams and models\", "
             "\"Section III: Applied scenarios\"); sections display in the order they first appear."]
    # The midterm covers a fixed span of weeks evenly; the final is cumulative and weighted toward the later weeks.
    if kind == "midterm":
        lo, hi = ex["covers_weeks"]
        lines += [f"Cover Weeks {lo} to {hi} evenly by points (about 5 items per week), every item `week` between {lo} and {hi}. "
                  "Include diagram-reading items whose variants change the diagram (inline SVG in `context`)."]
    else:
        a, b = ex["late_weeks"]
        lines += [f"Cumulative. About {round(ex['late_weight'] * 100)}% of the points must come from Weeks {a} to {b} and the rest from Weeks 1 to {a - 1}. "
                  "Include several integrative Pulse Fitness scenario items (a design-review style scenario split into separately gradable items)."]
    lines += ["", "Lecture pages and their allowed `ref` anchors:"]
    for lec in plan.lectures():
        p = os.path.join(LECTURES, f"{lec['page']}.md")
        if os.path.exists(p):
            lines.append(f"- {lec['page']} (week {lec['week']}): " + ", ".join(f"`{x}`" for x in sorted(anchors(read(p)))))
    lines += ["", f"Done means: `python3 scripts/site/bank.py {kind}` clean and originality check clean. Reply with the short report."]
    return "\n".join(lines)


# Command line: no arguments prints the usage text; "bank N" and "exam KIND" print those briefs; anything else is treated as a lecture id.
if __name__ == "__main__":
    a = sys.argv[1:]
    if not a:
        print(__doc__)
    elif a[0] == "bank":
        print(bank_brief(a[1]))
    elif a[0] == "exam":
        print(exam_brief(a[1]))
    else:
        print(lecture_brief(a[0]))
