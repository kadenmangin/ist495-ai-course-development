"""Lab 05 — Scrum metrics and burndown/burnup.

Points are story points. Standard library only.
Implement every function. Run:  pytest labs/lab-05/tests -v
"""
from __future__ import annotations

import math

# Starter file for Lab 05. Replace each `raise NotImplementedError` with working code; the docstrings say what every function must do.

class ScrumError(ValueError):
    """Raised on empty history, non-positive velocity, or mismatched series."""


def average_velocity(completed_per_sprint: list[float]) -> float:
    """Mean of accepted points per sprint. Raise ScrumError on empty input."""
    raise NotImplementedError


def velocity_range(completed_per_sprint: list[float]) -> tuple[float, float]:
    """(min, max) of the history. Raise ScrumError on empty input."""
    raise NotImplementedError


def rolling_velocity(completed_per_sprint: list[float], window: int = 3) -> list[float]:
    """One value per input sprint: the average of the last `window` sprints up to
    and including that sprint (fewer at the start). Raise ScrumError if window < 1.
    """
    raise NotImplementedError


def forecast_sprints(backlog_points: float, avg_velocity: float) -> int:
    """ceil(backlog_points / avg_velocity). 0 if backlog <= 0.
    Raise ScrumError if avg_velocity <= 0.
    """
    raise NotImplementedError


def ideal_burndown(committed_points: float, sprint_days: int) -> list[float]:
    """Straight line from committed_points (day 0) to 0 (day sprint_days);
    length sprint_days + 1. Raise ScrumError if sprint_days < 1.
    """
    raise NotImplementedError


def actual_burndown(committed_points: float, daily_completed: list[float],
                    daily_scope_added: list[float] | None = None) -> list[float]:
    """Remaining after each day, starting with committed_points at day 0:
        remaining[d] = remaining[d-1] - completed[d-1] + scope_added[d-1]
    If daily_scope_added is given it must be the same length as daily_completed.
    """
    raise NotImplementedError


def sprint_burndown(committed_points: float, daily_completed: list[float],
                    sprint_days: int, daily_scope_added: list[float] | None = None) -> dict:
    """Return {"ideal", "actual", "final_remaining", "goal_met"} where goal_met is
    final_remaining <= 0. Raise ScrumError if len(daily_completed) > sprint_days.
    """
    raise NotImplementedError


def burnup(sprints: list[dict]) -> dict:
    """`sprints`: list of {"completed_points": incremental, "scope_total": total}.
    Return {"completed_cumulative": [...], "scope": [...], "remaining": [...]}
    where remaining[i] = scope[i] - completed_cumulative[i].
    """
    raise NotImplementedError


def flag_scope_changes(scope_series: list[float]) -> list[dict]:
    """[{"sprint_index": i, "delta": d}] for each sprint i whose total scope
    increased relative to sprint i-1.
    """
    raise NotImplementedError
