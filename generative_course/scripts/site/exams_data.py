"""Exam banks, loaded from course/quizbank/midterm.json and final.json."""
import os
import sys

# Allow importing sibling modules (common, quizzes_data) when this file is run or imported from elsewhere.
sys.path.insert(0, os.path.dirname(__file__))
from common import BANK_DIR, read_json
from quizzes_data import COURSE_LABEL


def load_exams():
    """Load the midterm and final exam banks that exist on disk and return them as a list of dicts.

    A bank without its own courseLabel gets the default course label.
    """
    out = []
    for name in ("midterm", "final"):
        p = os.path.join(BANK_DIR, f"{name}.json")
        if os.path.exists(p):
            b = read_json(p)
            b.setdefault("courseLabel", COURSE_LABEL)
            out.append(b)
    return out


# Loaded once at import time so other modules can use the exam list directly.
EXAMS = load_exams()
