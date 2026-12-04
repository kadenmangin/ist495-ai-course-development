"""Autograder for Lab 03. Do not edit.

Imports the student's module from ../starter (or the reference solution when
GRADE_SOLUTION=1 is set). It tests the engine on a tiny three-state machine and
then on the real Booking machine. Run with pytest.
"""
import importlib.util
import os

import pytest

# Find the starter/solution files relative to this test file.
_HERE = os.path.dirname(__file__)
_STARTER = os.path.join(_HERE, "..", "starter", "state_machine.py")
_SOLUTION = os.path.join(_HERE, "..", "solution", "state_machine.py")
# Choose the file to grade: the solution if GRADE_SOLUTION=1, otherwise the student
# starter (falling back to the solution when no starter exists).
_PATH = _SOLUTION if os.environ.get("GRADE_SOLUTION") == "1" else (
    _STARTER if os.path.exists(_STARTER) else _SOLUTION
)
# Load that file as a module by path, since it is not on the import path.
_spec = importlib.util.spec_from_file_location("state_machine_under_test", _PATH)
sm = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(sm)


def toy_machine():
    """Build a minimal machine A -> B -> C (C is final) used by several tests."""
    return sm.build_machine(
        states={"A", "B", "C"},
        initial="A",
        final_states={"C"},
        transitions=[
            {"source": "A", "event": "go", "guard": None, "target": "B"},
            {"source": "B", "event": "finish", "guard": None, "target": "C"},
        ],
    )


# The tests below are grouped by the function they exercise.
# ---- build_machine ----

def test_build_machine_basic():
    """A valid definition is stored with the expected initial and final states."""
    m = toy_machine()
    assert m["initial"] == "A"
    assert m["final_states"] == {"C"}


def test_build_machine_unknown_initial_raises():
    """An initial state that is not in `states` is rejected."""
    with pytest.raises(sm.StateMachineError):
        sm.build_machine(states={"A", "B"}, initial="Z", final_states={"B"}, transitions=[])


def test_build_machine_unknown_final_raises():
    """A final state that is not in `states` is rejected."""
    with pytest.raises(sm.StateMachineError):
        sm.build_machine(states={"A", "B"}, initial="A", final_states={"Z"}, transitions=[])


def test_build_machine_unknown_transition_state_raises():
    """A transition pointing at an undeclared state is rejected."""
    with pytest.raises(sm.StateMachineError):
        sm.build_machine(
            states={"A", "B"}, initial="A", final_states={"B"},
            transitions=[{"source": "A", "event": "go", "guard": None, "target": "Z"}],
        )


# ---- available_transitions / fire ----

def test_available_transitions_unguarded():
    """An unguarded transition is available whenever its source and event match."""
    m = toy_machine()
    matches = sm.available_transitions(m, "A", "go", {})
    assert len(matches) == 1
    assert matches[0]["target"] == "B"


def test_fire_basic():
    """Firing events moves the machine from A to B and from B to C."""
    m = toy_machine()
    assert sm.fire(m, "A", "go") == "B"
    assert sm.fire(m, "B", "finish") == "C"


def test_fire_no_transition_raises():
    """Firing an event with no matching transition raises an error."""
    m = toy_machine()
    with pytest.raises(sm.StateMachineError):
        sm.fire(m, "A", "finish")


def test_fire_ambiguous_raises():
    """Two matching unguarded transitions make the step ambiguous, so it raises."""
    m = sm.build_machine(
        states={"A", "B", "C"}, initial="A", final_states={"B", "C"},
        transitions=[
            {"source": "A", "event": "go", "guard": None, "target": "B"},
            {"source": "A", "event": "go", "guard": None, "target": "C"},
        ],
    )
    with pytest.raises(sm.StateMachineError):
        sm.fire(m, "A", "go")


def test_fire_guarded_ambiguous_when_both_true():
    """Guards pick one transition when only one is true, but ambiguity raises if both are true."""
    m = sm.build_machine(
        states={"A", "B", "C"}, initial="A", final_states={"B", "C"},
        transitions=[
            {"source": "A", "event": "e", "guard": "g1", "target": "B"},
            {"source": "A", "event": "e", "guard": "g2", "target": "C"},
        ],
    )
    assert sm.fire(m, "A", "e", {"g1": True, "g2": False}) == "B"
    with pytest.raises(sm.StateMachineError):
        sm.fire(m, "A", "e", {"g1": True, "g2": True})


# ---- is_final ----

def test_is_final():
    """Only the declared final state reports as final."""
    m = toy_machine()
    assert sm.is_final(m, "C") is True
    assert sm.is_final(m, "A") is False


# ---- run ----

def test_run_happy_path():
    """run() returns every visited state, starting with the initial one."""
    m = toy_machine()
    visited = sm.run(m, "A", [("go", {}), ("finish", {})])
    assert visited == ["A", "B", "C"]


def test_run_raises_on_bad_event():
    """run() propagates the error when an event has no valid transition."""
    m = toy_machine()
    with pytest.raises(sm.StateMachineError):
        sm.run(m, "A", [("finish", {})])


# ---- reachable_states ----

def test_reachable_states_toy():
    """Every state of the toy machine can be reached from A."""
    m = toy_machine()
    assert sm.reachable_states(m) == {"A", "B", "C"}


def test_reachable_states_finds_unreachable():
    """A state with no incoming path is excluded from the reachable set."""
    m = sm.build_machine(
        states={"A", "B", "Orphan"}, initial="A", final_states={"B"},
        transitions=[{"source": "A", "event": "go", "guard": None, "target": "B"}],
    )
    assert sm.reachable_states(m) == {"A", "B"}


# ---- the canonical Booking machine ----

def test_booking_machine_states_and_initial():
    """The Booking machine has the expected states, initial state and final states."""
    m = sm.booking_machine()
    assert m["states"] == {
        "Requested", "Confirmed", "Waitlisted", "CheckedIn", "Completed", "Cancelled", "NoShow",
    }
    assert m["initial"] == "Requested"
    assert m["final_states"] == {"Completed", "Cancelled", "NoShow"}


def test_booking_machine_confirmed_path():
    """Happy path: request, confirm a seat, check in, class ends, Completed."""
    m = sm.booking_machine()
    visited = sm.run(m, "Requested", [
        ("capacityChecked", {"seats_available": True}),
        ("checkIn", {"on_class_day_before_end": True}),
        ("classEnds", {}),
    ])
    assert visited == ["Requested", "Confirmed", "CheckedIn", "Completed"]


def test_booking_machine_waitlist_path():
    """Waitlist path: full class, wait, a spot opens, then the member cancels."""
    m = sm.booking_machine()
    visited = sm.run(m, "Requested", [
        ("capacityChecked", {"class_full": True}),
        ("spotOpened", {"next_in_line": True}),
        ("memberCancels", {"before_class_start": True}),
    ])
    assert visited == ["Requested", "Waitlisted", "Confirmed", "Cancelled"]


def test_booking_machine_noshow_path():
    """A confirmed member who never checks in becomes a NoShow when class ends."""
    m = sm.booking_machine()
    visited = sm.run(m, "Requested", [
        ("capacityChecked", {"seats_available": True}),
        ("classEnds", {"never_checked_in": True}),
    ])
    assert visited == ["Requested", "Confirmed", "NoShow"]


def test_booking_machine_rejects_overlapping_capacity_guards():
    """If both capacity guards were true at once the machine must refuse (ambiguous)."""
    m = sm.booking_machine()
    with pytest.raises(sm.StateMachineError):
        sm.fire(m, "Requested", "capacityChecked", {"seats_available": True, "class_full": True})


def test_booking_machine_all_states_reachable():
    """No Booking state is orphaned: all seven can be reached from Requested."""
    m = sm.booking_machine()
    assert sm.reachable_states(m) == m["states"]
