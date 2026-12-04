"""Lab 02 — Class Diagram Checker (reference solution).

This is the instructor's finished version of ../starter/class_diagram.py. It checks a
UML class diagram, stored as a plain dict, for unknown classes, inheritance loops,
malformed multiplicities (such as "1..*") and aggregations whose whole side is
many-valued.
"""
from __future__ import annotations
import re

# Matches a bounded range like "2..4": two whole numbers joined by two dots.
_MULT_RANGE = re.compile(r"^(\d+)\.\.(\d+)$")
# Matches an open-ended range like "1..*": a whole number, two dots, then a star.
_MULT_STAR_UPPER = re.compile(r"^(\d+)\.\.\*$")


class ClassDiagramError(ValueError):
    """Raised when a class diagram cannot be built (structural problem)."""


def build_index(model: dict) -> dict:
    # Index classes by name; a repeated name is an error.
    """Validate the raw model dict and return an index keyed for fast lookup.

    Output has "classes" (name -> class dict) and the three relationship lists.
    Raises ClassDiagramError for duplicate class names, relationships that mention
    an unknown class, or a class that generalizes itself.
    """
    classes: dict[str, dict] = {}
    for c in model.get("classes", []):
        name = c["name"]
        if name in classes:
            raise ClassDiagramError(f"duplicate class name: {name!r}")
        classes[name] = c

    # Inheritance links: a class cannot inherit from itself, and both ends must exist.
    generalizations = list(model.get("generalizations", []))
    for g in generalizations:
        if g["child"] == g["parent"]:
            raise ClassDiagramError(f"class cannot generalize itself: {g['child']!r}")
        if g["child"] not in classes:
            raise ClassDiagramError(f"generalization references unknown class {g['child']!r}")
        if g["parent"] not in classes:
            raise ClassDiagramError(f"generalization references unknown class {g['parent']!r}")

    # Every association end must name a known class.
    associations = list(model.get("associations", []))
    for a in associations:
        if a["a"] not in classes:
            raise ClassDiagramError(f"association references unknown class {a['a']!r}")
        if a["b"] not in classes:
            raise ClassDiagramError(f"association references unknown class {a['b']!r}")

    # Every aggregation or composition end must name a known class.
    aggregations = list(model.get("aggregations", []))
    for agg in aggregations:
        if agg["whole"] not in classes:
            raise ClassDiagramError(f"aggregation references unknown class {agg['whole']!r}")
        if agg["part"] not in classes:
            raise ClassDiagramError(f"aggregation references unknown class {agg['part']!r}")

    return {
        "classes": classes,
        "generalizations": generalizations,
        "associations": associations,
        "aggregations": aggregations,
    }


def direct_parent(index: dict, name: str) -> str | None:
    """Return the name of the class that `name` directly inherits from, or None."""
    for g in index["generalizations"]:
        if g["child"] == name:
            return g["parent"]
    return None


def ancestors(index: dict, name: str) -> list:
    """Return every class above `name` in the inheritance chain, nearest parent first.

    It stops after at most one pass over the classes, so a cyclic model cannot make
    it loop forever.
    """
    out = []
    current = direct_parent(index, name)
    # Remember visited classes so a cyclic model cannot trap the loop.
    seen = set()
    steps = 0
    # A chain can never legitimately be longer than the number of classes.
    limit = len(index["classes"])
    while current is not None and steps <= limit:
        if current in seen:
            break
        out.append(current)
        seen.add(current)
        current = direct_parent(index, current)
        steps += 1
    return out


def has_generalization_cycle(index: dict) -> bool:
    # Three-color depth-first search: WHITE = unvisited, GRAY = on the current path,
    # BLACK = finished. Reaching a GRAY node again means there is a cycle.
    """Return True if following child-to-parent links ever loops back (illegal inheritance)."""
    WHITE, GRAY, BLACK = 0, 1, 2
    color = {name: WHITE for name in index["classes"]}

    def visit(node: str) -> bool:
        """Depth-first visit of one class; return True if a cycle is reachable from it."""
        color[node] = GRAY
        parent = direct_parent(index, node)
        if parent is not None:
            if color[parent] == GRAY:
                return True
            if color[parent] == WHITE and visit(parent):
                return True
        color[node] = BLACK
        return False

    return any(color[name] == WHITE and visit(name) for name in index["classes"])


def is_valid_multiplicity(token: str) -> bool:
    # The fixed, always-valid tokens.
    """Return True if `token` is a well-formed multiplicity such as "1", "0..*" or "2..4"."""
    if token in {"0", "1", "0..1", "1..*", "0..*", "*"}:
        return True
    m = _MULT_RANGE.match(token)
    if m:
        # A range is valid only when the lower bound is not above the upper bound ("4..2" is not).
        lo, hi = int(m.group(1)), int(m.group(2))
        return lo <= hi
    # "n..*" is open-ended, so any whole number on the left is fine.
    m = _MULT_STAR_UPPER.match(token)
    if m:
        return True
    return False


def multiplicity_violations(index: dict) -> list:
    """List every malformed multiplicity token found on associations and aggregations.

    Each item names the relationship, which end is wrong and the bad token. The
    result is sorted so output order is stable.
    """
    out = []
    for a in index["associations"]:
        # Human-readable name of this relationship for the report, e.g. "Member--Booking".
        label = f"{a['a']}--{a['b']}"
        if not is_valid_multiplicity(a["a_mult"]):
            out.append({"relationship": label, "end": "a", "token": a["a_mult"]})
        if not is_valid_multiplicity(a["b_mult"]):
            out.append({"relationship": label, "end": "b", "token": a["b_mult"]})
    for agg in index["aggregations"]:
        # The diamond notation <> marks aggregation, e.g. "Studio<>Equipment".
        label = f"{agg['whole']}<>{agg['part']}"
        if not is_valid_multiplicity(agg["whole_mult"]):
            out.append({"relationship": label, "end": "whole", "token": agg["whole_mult"]})
        if not is_valid_multiplicity(agg["part_mult"]):
            out.append({"relationship": label, "end": "part", "token": agg["part_mult"]})
    # Sort so results come back in a predictable order.
    out.sort(key=lambda v: (v["relationship"], v["end"]))
    return out


def aggregation_whole_violations(index: dict) -> list:
    """List aggregations whose whole side allows many instances ("0..*" or "*").

    A part should belong to at most one whole, so a many-valued whole is flagged.
    """
    out = [
        {"whole": agg["whole"], "part": agg["part"], "whole_mult": agg["whole_mult"]}
        for agg in index["aggregations"]
        if agg["whole_mult"] in {"0..*", "*"}
    ]
    out.sort(key=lambda v: (v["whole"], v["part"]))
    return out


def validate(model: dict) -> dict:
    """Run every check and return a report dict; never raises.

    Structural errors come back as ok=False with the message in "errors". Otherwise
    ok is True only if there are no violations of either kind and no inheritance cycle.
    """
    try:
        index = build_index(model)
    # Report structural problems inside the result instead of raising.
    except ClassDiagramError as exc:
        return {
            "ok": False,
            "errors": [str(exc)],
            "multiplicity_violations": [],
            "aggregation_whole_violations": [],
            "has_generalization_cycle": None,
        }

    mult_violations = multiplicity_violations(index)
    agg_violations = aggregation_whole_violations(index)
    cycle = has_generalization_cycle(index)
    return {
        # Everything must be clean for the diagram to be "ok".
        "ok": not mult_violations and not agg_violations and not cycle,
        "errors": [],
        "multiplicity_violations": mult_violations,
        "aggregation_whole_violations": agg_violations,
        "has_generalization_cycle": cycle,
    }
