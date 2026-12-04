# Lab 01 — Grading Rubric (100 points)

## Autograder — 70 points

Score = 70 × (tests passing / 14). The 14 tests, grouped:

| Group | Tests | Focus |
|---|---:|---|
| `build_index` structure | 2 | children lists built and natural-sorted |
| `build_index` errors | 4 | duplicate id, unknown parent, no root, multiple roots |
| structure helpers | 4 | `leaf_ids`, `rollup_effort`, `max_depth`, `wbs_metrics` |
| 100% rule | 2 | passes a valid WBS; flags a stated≠rollup parent |
| dictionary skeleton | 1 | one row per leaf, correct fields |
| `validate` orchestrator | 1 | soft-fails on a structural error (no exception) |

Partial credit is automatic (per-test). A submission that only implements `build_index` + helpers and skips the 100%-rule check still earns most autograder points.

## Code quality — 15 points

| Criterion | Pts |
|---|---:|
| No duplicated logic (e.g., one roll-up routine, reused) | 5 |
| Readable names, short functions, docstrings kept or improved | 5 |
| Errors raised as `WBSError` with a message that says which node/id is wrong | 5 |

## Write-up — 15 points

| Criterion | Pts |
|---|---:|
| Explains the cycle-detection approach correctly | 6 |
| Names a real WBS mistake from Assignment 2 this tool would catch, and why | 6 |
| AI-use note present if AI was used; clarity | 3 |

## Common deductions
- Recomputing the child index or the roll-up in three places instead of one helper → −5 code quality.
- `hundred_percent_violations` flags leaves, or flags parents whose stated effort is 0 → autograder test fails (already counted); note it in feedback.
- Cycle handled by crashing with `RecursionError` instead of a clean `WBSError` → −3 code quality even if a test happens to pass.

Instructor: `GRADE_SOLUTION=1 pytest labs/lab-01/tests -v` runs the reference solution (14/14).
