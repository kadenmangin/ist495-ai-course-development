"""Lab 03 — State Machine Engine (reference solution).

This is the instructor's finished version of ../starter/state_machine.py: a small
finite-state-machine engine plus the gym's Booking machine. States, events and
guard conditions are plain strings, so the whole machine is just data.
"""
from __future__ import annotations

# The canonical Booking lifecycle: a gym class reservation moves between these states.
BOOKING_STATES = {"Requested", "Confirmed", "Waitlisted", "CheckedIn", "Completed", "Cancelled", "NoShow"}
# Every booking starts as a request.
BOOKING_INITIAL = "Requested"
# End states: once a booking is Completed, Cancelled or a NoShow it never changes again.
BOOKING_FINAL_STATES = {"Completed", "Cancelled", "NoShow"}
# Each transition says: from `source`, when `event` happens and the named `guard`
# condition is true (None means no condition), move to `target`.
# Guards on the same event are mutually exclusive (e.g. seats_available vs class_full).
BOOKING_TRANSITIONS = [
    {"source": "Requested", "event": "capacityChecked", "guard": "seats_available", "target": "Confirmed"},
    {"source": "Requested", "event": "capacityChecked", "guard": "class_full", "target": "Waitlisted"},
    {"source": "Waitlisted", "event": "spotOpened", "guard": "next_in_line", "target": "Confirmed"},
    {"source": "Waitlisted", "event": "memberCancels", "guard": None, "target": "Cancelled"},
    {"source": "Confirmed", "event": "memberCancels", "guard": "before_class_start", "target": "Cancelled"},
    {"source": "Confirmed", "event": "checkIn", "guard": "on_class_day_before_end", "target": "CheckedIn"},
    {"source": "Confirmed", "event": "classEnds", "guard": "never_checked_in", "target": "NoShow"},
    {"source": "CheckedIn", "event": "classEnds", "guard": None, "target": "Completed"},
]


class StateMachineError(ValueError):
    """Raised for an invalid machine definition or an invalid firing."""


def build_machine(states: set, initial: str, final_states: set, transitions: list) -> dict:
    """Check the definition is consistent and return it as a dict.

    Inputs are the set of states, the initial state, the set of final states and the
    list of transitions. Raises StateMachineError if the initial or final states, or
    any transition endpoint, are not in `states`.
    """
    if initial not in states:
        raise StateMachineError(f"initial state {initial!r} is not in states")
    unknown_final = final_states - states
    if unknown_final:
        raise StateMachineError(f"final_states contains unknown state(s): {sorted(unknown_final)}")
    for t in transitions:
        if t["source"] not in states:
            raise StateMachineError(f"transition references unknown source state {t['source']!r}")
        if t["target"] not in states:
            raise StateMachineError(f"transition references unknown target state {t['target']!r}")

    return {
        "states": set(states),
        "initial": initial,
        "final_states": set(final_states),
        "transitions": list(transitions),
    }


def available_transitions(machine: dict, state: str, event: str, context: dict) -> list:
    # Treat a missing context as "no conditions are true".
    """Return the transitions that could fire now for this state and event.

    A transition is available if its source and event match and its guard is None or
    is True in `context` (a dict of condition name to bool; None is treated as empty).
    """
    ctx = context or {}
    return [
        t for t in machine["transitions"]
        if t["source"] == state and t["event"] == event
        # Only a literal True counts, so a missing key or a truthy non-bool does not pass a guard.
        and (t["guard"] is None or ctx.get(t["guard"]) is True)
    ]


def fire(machine: dict, state: str, event: str, context: dict = None) -> str:
    """Fire an event from `state` and return the new state.

    Raises StateMachineError if no transition is available, or if more than one is
    (the machine would not know which to take).
    """
    matches = available_transitions(machine, state, event, context)
    if len(matches) == 0:
        raise StateMachineError(f"no transition from {state!r} on event {event!r}")
    # Two live transitions means the machine definition is ambiguous for this input.
    if len(matches) > 1:
        raise StateMachineError(f"ambiguous transition from {state!r} on event {event!r}")
    return matches[0]["target"]


def is_final(machine: dict, state: str) -> bool:
    """Return True if `state` is an end state of the machine."""
    return state in machine["final_states"]


def run(machine: dict, state: str, events: list) -> list:
    """Fire a sequence of (event, context) pairs in order.

    Returns the list of states visited, starting with `state`. Any invalid step
    raises StateMachineError from fire().
    """
    visited = [state]
    current = state
    for event, context in events:
        current = fire(machine, current, event, context)
        visited.append(current)
    return visited


def reachable_states(machine: dict) -> set:
    # Iterative depth-first search with an explicit stack; `seen` prevents revisiting states
    # and makes the search safe on machines that contain loops.
    """Return every state that can be reached from the initial state, ignoring guards.

    Useful for spotting states that no path can ever enter.
    """
    seen = {machine["initial"]}
    stack = [machine["initial"]]
    while stack:
        cur = stack.pop()
        for t in machine["transitions"]:
            if t["source"] == cur and t["target"] not in seen:
                seen.add(t["target"])
                stack.append(t["target"])
    return seen


def booking_machine() -> dict:
    """Build and return the gym Booking state machine from the constants above."""
    return build_machine(BOOKING_STATES, BOOKING_INITIAL, BOOKING_FINAL_STATES, BOOKING_TRANSITIONS)
