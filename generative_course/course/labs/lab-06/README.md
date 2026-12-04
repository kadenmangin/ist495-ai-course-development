# Lab 06 — UI Wireframe & Form Validator

**Points:** 100 (autograder 70 · code quality 15 · write-up 15) · **Due:** Week 13 · **Tied to:** Week 12 Lectures A and B (Human-Computer Interaction Layer Design)

## Background

Week 12 Lecture A's rubric rule for a good error message is specific: it must say **what's wrong and how to fix it**, not just "Invalid." And a wireframe that only shows the happy path — no full-class state, no error state — isn't actually finished, a point Assignment 6's rubric grades directly. In this lab you build a small field-validation engine (the logic behind Assignment 6's signup form) and a checker that a wireframe's screen definition actually covers the states a design is supposed to show.

## Data model

**Field rules:**

```python
FIELD_RULES = {
    "email": {"required": True, "type": "email"},
    "start_date": {"required": True, "type": "date_not_past"},
    "membership_tier": {"required": True, "type": "enum", "choices": ["Basic", "Premium", "Elite"]},
    "emergency_phone": {"required": False, "type": "phone"},
}
```

**A screen definition** (for the wireframe-coverage check):

```python
{"name": "Book a Class", "states": ["default", "success", "full_waitlist"]}
```

## What to implement

Edit `starter/ui_validation.py`. Implement every function per its docstring:

| Function | Does |
|---|---|
| `validate_field(value, rule, today=None)` | List of error-message strings for one field/value pair against its rule (empty list = valid). |
| `validate_form(values, rules, today=None)` | `{field: [errors]}` — only fields that actually have errors. |
| `is_valid_form(values, rules, today=None)` | `True` iff `validate_form` returns `{}`. |
| `missing_states(screen, required_states)` | Sorted list of `required_states` not present in `screen["states"]`. |
| `validate_screen(screen, required_states)` | `{"ok": bool, "missing_states": [...]}`. |
| `is_actionable_message(message)` | `True` if an error message says more than just "invalid"/"error" — specifically: strips to non-empty, has more than 2 words, and is not (case-insensitively) exactly `"invalid"`, `"error"`, or `"invalid input"`. |
| `check_error_messages_actionable(error_messages)` | Given `{field: message}`, return the sorted list of field names whose message is **not** actionable. |

## Field-type rules to implement inside `validate_field`

- `required` and the value is empty/missing (`None`, `""`, or whitespace-only) → one error; **skip all other checks** for that field.
- `type: "email"` → must match a simple `local@domain.tld` shape.
- `type: "date_not_past"` → value is an ISO `YYYY-MM-DD` string; must be `>= today` (`today` defaults to `datetime.date.today()` if not passed, but **always pass an explicit `today` in tests** — never call the real clock from a test).
- `type: "enum"` → value must be in `rule["choices"]`.
- `type: "phone"` → if the field is optional and the value is empty, no error (already handled by the required check above only blocking required fields — an optional empty value should skip the phone-format check entirely); otherwise must match a simple digits/`+`/`-`/space/parens pattern of reasonable length.

Each violated rule appends one specific, actionable message (e.g., `"Enter a valid email address (e.g., name@example.com)."`) — not just `"Invalid"`.

## Run the tests

```bash
cd course && source .venv/bin/activate
pytest labs/lab-06/tests -v
```

## Submit

- `starter/ui_validation.py`
- `WRITEUP.md` (≈ ½ page): run `validate_screen` against your own Assignment 6 "Book a Class" wireframe description; report whether it actually covers all the required states, and if you had to add one, say which. AI-use note if applicable.

## Rubric

See `rubric.md`.
