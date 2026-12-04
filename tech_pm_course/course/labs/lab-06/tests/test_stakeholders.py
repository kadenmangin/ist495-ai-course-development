"""Autograder for Lab 06. Do not edit.

channel_count(14) == 91 and channel_count(18) == 153 are the same numbers
used in Assignment 5.
"""
import importlib.util
import os

import pytest

# Find the student's file and the reference solution, and load whichever applies (GRADE_SOLUTION=1 forces the solution).
_HERE = os.path.dirname(__file__)
_STARTER = os.path.join(_HERE, "..", "starter", "stakeholders.py")
_SOLUTION = os.path.join(_HERE, "..", "solution", "stakeholders.py")
_PATH = _SOLUTION if os.environ.get("GRADE_SOLUTION") == "1" else (
    _STARTER if os.path.exists(_STARTER) else _SOLUTION
)
# Import the chosen file by path under a private name.
_spec = importlib.util.spec_from_file_location("stk_under_test", _PATH)
stk = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(stk)


def test_quadrant_strings():
    """The four high/low combinations map to the four quadrants."""
    assert stk.power_interest_quadrant("high", "high") == "manage_closely"
    assert stk.power_interest_quadrant("high", "low") == "keep_satisfied"
    assert stk.power_interest_quadrant("low", "high") == "keep_informed"
    assert stk.power_interest_quadrant("low", "low") == "monitor"


def test_quadrant_numeric_threshold():
    """Numbers work too: 3 and above is high, below 3 is low."""
    assert stk.power_interest_quadrant(3, 3) == "manage_closely"   # 3 is "high"
    assert stk.power_interest_quadrant(2, 5) == "keep_informed"    # 2 is "low"
    assert stk.power_interest_quadrant(5, 1) == "keep_satisfied"


def test_quadrant_bad_level_raises():
    """An unrecognised word such as "medium" raises StakeholderError."""
    with pytest.raises(stk.StakeholderError):
        stk.power_interest_quadrant("medium", "high")


def test_salience_all_combos():
    """All eight combinations of power, legitimacy and urgency give the right salience class."""
    assert stk.salience(True, True, True) == "definitive"
    assert stk.salience(True, True, False) == "dominant"
    assert stk.salience(True, False, True) == "dangerous"
    assert stk.salience(False, True, True) == "dependent"
    assert stk.salience(True, False, False) == "dormant"
    assert stk.salience(False, True, False) == "discretionary"
    assert stk.salience(False, False, True) == "demanding"
    assert stk.salience(False, False, False) == "non_stakeholder"


def test_engagement_gap():
    """The gap is desired minus current on the engagement scale (negative if over-engaged)."""
    assert stk.engagement_gap("resistant", "supportive") == 2
    assert stk.engagement_gap("neutral", "neutral") == 0
    assert stk.engagement_gap("leading", "supportive") == -1


def test_engagement_gap_bad_level():
    """An unknown engagement level raises StakeholderError."""
    with pytest.raises(stk.StakeholderError):
        stk.engagement_gap("hostile", "supportive")


def test_channel_count_matches_assignment5():
    """Channel counts match the Assignment 5 numbers (14 people: 91 channels, 18 people: 153)."""
    assert stk.channel_count(14) == 91
    assert stk.channel_count(18) == 153
    assert stk.channel_count(1) == 0
    assert stk.channel_count(0) == 0


def test_channel_count_negative_raises():
    """A negative number of people raises StakeholderError."""
    with pytest.raises(stk.StakeholderError):
        stk.channel_count(-3)


def test_comms_plan_method_mapping():
    """Each quadrant gets its own communication method and frequency."""
    people = [
        {"name": "Sponsor", "power": "high", "interest": "high"},
        {"name": "CFO", "power": "high", "interest": "low"},
        {"name": "Associates", "power": "low", "interest": "high"},
        {"name": "Comms", "power": "low", "interest": "low"},
    ]
    plan = {r["name"]: r for r in stk.comms_plan(people)}
    assert plan["Sponsor"]["method"] == "interactive" and plan["Sponsor"]["frequency"] == "weekly"
    assert plan["CFO"]["method"] == "push" and plan["CFO"]["frequency"] == "monthly"
    assert plan["Associates"]["method"] == "push_pull"
    assert plan["Comms"]["method"] == "pull"


def test_analyze_integration_and_priority_order():
    """The full report has the right channel count, quadrants and salience, and lists the priority actions in the right order."""
    people = [
        {"name": "VP Merch", "power": 5, "interest": 5, "legitimacy": True, "urgency": True,
         "current_engagement": "resistant", "desired_engagement": "leading"},   # gap 3
        {"name": "Associates", "power": 1, "interest": 5, "legitimacy": True, "urgency": True,
         "current_engagement": "unaware", "desired_engagement": "supportive"},  # gap 3
        {"name": "CIO", "power": 5, "interest": 2, "legitimacy": True, "urgency": False,
         "current_engagement": "supportive", "desired_engagement": "supportive"},  # gap 0
    ]
    report = stk.analyze(people)
    assert report["channel_count"] == 3
    rows = {r["name"]: r for r in report["rows"]}
    assert rows["VP Merch"]["quadrant"] == "manage_closely"
    assert rows["VP Merch"]["salience"] == "definitive"
    assert rows["Associates"]["quadrant"] == "keep_informed"
    assert rows["Associates"]["salience"] == "dependent"
    assert rows["CIO"]["engagement_gap"] == 0
    # both gap-3 stakeholders come first; among equal gaps, manage_closely before keep_informed
    names = [r["name"] for r in report["priority_actions"]]
    assert names == ["VP Merch", "Associates"]
