# Week 7 Quiz — Solutions and Grading Key

**ETI 3XX: Technology Project Management** · 10 points · Instructor / TA key

### Snapshot and derived values (Q4–Q9)
`BAC = 800,000` · `PV = 300,000` · `EV = 255,000` · `AC = 300,000`

| Metric | Formula | Value |
|---|---|---|
| CV | EV − AC | 255,000 − 300,000 = **−45,000** |
| SV | EV − PV | 255,000 − 300,000 = −45,000 |
| CPI | EV / AC | 255,000 / 300,000 = **0.85** |
| SPI | EV / PV | 255,000 / 300,000 = **0.85** |
| EAC (CPI continues) | BAC / CPI | 800,000 / 0.85 = **$941,176** |
| TCPI to BAC | (BAC − EV) / (BAC − AC) | 545,000 / 500,000 = **1.09** |

---

## Q1 — B
**Correct: B. A sunk cost.** Already spent, unrecoverable, must not drive the forward-looking decision (name the fallacy).
- **A, D — wrong.** Reserves are forward-looking funds for risk, not past spend.
- **C — wrong.** Indirect cost is an allocation category, unrelated to recoverability.
*Lecture ref: Week 7, "Cost concepts."*

## Q2 — B
**Correct: B.** Contingency = identified risks, inside the baseline, PM-controlled. Management reserve = unidentified risk, outside the baseline, needs approval.
- **A — wrong.** It reverses the two.
- **C — wrong.** They are distinct funds with distinct control.
- **D — wrong.** Commercial projects use management reserve too.
*Lecture ref: Week 7, "Estimating and budgeting."*

## Q3 — C
**Correct: C. Earned value (EV)** — "PV = plan, EV = did, AC = paid."
- **A — wrong.** PV is the budgeted cost of work *scheduled*.
- **B — wrong.** AC is what was actually *spent*.
- **D — wrong.** BAC is the total budget baseline.
*Lecture ref: Week 7, "The three EVM inputs."*

## Q4 — −$45,000
**Correct: −45,000** (must show the negative sign or say "over cost"). EV − AC = 255,000 − 300,000. A positive 45,000 earns 0; an unsigned "45,000" earns 0.5.

## Q5 — 0.85
**Correct: 0.85.** SPI = EV / PV = 255,000 / 300,000 = 0.85. Answer of 1.18 (inverted, PV/EV) earns 0.

## Q6 — $941,176
**Correct: $941,176** (accept $941,176.47 or "$941,176"). EAC = BAC / CPI = 800,000 / 0.85. Using `AC + (BAC − EV)` = 845,000 is the *atypical-variance* formula and is **not** what this question asks (it specifies "CPI continues") — mark 0.5 if the student clearly used the wrong-but-named formula, 0 otherwise.

## Q7 — 1.09
**Correct: 1.09.** TCPI to BAC = (BAC − EV) / (BAC − AC) = (800,000 − 255,000) / (800,000 − 300,000) = 545,000 / 500,000 = 1.09.

## Q8 — B
**Correct: B. Behind schedule and over budget — the high-risk quadrant** (CPI < 1 and SPI < 1).
- **A — wrong.** Both indices below 1.0 mean the opposite of ahead/under.
- **C — wrong.** On plan would be CPI = SPI = 1.0.
- **D — wrong.** The indices are exactly what let you judge performance.
*Lecture ref: Week 7, "Variances and indices" (reading combos).*

## Q9 — Short Answer (1 pt)
**Model answer:** The team has been earning $0.85 of value per dollar spent, but to still finish at BAC it would have to average $1.09 per dollar on all remaining work — a sudden ~28% improvement over its demonstrated performance, with no stated reason for the jump. Hitting the original budget is therefore not credible; the realistic path is a de-scope, an approved budget increase, or a re-baseline.

**Scoring:**
- **1.0** — contrasts demonstrated CPI (0.85) with required TCPI (~1.09), concludes hitting BAC is not credible without a substantive change.
- **0.5** — says "it will be hard" without using both numbers.
- **0** — says the budget is still achievable with no change, or misreads the direction.
*Lecture ref: Week 7, "Forecasting" (TCPI) and the worked-example narrative.*

## Q10 — B
**Correct: B.** Overstated percent complete inflates EV, which corrupts CV, SV, CPI, SPI, and every forecast.
- **A — wrong.** Percent complete can be estimated; the issue is honesty, not impossibility.
- **C — wrong.** Percent complete is central to computing EV for partially done work.
- **D — wrong.** 0/100 is one rule of performance, not a universal requirement; other rules allow intermediate values.
*Lecture ref: Week 7, "Rules of performance (percent-complete integrity)."*
