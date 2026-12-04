"""Lab 05 — Scrum metrics and burndown/burnup (reference solution).

Points are story points. Standard library only.
"""
from __future__ import annotations

import math


class ScrumError(ValueError):
    """Raised on empty history, non-positive velocity, or mismatched series."""


def average_velocity(completed_per_sprint: list[float]) -> float:
    """Mean of the story points finished per sprint. Raises ScrumError if there is no history."""
    if not completed_per_sprint:
        raise ScrumError("need at least one sprint of history")
    return sum(completed_per_sprint) / len(completed_per_sprint)


def velocity_range(completed_per_sprint: list[float]) -> tuple[float, float]:
    """Return (slowest sprint, fastest sprint) from the history. Raises ScrumError if there is no history."""
    if not completed_per_sprint:
        raise ScrumError("need at least one sprint of history")
    return (min(completed_per_sprint), max(completed_per_sprint))


def rolling_velocity(completed_per_sprint: list[float], window: int = 3) -> list[float]:
    """Rolling average of the last `window` sprints, one value per input sprint.
    Early entries average over however many sprints are available.
    """
    # A window smaller than one sprint makes no sense.
    if window < 1:
        raise ScrumError("window must be >= 1")
    out = []
    for i in range(len(completed_per_sprint)):
    # max(0, ...) keeps the slice from going before the first sprint, so early values average fewer sprints.
        chunk = completed_per_sprint[max(0, i - window + 1): i + 1]
        out.append(sum(chunk) / len(chunk))
    return out


def forecast_sprints(backlog_points: float, avg_velocity: float) -> int:
    """Number of whole sprints needed to finish the backlog at the given average velocity (always rounded up; 0 if nothing is left)."""
    if avg_velocity <= 0:
        raise ScrumError("avg_velocity must be positive")
    if backlog_points <= 0:
        return 0
    return math.ceil(backlog_points / avg_velocity)


def ideal_burndown(committed_points: float, sprint_days: int) -> list[float]:
    """Straight line from `committed_points` at day 0 to 0 at day `sprint_days`
    (length sprint_days + 1).
    """
    # The line must have at least one step to be a line.
    if sprint_days < 1:
        raise ScrumError("sprint_days must be >= 1")
    # Points to burn each day to reach exactly 0 on the last day.
    step = committed_points / sprint_days
    return [committed_points - step * d for d in range(sprint_days + 1)]


def actual_burndown(committed_points: float, daily_completed: list[float],
                    daily_scope_added: list[float] | None = None) -> list[float]:
    """Remaining work after each day, starting with `committed_points` at day 0.
    remaining[d] = remaining[d-1] - completed[d-1] + scope_added[d-1]
    """
    # No scope list means no scope was added on any day.
    scope = daily_scope_added or [0.0] * len(daily_completed)
    if len(scope) != len(daily_completed):
        raise ScrumError("daily_scope_added must match daily_completed in length")
    # Day 0 starts at the committed amount; then each day subtract finished work and add any new scope.
    remaining = [float(committed_points)]
    for done, added in zip(daily_completed, scope):
        remaining.append(remaining[-1] - done + added)
    return remaining


def sprint_burndown(committed_points: float, daily_completed: list[float],
                    sprint_days: int, daily_scope_added: list[float] | None = None) -> dict:
    """Combine the ideal and actual burndown lines for one sprint and say whether the sprint goal was met (nothing left)."""
    # You cannot have more days of data than days in the sprint.
    if len(daily_completed) > sprint_days:
        raise ScrumError("more days of data than sprint_days")
    ideal = ideal_burndown(committed_points, sprint_days)
    actual = actual_burndown(committed_points, daily_completed, daily_scope_added)
    final_remaining = actual[-1]
    return {
        "ideal": ideal,
        "actual": actual,
        "final_remaining": final_remaining,
        "goal_met": final_remaining <= 0,
    }


def burnup(sprints: list[dict]) -> dict:
    """`sprints`: list of {"completed_points": incremental this sprint, "scope_total": total scope}.
    Returns {"completed_cumulative": [...], "scope": [...], "remaining": [...]}.
    """
    # Cumulative completed points and the scope for each sprint; remaining = scope - completed so far.
    completed_cum = []
    scope = []
    remaining = []
    running = 0.0
    for s in sprints:
        running += s["completed_points"]
        completed_cum.append(running)
        scope.append(s["scope_total"])
        remaining.append(s["scope_total"] - running)
    return {"completed_cumulative": completed_cum, "scope": scope, "remaining": remaining}


def flag_scope_changes(scope_series: list[float]) -> list[dict]:
    """Sprints where total scope increased vs. the prior sprint."""
    out = []
    # Compare each sprint with the one before; only increases count as scope changes.
    for i in range(1, len(scope_series)):
        delta = scope_series[i] - scope_series[i - 1]
        if delta > 0:
            out.append({"sprint_index": i, "delta": delta})
    return out
