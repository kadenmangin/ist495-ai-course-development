# Lab 05 — Grading Rubric (100 points)

## Autograder — 70 points

Score = 70 × (tests passing / 13).

| Group | Tests | Focus |
|---|---:|---|
| velocity | 3 | average (Week 10), range, Final Problem B average |
| forecast | 3 | Week 10 (63/21→3), Final B (135→6, 155→6), rounds up, zero-velocity raises |
| rolling velocity | 1 | window-3 trailing average |
| ideal burndown | 1 | length, endpoints, midpoint |
| actual burndown | 2 | plain; with mid-sprint scope added |
| sprint_burndown | 1 | `goal_met` flag |
| burnup | 1 | cumulative / scope / remaining series |
| scope changes | 1 | flags each increase with its delta |

## Code quality — 15 points

| Criterion | Pts |
|---|---:|
| `sprint_burndown` reuses `ideal_burndown` + `actual_burndown` (no re-implementation) | 6 |
| `burnup` and `flag_scope_changes` share a clean notion of the scope series | 4 |
| Readable, no off-by-one hacks, docstrings kept | 5 |

## Write-up — 15 points

| Criterion | Pts |
|---|---:|
| Correct reading of a flat-then-cliff burndown (DoD / late acceptance / big-bang integration) | 6 |
| Correct explanation of why burnup surfaces scope changes that burndown hides | 6 |
| AI-use note; clarity | 3 |

## Common deductions
- `ideal_burndown` returning `sprint_days` values instead of `sprint_days + 1` → off-by-one, test fails.
- `forecast_sprints` using `round()` or `int()` instead of `ceil` → rounding test fails.
- `rolling_velocity` producing a shorter list than the input → test fails.

Instructor: `GRADE_SOLUTION=1 pytest labs/lab-05/tests -v` → 13/13.
