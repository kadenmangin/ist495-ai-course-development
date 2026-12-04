"""Autograder for Lab 05. Do not edit.

Fixtures include the Week 10 quiz numbers (velocities 18/22/20/24, backlog 63)
and the Final exam Problem B numbers (26/22/30/28/24, backlog 135, +20).
"""
import importlib.util
import os

import pytest

# Find the student's file and the reference solution, and load whichever applies (GRADE_SOLUTION=1 forces the solution).
_HERE = os.path.dirname(__file__)
_STARTER = os.path.join(_HERE, "..", "starter", "scrum.py")
_SOLUTION = os.path.join(_HERE, "..", "solution", "scrum.py")
_PATH = _SOLUTION if os.environ.get("GRADE_SOLUTION") == "1" else (
    _STARTER if os.path.exists(_STARTER) else _SOLUTION
)
# Import the chosen file by path under a private name.
_spec = importlib.util.spec_from_file_location("scrum_under_test", _PATH)
sc = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(sc)

# Short alias: A(x) compares floats with a small tolerance.
A = pytest.approx


def test_average_velocity_week10():
    """Average velocity of the Week 10 quiz history is 21 points per sprint."""
    assert sc.average_velocity([18, 22, 20, 24]) == A(21.0)


def test_velocity_range():
    """The velocity range is (slowest, fastest) sprint."""
    assert sc.velocity_range([18, 22, 20, 24]) == (18, 24)


def test_forecast_week10():
    """63 points at 21 per sprint takes 3 sprints."""
    assert sc.forecast_sprints(63, 21) == 3


def test_forecast_final_b():
    """Final exam Problem B: average velocity 26; both the 135-point backlog and the 155-point one need 6 sprints."""
    avg = sc.average_velocity([26, 22, 30, 28, 24])
    assert avg == A(26.0)
    assert sc.forecast_sprints(135, avg) == 6
    assert sc.forecast_sprints(155, avg) == 6  # +20 pts still fits in 6 (5.96 -> 6)


def test_forecast_rounds_up():
    """A partial sprint counts as a whole one: 61 points at 20 per sprint needs 4 sprints."""
    assert sc.forecast_sprints(61, 20) == 4   # 3.05 -> 4
    assert sc.forecast_sprints(60, 20) == 3


def test_forecast_zero_velocity_raises():
    """A velocity of zero is rejected with ScrumError."""
    with pytest.raises(sc.ScrumError):
        sc.forecast_sprints(50, 0)


def test_rolling_velocity_window3():
    """The rolling velocity with a 3-sprint window starts with fewer sprints and then slides."""
    assert sc.rolling_velocity([18, 22, 20, 24], window=3) == A([18.0, 20.0, 20.0, 22.0])


def test_ideal_burndown():
    """The ideal burndown line has 11 points for a 10-day sprint, from 20 down to 0."""
    line = sc.ideal_burndown(20, 10)
    assert len(line) == 11
    assert line[0] == 20
    assert line[-1] == A(0.0)
    assert line[5] == A(10.0)


def test_actual_burndown_no_scope_change():
    """With no scope added, remaining work drops by the points finished each day."""
    rem = sc.actual_burndown(20, [3, 2, 5, 0, 4, 1, 2, 3])
    assert rem[0] == 20
    assert rem == A([20, 17, 15, 10, 10, 6, 5, 3, 0])


def test_actual_burndown_with_scope_added():
    """Added scope raises the remaining work on the day it is added."""
    rem = sc.actual_burndown(20, [5, 5, 5], [0, 4, 0])
    assert rem == A([20, 15, 14, 9])


def test_sprint_burndown_goal_met_flag():
    """A sprint that finishes everything reports goal_met True and the 11-point ideal line."""
    r = sc.sprint_burndown(20, [5, 5, 5, 5, 0], sprint_days=10)
    assert r["final_remaining"] == A(0.0)
    assert r["goal_met"] is True
    assert len(r["ideal"]) == 11


def test_burnup_series():
    """Burnup gives cumulative completed points, the scope line and the remaining work, including a scope increase."""
    sprints = [
        {"completed_points": 20, "scope_total": 100},
        {"completed_points": 25, "scope_total": 100},
        {"completed_points": 22, "scope_total": 120},  # scope grew
        {"completed_points": 20, "scope_total": 120},
    ]
    b = sc.burnup(sprints)
    assert b["completed_cumulative"] == A([20, 45, 67, 87])
    assert b["scope"] == [100, 100, 120, 120]
    assert b["remaining"] == A([80, 55, 53, 33])


def test_flag_scope_changes():
    """Only sprints where total scope grew are flagged, with the size of the increase."""
    flags = sc.flag_scope_changes([63, 63, 83, 83, 90])
    assert flags == [
        {"sprint_index": 2, "delta": 20},
        {"sprint_index": 4, "delta": 7},
    ]
