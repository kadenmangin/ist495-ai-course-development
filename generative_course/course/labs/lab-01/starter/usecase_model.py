"""Lab 01 — Use-Case Model Validator.

A use-case model is a dict:
    {"actors": [str], "use_cases": [str],
     "associations": [{"actor": str, "use_case": str}],
     "relationships": [{"type": "include"|"extend"|"generalization",
                         "source": str, "target": str}]}
Relationships always connect two use cases (source/target are use-case names).
Associations always connect an actor to a use case.

Implement every function below. Run:  pytest labs/lab-01/tests -v

This is the student starter file: every function body is a placeholder that raises
NotImplementedError, and the docstring above each one states what to build.
The autograder is ../tests/test_usecase_model.py.
"""
from __future__ import annotations

# The only relationship kinds allowed between use cases (already provided for you).
RELATIONSHIP_TYPES = {"include", "extend", "generalization"}


class UseCaseError(ValueError):
    """Raised when a use-case model cannot be built (structural problem)."""


def build_index(model: dict) -> dict:
    """Return {"actors": set, "use_cases": set, "associations": [...], "relationships": [...]}.

    Raise UseCaseError on:
      - a duplicate name in "actors" or in "use_cases"
      - the same name appearing in both "actors" and "use_cases"
      - an association whose "actor" or "use_case" is not a known name of that kind
      - a relationship whose "type" is not in RELATIONSHIP_TYPES
      - a relationship whose "source" or "target" is not a known use case
      - a relationship where source == target (a self-relationship)
    """
    raise NotImplementedError


def relationship_type_counts(index: dict) -> dict:
    """Return {"include": n, "extend": n, "generalization": n} (0 if none of that type)."""
    raise NotImplementedError


def actor_use_case_matrix(index: dict) -> dict:
    """Return {actor: sorted list of use cases the actor is directly associated with}.

    Include every actor, even one with an empty list.
    """
    raise NotImplementedError


def orphan_use_cases(index: dict) -> list:
    """Return the sorted list of use cases with zero direct actor associations."""
    raise NotImplementedError


def has_relationship_cycle(index: dict) -> bool:
    """True if the directed graph formed by all relationships (source -> target)
    contains a cycle.
    """
    raise NotImplementedError


def validate(model: dict) -> dict:
    """Never raise. Return:
        {"ok": bool, "errors": [str], "orphan_use_cases": [...],
         "relationship_type_counts": {...} or None, "has_cycle": bool or None}
    If build_index raises UseCaseError, return ok=False, errors=[message],
    orphan_use_cases=[], relationship_type_counts=None, has_cycle=None.
    Otherwise ok is True iff there are no orphan use cases and no cycle.
    """
    raise NotImplementedError
