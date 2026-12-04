"""AI grading of written answers in the browser, done once at submit: the client rules under Node, and a whole quiz page under
jsdom with a stubbed endpoint. No key and no network are used.

Weekly quizzes can include short written answers. When a student submits, the browser sends each written answer
once to the site's grading endpoint (/api/grade) and shows an AI-assisted score. The JavaScript for this lives
in docs/assets (quiz-core.js and quiz-engine.js). These tests run it under Node and jsdom (a pretend browser)
with a fake endpoint, and check which pages carry the AI configuration."""
import json
import os
import re
import shutil
import subprocess

import pytest

from common import DOCS, REPO

# Path to node, or None if not installed.
NODE = shutil.which("node")
# Folder holding the JavaScript check scripts.
JS = os.path.join(REPO, "tests", "js")
# Skip markers: the core check needs Node; the page check also needs the jsdom package.
needs_node = pytest.mark.skipif(NODE is None, reason="node is not installed")
needs_jsdom = pytest.mark.skipif(not os.path.isdir(os.path.join(REPO, "scripts", "dev", "node_modules", "jsdom")),
                                 reason="jsdom is not installed (cd scripts/dev && npm install)")


def run_node(script):
    """Run one JS check script from tests/js and return its JSON report (the last line it prints).

    Fails the test if node exits with an error.
    """
    out = subprocess.run([NODE, os.path.join(JS, script)], capture_output=True, text=True, timeout=180)
    assert out.returncode == 0, out.stderr
    return json.loads(out.stdout.strip().splitlines()[-1])


@pytest.fixture(scope="module", autouse=True)
def built():
    """Build the course and quiz pages once before any test here runs (autouse), so the pages under test exist."""
    for script in ("build_pages.py", "build_quizzes.py"):
        r = subprocess.run(["python3", os.path.join(REPO, "scripts", "site", script)], capture_output=True, text=True, timeout=600)
        assert r.returncode == 0, r.stdout[-1500:] + r.stderr[-1500:]


@needs_node
def test_client_rules_scaling_and_the_grades_record():
    """Prove the browser-side rules for written answers work: how a score is scaled to quiz points and recorded in the Grades tab."""
    rep = run_node("written_core_check.js")
    assert rep["problems"] == [], rep["problems"]


@needs_node
@needs_jsdom
def test_quiz_page_grades_written_answers_once_at_submit_and_records_the_score():
    """Prove a whole quiz page, run in a simulated browser, grades written answers exactly once when the student submits and records the score."""
    rep = run_node("written_page_check.js")
    assert rep["problems"] == [], rep["problems"]


def test_only_weekly_quizzes_with_rubrics_get_the_ai_check():
    """Prove only weekly quizzes that have written questions carry the AI-grading config, the config holds only ids (never rubric text), and exams carry none."""
    for name in os.listdir(os.path.join(DOCS, "quizzes")):
        page = open(os.path.join(DOCS, "quizzes", name), encoding="utf-8").read()
        # The AI config is embedded in a page as `window.IST420_WRITTEN = {...};`.
        m = re.search(r"window\.IST420_WRITTEN = (\{.*?\});</script>", page)
        # Quiz file name without the ".html" suffix is the id of its question bank.
        bank_id = name[:-5]
        # A written answer appears in the page data as an item of type "short" (JSON may or may not have a space).
        has_short = '"type": "short"' in page or '"type":"short"' in page
        if has_short:
            assert m, f"{name} has written questions but no AI config"
            cfg = json.loads(m.group(1))
            # Each id is namespaced by the bank id so a question from another quiz cannot be sent.
            assert cfg["api"].endswith("/api/grade") and all(i.startswith(bank_id + "/") for i in cfg["ids"])
            assert set(cfg) == {"api", "ids"}, "the page config carries ids only, never rubric text"
        else:
            assert not m
    for name in os.listdir(os.path.join(DOCS, "exams")):
        assert "IST420_WRITTEN" not in open(os.path.join(DOCS, "exams", name), encoding="utf-8").read()


def test_existing_scoring_files_still_hold_the_multiple_choice_logic():
    """Prove the new written-answer feature left the multiple-choice scoring code and students' saved-attempt storage key unchanged."""
    core = open(os.path.join(DOCS, "assets", "quiz-core.js"), encoding="utf-8").read()
    assert 'if (item.type === "mc")' in core and "applyWritten" in core
    engine = open(os.path.join(DOCS, "assets", "quiz-engine.js"), encoding="utf-8").read()
    # Changing this storage key would silently erase students' saved quiz attempts in their browsers.
    assert 'ist420-" + BANK.id + "-attempt-v2"' in engine, "existing storage keys are unchanged"
