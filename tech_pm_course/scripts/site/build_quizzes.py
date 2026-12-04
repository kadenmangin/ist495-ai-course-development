#!/usr/bin/env python3
"""Render every quiz/exam in quizzes_data.py into a styled, interactive page
under docs/quizzes/ or docs/exams/, using the shared quiz-engine.js.

Usage:  python3 scripts/site/build_quizzes.py
Regenerates every page listed in QUIZZES; safe to re-run.

How it works: quizzes_data.py and exams_data.py hold every question as plain Python data. For each quiz or exam this script
turns that data into JSON, drops it into a small HTML page (PAGE_TEMPLATE) and writes the page to docs/quizzes/ or docs/exams/.
The browser-side quiz-engine.js then draws the questions, keeps time and grades the answers.
"""
import json
import os
import sys

# Make the data modules in this folder importable no matter where the script is run from.
sys.path.insert(0, os.path.dirname(__file__))
from quizzes_data import QUIZZES  # noqa: E402
from exams_data import EXAMS  # noqa: E402

# Every quiz and exam is built the same way.
ALL_ITEMS = QUIZZES + EXAMS

# REPO_ROOT is the tech_pm_course folder; DOCS is the generated website folder.
REPO_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
DOCS = os.path.join(REPO_ROOT, "docs")

# The HTML shell of a quiz page. {title}, {description} and {quiz_json} are filled in by str.format, so the CSS/JS
# braces inside would have to be doubled; the template therefore contains none.
PAGE_TEMPLATE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{description}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600&family=IBM+Plex+Mono:wght@400;500&family=Public+Sans:wght@400;600&display=swap">
<link rel="stylesheet" href="../assets/style.css">
<link rel="stylesheet" href="../assets/quiz.css">
</head>
<body>
<div id="quizroot"></div>
<script>
window.QUIZ = {quiz_json};
</script>
<script src="../assets/quiz-engine.js"></script>
</body>
</html>
"""

# A note added to every quiz's instructions (only once).
COMMON_NOTE = (
    "Your answers are saved in this browser as you go. The timer auto-submits at 0:00. "
    "This is an interactive rendering of the real assessment content — the questions, "
    "options, and feedback are unchanged from the source markdown."
)


def render_one(quiz):
    """Write one quiz or exam page and return its file path.

    quiz is one entry of QUIZZES or EXAMS (a dict with id, title, questions, ...). Exams go to docs/exams/, quizzes to docs/quizzes/.
    """
    kind = quiz.get("kind", "quiz")
    folder = "exams" if kind == "exam" else "quizzes"
    out_path = os.path.join(DOCS, folder, quiz["id"] + ".html")

    # Work on a copy so the shared data is not changed.
    quiz_copy = dict(quiz)
    quiz_copy.setdefault("instructions", "")
    if COMMON_NOTE not in quiz_copy["instructions"]:
        quiz_copy["instructions"] += "<p>" + COMMON_NOTE + "</p>"

    # The quiz is embedded in the page as JSON, which the browser script reads from window.QUIZ.
    quiz_json = json.dumps(quiz_copy, ensure_ascii=False, indent=None)
    # Escape "</script>" so it can't break out of the inline script block.
    quiz_json = quiz_json.replace("</script>", "<\\/script>")

    # A default description (used by search engines and link previews) if the quiz does not provide one.
    description = quiz.get("description") or (
        "Interactive, auto-graded " + quiz["title"] + " for the Technology Project "
        "Management course."
    )

    # Fill in the template with the page title, description and quiz data.
    html = PAGE_TEMPLATE.format(
        title=quiz["pagetitle"],
        description=description,
        quiz_json=quiz_json,
    )
    # Create docs/quizzes or docs/exams if it does not exist yet.
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(html)
    return out_path


def main():
    """Build every quiz and exam page and print what was written."""
    written = []
    for quiz in ALL_ITEMS:
        written.append(render_one(quiz))
    for path in written:
        print("wrote", os.path.relpath(path, REPO_ROOT))
    print(f"{len(written)} page(s) written.")


if __name__ == "__main__":
    main()
