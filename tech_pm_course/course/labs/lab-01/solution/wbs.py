"""Lab 01 — WBS Builder & Validator (reference solution).

A WBS is a list of node dicts:
    {"id": "1.2", "parent": "1", "name": "POS System", "effort": 0}
Exactly one node has parent == None (the root). "effort" is optional and
defaults to 0; by convention only leaf nodes (work packages) carry effort,
and a parent's effort is the roll-up of its children.
"""
from __future__ import annotations


class WBSError(ValueError):
    """Raised when a WBS cannot be built (structural problem)."""


def _sort_key(node_id: str):
    """Turn a dotted WBS id such as "1.10" into a list that sorts in natural order, so "1.2" comes before "1.10".

    Numeric segments compare as numbers; text segments sort after numbers, alphabetically.
    """
    parts = []
    for seg in str(node_id).split("."):
        parts.append((0, int(seg)) if seg.isdigit() else (1, seg))
    return parts


def build_index(nodes: list[dict]) -> dict:
    """Return {id: {**node, "children": [child_ids sorted]}}.

    Raises WBSError on: duplicate id; a parent that references an unknown id;
    not exactly one root (parent is None); a cycle / disconnected subtree.
    """
    index: dict[str, dict] = {}
    # Pass 1: copy every node into the index, filling defaults, and reject duplicate ids.
    for node in nodes:
        nid = node["id"]
        if nid in index:
            raise WBSError(f"duplicate id: {nid!r}")
        index[nid] = {
            "id": nid,
            "parent": node.get("parent"),
            "name": node.get("name", ""),
            # "or 0" also turns a missing or None effort into 0.
            "effort": float(node.get("effort", 0) or 0),
            "children": [],
        }

    # Pass 2: there must be exactly one root (a node with no parent).
    roots = [n for n in index.values() if n["parent"] is None]
    if len(roots) == 0:
        raise WBSError("no root node (exactly one node must have parent None)")
    if len(roots) > 1:
        raise WBSError(f"multiple root nodes: {sorted(r['id'] for r in roots)}")

    # Pass 3: link each node into its parent's children list, rejecting parents that do not exist.
    for nid, node in index.items():
        parent = node["parent"]
        if parent is None:
            continue
        if parent not in index:
            raise WBSError(f"node {nid!r} references unknown parent {parent!r}")
        index[parent]["children"].append(nid)

    # Natural-sort every children list so output order is stable and predictable.
    for node in index.values():
        node["children"].sort(key=_sort_key)

    # Reachability from the root catches cycles and disconnected subtrees.
    root_id = roots[0]["id"]
    seen: set[str] = set()
    stack = [root_id]
    # Depth-first walk from the root using an explicit stack (no recursion).
    while stack:
        cur = stack.pop()
        if cur in seen:
            raise WBSError(f"cycle detected at {cur!r}")
        seen.add(cur)
        stack.extend(index[cur]["children"])
    if len(seen) != len(index):
        missing = sorted(set(index) - seen)
        raise WBSError(f"nodes not connected to the root (cycle or bad parent): {missing}")

    return index


def is_leaf(index: dict, node_id: str) -> bool:
    """True if the node has no children (it is a work package)."""
    return not index[node_id]["children"]


def leaf_ids(index: dict) -> list[str]:
    """Ids of all leaf nodes in natural order."""
    return sorted((nid for nid in index if is_leaf(index, nid)), key=_sort_key)


def rollup_effort(index: dict, node_id: str) -> float:
    """Total effort under a node: a leaf's own effort, or the sum of its children's roll-ups (computed recursively)."""
    node = index[node_id]
    if not node["children"]:
        return node["effort"]
    return sum(rollup_effort(index, c) for c in node["children"])


def depth(index: dict, node_id: str) -> int:
    """Depth of a node: the root is 1, its children 2, and so on."""
    # Walk up through the parents, counting levels, until the root (parent None) is reached.
    d = 1
    parent = index[node_id]["parent"]
    while parent is not None:
        d += 1
        parent = index[parent]["parent"]
    return d


def max_depth(index: dict) -> int:
    """Depth of the deepest node in the tree."""
    return max(depth(index, nid) for nid in index)


def hundred_percent_violations(index: dict, tolerance: float = 1e-6) -> list[dict]:
    """Non-leaf nodes whose *stated* effort is nonzero and disagrees with the
    roll-up of their children. Nodes with stated effort 0 are 'roll-up only' (ok).
    """
    # Only parents can violate the "100% rule"; leaves have nothing to compare against.
    out = []
    for nid, node in index.items():
        if is_leaf(index, nid):
            continue
        stated = node["effort"]
        # A parent with stated effort 0 just rolls up its children, which is allowed.
        if stated == 0:
            continue
        rolled = rollup_effort(index, nid)
        # Compare within a small tolerance because the numbers are floats.
        if abs(stated - rolled) > tolerance:
            out.append({"id": nid, "stated": stated, "rollup": rolled})
    # Natural-sort the violations by id so results are stable.
    out.sort(key=lambda r: _sort_key(r["id"]))
    return out


def wbs_metrics(index: dict) -> dict:
    """Summary numbers for the whole WBS: node count, leaf count, deepest level and total effort (the root's roll-up)."""
    # The root is the one node whose parent is None.
    root_id = next(nid for nid, n in index.items() if n["parent"] is None)
    return {
        "node_count": len(index),
        "leaf_count": len(leaf_ids(index)),
        "max_depth": max_depth(index),
        "total_effort": rollup_effort(index, root_id),
    }


def dictionary_skeleton(index: dict) -> list[dict]:
    """One empty planning row per leaf (work package): the planner fills in owner, deliverables, acceptance criteria and predecessors."""
    rows = []
    for nid in leaf_ids(index):
        node = index[nid]
        rows.append(
            {
                "id": nid,
                "name": node["name"],
                "effort": node["effort"],
                "owner": "",
                "deliverables": "",
                "acceptance_criteria": "",
                "predecessors": "",
            }
        )
    return rows


def validate(nodes: list[dict]) -> dict:
    """Full report. Never raises; structural problems come back as ok=False."""
    # Never raise: a structural error is reported in the result instead.
    try:
        index = build_index(nodes)
    except WBSError as exc:
        return {"ok": False, "errors": [str(exc)], "hundred_percent_violations": [], "metrics": None}

    # The "100% rule": a parent's stated effort must equal what its children add up to.
    violations = hundred_percent_violations(index)
    return {
        "ok": len(violations) == 0,
        "errors": [],
        "hundred_percent_violations": violations,
        "metrics": wbs_metrics(index),
    }
