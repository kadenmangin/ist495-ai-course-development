"""Autograder for Lab 01. Do not edit.

Imports the student's module from ../starter (or the reference solution when
GRADE_SOLUTION=1 is set) and checks each function against a small gym-booking
use-case model. Run with pytest.
"""
import importlib.util
import os

import pytest

# Find the starter/solution files relative to this test file.
_HERE = os.path.dirname(__file__)
_STARTER = os.path.join(_HERE, "..", "starter", "usecase_model.py")
_SOLUTION = os.path.join(_HERE, "..", "solution", "usecase_model.py")
# Choose the file to grade: the solution if GRADE_SOLUTION=1, otherwise the student
# starter (falling back to the solution when no starter exists).
_PATH = _SOLUTION if os.environ.get("GRADE_SOLUTION") == "1" else (
    _STARTER if os.path.exists(_STARTER) else _SOLUTION
)
# Load that file as a module by path, since it is not on the import path.
_spec = importlib.util.spec_from_file_location("usecase_model_under_test", _PATH)
ucm = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(ucm)


def valid_model():
    """Return a fresh sample model (a gym booking system) that is structurally valid.

    It deliberately contains two orphan use cases. Each call builds a new dict so
    tests can modify it freely without affecting each other.
    """
    return {
        "actors": ["Member", "Instructor"],
        "use_cases": [
            "Book a Class", "Join Waitlist", "Verify Active Membership",
            "Cancel a Booking", "Schedule PT Session",
        ],
        "associations": [
            {"actor": "Member", "use_case": "Book a Class"},
            {"actor": "Member", "use_case": "Cancel a Booking"},
            {"actor": "Instructor", "use_case": "Schedule PT Session"},
        ],
        "relationships": [
            {"type": "include", "source": "Book a Class", "target": "Verify Active Membership"},
            {"type": "extend", "source": "Join Waitlist", "target": "Book a Class"},
            {"type": "generalization", "source": "Schedule PT Session", "target": "Book a Class"},
        ],
    }


# The tests below are grouped by the function they exercise.
# ---- build_index ----

def test_build_index_basic_sets():
    """A valid model builds an index whose actor and use-case sets hold the expected names."""
    idx = ucm.build_index(valid_model())
    assert idx["actors"] == {"Member", "Instructor"}
    assert "Join Waitlist" in idx["use_cases"]


def test_duplicate_actor_raises():
    """Listing the same actor twice is a structural error."""
    model = valid_model()
    # Introduce a duplicate on purpose.
    model["actors"].append("Member")
    with pytest.raises(ucm.UseCaseError):
        ucm.build_index(model)


def test_duplicate_use_case_raises():
    """Listing the same use case twice is a structural error."""
    model = valid_model()
    model["use_cases"].append("Book a Class")
    with pytest.raises(ucm.UseCaseError):
        ucm.build_index(model)


def test_name_as_both_actor_and_use_case_raises():
    """One name may not be used for both an actor and a use case."""
    model = valid_model()
    # Reuse an existing actor name as a use-case name.
    model["use_cases"].append("Member")
    with pytest.raises(ucm.UseCaseError):
        ucm.build_index(model)


def test_association_unknown_actor_raises():
    """An association naming an actor that was never declared is rejected."""
    model = valid_model()
    model["associations"].append({"actor": "Ghost", "use_case": "Book a Class"})
    with pytest.raises(ucm.UseCaseError):
        ucm.build_index(model)


def test_association_unknown_use_case_raises():
    """An association naming an undeclared use case is rejected."""
    model = valid_model()
    model["associations"].append({"actor": "Member", "use_case": "Nonexistent"})
    with pytest.raises(ucm.UseCaseError):
        ucm.build_index(model)


def test_relationship_unknown_type_raises():
    """Only include, extend and generalization are valid relationship types."""
    model = valid_model()
    model["relationships"].append(
        {"type": "association", "source": "Book a Class", "target": "Join Waitlist"}
    )
    with pytest.raises(ucm.UseCaseError):
        ucm.build_index(model)


def test_relationship_unknown_use_case_raises():
    """A relationship pointing at an undeclared use case is rejected."""
    model = valid_model()
    model["relationships"].append(
        {"type": "include", "source": "Book a Class", "target": "Nonexistent"}
    )
    with pytest.raises(ucm.UseCaseError):
        ucm.build_index(model)


def test_self_relationship_raises():
    """A use case may not have a relationship to itself."""
    model = valid_model()
    model["relationships"].append(
        {"type": "include", "source": "Book a Class", "target": "Book a Class"}
    )
    with pytest.raises(ucm.UseCaseError):
        ucm.build_index(model)


# ---- reporting helpers ----

def test_relationship_type_counts():
    """Counts per type match the sample model (one of each)."""
    idx = ucm.build_index(valid_model())
    counts = ucm.relationship_type_counts(idx)
    assert counts == {"include": 1, "extend": 1, "generalization": 1}


def test_actor_use_case_matrix():
    """Each actor maps to its sorted list of associated use cases."""
    idx = ucm.build_index(valid_model())
    matrix = ucm.actor_use_case_matrix(idx)
    assert matrix["Member"] == ["Book a Class", "Cancel a Booking"]
    assert matrix["Instructor"] == ["Schedule PT Session"]


def test_orphan_use_cases():
    """The two use cases with no actor association are reported, sorted by name."""
    idx = ucm.build_index(valid_model())
    orphans = ucm.orphan_use_cases(idx)
    assert orphans == ["Join Waitlist", "Verify Active Membership"]


# ---- cycle detection ----

def test_no_cycle_in_valid_model():
    """The sample relationships form no loop, so cycle detection returns False."""
    idx = ucm.build_index(valid_model())
    assert ucm.has_relationship_cycle(idx) is False


def test_cycle_detected():
    """Adding a relationship back to the start creates a loop that must be detected."""
    model = valid_model()
    model["relationships"].append(
        {"type": "include", "source": "Verify Active Membership", "target": "Book a Class"}
    )
    idx = ucm.build_index(model)
    assert ucm.has_relationship_cycle(idx) is True


# ---- validate orchestrator ----

def test_validate_ok_model():
    """A structurally valid model with orphans is reported as not ok, listing the orphans."""
    report = ucm.validate(valid_model())
    assert report["ok"] is False  # orphans exist in the fixture above
    assert report["orphan_use_cases"] == ["Join Waitlist", "Verify Active Membership"]


def test_validate_fully_clean_model():
    """Linking the orphans to an actor makes the model fully clean (ok True, no cycle)."""
    model = valid_model()
    # Give each orphan an actor so no orphans remain.
    model["associations"].append({"actor": "Member", "use_case": "Join Waitlist"})
    model["associations"].append({"actor": "Member", "use_case": "Verify Active Membership"})
    report = ucm.validate(model)
    assert report["ok"] is True
    assert report["has_cycle"] is False


def test_validate_structural_error_is_soft():
    # Relationship refers to use cases that do not exist, so the model cannot be built.
    """validate() must report a structural error in its result instead of raising."""
    report = ucm.validate({"actors": [], "use_cases": [], "associations": [],
                            "relationships": [{"type": "include", "source": "x", "target": "y"}]})
    assert report["ok"] is False
    assert report["errors"]
    assert report["relationship_type_counts"] is None
