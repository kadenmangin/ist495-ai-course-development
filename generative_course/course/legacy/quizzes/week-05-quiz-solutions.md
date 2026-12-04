# Week 5 Quiz — Solutions and Grading Key

**IST 420: Systems Analysis and Design** · 10 points · Instructor / TA key

## Q1 — B
**Correct: B.**
- **A — wrong.** Too small — a fragment inside a use case's flow.
- **C — wrong.** Too big — a whole subsystem, not one interaction.
- **D — wrong.** A structural (class-diagram) concept, not a use case.
*Lecture ref: Week 5, "From requirements to the first model."*

## Q2 — B
**Correct: B.**
- **A — wrong.** Actors are roles, never specific individuals.
- **C — wrong.** Actors can be external systems or devices (e.g., the Payment Gateway).
- **D — wrong.** A class is a structural concept (Week 6), not the same as an actor.
*Lecture ref: Week 5, "Actors."*

## Q3 — B
**Correct: B.** A required, shared step factored into an included use case.
- **A — wrong.** Reverses the direction and the relationship type — this is required, not conditional.
- **C — wrong.** Not an is-a relationship.
- **D — wrong.** A plain association doesn't capture "always required as part of."
*Lecture ref: Week 5, "The use-case diagram — relationships."*

## Q4 — B
**Correct: B.** Optional, conditional addition — the textbook «extend» case.
- **A — wrong.** Reverses direction/meaning — this isn't always-required shared behavior.
- **C — wrong.** Loses the conditional nature entirely.
- **D — wrong.** Not an is-a relationship.
*Lecture ref: Week 5, "The use-case diagram — relationships" and worked example.*

## Q5 — C
**Correct: C.** A complete, valuable interaction at the right level.
- **A, D — wrong.** Steps inside a use case's flow, not use cases themselves.
- **B — wrong.** Too vague/broad — should be split into the actual distinct interactions.
*Lecture ref: Week 5, "Scoping a use case correctly."*

## Q6 — A, B, D, E
**Correct: A, B, D, E.**
- **C — wrong (leave unchecked).** A class diagram is a separate artifact (Week 6), not a field within a use-case description.
*Lecture ref: Week 5, "The fully dressed use-case description."*

## Q7 — B
**Correct: B.**
- **A — wrong.** Alternate flows are expected and required for realistic use cases.
- **C — wrong.** Doesn't address the actual defect (vagueness).
- **D — wrong.** The missing-postcondition framing misses the real, more fundamental problem: it isn't a testable branch at all.
*Lecture ref: Week 5, "A note on granularity of alternate flows."*

## Q8 — B
**Correct: B.**
- **A — wrong.** They capture shared/conditional behavior, not sequencing (a common misconception flagged in the lecture).
- **C — wrong.** Both apply to use-case relationships, not actor relationships.
- **D — wrong.** Include means the behavior is a required part of the base use case, not optional.
*Lecture ref: Week 5, "The use-case diagram — relationships"; common misconceptions.*

## Q9 — B
**Correct: B.** An external system that supplies something but doesn't initiate the use case — a supporting actor.
- **A — wrong.** Not a use case.
- **C — wrong.** Not a Member attribute — it's an independent external actor.
- **D — wrong.** External systems the system interacts with are explicitly modeled as actors.
*Lecture ref: Week 5, "Actors" (primary vs. supporting).*

## Q10 — Short Answer (1 pt)
**Model answer:** Precondition: the Member has an existing booking (Confirmed or Waitlisted) for a class session that has not yet started. Postcondition: the Booking's status is Cancelled, and (if it held a confirmed seat) that seat becomes available for the next waitlisted member or a new booking.

**Scoring:**
- **1.0** — a plausible precondition (an existing, cancellable booking) and postcondition (status becomes Cancelled; seat/waitlist effect noted).
- **0.5** — only one of the two is correct/specific.
- **0** — neither is specific enough to be checkable.
*Lecture ref: Week 5, "The fully dressed use-case description" and worked example.*
