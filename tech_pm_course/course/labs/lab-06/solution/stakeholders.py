"""Lab 06 — Stakeholder analysis & communications-plan generator (reference solution).

A stakeholder is a dict, e.g.:
    {"name": "CFO", "power": "high", "interest": "low",
     "legitimacy": True, "urgency": False,
     "current_engagement": "neutral", "desired_engagement": "supportive"}

power / interest accept "high"/"low" (case-insensitive) OR a number on a 1-5
scale where >= 3 is "high".  Standard library only.
"""
from __future__ import annotations

# The engagement scale from lowest to highest; a stakeholder's "gap" is the distance along this list.
ENGAGEMENT = ["unaware", "resistant", "neutral", "supportive", "leading"]

# For each power/interest quadrant, how often and in what way to communicate: "interactive" = two-way meetings,
# "push" = send updates, "pull" = they look it up when they want, "push_pull" = send plus a place to read more.
_METHOD_BY_QUADRANT = {
    "manage_closely": {"method": "interactive", "frequency": "weekly"},
    "keep_satisfied": {"method": "push", "frequency": "monthly"},
    "keep_informed": {"method": "push_pull", "frequency": "per_milestone"},
    "monitor": {"method": "pull", "frequency": "as_needed"},
}


class StakeholderError(ValueError):
    """Raised for an unrecognized level or a negative count."""


def _is_high(value) -> bool:
    """True if a power or interest value counts as "high": the words high/h, or a number of 3 or more on a 1-5 scale. Other words raise StakeholderError."""
    if isinstance(value, str):
        s = value.strip().lower()
        if s in ("high", "h"):
            return True
        if s in ("low", "l"):
            return False
        raise StakeholderError(f"unrecognized level {value!r}")
    return float(value) >= 3


def power_interest_quadrant(power, interest) -> str:
    """Place a stakeholder in the power/interest grid: manage_closely, keep_satisfied, keep_informed or monitor."""
    hi_p, hi_i = _is_high(power), _is_high(interest)
    if hi_p and hi_i:
        return "manage_closely"
    if hi_p and not hi_i:
        return "keep_satisfied"
    if not hi_p and hi_i:
        return "keep_informed"
    return "monitor"


def salience(power: bool, legitimacy: bool, urgency: bool) -> str:
    """Mitchell-Agle-Wood salience class from three yes/no attributes (power, legitimacy, urgency).

    Three attributes is "definitive", none is "non_stakeholder", and the classes in between are named for the attributes held.
    """
    # True counts as 1, so adding the three flags counts how many attributes the stakeholder has.
    p, l, u = bool(power), bool(legitimacy), bool(urgency)
    count = p + l + u
    if count == 3:
        return "definitive"
    if count == 0:
        return "non_stakeholder"
    if count == 2:
        if p and l:
            return "dominant"
        if p and u:
            return "dangerous"
        return "dependent"  # l and u
    # exactly one attribute
    if p:
        return "dormant"
    if l:
        return "discretionary"
    return "demanding"  # urgency only


def engagement_gap(current: str, desired: str) -> int:
    """desired index minus current index on the unaware->leading scale.
    Positive = needs to move up; negative = currently over-engaged.
    """
    # Both labels must be on the scale.
    for label in (current, desired):
        if label not in ENGAGEMENT:
            raise StakeholderError(f"unknown engagement level {label!r}")
    return ENGAGEMENT.index(desired) - ENGAGEMENT.index(current)


def channel_count(n: int) -> int:
    """Two-way communication channels among n people: n(n-1)/2."""
    if n < 0:
        raise StakeholderError("n must be non-negative")
    return n * (n - 1) // 2


def comms_plan(stakeholders: list[dict]) -> list[dict]:
    """One row per stakeholder: name, quadrant, method, frequency."""
    # ** unpacks the method and frequency for the quadrant into the row.
    rows = []
    for s in stakeholders:
        q = power_interest_quadrant(s["power"], s["interest"])
        rows.append({"name": s["name"], "quadrant": q, **_METHOD_BY_QUADRANT[q]})
    return rows


def analyze(stakeholders: list[dict]) -> dict:
    """Full report:
        {"rows": [ {name, quadrant, salience, engagement_gap, method, frequency}, ... ],
         "channel_count": int,
         "priority_actions": [rows with engagement_gap > 0, biggest gap first,
                              then manage_closely/keep_satisfied ahead of the rest]}
    """
    # Lower number = more important quadrant, used as a tie-breaker when sorting priorities.
    quadrant_rank = {"manage_closely": 0, "keep_satisfied": 1, "keep_informed": 2, "monitor": 3}
    rows = []
    for s in stakeholders:
        q = power_interest_quadrant(s["power"], s["interest"])
        row = {
            "name": s["name"],
            "quadrant": q,
            "salience": salience(
                _is_high(s["power"]),
                bool(s.get("legitimacy", False)),
                bool(s.get("urgency", False)),
            ),
            "engagement_gap": engagement_gap(s["current_engagement"], s["desired_engagement"]),
            "method": _METHOD_BY_QUADRANT[q]["method"],
            "frequency": _METHOD_BY_QUADRANT[q]["frequency"],
        }
        rows.append(row)

    # Priority actions: only stakeholders who must move up, largest gap first, then quadrant importance, then name.
    priority = [r for r in rows if r["engagement_gap"] > 0]
    priority.sort(key=lambda r: (-r["engagement_gap"], quadrant_rank[r["quadrant"]], r["name"]))
    return {
        "rows": rows,
        "channel_count": channel_count(len(stakeholders)),
        "priority_actions": priority,
    }
