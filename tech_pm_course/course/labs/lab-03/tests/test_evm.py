"""Autograder for Lab 03. Do not edit.

The primary fixture is the Week 7 quiz snapshot; the second is the midterm
Problem C snapshot. Passing these confirms those worked solutions.
"""
import importlib.util
import math
import os

import pytest

# Find the student's file and the reference solution, and load whichever applies (GRADE_SOLUTION=1 forces the solution).
_HERE = os.path.dirname(__file__)
_STARTER = os.path.join(_HERE, "..", "starter", "evm.py")
_SOLUTION = os.path.join(_HERE, "..", "solution", "evm.py")
_PATH = _SOLUTION if os.environ.get("GRADE_SOLUTION") == "1" else (
    _STARTER if os.path.exists(_STARTER) else _SOLUTION
)
# Import the chosen file by path under a private name.
_spec = importlib.util.spec_from_file_location("evm_under_test", _PATH)
evm = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(evm)

# Week 7 quiz: BAC 800k, PV 300k, EV 255k, AC 300k
W7 = dict(bac=800_000, pv=300_000, ev=255_000, ac=300_000)
# Midterm Problem C: BAC 900k, PV 400k, EV 340k, AC 400k
MID = dict(bac=900_000, pv=400_000, ev=340_000, ac=400_000)

# Short alias: A(x) compares floats with a small tolerance.
A = pytest.approx


def test_variances_week7():
    """CV, SV, CPI and SPI for the Week 7 numbers (everything is 15% behind and over budget)."""
    v = evm.variances(**W7)
    assert v["cv"] == A(-45_000)
    assert v["sv"] == A(-45_000)
    assert v["cpi"] == A(0.85)
    assert v["spi"] == A(0.85)


def test_forecasts_week7():
    """Forecasts (EAC variants, TCPI, VAC) for the Week 7 numbers."""
    f = evm.forecasts(**W7)
    assert f["eac_cpi"] == A(941_176.47, rel=1e-4)
    assert f["eac_atypical"] == A(845_000)
    assert f["tcpi_bac"] == A(1.09, rel=1e-3)
    assert f["vac_cpi"] == A(800_000 - 941_176.47, rel=1e-4)


def test_forecasts_midterm_c():
    """Forecasts for the midterm Problem C numbers."""
    f = evm.forecasts(**MID)
    assert f["eac_cpi"] == A(1_058_823.53, rel=1e-4)
    assert f["tcpi_bac"] == A(1.12, rel=1e-3)


def test_assess_week7_behind_and_over_and_not_credible():
    """Week 7: over budget, behind schedule, and hitting the budget is not credible."""
    a = evm.assess(**W7)
    assert a["cost_status"] == "over_budget"
    assert a["schedule_status"] == "behind"
    assert a["bac_credible"] is False


def test_assess_on_plan():
    """A project exactly on plan is reported as on budget, on schedule and credible."""
    a = evm.assess(bac=100_000, pv=50_000, ev=50_000, ac=50_000)
    assert a["cost_status"] == "on_budget"
    assert a["schedule_status"] == "on_schedule"
    assert a["bac_credible"] is True


def test_assess_ahead_and_under():
    """Ahead of schedule and under budget are recognised."""
    a = evm.assess(bac=100_000, pv=40_000, ev=50_000, ac=45_000)
    assert a["schedule_status"] == "ahead"
    assert a["cost_status"] == "under_budget"


def test_zero_ac_raises():
    """An actual cost of zero makes CPI undefined, so EVMError is raised."""
    with pytest.raises(evm.EVMError):
        evm.variances(bac=100_000, pv=10_000, ev=8_000, ac=0)


def test_zero_pv_raises():
    """A planned value of zero makes SPI undefined, so EVMError is raised."""
    with pytest.raises(evm.EVMError):
        evm.variances(bac=100_000, pv=0, ev=8_000, ac=9_000)


def test_from_tasks_rollup():
    """Rolling up three work packages gives the expected budget, earned value and actual cost."""
    tasks = [
        {"budget": 100_000, "pct_complete": 1.0, "actual_cost": 110_000},
        {"budget": 200_000, "pct_complete": 0.5, "actual_cost": 90_000},
        {"budget": 50_000, "pct_complete": 0.0, "actual_cost": 0},
    ]
    r = evm.from_tasks(tasks)
    assert r["bac"] == A(350_000)
    assert r["ev"] == A(200_000)   # 100k + 100k + 0
    assert r["ac"] == A(200_000)   # 110k + 90k + 0


def test_from_tasks_bad_pct_raises():
    """A percent complete above 1.0 (150%) is rejected."""
    with pytest.raises(evm.EVMError):
        evm.from_tasks([{"budget": 10, "pct_complete": 1.5, "actual_cost": 5}])


def test_status_report_is_string_with_key_numbers():
    """The report is a string holding the title, the date label, the index values, the formatted EAC and the credibility answer."""
    txt = evm.status_report(**W7, as_of="Month 3", title="POS Workstream")
    assert isinstance(txt, str)
    assert "POS Workstream" in txt and "Month 3" in txt
    assert "0.85" in txt          # CPI/SPI
    assert "$941,176" in txt      # EAC (CPI trend), formatted
    assert "no" in txt.lower()    # hitting BAC credible: no
