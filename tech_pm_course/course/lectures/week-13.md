# Week 13 — Quality, Resources, and Procurement for IT Integration

**Reading:** Schwalbe 9e, Chapters 8, 9, and 12
**Advances course objectives:** 9 (plan quality, resources, procurement for integration), with support for 10

## Week-level learning objectives
By the end of this week a student can:
1. Distinguish quality planning, quality assurance, and quality control, and apply core quality tools.
2. Explain the cost of quality (prevention, appraisal, internal failure, external failure) and argue for prevention spend.
3. Describe resource planning and team development, including the Tuckman stages and motivation theory at a working level.
4. Run a make-or-buy analysis and select an appropriate contract type based on risk allocation.
5. Describe the procurement process: SOW, solicitation, source selection, contract administration, and closure.
6. Explain the specific practices that make data migration and cutover succeed in an integration project.

## Slide outline with speaker notes

### 1. Quality: conformance to requirements *and* fitness for use
- **Quality** = the degree to which the project's deliverables meet requirements. **Grade** = a category of feature set (a basic vs. premium POS terminal). Low quality is always a problem; low grade may be acceptable if intended.
- **Prevention over inspection** (Deming, Crosby): build it right rather than test defects out. **Quality is planned in, not inspected in.**
- **Continuous improvement** — PDCA (plan-do-check-act); Kaizen; Six Sigma's DMAIC as the heavyweight version.
- **Customer satisfaction** — conformance + fitness for use; a POS that meets spec but frustrates cashiers is a quality failure.

### 2. Plan quality management
- Outputs: a **quality management plan** (standards, metrics, roles, processes), **quality metrics** (defect density, POS transaction success rate, data-reconciliation match rate, page-load P95, uptime), and **quality checklists**.
- **Cost of quality (COQ):**
  - **Prevention** — training, good design, code standards, environment parity.
  - **Appraisal** — testing, reviews, audits, inspections.
  - **Internal failure** — defects found before the customer (rework, re-test).
  - **External failure** — defects found by the customer (production incidents, emergency fixes, reputation, PCI exposure). By far the most expensive; grows with how late it's caught.
- The argument to a CFO: every $1 of prevention typically saves several $ of failure cost. Under-testing to "save" schedule is borrowing at a very high rate.

### 3. Manage and control quality
- **Manage quality (assurance)** — are we using the right processes, and are they working? Audits, process analysis, design for X. An *executing* process.
- **Control quality** — are the specific deliverables correct? Testing, inspection, measurement against metrics. A *monitoring & controlling* process. Feeds **validate scope** (Week 4).
- **Seven basic quality tools** — cause-and-effect (Ishikawa/fishbone), flowchart, check sheet, Pareto chart (80/20 — fix the vital few defect types first), histogram, control chart (in/out of control, rule of seven, assignable vs. common cause), scatter diagram.
- **Testing levels in an integration context** — unit, integration, system, **UAT**, regression, performance/load, security/PCI, and **data-migration validation** (row counts, control totals, referential integrity, business-rule spot checks), plus **cutover rehearsal**.

### 4. Resource management — people and physical
- **Plan resource management** — roles and responsibilities (RACI), org chart, resource calendars, team charter, recognition plans. **Resource histogram** and leveling carry over from Week 6.
- **Estimate activity resources** — quantity and type per activity; reconcile with availability.
- **Acquire resources** — negotiate with functional managers (matrix reality); pre-assignment; virtual teams; sometimes procurement (contractors).
- **Develop team** — training, team-building, co-location or virtual equivalents, recognition, ground rules. **Tuckman:** *forming → storming → norming → performing → adjourning.* Expect storming when three vendor teams plus internal staff first integrate; don't mistake it for failure.
- **Motivation, briefly and usably:** Maslow (lower needs first — job security during a "system replacement" project is a real concern for store staff); Herzberg (hygiene factors prevent dissatisfaction, motivators drive engagement); McGregor X/Y (your assumptions shape your management); McClelland (achievement/affiliation/power needs differ by person); expectancy theory (effort→performance→reward→value must all hold). Overtime as a motivator fails fast.
- **Manage team** — track performance, give feedback, resolve conflict (Week 12 modes), manage the issue log.
- **Leadership vs. management** — management delivers the plan; leadership sets direction and aligns and motivates people. A PM needs both; the mix shifts by phase (more leadership at kickoff and crises, more management mid-execution).

### 5. Procurement — plan and make-or-buy
- **Make-or-buy** analysis: total cost of ownership (build vs. license/subscribe vs. outsource), core-competency fit, capacity, speed, risk transfer, long-term flexibility, and exit cost/lock-in. Summit buys the POS and e-commerce platforms (not core competencies), builds the warehouse integration (proprietary business logic), and contracts the store network rollout (capacity/speed).
- **Procurement management plan**, **procurement SOW** (precise, complete, so bidders price the same thing), **source selection criteria** (weighted), **bid documents** — RFI (information), **RFP** (solution + price for a complex need), **RFQ / IFB** (price for a well-defined commodity).

### 6. Contract types and risk allocation (know cold)
| Type | Buyer risk | Seller risk | Use when |
|---|---|---|---|
| **Firm Fixed Price (FFP)** | Low | High | Scope is well defined and stable; commodity work |
| **Fixed Price Incentive Fee (FPIF)** | Low–med | Med | Fixed scope + want to incentivize cost/schedule/performance |
| **Fixed Price w/ Economic Price Adjustment (FP-EPA)** | Low–med | Med | Long multi-year deals; hedge inflation/FX |
| **Cost Plus Fixed Fee (CPFF)** | High | Low | Scope uncertain; buyer wants flexibility; fee fixed regardless of cost |
| **Cost Plus Incentive Fee (CPIF)** | Med–high | Low–med | Uncertain scope + incentive to control cost (shared savings/overrun ratio) |
| **Cost Plus Award Fee (CPAF)** | High | Low | Performance is subjective; buyer judges an award-fee pool |
| **Time & Materials (T&M)** | Med (grows if uncapped) | Low | Small or urgent work, staff augmentation; **always negotiate a not-to-exceed cap** |
- Principle: **the party best able to control an uncertainty should bear its risk.** Forcing FFP onto genuinely uncertain scope just buys you padded bids, change orders, and adversarial behavior (a Week 9 secondary risk).

### 7. Conduct, control, and close procurements
- **Conduct** — bidder conferences, proposal evaluation against weighted criteria, negotiation, award.
- **Control** — administer the contract: performance reviews, inspections, payment against milestones/acceptance, **claims administration** (disputed changes), keeping the paper trail. The PM must manage the vendor as actively as the internal team.
- **Close** — verify all work accepted, settle open claims, formal written closure, capture lessons, archive. Contract closure can outlast the technical work.

### 8. Data migration and cutover — the part that sinks integration projects
- **Data migration practices:**
  - **Profile early** — measure the real quality of source data before you commit dates (nulls, duplicates, orphan keys, encoding). (This is the Week 9 decision-tree example.)
  - **Map and transform** — documented field-by-field mapping and business rules; keep an exception log.
  - **Iterate mock migrations** — run the full migration into a test target repeatedly; each run should reduce exceptions and shrink the runtime.
  - **Reconcile** — row counts, financial control totals, referential integrity, sampled business-rule checks; get **business sign-off** on the reconciliation, not just IT's.
  - **Plan the freeze** — a change/entry freeze window on the legacy system; define what "catch-up" data entry looks like.
- **Cutover practices:**
  - **Cutover runbook** — every step, owner, start/finish time, dependency, go/no-go checkpoints; rehearsed at least once end to end.
  - **Go/No-Go criteria** — objective, agreed in advance, with named decision-makers.
  - **Rollback plan** — tested, with a point of no return clearly marked and a decision deadline before it.
  - **Hypercare** — elevated support for a defined period post-go-live (command center, faster SLAs, daily defect triage, exit criteria to return to normal ops).
  - **Big-bang vs. phased vs. parallel-run** cutover — trade-offs in risk, cost, and duration; Summit does a **pilot (8 stores) then phased waves**, with the warehouse feeds cut incrementally.

## Worked example (do on the board)

**Make-or-buy + contract choice for Summit's store network rollout.**

Scope: survey, upgrade, and certify network readiness at 120 stores in 10 months. Internal network team = 4 people (already fully committed to core infrastructure).

Make-or-buy:
- **Make:** would need ~10 additional field techs Summit doesn't have and won't need after; hiring/ramp ≈ 3 months → misses the window. Reject.
- **Buy:** national field-services vendors can field 20+ techs immediately. Choose **buy** on *capacity + speed*; network *design standards* stay in-house (core competency, and needed for support).

Contract choice:
- The **per-site work is well-defined and repeatable** after the first 8 pilot sites establish the standard → **Firm Fixed Price per site** for the 112 rollout sites.
- The **8 pilot sites carry design uncertainty** (you're still finalizing the standard) → run those as **T&M with a not-to-exceed cap**, then lock FFP.
- Add an **FPIF-style schedule incentive** on the rollout: bonus for finishing waves early, liquidated damages for late sites that push store go-lives.
- Risk allocation check: the vendor controls crew productivity and logistics (they bear that under FFP); Summit controls the design standard and site access (Summit bears delays from those, handled via change requests). Aligned.

## In-class exercise (15 min, graded as in-class engagement)

Two parts, groups pick one:
- **A (procurement):** given three Summit work packages (e.g., "translate the e-commerce UI into Spanish," "operate the go-live command center for 6 weeks," "supply and configure 600 POS terminals"), choose make-or-buy, a bid document type (RFI/RFP/RFQ), and a contract type, with risk-allocation justification.
- **B (cutover):** given a one-paragraph cutover scenario with a defect discovered at hour 6 of a 12-hour window, decide go / no-go / rollback against a provided criteria sheet, and state what should have been in the runbook to make the call easier.

Report out; class checks that the contract type matches the actual scope certainty.

## Discussion prompts

- **(No graded Canvas post this week.)**
- In class: "Under schedule pressure, testing is the first thing cut. Using cost-of-quality language, what's the real interest rate on that loan?"
- In class: "A vendor proposes FFP for scope everyone admits is fuzzy. Why might that be worse for the buyer than cost-plus?"
- In class: "Who should sign off that migrated financial data is correct — IT, or the business? What goes wrong with each?"

## Key terms
quality vs. grade · prevention over inspection · PDCA / Kaizen / DMAIC · quality management plan · quality metrics · cost of quality (prevention, appraisal, internal failure, external failure) · manage quality (assurance) vs. control quality · seven basic quality tools · Pareto · control chart / rule of seven / common vs. assignable cause · testing levels (unit, integration, system, UAT, regression, performance, security) · data-migration validation · plan/estimate/acquire/develop/manage resources · RACI · Tuckman (forming–storming–norming–performing–adjourning) · Maslow / Herzberg / McGregor X-Y / McClelland / expectancy theory · leadership vs. management · make-or-buy / total cost of ownership / lock-in · procurement SOW · RFI / RFP / RFQ / IFB · source selection criteria · FFP / FPIF / FP-EPA / CPFF / CPIF / CPAF / T&M · not-to-exceed cap · risk allocation principle · conduct/control/close procurements · claims administration · data migration (profile, map, mock runs, reconcile, freeze) · cutover runbook · go/no-go criteria · rollback plan · point of no return · hypercare · big-bang / phased / parallel-run cutover

## Common misconceptions to preempt
- *"Quality means gold-plating / the most features."* Quality is conformance to requirements + fitness for use; grade is the feature tier, and a lower grade can be a valid choice.
- *"QA and QC are the same."* QA/manage quality is about the *processes*; QC/control quality is about the *deliverables*.
- *"Fixed price always protects the buyer."* On uncertain scope it produces padded bids, change orders, and adversarial behavior — cost-plus or T&M-with-cap may cost less overall.
- *"Data migration is an IT task done at the end."* It's a workstream that starts with profiling in early planning and needs business sign-off on reconciliation.
- *"A rollback plan you wrote is a rollback plan you have."* Untested rollback is a hope; rehearse it and mark the point of no return.
- *"Storming means the team is broken."* It's an expected Tuckman stage, especially when multiple organizations first integrate.

## Looking ahead
Week 14: monitoring and controlling the whole project, managing change during execution, project and phase closure, contract closeout, lessons learned and retrospectives, the portfolio/PMO context, and professional/ethical responsibility — then course synthesis and final-exam review. Assignment 6 (Project Closeout & Lessons-Learned Report) is assigned this week and due in finals week (after the Week 14 closure material); Lab 06 is due in Week 14.
