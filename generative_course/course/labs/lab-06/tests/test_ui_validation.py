"""Autograder for Lab 06. Do not edit.

Imports the student's module from ../starter (or the reference solution when
GRADE_SOLUTION=1 is set). A fixed "today" date is passed to every date check so the
results never depend on when the tests run. Run with pytest.
"""
import importlib.util
import os
from datetime import date

import pytest

# Find the starter/solution files relative to this test file.
_HERE = os.path.dirname(__file__)
_STARTER = os.path.join(_HERE, "..", "starter", "ui_validation.py")
_SOLUTION = os.path.join(_HERE, "..", "solution", "ui_validation.py")
# Choose the file to grade: the solution if GRADE_SOLUTION=1, otherwise the student
# starter (falling back to the solution when no starter exists).
_PATH = _SOLUTION if os.environ.get("GRADE_SOLUTION") == "1" else (
    _STARTER if os.path.exists(_STARTER) else _SOLUTION
)
# Load that file as a module by path, since it is not on the import path.
_spec = importlib.util.spec_from_file_location("ui_validation_under_test", _PATH)
uiv = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(uiv)

# A fixed reference date, so date checks give the same answer on any day.
TODAY = date(2026, 3, 1)

# Sample rules for a gym sign-up form: three required fields and one optional phone number.
FIELD_RULES = {
    "email": {"required": True, "type": "email"},
    "start_date": {"required": True, "type": "date_not_past"},
    "membership_tier": {"required": True, "type": "enum", "choices": ["Basic", "Premium", "Elite"]},
    "emergency_phone": {"required": False, "type": "phone"},
}


# The tests below are grouped by field type or function.
# ---- validate_field: required ----

def test_required_empty_raises_one_error():
    """A required field left as an empty string produces exactly one error."""
    errs = uiv.validate_field("", FIELD_RULES["email"], TODAY)
    assert len(errs) == 1


def test_required_none_raises_one_error():
    """A required field with no value (None) produces exactly one error."""
    errs = uiv.validate_field(None, FIELD_RULES["membership_tier"], TODAY)
    assert len(errs) == 1


# ---- email ----

def test_valid_email_passes():
    """A well-formed email gives no errors."""
    assert uiv.validate_field("alex@example.com", FIELD_RULES["email"], TODAY) == []


def test_invalid_email_fails():
    """A malformed email gives one error that mentions "email"."""
    errs = uiv.validate_field("not-an-email", FIELD_RULES["email"], TODAY)
    assert len(errs) == 1
    assert "email" in errs[0].lower()


# ---- date_not_past ----

def test_future_date_passes():
    """A date after the reference day is accepted."""
    assert uiv.validate_field("2026-04-01", FIELD_RULES["start_date"], TODAY) == []


def test_today_passes():
    """The reference day itself is accepted (only earlier dates are "past")."""
    assert uiv.validate_field("2026-03-01", FIELD_RULES["start_date"], TODAY) == []


def test_past_date_fails():
    """A date before the reference day is rejected."""
    errs = uiv.validate_field("2020-01-01", FIELD_RULES["start_date"], TODAY)
    assert len(errs) == 1


def test_malformed_date_fails():
    """Text that is not a YYYY-MM-DD date is rejected."""
    errs = uiv.validate_field("not-a-date", FIELD_RULES["start_date"], TODAY)
    assert len(errs) == 1


# ---- enum ----

def test_valid_enum_passes():
    """A value from the allowed list is accepted."""
    assert uiv.validate_field("Premium", FIELD_RULES["membership_tier"], TODAY) == []


def test_invalid_enum_fails():
    """A value outside the allowed list is rejected."""
    errs = uiv.validate_field("Platinum", FIELD_RULES["membership_tier"], TODAY)
    assert len(errs) == 1


# ---- optional phone ----

def test_optional_phone_empty_passes():
    """An optional phone field may be blank or None."""
    assert uiv.validate_field("", FIELD_RULES["emergency_phone"], TODAY) == []
    assert uiv.validate_field(None, FIELD_RULES["emergency_phone"], TODAY) == []


def test_optional_phone_valid_passes():
    """A properly formatted phone number is accepted."""
    assert uiv.validate_field("(814) 555-0192", FIELD_RULES["emergency_phone"], TODAY) == []


def test_optional_phone_invalid_fails():
    """Free text in the phone field is rejected."""
    errs = uiv.validate_field("call me maybe", FIELD_RULES["emergency_phone"], TODAY)
    assert len(errs) == 1


# ---- validate_form / is_valid_form ----

def test_validate_form_only_reports_bad_fields():
    """Only the field with a problem (the past start date) appears in the error dict."""
    values = {
        "email": "alex@example.com",
        "start_date": "2020-01-01",
        "membership_tier": "Premium",
        "emergency_phone": "",
    }
    errors = uiv.validate_form(values, FIELD_RULES, TODAY)
    assert set(errors.keys()) == {"start_date"}


def test_is_valid_form_true_when_clean():
    """A form with every field valid reports True."""
    values = {
        "email": "alex@example.com",
        "start_date": "2026-04-01",
        "membership_tier": "Basic",
        "emergency_phone": "",
    }
    assert uiv.is_valid_form(values, FIELD_RULES, TODAY) is True


def test_is_valid_form_false_when_dirty():
    """A form with a blank required field reports False."""
    values = {"email": "", "start_date": "2026-04-01", "membership_tier": "Basic"}
    assert uiv.is_valid_form(values, FIELD_RULES, TODAY) is False


# ---- wireframe state coverage ----

def test_missing_states_detects_gap():
    """A required state missing from the wireframe is reported."""
    screen = {"name": "Book a Class", "states": ["default", "success"]}
    assert uiv.missing_states(screen, {"default", "success", "full_waitlist"}) == ["full_waitlist"]


def test_missing_states_empty_when_covered():
    """When the wireframe shows every required state, nothing is reported."""
    screen = {"name": "Book a Class", "states": ["default", "success", "full_waitlist"]}
    assert uiv.missing_states(screen, {"default", "success", "full_waitlist"}) == []


def test_validate_screen_reports_ok_and_gaps():
    """validate_screen returns ok=False and the sorted list of missing states."""
    screen = {"name": "Book a Class", "states": ["default"]}
    report = uiv.validate_screen(screen, {"default", "success", "full_waitlist"})
    assert report["ok"] is False
    assert report["missing_states"] == ["full_waitlist", "success"]


# ---- actionable error messages ----

def test_actionable_message_accepted():
    """A specific, instructive message counts as actionable."""
    assert uiv.is_actionable_message("Enter a valid email address (e.g., name@example.com).") is True


# Run the next test once for each message in this list.
@pytest.mark.parametrize("message", ["Invalid", "Error", "invalid input", "", "   ", "Bad."])
def test_non_actionable_message_rejected(message):
    """Vague, blank or one-or-two-word messages are not actionable."""
    assert uiv.is_actionable_message(message) is False


def test_check_error_messages_actionable():
    """Only the fields with vague messages are returned, sorted by name."""
    messages = {
        "email": "Enter a valid email address (e.g., name@example.com).",
        "start_date": "Invalid",
        "membership_tier": "Error",
    }
    assert uiv.check_error_messages_actionable(messages) == ["membership_tier", "start_date"]
