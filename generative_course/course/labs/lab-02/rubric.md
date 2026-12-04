# Lab 02 — Grading Rubric (100 points)

## Autograder — 70 points

Score = 70 × (tests passing / 28). The 28 collected tests (parametrized cases each count individually), grouped:

| Group | Tests | Focus |
|---|---:|---|
| `build_index` structure | 1 | classes indexed correctly |
| `build_index` errors | 4 | duplicate class, unknown refs (generalization/association/aggregation), self-generalization |
| generalization helpers | 3 | `direct_parent`/`ancestors`; cycle detection on clean and cyclic models |
| multiplicity validity | 13 | parametrized valid (7) and invalid (6) token checks |
| multiplicity violations | 2 | detects a bad token; empty on a valid model |
| aggregation whole check | 2 | flags a many-valued whole; empty on a valid model |
| `validate` orchestrator | 2 | clean model reports `ok: True`; structural error soft-fails |

Partial credit is automatic (per-test). A submission that only implements `build_index` and the generalization helpers still earns a meaningful share of autograder points.

## Code quality — 15 points

| Criterion | Pts |
|---|---:|
| Multiplicity-token parsing lives in one function, reused by `multiplicity_violations` | 5 |
| Readable names, short functions, docstrings kept or improved | 5 |
| Errors raised as `ClassDiagramError` with a message naming the offending class | 5 |

## Write-up — 15 points

| Criterion | Pts |
|---|---:|
| Runs the checker against a shrunk (5–6 class) version of their own Assignment 4 model and reports the result honestly | 6 |
| Explains in their own words why a many-valued aggregation "whole" is usually a mistake, connecting it to the diamond-placement mistake covered in Week 6 Lecture B | 6 |
| AI-use note present if AI was used; clarity | 3 |

## Common deductions
- `ancestors` that infinite-loops on a cyclic model instead of capping steps → autograder test may pass by luck but code-quality deduction if reviewed; the starter docstring explicitly asks for a step cap.
- Treating `"*"` alone as invalid (forgetting it's shorthand for `"0..*"`) → autograder test fails (already counted).
- Duplicating the multiplicity-regex logic inline in both `multiplicity_violations` and elsewhere → −5 code quality.

Instructor: `GRADE_SOLUTION=1 pytest labs/lab-02/tests -v` runs the reference solution (28/28).
