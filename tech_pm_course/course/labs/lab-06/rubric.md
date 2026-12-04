# Lab 06 — Grading Rubric (100 points)

## Autograder — 70 points

Score = 70 × (tests passing / 10).

| Group | Tests | Focus |
|---|---:|---|
| quadrant | 3 | string levels; numeric threshold (3 = high); bad level raises |
| salience | 1 | all 8 outcomes |
| engagement gap | 2 | signed value; bad level raises |
| channel count | 2 | 14→91, 18→153, 1→0, 0→0; negative raises |
| comms plan | 1 | quadrant → method/frequency mapping |
| analyze | 1 | integrated row; `priority_actions` ordering (gap, then quadrant) |

## Code quality — 15 points

| Criterion | Pts |
|---|---:|
| `analyze` composes the other functions (quadrant, salience, gap, channel_count) rather than re-deriving them | 7 |
| One `_is_high` helper for the string/number level parsing, used everywhere | 5 |
| Readable; the sort key for `priority_actions` is clear | 3 |

## Write-up — 15 points

| Criterion | Pts |
|---|---:|
| Runs `analyze` on the real Assignment 5 list and compares the tool's priority order to the hand-picked one | 7 |
| Thoughtful take on a power–interest vs. salience disagreement (e.g., associates as "dependent") | 5 |
| AI-use note; clarity | 3 |

## Common deductions
- `channel_count` using `n*(n-1)/2` (float division) so `channel_count(14)` returns `91.0` — the test uses `==`, so decide whether to accept; the reference returns an `int`. If a student returns `91.0`, award the point but note the type.
- `salience` missing the `non_stakeholder` (all-False) case → test fails.
- `engagement_gap` returning `abs(...)` instead of a signed value → the `leading → supportive` case fails.

Instructor: `GRADE_SOLUTION=1 pytest labs/lab-06/tests -v` → 10/10.
