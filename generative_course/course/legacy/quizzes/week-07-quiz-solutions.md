# Week 7 Quiz — Solutions and Grading Key

**IST 420: Systems Analysis and Design** · 10 points · Instructor / TA key

## Q1 — B
**Correct: B.**
- **A, C — wrong.** Not what a guard is.
- **D — wrong.** Guards are a state-machine (and sequence-diagram combined-fragment) concept, not exclusive to sequence diagrams.
*Lecture ref: Week 7, "State machine diagrams — vocabulary."*

## Q2 — B
**Correct: B.** `balance = 5` satisfies both guards — which transition fires is undefined, a real modeling defect.
- **A — wrong.** Contradicts the lecture's explicit point that overlapping guards are a bug, not harmless.
- **C — wrong.** Multiple transitions per state are normal and expected.
- **D — wrong.** No such notation rule.
*Lecture ref: Week 7, "State machine diagrams — vocabulary"; worked example discussion.*

## Q3 — C
**Correct: C.**
- **A — wrong.** An activation bar is the execution-span rectangle, not the lifeline itself.
- **B — wrong.** A guard is a state-machine/condition concept.
- **D — wrong.** A transition is a state-machine arrow, not a sequence-diagram element.
*Lecture ref: Week 7, "Sequence diagrams — vocabulary."*

## Q4 — B
**Correct: B.** Waitlisted → Confirmed (spot opens) or → Cancelled (member cancels) are the only legal transitions from Waitlisted.
- **A, C — wrong.** Not reachable directly from Waitlisted in this state machine.
- **D — wrong.** Contradicts the whole point of a guarded state machine — not every state is reachable from every other.
*Lecture ref: Week 7, "The Booking state machine."*

## Q5 — C
**Correct: C.** No direct Requested → CheckedIn transition exists; Confirmed must be reached first.
- **A, B, D — wrong.** All are explicitly legal transitions in the given state machine.
*Lecture ref: Week 7, "The Booking state machine."*

## Q6 — B
**Correct: B.** No Booking object exists in this flow, so there is nothing for the Booking state machine to model.
- **A, C — wrong.** Directly contradicts the lecture's worked example on exactly this scenario.
- **D — wrong.** It's a use-case alternate-flow/state-machine-scoping question, not a nonfunctional-requirement question.
*Lecture ref: Week 7, worked example ("Checking a use-case alternate flow against the state machine").*

## Q7 — B
**Correct: B.**
- **A — wrong.** A whole-system sequence diagram at once is not a real, usable artifact.
- **C — wrong.** Describes a class diagram, not a sequence diagram.
- **D — wrong.** Describes something closer to a state machine's scope (or an unrealistically long sequence), not a normal sequence diagram's scope.
*Lecture ref: Week 7, "Sequence diagrams — vocabulary."*

## Q8 — B
**Correct: B.**
- **A — wrong.** Attributes appear on a class diagram, not a sequence diagram.
- **C — wrong.** A guard is a state-machine/condition concept.
- **D — wrong.** Not what an activation bar shows.
*Lecture ref: Week 7, "Sequence diagrams — vocabulary."*

## Q9 — A, B, D, E
**Correct: A, B, D, E.**
- **C — wrong (leave unchecked).** The lecture explicitly cross-checks them against each other (use-case flows vs. state-machine transitions) — they are related views of the same model, not unrelated diagrams.
*Lecture ref: Week 7, "Structure vs. behavior, once more" and "Why both diagrams, not just one."*

## Q10 — Short Answer (1 pt)
**Model answer:** `InService → NeedsMaintenance`, event `issueLogged` (no guard needed, or guard `[issue confirmed real]`). The `:EquipmentCoordinator`'s sequence diagram (calling an `:EquipmentService`, which calls `markNeedsMaintenance()` on the `:Equipment` object) would need to call the method that fires this transition.

**Scoring:**
- **1.0** — a legal-sounding transition (from the in-class exercise's Equipment state machine) with a named event, and correctly identifies that a sequence diagram for the reporting use case would invoke it.
- **0.5** — a plausible transition but no connection made to which sequence diagram/actor triggers it.
- **0** — not a real state-to-state transition (e.g., names an attribute or an unrelated concept).
*Lecture ref: Week 7, in-class exercise and "Tracing 'Book a Class' as a sequence diagram."*
