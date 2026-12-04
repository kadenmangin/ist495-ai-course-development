# Midterm Exam — Solutions and Grading Key

**ETI 3XX: Technology Project Management** · 100 points · Instructor / TA key

---

## Section I — Multiple Choice & Short Answer (38)

| Q | Ans | Note |
|---|---|---|
| 1 | **B** | Temporary + unique. A is too loose; C/D describe operations. |
| 2 | **B** | Detail deepens as knowledge grows. A is scope creep. |
| 3 | **C** | Balanced matrix = shared authority, real negotiation. |
| 4 | **B** | Initiating → Planning → Executing → M&C → Closing (they still overlap/repeat). |
| 5 | **B** | Formal authorization + PM authority. A/D are planning outputs; C is status reporting. |
| 6 | **B** | Always include do-nothing/minimal as the comparison baseline. |
| 7 | **B** | Time value of money + full horizon. A is false (NPV needs a rate). |
| 8 | **C** | Specific, measurable, time-bound. |
| 9 | **B** | Scope statement + WBS + WBS dictionary. |
| 10 | **B** | Children = all and only the parent's work, at every level. |
| 11 | **B** | Team adds unrequested features. A is scope creep. |
| 12 | **A** | Total float = LS − ES = slack before the project finish slips. |
| 13 | **B** | Must be on the critical path and effort-driven. |
| 14 | **B** | CPI < 1 → over budget; SPI > 1 → ahead of schedule. |

Scoring: 2 pts each, no partial credit on MC.

**Q15 (5 pts).** Model: The **project life cycle** is the management arc of the project (e.g., Concept → Plan → Execute → Close for the POS program). The **SDLC** is the build recipe used during execution (e.g., requirements → design → build → test → deploy for the e-commerce software). The **product life cycle** is the delivered product's market/service life (e.g., the POS system in production use for ~10 years, through upgrades, until retirement). Rubric: 1 pt per correct definition (3), 1 pt for two correct distinct examples, 1 pt for the third — cap 5. −2 if SDLC and product life cycle are swapped.

**Q16 (5 pts).** Model: (1) log the request in a change log; (2) perform impact analysis across scope, schedule, cost, risk, quality; (3) route to the decision authority — the PM under a pre-set threshold, otherwise the change control board; (4) if approved, **update the baselines and plan**, then communicate and execute; if rejected, record why. "Always say yes" causes uncontrolled scope creep that silently breaks schedule/budget; "always say no" blocks legitimate value and drives stakeholders to work around the PM. Rubric: 3 pts for the process steps (esp. impact analysis + baseline update), 2 pts for the yes/no explanation.

---

## Section II — Quantitative Problems (37)

### Problem A — Financial justification (9)

**A1 (3).** Cumulative net cash flow: −300,000 → −210,000 (Y1) → −70,000 (Y2) → +90,000 (Y3).
Payback = 2 + 70,000 / 160,000 = 2 + 0.4375 = **2.4 years** (accept 2.4; "2.44" fine).
Scoring: 3 for 2.4 with work; 1.5 for "3" (ignores interpolation); 0 for no work and wrong number.

**A2 (5).**
| Year | CF | 1/1.1^t | PV |
|---:|---:|---:|---:|
| 1 | 90,000 | 0.9091 | 81,818 |
| 2 | 140,000 | 0.8264 | 115,702 |
| 3 | 160,000 | 0.7513 | 120,210 |
| | | Σ PV | 317,730 |
**NPV = 317,730 − 300,000 = +$17,730.** (Accept ±$150 for rounding.)
Scoring: 3 for correct discounting method + table; 2 for the correct NPV. −2 if the student sums undiscounted flows.

**A3 (1).** NPV > 0 → **proceed**; the project clears the 10% required return. (1 pt.)

### Problem B — Critical Path Method (16)

**B1 (8).**

| Act | Dur | ES | EF | LS | LF | Float |
|---|---:|---:|---:|---:|---:|---:|
| A | 6 | 1 | 6 | 1 | 6 | 0 |
| B | 8 | 7 | 14 | 7 | 14 | 0 |
| C | 5 | 7 | 11 | 10 | 14 | 3 |
| D | 9 | 15 | 23 | 15 | 23 | 0 |
| E | 4 | 12 | 15 | 20 | 23 | 8 |
| F | 3 | 24 | 26 | 24 | 26 | 0 |

Scoring: 8 pts, −0.5 per wrong cell (cap −4 if propagation is consistent). Float column required.

**B2 (4).** **Critical path: A → B → D → F.** **Project duration = 26 working days.** (2 + 2.) Naming B as non-critical, or answering the longest single activity, loses the path points.

**B3 (4).** C has **3 days of total float**; slipping C by exactly 3 days consumes that float, so the **project finish does not move (0 days)**. C's path A‑C‑D‑F becomes 6 + 8 + 9 + 3 = 26, tying the critical path (there are now two critical paths). Scoring: 2 for "0 days / no movement," 2 for the float explanation. "3 days later" earns 0.

### Problem C — Earned Value Management (12)

**C1 (6).**
- CV = EV − AC = 340,000 − 400,000 = **−$60,000** (over cost)
- SV = EV − PV = 340,000 − 400,000 = **−$60,000** (behind schedule)
- CPI = EV / AC = 340,000 / 400,000 = **0.85**
- SPI = EV / PV = 340,000 / 400,000 = **0.85**
Scoring: 1.5 each. Inverting an index → 0 on that item.

**C2 (4).**
- EAC (CPI continues) = BAC / CPI = 900,000 / 0.85 = **$1,058,824**
- VAC = BAC − EAC = 900,000 − 1,058,824 = **−$158,824**
Scoring: 2 each. Using `AC + (BAC − EV)` for EAC is the wrong formula here → 1 pt max on EAC.

**C3 (2).**
- TCPI to BAC = (BAC − EV) / (BAC − AC) = (900,000 − 340,000) / (900,000 − 400,000) = 560,000 / 500,000 = **1.12**
- Credibility: running 0.85 and needing to sustain 1.12 → **not credible** without a scope cut, added funding, or a re-baseline. (1 for the number, 1 for the judgment.)

---

## Section III — Scenario / Short Essay (25; two of three at 12.5 each)

Grade each answer out of 12.5 on: **correctness of concepts (5), application to the specifics given (5), clarity and organization (2.5).**

**S1 — Life-cycle choice.** Full-credit answer: POS rollout → **predictive** (all-or-nothing per store; stable, regulated payment requirements; high cost of in-store rework; logistics-driven) — accept "predictive with Kanban for wave logistics." E-commerce → **Agile** (decomposable features; changing market/merchandising priorities; product owner available; early increments give real feedback). Must explain that different workstreams have different characteristics, so one **hybrid program** legitimately runs both, coordinated at the program level. Deduct for: recommending one approach for both without justification; not citing ≥3 factors; no explanation of why hybrid is coherent.

**S2 — Charter quality.** Full-credit rewrites (examples): "modernize the POS" → "all 120 stores live on the new POS by Sept 30, with median transaction time ≤ 45 s and uptime ≥ 99.9% in the first 60 days"; "keep costs reasonable" → "total one-time spend ≤ $6.2M; monthly cost variance within ±5% of baseline after Month 3"; "satisfy the stores" → "≥ 90% of store managers rate go-live support 'satisfactory or better'; ≤ 1 Sev-1 incident per store in the first 30 days." Then: a vague charter → scope disputes (no baseline to test "in scope?"), unfalsifiable acceptance, and change control with nothing to measure impact against. Deduct for rewrites that are still not measurable, or no discussion of downstream consequences.

**S3 — EVM narrative.** Full-credit answer states: CPI 0.82 = getting $0.82 of value per $1; SPI 0.88 = ~88% of planned progress; at the one-third mark both well below 1.0 is a serious early signal. Original budget: **not credible** — EAC ≈ BAC/0.82 ≈ 22% over; recovering needs a TCPI far above current performance. Interaction: the hard date means schedule risk dominates, so the likely moves (crash, add resources, overtime) *worsen* the cost trend — the two pressures compound. Recommendation: escalate now for reserve, bring a de-scope option, re-baseline after the next gate, protect the date. Deduct for: only restating numbers with no forecast; claiming the budget is recoverable "with effort"; ignoring the date/cost interaction.

---

## Exam scoring summary

| Section | Points |
|---|---:|
| I — MC (Q1–14) | 28 |
| I — Short answer (Q15–16) | 10 |
| II — Problem A | 9 |
| II — Problem B | 16 |
| II — Problem C | 12 |
| III — Two essays | 25 |
| **Total** | **100** |

### Norming notes
- Section II is where grades separate. Give method credit generously; a student who sets up the forward/backward pass correctly but drops one number should still score ~13–14/16 on Problem B.
- The most common Problem B error is treating B and C as sequential (duration 29). The most common Problem C error is inverting CPI/SPI or using the wrong EAC formula.
- If the class median on Problem C is below 6/12, reteach the EAC-formula-selection point at the start of Week 9.
