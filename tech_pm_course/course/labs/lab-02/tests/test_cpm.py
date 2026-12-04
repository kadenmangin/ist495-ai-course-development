"""Autograder for Lab 02. Do not edit.

The two fixture networks are the ones used in the Week 5 quiz and Assignment 3,
so passing these also confirms your hand calculations from those.
"""
import importlib.util
import os

import pytest

# Find the student's file and the reference solution, and load whichever applies (GRADE_SOLUTION=1 forces the solution).
_HERE = os.path.dirname(__file__)
_STARTER = os.path.join(_HERE, "..", "starter", "cpm.py")
_SOLUTION = os.path.join(_HERE, "..", "solution", "cpm.py")
_PATH = _SOLUTION if os.environ.get("GRADE_SOLUTION") == "1" else (
    _STARTER if os.path.exists(_STARTER) else _SOLUTION
)
# Import the chosen file by path under a private name.
_spec = importlib.util.spec_from_file_location("cpm_under_test", _PATH)
cpm = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(cpm)


# Week 5 quiz network: duration 18, critical path A-B-D-E, C has float 2.
NET_SMALL = [
    {"id": "A", "duration": 4, "predecessors": []},
    {"id": "B", "duration": 6, "predecessors": ["A"]},
    {"id": "C", "duration": 9, "predecessors": ["A"]},
    {"id": "D", "duration": 5, "predecessors": ["B"]},
    {"id": "E", "duration": 3, "predecessors": ["C", "D"]},
]

# Assignment 3 network: duration 80, critical path A-C-F-H-I-J.
NET_A3 = [
    {"id": "A", "duration": 15, "predecessors": []},
    {"id": "B", "duration": 25, "predecessors": ["A"]},
    {"id": "C", "duration": 20, "predecessors": ["A"]},
    {"id": "D", "duration": 18, "predecessors": ["A"]},
    {"id": "E", "duration": 22, "predecessors": ["A"]},
    {"id": "F", "duration": 10, "predecessors": ["C"]},
    {"id": "G", "duration": 30, "predecessors": ["A"]},
    {"id": "H", "duration": 15, "predecessors": ["B", "D", "F"]},
    {"id": "I", "duration": 12, "predecessors": ["E", "H"]},
    {"id": "J", "duration": 8, "predecessors": ["G", "I"]},
]


def test_forward_pass_small():
    """Forward pass on the small network gives the expected earliest start and finish days."""
    fwd = cpm.forward_pass(NET_SMALL)
    assert (fwd["A"]["es"], fwd["A"]["ef"]) == (1, 4)
    assert (fwd["B"]["es"], fwd["B"]["ef"]) == (5, 10)
    assert (fwd["C"]["es"], fwd["C"]["ef"]) == (5, 13)
    assert (fwd["D"]["es"], fwd["D"]["ef"]) == (11, 15)
    assert (fwd["E"]["es"], fwd["E"]["ef"]) == (16, 18)


def test_project_duration_small():
    """The small network takes 18 days."""
    assert cpm.project_duration(NET_SMALL) == 18


def test_backward_pass_small():
    """Backward pass on the small network gives the expected latest start and finish days."""
    bwd = cpm.backward_pass(NET_SMALL)
    assert (bwd["E"]["ls"], bwd["E"]["lf"]) == (16, 18)
    assert (bwd["C"]["ls"], bwd["C"]["lf"]) == (7, 15)
    assert (bwd["A"]["ls"], bwd["A"]["lf"]) == (1, 4)


def test_total_float_small():
    """Total float: C can slip 2 days, every other activity has none."""
    s = cpm.schedule(NET_SMALL)
    assert s["A"]["total_float"] == 0
    assert s["B"]["total_float"] == 0
    assert s["C"]["total_float"] == 2
    assert s["D"]["total_float"] == 0
    assert s["E"]["total_float"] == 0


def test_free_float_small():
    """Free float: C has 2 spare days before its successor, B has none."""
    s = cpm.schedule(NET_SMALL)
    # C finishes day 13; its successor E starts day 16 -> free float 16-13-1 = 2
    assert s["C"]["free_float"] == 2
    assert s["B"]["free_float"] == 0


def test_critical_path_small():
    """The project duration and the single critical path are A, B, D, E."""
    s = cpm.schedule(NET_SMALL)
    assert s["_meta"]["project_duration"] == 18
    assert s["_meta"]["critical_path"] == ["A", "B", "D", "E"]
    assert s["_meta"]["critical_activities"] == ["A", "B", "D", "E"]


def test_assignment3_duration_and_path():
    """The Assignment 3 network takes 80 days along the path A, C, F, H, I, J."""
    s = cpm.schedule(NET_A3)
    assert s["_meta"]["project_duration"] == 80
    assert s["_meta"]["critical_path"] == ["A", "C", "F", "H", "I", "J"]


def test_assignment3_floats():
    """Total float values for the Assignment 3 network match the hand calculation."""
    s = cpm.schedule(NET_A3)
    assert s["B"]["total_float"] == 5
    assert s["C"]["total_float"] == 0
    assert s["D"]["total_float"] == 12
    assert s["E"]["total_float"] == 23
    assert s["F"]["total_float"] == 0
    assert s["G"]["total_float"] == 27


def test_unknown_predecessor_raises():
    """A predecessor that does not exist is rejected with CPMError."""
    with pytest.raises(cpm.CPMError):
        cpm.forward_pass([{"id": "A", "duration": 3, "predecessors": ["Z"]}])


def test_cycle_raises():
    """A dependency loop (A needs B, B needs A) is rejected with CPMError."""
    net = [
        {"id": "A", "duration": 3, "predecessors": ["B"]},
        {"id": "B", "duration": 3, "predecessors": ["A"]},
    ]
    with pytest.raises(cpm.CPMError):
        cpm.schedule(net)


def test_parallel_paths_multiple_critical():
    """When two paths tie, every activity is critical but the reported path is a single chain."""
    # Two equal-length paths A->B->D and A->C->D  (both length 1+4+1 = 6)
    net = [
        {"id": "A", "duration": 1, "predecessors": []},
        {"id": "B", "duration": 4, "predecessors": ["A"]},
        {"id": "C", "duration": 4, "predecessors": ["A"]},
        {"id": "D", "duration": 1, "predecessors": ["B", "C"]},
    ]
    s = cpm.schedule(net)
    assert s["_meta"]["project_duration"] == 6
    # every activity is critical here...
    assert set(s["_meta"]["critical_activities"]) == {"A", "B", "C", "D"}
    # ...but a single critical *path* is one chain of 3: A -> (B or C) -> D
    assert s["_meta"]["critical_path"] in (["A", "B", "D"], ["A", "C", "D"])
