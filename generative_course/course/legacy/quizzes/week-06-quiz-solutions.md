# Week 6 Quiz — Solutions and Grading Key

**IST 420: Systems Analysis and Design** · 10 points · Instructor / TA key

## Q1 — B
**Correct: B.**
- **A, C, D — wrong.** Not the CRC acronym as used in this course.
*Lecture ref: Week 6, "Finding candidate classes with CRC cards."*

## Q2 — B
**Correct: B.** An email address is a piece of data belonging to a Member, not its own class.
- **A — wrong.** Would be over-modeling a simple attribute as a class.
- **C, D — wrong.** Not an actor or a use case.
*Lecture ref: Week 6, "Finding candidate classes with CRC cards."*

## Q3 — A
**Correct: A.** Reading from the Booking end: one booking, one member.
- **B — wrong.** That's the correct reading from the *Member* end, not the Booking end as the question asks.
- **C — wrong.** Misreads the multiplicity direction entirely.
- **D — wrong.** They are explicitly related by this association.
*Lecture ref: Week 6, "Associations and multiplicity."*

## Q4 — B
**Correct: B.** Two associations stating opposite multiplicities for what should be the same relationship is a contradiction — exactly the kind of defect Lab 02's checker looks for.
- **A — wrong.** They do not state the same thing; they conflict.
- **C — wrong.** Not a UML rule; the actual problem is the contradictory multiplicities.
- **D — wrong.** Multiplicity is not required to always be "1."
*Lecture ref: Week 6, "Associations and multiplicity."*

## Q5 — B
**Correct: B.**
- **A — wrong.** Reverses the standard notation (aggregation = hollow diamond, composition = filled diamond).
- **C — wrong.** They are distinct relationships with different lifecycle implications.
- **D — wrong.** Neither is about inheritance; both are "part-of" relationships, distinct from generalization.
*Lecture ref: Week 6, "Aggregation and composition."*

## Q6 — D
**Correct: D.** A genuine is-a relationship with shared structure — the textbook generalization case.
- **A, B, C — wrong.** None captures "is a kind of" the way generalization does.
*Lecture ref: Week 6, "Generalization / inheritance."*

## Q7 — B
**Correct: B.**
- **A — wrong.** Contradicts the lecture's explicit warning against this exact mistake.
- **C — wrong.** Not a notation rule — a modeling judgment about genuine is-a relationships.
- **D — wrong.** Generalization and association are different relationship types regardless.
*Lecture ref: Week 6, "Generalization / inheritance" (misuse to flag).*

## Q8 — A, B, D
**Correct: A, B, D** (class name, attributes, operations).
- **C, E — wrong (leave unchecked).** Use-case relationships and state transitions belong to other diagram types (use-case diagram, state machine diagram), not a class's own compartments.
*Lecture ref: Week 6, "Anatomy of a class in UML."*

## Q9 — B
**Correct: B.**
- **A — wrong.** No such UML limit.
- **C — wrong.** Getters/setters do exist; they're just assumed rather than drawn.
- **D — wrong.** Operations aren't "optional to show" arbitrarily — the guidance is to show domain-meaningful ones, not to omit operations altogether.
*Lecture ref: Week 6, "Anatomy of a class in UML."*

## Q10 — Short Answer (1 pt)
**Model answer:** `Studio "1" —— "0..*" Equipment`. Aggregation — equipment belongs to a studio administratively but could conceivably be reassigned or sold independent of that specific studio's own record continuing to exist, so it's a weaker "has-a" than composition.

**Scoring:**
- **1.0** — correct multiplicity direction (one studio, many equipment items) and a reasoned choice among association/aggregation/composition (aggregation is the expected answer, but a well-justified "plain association" is acceptable).
- **0.5** — correct multiplicity but no real justification for the relationship-type choice, or vice versa.
- **0** — backwards multiplicity or no justification at all.
*Lecture ref: Week 6, "Aggregation and composition" and "Building the Pulse class diagram."*
