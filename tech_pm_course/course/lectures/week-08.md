# Week 8 — Midterm; Risk Management I: Planning, Identification, Qualitative Analysis

**Reading:** Schwalbe 9e, Chapter 11, §11.1–11.4
**Advances course objectives:** 6 (identify, analyze, respond to risk)
**Structure:** Meeting 1 = midterm exam (Weeks 1–7). Meeting 2 = risk lecture below.

## Week-level learning objectives
By the end of this week a student can:
1. Define project risk and distinguish threats from opportunities; distinguish risk from an issue and from uncertainty.
2. Explain risk appetite, tolerance, and threshold, and how stakeholder risk attitude shapes the plan.
3. Produce a risk management plan (roles, categories/RBS, definitions of probability and impact, cadence).
4. Apply at least four risk-identification techniques and write well-formed risk statements (cause → risk → effect).
5. Perform qualitative risk analysis with a probability–impact matrix and produce a ranked risk register.
6. Explain data quality assessment and why qualitative analysis precedes quantitative.

---

## Part A — Midterm (Meeting 1)

- Covers Weeks 1–7. Closed book, one double-sided page of notes, standalone calculator.
- Format: ~40% multiple choice / short answer (concepts from Wks 1–4, plus risk-free definitions), ~35% quantitative (CPM forward/backward pass, float, critical path; least-cost crashing reasoning; EVM computation and interpretation), ~25% short scenario/essay (charter quality, change control, life-cycle choice, EVM narrative).
- Bring: pencil, calculator. No phones/laptops/smartwatches.
- The exam file and its solutions are in `exams/`.

---

## Part B — Risk Management I (Meeting 2)

### 1. What risk is
- **Project risk** — an uncertain event or condition that, if it occurs, has a positive or negative effect on one or more objectives (scope, schedule, cost, quality).
- **Threat** (negative) vs. **opportunity** (positive). Yes, you manage opportunities too — "the acquirer offers an expedited certification lane" is a risk you'd want to *exploit*.
- **Risk vs. issue:** a risk hasn't happened yet (probability < 100%); an issue is happening now. Risks graduate to issues when they occur (or to nothing when the window passes).
- **Individual risks** (specific events) vs. **overall project risk** (the aggregate uncertainty of the whole endeavor).
- **Known risks** (identified, can be planned) vs. **unknown risks** (can't be identified in advance — covered by management reserve and resilience, not a line item).

### 2. Risk attitude — the human layer
- **Risk appetite** — how much uncertainty an org will take on in pursuit of reward (high-level, strategic).
- **Risk tolerance** — the measurable amount/variation around objectives it will accept.
- **Risk threshold** — the level of exposure above which action is required, below which it's accepted. This is what you actually operationalize.
- Utility theory in one line: the same $100K loss "hurts" differently depending on who's bearing it and how close they are to a limit. A CFO near a covenant is risk-averse about cost; a VP chasing a market window is risk-seeking about schedule. Know your stakeholders' attitudes before you present risks.

### 3. Plan risk management — the rules of the game
Contents of a risk management plan:
- **Methodology** — approaches, tools, data sources.
- **Roles and responsibilities** — who owns the process, who owns each risk (every risk needs a single named owner).
- **Budget and timing** — cost of risk activities; how often you re-assess (e.g., weekly register review, full re-analysis at each phase gate).
- **Risk categories** — a **risk breakdown structure (RBS)**: e.g., Technical (integration, data quality, performance), External (vendor, regulatory, market), Organizational (funding, priorities, resources), Project Management (estimating, planning, communication).
- **Definitions of probability and impact** — a calibrated scale so "high" means the same thing to everyone (see §5).
- **Probability–impact matrix** definition and the thresholds for red/amber/green.
- **Stakeholder risk appetite** captured explicitly.

### 4. Identify risks — techniques
- **Brainstorming / workshops** — broad, fast; structure it with the RBS so you don't just list technical risks.
- **Checklists** — from past projects and industry lists (e.g., common data-migration risks). Fast, but bounded by the list.
- **Interviews / expert judgment** — get the network engineer's private worries.
- **Assumptions and constraints analysis** — every assumption in the charter/plan is a candidate risk if it's wrong ("assume store bandwidth is sufficient" → risk: "insufficient bandwidth at rural stores").
- **SWOT** — strengths/weaknesses (internal) → opportunities/threats.
- **Root-cause analysis, cause-and-effect (Ishikawa) diagrams** — work backward from a feared outcome.
- **Document analysis, prompt lists (PESTLE, TECOP), Delphi** — additional structured prompts.
- Output: the **risk register** — start it now, grow it forever.

### 5. Writing a good risk statement
- Weak: "Data migration might fail."
- Strong (cause → risk → effect): *"**Because** the legacy inventory database has no enforced SKU uniqueness (cause), **there is a risk that** duplicate SKUs corrupt the warehouse load (event), **which would** delay reconciliation reporting and require a re-load (effect on schedule and cost)."*
- Each register entry: ID, category (RBS), risk statement, probability, impact(s) by objective, score, proximity (when), owner, current status, trigger conditions, planned response (added in Week 9), residual/secondary risk.

### 6. Qualitative risk analysis — the probability–impact matrix
- **Purpose:** rank risks quickly to decide which get quantitative analysis and near-term response. Cheap, fast, subjective-but-calibrated.
- **Calibrated scales (example):**

| Level | Probability | Cost impact | Schedule impact |
|---|---|---|---|
| Very low (0.1) | <10% | <$25K | <1 week |
| Low (0.3) | 10–30% | $25–100K | 1–2 weeks |
| Moderate (0.5) | 30–50% | $100–300K | 2–4 weeks |
| High (0.7) | 50–70% | $300K–$1M | 1–2 months |
| Very high (0.9) | >70% | >$1M | >2 months |

- **Score** = probability × impact (using the numeric level values), computed per objective; take the max or a weighted blend across objectives.
- **P–I matrix:** plot each risk; define zones — e.g., score ≥ 0.35 red (needs response + quantitative analysis), 0.10–0.35 amber (response planned, watch), < 0.10 green (watchlist).
- **Data quality assessment** — how reliable is the data behind each rating? Rank low-confidence-but-high-score risks for better data before acting.
- **Risk categorization** — group by RBS branch or by affected WBS area to see concentrations ("most of our red risk is in data integration").
- **Risk urgency / proximity** — a moderate risk that could trigger next week outranks a high risk a year out for *attention*.
- Output: a **prioritized risk register**, a **watchlist** of low risks, and a short **risk report** on overall project risk.

### 7. Why qualitative first
- Quantitative analysis (EMV, Monte Carlo — Week 9) is expensive and needs decent numbers. Qualitative triage tells you *which* 8–12 risks are worth that effort. Running Monte Carlo on 200 unranked risks is waste.

### 8. Common failure modes
- Register written once at kickoff, never revisited (it's a living document).
- All risks "medium" (uncalibrated scale, no courage).
- No named owner (so nobody watches the trigger).
- Only threats, no opportunities.
- Confusing risks with issues, or listing causes as risks.

---

## Worked example (do on the board)

Three Summit risks, rate and rank them with the scales above (cost + schedule; take the higher score):

| # | Risk statement (cause → event → effect) | P | Cost impact | Sched impact | Score | Zone |
|---|---|---|---|---|---|---|
| R1 | Because rural-store bandwidth is unverified, cloud POS may exceed latency limits, forcing on-site network upgrades → +$400K, +3 wks | 0.7 | 0.7 ($300K–1M) | 0.5 (2–4 wks) | max(0.49, 0.35) = **0.49** | Red |
| R2 | Because the legacy DB lacks SKU uniqueness, duplicate SKUs may corrupt the warehouse load → re-load, +$60K, +2 wks | 0.5 | 0.3 ($25–100K) | 0.3 (1–2 wks) | max(0.15, 0.15) = **0.15** | Amber |
| R3 | Because the acquirer offers an expedited certification lane (opportunity), certification could finish 2 weeks early → schedule relief | 0.4 | — | 0.5 (2–4 wks, positive) | **0.20** (opportunity) | Amber (exploit) |

Discussion points:
- R1 goes to quantitative analysis next week (big, likely, red).
- R2 gets a response plan and a data-quality action ("profile the legacy DB this sprint to firm up probability").
- R3 is an *opportunity* — same matrix, different response family (exploit/enhance). Students often forget to log these.
- Proximity check: if R1's trigger (bandwidth test results) lands in three weeks, it's also the most *urgent*.

---

## In-class exercise (15 min, graded as in-class engagement)

Groups take one RBS branch (Technical / External / Organizational / Project-Management) and, in 10 minutes, identify **five** Summit risks in that branch using assumptions analysis + a checklist (provided). Write each as cause → event → effect, rate P and impact with the class scales, and mark the zone. Each group reports its top-scored risk; class watches for mislabeled causes/issues.

---

## Discussion prompts

- **(No graded Canvas post this week — midterm week.)**
- In class: "Your sponsor is schedule-seeking and cost-averse. You have one big schedule risk and one big cost risk of equal score. How does the sponsor's attitude change how you present them?"
- In class: "Is 'a key developer might quit' a risk, an issue, or an assumption? What would make it each of those?"

---

## Key terms
project risk · threat vs. opportunity · risk vs. issue vs. assumption · individual vs. overall project risk · known vs. unknown risk · risk appetite / tolerance / threshold · risk attitude · utility theory · risk management plan · risk breakdown structure (RBS) · risk register · risk identification (brainstorming, checklist, interview, assumptions analysis, SWOT, root-cause, prompt list, Delphi) · cause–risk–effect statement · qualitative risk analysis · probability–impact matrix · risk score · data quality assessment · risk categorization · risk urgency / proximity · watchlist · risk report

## Common misconceptions to preempt
- *"Risk management is about avoiding bad things."* It's about managing uncertainty in both directions — opportunities count.
- *"A risk and an issue are the same."* A risk is future and uncertain; an issue is present and real. Track them in different logs.
- *"The register is a kickoff deliverable."* It's a living artifact reviewed every status cycle and re-analyzed at gates.
- *"Score everything, then act on the top scores."* Weight *urgency/proximity* too — a soon-triggering medium can outrank a distant high for attention.
- *"Qualitative analysis is just guessing."* With calibrated, pre-agreed scales it's fast structured triage — and it's what makes quantitative analysis affordable.

## Looking ahead
Week 9: quantitative risk analysis — expected monetary value, decision trees, three-point cost/schedule models, and Monte Carlo simulation — then response strategies for threats and opportunities, reserves, and risk monitoring. Lab 03 (Earned Value Management Tracker) is assigned this week; Lab 04 (Monte Carlo Risk Simulation) follows in Week 11.
