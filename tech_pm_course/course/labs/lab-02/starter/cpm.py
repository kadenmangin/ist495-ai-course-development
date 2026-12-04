"""Lab 02 — Critical Path Method engine.

Activities are a list of dicts:
    {"id": "A", "duration": 5, "predecessors": ["B", "C"]}
All dependencies are Finish-to-Start. Day 1 is the first working day, so
    EF = ES + duration - 1
and a successor's ES is max(predecessor EF) + 1  (or 1 if it has no predecessors).

Implement every function below. Run:  pytest labs/lab-02/tests -v
"""
from __future__ import annotations

# Starter file for Lab 02. Replace each `raise NotImplementedError` with working code; the docstrings say what every function must do.

class CPMError(ValueError):
    """Raised for an invalid activity network (bad ref, cycle, bad duration)."""


def successors(activities: list[dict]) -> dict:
    """Return {id: [successor ids, sorted]}. Validate refs first (raise CPMError
    on an unknown predecessor, a duplicate id, or a self-dependency).
    """
    raise NotImplementedError


def forward_pass(activities: list[dict]) -> dict:
    """Return {id: {"es": int, "ef": int}} using EF = ES + duration - 1 and
    ES = max(pred EF) + 1 (or 1 with no predecessors).
    Raise CPMError on an unknown predecessor or a cycle.
    """
    raise NotImplementedError


def project_duration(activities: list[dict]) -> int:
    """The largest EF across all activities."""
    raise NotImplementedError


def backward_pass(activities: list[dict], forward: dict | None = None) -> dict:
    """Return {id: {"ls": int, "lf": int}}.
    Activities with no successors get LF = project finish (max EF).
    LS = LF - duration + 1;  LF = min(successor LS) - 1.
    """
    raise NotImplementedError


def schedule(activities: list[dict]) -> dict:
    """Return {id: {"es","ef","ls","lf","total_float","free_float"}} for every
    activity, plus a "_meta" key:
        {"project_duration": int,
         "critical_path": [ids in order],   # one chain of zero-float, consecutive activities
         "critical_activities": [all zero-float ids, sorted]}

    total_float = LS - ES
    free_float  = min(successor ES) - EF - 1   (for activities with successors)
                = project_duration - EF        (for activities with no successors)
    """
    raise NotImplementedError


def critical_path(activities: list[dict]) -> list[str]:
    """Convenience: schedule(activities)["_meta"]["critical_path"]."""
    raise NotImplementedError
