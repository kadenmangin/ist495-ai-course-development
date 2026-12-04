# Week 7 Quiz — Behavioral Modeling: State Machine and Sequence Diagrams

**IST 420: Systems Analysis and Design**

| | |
|---|---|
| **Points** | 10 (10 questions × 1 pt) |
| **Time limit** | 15 minutes |
| **Attempts** | 1 |
| **Availability** | Opens after Week 7, Meeting 2; due before Week 8, Meeting 1 |
| **Resources** | Open notes and readings. No generative AI. No collaboration. |
| **Covers** | Week 7 lecture; DWT Ch. 7 |
| **Objectives assessed** | CO‑6 (state machine and sequence diagrams) |

**Use the Booking state machine from lecture for Q4–Q6:** Requested → Confirmed [capacity available] or → Waitlisted [class full]; Waitlisted → Confirmed [spot opens, next in line] or → Cancelled [member cancels]; Confirmed → Cancelled [member cancels, before class start], → CheckedIn [member checks in], or → NoShow [class ends, never checked in]; CheckedIn → Completed [class ends].

---

**Q1. [Multiple Choice · 1 pt · Comprehension · CO‑6]**
A **guard condition** on a state-machine transition is:

- A. A description of the diagram's author
- B. A condition in square brackets that must be true for the transition to fire
- C. A required UML stereotype on every transition
- D. Only used on sequence diagrams, never state machines

---

**Q2. [Multiple Choice · 1 pt · Comprehension · CO‑6]**
Two transitions leave the same state on the same event, with guards `[balance > 0]` and `[balance >= 0]`. This is a problem because:

- A. It isn't a problem — extra transitions are always harmless
- B. The guards overlap (both can be true at once, e.g. balance = 5), making the transition that fires ambiguous
- C. State machines cannot have more than one transition per state
- D. Guards must always use `<` never `>`

---

**Q3. [Multiple Choice · 1 pt · Recall · CO‑6]**
In a sequence diagram, the vertical dashed line representing one participating object over time is called a:

- A. Activation bar
- B. Guard
- C. Lifeline
- D. Transition

---

**Q4. [Multiple Choice · 1 pt · Application · CO‑6]**
Using the Booking state machine above, a Booking currently in **Waitlisted** state can legally transition to:

- A. CheckedIn or Completed
- B. Confirmed or Cancelled
- C. NoShow only
- D. Any state at any time

---

**Q5. [Multiple Choice · 1 pt · Application · CO‑6]**
Using the Booking state machine above, which transition is **not legal** directly?

- A. Requested → Waitlisted
- B. Confirmed → CheckedIn
- C. Requested → CheckedIn (skipping Confirmed/Waitlisted entirely)
- D. CheckedIn → Completed

---

**Q6. [Multiple Choice · 1 pt · Analysis · CO‑6]**
A use-case alternate flow says "if the member's membership is inactive, the system informs them and the use case ends without creating a booking." Which is true?

- A. This requires a new Booking-state-machine transition to be added
- B. This requires no new Booking-state-machine transition, since no Booking object is ever created in this flow
- C. This should be modeled as Requested → Cancelled
- D. This is a nonfunctional requirement, not relevant to the state machine

---

**Q7. [Multiple Choice · 1 pt · Comprehension · CO‑6]**
A sequence diagram is correctly scoped to:

- A. The entire system's behavior, all use cases at once
- B. One use case (or one significant flow within it)
- C. One class's static structure
- D. One actor's entire relationship with the system over its whole life

---

**Q8. [Multiple Choice · 1 pt · Comprehension · CO‑6]**
An **activation bar** on a lifeline represents:

- A. The object's attributes
- B. The span of time that object is actively executing, from receiving a message to returning
- C. A guard condition
- D. The object's final state

---

**Q9. [Multiple Answer · 1 pt · Recall · CO‑6]**
Which are true of state machine diagrams and sequence diagrams together?

- A. The state machine models one object's whole lifecycle
- B. The sequence diagram models multiple objects collaborating for one use case
- C. They are two independent, unrelated diagrams that should never be cross-checked
- D. Both are behavioral models, built on top of the class diagram's structure
- E. A sequence diagram can trace a use case's main flow using classes from the class diagram

---

**Q10. [Short Answer · 1 pt · Application · CO‑6]**
Write one transition (state → state, with event and guard) for the **Equipment** state machine from the in-class exercise, and state which object's sequence diagram would need to call the method that fires it.

---

*End of quiz.*
