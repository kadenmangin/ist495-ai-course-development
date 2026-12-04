"""Build docs/grades.html: the practice grade tracker.

The page is static. It embeds window.GRADES_DATA (built here from course/plan.json, the quiz banks and the
assignment and lab files) and docs/assets/grades-core.js + grades.js do the rest in the browser, keeping
results in localStorage. Weights come from the same plan data that generates the syllabus grading table;
nothing is invented, and a missing maximum score is an error, not a guess.
"""
import json
import os
import re

import flow
import plan
from common import COURSE, DOCS, esc, read, write
from render import crumbs, page

# Disclaimer shown on the page and stored in the data.
NOTE = "Practice tracker. Your official grades are in Canvas."


class GradesError(Exception):
    """Raised when a point value needed by the tracker is missing. The build stops rather than guessing."""
    pass


def bank_points(bank_id):
    """Total points of a quiz or exam bank (the sum of its item points).

    bank_id: a page id such as "week-03-quiz", "midterm" or "final". Raises GradesError if the bank is missing or has no points.
    """
    # banks are named week-NN.json, midterm.json, final.json; the page id is week-NN-quiz
    path = os.path.join(COURSE, "quizbank", f"{bank_id.removesuffix('-quiz')}.json")
    if not os.path.exists(path):
        raise GradesError(f"no quiz bank for {bank_id}")
    items = json.loads(read(path)).get("items", [])
    total = sum(i.get("points", 0) for i in items)
    if total <= 0:
        raise GradesError(f"{bank_id}: bank has no points")
    return total


def assignment_points(item_id):
    """Read the Points row from an assignment's own table (for example "| **Points** | 100 |") and return it as an int."""
    text = read(os.path.join(COURSE, "assignments", f"{item_id}.md"))
    m = re.search(r"\|\s*\*\*Points\*\*\s*\|\s*(\d+)\s*\|", text)
    if not m:
        raise GradesError(f"{item_id}: could not find the Points row in the assignment")
    return int(m.group(1))


def lab_points(item_id):
    """(max points, is credit/no-credit)."""
    text = read(os.path.join(COURSE, "labs", item_id, "README.md"))
    m = re.search(r"\*\*Points:\*\*\s*(\d+)", text)
    if m:
        return int(m.group(1)), False
    if re.search(r"\*\*Points:\*\*\s*credit\s*/\s*no-credit", text, re.I):
        return 1, True
    raise GradesError(f"{item_id}: could not find the Points line in the lab README")


def stem(href):
    """File name without folder or extension: "labs/lab-01.html" gives "lab-01"."""
    return os.path.splitext(os.path.basename(href))[0]


def build_data(man=None):
    """Build the data object the tracker page embeds: grade weights, the quiz-drop rule, one entry per graded item (quiz, exam, assignment, lab, participation) and the items in each week.

    man: optional page-flow manifest (defaults to the current one).
    """
    data = plan.load()
    man = man or flow.build_manifest()
    grading = {g["component"]: g for g in data["grading"]}
    weights = {c: g["weight"] for c, g in grading.items()}
    n_labs = len(data["labs"])
    lab_weight = weights["labs"]
    # Same split the syllabus states: Lab 00 is credit/no-credit and counts 1; the other labs share the rest evenly.
    other_lab = (lab_weight - 1) / (n_labs - 1) if n_labs > 1 else 1
    titles = {a["id"]: a["title"] for a in data["assignments"]}
    titles.update({l["id"]: l["title"] for l in data["labs"]})

    # Walk the weekly flow and keep only the pages that carry a score.
    items, weeks = [], []
    for w in man["weeks"]:
        ids = []
        for s in w["steps"]:
            key, href = s["key"], s["href"]
            if key not in ("quiz", "assignment", "lab"):
                continue
            item_id = stem(href)
            it = {"id": item_id, "week": w["n"], "href": href, "label": s["label"], "title": s["title"]}
            if key == "quiz":
                it["kind"] = {"midterm": "midterm", "final": "final"}.get(item_id, "quiz")
                it["max"] = bank_points(item_id)
                if it["kind"] == "quiz":
                    it["label"] = f"Week {w['n']} quiz"
            elif key == "assignment":
                it.update(kind="assignment", max=assignment_points(item_id), weight=1,
                          title=titles.get(item_id, s["title"]))
            else:
                mx, credit = lab_points(item_id)
                it.update(kind="lab", max=mx, weight=1 if credit else other_lab, title=titles.get(item_id, s["title"]))
                if credit:
                    it["credit"] = True
            items.append(it)
            ids.append(item_id)
        weeks.append({"n": w["n"], "title": w["title"], "items": ids})
    # Participation is graded outside the site, so it is a manual entry out of 100.
    items.append({"id": "participation", "kind": "participation", "week": None, "href": "syllabus.html",
                  "label": "Participation & discussion", "title": "Discussion posts and in-class activities", "max": 100})
    return {"weights": weights, "quizDrop": data["course"].get("quiz_drop_lowest", 0), "items": items, "weeks": weeks,
            "labels": {g["component"]: g["label"] for g in data["grading"]}, "note": NOTE}


def build():
    """Write docs/grades.html with the tracker data embedded in it, and return that data.

    The page itself is static; the scripts grades-core.js and grades.js do the calculations in the browser.
    """
    data = build_data()
    # Embed as JSON inside a script tag; escaping "</" stops the data from closing the tag early.
    data_json = json.dumps(data, ensure_ascii=False).replace("</", "<\\/")
    body = (crumbs(("Course Home", "index.html"), ("Grades", None))
            + "<h1>Grades</h1>"
            + f'<p class="g-note" role="note"><b>{esc(NOTE)}</b> Scores are saved only in this browser. '
              "Quizzes and exams record themselves when you submit; type in assignment and lab scores as you receive them.</p>"
            + '<div id="grades-root"><noscript>The grade tracker needs JavaScript. It runs entirely in your browser '
              "and makes no network requests.</noscript></div>")
    out = page("Grades", "Practice grade tracker for IST 420: quiz results, assignment and lab scores, and a running course percentage.",
               body, depth=0, active="Grades", main_class="wide", css=["grades.css"],
               js=["assets/grades-core.js", "assets/grades.js"],
               head_extra=f"<script>window.GRADES_DATA = {data_json};</script>\n")
    write(os.path.join(DOCS, "grades.html"), out)
    return data


# Run directly to rebuild just this page.
if __name__ == "__main__":
    d = build()
    print(f"wrote docs/grades.html ({len(d['items'])} tracked items)")
