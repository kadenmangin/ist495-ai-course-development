# Week 2 — Systems Development Methodologies

**Reading:** DWT Ch. 2
**Advances course objectives:** 1 (compare methodologies, justify a choice)

## Week-level learning objectives
By the end of this week a student can:
1. Describe Waterfall, RAD, Agile (XP, Scrum), DevOps, and the Unified Process at a working level.
2. Place each methodology on a predictive-vs-adaptive spectrum and explain what drives that placement.
3. Apply a simple selection framework (project size, clarity of requirements, technical risk, business urgency) to recommend a methodology for a given project.
4. Explain why "which methodology is best" is the wrong question — the right question is fit to context.

## Slide outline with speaker notes

### 1. Why methodology choice matters
- The SDLC (Week 1) says *what* has to happen. Methodology says *how you sequence and pace it*. Get the fit wrong and you get the right activities at the wrong cadence — heavyweight process on a simple project, or no process on a risky one.

### 2. Waterfall — the predictive baseline
- Sequential: planning → analysis → design → implementation, each phase completed and signed off before the next starts.
- Strengths: clear milestones, easy to contract and budget, works when requirements are genuinely stable.
- Weaknesses: expensive to change course; the customer doesn't see working software until late; "requirements were signed off in month 1" is a poor defense when month 8 reveals they were wrong.

### 3. Rapid Application Development (RAD) and prototyping
- Compress the cycle with heavy user involvement and prototypes: build a rough working version fast, get feedback, refine.
- **Throwaway prototyping** (build to learn, discard) vs. **evolutionary prototyping** (the prototype becomes the product, incrementally hardened).
- Good fit when requirements are fuzzy but the domain is well understood and users are available.

### 4. Agile — values, then frameworks
- The Agile Manifesto (2001): individuals and interactions over processes and tools; working software over comprehensive documentation; customer collaboration over contract negotiation; responding to change over following a plan. (Values items on the right, but values the left more.)
- **Extreme Programming (XP)** — engineering-discipline-heavy: pair programming, test-driven development, continuous integration, small frequent releases. Best where code quality and changing requirements collide.
- **Scrum** — a lightweight project-management skeleton around Agile: fixed-length Sprints, a Product Backlog, a Sprint Backlog, a daily check-in, a Sprint Review and Retrospective. Doesn't prescribe engineering practices (teams often combine Scrum's cadence with XP's engineering discipline).
- Common thread: short cycles, frequent working increments, continuous re-prioritization.

### 5. DevOps
- Not strictly an SDLC methodology — a cultural and technical practice that closes the gap between building software and operating it: continuous integration/continuous delivery (CI/CD), automated testing and deployment pipelines, developers and operations sharing responsibility for production.
- Relevant here because it changes *implementation and beyond*: installation/conversion (Week 14) looks very different for a team that deploys continuously versus one that does one big release.

### 6. The Unified Process (UP)
- An iterative, use-case-driven, architecture-centric process (this course's diagrams — use case, class, state, sequence — are exactly UP's vocabulary).
- Four phases, each with iterations: **Inception** (is this worth doing, rough scope), **Elaboration** (nail the architecture, address top risks), **Construction** (build most of the functionality), **Transition** (deploy, get user feedback, stabilize).
- Positioned between Waterfall and pure Agile: iterative and risk-driven, but with more structure and documentation than XP/Scrum by default.

### 7. A selection framework
- Score a project (or a workstream within it) on:
  - **Requirements clarity/stability** — well understood and stable → predictive fits; volatile → adaptive fits.
  - **Project size/team size** — large, many teams → more structure needed (UP, scaled Agile); small team → lightweight Agile works fine.
  - **Technical risk/novelty** — high novelty → iterative, prototype early, don't commit to an architecture on paper alone.
  - **Business urgency and need for early value** — need something working soon → incremental/Agile beats Waterfall's "nothing ships until the end."
  - **Customer/user availability** — Agile and RAD assume users can engage continuously; if they can't, lean more predictive.
- The punchline: **most real programs are hybrid** — a well-understood, compliance-driven piece runs more like Waterfall/UP while a user-facing, fast-changing piece runs Agile. This mirrors what you'd find in a technology-project-management course too — methodology fit is a per-workstream decision, not a company-wide religion.

### 8. Applying this to Pulse Fitness
- The **member-facing booking experience** is exactly the kind of thing whose "right" workflow won't be obvious until members and instructors actually use it → favors **iterative/Agile**, with early prototypes.
- The **core membership/billing data model and its integration with the payment gateway** has fairly stable, well-understood requirements and real compliance/financial-accuracy stakes → favors a more **predictive, carefully-specified** approach.
- The **equipment tracking module** is small, low-risk, and well-understood → a good candidate for **RAD-style rapid prototyping** with the facilities coordinators.
- One program, three methodology fits — exactly the lesson of this week.

---

## Worked example (do on the board)

**Score three Pulse Fitness workstreams and recommend a methodology for each.**

| Workstream | Requirements clarity | Risk/novelty | Urgency | User availability | Recommendation |
|---|---|---|---|---|---|
| Member booking app UX | Low (nobody's sure what flow reduces complaints) | Medium | High (deadline pressure) | High (members, instructors nearby) | **Agile/iterative** — short cycles, test with real users each iteration |
| Membership/billing data + payment integration | High (billing rules are well understood; payment gateway contract is fixed) | Medium (integration risk) | High | Low (finance/ops are busy, engage periodically) | **More predictive** — specify the data model and integration contract carefully up front, verify against the gateway's API early (a UP-style "elaboration" risk check) |
| Equipment tracking | High (a simple inventory problem) | Low | Low | High (facilities coordinators are eager) | **RAD/prototype** — build a rough version with the coordinators in a week, refine |

Discuss: none of these get "Waterfall for the whole project" or "Scrum for the whole project" — the framework produces a **hybrid**, which is the realistic answer for nearly every program this size or larger.

---

## In-class exercise (15 min, graded as in-class engagement)

Each group gets a different one-line project description (a hospital's internal supply-ordering tool; a startup's brand-new mobile app with no existing users; a bank's core transaction-processing upgrade; a student club's event sign-up page). Score it on the four framework dimensions and recommend a methodology, with one sentence of justification per dimension. Two groups present; the class checks whether the reasoning (not just the answer) holds up.

---

## Discussion prompt

**(Graded Canvas post, due before Week 3.)** Scrum and XP are both "Agile," but Scrum is a project-management skeleton and XP is an engineering discipline. In ~200 words: could a team run Scrum without any of XP's engineering practices (no pair programming, no TDD, no CI)? What would you predict goes wrong if they tried to move fast without that discipline? Reply to one classmate.

---

## Key terms
Waterfall · Rapid Application Development (RAD) · throwaway vs. evolutionary prototyping · Agile Manifesto · Extreme Programming (XP) · pair programming · test-driven development (TDD) · continuous integration · Scrum · Sprint · Product Backlog · Sprint Backlog · DevOps · CI/CD · Unified Process (UP) · Inception / Elaboration / Construction / Transition · predictive vs. adaptive spectrum · hybrid methodology

## Common misconceptions to preempt
- *"Agile means no planning."* Agile re-plans constantly and frequently rather than planning once; it is not the absence of planning.
- *"Scrum and Agile are synonyms."* Scrum is one Agile framework among several (XP, Kanban, etc.); "doing Scrum" is not the same claim as "being Agile."
- *"DevOps is a methodology like Waterfall or Scrum."* It's a cross-cutting practice about the build/operate boundary; it can pair with almost any SDLC methodology.
- *"The Unified Process is just Waterfall with UML diagrams."* UP is explicitly iterative and risk-driven; the phases are not "do analysis, then never revisit it."
- *"One methodology should govern an entire large program."* Mature programs mix methodologies by workstream based on the selection framework, not by company-wide mandate.

## Looking ahead
Week 3 moves into the Planning phase in earnest: how a project like the Pulse Booking & Membership System gets selected, assessed for feasibility (technical, economic, organizational), chartered, and roughly planned before analysis begins. Assignment 1 (Feasibility Analysis & Project Charter) is assigned this week.
