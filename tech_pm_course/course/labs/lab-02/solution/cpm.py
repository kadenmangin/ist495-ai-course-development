"""Lab 02 — Critical Path Method engine (reference solution).

Activities are a list of dicts:
    {"id": "A", "duration": 5, "predecessors": ["B", "C"]}
All dependencies are Finish-to-Start. Day 1 is the first working day, so
    EF = ES + duration - 1
and a successor's ES is max(predecessor EF) + 1  (or 1 if it has no predecessors).
"""
from __future__ import annotations


class CPMError(ValueError):
    """Raised for an invalid activity network (bad ref, cycle, bad duration)."""


def _index(activities: list[dict]) -> dict:
    """Validate the activity list and return {id: {id, duration, predecessors}}.

    Raises CPMError for a duplicate id, a negative or non-numeric duration, a task that depends on itself, or an unknown predecessor.
    """
    idx: dict[str, dict] = {}
    for act in activities:
        aid = act["id"]
        if aid in idx:
            raise CPMError(f"duplicate activity id: {aid!r}")
        # Durations must be non-negative numbers.
        dur = act["duration"]
        if not isinstance(dur, (int, float)) or dur < 0:
            raise CPMError(f"activity {aid!r} has invalid duration {dur!r}")
        idx[aid] = {"id": aid, "duration": dur, "predecessors": list(act.get("predecessors", []))}
    # Second pass: now that every id is known, check the predecessor references.
    for aid, act in idx.items():
        for p in act["predecessors"]:
            if p == aid:
                raise CPMError(f"activity {aid!r} depends on itself")
            if p not in idx:
                raise CPMError(f"activity {aid!r} references unknown predecessor {p!r}")
    return idx


def _topo_order(idx: dict) -> list[str]:
    """Kahn's algorithm; raises CPMError on a cycle."""
    # Kahn's algorithm: indeg counts each activity's unfinished predecessors; succ lists who comes after whom.
    indeg = {aid: 0 for aid in idx}
    succ: dict[str, list[str]] = {aid: [] for aid in idx}
    for aid, act in idx.items():
        for p in act["predecessors"]:
            indeg[aid] += 1
            succ[p].append(aid)
    # Start with the activities that have no predecessors; sorting keeps the order deterministic.
    queue = sorted(a for a, d in indeg.items() if d == 0)
    order = []
    while queue:
        cur = queue.pop(0)
        order.append(cur)
        # Finishing "cur" frees its successors: when a successor has no unfinished predecessors left, it can be scheduled.
        for s in succ[cur]:
            indeg[s] -= 1
            if indeg[s] == 0:
                queue.append(s)
        queue.sort()
    # If some activities were never freed, they sit in a dependency loop.
    if len(order) != len(idx):
        raise CPMError("cycle detected in the activity network")
    return order


def successors(activities: list[dict]) -> dict:
    """Return {id: [ids that directly follow it], sorted}."""
    idx = _index(activities)
    succ = {aid: [] for aid in idx}
    for aid, act in idx.items():
        for p in act["predecessors"]:
            succ[p].append(aid)
    for k in succ:
        succ[k].sort()
    return succ


def forward_pass(activities: list[dict]) -> dict:
    """Forward pass: earliest start (es) and earliest finish (ef) of every activity, with day 1 as the first working day."""
    # Process in dependency order so every predecessor's dates are known before its successors.
    idx = _index(activities)
    order = _topo_order(idx)
    out: dict[str, dict] = {}
    for aid in order:
        preds = idx[aid]["predecessors"]
        # Start the day after the latest predecessor finishes (day 1 if there is none).
        es = 1 if not preds else max(out[p]["ef"] for p in preds) + 1
        ef = es + idx[aid]["duration"] - 1
        out[aid] = {"es": es, "ef": ef}
    return out


def project_duration(activities: list[dict]) -> int:
    """The project length in days: the latest earliest-finish."""
    fwd = forward_pass(activities)
    return max(v["ef"] for v in fwd.values())


def backward_pass(activities: list[dict], forward: dict | None = None) -> dict:
    """Backward pass: latest start (ls) and latest finish (lf) that still keep the whole project on time.

    forward is the result of forward_pass; it is computed if not given.
    """
    idx = _index(activities)
    order = _topo_order(idx)
    fwd = forward or forward_pass(activities)
    # The project finishes on the latest earliest-finish.
    finish = max(v["ef"] for v in fwd.values())
    succ = {aid: [] for aid in idx}
    for aid, act in idx.items():
        for p in act["predecessors"]:
            succ[p].append(aid)
    out: dict[str, dict] = {}
    # Work from the end backwards, so every successor's late dates are known first.
    for aid in reversed(order):
        if not succ[aid]:
            # An activity with no successors may finish as late as the project end.
            lf = finish
        else:
            # Otherwise it must finish the day before its earliest-starting successor must start.
            lf = min(out[s]["ls"] for s in succ[aid]) - 1
        ls = lf - idx[aid]["duration"] + 1
        out[aid] = {"ls": ls, "lf": lf}
    return out


def schedule(activities: list[dict]) -> dict:
    """Return {id: {es,ef,ls,lf,total_float,free_float}} plus a "_meta" key with
    {"project_duration", "critical_path": [...], "critical_activities": [...]}.
    """
    idx = _index(activities)
    fwd = forward_pass(activities)
    bwd = backward_pass(activities, fwd)
    succ = {aid: [] for aid in idx}
    for aid, act in idx.items():
        for p in act["predecessors"]:
            succ[p].append(aid)
    finish = max(v["ef"] for v in fwd.values())

    out: dict[str, dict] = {}
    for aid in idx:
        es, ef = fwd[aid]["es"], fwd[aid]["ef"]
        ls, lf = bwd[aid]["ls"], bwd[aid]["lf"]
        # Total float: how many days the activity can slip without delaying the project.
        total_float = ls - es
        if succ[aid]:
            # Free float: how many days it can slip without delaying any successor's earliest start.
            free_float = min(fwd[s]["es"] for s in succ[aid]) - ef - 1
        else:
            free_float = finish - ef
        out[aid] = {
            "es": es, "ef": ef, "ls": ls, "lf": lf,
            "total_float": total_float, "free_float": free_float,
        }

    # Activities with zero total float are critical: any delay to them delays the project.
    critical = sorted(aid for aid in idx if out[aid]["total_float"] == 0)

    # Walk one critical path: from a critical start to a critical successor that
    # is truly consecutive (pred EF + 1 == succ ES).
    starts = [a for a in critical if not idx[a]["predecessors"]]
    path: list[str] = []
    if starts:
        cur = sorted(starts)[0]
        path.append(cur)
        while True:
            nxts = sorted(
                s for s in succ[cur]
                if out[s]["total_float"] == 0 and fwd[cur]["ef"] + 1 == fwd[s]["es"]
            )
            if not nxts:
                break
            cur = nxts[0]
            path.append(cur)

    out["_meta"] = {
        "project_duration": finish,
        "critical_path": path,
        "critical_activities": critical,
    }
    return out


def critical_path(activities: list[dict]) -> list[str]:
    """The activity ids of one critical path, in order."""
    return schedule(activities)["_meta"]["critical_path"]
