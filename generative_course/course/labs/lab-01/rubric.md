# Lab 01 — Grading Rubric (100 points)

## Autograder — 70 points

Score = 70 × (tests passing / 17). The 17 tests, grouped:

| Group | Tests | Focus |
|---|---:|---|
| `build_index` basic | 1 | actors/use-cases sets built correctly |
| `build_index` errors | 8 | duplicate names, cross-kind name collision, unknown refs, unknown relationship type, unknown relationship use-case ref, self-relationship |
| reporting helpers | 3 | relationship counts, actor/use-case matrix, orphan detection |
| cycle detection | 2 | clean model has no cycle; an added back-edge is detected |
| `validate` orchestrator | 3 | soft-fails on structural error; an orphan-containing model reports `ok: False`; a fully-associated model reports `ok: True` |

Partial credit is automatic (per-test). A submission that only implements `build_index` and the reporting helpers still earns most autograder points.

## Code quality — 15 points

| Criterion | Pts |
|---|---:|
| No duplicated logic (one relationship-graph builder, reused by cycle detection) | 5 |
| Readable names, short functions, docstrings kept or improved | 5 |
| Errors raised as `UseCaseError` with a message naming the offending element | 5 |

## Write-up — 15 points

| Criterion | Pts |
|---|---:|
| Explains the cycle-detection approach correctly (e.g., DFS with a gray/black coloring, or equivalent) | 6 |
| Names a real relationship-type mistake from your own Assignment 3 draft this validator would catch, and why | 6 |
| AI-use note present if AI was used; clarity | 3 |

## Common deductions
- Treating an actor name and a use-case name of the same string as automatically fine (no cross-kind collision check) → autograder test fails (already counted); note it in feedback.
- Cycle detection that only checks immediate self-loops, not a multi-step cycle → autograder test fails.
- Recomputing the relationship graph separately inside both `has_relationship_cycle` and elsewhere instead of one shared builder → −5 code quality.

Instructor: `GRADE_SOLUTION=1 pytest labs/lab-01/tests -v` runs the reference solution (17/17).
