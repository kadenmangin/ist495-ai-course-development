# Week 7 — Cost Management and Earned Value Management

**Reading:** Schwalbe 9e, Chapter 7
**Advances course objectives:** 5 (estimate cost, set a baseline, use EVM)

## Week-level learning objectives
By the end of this week a student can:
1. Distinguish cost types (direct/indirect, fixed/variable, sunk) and cost estimate classes (rough order of magnitude vs. definitive).
2. Build a time-phased cost baseline (S-curve) from the WBS and schedule, and distinguish contingency reserve from management reserve.
3. Compute the three EVM inputs — planned value (PV), earned value (EV), actual cost (AC).
4. Compute and interpret cost variance, schedule variance, CPI, and SPI.
5. Forecast estimate at completion (EAC) under different assumptions, plus ETC, VAC, and TCPI.
6. Read an EVM dashboard and recommend an action.

---

## Slide outline with speaker notes

### 1. Why cost and schedule belong together
- Managed separately, "we've spent 55% of the budget" tells you nothing about whether you're getting your money's worth. EVM combines scope, schedule, and cost into one performance picture.
- The trick EVM pulls off: express **physical progress in dollars** so it's comparable to spend.

### 2. Cost concepts (quick)
- **Direct** (this project's staff, hardware) vs. **indirect / overhead** (shared services, facilities allocated in).
- **Fixed** (server purchase) vs. **variable** (per-store install labor).
- **Sunk cost** — already spent, unrecoverable; must not drive future decisions (name the fallacy explicitly).
- **Life-cycle costing** — count operations and support after go-live, not just build. Cheapest to build ≠ cheapest to own.
- **Estimate classes:** Rough Order of Magnitude (ROM, ~−25% to +75%, early) → Budgetary → **Definitive** (~−5% to +10%, after detailed planning). Report the class with the number.

### 3. Estimating and budgeting
- Estimate methods carry over from scheduling: analogous, parametric, bottom-up (most accurate, from the WBS), three-point for uncertain items.
- **Determine budget** = aggregate work-package cost estimates → **control accounts** → project total; add **contingency reserve** for identified risks (inside the cost baseline); add **management reserve** for unknown-unknowns (outside the baseline, needs approval to use).
- **Cost baseline** = time-phased budget (spend plan by period), **excluding** management reserve. Plotted cumulatively it's the **S-curve** (slow start, steep middle, tapering end).
- **BAC (budget at completion)** = the total cost baseline.

### 4. The three EVM inputs (learn these cold)
At any status date:
- **PV — planned value** = the budgeted cost of the work **scheduled** to be done by now. (a.k.a. BCWS.) Comes off the cost baseline.
- **EV — earned value** = the budgeted cost of the work **actually completed** by now. (a.k.a. BCWP.) = `Σ (budget of completed work)`; for partially done work use an agreed rule (0/100, 50/50, or % complete).
- **AC — actual cost** = what you **actually spent** to do that completed work. (a.k.a. ACWP.) From the accounting system.
- Mnemonic: **PV = plan, EV = did, AC = paid.**

### 5. Variances and indices
- **Cost Variance** `CV = EV − AC`. Negative = over cost. ("Did we get $X of value for our spend?")
- **Schedule Variance** `SV = EV − PV`. Negative = behind schedule (in dollars). Note SV is $0 at project end by construction — it's a mid-flight metric.
- **Cost Performance Index** `CPI = EV / AC`. `< 1` = over cost; `1.0` = on; `> 1` = under. "For every $1 spent we earned $CPI of value."
- **Schedule Performance Index** `SPI = EV / PV`. `< 1` = behind; `> 1` = ahead.
- Reading combos:
  - CPI < 1 and SPI < 1 → over budget **and** behind (the dangerous quadrant).
  - CPI > 1 and SPI < 1 → under budget but behind (maybe understaffed).
  - CPI < 1 and SPI > 1 → ahead but burning cash (maybe over-resourced / paying overtime).

### 6. Forecasting
- **EAC — estimate at completion** — projected total cost. Choose the formula by what you believe about the future:
  - **Current variance is atypical** (one-off): `EAC = AC + (BAC − EV)`. Remaining work at planned rate.
  - **Current CPI will continue** (systemic): `EAC = BAC / CPI`.
  - **Both CPI and SPI will continue** (behind *and* over, schedule pressure will keep costing): `EAC = AC + (BAC − EV) / (CPI × SPI)`.
- **ETC — estimate to complete** = `EAC − AC` (expected cost of remaining work).
- **VAC — variance at completion** = `BAC − EAC` (projected total over/under; negative = projected overrun).
- **TCPI — to-complete performance index** — the CPI you must average on remaining work to still hit a target:
  - to hit BAC: `TCPI = (BAC − EV) / (BAC − AC)`
  - to hit EAC: `TCPI = (BAC − EV) / (EAC − AC)`
  - If TCPI is well above 1.0 (say > 1.1) while your CPI is below 1.0, hitting the target is not credible — say so.

### 7. Rules of performance (percent-complete integrity)
- The weak point of EVM is **how EV is claimed**. Padded % complete = fake EV = useless metrics.
- Discipline: define completion rules per work package in the WBS dictionary (0/100 for short tasks, milestone-weighted for longer, avoid subjective % where possible).

### 8. Reading an EVM dashboard (put one on screen)
- Show a project at status date with BAC, PV, EV, AC, and the derived CV, SV, CPI, SPI, EAC, VAC, TCPI.
- Walk the narrative: "We planned $2.0M of work; completed $1.7M of value; paid $2.0M for it. SPI 0.85 (behind), CPI 0.85 (over). If this continues, EAC = BAC/CPI = $7.1M vs. BAC $6.0M — a projected $1.1M overrun. TCPI-to-BAC is 1.19 while we're running 0.85 — not credible. Options: de-scope phase-2 items, add management reserve, or reset the baseline with the sponsor."

### 9. EVM's limits
- Lagging indicator — tells you where you are, not why. Pair it with risk and schedule analysis.
- Needs a real baseline and honest progress data; weak on highly adaptive/Agile work (use release burnup / cost-per-iteration instead, or EVM at the epic level).
- SV in dollars can mislead near the end (a late non-critical task can show negative SV while the critical path is fine) — cross-check with the critical path.

### 10. Assignment 3 and midterm note
- Assignment 3 includes a small EVM status calculation and interpretation on top of the schedule/compression work.
- **Midterm next week** covers Weeks 1–7: expect CPM (forward/backward pass, float, critical path), least-cost crashing reasoning, EVM computation and interpretation, plus concept/scenario questions from Weeks 1–4.

---

## Worked example (do on the board)

Summit POS workstream, status at end of month 4. **BAC = $1,200,000.**

Given:
- **PV** (planned value to date) = **$520,000**
- **EV** (earned value to date) = **$450,000**
- **AC** (actual cost to date) = **$500,000**

Compute:
- `CV = EV − AC = 450,000 − 500,000 = −$50,000` → over cost.
- `SV = EV − PV = 450,000 − 520,000 = −$70,000` → behind schedule.
- `CPI = EV / AC = 450,000 / 500,000 = 0.90` → getting $0.90 of value per $1.
- `SPI = EV / PV = 450,000 / 520,000 = 0.865` → ~86.5% of planned progress.
- **EAC (assume CPI continues)** = `BAC / CPI = 1,200,000 / 0.90 = $1,333,333`.
- **EAC (assume CPI × SPI continues)** = `AC + (BAC − EV) / (CPI × SPI) = 500,000 + (1,200,000 − 450,000) / (0.90 × 0.865) = 500,000 + 750,000 / 0.7785 = 500,000 + 963,391 = $1,463,391`.
- **ETC (CPI case)** = `EAC − AC = 1,333,333 − 500,000 = $833,333`.
- **VAC (CPI case)** = `BAC − EAC = 1,200,000 − 1,333,333 = −$133,333` → projected overrun.
- **TCPI to hit BAC** = `(BAC − EV) / (BAC − AC) = (1,200,000 − 450,000) / (1,200,000 − 500,000) = 750,000 / 700,000 = 1.07`.
  - We're running CPI 0.90 and would need to average 1.07 — a stretch but not absurd; worth a recovery plan.
- **TCPI to hit EAC (CPI case)** = `(1,200,000 − 450,000) / (1,333,333 − 500,000) = 750,000 / 833,333 = 0.90` — consistent, as expected.

Narrative to model for students: *"Month 4: behind and over, both indices ~0.87–0.90. Realistic finish is $1.33M–$1.46M against a $1.20M baseline — an 11–22% overrun. Recovery to $1.20M needs sustained CPI 1.07, which we haven't shown. Recommend: (a) present a de-scope option for the two 'Should-have' POS features, (b) request $150K management reserve, (c) re-baseline if the sponsor accepts the added cost."*

---

## In-class exercise (15 min, graded as in-class engagement)

Each group gets a status snapshot (BAC, PV, EV, AC) for a different Summit workstream. Produce CV, SV, CPI, SPI, EAC (both formulas), VAC, and TCPI-to-BAC, then a two-sentence recommendation. One group deliberately gets a "CPI > 1, SPI < 1" case; another gets "CPI < 1, SPI > 1" — compare how the recommendations differ.

---

## Discussion prompts

- **(Graded Canvas post #7, due before Week 9 — note Week 8 has no post.)** EVM depends on honest "% complete" reporting. In ~200 words: what pressures push people to overstate progress, and what's one practice that would reduce that pressure without micromanaging? Reply to one classmate.
- In class: "If SV is always $0 at the end, why track it at all?"
- In class: "When is it right to formally re-baseline vs. keep reporting a growing negative variance against the original plan?"

---

## Key terms
direct / indirect cost · fixed / variable cost · sunk cost fallacy · life-cycle costing · ROM vs. definitive estimate · control account · contingency reserve vs. management reserve · cost baseline · S-curve · budget at completion (BAC) · planned value (PV / BCWS) · earned value (EV / BCWP) · actual cost (AC / ACWP) · cost variance (CV) · schedule variance (SV) · cost performance index (CPI) · schedule performance index (SPI) · estimate at completion (EAC) · estimate to complete (ETC) · variance at completion (VAC) · to-complete performance index (TCPI) · rules of performance / percent-complete integrity

## Common misconceptions to preempt
- *"Spending 50% of the budget means we're 50% done."* Spend (AC) is not progress (EV). That's the whole reason EVM exists.
- *"Negative schedule variance means the critical path is late."* Not necessarily — SV aggregates all work in dollars; confirm against the critical path.
- *"There's one EAC formula."* Pick the formula that matches your belief about whether current performance is a blip or systemic.
- *"CPI above 1 is always good."* Could mean under-resourced and about to fall behind (check SPI).
- *"EVM works everywhere."* It needs a stable baseline and honest progress; adaptive work needs burnup/cost-per-iteration instead.

## Looking ahead
Week 8 is the **midterm** (Weeks 1–7), then we open **risk management**: risk concepts and attitude, planning, identification techniques, the risk register, and qualitative analysis with the probability–impact matrix. Week 9 continues with quantitative risk analysis (EMV, decision trees, Monte Carlo) and response strategies. Assignment 4 (Risk Register & Analysis) is assigned in Week 8 (Parts A–B after the Week 8 risk lecture, Part C after Week 9) and due at the start of Week 10.
