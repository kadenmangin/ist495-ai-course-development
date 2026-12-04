"""The plan is the single source of truth; everything derived from it must agree.

The course plan (a data file read through the `plan` module) defines weeks, lectures, quizzes, labs and
assignments. These tests check the plan is internally consistent and that generated text, such as the
syllabus, matches it. Run with `pytest`."""
import os
import re

import plan
import sync_course
from common import COURSE, read


def test_counts_are_consistent():
    """Prove the derived totals agree: two lectures per week, and deck, gap and video counts add up."""
    c = plan.counts()
    assert c["lectures"] == 2 * c["weeks"]
    assert c["deck_lectures"] + c["gap_lectures"] == c["lectures"]
    assert c["video_lectures"] == c["lectures"] - len([l for l in plan.lectures() if l["kind"] != "lecture"])


def test_quiz_weeks_exclude_exam_and_final_weeks():
    """Prove quizzes are never scheduled in the midterm or final week and always fall inside the term."""
    assert plan.midterm_week() not in plan.quiz_weeks()
    assert plan.n_weeks() not in plan.quiz_weeks()
    assert all(1 <= w <= plan.n_weeks() for w in plan.quiz_weeks())


def test_labs_and_assignments_are_due_after_their_topic():
    """Prove no lab or assignment is due before the lecture that teaches its topic.

    A due value of "finals" means the week after the last teaching week.
    """
    p = plan.load()
    for kind in ("labs", "assignments"):
        for it in p[kind]:
            # It must be assigned no later than it is due.
            assert it["assigned"] <= (plan.n_weeks() + 1 if it["due"] == "finals" else it["due"]), it["id"]
            tw = it.get("topic_week")
            if tw is None:
                continue
            # Convert "finals" to a week number, then require at least one week after the topic is taught.
            due = plan.n_weeks() + 1 if it["due"] == "finals" else it["due"]
            assert due >= tw + 1, f"{it['id']} is due in week {it['due']} but its topic is taught in week {tw}"


def test_syllabus_blocks_are_in_sync():
    """Prove the generated blocks inside syllabus.md are current.

    Re-running the sync must leave the file unchanged, otherwise someone edited the plan without regenerating.
    """
    before = read(sync_course.SYLLABUS)
    sync_course.sync()
    after = read(sync_course.SYLLABUS)
    assert before == after, "syllabus.md was out of date; run scripts/site/sync_course.py"


def test_syllabus_has_no_hand_typed_counts():
    """Prove the syllabus prose never hard-codes counts like "15 weeks"; counts must come from generated blocks."""
    text = read(sync_course.SYLLABUS)
    # Remove the generated BEGIN/END blocks so only hand-written prose is searched.
    outside = re.sub(r"<!-- BEGIN:.*?<!-- END:[\w-]+ -->", "", text, flags=re.S)
    # Numbers 12-15 followed by "weeks" or "quizzes" are the likely hard-coded counts.
    assert not re.search(r"\b(12|13|14|15)\s+(weeks|quizzes)\b", outside), "hard-coded count in syllabus prose"
