# Final Exam — Solutions and Grading Key

**ETI 3XX: Technology Project Management** · 100 points · Instructor / TA key

---

## Section I — Multiple Choice & Short Answer (30)

| Q | Ans | Note |
|---|---|---|
| 1 | **B** | Funding, priority, air-cover for decisions above the PM. |
| 2 | **C** | Risk = future/uncertain; issue = already occurring. |
| 3 | **B** | Qualitative analysis = calibrated P×I ranking. |
| 4 | **A** | 0.3 × (−200,000) = −$60,000. |
| 5 | **B** | Shifts impact/ownership for a premium; residual + secondary remain. |
| 6 | **B** | 80% of simulated outcomes at or below that value. |
| 7 | **B** | Transparency, inspection, adaptation. |
| 8 | **C** | Increment → Definition of Done. |
| 9 | **B** | Relative size/effort/complexity/uncertainty. |
| 10 | **C** | Little's Law: cycle time ≈ WIP / throughput. |
| 11 | **B** | Predictive front/back, Agile middle. |
| 12 | **B** | High power / low interest → keep satisfied. |
| 13 | **B** | Power, legitimacy, urgency. |
| 14 | **C** | Cost-plus (CPFF) puts cost overrun risk on the buyer. |
| 15 | **D** | External failure — most expensive, grows the later it's caught. |
| 16 | **B** | Governance go/conditions/hold/kill decision. |

Scoring: 1.5 pts each, no partial credit.

**Q17 (3 pts).** *Residual risk* = what remains after a response is applied. *Secondary risk* = a new risk created by the response itself. FFP example: transferring delivery risk to a vendor via firm fixed price can create the secondary risk that the vendor, squeezed on margin, cuts quality/testing corners (or floods the project with change orders). Rubric: 1 per definition, 1 for a valid FFP-driven secondary risk.

**Q18 (3 pts).** Benefits show up over months–years through adoption, tuning, and process change the disbanding project team is not staffed to do; without an operational owner and a measurement date, the benefit becomes nobody's job and the business case goes unrealized. At Summit, the "faster finance close" benefit is owned by the **Controller** (finance operations), measured over the **first ~3 monthly close cycles after the data-warehouse DC feed is stable** (~6–12 months post-go-live). Rubric: 2 for the ownership-transfer rationale, 1 for a correct owner + timing.

---

## Section II — Quantitative Problems (30)

### Problem A — Decision tree (10)

**A1 (6).**
- *Do nothing:* EMV = 0.4 × (−250,000) + 0.6 × 0 = **−$100,000**
- *Mitigate:* −30,000 (certain) + [0.1 × (−100,000) + 0.9 × 0] = −30,000 − 10,000 = **−$40,000**
Scoring: 3 per branch; chance-node math must be shown.

**A2 (2).** Choose **Mitigate** (−$40,000 is better than −$100,000). Expected value of mitigating vs. not = −40,000 − (−100,000) = **+$60,000** better. (1 for the choice, 1 for the $60,000.)

**A3 (2).** Residual: a 0.1 × $100,000 = $10,000 expected exposure remains → hold ~$10K contingency. Secondary: the mitigation sprint consumes scarce data-engineer time and can delay another workstream (e.g., a warehouse feed). (1 each.)

### Problem B — Agile metrics (10)

**B1 (3).** Average velocity = (26 + 22 + 30 + 28 + 24) / 5 = 130 / 5 = **26**. Sprints = 135 / 26 = 5.19 → **6 Sprints**; calendar = 6 × 2 = **12 weeks**. (1 avg, 1 sprints, 1 weeks.)

**B2 (3).** Backlog = 135 + 20 = 155. 155 / 26 = 5.96 → still **6 Sprints / 12 weeks**, but now with essentially **no buffer** (5.96 of 6.00) — a small further addition pushes it to 7. On a **release burnup**, the *total-scope line steps up by 20* at the Sprint the feature was added, while the completed line keeps rising at ~26/Sprint; the added scope is visible as the top line moving, not hidden. (1 recompute, 1 buffer/fragility point, 1 burnup description.)

**B3 (4).** Any two: (1) velocity is measured in the team's **own relative points**, so comparing to another team's "40" is meaningless — points are not a standard unit. (2) Setting a numeric **target** invites **point inflation** (estimate the same work higher) and DoD/quality shortcuts rather than real throughput gains — Goodhart's Law. (3) Velocity is a **forecasting input**, not a performance metric; using it as a goal corrupts the estimates that make forecasting work. (2 pts per reason.)

### Problem C — EVM refresher (10)

**C1 (5).**
- CV = 455,000 − 520,000 = **−$65,000** (over cost)
- SV = 455,000 − 520,000 = **−$65,000** (behind schedule)
- CPI = 455,000 / 520,000 = **0.88** (0.875)
- SPI = 455,000 / 520,000 = **0.88**
(1.25 each.)

**C2 (3).**
- EAC (CPI continues) = BAC / CPI = 1,000,000 / 0.875 = **$1,142,857**
- VAC = 1,000,000 − 1,142,857 = **−$142,857**
(1.5 each; wrong EAC formula → 0.75 max on EAC.)

**C3 (2).**
- TCPI-to-BAC = (1,000,000 − 455,000) / (1,000,000 − 520,000) = 545,000 / 480,000 = **1.14**
- Running 0.88, needing 1.14 → **not credible** without a scope cut, more funding, or a re-baseline. (1 number, 1 judgment.)

---

## Section III — Short Essay (20; two of three at 10 each)

Grade each on concept correctness (5), application (3), clarity (2).

**S1 — Choosing an approach.**
- (a) SKU migration → **Incremental / ScrumBan or predictive with iterated mock runs** — bounded, data-quality-driven; iterate mock migrations to shrink exceptions; not a good pure-Scrum fit (little user-facing increment), not pure predictive (needs iteration). Accept "incremental."
- (b) 24×7 command center → **Kanban** — unpredictable incident arrival, need short cycle time, no sprint-sized content, service-level expectations.
- (c) e-commerce feature backlog → **Scrum** — decomposable features, changing priorities, product owner available, value in slices.
- Coordination mechanism: a single program heartbeat — one shared milestone calendar / biweekly integration sync / one risk register / one change-control board. Full credit needs a defensible call per workstream *with factors* and one concrete coordination mechanism. Deduct for "use Agile for everything."

**S2 — Stakeholder strategy.** Full credit: names plausible reasons (past experience of POS-first programs starving other work; a hard deadline that structurally favors POS); three specific moves such as — co-ownership of the WS-2 product-owner role (engagement: resistant→supportive by giving control), a protected WS-2 capacity floor that steering must vote to breach, a standing biweekly e-commerce review at steering, early visible e-commerce increments; salience note that the VP is a *definitive* stakeholder (power + legitimacy + urgency) so this cannot be deferred. Conflict mode: **confronting/problem-solving** — time exists and a durable structural solution (the capacity floor) is available; forcing would confirm their fear. Deduct for generic "communicate more" moves or no TK justification.

**S3 — Procurement and risk allocation.** Full credit: FFP on genuinely uncertain scope → padded bid, change orders, adversarial behavior; **T&M with a not-to-exceed cap** is the better choice while scope is unknown, then convert to FFP per-site once the standard is set (from the pilot). Risk-allocation principle: **the party best able to control an uncertainty should bear its risk** — here Summit controls "which sites / how much," so Summit should carry that until it's known. Secondary risk of T&M: weaker vendor incentive to be efficient → mitigate with the cap, rate benchmarks, and a not-to-exceed by site. Deduct for choosing FFP with no acknowledgment of the scope-uncertainty problem.

---

## Section IV — Integrative Scenario (20)

### IV‑1 — Gate recommendation (6)
**Model: go-with-conditions.** Business case still valid (POS/PCI risk being retired; deadline firm; issues bounded and known); deliverables acceptable *with* a punch list (99.4% vs 99.9% is close and improving; e-comm partial is acceptable if sequenced); residual risk acceptable *if* bandwidth is funded and owned; schedule feasible with ~5 months of runway and the 2-week slip recoverable by wave parallelization. **Conditions (≥4, each with an owner):**
1. Fund and schedule bandwidth pre-checks + upgrades for all non-urban stores before wave scheduling — *Network Lead*.
2. Achieve ≥ 99.9% POS transaction success for 2 consecutive weeks before rollout wave 2 — *POS Ops Lead*.
3. Bring a funded plan for the ~$450K bandwidth cost to the next steering meeting (reserve or ceiling increase) — *Program Manager / Sponsor*.
4. Close the e-commerce DW feed and ship increments 4–5 before rollout wave 3 — *Data / E-comm Leads*.
5. Re-baseline the schedule absorbing the 2-week slip via wave parallelization; review at the next gate — *Program Manager*.
Scoring: 2 for a defensible call tested against all four gate questions; 4 for ≥4 specific, owned conditions (1 each). "Kill" or "go" unconditionally caps at 3 unless exceptionally argued.

### IV‑2 — Funding the bandwidth cost (5)
Options (≥3), each with a mechanism:
1. **Release management reserve** (~$350–450K) — sponsor approval; keeps the baseline change small; appropriate because bandwidth was an identified risk that has now materialized (arguably contingency, not management reserve — credit either with reasoning).
2. **Ceiling increase** to ~$6.6–6.8M — steering committee change request; needed if reserve is insufficient.
3. **De-scope to fund it** — defer e-commerce increments 4–5 and/or the DW inventory feed to a phase 2 via change control, redirecting budget.
4. (Accept) **Phase the upgrades** — do only the stores that fail their pre-check, spreading cost across two fiscal periods.
Recommendation: fund the confirmed pre-check failures from reserve now, bring a ceiling-increase request for the remainder, and hold the de-scope as the fallback. Scoring: 1 per option+mechanism (cap 3), 2 for a coherent recommendation.

### IV‑3 — Two most urgent rollout risks (5)
Examples (any two well-formed):
- *Because the bandwidth risk hit 25% of pilot stores and 15–20 rollout stores are unverified, cloud POS may fail at multiple stores during waves, delaying store go-lives past Sept 30.* Response: **mitigate** — mandatory per-store pre-check gate before a store enters a wave; pre-order upgrades; sequence failures late. Owner: Network Lead.
- *Because POS transaction success is 99.4% vs. a 99.9% target, defect rates at scale could overwhelm hypercare during high-volume waves, hurting store operations and adoption.* Response: **mitigate** — root-cause the pilot defects and hit 99.9% for 2 weeks before wave 2; staff hypercare to wave volume. Owner: POS Ops Lead.
- (Accept) *Because the pilot ran 2 weeks late and the deadline is fixed, compressing rollout waves raises the chance of a wave slipping into the holiday freeze.* Response: **mitigate** — parallelize waves, hold a schedule reserve, lock the freeze exclusions. Owner: Program Manager.
Scoring: 2.5 per risk — 1 for a correct cause→risk→effect statement, 1 for a fitting strategy + specific action, 0.5 for a role owner.

### IV‑4 — Resourcing conflict + communication (4)
Model: The hard POS deadline plus the pilot slip means POS keeps priority; do **not** pull the POS team wholesale. Instead: quantify what moving people would cost the POS date (it likely breaks it), protect a **minimum e-commerce capacity floor** so increments 4–5 still progress, and set an explicit decision that after the last rollout wave the freed POS capacity shifts to e-commerce. Communicate to the merchandising VP by: showing the schedule math (not just saying "no"), giving them the capacity-floor commitment in writing and a steering-committee review of e-commerce progress, and framing it as sequencing ("e-commerce gets the surge right after the last store goes live"), not deprioritization. Lead with **confronting/problem-solving**, not forcing. Scoring: 2 for a defensible resourcing decision that respects the hard date and protects some e-comm capacity; 2 for a communication approach that uses evidence + a concrete commitment to keep the VP engaged.

---

## Exam scoring summary

| Section | Points |
|---|---:|
| I — MC (Q1–16) | 24 |
| I — Short answer (Q17–18) | 6 |
| II — Problem A (decision tree) | 10 |
| II — Problem B (Agile metrics) | 10 |
| II — Problem C (EVM) | 10 |
| III — Two essays | 20 |
| IV — Integrative scenario | 20 |
| **Total** | **100** |

### Norming notes
- Section IV rewards synthesis. A student who gives a defensible gate call with owned conditions and a coherent funding recommendation should score well even if IV-3's risk statements are slightly loose.
- Common errors: Problem B students who forget velocity is relative and treat 26 vs 40 as comparable; Problem C students inverting CPI or picking the wrong EAC formula; IV-1 answers that "kill" the program without engaging the fixed deadline / retired PCI risk.
- Weight Section I lightly in curve discussions — it is the floor, not the differentiator.
