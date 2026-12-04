# Week 3 — Project Selection, Feasibility, Initiation, and Planning

**Reading:** DWT Ch. 3
**Advances course objectives:** 2 (feasibility, business case, charter)

## Week-level learning objectives
By the end of this week a student can:
1. Explain how organizations select projects from among competing candidates.
2. Assess technical, economic, and organizational feasibility for a systems project.
3. Write a business case that compares real alternatives, including a do-nothing option.
4. Write a project charter with measurable objectives, scope, and authority.
5. Describe what a baseline project plan contains without turning it into a full schedule (that's a project-management-course skill; here we produce the planning *inputs* a system project needs).

## Slide outline with speaker notes

### 1. Where projects come from
- Systems projects rarely appear from nowhere — they come from a **portfolio** of competing demands: growth opportunities, compliance pressure, operational pain, or (as with Pulse) an external forcing event (a vendor sunsetting a product).
- Organizations can't fund every good idea; project selection weighs strategic fit, cost, risk, and urgency against limited capacity.

### 2. Feasibility analysis — three lenses
- **Technical feasibility** — can we build/acquire this with the technology and skills available (or obtainable) in time? Ask: does the team have (or can it hire/contract) the needed skills; does the chosen architecture exist and work at this scale; is the timeline technically realistic?
- **Economic feasibility** — do the benefits justify the cost? Build a lightweight cost-benefit case: one-time costs, ongoing costs, tangible benefits (labor saved, complaints reduced → retention), intangible benefits (member goodwill, brand risk avoided). A simple payback-period view is usually enough at this stage; heavier financial modeling (NPV, IRR) belongs to a dedicated project-finance course.
- **Organizational feasibility** — will the people affected actually accept and use it? Sponsorship strength, user buy-in, fit with culture and existing skills, change-management appetite. The most commonly underweighted lens — a technically perfect, economically justified system still fails if the instructors and front desk quietly route around it.

### 3. The business case
- Structure: (1) problem/opportunity, quantified; (2) options considered, **always including do-nothing**; (3) feasibility read on each surviving option; (4) recommendation and rationale; (5) assumptions and constraints.
- For Pulse: do-nothing means "ClassSpot's small-business tier disappears in 8 months and Pulse has no booking system" — a option that's easy to score (badly) but must still be named explicitly so the decision-makers see what they're rejecting and why.
- Options to actually compare at this stage (before Week 9 goes deep on build/buy/outsource): "do nothing," "buy time with a stopgap (extend/replace just the booking piece minimally)," and "commit to the full PBMS program described in the case packet." Week 9 revisits *how* to acquire the PBMS once the program itself is approved.

### 4. The project charter
- A short (1–3 page) document that **authorizes** the project and names who has authority to spend resources on it. Contents: purpose/justification (tied to the business case), **measurable** objectives and success criteria, high-level scope (and explicit exclusions), high-level risks, a summary timeline and budget, key stakeholders, the named project lead and their authority level, sponsor signature.
- The charter is deliberately **high-level** — no use-case diagrams, no class diagrams, no detailed schedule. That detail is what Weeks 4–12 exist to produce.
- Measurable objectives, done right: not *"reduce booking complaints,"* but *"reduce booking-related complaints from ~150/month to under 40/month within 90 days of full rollout."* Not *"launch before the deadline,"* but *"all four studios live on PBMS booking by [Month 8], the ClassSpot sunset date."*

### 5. Assumptions, constraints, and scope at charter altitude
- **Constraint** — a hard limit (the 8-month deadline; the $310,000 ceiling; no disruption to active bookings). Non-negotiable unless formally changed.
- **Assumption** — something taken as true for planning that could be wrong (the payment gateway's API is usable as-is; front-desk turnover doesn't spike during rollout). Every assumption is a candidate risk if it turns out false.
- **Scope at this altitude** is a paragraph, not a diagram: "PBMS covers membership management, class scheduling with waitlists, front-desk check-in, and equipment tracking, across all Pulse studios including the planned fifth location. It does not cover payment processing itself, a public marketing site, or a loyalty program."

### 6. The baseline project plan — what a systems analyst contributes
- A full schedule/WBS/resource plan is a project-management artifact; in this course, your contribution is the **planning inputs**: a rough phase-level timeline (tying to the SDLC phases), the resources/skills needed per phase, and the top risks that could blow up the schedule (e.g., "if the build/buy/outsource decision drags past Month 4, architecture and construction get squeezed against the fixed deadline").
- This is also where you name **milestones** a steering group would actually track: feasibility approved, requirements signed off, design-strategy decided, architecture/design approved, construction complete, each studio converted.

### 7. Governance — who decides what
- Name a lightweight decision structure now, because Week 4 onward will surface change requests: the sponsor (Renee Okafor) approves scope/budget/deadline changes; the project lead approves changes within a small threshold; studio managers are consulted on anything touching daily operations.
- This is not heavyweight change-control process for its own sake — it's answering, in advance, *"who do I go to when something has to change?"* so that question doesn't get answered ad hoc mid-project.

---

## Worked example (do on the board)

**A one-paragraph business case for Pulse, with a feasibility read on each option.**

- **Option 1: Do nothing.** Cost: ~$0 near-term. Feasibility: technically trivial, economically appears "free" but ignores the coming cliff, organizationally fails the moment ClassSpot shuts off — no booking system at all. **Reject.**
- **Option 2: Stopgap — migrate booking only to another off-the-shelf consumer app.** Cost: low (~$15–30K migration + new subscription fees). Technical feasibility: high (minimal integration). Economic feasibility: cheap now, but doesn't fix the equipment-tracking or cross-studio-visibility problems, and likely needs replacing again within 1–2 years as Pulse grows to 5–6 studios — cost deferred, not avoided. Organizational feasibility: low disruption short-term, but doesn't address instructor/front-desk pain with juggling three tools. **Feasible but doesn't solve the actual problem — recommend against, note as a fallback if the full program's timeline slips.**
- **Option 3: Build/acquire the full PBMS** (per the case packet scope). Cost: ~$310K one-time. Technical feasibility: real but manageable risk, concentrated in the build-vs-buy decision (Week 9) and the payment-gateway integration. Economic feasibility: plausible payback within 12–18 months from reduced complaints/churn and administrative time saved, assuming the benefit estimates hold — flag this as the case's biggest assumption. Organizational feasibility: the real risk — instructor resistance to losing ClassSpot and front-desk training time under a tight deadline; recommend an explicit change-management budget line (already reflected in the case packet's cost picture) and a phased studio-by-studio rollout (Week 14) rather than a single flip. **Recommend, with named risks and a phased conversion commitment.**

---

## In-class exercise (15 min, graded as in-class engagement)

In groups: write a **half-page charter skeleton** for the PBMS project using only the case packet: purpose (2 sentences), 4 measurable objectives (at least one each touching schedule, cost, a booking-experience metric, and equipment visibility), scope in/out (3 bullets each), top 3 risks (cause → risk → effect form if you can), and who has authority over what. Two groups share; the class checks whether each "objective" is actually measurable.

---

## Discussion prompt

**(Graded Canvas post, due before Week 4.)** Of the three feasibility lenses (technical, economic, organizational), which do you think is hardest to assess honestly *before* a project starts, and why? Give a concrete example — from Pulse or from your own experience with a piece of software your workplace, school, or team adopted — where that lens was underestimated. Reply to one classmate.

---

## Key terms
project selection / portfolio · technical feasibility · economic feasibility · organizational feasibility · business case · do-nothing option · project charter · measurable objective · scope in/constraints/assumptions · baseline project plan · milestone · project governance / decision authority

## Common misconceptions to preempt
- *"Economic feasibility just means 'is it affordable.'"* It means benefits justify cost across real alternatives — affordability without benefit justification is not economic feasibility.
- *"Organizational feasibility is a soft, optional check."* It is the most commonly underweighted lens and a leading cause of technically successful systems nobody actually uses.
- *"A charter should include the detailed plan."* A charter authorizes and sets direction at high altitude; detailed models and schedules come later and are explicitly out of charter scope.
- *"Do-nothing isn't a real option, so skip it."* Do-nothing must always be named and scored, even when it's clearly the wrong choice — it's the baseline every other option is justified against.

## Looking ahead
Week 4 begins the Analysis phase: how to actually determine requirements from the people who will use the system — interviews, JAD sessions, questionnaires, document analysis, and observation — and how to combine techniques rather than rely on just one. Assignment 1 (Feasibility Analysis & Project Charter) is due at the start of Week 4; Assignment 2 (Requirements Determination) is assigned this week.
