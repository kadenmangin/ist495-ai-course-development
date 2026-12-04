# Lab 04 — Grading Rubric (100 points)

## Autograder — 70 points

Score = 70 × (tests passing / 11).

| Group | Tests | Focus |
|---|---:|---|
| percentile | 1 | interpolation at 0/25/50/75/100 |
| reproducibility | 2 | same seed → identical result; different seed → different |
| distribution shape | 2 | percentiles monotonic; mean ≈ analytic triangular mean |
| degenerate input | 1 | all O=M=P → zero spread |
| PERT vs triangular | 1 | PERT mean pulled toward the mode |
| contingency | 1 | `result[at] - base` |
| sensitivity | 1 | widest-range input ranked first; constant input r ≈ 0 |
| errors | 2 | bad O/M/P and unknown `dist` raise `SimError` |

## Code quality — 15 points

| Criterion | Pts |
|---|---:|
| One trial-running routine shared by `simulate` and `sensitivity` (not two copies) | 6 |
| A sampler lookup (dict or similar), not a chain of `if dist == ...` repeated | 4 |
| `random.Random(seed)` used correctly; no use of the global `random` state | 5 |

## Write-up — 15 points

| Criterion | Pts |
|---|---:|
| Reports P50, P80, and the P80-implied contingency for a real (Assignment 4) cost set | 7 |
| Identifies the top sensitivity driver and what it implies for risk response | 5 |
| Triangular-vs-PERT choice justified; AI-use note | 3 |

## Common deductions
- Using the module-level `random.*` functions → results not reproducible per-call → reproducibility tests fail; also −5 code quality.
- `percentile` using `int(idx)` with no interpolation → the interpolation test fails.
- `sensitivity` returning correlations but not sorting, or crashing on a zero-variance column → tests fail.

Instructor: `GRADE_SOLUTION=1 pytest labs/lab-04/tests -v` → 11/11.
