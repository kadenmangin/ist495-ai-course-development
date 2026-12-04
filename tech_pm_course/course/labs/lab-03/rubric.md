# Lab 03 — Grading Rubric (100 points)

## Autograder — 70 points

Score = 70 × (tests passing / 11).

| Group | Tests | Focus |
|---|---:|---|
| variances | 1 | CV/SV/CPI/SPI on the Week 7 snapshot |
| forecasts | 2 | EAC (CPI & one-off), TCPI, VAC — Week 7 and midterm C |
| assess | 3 | over/behind/not-credible; on-plan; ahead/under |
| input guards | 2 | AC = 0 and PV = 0 raise `EVMError` |
| from_tasks | 2 | roll-up math; bad `pct_complete` raises |
| status_report | 1 | returns a string containing the key formatted values |

## Code quality — 15 points

| Criterion | Pts |
|---|---:|
| `variances` computed once and reused by `forecasts`/`assess`/`status_report` (not re-derived four times) | 6 |
| One input-validation helper, not copy-pasted guards | 5 |
| `status_report` built from the other functions; readable formatting | 4 |

## Write-up — 15 points

| Criterion | Pts |
|---|---:|
| Correctly explains when each of the three EAC formulas is appropriate | 7 |
| Reasoned opinion on the `bac_credible` rule at CPI 0.90 / TCPI 1.15 | 5 |
| AI-use note; clarity | 3 |

## Common deductions
- Inverting an index (`AC/EV` for CPI) — autograder fails; also note it.
- `tcpi_bac` crashing with `ZeroDivisionError` when `BAC == AC` instead of returning `inf` → −3 code quality.
- Recomputing `bac / (ev/ac)` inline in five places → −6 code quality.

Instructor: `GRADE_SOLUTION=1 pytest labs/lab-03/tests -v` → 11/11.
