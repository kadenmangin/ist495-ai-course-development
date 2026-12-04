# Week 10 — Agile and Scrum I: Mindset, Framework, Estimation

**Reading:** Schwalbe 9e, Chapter 6 Agile sections + the posted *Scrum Guide* (2020)
**Advances course objectives:** 1 (approaches), 7 (apply Scrum/Kanban)

## Week-level learning objectives
By the end of this week a student can:
1. State the four values and summarize the twelve principles of the Agile Manifesto, and explain "empirical process control" (transparency, inspection, adaptation).
2. Describe the Scrum framework end to end: the three accountabilities, five events, three artifacts, and their commitments.
3. Write user stories with acceptance criteria and apply INVEST; explain the product backlog and refinement.
4. Estimate with story points and planning poker, and explain relative vs. absolute estimation.
5. Define velocity and use it for lightweight forecasting; describe a burndown and a burnup chart.
6. Explain where Scrum fits — and doesn't — in an enterprise IT integration program like Summit.

---

## Slide outline with speaker notes

### 1. Why adaptive approaches exist
- Predictive planning assumes you can know the requirements and the path up front. For novel, fast-changing, feature-decomposable work (Summit's e-commerce site), that assumption is false and expensive.
- Adaptive approaches replace "plan the whole thing, then build it" with "build a small slice, get real feedback, re-decide what's next."
- The cost of change curve: predictive assumes it rises steeply over time; Agile practices (small batches, automated tests, continuous integration) try to flatten it.

### 2. The Agile Manifesto (2001)
- **Four values** — *we value the items on the right, but we value the items on the left more*:
  1. **Individuals and interactions** over processes and tools
  2. **Working software** over comprehensive documentation
  3. **Customer collaboration** over contract negotiation
  4. **Responding to change** over following a plan
- **Twelve principles** — highlights to discuss: early and continuous delivery of value; welcome changing requirements even late; deliver frequently (weeks not months); business and developers work together daily; build projects around motivated individuals; face-to-face conversation; working software is the primary measure of progress; sustainable pace; technical excellence; simplicity (maximize work *not* done); self-organizing teams; regular reflection and tuning.
- Misread to correct now: none of this says "no planning" or "no documentation" — it says *just enough*, *frequently revised*.

### 3. Empirical process control — the engine under Scrum
- Three pillars:
  - **Transparency** — the work and progress are visible to those doing and receiving it (shared Definition of Done, visible backlog and board).
  - **Inspection** — check artifacts and progress toward goals frequently (the five events are the inspection points).
  - **Adaptation** — adjust as soon as inspection shows drift.
- Five Scrum **values** that make it work socially: commitment, focus, openness, respect, courage.

### 4. Scrum — accountabilities (roles)
- **Product Owner** — accountable for maximizing the value of the product; owns and orders the Product Backlog; the single voice for "what and why"; available to the team. (At Summit: a merchandising leader for the e-commerce product.)
- **Scrum Master** — accountable for the team's effectiveness and for Scrum being understood and enacted; a coach and impediment-remover, *not* a project manager or a boss. Serves the team, PO, and organization.
- **Developers** — the people doing the work of creating a usable increment each Sprint (engineers, testers, designers — "Developers" is the Scrum term for all of them). Self-managing: they decide *how*, and how much to take into a Sprint.
- The **Scrum Team** is small (typically ≤ 10), cross-functional, no sub-teams, no hierarchy.

### 5. Scrum — events
- **The Sprint** — the container, a fixed length ≤ 1 month (commonly 2 weeks). A new Sprint starts immediately after the previous one. No changes that endanger the Sprint Goal; scope may be clarified/renegotiated with the PO.
- **Sprint Planning** — start of the Sprint. Topics: *Why* (Sprint Goal), *What* (backlog items selected), *How* (enough of a plan to start). Output: **Sprint Backlog**.
- **Daily Scrum** — 15 min, Developers, every working day. Inspect progress toward the Sprint Goal, replan the day. Not a status report to the manager.
- **Sprint Review** — end of the Sprint. Inspect the Increment with stakeholders, get feedback, adapt the Product Backlog. A working demo, not slides.
- **Sprint Retrospective** — after the Review, before the next Planning. The team inspects itself (people, relationships, process, tools) and commits to improvements.

### 6. Scrum — artifacts and their commitments
- **Product Backlog** — the ordered, emergent list of everything that might be needed. Commitment: the **Product Goal** (the future state the product is working toward).
- **Sprint Backlog** — the Sprint Goal + items selected + the plan to deliver them. Commitment: the **Sprint Goal** (the single objective for the Sprint).
- **Increment** — a concrete, usable step toward the Product Goal; must meet the **Definition of Done** to be part of the Increment. Commitment: the **Definition of Done** (the shared quality/completeness standard).
- **Product Backlog refinement** — ongoing activity (not an event) to add detail, estimates, and order to upcoming items.

### 7. User stories and acceptance criteria
- Format: *"As a **\<role>**, I want **\<capability>** so that **\<benefit>**."* — keeps the focus on who and why, not implementation.
- **Acceptance criteria** — the conditions that make the story "done and correct," written before the story is pulled into a Sprint. Often Given/When/Then.
- **INVEST** — good stories are **I**ndependent, **N**egotiable, **V**aluable, **E**stimable, **S**mall, **T**estable.
- **Epics** (big, to be split) → **stories** (fit in a Sprint) → **tasks** (hours of work, Developers' breakdown).
- Not everything is a user story — enablers, spikes (time-boxed research), and defects also live in the backlog.

### 8. Estimation — story points and planning poker
- **Story points** — a *relative* measure of size/effort/complexity/uncertainty, not hours. A 2 is roughly twice a 1; an 8 is "big and a bit uncertain."
- Why relative: humans compare well and estimate absolute time badly; points decouple "size" from "how fast this particular team goes."
- **Planning poker** — team members privately pick a card (often a modified Fibonacci: 1, 2, 3, 5, 8, 13, 20, 40, 100), reveal simultaneously, discuss the outliers, re-vote. Converges understanding, not just a number.
- **Reference stories** — anchor the scale ("this login story is our '3'").
- Large items (≥ 13/20) must be split before they enter a Sprint.
- Alternatives to mention: t-shirt sizing, #NoEstimates / story counting, affinity estimation.

### 9. Velocity and lightweight forecasting
- **Velocity** — points of *accepted* (Done) work per Sprint. Team-specific; not comparable across teams; not a productivity target to maximize (Goodhart's Law — it gets gamed).
- Use the **average of the last 3–6 Sprints** and a range (min–max) for forecasting.
- Forecast: `Sprints remaining ≈ points remaining in scope / velocity`. Overlay onto a **release burnup** (scope line + completed line) so added scope is visible.
- Velocity stabilizes after ~3 Sprints; early velocity is noisy — don't commit dates off Sprint 1.

### 10. Burndown vs. burnup
- **Sprint burndown** — remaining work (points or task-hours) vs. days left in the Sprint. Trending flat = not converging; cliff at the end = work claimed Done late (or a Definition-of-Done problem).
- **Release/product burnup** — two lines: total scope and total completed, over Sprints. Advantage over burndown: **scope changes are visible** as the top line moving, instead of being hidden.
- We build both in Lab 05.

### 11. Where Scrum fits in the Summit program
- **Good fit:** e-commerce site (features decomposable, PO available, market changing, value from partial delivery).
- **Poor fit as-is:** the 120-store hardware rollout (all-or-nothing per store, logistics-driven, regulated payment flows) — better run predictively, possibly with Kanban for the wave logistics (Week 11).
- **The program is hybrid:** an Agile e-commerce team, a predictive rollout track, a Kanban integration/ops queue — coordinated at the program level. This is the realistic picture and it's Week 11's main theme.

---

## Worked example (do on the board)

**From epic to estimated stories, then a forecast.**

Epic: *"Customer can buy online."* Split with the PO:

| Story | INVEST check | Points (planning poker result) |
|---|---|---|
| As a shopper, I can search the catalog so that I can find products | S? borderline — split search filters out | 5 |
| As a shopper, I can view a product detail page so that I can decide | ok | 3 |
| As a shopper, I can add/remove items in a cart so that I can plan a purchase | ok | 5 |
| As a shopper, I can check out with a saved card so that I can buy quickly | too big (payment + tax + fraud) → split | 13 → split into 5 + 5 + 3 |
| As a shopper, I get an order confirmation email so that I have a record | ok | 2 |

Post-split backlog for this epic ≈ 5 + 3 + 5 + (5+5+3) + 2 = **28 points**.

Team velocity over last 4 Sprints: 18, 22, 20, 24 → average ≈ **21**, range 18–24. Sprints for this epic ≈ 28 / 21 ≈ **1.3**, so **2 Sprints** (round up), 1–2 with the optimistic velocity. If the PO adds a "guest checkout" story (5 pts) mid-way, the **burnup top line rises** and the forecast moves to ~1.6 → still 2 Sprints, now with less slack — and that trade-off is visible to stakeholders instead of hidden.

---

## In-class exercise (15 min, graded as in-class engagement)

Give each group an epic for the Summit e-commerce product (e.g., "customer can return an online order," "merchandiser can manage a promotion"). In 10 minutes:
1. Split into 3–6 stories in the As-a/I-want/so-that form; add one acceptance criterion each.
2. Run one round of planning poker on the scale 1,2,3,5,8,13 (assign a reference "3").
3. Flag any story ≥ 13 and say how you'd split it.
4. Given a velocity of 20 ± 4, how many Sprints for your epic?

Two groups present; class checks INVEST and that acceptance criteria are testable.

---

## Discussion prompts

- **(Graded Canvas post #9, due before Week 11.)** "Velocity is not a productivity target." In ~200 words: what happens when a manager sets a velocity goal or compares two teams' velocities? Give a concrete failure mode and a better metric to ask for. Reply to one classmate.
- In class: "The Scrum Master 'has no authority.' How do they actually get an organizational impediment removed?"
- In class: "A stakeholder wants a fixed scope, fixed date, and fixed price for the e-commerce site. What can Agile honestly offer them instead?"

---

## Key terms
Agile Manifesto (4 values, 12 principles) · empirical process control · transparency / inspection / adaptation · Scrum values · Product Owner · Scrum Master · Developers · Scrum Team · Sprint · Sprint Planning · Daily Scrum · Sprint Review · Sprint Retrospective · Product Backlog · Sprint Backlog · Increment · Product Goal · Sprint Goal · Definition of Done · backlog refinement · user story · acceptance criteria · INVEST · epic / story / task · spike · story point · relative estimation · planning poker · reference story · velocity · release burnup · sprint burndown · Goodhart's Law

## Common misconceptions to preempt
- *"Agile means no plan and no docs."* It means minimal, just-in-time, frequently-revised plans and docs — not none.
- *"Scrum Master = project manager."* The Scrum Master is a coach and impediment-remover with no authority over the team's work or people.
- *"Story points are hours."* They're a relative size measure; the hours-per-point rate is what velocity captures, per team.
- *"Higher velocity = better team."* Velocity is a planning input, team-specific and gameable; it is not a performance score.
- *"The Daily Scrum is a status meeting for the manager."* It's the Developers replanning their day toward the Sprint Goal.
- *"Everything in the backlog is a user story."* Enablers, spikes, and defects belong there too.

## Looking ahead
Week 11: sprint execution and flow, Kanban and WIP limits, scaling frameworks (SAFe/LeSS at survey depth), hybrid / "water-Scrum-fall," Agile contracting, and a decision framework for choosing an approach per workstream in an integration program. Lab 04 (Monte Carlo Risk Simulation) is due; Lab 05 (Scrum Metrics & Burndown) is assigned.
