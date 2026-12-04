"""Quiz banks, loaded from course/quizbank/week-NN.json (the source of truth).
QUIZZES is the list of banks with kind == "quiz", in week order."""
import os
import sys

# Make sibling modules (plan, common) importable when this file is imported from another folder.
sys.path.insert(0, os.path.dirname(__file__))
import plan
from common import BANK_DIR, read_json

# Default course label shown on a quiz when its JSON bank does not set one.
COURSE_LABEL = "IST 420 · Systems Analysis and Design"


def load_quizzes():
    """Read every weekly quiz bank (course/quizbank/week-NN.json) for the weeks the plan says have a quiz.

    Returns a list of bank dicts in week order; weeks whose file does not exist yet are skipped.
    """
    out = []
    for w in plan.quiz_weeks():
        p = os.path.join(BANK_DIR, f"week-{w:02d}.json")
        if os.path.exists(p):
            b = read_json(p)
            b.setdefault("courseLabel", COURSE_LABEL)
            out.append(b)
    return out


# Loaded once at import time; other modules read QUIZZES.
QUIZZES = load_quizzes()
