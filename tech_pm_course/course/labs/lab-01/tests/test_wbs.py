"""Autograder for Lab 01. Do not edit."""
import importlib.util
import os

import pytest

# Find the student's file and the reference solution, and load whichever applies (GRADE_SOLUTION=1 forces the solution).
_HERE = os.path.dirname(__file__)
_STARTER = os.path.join(_HERE, "..", "starter", "wbs.py")
_SOLUTION = os.path.join(_HERE, "..", "solution", "wbs.py")
_PATH = _SOLUTION if os.environ.get("GRADE_SOLUTION") == "1" else (
    _STARTER if os.path.exists(_STARTER) else _SOLUTION
)
# Import the chosen file by path under a private name.
_spec = importlib.util.spec_from_file_location("wbs_under_test", _PATH)
wbs = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(wbs)


def valid_wbs():
    """A small valid work breakdown structure (a tree of tasks with effort estimates), used by most tests below."""
    # root has effort 0 (roll-up); leaves carry effort; one parent (1.2) states
    # its own effort and it matches the roll-up of its children.
    return [
        {"id": "1", "parent": None, "name": "Program", "effort": 0},
        {"id": "1.1", "parent": "1", "name": "PM", "effort": 20},
        {"id": "1.2", "parent": "1", "name": "POS System", "effort": 50},
        {"id": "1.2.1", "parent": "1.2", "name": "Config", "effort": 30},
        {"id": "1.2.2", "parent": "1.2", "name": "Payment", "effort": 20},
        {"id": "1.3", "parent": "1", "name": "E-Commerce", "effort": 40},
    ]


# ---- build_index ----

def test_build_index_children_and_sort():
    """Children lists are built and sorted correctly."""
    idx = wbs.build_index(valid_wbs())
    assert idx["1"]["children"] == ["1.1", "1.2", "1.3"]
    assert idx["1.2"]["children"] == ["1.2.1", "1.2.2"]
    assert idx["1.2.1"]["children"] == []


def test_duplicate_id_raises():
    """Two nodes with the same id raise WBSError."""
    nodes = valid_wbs() + [{"id": "1.1", "parent": "1", "name": "dup", "effort": 1}]
    with pytest.raises(wbs.WBSError):
        wbs.build_index(nodes)


def test_unknown_parent_raises():
    """A parent id that does not exist raises WBSError."""
    nodes = valid_wbs() + [{"id": "1.9", "parent": "1.8", "name": "orphan", "effort": 5}]
    with pytest.raises(wbs.WBSError):
        wbs.build_index(nodes)


def test_no_root_raises():
    """A structure with no root (every node has a parent, forming a loop) raises WBSError."""
    nodes = [
        {"id": "a", "parent": "b", "name": "", "effort": 1},
        {"id": "b", "parent": "a", "name": "", "effort": 1},
    ]
    with pytest.raises(wbs.WBSError):
        wbs.build_index(nodes)


def test_multiple_roots_raise():
    """Two nodes without a parent (two roots) raise WBSError."""
    nodes = valid_wbs() + [{"id": "2", "parent": None, "name": "second root", "effort": 0}]
    with pytest.raises(wbs.WBSError):
        wbs.build_index(nodes)


# ---- structure helpers ----

def test_leaf_ids():
    """leaf_ids lists the tasks with no children, in natural order."""
    idx = wbs.build_index(valid_wbs())
    assert wbs.leaf_ids(idx) == ["1.1", "1.2.1", "1.2.2", "1.3"]


def test_rollup_effort():
    """A parent's roll-up effort is the sum of the efforts of the leaves under it."""
    idx = wbs.build_index(valid_wbs())
    assert wbs.rollup_effort(idx, "1.2") == 50
    assert wbs.rollup_effort(idx, "1") == 20 + 30 + 20 + 40  # 110


def test_max_depth():
    """The deepest level of the sample tree is 3."""
    idx = wbs.build_index(valid_wbs())
    assert wbs.max_depth(idx) == 3


def test_metrics():
    """wbs_metrics reports the node count, leaf count, deepest level and total effort."""
    idx = wbs.build_index(valid_wbs())
    m = wbs.wbs_metrics(idx)
    assert m["node_count"] == 6
    assert m["leaf_count"] == 4
    assert m["max_depth"] == 3
    assert m["total_effort"] == 110


# ---- 100% rule ----

def test_hundred_percent_ok_when_parent_matches_rollup():
    """No violation is reported when a parent's stated effort equals its children's total."""
    assert wbs.hundred_percent_violations(wbs.build_index(valid_wbs())) == []


def test_hundred_percent_flags_mismatch():
    """A stated effort that disagrees with the roll-up is flagged, with the stated and rolled-up numbers."""
    nodes = valid_wbs()
    for n in nodes:
        if n["id"] == "1.2":
            n["effort"] = 999  # stated no longer equals 30 + 20
    idx = wbs.build_index(nodes)
    viols = wbs.hundred_percent_violations(idx)
    assert len(viols) == 1
    assert viols[0]["id"] == "1.2"
    assert viols[0]["stated"] == 999
    assert viols[0]["rollup"] == 50


# ---- dictionary skeleton ----

def test_dictionary_skeleton_one_row_per_leaf():
    """The data dictionary starter has one row per leaf with the expected columns and empty owner."""
    rows = wbs.dictionary_skeleton(wbs.build_index(valid_wbs()))
    assert [r["id"] for r in rows] == ["1.1", "1.2.1", "1.2.2", "1.3"]
    assert set(rows[0]) == {
        "id", "name", "effort", "owner", "deliverables",
        "acceptance_criteria", "predecessors",
    }
    assert rows[0]["owner"] == ""


# ---- validate orchestrator ----

def test_validate_ok():
    """A valid WBS gives ok=True, no violations and its metrics."""
    report = wbs.validate(valid_wbs())
    assert report["ok"] is True
    assert report["hundred_percent_violations"] == []
    assert report["metrics"]["total_effort"] == 110


def test_validate_structural_error_is_soft():
    """validate never raises: a structural problem comes back as ok=False with an error message and no metrics."""
    report = wbs.validate([{"id": "x", "parent": "y", "name": "", "effort": 1}])
    assert report["ok"] is False
    assert report["errors"]
    assert report["metrics"] is None
