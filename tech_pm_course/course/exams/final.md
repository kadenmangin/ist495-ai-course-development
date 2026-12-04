# Final Exam

**ETI 3XX: Technology Project Management**

| | |
|---|---|
| **Administered** | Finals week |
| **Time** | 110 minutes |
| **Points** | 100 |
| **Coverage** | Cumulative. ~35% Weeks 1–7, ~65% Weeks 8–14 (risk, Agile/Scrum, Kanban, scaling/hybrid, stakeholders/communications, quality/resources/procurement, monitoring/closure/ethics). |
| **Allowed** | Two double-sided pages of notes; a standalone calculator. No phones, laptops, or smartwatches. Bring your annotated knowledge-area × process-group grid. |
| **Format** | Section I MC / short answer (30) · Section II quantitative (30) · Section III short essay — 2 of 3 (20) · Section IV integrative scenario (20) |

Show your work on all quantitative items. Round money to the nearest dollar, indices to two decimals.

---

## Section I — Multiple Choice & Short Answer (30 points)

*Q1–Q16 multiple choice, 1.5 pts each (24 pts). Q17–Q18 short answer, 3 pts each (6 pts).*

**1.** Executive sponsorship is repeatedly identified as the top predictor of IT project success mainly because the sponsor:
- A. Writes the code review standards
- B. Provides funding, priority, and organizational air-cover for decisions the PM cannot make alone
- C. Runs the daily standup
- D. Owns the risk register

**2.** A risk differs from an issue in that a risk:
- A. Is always negative
- B. Has already occurred
- C. Is a future, uncertain event
- D. Does not need an owner

**3.** Using probability × impact with calibrated scales to rank risks quickly is:
- A. Quantitative risk analysis
- B. Qualitative risk analysis
- C. Monte Carlo simulation
- D. A decision tree

**4.** Expected monetary value of a threat with probability 0.3 and impact −$200,000 is:
- A. −$60,000
- B. −$200,000
- C. +$60,000
- D. −$666,667

**5.** "Transfer" as a threat response:
- A. Eliminates the risk entirely
- B. Shifts impact and ownership to a third party for a premium, leaving residual and possible secondary risk
- C. Is only used for opportunities
- D. Means adding contingency reserve

**6.** In a Monte Carlo cost result, the **P80** value is:
- A. The most likely single cost
- B. The cost at or below which 80% of simulated outcomes fall
- C. 80% of the budget
- D. The probability the project fails

**7.** The three pillars of empirical process control (Scrum) are:
- A. Roles, events, artifacts
- B. Transparency, inspection, adaptation
- C. Plan, do, check
- D. Scope, schedule, cost

**8.** Which is the commitment associated with the **Increment**?
- A. The Product Goal
- B. The Sprint Goal
- C. The Definition of Done
- D. The release plan

**9.** Story points are:
- A. Hours of work
- B. A relative measure of size/effort/complexity/uncertainty
- C. A priority ranking
- D. A defect count

**10.** Little's Law implies that, holding throughput roughly constant, reducing work-in-progress:
- A. Increases cycle time
- B. Has no effect on cycle time
- C. Reduces cycle time roughly proportionally
- D. Reduces quality

**11.** "Water-Scrum-fall" is:
- A. A defect-tracking method
- B. A hybrid pattern with predictive front and back ends and an Agile build in the middle
- C. A scaling framework competing with SAFe
- D. Scrum without a Product Owner

**12.** On a power–interest grid, a high-power / low-interest stakeholder should be:
- A. Managed closely
- B. Kept satisfied
- C. Kept informed
- D. Monitored only

**13.** The salience model classifies stakeholders by:
- A. Probability, impact, urgency
- B. Power, legitimacy, urgency
- C. Cost, schedule, scope
- D. Skill, availability, location

**14.** Which contract type places the **most** cost risk on the **buyer**?
- A. Firm fixed price (FFP)
- B. Fixed price incentive fee (FPIF)
- C. Cost plus fixed fee (CPFF)
- D. Time and materials with a not-to-exceed cap

**15.** In cost-of-quality terms, a defect found by the customer in production is:
- A. A prevention cost
- B. An appraisal cost
- C. An internal failure cost
- D. An external failure cost — typically the most expensive

**16.** A phase gate (kill point) exists so that governance can:
- A. Assign story points
- B. Decide go / conditions / hold / kill based on whether the business case still holds and deliverables/risks are acceptable
- C. Replace the project manager
- D. Approve the Definition of Done

**17. (Short answer, 3 pts.)** Define **residual risk** and **secondary risk**, and give one example of a secondary risk created by transferring a risk via a firm fixed-price contract.

**18. (Short answer, 3 pts.)** Explain why **benefits realization** must be owned by someone outside the project team, and name who would own the "faster finance close" benefit at Summit Outdoors and roughly when it would be measured.

---

## Section II — Quantitative Problems (30 points)

### Problem A — Decision tree (10 points)

A program faces a data-corruption risk. **Without mitigation:** probability of corruption at cutover is **0.4**; impact if it occurs is **$250,000** (re-load + rework).
**With a $30,000 mitigation now:** probability drops to **0.1** and impact (if it still occurs) drops to **$100,000**.

**A1 (6).** Compute the EMV of each choice (do nothing vs. mitigate). Show the chance-node math.
**A2 (2).** Which choice do you make, and what is the expected value of making it versus the alternative?
**A3 (2).** State one residual risk and one secondary risk of the mitigation.

### Problem B — Agile metrics (10 points)

A team's accepted-work velocities for its last five Sprints are **26, 22, 30, 28, 24** points. The remaining release backlog is **135** points. Sprints are 2 weeks.

**B1 (3).** Compute the average velocity and use it to forecast the number of **Sprints** and **calendar weeks** to finish the backlog.
**B2 (3).** The Product Owner adds a 20-point feature mid-release. Recompute the Sprint forecast and describe how this would appear on a **release burnup** chart.
**B3 (4).** The team's manager proposes setting next quarter's velocity target at 35 and comparing the team to another team that "does 40." Give two specific reasons this misuses velocity.

### Problem C — Earned Value refresher (10 points)

Status date: end of Month 6. **BAC = $1,000,000.** `PV = $520,000` · `EV = $455,000` · `AC = $520,000`.

**C1 (5).** Compute CV, SV, CPI, SPI.
**C2 (3).** Compute EAC (assume CPI continues) and VAC.
**C3 (2).** Compute TCPI-to-BAC and state whether hitting BAC is credible.

---

## Section III — Short Essay (20 points; answer TWO of three, 10 each)

Mark which two you are answering. 200–300 words each. Graded on concept correctness (5), application to specifics (3), clarity (2).

**S1 — Choosing an approach.** For each of these Summit workstreams, recommend predictive, Scrum, or Kanban and justify with the decision factors: (a) migrating 41,000 SKUs into the data warehouse; (b) the 24×7 go-live command center handling incidents during rollout; (c) the customer-facing e-commerce feature backlog. Then explain the one program-level coordination mechanism a hybrid of these needs most.

**S2 — Stakeholder strategy.** The VP Merchandising is a high-power stakeholder who believes the program will starve e-commerce to protect the POS deadline, and is currently "resistant." Lay out a plan to move them to "supportive": their likely reasons, three specific moves (using engagement-level and salience concepts), and which Thomas–Kilmann conflict mode you would lead with if a real scope fight breaks out, and why.

**S3 — Procurement and risk allocation.** Summit must contract a vendor to survey and upgrade store networks at up to 20 sites where the scope (which sites, how much work) is genuinely uncertain until testing is done. Compare using a firm fixed-price contract versus a time-and-materials contract with a not-to-exceed cap. Explain which you would choose, the risk-allocation principle behind it, and one secondary risk your choice creates.

---

## Section IV — Integrative Scenario (20 points)

**The pilot gate.** Summit's Store Systems Modernization program has completed its 8-store pilot. Results:

- All 8 pilot stores are live on the new POS. POS transaction success rate: **99.4%** (target 99.9%). Two Severity-1 defects during hypercare, both fixed within SLA.
- The **rural-bandwidth risk materialized at 2 of the 8 pilot stores**, requiring on-site network upgrades; extrapolated to the full rollout, an estimated **15–20 stores** will need upgrades (~$450K, not in the current budget).
- Schedule: the pilot finished **2 weeks late**. The hard POS deadline is still ~5 months out.
- Cost: pilot-phase CPI **0.93**; extrapolated program EAC is **~8% over** the $6.2M baseline.
- E-commerce: **3 of 5** planned increments shipped; the data-warehouse e-commerce feed is **not** live.
- The sponsor is still committed. The POS vendor's end-of-support date has not moved.

**Answer all four parts.**

**IV‑1 (6).** Make a **gate recommendation**: go / go-with-conditions / hold / kill. Justify it against: business case still valid?, deliverables acceptable?, residual risk acceptable?, schedule feasible? If "go-with-conditions," list at least four specific conditions with an owner for each.

**IV‑2 (5).** The bandwidth cost (~$450K) is not funded. Describe the options you would bring to the steering committee (at least three), including the reserve/change-control mechanism for each, and your recommendation.

**IV‑3 (5).** Identify the **two most urgent risks** going into the rollout given these results, write each as cause → risk → effect, and give a specific response strategy and owner for each.

**IV‑4 (4).** Two of the five e-commerce increments are behind. The merchandising VP wants team members moved from POS to e-commerce. Given the hard POS deadline, how do you respond — and how do you communicate the decision to the merchandising VP so they stay engaged rather than resistant?

---

*End of exam. Confirm your name is on every page, your quantitative work is shown, and you have marked which two Section III essays you answered.*
