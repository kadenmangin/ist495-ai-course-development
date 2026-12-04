# Week 4 — Scope Management: Requirements, Scope Statement, and the WBS

**Reading:** Schwalbe 9e, Chapter 5
**Advances course objectives:** 3 (define and control scope)

## Week-level learning objectives
By the end of this week a student can:
1. Distinguish product scope from project scope, and requirements from scope.
2. Describe methods for eliciting and documenting requirements and evaluate requirement quality.
3. Write a project scope statement, including explicit exclusions and acceptance criteria.
4. Decompose scope into a work breakdown structure (WBS) that satisfies the 100% rule and the appropriate level of decomposition.
5. Write WBS-dictionary entries for work packages.
6. Define scope creep and gold plating and explain how "validate scope" and "control scope" prevent them.

---

## Slide outline with speaker notes

### 1. Why scope is the root knowledge area
- Schedule estimates *the work*. Budget prices *the work*. Risk analyzes *the work*. Quality verifies *the work*. If "the work" (scope) is wrong, every downstream plan is wrong.
- The single most cited cause of IT project failure is unclear or changing requirements. This is the week that addresses it.

### 2. Two scopes and one distinction
- **Product scope** — the features and functions of the thing you're building ("the POS supports split tender, returns without receipt, and offline mode").
- **Project scope** — the work required to deliver that product ("procure hardware, configure software, integrate payment, migrate data, pilot, train, roll out to 120 stores, hand off to operations").
- **Requirement** — a documented capability or condition the solution must meet. Requirements *feed* product scope; product scope *drives* project scope.
- Completion is judged differently: product scope against **requirements**; project scope against the **project management plan**.

### 3. Plan scope management (briefly)
- Up front you decide *how* scope will be defined, validated, and controlled — the rules of the game — and record it in the scope management plan and requirements management plan. Small teams do this lightly; regulated programs do it heavily.

### 4. Collecting requirements — methods
- **Interviews** — depth, one stakeholder at a time; watch for the loudest-voice bias.
- **Workshops / JAD sessions** — cross-functional, resolve conflicts live, fast.
- **Observation ("job shadowing")** — catches what people *do* vs. what they *say*; essential for a POS (watch a real closing shift).
- **Prototypes / wireframes** — feedback on something concrete; great for the e-commerce UI.
- **Surveys / questionnaires** — breadth, many store managers at once.
- **Document analysis** — existing procedures, the old system's config, regulatory texts (PCI-DSS, sales-tax rules).
- **Facilitated brainstorming, affinity grouping, nominal group technique** — generate and prioritize.
- Prioritization: **MoSCoW** (Must / Should / Could / Won't-this-time), or numeric weighting. Every requirement needs a priority or the schedule can't be cut later.

### 5. What a good requirement looks like
- **Clear** — one interpretation.
- **Testable / verifiable** — you can design a test that passes or fails. "Fast checkout" is not testable; "≤ 45s median transaction time on reference hardware" is.
- **Feasible** — buildable within constraints.
- **Necessary** — traces to a business objective; no orphan features.
- **Consistent** — doesn't contradict another requirement.
- **Uniquely identified and traceable** — an ID that follows it into design, build, and test (a **requirements traceability matrix**).
- Exercise the class: rewrite three bad requirements into testable ones.

### 6. The project scope statement
- Elaborates the charter's high-level scope into detail the team can plan against. Typical contents:
  - **Product scope description** — what the solution does, in enough detail to design.
  - **Deliverables** — the tangible outputs (configured POS build, integration services, migrated data set, trained staff, run-book).
  - **Acceptance criteria** — how each deliverable will be judged done and acceptable.
  - **Exclusions** — *what is explicitly NOT in scope.* This paragraph prevents more disputes than any other. ("Self-checkout kiosks, loyalty-program redesign, and warehouse robotics are out of scope for this project.")
  - **Constraints and assumptions** — carried and refined from the charter.
- Teaching emphasis: **exclusions and acceptance criteria are graded heavily in Assignment 2** because students routinely skip them.

### 7. The work breakdown structure (WBS)
- Definition: a **deliverable-oriented hierarchical decomposition** of the total scope of work. Each descending level is more detail. The lowest level is a **work package**.
- **It is not** a task list, an org chart, or a schedule. It contains **100% of the work and only that work** — the **100% rule**, applied at every level (a parent = the sum of its children).
- Decompose by: **deliverable/product** (POS, E-commerce, Data Warehouse, Rollout, PM), or by **phase** (Initiate, Design, Build, Pilot, Roll out, Close), or a mix. Pick one logic per branch.
- **How far to decompose** — the "8/80 rule" of thumb: a work package is between ~8 and ~80 labor hours, can be estimated and assigned to one owner, and can be tracked to done. Stop when further breakdown doesn't improve estimating or control.
- Number every element (1, 1.1, 1.1.1 …) — the **code of accounts** — so cost and schedule can roll up to it.

### 8. WBS dictionary
- One entry per work package: ID, name, description of work, responsible owner, deliverable(s), acceptance criteria, resources, effort/cost estimate, predecessor work, assumptions.
- The WBS shows *what*; the dictionary removes ambiguity about *exactly what that box means*. Two people reading "1.3.2 Payment integration" should picture the same work after reading its dictionary entry.

### 9. Scope baseline
- **Scope baseline = approved scope statement + WBS + WBS dictionary.** This is what you measure against and what change control protects. "Is this in scope?" is answered by the baseline, not by memory or by whoever is loudest.

### 10. Scope creep and gold plating
- **Scope creep** — uncontrolled expansion: requirements added without a change request, without impact analysis, without moving the schedule/budget. Usually well-intentioned, always corrosive.
- **Gold plating** — the team adds features nobody asked for ("it would be cool if the receipt had a QR code survey"). Consumes budget, adds risk and test surface, isn't credited as value.
- Both are controlled by: a clear baseline, a change process everyone knows, and the discipline to route additions through it.

### 11. Validate scope vs. control scope
- **Validate scope** — a *monitoring & controlling* process where the customer/sponsor **formally accepts** completed deliverables (a signed acceptance, a demo sign-off). It's about *acceptance*, and it's done with the stakeholder.
- **Control scope** — monitoring scope status and managing changes to the scope baseline (via integrated change control). It's about *preventing unauthorized change* and handling authorized change cleanly.
- Contrast with **quality control**, which checks *correctness* of deliverables (internal); validate scope checks *acceptability* (with the customer). QC usually precedes validate scope.

### 12. Lab 01 and Assignment 2 preview
- **Lab 01 (WBS Builder & Validator):** you'll write Python that ingests a WBS as structured data and checks it — unique IDs, parent/child integrity, the 100% rule on effort roll-ups, decomposition depth, and orphan detection — then emits a WBS dictionary skeleton. Starter code and tests provided.
- **Assignment 2 (Scope Statement & WBS for Summit):** a full scope statement (with exclusions + acceptance criteria) and a WBS to at least three levels on the deliverable branches, plus dictionary entries for five work packages. Rubric in the assignment file.

---

## Worked example (do on the board)

**Build the top two WBS levels for Summit, deliverable-oriented, and check the 100% rule.**

```
1  Summit Store Systems Modernization
├─ 1.1  Project Management
│   ├─ 1.1.1 Planning & baselines
│   ├─ 1.1.2 Monitoring & control
│   └─ 1.1.3 Closeout
├─ 1.2  POS System
│   ├─ 1.2.1 Requirements & design
│   ├─ 1.2.2 Software configuration
│   ├─ 1.2.3 Payment integration
│   ├─ 1.2.4 Hardware procurement & staging
│   └─ 1.2.5 POS test & UAT
├─ 1.3  E-Commerce Platform
│   ├─ 1.3.1 Platform setup & environments
│   ├─ 1.3.2 Catalog & merchandising
│   ├─ 1.3.3 Cart & checkout
│   ├─ 1.3.4 Payment & tax services
│   └─ 1.3.5 E-commerce test & UAT
├─ 1.4  Central Data Warehouse
│   ├─ 1.4.1 Warehouse build
│   ├─ 1.4.2 POS data feed
│   ├─ 1.4.3 E-commerce data feed
│   ├─ 1.4.4 Inventory/warehouse feed
│   └─ 1.4.5 Reconciliation & reporting
├─ 1.5  Store Rollout
│   ├─ 1.5.1 Pilot (8 stores)
│   ├─ 1.5.2 Rollout waves (112 stores)
│   ├─ 1.5.3 Network readiness
│   └─ 1.5.4 Hypercare & stabilization
└─ 1.6  Training & Change Management
    ├─ 1.6.1 Curriculum development
    ├─ 1.6.2 Train-the-trainer
    └─ 1.6.3 Store associate training delivery
```

Checks to do live:
- **100% rule at level 1:** does 1.1–1.6 together cover *all* the work in the charter, and *only* that work? (Is data migration inside 1.2/1.3/1.4, or missing? Add it explicitly if missing — this is how you catch scope gaps.)
- **Consistent decomposition logic:** every level-2 branch is a deliverable, not a phase — good. Don't mix "1.7 Testing Phase" in as a sibling; testing lives inside each deliverable.
- **Exclusions cross-check:** self-checkout, loyalty redesign — confirm they appear nowhere.

---

## In-class exercise (15 min, graded as in-class engagement)

Each group takes one level-2 branch above and decomposes **1.x.y** work packages down one more level, then writes a full WBS-dictionary entry for **one** work package (ID, work description, owner role, deliverable, acceptance criteria, rough effort). Swap entries with another group and critique: could you plan and verify that work package from the entry alone, or is it still ambiguous?

---

## Discussion prompts

- **(Graded Canvas post #4, due before Week 5.)** Think of a project (school, work, personal) where scope grew without anyone deciding to grow it. In ~200 words: at what specific moment should someone have written a change request, and what would have made that easier to do? Reply to one classmate.
- In class: "Is a WBS organized by deliverable or by phase 'more correct'? When would you choose each?"
- In class: "Acceptance criteria are negotiated with the customer *before* the work. What's the risk of writing them after?"

---

## Key terms
product scope vs. project scope · requirement · requirements elicitation (interview, workshop/JAD, observation, prototype, survey, document analysis) · MoSCoW · testable/verifiable requirement · requirements traceability matrix · project scope statement · deliverable · acceptance criteria · scope exclusions · work breakdown structure (WBS) · deliverable-oriented decomposition · work package · 100% rule · 8/80 rule · code of accounts · WBS dictionary · scope baseline · scope creep · gold plating · validate scope · control scope · quality control vs. validate scope

## Common misconceptions to preempt
- *"The WBS is a to-do list / task list."* No — it's a deliverable-oriented decomposition of scope; verbs-and-tasks come later in schedule planning.
- *"Leaving exclusions out is fine if the scope statement is detailed."* No — undocumented exclusions are where disputes start; name them explicitly.
- *"Validate scope and control quality are the same check."* No — QC verifies correctness internally; validate scope obtains the customer's formal acceptance.
- *"Any requirement the sponsor wants is automatically necessary."* Necessity means it traces to a business objective; challenge orphans.
- *"Decompose everything as far as possible."* Stop when more detail no longer improves estimating or control; over-decomposition creates tracking overhead.

## Looking ahead
Week 5 turns the WBS work packages into a schedule: defining activities, sequencing them into a network, estimating durations, and running the critical path method to find the project's shortest possible duration and its float. Assignment 2 (Scope & WBS) is due at the start of Week 5.
