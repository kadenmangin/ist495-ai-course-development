# Midterm Exam — Solutions and Grading Key

**IST 420: Systems Analysis and Design** · 100 points · Instructor / TA key

---

## Section I — Multiple Choice & Short Answer (38)

| Q | Ans | Note |
|---|---|---|
| 1 | **B** | Translator between business and technical worlds. |
| 2 | **B** | Objects, structure and behavior over time. |
| 3 | **B** | Sequential, phase-gated. |
| 4 | **B** | Lightweight PM skeleton around Agile. |
| 5 | **D** | Instructor preference isn't a framework factor. |
| 6 | **B** | Can it be built/acquired with available tech/skills in time. |
| 7 | **C** | Technically sound + economically justified, still unused → organizational. |
| 8 | **B** | Do-nothing, always scored. |
| 9 | **A** | Constraint = hard limit; assumption = taken as true, could be wrong. |
| 10 | **B** | Interviews for depth. |
| 11 | **B** | Loudest-voice/hierarchy bias. |
| 12 | **A** | Functional = what; nonfunctional = quality/constraint. |
| 13 | **B** | Complete, valuable interaction. |
| 14 | **B** | Shared/required (include) vs. optional/conditional (extend). |

Scoring: 2 pts each, no partial credit on MC.

**Q15 (5 pts).** Model: No methodology is universally best — fit depends on requirements clarity/stability, project/team size, technical risk, urgency, and user availability. The right question is "given this project's profile on these factors, which methodology (or hybrid) fits?" Rubric: 3 pts for rejecting a universal ranking, 2 pts for naming the framework's actual factors.

**Q16 (5 pts).** Model: A questionnaire alone gives breadth but not depth/nuance, is subject to self-selection bias (who bothers to respond and what they emphasize), and can't surface issues respondents don't think to mention — it should be paired with interviews/observation. Rubric: 3 pts for a specific named weakness (not "it has limits"), 2 pts for naming what it should be paired with.

---

## Section II — Diagram Diagnosis (37)

### Problem A (12)
Three of the four items are genuinely flawed (accept any three correctly identified and explained):
1. **"Join Waitlist" «include»s "Book a Class."** Wrong — joining a waitlist only happens *conditionally* (class is full), which is the textbook «extend» case, not a required/shared «include».
2. **"Verify Active Membership" «extend»s both use cases.** Wrong — verifying membership is *always* required before either booking flow proceeds; that's «include», not «extend» (which is for optional/conditional behavior).
3. **Payment Gateway associated with "Check In at Front Desk."** Wrong — the payment gateway has no role in checking a member in; this association shouldn't exist at all.
4. **"Cancel a Booking" generalizes "Book a Class."** Wrong — there is no is-a relationship between these use cases; generalization doesn't apply here at all.

**A1 (6):** 2 pts each for 3 correctly identified-and-explained items (1 identification + 1 explanation each).
**A2 (6):** 2 pts each for the correct fix: (1) change to «extend»; (2) change to «include»; (3) remove the association entirely; (4) remove the generalization entirely (no relationship should exist between these two use cases).

### Problem B (15)

**B1 (5).** The two associations directly contradict each other (Week 6's flagged defect): one says many Bookings to one ClassSession (correct), the other says many ClassSessions to one Booking (backwards). Only **one** association should exist: `ClassSession "1" —— "0..*" Booking` (one class session has zero or more bookings; each booking belongs to exactly one class session).

**B2 (5).** `Equipment` → `MaintenanceRecord` is not a genuine is-a relationship (a maintenance record is not a kind of equipment) — a clear misuse of generalization. The correct relationship type is a plain **association** (or, better, **composition**, since a maintenance record's meaning and lifecycle are bound to its specific equipment item): `Equipment "1" —— "0..*" MaintenanceRecord`.

**B3 (5).** The aggregation/composition diamond belongs at the **"whole"** end, not the "part" end — here, at **Equipment** (the whole), not MaintenanceRecord (the part). As drawn (diamond at MaintenanceRecord), it backwards implies MaintenanceRecord is the whole that "has" Equipment, which is conceptually wrong.

### Problem C (10)

**C1 (5).** The state machine models a Booking's legitimate lifecycle — Waitlisted specifically means "not yet granted a seat, waiting for one." A Confirmed booking already has a seat; there is no real-world event that legitimately strips a granted seat back to "waiting" status. The real equivalent of "give up this confirmed spot" is already modeled as **Confirmed → Cancelled** — adding Confirmed → Waitlisted is a spurious transition with no corresponding real business event.

**C2 (5).** The two Confirmed → Cancelled transitions have **overlapping guards**: `[memberCancels, before class start]` is a strict subset of `[memberCancels]` — whenever the first is true, the second is also true, so both could fire simultaneously, making the outcome ambiguous (the exact defect flagged in Week 7). Fix: consolidate into a single Confirmed → Cancelled transition with one guard (`[memberCancels]`), or make the guards genuinely mutually exclusive if the "before/after class start" distinction is meant to route to different target states.

---

## Section III — Scenario Essay (25; two of three at 12.5 each)

Grade each on: correctness of concepts (5), application to the specifics given (5), clarity (2.5).

**S1 — Methodology selection.** Full credit walks all four factors: requirements clarity (high — a known workflow) favors predictive; technical risk (low, mature technology) favors predictive; urgency (moderate, no hard deadline) doesn't push strongly either way; user availability (periodic, not continuous) weakly favors predictive/UP over pure Agile, which assumes continuous engagement. Reasonable recommendations: a predictive approach, the Unified Process, or "RAD with a short prototype phase for the UI specifically" (since some UI-usability risk may remain even with a known workflow) — any of these is acceptable if each factor is actually reasoned through, not just asserted.

**S2 — Feasibility.** Full credit gives a specific, plausible read on all three lenses (e.g., technical: integration with existing POS/payment systems is real but manageable; economic: plausible ROI from increased visit frequency, but benefit estimates are the weak link; organizational: customer app-adoption risk and staff habit change at checkout) and names one as the biggest risk with reasoning (organizational — will customers actually download and use it — or economic — are the benefit estimates real — are both defensible; the reasoning matters more than which one is chosen).

**S3 — Why one diagram isn't enough.** Full credit explains that a class diagram is purely structural/static (what exists and how it's related) and cannot express legal state-to-state behavior over an object's life (a state machine's job) or the order/protocol of a specific multi-object collaboration for one use case (a sequence diagram's job) — a class diagram's associations show that two classes *can* interact, not *when*, *in what order*, or *under what conditions*. Deduct for an answer that only restates what each diagram is without explaining what the class diagram specifically *cannot* show.

---

## Exam scoring summary

| Section | Points |
|---|---:|
| I — MC (Q1–14) | 28 |
| I — Short answer (Q15–16) | 10 |
| II — Problem A | 12 |
| II — Problem B | 15 |
| II — Problem C | 10 |
| III — Two essays | 25 |
| **Total** | **100** |

### Norming notes
- Section II is the differentiator. Give credit generously for correct *reasoning* even if a student's exact wording of the fix differs from this key.
- The most common Problem A error: students treat all four items as equally valid and only flag one; walk through why each of the three actually breaks a specific rule from Week 5's lecture.
- The most common Problem C error: students fix C2 by deleting one transition instead of noticing the guards are what's actually broken (the transitions themselves, and their target state, are fine).
