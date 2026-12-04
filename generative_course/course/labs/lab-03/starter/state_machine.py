"""Lab 03 — State Machine Engine.

A machine is built from:
    states: set[str]
    initial: str (must be in states)
    final_states: set[str] (subset of states)
    transitions: list[{"source": str, "event": str, "guard": str | None, "target": str}]

A transition matches a (state, event) pair if transition["source"] == state and
transition["event"] == event. It is AVAILABLE given a context dict if, in
addition, transition["guard"] is None or context.get(transition["guard"]) is True.

Implement every function below. Run:  pytest labs/lab-03/tests -v

This is the student starter file. The booking constants are provided for you; every
function body is a placeholder that raises NotImplementedError and its docstring
states the required behavior. The autograder is ../tests/test_state_machine.py.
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
    """Return {"states", "initial", "final_states", "transitions"}.

    Raise StateMachineError if:
      - initial is not in states
      - any state in final_states is not in states
      - any transition's "source" or "target" is not in states
    """
    raise NotImplementedError


def available_transitions(machine: dict, state: str, event: str, context: dict) -> list:
    """Every transition in machine["transitions"] whose source == state and
    event == event, and whose guard is None or context.get(guard) is True.
    context may be None (treat as {}).
    """
    raise NotImplementedError


def fire(machine: dict, state: str, event: str, context: dict = None) -> str:
    """Return the target state of the single available transition.

    Raise StateMachineError if available_transitions returns:
      - zero matches: "no transition from {state!r} on event {event!r}"
      - more than one match: "ambiguous transition from {state!r} on event {event!r}"
    """
    raise NotImplementedError


def is_final(machine: dict, state: str) -> bool:
    """True if state is one of the machine's final states."""
    raise NotImplementedError


def run(machine: dict, state: str, events: list) -> list:
    """events is a list of (event, context) tuples. Starting at state, fire each
    in turn. Return the list of states visited, starting with the initial state
    passed in (length == len(events) + 1 on success). Propagate any
    StateMachineError raised by fire (the returned list is irrelevant in that case).
    """
    raise NotImplementedError


def reachable_states(machine: dict) -> set:
    """Every state reachable from machine["initial"] by following transitions,
    ignoring guards entirely (treat every transition as available). Includes
    the initial state itself.
    """
    raise NotImplementedError


def booking_machine() -> dict:
    """Return the canonical Booking state machine, built via build_machine
    from BOOKING_STATES, BOOKING_INITIAL, BOOKING_FINAL_STATES, BOOKING_TRANSITIONS.
    """
    raise NotImplementedError
