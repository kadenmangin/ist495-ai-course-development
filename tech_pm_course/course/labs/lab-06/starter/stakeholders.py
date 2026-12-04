"""Lab 06 — Stakeholder analysis & communications-plan generator.

A stakeholder is a dict, e.g.:
    {"name": "CFO", "power": "high", "interest": "low",
     "legitimacy": True, "urgency": False,
     "current_engagement": "neutral", "desired_engagement": "supportive"}

power / interest accept "high"/"low" (case-insensitive) OR a number on a 1-5
scale where >= 3 is "high".  Standard library only.

Implement every function. Run:  pytest labs/lab-06/tests -v
"""
# Starter file for Lab 06. Replace each `raise NotImplementedError` with working code; the docstrings say what every function must do.
from __future__ import annotations

# The engagement scale from lowest to highest.
ENGAGEMENT = ["unaware", "resistant", "neutral", "supportive", "leading"]

# How and how often to communicate with each quadrant of the power/interest grid. Use this table in comms_plan and analyze.
_METHOD_BY_QUADRANT = {
    "manage_closely": {"method": "interactive", "frequency": "weekly"},
    "keep_satisfied": {"method": "push", "frequency": "monthly"},
    "keep_informed": {"method": "push_pull", "frequency": "per_milestone"},
    "monitor": {"method": "pull", "frequency": "as_needed"},
}


class StakeholderError(ValueError):
    """Raised for an unrecognized level or a negative count."""


def power_interest_quadrant(power, interest) -> str:
    """Return one of: "manage_closely" (high/high), "keep_satisfied" (high/low),
    "keep_informed" (low/high), "monitor" (low/low).
    Accept "high"/"low" (case-insensitive) or a number (>= 3 is high).
    Raise StakeholderError on an unrecognized string.
    """
    raise NotImplementedError


def salience(power: bool, legitimacy: bool, urgency: bool) -> str:
    """Mitchell-Agle-Wood salience classes:
        3 attrs -> "definitive"
        power+legitimacy -> "dominant"
        power+urgency -> "dangerous"
        legitimacy+urgency -> "dependent"
        power only -> "dormant"
        legitimacy only -> "discretionary"
        urgency only -> "demanding"
        none -> "non_stakeholder"
    """
    raise NotImplementedError


def engagement_gap(current: str, desired: str) -> int:
    """index(desired) - index(current) on the unaware->leading scale.
    Raise StakeholderError on an unknown level.
    """
    raise NotImplementedError


def channel_count(n: int) -> int:
    """n(n-1)//2. Raise StakeholderError if n < 0."""
    raise NotImplementedError


def comms_plan(stakeholders: list[dict]) -> list[dict]:
    """One row per stakeholder: {"name", "quadrant", "method", "frequency"} using
    _METHOD_BY_QUADRANT.
    """
    raise NotImplementedError


def analyze(stakeholders: list[dict]) -> dict:
    """Return:
      {"rows": [{name, quadrant, salience, engagement_gap, method, frequency}, ...],
       "channel_count": channel_count(len(stakeholders)),
       "priority_actions": rows with engagement_gap > 0, sorted by biggest gap
                           first, then manage_closely/keep_satisfied ahead of
                           keep_informed/monitor, then by name}
    For salience, treat power as high/low via the same rule as the quadrant, and
    read legitimacy / urgency from the stakeholder dict (default False).
    """
    raise NotImplementedError
