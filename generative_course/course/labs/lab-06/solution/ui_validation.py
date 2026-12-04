"""Lab 06 — UI Wireframe & Form Validator (reference solution).

This is the instructor's finished version of ../starter/ui_validation.py. It does two
jobs for the gym's web forms: it validates the values a user typed into a form and
returns friendly error messages, and it checks that a wireframe screen design
covers every state it should (for example default, success and full waitlist).
"""
from __future__ import annotations
import re
from datetime import date

# Email pattern: something, one "@", something, a dot, something, with no spaces or extra
# "@" signs anywhere. It is a simple sanity check, not a full email standard.
_EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
# Phone pattern: 7 to 20 characters drawn only from digits, "+", "-", parentheses and spaces.
_PHONE_RE = re.compile(r"^[0-9+\-() ]{7,20}$")


def _is_empty(value) -> bool:
    """Return True for None or a string that is blank once whitespace is removed."""
    return value is None or (isinstance(value, str) and value.strip() == "")


def validate_field(value, rule: dict, today: date = None) -> list:
    # Read the rule; `required` defaults to False when the rule omits it.
    """Check one value against one rule and return a list of error messages.

    An empty list means the value is valid. A required field that is blank stops with
    one error. Otherwise the check depends on the rule type: email, date_not_past,
    enum or phone. `today` can be passed in so tests do not depend on the real date.
    """
    required = rule.get("required", False)
    field_type = rule.get("type")

    # A required blank field gets one message and we stop (no second, confusing error).
    if required and _is_empty(value):
        return ["This field is required."]

    if field_type == "email":
        # A blank or badly formed email gets the same helpful example message.
        if _is_empty(value) or not _EMAIL_RE.match(value):
            return ["Enter a valid email address (e.g., name@example.com)."]
        return []

    if field_type == "date_not_past":
        if _is_empty(value):
            return ["Enter a date in YYYY-MM-DD format."]
        try:
            # Parse a "YYYY-MM-DD" string; a bad format (or a non-string) raises, handled below.
            parsed = date.fromisoformat(value)
        except (ValueError, TypeError):
            return ["Enter a date in YYYY-MM-DD format."]
        # Use the injected date if given, so tests are repeatable; otherwise the real current date.
        ref = today if today is not None else date.today()
        # Today itself is allowed; only earlier dates are "in the past".
        if parsed < ref:
            return ["Date can't be in the past."]
        return []

    if field_type == "enum":
        choices = rule.get("choices", [])
        if value not in choices:
            return [f"Select one of: {', '.join(choices)}."]
        return []

    if field_type == "phone":
        # An optional phone number may be left blank: skip the format check.
        if not required and _is_empty(value):
            return []
        if _is_empty(value) or not _PHONE_RE.match(value):
            return ["Enter a valid phone number, or leave this blank."]
        return []

    return []


def validate_form(values: dict, rules: dict, today: date = None) -> dict:
    """Validate every field named in `rules` and return {field: [errors]}.

    Fields with no errors are left out, so an empty dict means the whole form is valid.
    """
    errors = {}
    for field, rule in rules.items():
        # Missing keys come back as None, which the required check then treats as blank.
        field_errors = validate_field(values.get(field), rule, today)
        if field_errors:
            errors[field] = field_errors
    return errors


def is_valid_form(values: dict, rules: dict, today: date = None) -> bool:
    """Return True when the form has no errors at all."""
    return validate_form(values, rules, today) == {}


def missing_states(screen: dict, required_states: set) -> list:
    # The states the wireframe actually shows.
    """Return the sorted screen states that are required but not drawn in the wireframe."""
    present = set(screen.get("states", []))
    return sorted(set(required_states) - present)


def validate_screen(screen: dict, required_states: set) -> dict:
    """Report whether a wireframe screen covers all required states.

    Returns {"ok": bool, "missing_states": [...]}.
    """
    missing = missing_states(screen, required_states)
    return {"ok": len(missing) == 0, "missing_states": missing}


def is_actionable_message(message: str) -> bool:
    """Return True if an error message tells the user something useful.

    It must be more than two words and not just a bare "invalid" or "error".
    """
    stripped = (message or "").strip()
    if not stripped:
        return False
    # Bare one-word messages do not tell the user how to fix the problem.
    if stripped.lower() in {"invalid", "error", "invalid input"}:
        return False
    # "Bad." has one word and is too vague; require at least three words.
    return len(stripped.split()) > 2


def check_error_messages_actionable(error_messages: dict) -> list:
    """Given {field: message}, return the sorted names of fields with unhelpful messages."""
    return sorted(
        field for field, message in error_messages.items()
        if not is_actionable_message(message)
    )
