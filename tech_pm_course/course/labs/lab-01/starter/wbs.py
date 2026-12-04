"""Lab 01 — WBS Builder & Validator.

A WBS is a list of node dicts:
    {"id": "1.2", "parent": "1", "name": "POS System", "effort": 0}
Exactly one node has parent == None (the root). "effort" is optional and
defaults to 0; by convention only leaf nodes (work packages) carry effort,
and a parent's effort is the roll-up of its children.

Implement every function below. Run:  pytest labs/lab-01/tests -v
"""
from __future__ import annotations


# Starter file for Lab 01. Replace each `raise NotImplementedError` with working code; the docstrings say what every function must do.
class WBSError(ValueError):
    """Raised when a WBS cannot be built (structural problem)."""


def build_index(nodes: list[dict]) -> dict:
    """Return {id: {"id","parent","name","effort","children":[child ids, sorted]}}.

    Raise WBSError on:
      - duplicate id
      - a parent that references an id not in the list
      - not exactly one root (a root has parent None)
      - a cycle or a subtree not connected to the root

    Sort each node's "children" list (natural order: "1.2" before "1.10").
    """
    raise NotImplementedError


def is_leaf(index: dict, node_id: str) -> bool:
    """True if node_id has no children."""
    raise NotImplementedError


def leaf_ids(index: dict) -> list[str]:
    """All leaf ids, natural-sorted."""
    raise NotImplementedError


def rollup_effort(index: dict, node_id: str) -> float:
    """Sum of leaf efforts under node_id. A leaf's roll-up is its own effort."""
    raise NotImplementedError


def depth(index: dict, node_id: str) -> int:
    """Depth of node_id; the root is depth 1."""
    raise NotImplementedError


def max_depth(index: dict) -> int:
    """Deepest node's depth."""
    raise NotImplementedError


def hundred_percent_violations(index: dict, tolerance: float = 1e-6) -> list[dict]:
    """Return a list of {"id", "stated", "rollup"} for every NON-leaf node whose
    stated effort is nonzero and differs (beyond tolerance) from the roll-up of
    its children. Non-leaf nodes with stated effort 0 are "roll-up only" and are
    never violations. Sort the result by id (natural order).
    """
    raise NotImplementedError


def wbs_metrics(index: dict) -> dict:
    """Return {"node_count", "leaf_count", "max_depth", "total_effort"} where
    total_effort is the roll-up of the root.
    """
    raise NotImplementedError


def dictionary_skeleton(index: dict) -> list[dict]:
    """One row per leaf (natural-sorted), each a dict with keys:
    id, name, effort, owner, deliverables, acceptance_criteria, predecessors
    (the last four are empty strings to be filled in by the planner).
    """
    raise NotImplementedError


def validate(nodes: list[dict]) -> dict:
    """Never raise. Return:
        {"ok": bool, "errors": [str], "hundred_percent_violations": [...],
         "metrics": {...} or None}
    If build_index raises WBSError, return ok=False, errors=[message],
    violations=[], metrics=None. Otherwise ok is True iff there are no
    hundred_percent_violations.
    """
    raise NotImplementedError
