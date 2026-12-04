# Week 11 — Agile and Scrum II: Flow, Kanban, Scaling, and Hybrid

**Reading:** Schwalbe 9e, Chapter 6 (Agile/Kanban sections) + posted readings on SAFe/LeSS and hybrid delivery
**Advances course objectives:** 1 (choose an approach), 7 (Kanban)

## Week-level learning objectives
By the end of this week a student can:
1. Describe sprint execution practices that make an increment shippable (continuous integration, automated testing, pair/mob work, technical debt management).
2. Explain Kanban: visualize the workflow, limit work in progress (WIP), manage flow, and read flow metrics (lead time, cycle time, throughput, cumulative flow diagram).
3. Apply Little's Law qualitatively to explain why cutting WIP shortens cycle time.
4. Summarize how SAFe and LeSS coordinate many teams, and name the main criticisms.
5. Describe common hybrid patterns ("water-Scrum-fall," predictive envelope with Agile delivery) and Agile contracting options.
6. Use a decision framework to assign predictive / Agile / Kanban to each workstream of an integration program and coordinate them.

---

## Slide outline with speaker notes

### 1. Making the increment actually shippable
- The hard part of Scrum isn't the events — it's producing a **Done** increment every Sprint. Enablers:
  - **Continuous integration** — merge and build many times a day; catch breakage immediately.
  - **Automated testing** — unit/integration/regression suites so "Done" doesn't mean "manually retested everything."
  - **Trunk-based development / short-lived branches** — avoid big-bang merges.
  - **Pairing / mobbing** — spread knowledge, review as you go.
  - **Technical debt management** — track it, allocate capacity to it each Sprint, make the cost visible to the PO. Unmanaged debt is why velocity decays.
- Without these, teams do "Scrum-but" — the ceremonies without the engineering, and the increment isn't real.

### 2. Kanban — the method
- Origins in lean manufacturing (Toyota) and adapted to knowledge work by David Anderson. Not a project framework — a **flow-management method** you layer onto existing work.
- **Core practices:**
  1. **Visualize the workflow** — a board with the real columns work passes through (e.g., Backlog → Analysis → Build → Review → Test → Deploy → Done), including queues and "waiting" states.
  2. **Limit WIP** — an explicit maximum number of items per column (or per person). This is the heart of it.
  3. **Manage flow** — watch items move; attack blockers and bottlenecks where they form.
  4. **Make policies explicit** — what "ready for test" means, pull rules, class-of-service rules.
  5. **Feedback loops** — replenishment meeting, daily standup at the board, flow review.
  6. **Improve collaboratively** — evolve using models and metrics.
- **No fixed iterations required**, no story points required, no prescribed roles. Cadence is optional. Change is continuous, not batched into Sprint boundaries.

### 3. Why limiting WIP works
- **Little's Law (qualitative):** `Average cycle time ≈ Average WIP / Average throughput`. Hold throughput roughly constant and *cut WIP → cycle time drops proportionally.*
- Mechanisms: less context-switching, blockers surface immediately (you can't just start something else), queues shrink, finishing is prioritized over starting.
- The counterintuitive lesson for students: *starting less work makes work finish faster.*

### 4. Flow metrics
- **Lead time** — from request (entered the system) to delivered. What the customer feels.
- **Cycle time** — from work started to work finished. What the team controls.
- **Throughput** — items completed per unit time.
- **Work in progress** — items currently started but not done.
- **Cumulative flow diagram (CFD)** — stacked area of items in each state over time. Widening bands = a growing queue / bottleneck; parallel bands = healthy flow. The horizontal gap approximates lead time; the vertical gap approximates WIP.
- **Aging work-in-progress** — how long each in-progress item has been sitting; catches stuck items a burndown hides.
- Forecasting with flow: use throughput history + a Monte Carlo "how many items in N days / when will these M items be done" (same idea as Week 9, applied to delivery).

### 5. Scrum vs. Kanban (and ScrumBan)
| | Scrum | Kanban |
|---|---|---|
| Cadence | Fixed Sprints | Continuous flow (optional cadences) |
| Roles | PO, SM, Developers | None prescribed |
| Change | At Sprint boundary | Anytime |
| Key metric | Velocity | Cycle time / throughput |
| Board reset | Each Sprint | Persistent |
| Best for | Feature development with a product goal | Ops, support, maintenance, unpredictable arrival — e.g., Summit's integration/defect queue |
- **ScrumBan** — Scrum structure + Kanban WIP limits and flow metrics; common in practice.

### 6. Scaling: coordinating many teams
- The problem: one Scrum team ≤ 10 people; the Summit e-commerce + integration effort might need 4–6 teams. How do they share a backlog, a codebase, and a release?
- **LeSS (Large-Scale Scrum)** — one Product Owner, one Product Backlog, one shared Sprint and one shared Definition of Done across all teams; scale by adding teams, not process. Minimal extra roles. Criticism: demands very high organizational maturity; hard to adopt.
- **SAFe (Scaled Agile Framework)** — layered (Team / Program "Agile Release Train" / Large Solution / Portfolio); adds roles (RTE, Product Management, System Architect), a synchronized **Program Increment (PI) Planning** event every 8–12 weeks, and portfolio-level Lean budgeting. Criticism: heavy, prescriptive, "Agile in name" / re-creates bureaucracy; but it gives large enterprises a concrete operating model, which is why it's widely adopted.
- **Scrum@Scale, Nexus, Spotify "model"** — name them; Nexus is the lightest (a Nexus Integration Team over 3–9 Scrum teams).
- Teaching stance: scaling frameworks are tools with real trade-offs; the exam asks you to *compare and situate*, not to evangelize.

### 7. Hybrid delivery — the enterprise reality
- **Water-Scrum-fall** — predictive up-front (funding, architecture, contracts, requirements envelope), Agile build in the middle, predictive release/deployment/governance at the end. Extremely common; often derided but frequently the pragmatic fit for regulated or integration-heavy work.
- **Predictive envelope, Agile delivery** — fixed milestones and budget at the program level; iterative delivery within each phase.
- **Agile core, predictive edges** — the e-commerce team runs Scrum; its outputs feed predictive rollout and vendor-managed procurement tracks.
- **Agile contracting** (so procurement doesn't force waterfall):
  - Fixed price per Sprint / time-and-materials with a not-to-exceed cap.
  - Graduated / incentive fee tied to accepted value.
  - "Money for nothing, change for free" (customer can terminate early for a fee; swap equal-sized scope at no charge).
  - Capacity-based / "managed services" agreements.

### 8. Choosing an approach — a decision framework
Score each workstream on:
- **Requirements stability** (stable → predictive; volatile → adaptive)
- **Increment value** (usable in slices → adaptive/incremental; all-or-nothing → predictive)
- **Customer availability** (engaged PO available → adaptive; sign-off-only → predictive)
- **Technical/solution uncertainty** (high → iterative/adaptive; low → predictive)
- **Regulatory / contractual rigidity** (high → predictive envelope)
- **Arrival pattern of work** (unpredictable/continuous → Kanban)

Apply to Summit:
| Workstream | Verdict | Why |
|---|---|---|
| E-commerce platform | **Scrum** | volatile requirements, sliceable value, PO available, market uncertainty |
| POS rollout to 120 stores | **Predictive** | all-or-nothing per store, stable regulated requirements, logistics-driven |
| Data warehouse feeds | **Incremental / ScrumBan** | add one feed at a time; each independently valuable |
| Integration defects & ops requests | **Kanban** | unpredictable arrival, need short cycle time, no natural Sprint content |
| Payment gateway procurement | **Predictive** | contract- and certification-bound external dependency |

- **Coordination layer:** a lightweight program cadence (biweekly integration sync), one shared milestone calendar, one risk register, and a single change-control board across tracks. Hybrid fails when the tracks don't have a common heartbeat.

---

## Worked example (do on the board)

**WIP limits and Little's Law.** An integration team's board: `Analysis → Build → Review → Test → Done`. Last 8 weeks: average WIP = 24 items, average throughput = 6 items/week.
- `Cycle time ≈ WIP / throughput = 24 / 6 = 4 weeks.`
- The team sets column WIP limits that cap total WIP at 12, throughput holds near 6 (same people, less thrash — realistically it even rises).
- `New cycle time ≈ 12 / 6 = 2 weeks.` Lead time roughly halves with **no new staff** — just finishing before starting.
- Show the CFD: before, the "Build" and "Test" bands were widening (queues); after, the bands run parallel. Aging report: the two 6-week-old stuck items get swarmed instead of buried.

Then connect to hybrid: this same team can't run Sprints well (tickets arrive unpredictably from the rollout), but Kanban gives it a service-level expectation ("85% of integration defects resolved within 10 days") the program can plan around.

---

## In-class exercise (15 min, graded as in-class engagement)

Each group gets two Summit workstreams from a list (some obvious, some ambiguous — e.g., "build the store associate training LMS content," "migrate 40,000 SKUs," "24×7 go-live command center"). For each:
1. Score it on the six decision factors (H/M/L).
2. Recommend predictive / Scrum / Kanban / incremental, one sentence of justification.
3. Name one coordination mechanism it needs with the rest of the program.

Debrief the ambiguous ones — expect disagreement; grade the reasoning.

---

## Discussion prompts

- **(Graded Canvas post #10, due before Week 12.)** "Water-Scrum-fall" is widely mocked but widely used. In ~200 words: for an integration-heavy, regulated project, what does the predictive front and back actually buy you, and what's the cost of pretending it's "pure Agile"? Reply to one classmate.
- In class: "SAFe is criticized as heavy and bureaucratic, yet large enterprises keep adopting it. What need is it meeting that lighter frameworks don't?"
- In class: "If cutting WIP is nearly free and roughly halves cycle time, why do teams resist doing it?"

---

## Key terms
continuous integration · automated testing · trunk-based development · pairing / mobbing · technical debt · "Scrum-but" · Kanban · visualize workflow · work-in-progress (WIP) limit · manage flow · explicit policies · classes of service · Little's Law · lead time · cycle time · throughput · cumulative flow diagram (CFD) · aging WIP · ScrumBan · LeSS · SAFe · Agile Release Train · Program Increment (PI) Planning · Nexus · Scrum@Scale · water-Scrum-fall · predictive envelope · Agile contracting (not-to-exceed, incentive fee, "money for nothing / change for free", capacity-based) · approach-selection factors

## Common misconceptions to preempt
- *"Kanban is just a board with sticky notes."* The board without WIP limits and flow management is just visualization; the limits are what change behavior.
- *"Little's Law needs precise math to be useful."* The qualitative version — less WIP, shorter cycle time — is the actionable insight.
- *"Scaling frameworks make big Agile easy."* They trade prescription and overhead for coordination; each has real criticisms and adoption costs.
- *"Hybrid means you failed to commit to Agile."* Hybrid is a deliberate, common, often-correct choice for integration and regulated work.
- *"You pick one approach for the whole program."* Mature programs assign an approach per workstream and coordinate them on a shared heartbeat.

## Looking ahead
Week 12: stakeholders and communications — identifying and analyzing stakeholders (power–interest, salience), building an engagement plan and communications plan, status reporting, managing expectations and conflict, and leading virtual and cross-organizational teams. Lab 05 (Scrum Metrics & Burndown) is due; Assignment 5 (Stakeholder & Communications Plan) is assigned.
