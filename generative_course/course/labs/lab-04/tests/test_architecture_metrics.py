"""Autograder for Lab 04. Do not edit.

Imports the student's module from ../starter (or the reference solution when
GRADE_SOLUTION=1 is set). Sample data models a small gym booking application.
Run with pytest.
"""
import importlib.util
import os

import pytest

# Find the starter/solution files relative to this test file.
_HERE = os.path.dirname(__file__)
_STARTER = os.path.join(_HERE, "..", "starter", "architecture_metrics.py")
_SOLUTION = os.path.join(_HERE, "..", "solution", "architecture_metrics.py")
# Choose the file to grade: the solution if GRADE_SOLUTION=1, otherwise the student
# starter (falling back to the solution when no starter exists).
_PATH = _SOLUTION if os.environ.get("GRADE_SOLUTION") == "1" else (
    _STARTER if os.path.exists(_STARTER) else _SOLUTION
)
# Load that file as a module by path, since it is not on the import path.
_spec = importlib.util.spec_from_file_location("architecture_metrics_under_test", _PATH)
am = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(am)


def sample_deps():
    """Return a sample module dependency graph (controller, services, repository)."""
    return {
        "BookingController": ["BookingService"],
        "BookingService": ["MemberRepository", "NotificationService"],
        "MemberRepository": [],
        "NotificationService": [],
        "ReportingService": ["MemberRepository"],
    }


# The tests below are grouped by the topic they exercise.
# ---- coupling ----

def test_efferent_coupling():
    """Ce counts outgoing dependencies: two for BookingService, none for the repository."""
    deps = sample_deps()
    assert am.efferent_coupling(deps, "BookingService") == 2
    assert am.efferent_coupling(deps, "MemberRepository") == 0


def test_afferent_coupling():
    """Ca counts incoming dependencies: two modules use MemberRepository, none use the controller."""
    deps = sample_deps()
    assert am.afferent_coupling(deps, "MemberRepository") == 2  # BookingService, ReportingService
    assert am.afferent_coupling(deps, "BookingController") == 0


def test_instability_matches_exam_values():
    """Instability matches hand-computed values (1.0 and 2/3) used in the course exam."""
    deps = sample_deps()
    assert am.instability(deps, "BookingController") == pytest.approx(1.0)
    # pytest.approx avoids floating-point rounding surprises when comparing floats.
    assert am.instability(deps, "ReportingService") == pytest.approx(1 / 1)
    assert am.instability(deps, "BookingService") == pytest.approx(2 / (2 + 1))


def test_instability_isolated_raises():
    """A module with no dependencies either way has undefined instability and must raise."""
    with pytest.raises(ValueError):
        am.instability({"Lonely": []}, "Lonely")


def test_instability_report_structure():
    """The report has one entry per module, in sorted order, with correct Ce and Ca."""
    deps = sample_deps()
    report = am.instability_report(deps)
    assert list(report.keys()) == sorted(deps.keys())
    assert report["MemberRepository"]["ce"] == 0
    assert report["MemberRepository"]["ca"] == 2


def test_instability_report_none_for_isolated():
    """The report shows None (not an error) for an isolated module."""
    deps = {"Lonely": []}
    report = am.instability_report(deps)
    assert report["Lonely"]["instability"] is None


# ---- dangling dependencies ----

def test_dangling_dependencies_none_in_clean_graph():
    """A graph whose dependencies are all defined has no dangling names."""
    assert am.dangling_dependencies(sample_deps()) == []


def test_dangling_dependencies_detected():
    """A dependency on an undefined module ("Ghost") is reported."""
    deps = {"A": ["B", "Ghost"], "B": []}
    assert am.dangling_dependencies(deps) == ["Ghost"]


# ---- cohesion ----

def mixed_class():
    """Return a low-cohesion class: two email methods plus an unrelated invoice method."""
    return {
        "methods": {
            "sendBookingConfirmation": ["memberEmail", "bookingId"],
            "sendWaitlistPromotion": ["memberEmail", "bookingId"],
            "generateMonthlyInvoicePDF": ["memberBillingAddress", "invoiceTotal"],
        }
    }


def cohesive_class():
    """Return a high-cohesion class: every method touches memberEmail."""
    return {
        "methods": {
            "sendBookingConfirmation": ["memberEmail", "bookingId"],
            "sendWaitlistPromotion": ["memberEmail", "bookingId"],
            "resendConfirmation": ["memberEmail"],
        }
    }


def test_shared_attribute_pairs():
    """Shared-pair counts: one for the mixed class and all three for the cohesive class."""
    assert am.shared_attribute_pairs(mixed_class()) == 1
    assert am.shared_attribute_pairs(cohesive_class()) == 3


def test_disjoint_attribute_pairs():
    """Disjoint-pair counts: two for the mixed class and none for the cohesive class."""
    assert am.disjoint_attribute_pairs(mixed_class()) == 2
    assert am.disjoint_attribute_pairs(cohesive_class()) == 0


def test_lcom_matches_exam_reasoning():
    """LCOM is disjoint minus shared pairs (2 - 1 = 1) for the mixed class, 0 for the cohesive one."""
    assert am.lcom(mixed_class()) == 1  # disjoint(2) - shared(1) = 1, matching the final exam's model answer
    assert am.lcom(cohesive_class()) == 0


def test_lcom_zero_methods_or_one():
    """A class with zero or one method has no pairs, so LCOM is 0."""
    assert am.lcom({"methods": {}}) == 0
    assert am.lcom({"methods": {"onlyOne": ["x"]}}) == 0


def test_is_cohesive():
    """The mixed class is not cohesive at the default threshold; the cohesive class is."""
    assert am.is_cohesive(mixed_class()) is False
    assert am.is_cohesive(cohesive_class()) is True
