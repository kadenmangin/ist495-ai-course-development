# Lab 04 — Grading Rubric (100 points)

## Autograder — 70 points

Score = 70 × (tests passing / 13). The 13 tests, grouped:

| Group | Tests | Focus |
|---|---:|---|
| coupling | 2 | `efferent_coupling`, `afferent_coupling` on a 5-module graph |
| instability | 2 | matches the values worked out by hand on the same module table; isolated module raises |
| instability report | 2 | per-module dict shape and values; `None` instability for an isolated module |
| dangling dependencies | 2 | clean graph reports none; an unknown target is detected |
| cohesion — pair counting | 2 | shared and disjoint pair counts on a mixed-responsibility class |
| LCOM / cohesiveness | 3 | LCOM value matches the hand reasoning for the mixed-responsibility class; zero/one-method edge case; `is_cohesive` threshold check |

Partial credit is automatic (per-test). Getting the four coupling/instability functions right earns almost half the autograder points before cohesion is attempted.

## Code quality — 15 points

| Criterion | Pts |
|---|---:|
| `shared_attribute_pairs`/`disjoint_attribute_pairs` share one pair-iteration helper (not duplicated `combinations` loops with copy-pasted logic) | 5 |
| Readable names, short functions, docstrings kept or improved | 5 |
| `instability_report` reuses `efferent_coupling`/`afferent_coupling` rather than recomputing inline | 5 |

## Write-up — 15 points

| Criterion | Pts |
|---|---:|
| Runs `instability_report` on a real 5+ module slice of their own Assignment 5 architecture | 6 |
| Names the most-unstable module and gives a specific, plausible reason it makes sense (or is surprising) | 6 |
| AI-use note present if AI was used; clarity | 3 |

## Common deductions
- `afferent_coupling` counting a module that lists itself as a dependency of itself → autograder test fails (already counted); watch for a self-referential fixture tripping this up.
- Treating a module's dependency list as already deduplicated (not using a set) → wrong Ce on a graph with a repeated dependency entry.
- LCOM computed without clipping at 0 (returning a negative number for a highly cohesive class) → autograder test fails (already counted).

Instructor: `GRADE_SOLUTION=1 pytest labs/lab-04/tests -v` runs the reference solution (13/13).
