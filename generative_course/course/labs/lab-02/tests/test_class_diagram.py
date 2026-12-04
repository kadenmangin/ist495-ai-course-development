"""Autograder for Lab 02. Do not edit.

Imports the student's module from ../starter (or the reference solution when
GRADE_SOLUTION=1 is set) and checks each function against a small gym class
diagram. Run with pytest.
"""
import importlib.util
import os

import pytest

# Find the starter/solution files relative to this test file.
_HERE = os.path.dirname(__file__)
_STARTER = os.path.join(_HERE, "..", "starter", "class_diagram.py")
_SOLUTION = os.path.join(_HERE, "..", "solution", "class_diagram.py")
# Choose the file to grade: the solution if GRADE_SOLUTION=1, otherwise the student
# starter (falling back to the solution when no starter exists).
_PATH = _SOLUTION if os.environ.get("GRADE_SOLUTION") == "1" else (
    _STARTER if os.path.exists(_STARTER) else _SOLUTION
)
# Load that file as a module by path, since it is not on the import path.
_spec = importlib.util.spec_from_file_location("class_diagram_under_test", _PATH)
cd = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(cd)


def valid_model():
    """Return a fresh, fully valid sample class diagram (members, bookings, studios, staff).

    Every call builds a new dict so each test can break one thing without side effects.
    """
    return {
        "classes": [
            {"name": "Member", "attributes": ["memberId"], "operations": []},
            {"name": "Booking", "attributes": ["bookingId"], "operations": []},
            {"name": "Studio", "attributes": ["studioId"], "operations": []},
            {"name": "Equipment", "attributes": ["equipmentId"], "operations": []},
            {"name": "StaffMember", "attributes": ["staffId"], "operations": []},
            {"name": "Instructor", "attributes": [], "operations": []},
        ],
        "generalizations": [
            {"child": "Instructor", "parent": "StaffMember"},
        ],
        "associations": [
            {"kind": "association", "a": "Member", "a_mult": "1", "b": "Booking", "b_mult": "0..*"},
        ],
        "aggregations": [
            {"kind": "aggregation", "whole": "Studio", "whole_mult": "1",
             "part": "Equipment", "part_mult": "0..*"},
        ],
    }


# The tests below are grouped by the function they exercise.
# ---- build_index ----

def test_build_index_basic():
    """A valid model produces an index containing every declared class."""
    idx = cd.build_index(valid_model())
    assert set(idx["classes"]) == {
        "Member", "Booking", "Studio", "Equipment", "StaffMember", "Instructor",
    }


def test_duplicate_class_raises():
    """Declaring two classes with the same name is a structural error."""
    model = valid_model()
    # Add a second class named "Member" to force a duplicate.
    model["classes"].append({"name": "Member", "attributes": [], "operations": []})
    with pytest.raises(cd.ClassDiagramError):
        cd.build_index(model)


def test_generalization_unknown_class_raises():
    """Inheritance from or to an undeclared class is rejected."""
    model = valid_model()
    model["generalizations"].append({"child": "Ghost", "parent": "StaffMember"})
    with pytest.raises(cd.ClassDiagramError):
        cd.build_index(model)


def test_generalization_self_raises():
    """A class cannot inherit from itself."""
    model = valid_model()
    model["generalizations"].append({"child": "Member", "parent": "Member"})
    with pytest.raises(cd.ClassDiagramError):
        cd.build_index(model)


def test_association_unknown_class_raises():
    """An association end that names an undeclared class is rejected."""
    model = valid_model()
    model["associations"].append(
        {"kind": "association", "a": "Member", "a_mult": "1", "b": "Ghost", "b_mult": "1"}
    )
    with pytest.raises(cd.ClassDiagramError):
        cd.build_index(model)


def test_aggregation_unknown_class_raises():
    """An aggregation end that names an undeclared class is rejected."""
    model = valid_model()
    model["aggregations"].append(
        {"kind": "aggregation", "whole": "Ghost", "whole_mult": "1",
         "part": "Equipment", "part_mult": "0..*"}
    )
    with pytest.raises(cd.ClassDiagramError):
        cd.build_index(model)


# ---- generalization helpers ----

def test_direct_parent_and_ancestors():
    """direct_parent and ancestors follow the Instructor to StaffMember link, and return None or [] for a root class."""
    idx = cd.build_index(valid_model())
    assert cd.direct_parent(idx, "Instructor") == "StaffMember"
    assert cd.direct_parent(idx, "StaffMember") is None
    assert cd.ancestors(idx, "Instructor") == ["StaffMember"]
    assert cd.ancestors(idx, "Member") == []


def test_no_generalization_cycle_in_valid_model():
    """A normal inheritance tree has no cycle."""
    idx = cd.build_index(valid_model())
    assert cd.has_generalization_cycle(idx) is False


def test_generalization_cycle_detected():
    """Making two classes inherit from each other creates a loop that must be detected."""
    model = valid_model()
    model["generalizations"].append({"child": "StaffMember", "parent": "Instructor"})
    idx = cd.build_index(model)
    assert cd.has_generalization_cycle(idx) is True


# ---- multiplicity ----

# Run the next test once for each token in this list.
@pytest.mark.parametrize("token", ["0", "1", "0..1", "1..*", "0..*", "*", "2..4"])
def test_valid_multiplicity_tokens(token):
    """Each well-formed multiplicity token is accepted."""
    assert cd.is_valid_multiplicity(token) is True


# Run the next test once for each token in this list.
@pytest.mark.parametrize("token", ["", "many", "1..", "4..2", "-1", "0..1..2"])
def test_invalid_multiplicity_tokens(token):
    """Each malformed token (empty, words, missing upper bound, reversed range, negative, too many dots) is rejected."""
    assert cd.is_valid_multiplicity(token) is False


def test_multiplicity_violations_detects_bad_token():
    """A bad token on one association end yields exactly one violation naming that end."""
    model = valid_model()
    # Corrupt one end of the association with a non-numeric token.
    model["associations"][0]["b_mult"] = "many"
    idx = cd.build_index(model)
    violations = cd.multiplicity_violations(idx)
    assert len(violations) == 1
    assert violations[0]["end"] == "b"
    assert violations[0]["token"] == "many"


def test_multiplicity_violations_empty_for_valid_model():
    """A valid model reports no multiplicity violations."""
    idx = cd.build_index(valid_model())
    assert cd.multiplicity_violations(idx) == []


# ---- aggregation whole check ----

def test_aggregation_whole_violation_flagged():
    """A many-valued whole ("0..*") on an aggregation is reported."""
    model = valid_model()
    # Make the whole side many-valued, which is not allowed.
    model["aggregations"][0]["whole_mult"] = "0..*"
    idx = cd.build_index(model)
    violations = cd.aggregation_whole_violations(idx)
    assert violations == [{"whole": "Studio", "part": "Equipment", "whole_mult": "0..*"}]


def test_aggregation_whole_ok_for_valid_model():
    """A whole with multiplicity "1" is fine, so nothing is reported."""
    idx = cd.build_index(valid_model())
    assert cd.aggregation_whole_violations(idx) == []


# ---- validate orchestrator ----

def test_validate_ok_model():
    """The fully valid sample model is reported as ok with no cycle."""
    report = cd.validate(valid_model())
    assert report["ok"] is True
    assert report["has_generalization_cycle"] is False


def test_validate_structural_error_is_soft():
    """validate() reports a structural error in its result instead of raising."""
    report = cd.validate({"classes": [], "generalizations": [{"child": "x", "parent": "y"}],
                           "associations": [], "aggregations": []})
    assert report["ok"] is False
    assert report["errors"]
    assert report["has_generalization_cycle"] is None
