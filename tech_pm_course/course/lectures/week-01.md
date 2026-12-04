# Week 1 — Introduction: What Is a Project, and Why Manage It?

**Reading:** Schwalbe 9e, Chapter 1
**Advances course objectives:** 1 (value/approaches), 2 (charter/business case — preview)

## Week-level learning objectives
By the end of this week a student can:
1. Define *project* and distinguish project work from operational work with examples from an IT setting.
2. Explain the "triple constraint" / competing demands and why optimizing one dimension pressures the others.
3. State at least three ways project success is measured, and cite evidence on IT project success and failure rates.
4. Describe what a project manager does and name the major bodies of knowledge (PMI/*PMBOK Guide*, the Agile movement).
5. Locate the course's moving parts: the *Summit Outdoors* case, the deliverable calendar, and the tools they must install.

---

## Slide outline with speaker notes

### 1. Title / welcome
- Course name, instructor, meeting logic, where the syllabus lives.
- One sentence framing: *"This course is about making technology projects finish — on purpose, not by luck."*

### 2. A story to open with (5 min, pick one and tell it concretely)
- **Healthcare.gov, 2013.** Launched to serve ~50,000 concurrent users; crashed at ~1,100. Estimated $800M+ spent by launch. Not a coding failure first — a *management* failure: unclear scope ownership, no single systems integrator, fixed launch date immovable against growing scope, testing compressed to days.
- Ask the room: *"Whose job was it to say 'we will not make October 1 at this scope'?"* That person's absence is the subject of this course.

### 3. What is a project? (formal definition)
- PMI: *"a temporary endeavor undertaken to create a unique product, service, or result."*
- Unpack the two load-bearing words:
  - **Temporary** — definite start and end. Ends when objectives are met, or when it's clear they won't be, or the need is gone. (Temporary ≠ short.)
  - **Unique** — the deliverable differs in some way from all others. A rollout to store #118 is similar to store #10 but not identical (different network, staff, hardware age).
- Projects also: are *progressively elaborated* (detail increases as you learn), *consume resources*, and *have stakeholders*.

### 4. Project vs. operations
| | Project | Operations |
|---|---|---|
| Duration | Temporary | Ongoing |
| Output | Unique deliverable | Repetitive output |
| Goal | Achieve objective, then disband | Sustain the business |
| Example (Summit Outdoors) | *Replace the POS system* | *Run the help desk; process nightly sales batches* |
- Key nuance: operations and projects **interface**. The POS replacement project hands off to the operations team that will run it. Bad handoff = project "succeeds" and the business still suffers.
- Discussion seed: name a task at a job you've held. Was it project or operational? What made it one or the other?

### 5. Program vs. portfolio vs. project (brief, will revisit Week 14)
- **Project:** the POS replacement.
- **Program:** related projects managed together for benefits you can't get by managing them separately — e.g., "Store Systems Modernization" containing POS replacement + inventory system + network upgrade.
- **Portfolio:** *all* the organization's projects and programs, prioritized against strategy and budget. Portfolio decisions answer "should we even do this project?"

### 6. The triple constraint (competing demands)
- Classic triangle: **Scope, Time, Cost**, with **Quality** in the middle (or as a fourth constraint). Modern PMI lists six: scope, schedule, cost, quality, resources, risk.
- The physics: fix any two and the third is largely determined. Add scope without moving time or cost and quality absorbs it.
- Worked mini-example: *"Leadership wants 3 more store types supported (scope↑), same go-live date (time fixed), same budget (cost fixed). What gives?"* Answer: quality/risk — less testing, more defects, more post-go-live firefighting.
- The PM's real job here: **make the trade-off visible and get an explicit decision**, rather than silently absorbing it.

### 7. How do we know a project succeeded? (multiple, sometimes conflicting, measures)
1. **Met scope/time/cost targets** (the "iron triangle" view).
2. **Delivered business value** — the benefits in the business case actually materialized (sales up, cost down, risk reduced).
3. **Stakeholder satisfaction** — sponsor, users, operations team.
4. **Met quality / fitness-for-use** standards.
- These can disagree: Sydney Opera House was 10× over budget and years late (iron-triangle disaster) and is a celebrated success on value. A project can hit every number and deliver a system nobody uses.
- Course stance: we manage the iron triangle *because* it usually protects value — but we never lose sight of value as the point.

### 8. The evidence on IT projects (use current figures from the posted reading pack; representative ranges)
- Standish CHAOS-style data over the last decade: roughly **1/3 of IT projects "successful"** (on time, on budget, satisfactory), **~half "challenged"** (late/over/reduced scope), **~1/6 "failed"/cancelled**.
- Larger projects fail far more often than small ones — a core argument for decomposition and iterative delivery (Weeks 4, 10–11).
- Common cited causes: unclear/changing requirements, weak sponsorship, poor estimation, inadequate risk management, communication breakdowns. **Every one of those is a topic in this course.**
- Caution for students: these studies are debated (definitions of "success," sampling). The point isn't the exact percentage; it's that the base rate is bad enough that method matters.

### 9. What does a project manager actually do?
- **Integrator** — nobody else owns the whole. The PM makes the pieces (scope, schedule, budget, vendors, people) fit.
- Daily reality: planning, tracking, removing blockers, escalating, communicating status up/down/sideways, managing risk, negotiating scope, protecting the team.
- Skills mix: ~half "technical PM" (scheduling, EVM, risk analysis), half leadership/communication, plus enough domain fluency to call BS.
- What a PM is *not*: not the technical lead, not the person who writes the code, not a note-taker. If the PM is the smartest engineer in the room, something is mis-staffed.

### 10. The knowledge landscape you're entering
- **PMI** (Project Management Institute) and the **_PMBOK Guide_** — the predictive/plan-driven canon. Organized (7th ed) around 12 *principles* and 8 *performance domains*; earlier editions around 10 *knowledge areas* and 5 *process groups*. Schwalbe 9e follows the knowledge-area structure, which maps cleanly to our weeks.
- **The Agile movement** — 2001 Manifesto, 4 values / 12 principles; **Scrum** and **Kanban** as the dominant frameworks. Weeks 10–11.
- **Hybrid** — what most enterprises actually run. Neither camp wins; you pick per project and often per phase.
- **PRINCE2, ITIL, SAFe** — named so students recognize them; not covered in depth.

### 11. The Summit Outdoors case (introduce; full packet posted)
- 120-store outdoor-gear retailer, ~$450M annual revenue. Legacy POS is 14 years old, unsupported next year. Inventory system is a separate legacy app; the two reconcile nightly by batch and disagree often.
- **The project:** replace POS across all stores, stand up a new cloud e-commerce platform, and feed both plus the warehouse into one central data warehouse — 14 months, hard deadline driven by POS vendor end-of-support.
- Sponsor: VP of Retail Operations. Steering committee: CIO, CFO, VP Merchandising, VP Stores.
- We will charter it (Wk 3), scope it (Wks 4–5), schedule it (Wks 5–6), budget it (Wk 7), risk-analyze it (Wks 8–9), and plan its stakeholders and closeout (Wks 12, 14). Every assignment is a piece of this.

### 12. Course mechanics (walk the syllabus live)
- Deliverable calendar: 12 quizzes, 6 assignments, 7 labs, midterm, final.
- Generative-AI policy — read it aloud; it will come up.
- **Install this week:** Python 3.10+, a spreadsheet tool, Canvas access. Lab 00 verifies your setup and is due end of week.

---

## Worked example (do on the board)

**Prompt:** Summit's steering committee asks: *"Can we add support for the new self-checkout kiosks (not in the original scope) and still hit the 14-month date and the $6.2M budget?"*

Walk the triple-constraint reasoning out loud:
1. Self-checkout adds scope: new hardware integration, new payment flow, new training, new test cases (~40).
2. Date is fixed (vendor end-of-support). Budget is stated as fixed.
3. Therefore the absorbing variables are **quality** (less regression testing → more go-live defects) and **risk** (a payment-path defect in production is high-severity).
4. PM's move: quantify it — "self-checkout is ~6 weeks of team effort and ~$140K; to protect it we'd cut the pilot from 8 stores to 3, raising rollout risk. Options: (a) defer self-checkout to a phase 2, (b) extend 4 weeks and add $150K, (c) accept the added rollout risk with a documented contingency." Present, don't decide.

The lesson: the PM converts a yes/no question into an explicit, priced trade-off.

---

## In-class exercise (15 min, graded as in-class engagement)

In pairs: you've each been handed a one-paragraph description of a real-ish effort (samples provided: "migrate the company email to a new provider," "keep the email system running," "build a mobile app for curbside pickup," "answer customer tickets"). For each:
1. Project or operations? Defend it.
2. If a project: what's the unique deliverable, and roughly when would it *end*?
3. Name one stakeholder who would define "success" differently from the others.

Share two or three out to the room.

---

## Discussion prompts

- **(Graded Canvas post #1, due before Week 2.)** Find a publicly reported IT project failure from the last five years (news article, post-mortem, government audit). In ~200 words: what was the *management* failure underneath the technical symptoms? Which topic in our syllabus would most have helped? Reply to one classmate.
- In class: "A project that hits scope, schedule, and cost but delivers a system nobody adopts — did it succeed? Who is accountable?"
- In class: "Where is the line between healthy progressive elaboration and scope creep?" (We'll formalize this Week 4 — get their instincts now.)

---

## Key terms
project · operations · deliverable · progressive elaboration · triple constraint / competing constraints · scope · schedule · cost · quality · stakeholder · sponsor · program · portfolio · PMI · *PMBOK Guide* · Agile Manifesto · Scrum · Kanban · hybrid · project manager as integrator · business value · iron triangle

## Common misconceptions to preempt
- *"Temporary means short."* No — a temporary endeavor can run for years; it just has a defined end.
- *"The PM is the technical lead."* No — the PM integrates; the tech lead owns technical decisions.
- *"On time and on budget = success."* Necessary-ish, not sufficient. Value and adoption are the point.
- *"Agile means no planning / no documentation."* No — it means *just enough*, *just in time*, and *revisited often*. Covered Weeks 10–11.
- *"The CHAOS numbers are gospel."* They're contested; use them for the base-rate argument, not precision.

## Looking ahead
Week 2 places the project inside its organization: how company structure, culture, and the software development life cycle shape what the PM can actually do — and the five process groups that organize every following week.
