"""Lab 01 — Use-Case Model Validator (reference solution).

This is the instructor's finished version of ../starter/usecase_model.py. It checks a
use-case model (actors, use cases, and the links between them) for structural
mistakes, unlinked use cases and circular relationships.
"""
from __future__ import annotations

# The only relationship kinds the UML use-case notation allows between use cases.
RELATIONSHIP_TYPES = {"include", "extend", "generalization"}


class UseCaseError(ValueError):
    """Raised when a use-case model cannot be built (structural problem)."""


def build_index(model: dict) -> dict:
    """Validate the raw model dict and return a tidy index of it.

    Input is the model dict described in the starter. Output holds sets of actor and
    use-case names plus the association and relationship lists. Raises UseCaseError
    on the first structural problem found (duplicates, unknown names, bad types,
    self-relationships).
    """
    actors = list(model.get("actors", []))
    use_cases = list(model.get("use_cases", []))

    # Names must be unique: check actors first, tracking what we have seen.
    seen_actors: set = set()
    for a in actors:
        if a in seen_actors:
            raise UseCaseError(f"duplicate actor: {a!r}")
        seen_actors.add(a)

    seen_uc: set = set()
    for uc in use_cases:
        if uc in seen_uc:
            raise UseCaseError(f"duplicate use case: {uc!r}")
        seen_uc.add(uc)

    # A name cannot be both an actor and a use case, or the diagram would be ambiguous.
    overlap = seen_actors & seen_uc
    if overlap:
        raise UseCaseError(f"name(s) used as both actor and use case: {sorted(overlap)}")

    # Every association must link a known actor to a known use case.
    associations = list(model.get("associations", []))
    for assoc in associations:
        if assoc["actor"] not in seen_actors:
            raise UseCaseError(f"association references unknown actor {assoc['actor']!r}")
        if assoc["use_case"] not in seen_uc:
            raise UseCaseError(f"association references unknown use case {assoc['use_case']!r}")

    # Relationships connect two known use cases, with a valid type and no self-loops.
    relationships = list(model.get("relationships", []))
    for rel in relationships:
        if rel["type"] not in RELATIONSHIP_TYPES:
            raise UseCaseError(f"unknown relationship type: {rel['type']!r}")
        if rel["source"] not in seen_uc:
            raise UseCaseError(f"relationship references unknown use case {rel['source']!r}")
        if rel["target"] not in seen_uc:
            raise UseCaseError(f"relationship references unknown use case {rel['target']!r}")
        if rel["source"] == rel["target"]:
            raise UseCaseError(f"self-relationship on {rel['source']!r} is not allowed")

    return {
        # Hand back sets for fast membership checks, plus the original lists.
        "actors": seen_actors,
        "use_cases": seen_uc,
        "associations": associations,
        "relationships": relationships,
    }


def relationship_type_counts(index: dict) -> dict:
    # Start every known type at zero so missing types still show up in the result.
    """Count how many relationships of each kind (include, extend, generalization) exist."""
    counts = {t: 0 for t in RELATIONSHIP_TYPES}
    for rel in index["relationships"]:
        counts[rel["type"]] += 1
    return counts


def actor_use_case_matrix(index: dict) -> dict:
    # Seed every actor with an empty list so actors without associations are included.
    """Map each actor to the sorted list of use cases it is directly associated with.

    Actors with no associations still appear, with an empty list.
    """
    matrix = {actor: [] for actor in index["actors"]}
    for assoc in index["associations"]:
        matrix[assoc["actor"]].append(assoc["use_case"])
    for actor in matrix:
        # Sort for a deterministic, easily comparable order.
        matrix[actor] = sorted(matrix[actor])
    return matrix


def orphan_use_cases(index: dict) -> list:
    # Collect every use case that appears in at least one association.
    """Return the sorted names of use cases that no actor is directly associated with."""
    associated = {assoc["use_case"] for assoc in index["associations"]}
    return sorted(index["use_cases"] - associated)


def has_relationship_cycle(index: dict) -> bool:
    # Build an adjacency list: use case -> use cases it points to.
    """Return True if following relationships (source to target) can loop back on itself."""
    graph: dict[str, list[str]] = {uc: [] for uc in index["use_cases"]}
    for rel in index["relationships"]:
        graph[rel["source"]].append(rel["target"])

    # Classic three-color depth-first search: WHITE = unvisited, GRAY = on the current
    # path, BLACK = fully explored. Meeting a GRAY node again means we found a cycle.
    WHITE, GRAY, BLACK = 0, 1, 2
    color = {uc: WHITE for uc in index["use_cases"]}

    def visit(node: str) -> bool:
        """Depth-first visit of one use case; return True if a cycle is reachable from it."""
        color[node] = GRAY
        for neighbor in graph[node]:
            # Reached a node already on the current path: that is a cycle.
            if color[neighbor] == GRAY:
                return True
            if color[neighbor] == WHITE and visit(neighbor):
                return True
        color[node] = BLACK
        return False

    # Start a search from every unvisited node so disconnected parts are also checked.
    return any(color[uc] == WHITE and visit(uc) for uc in index["use_cases"])


def validate(model: dict) -> dict:
    """Run every check and return a report dict; never raises.

    A structural error is reported inside the dict (ok=False) instead of as an
    exception. Otherwise ok is True only when there are no orphan use cases and no
    cycle.
    """
    try:
        index = build_index(model)
    # Structural problems are reported in the result instead of being raised.
    except UseCaseError as exc:
        return {
            "ok": False,
            "errors": [str(exc)],
            "orphan_use_cases": [],
            "relationship_type_counts": None,
            "has_cycle": None,
        }

    orphans = orphan_use_cases(index)
    cycle = has_relationship_cycle(index)
    return {
        # The model is "ok" only if it has no orphans and no cycles.
        "ok": len(orphans) == 0 and not cycle,
        "errors": [],
        "orphan_use_cases": orphans,
        "relationship_type_counts": relationship_type_counts(index),
        "has_cycle": cycle,
    }
