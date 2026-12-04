# Week 7 — Behavioral Modeling: State Machine and Sequence Diagrams

**Reading:** DWT Ch. 7
**Advances course objectives:** 6 (state machine and sequence diagrams)

## Week-level learning objectives
By the end of this week a student can:
1. Model an object's lifecycle as a UML state machine diagram with states, transitions, guards, and events.
2. Trace a use case's main and alternate flows through a state machine to verify the model is complete and consistent.
3. Model object collaboration for one use case as a UML sequence diagram with lifelines, messages, and activation bars.
4. Explain how the class diagram (Week 6), the state machine, and the sequence diagram are three views of the same underlying system, not three unrelated diagrams.

## Slide outline with speaker notes

### 1. Structure vs. behavior, once more
- Week 6's class diagram says a Booking *has* a status. It does not say which status values are legal, or which transitions between them are allowed. That's this week's job — **behavioral modeling**, in two complementary diagrams:
  - **State machine diagram** — one object's life story, in isolation: what states can it be in, what causes it to move between them.
  - **Sequence diagram** — several objects' collaboration, over the course of one use case: who calls whom, in what order.

### 2. State machine diagrams — vocabulary
- **State** — a condition an object is in for some meaningful duration (rounded rectangle). **Initial state** (filled circle) and **final state** (filled circle in a ring) mark the lifecycle's start and end.
- **Transition** — an arrow from one state to another, labeled with the **event** that triggers it and, optionally, a **guard condition** in square brackets that must be true for the transition to fire, and an **action** the transition performs.
- Notation: `event [guard] / action`. A transition with no event, only a guard, fires automatically once the guard becomes true (used sparingly).
- A state can have **entry/exit actions** — things that always happen on entering or leaving that state, regardless of which transition caused it.

### 3. The Booking state machine (this course's canonical example)
- States: **Requested** (initial), **Confirmed**, **Waitlisted**, **CheckedIn**, **Completed** (final), **Cancelled** (final), **NoShow** (final).
- Transitions:
  - Requested → Confirmed, event `capacityChecked`, guard `[seats available]`
  - Requested → Waitlisted, event `capacityChecked`, guard `[class full]`
  - Waitlisted → Confirmed, event `spotOpened`, guard `[next in line]`
  - Waitlisted → Cancelled, event `memberCancels`
  - Confirmed → Cancelled, event `memberCancels`, guard `[before class start]`
  - Confirmed → CheckedIn, event `checkIn`, guard `[on class day, before class end]`
  - Confirmed → NoShow, event `classEnds`, guard `[never checked in]`
  - CheckedIn → Completed, event `classEnds`
- Walk the diagram left to right on the board. Point out: **guards make transitions deterministic** — from Confirmed, only one of {Cancelled, CheckedIn, NoShow} can actually fire for a given real-world sequence of events, because their guards are mutually exclusive by construction. A model with overlapping guards (two transitions that could both fire) is a modeling bug, not a design choice — Lab 03's engine will reject that.
- This is also a completeness check on Week 5's use-case descriptions: every alternate flow you wrote ("2a. session full → waitlist") should correspond to a real transition here, and every transition here should trace back to some flow in a use-case description. If they don't line up, one of the two models has a gap.

### 4. Sequence diagrams — vocabulary
- **Lifeline** — a vertical dashed line under a labeled box, representing one participating object (or actor) over time. Time flows top to bottom.
- **Message** — a horizontal arrow from one lifeline to another, labeled with the operation being invoked. A solid arrowhead is a synchronous call; a dashed arrow going back is the **return message**.
- **Activation bar** — a thin rectangle on a lifeline showing the span of time that object is actively executing (from receiving a message to returning).
- A sequence diagram is scoped to **one use case** (or one significant flow within it) — it is not a diagram of the whole system's behavior at once.

### 5. Tracing "Book a Class" as a sequence diagram
- Participants: **:Member** (actor), **:BookingService**, **:ClassSession**, **:Booking** (the object being created).
- Flow: Member → BookingService: `requestBooking(memberId, sessionId)`. BookingService → ClassSession: `checkCapacity()`; ClassSession -- returns `hasSpace: bool`. If true: BookingService → Booking: `create(status=Confirmed)`; Booking -- returns the new booking. BookingService → Member: `confirmationMessage()`.
- If `hasSpace` is false, the alternate path (drawn as a UML **combined fragment**, an `alt` box, at a survey level — full combined-fragment notation is beyond this course's depth, but knowing the concept exists is useful) shows BookingService → Booking: `create(status=Waitlisted)` instead.
- This sequence diagram is a direct trace of UC-04's main flow (Week 5) using the classes from Week 6's class diagram — visible proof that the three artifacts are one consistent model, not three independent drawings.

### 6. Why both diagrams, not just one
- The state machine tells you **what's legal for one object over its whole life** — useful for catching missing or contradictory transitions, and for building the actual logic that enforces state rules (Lab 03).
- The sequence diagram tells you **how a group of objects cooperate to get one thing done right now** — useful for identifying which class should own which operation (a design decision: should `ClassSession` or `BookingService` own capacity-checking logic?) and for spotting missing collaborators.
- Neither replaces the class diagram: the class diagram is the cast list and their relationships; the state machine and sequence diagrams are two different stories about how that cast behaves.

---

## Worked example (do on the board)

**Checking a use-case alternate flow against the state machine.**

Recall UC-04's alternate flow 2b: *"Member's membership is not active → system informs the member and directs them to renew; use case ends without a booking."*

Walk through: does the Booking state machine need a transition for this case? Answer: **no** — if the use case ends *without a booking*, no Booking object is ever created, so there is nothing for the state machine (which describes a Booking's life) to model. This is an important, common point of confusion: **not every alternate flow produces a state-machine transition** — only ones where the object in question actually changes state. This alternate flow is fully handled by the use-case description alone; trying to force it into the Booking state machine would be a mistake.

Contrast with alternate flow 2a (class full → waitlist): this *does* correspond to a real transition (Requested → Waitlisted), because a Booking object is created and takes on a real state.

---

## In-class exercise (15 min, graded as in-class engagement)

In groups: draw the state machine for **Equipment** (states: `InService`, `NeedsMaintenance`, `OutOfService`, `Retired`). Define at least 4 transitions with events and, where appropriate, guards (e.g., "a member/staff logs an issue," "a coordinator confirms the issue is serious enough to take equipment offline," "repair completes," "a piece is beyond repair"). Then pick one transition and sketch a 3–4 message sequence diagram for it (who reports it, who updates the record).

---

## Discussion prompt

**(Graded Canvas post, due before Week 8 — review week, no new content prompt required, but post is still due.)** Pick an object from your own life that clearly has a state machine (a food-delivery order, a package shipment, a job application). In ~200 words, list its states and at least three transitions with guards, and note one alternate/edge case (like UC-04's "ends without a booking" case above) that *wouldn't* actually produce a state transition. Reply to one classmate.

---

## Key terms
state machine diagram · state (initial, final) · transition · event · guard condition · action · entry/exit action · sequence diagram · lifeline · message · synchronous call · return message · activation bar · combined fragment (survey level) · behavioral model

## Common misconceptions to preempt
- *"A state machine should have a transition for every alternate flow in the use case."* Only for flows where the modeled object actually changes state; some alternate flows end before any relevant object is created or affected.
- *"Guards are optional decoration."* Overlapping, non-exclusive guards make a state machine ambiguous (two transitions could fire from the same state on the same event) — a real modeling defect, not a style choice.
- *"A sequence diagram documents the whole system."* It documents one use case (or one flow within it) at a time; a whole-system sequence diagram is not a real artifact.
- *"State machines and sequence diagrams are interchangeable — pick one."* They answer different questions (one object's whole life vs. multiple objects' short collaboration) and both are typically needed.

## Looking ahead
Week 8 is midterm review and the midterm exam, covering Weeks 1–7 — everything through this week's behavioral models. Assignment 4 (Class Diagram) is due at the start of Week 9, right after the midterm; Lab 03 (State Machine Engine, assigned this week) is due at the start of Week 10, giving you the exam-review window plus Week 9 to finish it.
