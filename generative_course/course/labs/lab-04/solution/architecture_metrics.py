"""Lab 04 — Coupling & Cohesion Analyzer (reference solution).

This is the instructor's finished version of ../starter/architecture_metrics.py.
It measures software design quality two ways: coupling (how much modules depend on
each other, and the resulting instability score) and cohesion (whether the methods
of one class work on the same data, using a simplified LCOM score).
"""
from __future__ import annotations
from itertools import combinations


def efferent_coupling(deps: dict, module: str) -> int:
    # set() removes duplicate entries so a repeated dependency is counted once; .get handles unknown modules.
    """Return Ce: how many distinct modules `module` depends on (outgoing arrows)."""
    return len(set(deps.get(module, [])))


def afferent_coupling(deps: dict, module: str) -> int:
    # Count modules other than this one whose dependency list mentions it.
    """Return Ca: how many other modules depend on `module` (incoming arrows).

    A module that lists itself does not count.
    """
    return sum(1 for name, targets in deps.items() if name != module and module in targets)


def instability(deps: dict, module: str) -> float:
    """Return Ce / (Ce + Ca): 0 means very stable, 1 means very unstable.

    Raises ValueError for a module with no dependencies in either direction, where the
    ratio is undefined.
    """
    ce = efferent_coupling(deps, module)
    ca = afferent_coupling(deps, module)
    if ce + ca == 0:
        raise ValueError(f"instability is undefined for isolated module {module!r}")
    return ce / (ce + ca)


def instability_report(deps: dict) -> dict:
    """Return Ce, Ca and instability for every module, in sorted name order.

    Isolated modules get an instability of None instead of raising.
    """
    report = {}
    for module in sorted(deps):
        ce = efferent_coupling(deps, module)
        ca = afferent_coupling(deps, module)
        report[module] = {
            "ce": ce,
            "ca": ca,
            # Avoid dividing by zero: isolated modules report None.
            "instability": (ce / (ce + ca)) if (ce + ca) > 0 else None,
        }
    return report


def dangling_dependencies(deps: dict) -> list:
    # Gather every module name that appears as a dependency anywhere.
    """Return the sorted names that are depended on but never defined as modules themselves."""
    targets = {t for targets in deps.values() for t in targets}
    return sorted(targets - set(deps.keys()))


def shared_attribute_pairs(class_def: dict) -> int:
    """Count method pairs that touch at least one attribute in common."""
    methods = class_def["methods"]
    count = 0
    # combinations(..., 2) yields each unordered pair of methods exactly once.
    for (m1, attrs1), (m2, attrs2) in combinations(methods.items(), 2):
        # "&" is set intersection: non-empty means the two methods share an attribute.
        if set(attrs1) & set(attrs2):
            count += 1
    return count


def disjoint_attribute_pairs(class_def: dict) -> int:
    """Count method pairs that touch no attribute in common."""
    methods = class_def["methods"]
    count = 0
    # combinations(..., 2) yields each unordered pair of methods exactly once.
    for (m1, attrs1), (m2, attrs2) in combinations(methods.items(), 2):
        # Empty intersection means the two methods share nothing.
        if not (set(attrs1) & set(attrs2)):
            count += 1
    return count


def lcom(class_def: dict) -> int:
    # With fewer than two methods there are no pairs to compare.
    """Return a simplified Lack of Cohesion of Methods score.

    It is disjoint pairs minus shared pairs, never below 0. A higher number means the
    class is doing unrelated jobs and probably should be split.
    """
    if len(class_def["methods"]) < 2:
        return 0
    return max(0, disjoint_attribute_pairs(class_def) - shared_attribute_pairs(class_def))


def is_cohesive(class_def: dict, threshold: int = 0) -> bool:
    """Return True if the class's LCOM score is at or under `threshold` (default 0)."""
    return lcom(class_def) <= threshold
