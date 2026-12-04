"""Lab 06 — UI Wireframe & Form Validator.

Field rule shape:
    {"required": bool, "type": "email"|"date_not_past"|"enum"|"phone", "choices": [...] (enum only)}

Screen shape (for wireframe-coverage checking):
    {"name": str, "states": [str, ...]}

Implement every function below. Run:  pytest labs/lab-06/tests -v

This is the student starter file. Every function body is a placeholder that raises
NotImplementedError, and its docstring lists the exact rules to apply. The two
regular expressions below are provided for you. The autograder is
../tests/test_ui_validation.py.
"""
from __future__ import annotations
import re
from datetime import date

# Provided for you. Simple email pattern: something, one "@", something, a dot,
# something, with no spaces or extra "@" signs.
_EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
# Provided for you. Phone pattern: 7 to 20 characters from digits, "+", "-",
# parentheses and spaces.
_PHONE_RE = re.compile(r"^[0-9+\-() ]{7,20}$")


def validate_field(value, rule: dict, today: date = None) -> list:
    """Return a list of error-message strings for value against rule.
    Empty list means the value is valid.

    - required and value is None/""/whitespace-only -> one error, and STOP
      (don't run the type-specific check too).
    - type "email" -> must match local@domain.tld (use _EMAIL_RE).
    - type "date_not_past" -> value is an ISO "YYYY-MM-DD" string; must be
      >= today (today defaults to date.today() if None).
    - type "enum" -> value must be in rule["choices"].
    - type "phone" -> if not required and value is empty, no error (skip the
      format check entirely). Otherwise must match _PHONE_RE.

    Each error message must be specific and actionable (not just "Invalid").
    """
    raise NotImplementedError


def validate_form(values: dict, rules: dict, today: date = None) -> dict:
    """Return {field: [errors]} for every field in rules whose validate_field
    result is non-empty. Fields with no errors are omitted entirely.
    """
    raise NotImplementedError


def is_valid_form(values: dict, rules: dict, today: date = None) -> bool:
    """True iff validate_form(values, rules, today) == {}."""
    raise NotImplementedError


def missing_states(screen: dict, required_states: set) -> list:
    """Sorted list of states in required_states not present in screen["states"]."""
    raise NotImplementedError


def validate_screen(screen: dict, required_states: set) -> dict:
    """Return {"ok": bool, "missing_states": [...]}. ok is True iff
    missing_states(screen, required_states) is empty.
    """
    raise NotImplementedError


def is_actionable_message(message: str) -> bool:
    """True if message, stripped, is non-empty, has MORE than 2 words, and is
    not (case-insensitively) exactly "invalid", "error", or "invalid input".
    """
    raise NotImplementedError


def check_error_messages_actionable(error_messages: dict) -> list:
    """Given {field: message}, return the sorted list of field names whose
    message is NOT actionable (per is_actionable_message).
    """
    raise NotImplementedError
