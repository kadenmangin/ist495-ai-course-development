# Week 14 — Monitoring & Control, Closure, Governance, and Professional Responsibility

**Reading:** Schwalbe 9e, Chapter 3 (closing) and Chapter 4 (closing) + posted PMI *Code of Ethics and Professional Conduct*
**Advances course objectives:** 10 (evaluate monitoring, control, closure; apply professional/ethical standards); synthesizes 1–9

## Week-level learning objectives
By the end of this week a student can:
1. Describe integrated monitoring and controlling: what "monitor and control project work" pulls together and how performance is reported.
2. Explain phase gates / kill points and their role in governance.
3. Run project and phase closure: verify acceptance, transition to operations, close contracts, release resources, archive.
4. Facilitate a lessons-learned / retrospective process and explain why most organizations fail to use lessons.
5. Situate the project in the portfolio/program/PMO context and describe benefits realization.
6. Apply the PMI Code (responsibility, respect, fairness, honesty) to realistic dilemmas.

## Slide outline with speaker notes

### 1. Integrated monitoring and controlling — the whole picture
- Every knowledge area has a control process (control scope, schedule, costs, quality, resources, communications, risks, procurements, stakeholder engagement). **Monitor and control project work** and **perform integrated change control** sit above them and make one coherent story.
- **Work performance data → information → reports:** raw measurements (hours, dates, defect counts) → analyzed against baselines (CPI, SPI, float trend, risk exposure) → **work performance reports** for stakeholders (status, forecasts, decisions needed).
- The control loop: measure → compare to baseline → analyze variance → decide (accept, corrective action, preventive action, defect repair, change request) → act → re-measure.

### 2. Governance and phase gates
- **Project governance** — the framework of decision rights, accountability, and escalation the project operates within (who approves changes over $X, who can stop the project, how it reports to the portfolio).
- **Phase gate / stage gate / kill point** — a review at a phase boundary where a sponsor/steering body decides **go / go-with-conditions / hold / kill** based on business case still valid, deliverables accepted, risks acceptable, next phase funded.
- Healthy governance kills projects that should be killed. A culture that never kills a project isn't disciplined — it's sunk-cost-driven.
- Summit gates: end of Planning, end of Design, end of Pilot (the big one — do the 8-store results justify the 112-store rollout?), end of Rollout, before Close.

### 3. Closing — project or phase
- **Closure activities:**
  - Confirm scope complete and **deliverables formally accepted** (validate scope → sponsor sign-off).
  - **Transition to operations** — run-books, knowledge transfer, support model live, monitoring in place, warranty/hypercare terms clear. The handoff is a deliverable, not an afterthought.
  - **Close procurements** — verify vendor work accepted, settle claims, formal written closure, final payments, evaluate vendor performance for the preferred-supplier list.
  - **Release resources** — people back to functional managers or next projects; equipment/licenses reconciled; environments decommissioned.
  - **Financial closure** — final actuals, close cost accounts, release remaining reserves, report final variance.
  - **Archive** — plan, baselines, registers, decisions, contracts, final reports in the org's repository.
  - **Final report** — objectives vs. results, scope/schedule/cost/quality performance, benefits status, risks that occurred, lessons.
  - **Celebrate / recognize** — genuinely part of closure; it signals the end and supports adjourning (Tuckman).
- **Administrative closure** even when a project is **terminated early** — cancelled projects still need acceptance of what exists, contract settlement, and lessons (often the most valuable ones).

### 4. Lessons learned and retrospectives
- **Lessons learned** (predictive, often at gates and close) and **retrospectives** (adaptive, every Sprint) share a goal: inspect and adapt.
- A usable lesson has: the situation, what happened, the impact, the root cause, and a **specific recommendation someone can act on** ("add a bandwidth pre-check gate before scheduling any store cutover" — not "communicate better").
- **Why organizations fail at this:** lessons captured but not indexed, not searched at the next project's planning, no owner for process change, blame culture suppresses honesty. Fixes: a searchable repository tied to the risk-checklist and templates, a PMO owner who folds lessons into standards, blameless framing.
- Retrospective formats to mention: Start/Stop/Continue; 4 Ls (Liked/Learned/Lacked/Longed for); timeline + sailboat; always end with **1–2 committed actions with owners**, not a wish list.

### 5. Portfolio, program, PMO, and benefits realization
- **Portfolio management** — selecting and balancing the right projects/programs against strategy, capacity, and risk; killing and re-prioritizing as conditions change. (Ties back to Week 3 selection methods.)
- **Program management** — coordinating related projects for benefits unavailable by managing them separately; managing cross-project dependencies, shared resources, and combined risk. Summit's "Store Systems Modernization" is a program.
- **PMO types** — **supportive** (templates, training, on-demand help), **controlling** (compliance with standards required), **directive** (PMO owns and runs the projects). More control = more overhead; match to org maturity and need.
- **Benefits realization** — the value in the business case (online revenue share up, POS support cost down, reconciliation effort down) is measured **after** go-live, often 6–18 months out, by the business — not the project team. Name who owns each benefit and when it's measured, or the business case was theater.

### 6. Professional and ethical responsibility — the PMI Code
- Four values, with project-flavored examples:
  - **Responsibility** — own your decisions and mistakes; only take work you're competent to do; protect confidential information; report unethical behavior.
  - **Respect** — negotiate in good faith; don't use position or power coercively; be direct about disagreements; respect cultural norms.
  - **Fairness** — disclose conflicts of interest (a relative works for a bidding vendor); no favoritism or discrimination; apply rules consistently; impartial procurement.
  - **Honesty** — report status truthfully (no "watermelon" projects — green outside, red inside); don't create false impressions with selective data; correct errors promptly; don't pad estimates deceptively.
- Common IT-PM dilemmas to work through: sponsor asks you to report green to protect funding; a vendor offers you conference tickets during source selection; you find migrated data is subtly wrong after go-live and fixing it is embarrassing and expensive; a teammate is billing hours they didn't work; you're pressured to accept a deliverable you know fails a security requirement.
- Frame: identify affected stakeholders → applicable Code value(s) and any legal/regulatory duty (PCI, privacy) → options and consequences → the decision and how you'd document and escalate it.

### 7. Course synthesis
- One slide, the whole arc: **charter → scope → schedule → cost → risk → (predictive/Agile/hybrid delivery) → stakeholders & communication → quality/resources/procurement → monitor & control → close → realize benefits.**
- The recurring themes: make trade-offs explicit and get decisions; decompose to control; baseline then manage change; communicate relentlessly; the base rate is bad, method moves it.

### 8. Final exam review
- Format: 110 minutes, cumulative, weighted ~65% to Weeks 8–14, two double-sided note pages, standalone calculator.
- Guaranteed quantitative: an EVM computation-and-forecast; a CPM pass with float and critical path; an EMV or decision-tree problem; a small crashing or velocity/burnup calculation.
- Guaranteed qualitative: choose-and-justify a delivery approach for a described workstream; a stakeholder analysis; a risk-response scenario; an ethics dilemma; a change-control walkthrough.
- Bring the knowledge-area × process-group grid you've annotated all term.

## Worked example (do on the board)

**Pilot phase gate for Summit.** Pilot ran in 8 stores. Data:
- Scope: all 8 stores live on new POS; 3 of 5 planned e-commerce increments shipped; warehouse POS-feed live, e-commerce feed not.
- Schedule: pilot finished 2 weeks late (SPI 0.88 for the phase).
- Cost: phase CPI 0.94; forecast full-program EAC (CPI method) ≈ 7% over BAC.
- Quality: POS transaction success 99.4% vs. 99.9% target; 2 severity-1 defects in hypercare, both fixed; data reconciliation match rate 99.2%, business signed off with an exception log.
- Risk: bandwidth risk (R1) materialized at 2 of 8 stores → on-site upgrades needed; extrapolates to ~15–20 rollout stores.
- Business: sponsor still committed; vendor end-of-support date unchanged (hard).

Run the gate decision live:
- **Go / conditions / hold / kill?** Likely **go-with-conditions.** Business case still valid; deadline still hard; issues are known and bounded.
- **Conditions to attach:** (1) fund and schedule a bandwidth pre-check + upgrade budget line (~$0.5M contingency) *before* wave scheduling; (2) hit 99.9% POS success in 2 consecutive weeks before wave 2; (3) close the e-commerce feed and the 2 remaining increments before rollout wave 3; (4) request $0.4M management reserve given the 7% EAC trend; (5) re-baseline schedule with the 2-week slip absorbed by wave parallelization, reviewed at the next gate.
- **What a "kill" would have looked like:** POS success far below target with unknown cause, business case benefits no longer credible, or the deadline slipping past end-of-support with no mitigation.

Point out: the gate decision *used every knowledge area from the term at once* — that's the synthesis.

## In-class exercise (15 min, graded as in-class engagement)

Two rounds:
1. **Closure checklist:** groups get a "the build is done" scenario and list everything still required to actually close the project/phase; swap and find each other's gaps (contract closure and benefits ownership are the usual misses).
2. **Ethics dilemma:** each group gets one dilemma from §6, and produces: affected stakeholders, relevant Code value(s) and any regulatory duty, two options with consequences, the recommended action, and how they'd document/escalate. Two groups present; class pressure-tests.

## Discussion prompts

- **(No graded Canvas post this week — course wrap.)**
- In class: "Most organizations capture lessons and never use them. What single change would make lessons actually reach the next project's plan?"
- In class: "A 'watermelon' project reports green to leadership while the team knows it's red. Who's responsible, and what makes honest red reporting safe?"
- In class: "The project team is judged on scope/schedule/cost; the benefits show up a year later and are someone else's number. Is that the right split of accountability?"

## Key terms
monitor and control project work · work performance data / information / reports · corrective vs. preventive action · defect repair · project governance · decision rights · phase gate / stage gate / kill point · go / conditions / hold / kill · project and phase closure · formal acceptance · transition to operations · close procurements · claims settlement · resource release · financial closure · project archive · final report · administrative closure (incl. early termination) · lessons learned vs. retrospective · actionable recommendation · blameless review · retrospective formats (Start/Stop/Continue, 4 Ls) · portfolio management · program management · PMO (supportive / controlling / directive) · benefits realization / benefits owner · PMI Code values (responsibility, respect, fairness, honesty) · conflict of interest · "watermelon" reporting

## Common misconceptions to preempt
- *"Closure is paperwork you can skip if the system works."* Unclosed contracts, unreleased reserves, no transition plan, and lost lessons all cost real money and repeat mistakes.
- *"A cancelled project just stops."* It still needs administrative closure, contract settlement, and lessons — which are often the most valuable.
- *"The project team delivers the benefits."* The team delivers the capability; the business realizes and measures the benefits later, and someone must own each one.
- *"Governance means bureaucracy."* Good governance also *kills* bad projects quickly, which protects the portfolio.
- *"Ethics is common sense, not course content."* The Code gives you defensible language and a process for the pressured, ambiguous calls where "common sense" splits.

## Looking ahead
Final exam in finals week (cumulative, integrative scenario). Bring your annotated knowledge-area × process-group grid, two double-sided note pages, and a calculator. Lab 06 is due this week; Assignment 6 (Project Closeout & Lessons-Learned Report) is due in finals week, so today's closure material feeds directly into it. Solutions and grading feedback follow per the syllabus timeline.
