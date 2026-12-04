# Week 9 — Risk Management II: Quantitative Analysis and Responses

**Reading:** Schwalbe 9e, Chapter 11, §11.5–11.7
**Advances course objectives:** 6 (quantitative analysis and response planning)

## Week-level learning objectives
By the end of this week a student can:
1. Compute expected monetary value (EMV) for a risk and for a set of risks, and use it to size contingency reserve.
2. Build and solve a decision tree, including the value of a mitigating investment.
3. Explain how Monte Carlo simulation produces a cost/schedule distribution and read its outputs (P50, P80, S-curve, tornado/sensitivity).
4. Select response strategies for threats (avoid, transfer, mitigate, escalate, accept) and opportunities (exploit, share, enhance, escalate, accept), and identify residual and secondary risks.
5. Distinguish contingency reserve from management reserve and connect reserves to analysis outputs.
6. Describe risk monitoring: reassessment, audits, reserve analysis, and tracking of triggers.

---

## Slide outline with speaker notes

### 1. When to go quantitative
- Only for the risks that survived qualitative triage (the reds and a few ambers) and where a number changes a decision (how much reserve, whether to buy insurance, whether to pay for a mitigation).
- Small/simple projects may skip formal quantitative analysis entirely — say so; it's a legitimate tailoring choice.

### 2. Expected monetary value (EMV)
- `EMV of a risk = probability × monetary impact`. Convention: threats negative, opportunities positive.
- **Contingency reserve (first cut)** = Σ EMV of identified risks (plus adjustments for correlation and for risks whose impact is non-linear). It funds the risks you *know about*.
- Worked: R1 (bandwidth) P 0.6 × −$400K = −$240K. R2 (SKU dupes) P 0.5 × −$60K = −$30K. R3 (expedited cert) P 0.4 × +$50K value = +$20K. Net EMV = −$250K → propose ~$250K contingency for these three, refined by the simulation.
- Caveats to teach: EMV assumes you run the project "many times"; for a one-shot low-probability/high-impact risk, EMV understates the tail — that's what Monte Carlo and management reserve are for.

### 3. Decision trees
- Use when a choice now (invest in mitigation? build vs. buy? two vendors?) interacts with uncertain outcomes.
- Nodes: **decision** (square), **chance** (circle), **end** (triangle). Roll back right-to-left: at chance nodes take the EMV; at decision nodes take the best EMV branch.
- Worked example (below) — the classic "pay for mitigation or not."

### 4. Three-point models feed simulation
- For each uncertain cost or duration, express O / M / P and a distribution shape:
  - **Triangular** — simple, only needs the three points.
  - **PERT/Beta** — weights the most-likely more heavily; smoother.
- These per-line-item distributions are the **inputs** to Monte Carlo.

### 5. Monte Carlo simulation — the concept
- The computer samples every uncertain input from its distribution, sums the model (e.g., total cost, or the schedule via the network), and records the result. Repeat 10,000–100,000 times.
- **Outputs:**
  - A **distribution / histogram** of total cost (or finish date).
  - **Percentiles:** P50 (median), **P80 / P90** (the "commit" number — "we're 80% confident of finishing at or under $6.6M / by March 14").
  - A cumulative **S-curve** for reading any confidence level.
  - **Contingency** = P80 − deterministic estimate (or whatever confidence the org commits at).
  - **Sensitivity / tornado chart** — which inputs drive most of the output variance (where to spend risk-reduction effort).
  - **Criticality index** (schedule) — the % of iterations in which each activity was on the critical path; reveals paths that are "sometimes critical."
- Limits: garbage distributions in → confident-looking garbage out; correlation between inputs is often ignored and matters (if labor rate is high, overtime is probably also high); it models the risks you *entered*.

### 6. Response strategies — threats
- **Avoid** — eliminate the cause / change the plan so the risk can't occur (drop the risky feature; choose a proven vendor). Zero probability, possibly at a cost.
- **Transfer** — shift ownership and impact to a third party (fixed-price contract, warranty, insurance, cloud SLA with penalties). You pay a premium; residual risk remains (the vendor can still fail).
- **Mitigate** — reduce probability and/or impact (profile the legacy DB early; add a bandwidth pre-check; stage a rollback). The default for most reds.
- **Escalate** — it's outside the project's authority; hand it to the program/portfolio with a clear owner. (After escalation it's not tracked in the project register.)
- **Accept** — active (set contingency, define a trigger and fallback) or passive (document, do nothing now).

### 7. Response strategies — opportunities
- **Exploit** — make sure it happens (assign your best people to capture it; formally request the expedited cert lane).
- **Share** — partner with someone better positioned to capture it (joint venture, incentive-shared contract).
- **Enhance** — increase probability and/or positive impact (start cert paperwork now to qualify for the fast lane).
- **Escalate** / **Accept** — as with threats.

### 8. Residual, secondary, and the register update
- **Residual risk** — what's left after the response (bandwidth pre-check still leaves some rural sites failing).
- **Secondary risk** — a new risk *created by* the response (fixed-price contract → vendor cuts corners on quality).
- Update each register entry: chosen strategy, specific actions, owner, cost/effort, revised probability/impact, residual + secondary risks, new triggers, contingency plan, fallback plan.

### 9. Reserves, recapped and connected
- **Contingency reserve** — for identified ("known-unknown") risks; sized from EMV / simulation; **inside** the cost and schedule baselines; the PM can spend it against its risks.
- **Management reserve** — for unidentified ("unknown-unknown") risk and overall project uncertainty; **outside** the baseline; needs sponsor/management approval to release; often a % informed by the simulation's spread and the project's novelty.

### 10. Implement responses and monitor risk
- **Implement risk responses** is an *executing* process — the agreed actions actually get done (people forget this; a register full of unexecuted plans is theater).
- **Monitor risks** (controlling): reassess and re-score, identify new risks, run **risk audits** (is the process working?), do **reserve analysis** (is remaining reserve enough for remaining risk?), track **trigger conditions**, review the watchlist. Cadence set in the risk management plan; always at phase gates.

### 11. Lab 03 and Lab 04 preview
- **Lab 03 (EVM Tracker):** ingest project status data, compute the full EVM metric set and forecasts, and emit a status report; includes reserve tracking. Ties Weeks 7 and 9 together.
- **Lab 04 (Monte Carlo Risk Simulation):** given per-line-item O/M/P distributions, simulate total project cost, output P50/P80/P90, the S-curve data, and a tornado (sensitivity) ranking. You will run it and interpret the contingency it implies.

---

## Worked example (do on the board)

**Decision tree: pay for a data-quality mitigation, or not?**

Context: the legacy inventory DB may corrupt the warehouse load (risk R2). If corruption occurs during cutover, the impact is a re-load and reconciliation rework costing **$300,000**. Estimated probability of corruption **without** mitigation: **0.5**.

Option A — **do nothing now.**
- Chance node: 0.5 × (−$300,000) + 0.5 × ($0) = **−$150,000** expected.

Option B — **run a $40,000 data-profiling-and-cleanup sprint now.** It reduces the probability of corruption to **0.1** and, if corruption still occurs, reduces the impact to **$120,000** (smaller, better-understood fix).
- Cost of mitigation: −$40,000 (certain).
- Chance node after mitigation: 0.1 × (−$120,000) + 0.9 × ($0) = −$12,000.
- Total for Option B: −$40,000 + (−$12,000) = **−$52,000** expected.

Roll back the decision node: choose the branch with the higher (less negative) EMV → **Option B (−$52,000) beats Option A (−$150,000).** The mitigation is worth roughly **$98,000** of expected value; do it.

Then note residual risk (10% chance of a $120K hit remains → keep ~$12K contingency against R2) and a possible secondary risk (the cleanup sprint pulls the data engineer off the warehouse build for two weeks — add that to the schedule risk list).

---

## In-class exercise (15 min, graded as in-class engagement)

Part 1 (EMV): groups get 6 Summit risks with P and impact; compute each EMV, sum for a contingency recommendation, and flag any risk where EMV feels like an understatement (low-P/high-impact tail).

Part 2 (responses): for the top two, pick a threat strategy (avoid/transfer/mitigate/accept), name one concrete action, and state the residual and any secondary risk. One group is assigned the opportunity (R3) and must use exploit/enhance/share language.

Report out; class checks that "mitigate" actions actually change P or impact (not just "monitor it").

---

## Discussion prompts

- **(Graded Canvas post #8, due before Week 10.)** Transfer moves impact to a third party but creates secondary risk. In ~200 words, give an example (any domain) where "we outsourced the risk" quietly created a worse problem. What secondary risk was missed? Reply to one classmate.
- In class: "Monte Carlo gives a P80 number. How do you explain 'P80' to a sponsor who wants 'the' cost?"
- In class: "When is 'passive accept' a responsible choice and not just laziness?"

---

## Key terms
expected monetary value (EMV) · contingency reserve sizing · decision tree (decision / chance / end nodes; roll-back) · triangular vs. PERT distribution · Monte Carlo simulation · iteration · output distribution / histogram · percentile (P50 / P80 / P90) · confidence S-curve · sensitivity / tornado chart · criticality index · threat responses (avoid, transfer, mitigate, escalate, accept) · opportunity responses (exploit, share, enhance, escalate, accept) · active vs. passive acceptance · residual risk · secondary risk · fallback plan · trigger condition · implement risk responses · monitor risks · risk audit · reserve analysis · contingency vs. management reserve

## Common misconceptions to preempt
- *"EMV is what the risk will cost."* It's a probability-weighted average across many hypothetical runs; a single project either takes the hit or doesn't. Use it for reserve sizing and comparison, not as a prediction.
- *"Mitigation means keeping an eye on it."* Mitigation must actually lower probability or impact; "monitor" alone is acceptance.
- *"Transfer removes the risk."* It moves impact and ownership for a premium and leaves residual + secondary risk.
- *"Monte Carlo is objective."* It's only as good as the input distributions and correlations you supply.
- *"Contingency and management reserve are the same pot."* Contingency (known risks) is in the baseline and PM-controlled; management reserve (unknowns) is outside it and needs approval.

## Looking ahead
Weeks 10–11 shift to adaptive delivery: the Agile mindset, the Scrum framework end to end, estimation and metrics (velocity, burndown/burnup), then Kanban, scaling, and hybrid approaches for integration work. Assignment 4 (Risk Register & Analysis) is due at the start of Week 10.
