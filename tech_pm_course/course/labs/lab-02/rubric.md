# Lab 02 — Grading Rubric (100 points)

## Autograder — 70 points

Score = 70 × (tests passing / 11).

| Group | Tests | Focus |
|---|---:|---|
| forward pass | 2 | ES/EF on the small net; `project_duration` |
| backward pass | 1 | LS/LF on the small net |
| float | 2 | total float and free float (small net) |
| critical path | 1 | ordered path + zero-float set (small net) |
| Assignment 3 net | 2 | duration 80, path A‑C‑F‑H‑I‑J, floats B5/C0/D12/E23/F0/G27 |
| errors | 2 | unknown predecessor, cycle → `CPMError` |
| multiple critical paths | 1 | all-critical net: correct set, path is one valid chain |

## Code quality — 15 points

| Criterion | Pts |
|---|---:|
| One topological-ordering routine, reused by both passes (not copy-pasted) | 6 |
| `schedule` composes `forward_pass`/`backward_pass` rather than recomputing everything inline | 5 |
| Readable, docstrings kept, `CPMError` messages name the offending activity | 4 |

## Write-up — 15 points

| Criterion | Pts |
|---|---:|
| Correct explanation of the ordering approach (topological / Kahn) | 6 |
| Sensible description of `critical_path` behavior with multiple critical paths | 5 |
| States whether the engine matched the Assignment 3 hand calc; AI-use note | 4 |

## Common deductions
- Forward pass using `ES = ES_pred + dur` (no `-1`, no `+1`), i.e. a different day convention that happens to pass duration but fails float → autograder catches it; note the convention error.
- Recursively recomputing ES for every activity (exponential) instead of one ordered pass → −6 code quality even if tests pass on small nets.
- `free_float` computed as `total_float` for every activity → free-float test fails.

Instructor: `GRADE_SOLUTION=1 pytest labs/lab-02/tests -v` → 11/11.
