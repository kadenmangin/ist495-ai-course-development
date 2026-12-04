# Week 14 — Installation, Conversion, and Organizational Change

**Reading:** DWT Ch. 13
**Advances course objectives:** 10 (installation/conversion strategy, organizational change); synthesizes 1–9

## Week-level learning objectives
By the end of this week a student can:
1. Compare direct, parallel, phased, and pilot conversion strategies and select one appropriate to a given risk profile.
2. Plan training and documentation as a real deliverable, not an afterthought.
3. Explain organizational change management and social informatics as they apply to systems adoption — why a correct, tested system can still fail to be used.
4. Synthesize the whole semester's arc (planning → analysis → design → implementation) into one coherent picture, in preparation for the final exam.

## Slide outline with speaker notes

### 1. A tested system is not yet an installed one
- Week 13 verified the system does what it's supposed to. Installation and conversion answer a different question: how do you actually get a working organization (Pulse's four studios, ~20 front-desk staff, ~35 instructors, ~9,000 members) from their old tools to this new one, without breaking operations along the way?

### 2. Conversion strategies
- **Direct (a.k.a. "big bang")** — cut over all at once; the old system is switched off the moment the new one goes live. Fastest and cheapest, but highest risk — any defect or missed training gap hits everyone immediately, with no fallback.
- **Parallel** — run the old and new systems simultaneously for a period, cross-checking results, before retiring the old one. Lowest risk (a safety net exists), but expensive and slow (double data entry, double the operational burden) and hard to sustain for long.
- **Phased** — convert one piece of functionality (or one location) at a time, in planned stages, until everything has moved. Balances risk and cost better than direct or full parallel; each stage is a smaller, more manageable bet.
- **Pilot** — convert one complete instance (one studio) fully to the new system first, learn from it, then roll the validated approach out to the rest. Effectively phased-by-location; especially well suited to Pulse, which already has four (soon five) naturally separate instances of "the same operation."
- **Recommendation for Pulse:** a **pilot-then-phased** strategy — convert one studio (say, Riverside) completely first, run it for a defined stabilization window, capture lessons, then phase the remaining studios in on a schedule that still comfortably clears the 8-month ClassSpot deadline (case packet) with buffer for the lessons learned at the pilot site to actually get applied.

### 3. Training and documentation
- Training must match the audience: front-desk associates (high turnover, need fast, task-focused training — "how do I check someone in," not a full system overview) differ from studio managers (need the reporting and schedule-management views) differ from instructors (need just enough to see their own schedule and roster, and ideally nothing else to learn).
- Documentation should be written for the task, not for the system's architecture — a front-desk quick-reference card beats a full manual for the associate who has thirty seconds between check-ins.
- Training timing matters: too early and people forget before go-live; too late and they're learning live in front of members. A pilot-then-phased conversion (above) naturally solves this — each subsequent studio's staff can be trained closer to their actual go-live date, using lessons from the pilot.

### 4. Organizational change management
- Technology projects fail to deliver value not because the system is wrong, but because the organization doesn't actually adopt it — people route around it, revert to old habits, or comply minimally while resenting it.
- Concrete levers: visible, genuine sponsorship (Renee Okafor communicating why this matters, not just IT); involving the people most likely to resist (instructors attached to ClassSpot) early and giving them real input, not just a training session after the decisions are made; making the new system's benefits tangible and early (the pilot studio's front desk seeing fewer booking-dispute conversations, fast); planning for a stabilization/"hypercare" period post-go-live where extra support is available and problems get fixed fast and visibly.

### 5. Social informatics
- **Social informatics** studies how information systems and the social context around them shape each other — a system doesn't just get "used," it changes how people relate to their work, to each other, and to authority, and those changes shape how (or whether) the system actually gets used back.
- Apply it to Pulse: the current three-tool chaos gives instructors real informal power (their personal ClassSpot following, workarounds only they know); a unified system that's technically "better" may be experienced by some instructors as a loss of autonomy or visibility, not a pure improvement — even if it objectively reduces member complaints. A rollout plan that only talks about efficiency, and never acknowledges or addresses this social dimension, is more likely to meet quiet resistance.
- The broader lesson for the course: **systems analysis and design doesn't end at "does it work correctly"** — the social and organizational reception of a system is itself something to analyze, plan for, and revisit, not a downstream HR problem unrelated to this course's discipline.

### 6. Course synthesis
- One pass across the whole semester, explicitly: **Planning** (Weeks 2–3: methodology choice, feasibility, charter) → **Analysis** (Weeks 4–7: requirements, use cases, class diagram, behavioral models) → **Design** (Weeks 9–12: build/buy/outsource, architecture, data layer, interface) → **Implementation** (Weeks 13–14: construction, testing, installation, conversion, change management).
- The recurring thread: every later artifact **consumes** an earlier one (class diagram from use-case descriptions; database schema from class diagram; test cases from use-case flows; training plans from the actual conversion strategy chosen) — this course is one continuous chain of decisions, not fourteen unrelated topics.

### 7. Final exam review
- Format: cumulative, weighted toward Weeks 8–14, plus an integrative design-review scenario (parallel to the midterm's diagnostic-problem style, at larger scale).
- Guaranteed content: a build/buy/outsource-style alternative-matrix problem; an architecture (coupling/cohesion/connascence) diagnostic; a data-layer/normalization problem; a conversion-strategy recommendation; and at least one question that asks you to trace one requirement all the way from a use case to a test case, across several weeks' models at once.
- Bring your annotated diagrams and case-packet notes from the whole semester.

---

## Worked example (do on the board)

**Choosing a conversion strategy under a specific risk profile.**

Scenario: leadership is nervous specifically about the **payment/membership-billing** piece (Week 9 flagged this as higher-stakes, more predictive-methodology territory) but confident about the booking-experience piece (already piloted with real users across several Agile iterations per Week 2).

Reasoning: the **billing piece** — errors here have direct financial and member-trust consequences — argues for a **parallel** run specifically on billing (old and new billing cross-checked for a full pay cycle before cutover), even if booking converts faster. The **booking piece** — already validated iteratively, lower blast radius if something's slightly off (a booking error is annoying, not a billing error) — can reasonably go **direct** at the pilot studio once acceptance testing (Week 13) passes.

Conclusion to draw explicitly: **conversion strategy, like methodology (Week 2) and architecture strategy (Week 9), does not have to be one uniform choice across the whole system** — different pieces can warrant different risk tolerances, chosen deliberately rather than defaulted.

---

## In-class exercise (15 min, graded as in-class engagement)

In groups: given a one-paragraph description of a different system going live (a hospital's new patient-intake kiosk; a university's new course-registration system; a retailer's new point-of-sale), recommend a conversion strategy with a one-sentence risk-based justification, name one training-audience distinction the rollout must account for, and name one concrete social-informatics risk (a loss of informal power, workaround, or resistance point) specific to that scenario.

---

## Discussion prompt
None graded this week — course wrap-up. Use the time to prepare your Assignment 6 submission and review for the final.

---

## Looking ahead
Final exam in finals week — cumulative, integrative scenario. Lab 06 (UI Wireframe & Form Validator) is due at the start of this week; Assignment 6 (UI Design & Installation/Conversion Plan), assigned in Week 12, is due in finals week, the day before the final exam.
