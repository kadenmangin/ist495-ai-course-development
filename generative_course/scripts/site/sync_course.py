#!/usr/bin/env python3
"""Regenerate the derived blocks of course/syllabus.md from course/plan.json.

Blocks live between `<!-- BEGIN:name -->` and `<!-- END:name -->` markers. Everything
inside a block is rewritten on every run; everything outside is hand-written prose.
Run directly or via build_pages.py. Idempotent."""
import os
import re
import sys

sys.path.insert(0, os.path.dirname(__file__))
import plan
from common import COURSE, LECTURES, read, split_front_matter, write

# The hand-written syllabus whose generated blocks this script refreshes.
SYLLABUS = os.path.join(COURSE, "syllabus.md")


def compress(nums):
    """Turn a list of week numbers into a compact range string, for example [1, 2, 3, 5] becomes '1–3, 5'."""
    nums = sorted(nums)
    out, i = [], 0
    while i < len(nums):
        j = i
        # Extend j to the end of a run of consecutive numbers.
        while j + 1 < len(nums) and nums[j + 1] == nums[j] + 1:
            j += 1
        out.append(str(nums[i]) if i == j else f"{nums[i]}–{nums[j]}")
        i = j + 1
    return ", ".join(out)


def word(n):
    """Spell out a number from 1 to 15 in English; larger numbers are returned as digits."""
    names = {1: "one", 2: "two", 3: "three", 4: "four", 5: "five", 6: "six", 7: "seven", 8: "eight", 9: "nine",
             10: "ten", 11: "eleven", 12: "twelve", 13: "thirteen", 14: "fourteen", 15: "fifteen"}
    return names.get(n, str(n))


def lecture_objectives(week_no):
    """CO tags declared in the front matter of that week's lecture files."""
    cos = set()
    for lec in plan.lectures():
        if lec["week"] != week_no:
            continue
        path = os.path.join(LECTURES, f"{lec['page']}.md")
        if os.path.exists(path):
            meta, _ = split_front_matter(read(path))
            cos.update(re.findall(r"CO-\d+", meta.get("objectives", "")))
    return cos


def block_course_shape():
    """Return the paragraph describing how the course is organized (weeks, lectures per week, video counts, gap-filled drafts)."""
    p = plan.load()
    c = plan.counts()
    wk = plan.weeks()
    return (f"The course runs {word(c['weeks'])} weeks. Every week has two lectures (A and B), and each lecture has a "
            f"narrated one-hour video, a script, interactive diagrams, ungraded check-yourself questions and a "
            f"30-minute team activity. That is {c['video_lectures']} narrated lectures"
            f"{' plus an exam session' if c['lectures'] > c['video_lectures'] else ''}. "
            f"{c['gap_lectures']} of the {c['lectures']} sessions were drafted without a class deck and are marked as "
            f"gap-filled drafts until reviewed.")


def block_objectives():
    """Return the numbered list of course learning objectives, as markdown."""
    lines = ["By the end of the course, a successful student can:", ""]
    for i, (k, v) in enumerate(plan.objectives().items(), 1):
        lines.append(f"{i}. **{k}.** {v}")
    return "\n".join(lines)


def block_grading():
    """Return the grading table (component, weight, details) as markdown.

    All numbers come from the plan: weights, how many quizzes or posts are dropped, exam lengths and so on.
    """
    p = plan.load()
    c = p["course"]
    qw = plan.quiz_weeks()
    ex = p["exams"]
    disc_weeks = [w["n"] for w in plan.weeks() if w.get("discussion")]
    rows = ["| Component | Weight | Details |", "|---|---|---|"]
    g = {x["component"]: x for x in p["grading"]}
    rows.append(f"| Weekly quizzes | {g['quizzes']['weight']}% | {len(qw)} quizzes (Weeks {compress(qw)}; none in the "
                f"midterm-session or final-wrap-up weeks). Lowest **{c['quiz_drop_lowest']}** dropped. About 10 items "
                "each, drawn from both lectures that week; shuffled and varied on every attempt; auto-graded. |")
    # Each row is one markdown table line; the per-assignment weight is the group weight divided by the number of assignments.
    rows.append(f"| Assignments ({len(p['assignments'])}) | {g['assignments']['weight']}% | The Pulse Fitness case, "
                f"{g['assignments']['weight'] / len(p['assignments']):.2f}% each. |")
    # Lab 00 (setup) is credit/no-credit worth 1%; the remaining weight is shared equally by the other labs.
    rows.append(f"| Labs ({len(p['labs'])}) | {g['labs']['weight']}% | Lab 00 setup (credit/no-credit, 1%) + Labs "
                f"01–{len(p['labs']) - 1:02d} ({(g['labs']['weight'] - 1) / (len(p['labs']) - 1):.0f}% each). |")
    rows.append(f"| Midterm exam | {g['midterm']['weight']}% | Week {plan.midterm_week()}, covers Weeks "
                f"{ex['midterm']['covers_weeks'][0]}–{ex['midterm']['covers_weeks'][1]}. About "
                f"{ex['midterm']['target_items']} items, {ex['midterm']['minutes']} minutes. |")
    late = ex["final"]["late_weeks"]
    rows.append(f"| Final exam | {g['final']['weight']}% | {plan.load()['course']['final_label']}. Cumulative, about "
                f"{round(ex['final']['late_weight'] * 100)}% weighted toward Weeks {late[0]}–{late[1]}. About "
                f"{ex['final']['target_items']} items, {ex['final']['minutes']} minutes. |")
    rows.append(f"| Participation & discussion | {g['participation']['weight']}% | Canvas discussion (3%, "
                f"{len(disc_weeks) - c['discussion_drop_lowest']} counted posts out of {len(disc_weeks)} prompts; lowest "
                f"{c['discussion_drop_lowest']} dropped) + in-class activity engagement (2%, the 30-minute team activity "
                "in each lecture, scored out of 25). |")
    return "\n".join(rows)


def block_formats():
    """Return the bullet list that explains the format of each kind of graded work (quizzes, assignments, labs, exams, auto-grading)."""
    p = plan.load()
    ex = p["exams"]
    return "\n".join([
        "- **Quizzes:** about 10 items each, multiple choice, multiple answer, numeric and short answer. Each question has "
        "two or three variants; question order, answer order and the variant are chosen per attempt from a stored seed, "
        "so an attempt can be re-graded and reproduced.",
        "- **Assignments:** 2–5 page deliverables on the Pulse Fitness case, graded by rubric (each assignment page has "
        "a rubric scorer).",
        "- **Labs:** a Python module plus a short write-up. Graded by an autograder (`pytest`, ~70% of lab points) and a "
        "rubric for code quality and the write-up (~30%).",
        f"- **Midterm:** {ex['midterm']['minutes']} minutes, about {ex['midterm']['target_items']} items from a shuffled, "
        "varied bank. One double-sided page of notes; no devices.",
        f"- **Final:** {ex['final']['minutes']} minutes, about {ex['final']['target_items']} items, cumulative. Two "
        "double-sided pages of notes.",
        "- **Auto-grading:** quizzes and exams grade in the browser. Short answers are graded by keyword rules; when the "
        "rules cannot decide, the answer is marked *needs instructor review* instead of guessed."])


def label(ident):
    """Shorten an id such as 'assignment-03' or 'lab-02' to a display label such as 'Assignment 03' or 'Lab 02'."""
    return ident.replace("assignment-", "Assignment ").replace("lab-", "Lab ")


def due_text(week_no):
    """Return the 'Due this week' text for one week: labs and assignments due or assigned, the quiz, and the midterm.

    Returns a dash if nothing is due.
    """
    parts = []
    for kind, ident, title, verb in plan.due_items(week_no):
        lab = label(ident)
        parts.append(f"**{lab}: {title}** due" if verb == "due" else f"{lab} assigned")
    if week_no in plan.quiz_weeks():
        parts.append(f"Quiz {week_no}")
    if week_no == plan.midterm_week():
        parts.append("**Midterm exam**")
    return "; ".join(parts) if parts else "—"


def block_schedule():
    """Return the week-by-week schedule table as markdown, ending with a row for the finals period."""
    rows = ["| Wk | Topic | Reading | Due this week |", "|---|---|---|---|"]
    for w in plan.weeks():
        tops = " ".join(f"**{l['letter'].upper()}.** {l['title']}." for l in plan.lectures() if l["week"] == w["n"])
        rows.append(f"| {w['n']} | **{w['title']}.** {tops} | {w['reading']} | {due_text(w['n'])} |")
    fin = "; ".join(f"**{label(i)}: {t}** due"
                    for k, i, t, v in plan.finals_items())
    rows.append(f"| Finals | **Final exam.** Cumulative, integrative design-review scenario. | — | **Final exam**; {fin} |")
    return "\n".join(rows)


def block_deliverables():
    """Return the bullet list summarizing quizzes, assignments, labs and exams, plus a note on weeks with two things due."""
    p = plan.load()
    c = plan.counts()
    dbl = plan.double_due_weeks()
    lines = [f"- **{c['quizzes']} quizzes** (Weeks {compress(plan.quiz_weeks())}; lowest {p['course']['quiz_drop_lowest']} dropped)",
             f"- **{c['assignments']} assignments** (running *Pulse Fitness* case): "
             + " → ".join(a["title"] for a in p["assignments"]),
             f"- **{c['labs']} labs**: " + ", ".join(f"{l['title']}" for l in p["labs"]),
             f"- **Midterm** (Week {plan.midterm_week()}) and **Final** ({p['course']['final_label'].lower()})"]
    if dbl:
        wk = "; ".join(f"Week {w} ({' + '.join(i.replace('assignment-0', 'Assignment ').replace('lab-0', 'Lab ') for i in ids)})"
                       for w, ids in dbl.items())
        lines.append(f"- **Weeks with two deliverables due:** {wk}. Every other week has at most one lab or assignment due, "
                     "plus the weekly quiz.")
    return "\n".join(lines)


def block_mapping():
    """Return a table mapping each course objective to the quizzes, assignments, labs and exams that assess it.

    Quizzes are found through the objectives declared in lecture front matter; the exams column is fixed (M = midterm, F = final).
    """
    p = plan.load()
    obj = plan.objectives()
    rows = ["| Objective | Quizzes | Assignments | Labs | Exams |", "|---|---|---|---|---|"]
    for k, v in obj.items():
        qs = [w for w in plan.quiz_weeks() if k in lecture_objectives(w)]
        asg = [a["id"].replace("assignment-0", "A") for a in p["assignments"] if k in a["objectives"]]
        labs = [l["id"].replace("lab-", "L") for l in p["labs"] if k in l["objectives"]]
        # Shorten the objective text to its first sentence or clause, at most 70 characters, to keep the table narrow.
        short = v.split(".")[0].split(";")[0]
        rows.append(f"| {k}: {short[:70]} | {('Q' + compress(qs).replace(', ', ', Q')) if qs else 'see lectures'} | "
                    f"{', '.join(asg) or '—'} | {', '.join(labs) or '—'} | M, F |")
    return "\n".join(rows)


# Maps each block name (the name used in the BEGIN/END markers) to the function that generates its text.
BLOCKS = {"course-shape": block_course_shape, "objectives": block_objectives, "grading": block_grading,
          "formats": block_formats, "schedule": block_schedule, "deliverables": block_deliverables,
          "mapping": block_mapping}


def sync():
    """Rewrite every generated block in the syllabus file and save it.

    Blocks whose markers are missing are reported and skipped. Returns the number of blocks replaced.
    """
    text = read(SYLLABUS)
    changed = 0
    for name, fn in BLOCKS.items():
        # Matches '<!-- BEGIN:name -->' ... '<!-- END:name -->' across lines, capturing the start marker, the old content and the end marker.
        pat = re.compile(r"(<!-- BEGIN:%s -->)(.*?)(<!-- END:%s -->)" % (name, name), re.S)
        if not pat.search(text):
            print(f"sync_course: marker block '{name}' not found in syllabus.md")
            continue
        new = fn()
        # Keep both markers and replace only the content between them.
        text, n = pat.subn(lambda m: m.group(1) + "\n" + new + "\n" + m.group(3), text)
        changed += n
    write(SYLLABUS, text)
    return changed


# Run directly: refresh the syllabus and report how many blocks were rewritten.
if __name__ == "__main__":
    print(f"sync_course: refreshed {sync()} block(s)")
