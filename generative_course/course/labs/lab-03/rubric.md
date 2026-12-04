# Lab 03 — Grading Rubric (100 points)

## Autograder — 70 points

Score = 70 × (tests passing / 20). The 20 tests, grouped:

| Group | Tests | Focus |
|---|---:|---|
| `build_machine` | 4 | basic construction; unknown initial/final/transition-state rejected |
| `available_transitions` / `fire` basics | 3 | unguarded match; happy-path firing; no-match error |
| ambiguity rejection | 2 | two unconditional transitions on the same (state, event); two guarded transitions both true at once |
| `is_final` | 1 | final vs. non-final |
| `run` | 2 | multi-step happy path; propagates an error on a bad event |
| `reachable_states` | 2 | toy machine; a deliberately unreachable state is excluded |
| the canonical Booking machine | 6 | states/initial/final match Week 7 Lecture B exactly; confirmed path; waitlist path; no-show path; overlapping capacity guards rejected; every state reachable |

Partial credit is automatic (per-test). Getting `build_machine`, `available_transitions`, and `fire` right earns the bulk of the points even before `booking_machine` is attempted.

## Code quality — 15 points

| Criterion | Pts |
|---|---:|
| `fire` is implemented in terms of `available_transitions` (not a second, separate matching loop) | 5 |
| Readable names, short functions, docstrings kept or improved | 5 |
| Errors raised as `StateMachineError` with a message naming the state and event | 5 |

## Write-up — 15 points

| Criterion | Pts |
|---|---:|
| Correctly explains why "more than one match" is treated as an error, not resolved by picking the first | 6 |
| Explicitly connects this to Week 7 Lecture B's overlapping-guard discussion (for example two Confirmed→Cancelled transitions with overlapping guards) | 6 |
| AI-use note present if AI was used; clarity | 3 |

## Common deductions
- `fire` re-implements the (state, event, guard) matching logic separately from `available_transitions` → −5 code quality even if tests pass.
- `reachable_states` that only looks one hop deep instead of traversing the whole graph → autograder test fails (already counted).
- Guard keys hardcoded with different spelling than the table in the README (e.g., `seatsAvailable` instead of `seats_available`) → every Booking-machine test fails; check spelling first if that whole group is red.

Instructor: `GRADE_SOLUTION=1 pytest labs/lab-03/tests -v` runs the reference solution (20/20).
