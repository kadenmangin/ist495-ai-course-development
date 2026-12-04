# Lab 06 — Grading Rubric (100 points)

## Autograder — 70 points

Score = 70 × (tests passing / 27). The 27 collected tests (parametrized cases count individually), grouped:

| Group | Tests | Focus |
|---|---:|---|
| required-field check | 2 | empty string and `None` both raise exactly one error |
| email | 2 | valid passes; invalid fails with an email-mentioning message |
| date_not_past | 4 | future and today both pass; past date and malformed date both fail |
| enum | 2 | valid choice passes; invalid choice fails |
| optional phone | 3 | empty optional passes (both `""` and `None`); valid phone passes; invalid phone fails |
| `validate_form` / `is_valid_form` | 3 | only bad fields reported; clean form is valid; dirty form is invalid |
| wireframe state coverage | 3 | gap detected; no gap when covered; `validate_screen` reports both `ok` and the gap list |
| actionable messages | 8 | one accepted example; 6 parametrized non-actionable examples; one multi-field `check_error_messages_actionable` call |

Partial credit is automatic (per-test). `validate_field`'s required/email/enum branches alone unlock a large share of the points before `date_not_past`, phone, or the wireframe checker are attempted.

## Code quality — 15 points

| Criterion | Pts |
|---|---:|
| One empty-value helper reused everywhere a field is checked for "required and missing" (not repeated inline) | 5 |
| Readable names, short functions, docstrings kept or improved | 5 |
| Every error message names what's wrong and, where applicable, an example of a correct value — never a bare `"Invalid"` | 5 |

## Write-up — 15 points

| Criterion | Pts |
|---|---:|
| Runs `validate_screen` against their own Assignment 6 "Book a Class" wireframe description | 6 |
| Reports honestly whether it was fully covered, and if not, names the specific state they added | 6 |
| AI-use note present if AI was used; clarity | 3 |

## Common deductions
- `date_not_past` calling `date.today()` directly instead of respecting a passed-in `today` → tests become flaky/wrong; the starter docstring explicitly warns against this.
- An optional field's empty-value check applied to *all* fields regardless of `required`, silently skipping validation on required-but-empty fields too → autograder tests fail (already counted).
- `is_actionable_message` using `len(message) > N` characters instead of counting words, incorrectly accepting a long-but-generic message or rejecting a short-but-specific one → autograder tests fail (already counted).

Instructor: `GRADE_SOLUTION=1 pytest labs/lab-06/tests -v` runs the reference solution (27/27).
