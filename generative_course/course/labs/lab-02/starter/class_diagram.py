"""Lab 02 — Class Diagram Checker.

Model shape:
    {"classes": [{"name","attributes","operations"}, ...],
     "generalizations": [{"child","parent"}, ...],
     "associations": [{"kind":"association","a","a_mult","b","b_mult"}, ...],
     "aggregations": [{"kind":"aggregation"|"composition",
                        "whole","whole_mult","part","part_mult"}, ...]}

Valid multiplicity tokens: "0", "1", "0..1", "1..*", "0..*", "*", or "n..m"
for non-negative integers n <= m.

Implement every function below. Run:  pytest labs/lab-02/tests -v

This is the student starter file: each function body is a placeholder that raises
NotImplementedError, and its docstring states what to build. Hints: the two
regular expressions below are provided to help you recognize multiplicity ranges,
and a standard depth-first search is one way to detect a generalization cycle.
The autograder is ../tests/test_class_diagram.py.
"""
from __future__ import annotations
import re

# Provided for you: matches a bounded range like "2..4" (two whole numbers).
_MULT_RANGE = re.compile(r"^(\d+)\.\.(\d+)$")
# Provided for you: matches an open-ended range like "1..*".
_MULT_STAR_UPPER = re.compile(r"^(\d+)\.\.\*$")


class ClassDiagramError(ValueError):
    """Raised when a class diagram cannot be built (structural problem)."""


def build_index(model: dict) -> dict:
    """Return {"classes": {name: {...}}, "generalizations": [...],
    "associations": [...], "aggregations": [...]}.

    Raise ClassDiagramError on:
      - a duplicate class name
      - a generalization/association/aggregation referencing an unknown class name
      - a generalization where child == parent
    """
    raise NotImplementedError


def direct_parent(index: dict, name: str) -> str | None:
    """The class's direct generalization parent, or None if it has none."""
    raise NotImplementedError


def ancestors(index: dict, name: str) -> list:
    """All transitive generalization parents of name, nearest first.
    Empty list if name has no parent. Does not raise on a cycle (see
    has_generalization_cycle for that check) — cap at len(index["classes"])
    steps to avoid an infinite loop if called on a cyclic model.
    """
    raise NotImplementedError


def has_generalization_cycle(index: dict) -> bool:
    """True if the generalization graph (child -> parent edges) has a cycle."""
    raise NotImplementedError


def is_valid_multiplicity(token: str) -> bool:
    """True for a well-formed multiplicity token: "0", "1", "0..1", "1..*",
    "0..*", "*", or "n..m" where n and m are non-negative integers and n <= m.
    """
    raise NotImplementedError


def multiplicity_violations(index: dict) -> list:
    """Scan every association and aggregation/composition end. Return
    [{"relationship": str, "end": str, "token": str}, ...] for every malformed
    token, sorted by relationship description then end. "relationship" should
    describe the pair, e.g. "Member--Booking" or "Studio<>Equipment"; "end" is
    "a"/"b" for associations or "whole"/"part" for aggregations.
    """
    raise NotImplementedError


def aggregation_whole_violations(index: dict) -> list:
    """Return [{"whole": str, "part": str, "whole_mult": str}, ...] for every
    aggregation/composition entry whose whole_mult is "0..*" or "*" (a
    many-valued whole), sorted by whole then part.
    """
    raise NotImplementedError


def validate(model: dict) -> dict:
    """Never raise. Return:
        {"ok": bool, "errors": [str], "multiplicity_violations": [...],
         "aggregation_whole_violations": [...], "has_generalization_cycle": bool or None}
    If build_index raises ClassDiagramError, return ok=False, errors=[message],
    both violation lists=[], has_generalization_cycle=None.
    Otherwise ok is True iff there are no violations of either kind and no cycle.
    """
    raise NotImplementedError
