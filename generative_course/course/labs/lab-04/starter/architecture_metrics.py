"""Lab 04 — Coupling & Cohesion Analyzer.

Module dependency graph: dict[str, list[str]], module name -> modules it
depends on (efferent edges). Ce(module) = len(set(deps[module])).
Ca(module) = count of other modules whose dep list contains module.

Class definition for cohesion: {"methods": {method_name: [attributes touched]}}.

Implement every function below. Run:  pytest labs/lab-04/tests -v

This is the student starter file: every function body is a placeholder that raises
NotImplementedError and its docstring states the required behavior. Ce stands for
efferent (outgoing) coupling and Ca for afferent (incoming) coupling. The
autograder is ../tests/test_architecture_metrics.py.
"""
from __future__ import annotations
# combinations() is provided to help you enumerate each unordered pair of methods.
from itertools import combinations


def efferent_coupling(deps: dict, module: str) -> int:
    """Ce: number of DISTINCT modules `module` depends on."""
    raise NotImplementedError


def afferent_coupling(deps: dict, module: str) -> int:
    """Ca: number of other modules (name != module) whose dependency list
    contains `module`. A module listing itself as its own dependency does
    not count.
    """
    raise NotImplementedError


def instability(deps: dict, module: str) -> float:
    """Ce / (Ce + Ca). Raise ValueError if Ce + Ca == 0."""
    raise NotImplementedError


def instability_report(deps: dict) -> dict:
    """{module: {"ce": int, "ca": int, "instability": float}} for every
    module (key) in deps, in sorted-name order. If a module's Ce + Ca == 0,
    its "instability" value should be None rather than raising.
    """
    raise NotImplementedError


def dangling_dependencies(deps: dict) -> list:
    """Sorted list of names that appear as a dependency target somewhere in
    deps.values() but are not themselves a key in deps.
    """
    raise NotImplementedError


def shared_attribute_pairs(class_def: dict) -> int:
    """Number of unordered method-name pairs whose attribute sets intersect
    (share at least one attribute).
    """
    raise NotImplementedError


def disjoint_attribute_pairs(class_def: dict) -> int:
    """Number of unordered method-name pairs whose attribute sets do NOT
    intersect (share zero attributes).
    """
    raise NotImplementedError


def lcom(class_def: dict) -> int:
    """max(0, disjoint_pairs - shared_pairs). Return 0 if the class has
    fewer than 2 methods (no pairs to compare).
    """
    raise NotImplementedError


def is_cohesive(class_def: dict, threshold: int = 0) -> bool:
    """True if lcom(class_def) <= threshold."""
    raise NotImplementedError
