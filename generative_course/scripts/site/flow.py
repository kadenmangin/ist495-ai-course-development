"""The guided weekly flow: the one place that defines the order of pages inside a week.

Every week follows the same path:

    Overview -> Lecture A -> Lecture B -> Assignment -> Lab -> Quiz

The path is derived from course/plan.json (weeks, lectures, quiz weeks, when each lab and assignment
is assigned) and from which source files exist, so adding a week means adding its entries to plan.json
and its files, then rerunning the build. Nothing here, and nothing in any page, hard-codes a link.

Rules:
- A step whose source does not exist yet is skipped (never a broken link).
- An assignment or lab appears in the week it is assigned (it stays reachable from the schedule and
  due lists in the weeks it is due).
- The assessment slot holds the weekly quiz; the midterm takes it in the midterm week; the final exam is
  the last step of the last week in the plan. Weeks with no assessment simply end earlier.
- The last step of a week leads to the next week's overview; the last step of the last week leads to the
  course home page.

Every page in the flow ends with a single Next button, produced by

    flow.nav_html(href, depth)

where href is the page's path from docs/ (for example "lectures/week-03-a.html"). The button reads
"Next: Lecture B" inside a week, "Start Week 4" from the last page of a week, and "Back to course home"
after the last page of the course.
"""
import json
import os

import plan
from common import COURSE, DOCS, esc, write

# Where the last page of the course leads.
HOME = "index.html"
# The fixed order of steps within a week (the build below appends them in this order).
STEP_ORDER = ["overview", "lecture-a", "lecture-b", "assignment", "lab", "quiz"]
# Output file: the full flow, saved so the order can be inspected and tested.
MANIFEST_PATH = os.path.join(DOCS, "assets", "flow.json")


def _default_exists(path):
    """Real file-existence check; tests substitute a fake."""
    return os.path.exists(path)


def _num(item_id):
    """The number at the end of an id: "lab-03" gives 3."""
    return int(item_id.rsplit("-", 1)[1])


def build_manifest(data=None, exists=_default_exists):
    """Return {"home": ..., "weeks": [{"n", "title", "steps": [...]}]} for the given plan data.

    data: a plan dict (defaults to course/plan.json). exists: a path predicate, so tests can fake files.
    """
    data = data if data is not None else plan.load()
    weeks = data["weeks"]
    # The final exam is attached to the last week in the plan.
    last_week = max(w["n"] for w in weeks)
    out = []
    for w in weeks:
        n = w["n"]
        steps = [{"key": "overview", "label": "Overview", "short": "Overview", "title": w["title"],
                  "href": f"lectures/week-{n:02d}.html"}]
        for lec in w["lectures"]:
            letter = lec["id"][-1]
            page = f"week-{n:02d}-{letter}"
            # Exam-info sessions have no lecture file, so they are always kept.
            is_exam_info = lec.get("kind") == "exam-info"
            # A lecture whose Markdown source does not exist yet is skipped, so the flow never contains a broken link.
            if not (is_exam_info or exists(os.path.join(COURSE, "lectures", f"{page}.md"))):
                continue
            steps.append({"key": f"lecture-{letter}", "label": f"Lecture {letter.upper()}",
                          "short": f"Lecture {letter.upper()}", "title": lec["title"],
                          "href": f"lectures/{page}.html"})
        # Assignments and labs appear in the week they are assigned.
        for a in sorted((a for a in data["assignments"] if a["assigned"] == n), key=lambda a: a["id"]):
            if exists(os.path.join(COURSE, "assignments", f"{a['id']}.md")):
                steps.append({"key": "assignment", "label": f"Assignment {_num(a['id'])}", "short": "Assignment",
                              "title": a["title"], "href": f"assignments/{a['id']}.html"})
        for lab in sorted((l for l in data["labs"] if l["assigned"] == n), key=lambda l: l["id"]):
            if exists(os.path.join(COURSE, "labs", lab["id"], "README.md")):
                steps.append({"key": "lab", "label": f"Lab {_num(lab['id']):02d}", "short": "Lab",
                              "title": lab["title"], "href": f"labs/{lab['id']}.html"})
        # One assessment slot per week: the weekly quiz, replaced by the midterm in the midterm week; the final exam closes the last week.
        if n in data["quiz_weeks"] and exists(os.path.join(COURSE, "quizbank", f"week-{n:02d}.json")):
            steps.append({"key": "quiz", "label": "Quiz", "short": "Quiz", "title": f"Week {n} quiz",
                          "href": f"quizzes/week-{n:02d}-quiz.html"})
        if n == data["course"].get("midterm_week") and exists(os.path.join(COURSE, "quizbank", "midterm.json")):
            steps.append({"key": "quiz", "label": "Midterm exam", "short": "Midterm", "title": "Midterm exam",
                          "href": "exams/midterm.html"})
        if n == last_week and exists(os.path.join(COURSE, "quizbank", "final.json")):
            steps.append({"key": "quiz", "label": "Final exam", "short": "Final exam", "title": "Final exam",
                          "href": "exams/final.html"})
        out.append({"n": n, "title": w["title"], "steps": steps})
    return {"home": HOME, "weeks": out}


# In-memory copy of the manifest, built on first use.
_cache = None


def manifest():
    """Return the flow manifest, building it once and reusing it afterwards."""
    global _cache
    if _cache is None:
        _cache = build_manifest()
    return _cache


def reset():
    """Forget the cached manifest so the next call rebuilds it (used by tests)."""
    global _cache
    _cache = None


def sequence(man=None):
    """Every step of the course in order, each tagged with its week and position in that week."""
    man = man or manifest()
    seq = []
    for w in man["weeks"]:
        for i, s in enumerate(w["steps"]):
            seq.append(dict(s, week=w["n"], week_title=w["title"], index=i + 1, count=len(w["steps"])))
    return seq


def locate(href, man=None):
    """(sequence, position) of a page in the flow, or (sequence, None) when the page is not part of it."""
    seq = sequence(man)
    for i, s in enumerate(seq):
        if s["href"] == href:
            return seq, i
    return seq, None


def neighbours(href, man=None):
    """(previous, next) as dicts with href/label/title, or None. Next of the very last step is the home page."""
    man = man or manifest()
    seq, i = locate(href, man)
    if i is None:
        return None, None
    cur = seq[i]

    def describe(step):
        """Describe a neighbouring step for the Next button: address, label, title and button text. Crossing into a new week shows "Start Week N" (or "Next: ..." with the week named in the label)."""
        if step is None:
            return None
        if step["key"] == "overview":
            return {"href": step["href"], "label": f"Week {step['week']} Overview", "title": step["title"],
                    "button": f"Start Week {step['week']}"}
        if step["week"] != cur["week"]:
            return {"href": step["href"], "label": f"Week {step['week']} {step['label']}", "title": step["title"],
                    "button": f"Next: {step['label']}"}
        return {"href": step["href"], "label": step["label"], "title": step["title"],
                "button": f"Next: {step['label']}"}

    prev = describe(seq[i - 1]) if i > 0 else None
    if i < len(seq) - 1:
        nxt = describe(seq[i + 1])
    else:
        # The last step of the course leads back to the course home page.
        nxt = {"href": man["home"], "label": "Course home", "title": "Back to the start of the course",
               "button": "Back to course home"}
    return prev, nxt


def nav_html(href, depth=1, man=None):
    """One Next button for a page in the flow ("" for pages that are not part of it)."""
    _, nxt = neighbours(href, man)
    if nxt is None:
        return ""
    prefix = "../" * depth
    return ('<nav class="flow-nav" aria-label="Next">'
            f'<a class="flow-next" href="{prefix}{esc(nxt["href"])}" rel="next">'
            f'{esc(nxt["button"])}<span class="arrow" aria-hidden="true">\u2192</span></a></nav>')


def write_manifest():
    """Write docs/assets/flow.json so the order is visible, diffable and testable."""
    man = build_manifest()
    write(MANIFEST_PATH, json.dumps(man, indent=1, ensure_ascii=False) + "\n")
    return MANIFEST_PATH
