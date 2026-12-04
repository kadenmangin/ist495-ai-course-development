#!/usr/bin/env python3
"""Render every quiz and exam bank (course/quizbank/*.json) into an interactive page under
docs/quizzes/ or docs/exams/. Validates each bank first and refuses to publish a bank with errors.

Usage:  python3 scripts/site/build_quizzes.py"""
import json
import os
import sys

# Allow importing sibling modules, and the server/ folder (for rubric_store), when run directly.
sys.path.insert(0, os.path.dirname(__file__))
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "..", "server"))
import bank
import flow
import rubric_store
from common import DOCS, REPO, write
from exams_data import EXAMS
from quizzes_data import QUIZZES

# HTML template for one quiz or exam page. Placeholders in braces are filled in by render_one; the page loads the quiz engine scripts and reads its questions from window.QUIZ_BANK.
PAGE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{description}">
<link rel="stylesheet" href="../assets/style.css">
<link rel="stylesheet" href="../assets/quiz.css">
</head>
<body>
<div id="quizroot"></div>
{flow_bottom}
<noscript><p style="padding:1rem">This quiz needs JavaScript. It runs entirely in your browser and makes no network requests.</p></noscript>
<script>
window.QUIZ_BANK = {bank_json};
</script>
{written_config}<script src="../assets/quiz-core.js"></script>
<script src="../assets/grades-core.js"></script>
<script src="../assets/written-core.js"></script>
<script src="../assets/quiz-engine.js"></script>
</body>
</html>
"""


def render_one(b):
    """Write the HTML page for one quiz or exam bank and return its path.

    Quizzes go to docs/quizzes/ and exams to docs/exams/. For quizzes, the page is told which questions have an AI-grading rubric (ids only, never rubric or answer text).
    """
    kind = b.get("kind", "quiz")
    folder = "exams" if kind == "exam" else "quizzes"
    out_path = os.path.join(DOCS, folder, b["id"] + ".html")
    # Embed the bank as JSON in a script tag; replacing "</" stops any closing tag in the data from ending the script early.
    data = json.dumps(b, ensure_ascii=False).replace("</", "<\\/")
    title = b["title"]
    desc = f"Randomized, auto-graded {title} for IST 420 Systems Analysis and Design."
    href = f"{folder}/{b['id']}.html"
    written_config = ""
    if kind == "quiz":
        # Which questions have an AI-grading rubric on the server. Ids only: no rubric or answer text goes in the page.
        prefix = b["id"] + "/"
        ids = sorted(q for q in rubric_store.load().get("rubrics", {}) if q.startswith(prefix))
        if ids:
            cfg = json.dumps({"api": os.environ.get("IST420_API_BASE", "").rstrip("/") + "/api/grade", "ids": ids})
            written_config = f"<script>window.IST420_WRITTEN = {cfg};</script>\n"
    nav = flow.nav_html(href)
    # title is HTML-escaped for the <title> tag; the flow navigation is added at the bottom when the page is part of the course flow.
    write(out_path, PAGE.format(title=title.replace("&", "&amp;"), description=desc, bank_json=data, written_config=written_config,
                                flow_bottom=f'<div class="flow-page flow-bottom">{nav}</div>' if nav else ""))
    return out_path


def main():
    """Validate every quiz and exam bank, render the valid ones, and refresh the navigation manifest. A bank with errors is skipped, not published. Returns 1 if any bank was skipped, otherwise 0."""
    anchor_index = bank.lecture_anchor_index()
    written, bad = [], 0
    for b in QUIZZES + EXAMS:
        errs = bank.check_bank(b["id"], b, anchor_index)
        if errs:
            bad += 1
            print(f"SKIPPED {b['id']}: {len(errs)} error(s); run scripts/site/bank.py {b['id'].replace('-quiz', '')}")
            continue
        written.append(render_one(b))
    flow.write_manifest()
    for p in written:
        print("wrote", os.path.relpath(p, REPO))
    print(f"{len(written)} page(s) written, {bad} bank(s) skipped.")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
