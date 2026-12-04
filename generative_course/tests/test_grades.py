"""The Grades tab: storage and calculation (JS core under Node), the built page under jsdom, and the data
the page is built from (weights and maximums must come from the course files, not be invented).

The Grades tab is a practice tracker where students enter scores and see a running course grade (the official
grades live in Canvas). Its calculation code is JavaScript, tested through small Node scripts in tests/js; the
data it is built from is produced by scripts/site/grades.py and checked here directly.
"""
import json
import os
import re
import shutil
import subprocess

import pytest

import flow
import grades
import plan
from common import COURSE, DOCS, REPO

# Path to node, or None if not installed.
NODE = shutil.which("node")
# Folder holding the JavaScript check scripts used below.
JS = os.path.join(REPO, "tests", "js")
# Skip markers: the JS tests need Node, and the page test additionally needs the jsdom package.
needs_node = pytest.mark.skipif(NODE is None, reason="node is not installed")
needs_jsdom = pytest.mark.skipif(not os.path.isdir(os.path.join(REPO, "scripts", "dev", "node_modules", "jsdom")),
                                 reason="jsdom is not installed (cd scripts/dev && npm install)")


def run_node(script):
    """Run one JS check script from tests/js and return its JSON report.

    Input: the script file name. The report is the last line the script prints; the test fails if node errors.
    """
    out = subprocess.run([NODE, os.path.join(JS, script)], capture_output=True, text=True, timeout=180)
    assert out.returncode == 0, out.stderr
    return json.loads(out.stdout.strip().splitlines()[-1])


@pytest.fixture(scope="module", autouse=True)
def built():
    """Build the course and quiz pages once so the Grades page and its data exist on disk for these tests."""
    for script in ("build_pages.py", "build_quizzes.py"):
        r = subprocess.run(["python3", os.path.join(REPO, "scripts", "site", script)], capture_output=True, text=True, timeout=600)
        assert r.returncode == 0, r.stdout[-1500:] + r.stderr[-1500:]


@needs_node
def test_core_storage_and_calculations():
    """Prove the Grades JavaScript saves scores correctly and computes weighted grades, dropped quizzes and extra credit as designed."""
    rep = run_node("grades_check.js")
    assert rep["problems"] == [], rep["problems"]


@needs_node
@needs_jsdom
def test_grades_page_and_quiz_recording():
    """Prove the built Grades page works in a simulated browser and that finishing a quiz records its score there."""
    rep = run_node("grades_page_check.js")
    assert rep["problems"] == [], rep["problems"]


def test_weights_come_from_the_plan_and_sum_to_100():
    """Prove grade weights are copied from the plan (not invented), total 100 percent, and the dropped-quiz count matches the plan."""
    data = grades.build_data()
    plan_weights = {g["component"]: g["weight"] for g in plan.load()["grading"]}
    assert data["weights"] == plan_weights
    assert sum(data["weights"].values()) == 100
    assert data["quizDrop"] == plan.load()["course"]["quiz_drop_lowest"]


def test_every_flow_quiz_assignment_and_lab_is_tracked_once():
    """Prove each quiz, assignment and lab in the weekly flow appears in the tracker exactly once and in flow order."""
    data = grades.build_data()
    # Participation is a single overall component, not a per-page item, so it is excluded.
    tracked = [i["id"] for i in data["items"] if i["kind"] != "participation"]
    assert len(tracked) == len(set(tracked)), "an item is tracked twice"
    # The expected ids: the page file names of every graded step in the flow, in order.
    want = [os.path.splitext(os.path.basename(s["href"]))[0]
            for w in flow.manifest()["weeks"] for s in w["steps"] if s["key"] in ("quiz", "assignment", "lab")]
    assert tracked == want
    by_week = {w["n"]: w["items"] for w in data["weeks"]}
    assert all(i in tracked for ids in by_week.values() for i in ids)


def test_maximums_match_the_source_files():
    """Prove each item's maximum points matches the number written in its own assignment or lab file."""
    data = grades.build_data()
    for it in data["items"]:
        if it["kind"] == "assignment":
            text = open(os.path.join(COURSE, "assignments", f"{it['id']}.md"), encoding="utf-8").read()
            assert f"**Points** | {it['max']} |" in text, it["id"]
        elif it["kind"] == "quiz":
            assert it["max"] == 10
        elif it["kind"] in ("midterm", "final"):
            assert it["max"] == 100
        elif it["kind"] == "lab" and not it.get("credit"):
            readme = open(os.path.join(COURSE, "labs", it["id"], "README.md"), encoding="utf-8").read()
            assert f"**Points:** {it['max']}" in readme, it["id"]
    # Lab 00 is the one extra-credit item worth a single point.
    credit = [i for i in data["items"] if i.get("credit")]
    assert [i["id"] for i in credit] == ["lab-00"] and credit[0]["max"] == 1


def test_lab_weights_follow_the_syllabus_split():
    """Prove lab 00 carries 1 percent and the remaining labs split the rest of the lab weight evenly."""
    data = grades.build_data()
    labs = {i["id"]: i["weight"] for i in data["items"] if i["kind"] == "lab"}
    assert labs["lab-00"] == 1
    others = {v for k, v in labs.items() if k != "lab-00"}
    assert others == {(data["weights"]["labs"] - 1) / (len(labs) - 1)}


def test_grades_page_is_built_and_linked_from_the_nav():
    """Prove grades.html exists with its data and scripts, and that ordinary course pages link to it from the navigation bar."""
    page = open(os.path.join(DOCS, "grades.html"), encoding="utf-8").read()
    assert "Practice tracker. Your official grades are in Canvas." in page
    assert "window.GRADES_DATA" in page and "grades-core.js" in page and "grades.js" in page
    # The data is embedded in the page as `window.GRADES_DATA = {...};`; pull out that JSON object.
    data = json.loads(re.search(r"window\.GRADES_DATA = (\{.*?\});</script>", page, re.S).group(1))
    assert data["weights"] == grades.build_data()["weights"]
    # quiz and exam pages are drawn by the quiz engine with their own header and have no site nav
    for rel in ("index.html", "syllabus.html", "lectures/week-01.html", "lectures/week-03-a.html",
                "assignments/assignment-01.html", "labs/lab-00.html", "grades.html"):
        text = open(os.path.join(DOCS, rel), encoding="utf-8").read()
        assert re.search(r'<a href="[^"]*grades\.html"', text), f"{rel}: no Grades link in the nav"


def test_no_external_loads_on_the_grades_page():
    """Prove the Grades page works offline and privately: no external URLs, network calls or tracking in the page or its scripts."""
    page = open(os.path.join(DOCS, "grades.html"), encoding="utf-8").read()
    # Any http(s) src or href would load something from another website.
    assert not re.search(r'(src|href)="https?://', page)
    for f in ("grades-core.js", "grades.js"):
        src = open(os.path.join(DOCS, "assets", f), encoding="utf-8").read()
        # fetch, XMLHttpRequest or a URL in the scripts would mean data could leave the browser.
        assert not re.search(r"\bfetch\s*\(|XMLHttpRequest|https?://", src), f
