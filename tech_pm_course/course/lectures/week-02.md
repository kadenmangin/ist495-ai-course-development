# Week 2 — The IT Project Context and the Process Groups

**Reading:** Schwalbe 9e, Chapters 2–3
**Advances course objectives:** 1 (approaches), and sets up 3–10 (the process-group spine)

## Week-level learning objectives
By the end of this week a student can:
1. Explain the "systems view" of an IT project and identify the three parts of the systems approach (philosophy, analysis, management).
2. Compare functional, matrix, and projectized organizational structures and predict a PM's authority in each.
3. Describe how organizational culture and the "stakeholder-supportive" factors affect a project's odds.
4. Distinguish the *project* life cycle from the *product* life cycle and from the *systems development* life cycle (SDLC).
5. Contrast predictive, iterative/incremental, and adaptive (Agile) life cycles and pick a plausible fit for a given project.
6. Name the five process groups and the sense in which they repeat in every phase.

---

## Slide outline with speaker notes

### 1. Recap and hook
- Last week: what a project is, why the base rate is bad, what a PM does.
- Today: *why* the same PM with the same plan succeeds at one company and fails at another. The answer is context — structure, culture, and life-cycle choice.

### 2. The systems view of IT projects
- IT projects fail when treated as *just* a technical build. A "system" is people + process + technology + the organization around them.
- **Three-part systems approach (Schwalbe):**
  - *Systems philosophy* — see the whole, not just the parts. The POS is not the project; the checkout *experience plus the operations that support it* is.
  - *Systems analysis* — a problem-solving method: define the problem, gather data, identify alternatives, evaluate, pick, implement, get feedback.
  - *Systems management* — address business, technological, *and* organizational issues before making changes. Skipping the organizational leg is the classic IT failure.
- Summit example: a technically perfect POS that store associates hate because nobody consulted them on the workflow = systems-management failure.

### 3. The four organizational "frames" (brief)
- Structural, human-resources, political, symbolic. A PM who only sees the structural frame ("here's the org chart") gets ambushed by the political and symbolic ones ("why did the merchandising VP kill our data model in a hallway?").
- Takeaway: read the organization on all four frames.

### 4. Organizational structure and PM authority
| Structure | Who has the people | PM authority | PM role |
|---|---|---|---|
| **Functional** | Functional managers (IT, Merchandising…) | Low / none | Often a "coordinator"; team members' real boss is the functional manager |
| **Weak matrix** | Functional managers | Limited | PM coordinates, functional manager decides |
| **Balanced matrix** | Shared | Moderate | Genuine negotiation between PM and functional managers |
| **Strong matrix** | PM (with a PMO) | Moderate–high | PM directs; functional managers supply and develop staff |
| **Projectized** | The PM | High | Team reports to PM for the project's duration |
- Most enterprises are some flavor of matrix. Predict the pain: in a weak matrix your "team" has three other priorities and a different boss. Your tools are influence, a clear plan, and sponsor air-cover.
- Summit is a **balanced matrix**: you'll negotiate for a network engineer's time against the guy who runs the network.

### 5. Culture eats plans
- Ten culture dimensions (Schwalbe): member identity, group emphasis, people focus, unit integration, control, risk tolerance, reward criteria, conflict tolerance, means-vs-ends orientation, open-systems focus.
- Project-friendly cultures: higher unit integration, moderate–high risk tolerance, moderate control, performance-based rewards, tolerance for open conflict.
- You can't change the culture in 14 months; you *can* adapt (more documentation and sign-off in a low-trust culture; more informal coordination in a high-integration one).

### 6. Top factors that actually correlate with IT project success
- Executive sponsorship (the #1 recurring finding).
- User involvement.
- Experienced project manager.
- Clear business objectives.
- Small scope / short milestones (decomposition again).
- Standard tooling and process.
- Note: these are the levers this course spends 14 weeks on.

### 7. Three life cycles people confuse
- **Project life cycle** — the phases of *this project*: e.g., Concept → Planning → Execution → Close. Generic, management-oriented.
- **Systems development life cycle (SDLC)** — how you build the software specifically: requirements → design → build → test → deploy → maintain. Lives *inside* the execution phase.
- **Product life cycle** — the product's whole market life: introduction → growth → maturity → decline. The POS *product* outlives the *project* that installed it by a decade.
- One sentence to remember: *the project ends; the product keeps living; the SDLC is the recipe used during the build.*

### 8. Predictive vs. iterative vs. incremental vs. adaptive
| Approach | Requirements | Delivery | Best when |
|---|---|---|---|
| **Predictive (waterfall)** | Fixed early | One big delivery near the end | Requirements stable and well understood; high cost of change; regulatory/fixed-price |
| **Iterative** | Elaborated over time | Repeated cycles refine one solution | Complexity high; early feedback reduces risk |
| **Incremental** | Elaborated over time | Successive working slices, each usable | Value from partial delivery; want to de-risk with real usage |
| **Adaptive / Agile** | Emergent, reprioritized each cycle | Frequent small increments | High uncertainty/change; engaged customer; feature-decomposable |
- Reality check: Summit's POS *hardware rollout* to 120 stores is naturally predictive (you can't half-install a register). The *e-commerce platform* is a strong Agile candidate (feature-decomposable, changing market). **One program, two life cycles** — that's hybrid, and it's normal.

### 9. The five process groups (the course spine)
- **Initiating** — authorize the project/phase (charter, stakeholder identification). Week 3.
- **Planning** — define scope, schedule, budget, quality, resources, comms, risk, procurement. Weeks 4–13.
- **Executing** — do the work, build the team, manage communication and vendors. Woven through.
- **Monitoring & Controlling** — measure vs. plan, manage change, control scope/schedule/cost/risk. Weeks 6–14.
- **Closing** — finish the project or phase, hand off, capture lessons. Week 14.
- Two things students must internalize:
  1. These are **not** sequential phases. They **overlap** and they **repeat in every phase**. You initiate, plan, execute, control, and close the *pilot*, then do it all again for the *rollout*.
  2. Planning is the largest by process count and effort — but it never fully stops; you re-plan on every significant change.

### 10. Mapping process groups to knowledge areas (show the grid)
- 10 knowledge areas (integration, scope, schedule, cost, quality, resource, communications, risk, procurement, stakeholder) × 5 process groups = the classic Schwalbe grid.
- Point at it and say: *"Every remaining week of this course is one row of this grid."* Hand out the one-page grid; students annotate it as the term goes.

### 11. A day in the life across the process groups (Summit vignette)
- Monday: sponsor wants a phase-gate review before rollout (**controlling** + **closing** the pilot phase).
- Tuesday: new integration requirement discovered (**planning** re-entered; change request created — **controlling**).
- Wednesday: vendor kickoff for the payment gateway (**executing** — procurement).
- Thursday: update the risk register after the pilot (**controlling**).
- Friday: charter the "self-checkout" phase 2 as a separate sub-project (**initiating**).

---

## Worked example (do on the board)

**Prompt:** Classify each Summit workstream's best-fit life cycle and justify in one sentence:
1. POS register hardware + software rollout to 120 stores.
2. New customer-facing e-commerce site.
3. Central data warehouse and nightly integration jobs.
4. Store-associate training program.

**Model answers:**
1. *Predictive* — deployment is all-or-nothing per store, requirements (payment, tax, receipt) are stable and regulated, cost of rework in a live store is high.
2. *Adaptive/Agile* — features are decomposable, the market and merchandising team will change priorities, early increments (browse, then cart, then checkout) give real feedback.
3. *Incremental* — stand up the warehouse, then add source systems one at a time; each added feed is independently valuable and de-risks the next.
4. *Iterative* — pilot the curriculum with one store, gather feedback, refine, then scale; the "solution" is one curriculum improved over cycles.

Conclusion on the board: **the program is hybrid by necessity, not preference.**

---

## In-class exercise (15 min, graded as in-class engagement)

Hand each group a different (fictional) company profile: its structure (e.g., "strong functional, risk-averse, rewards individual tenure"), and a project ("replace the CRM in 9 months"). Each group answers:
1. How much authority does the PM realistically have? What's their main source of leverage?
2. Name two culture dimensions that will fight this project and one adaptation for each.
3. Predictive, Agile, or hybrid — and why, given *this* culture, not just the project?

Debrief: same project, different context → different answers. That's the whole point of the week.

---

## Discussion prompts

- **(Graded Canvas post #2, due before Week 3.)** Describe the organizational structure of a company or team you've worked in (functional / matrix / projectized). In ~200 words, how did that structure help or hurt getting cross-team work done? Reply to one classmate whose structure differed from yours.
- In class: "Executive sponsorship is the #1 success factor in every study. What does *good* sponsorship concretely look like week to week — and what does absentee sponsorship look like?"
- In class: "If planning is never 'done,' when do you stop planning and start executing?"

---

## Key terms
systems approach (philosophy / analysis / management) · four frames · functional / matrix (weak, balanced, strong) / projectized structure · organizational culture dimensions · executive sponsorship · project life cycle · systems development life cycle (SDLC) · product life cycle · predictive / iterative / incremental / adaptive life cycles · hybrid · process groups: initiating, planning, executing, monitoring & controlling, closing · knowledge areas · phase gate / kill point

## Common misconceptions to preempt
- *"Process groups are project phases."* No — they repeat within every phase and overlap heavily.
- *"SDLC and project life cycle are the same thing."* No — the SDLC is the build recipe used during execution; the project life cycle is the management arc around it.
- *"Agile vs. waterfall is a company-wide religious choice."* No — mature organizations choose per project and per phase; hybrid is the norm.
- *"In a matrix org the PM is in charge of the team."* Rarely — authority is shared or held by functional managers; influence and sponsorship are the PM's real tools.
- *"More planning is always better."* Planning has diminishing returns and an opportunity cost; plan to the level the uncertainty justifies, then adapt.

## Looking ahead
Week 3 enters the *initiating* process group in earnest: turning a business problem into a funded, authorized project through a business case and a project charter — and setting up the change-control machinery that protects the plan for the rest of the term. Assignment 1 (Business Case & Project Charter for Summit Outdoors) is assigned.
