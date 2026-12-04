# Week 5 — Use-Case Diagrams and Use-Case Descriptions

**Reading:** DWT Ch. 5
**Advances course objectives:** 4 (use-case modeling)

## Week-level learning objectives
By the end of this week a student can:
1. Identify actors and use cases from requirements findings.
2. Draw a use-case diagram using actors, use cases, association, include, extend, and generalization relationships.
3. Write a fully dressed use-case description with preconditions, a numbered main flow, alternate flows, and postconditions.
4. Distinguish a well-scoped use case (a complete, valuable interaction) from a task fragment or a system-internals detail that doesn't belong at this level.

## Slide outline with speaker notes

### 1. From requirements to the first model
- Week 4 gave you a pile of requirement statements. A **use-case model** organizes them around *who interacts with the system and for what goal* — the first precise, diagrammable artifact in analysis.
- A **use case** is a coherent unit of functionality that delivers value to an **actor** — not a button click, not an internal algorithm, a whole interaction with a beginning and an end ("Book a Class," not "Click the book button").

### 2. Actors
- An **actor** is a role that interacts with the system — a person, another system, or a device — never a specific individual. "Member," not "Jordan Lee."
- **Primary actor** — initiates the use case to achieve a goal (a Member booking a class). **Supporting actor** — the system needs something from them but they don't initiate it (the Payment Gateway, supplying an authorization). Identify actors by asking: who directly uses the system? Who administers it? What other systems does it talk to?
- For Pulse: Member, Front-Desk Associate, Instructor, Studio Manager, Equipment Coordinator, and the Payment Gateway (a supporting, external-system actor).

### 3. The use-case diagram — relationships
- **Association** — a line connecting an actor to a use case they participate in. The core relationship; most lines on the diagram.
- **Include** — use case A always incorporates use case B's behavior as a required step (drawn A → B, labeled «include»). Factor out a step that multiple use cases genuinely share, e.g., both "Book a Class" and "Schedule a Personal Training Session" might «include» "Verify Active Membership."
- **Extend** — use case B optionally adds behavior to use case A at a defined extension point, only under some condition (drawn B → A, labeled «extend»). E.g., "Join Waitlist" «extends» "Book a Class" — it only happens when the class is full.
- **Generalization** — one actor (or use case) is a specialized version of another, inheriting its associations. E.g., "Personal Trainer" might generalize from "Instructor" if they share some use cases but the trainer has extra ones.
- Common error to flag now: students overuse «include»/«extend» for anything that merely *comes after* something else — these relationships are about **shared or conditional behavior**, not sequencing. Sequencing lives inside the use-case description's flow of events, and later, in the sequence diagram (Week 7).

### 4. Scoping a use case correctly
- Right level: a complete interaction an actor would recognize as "a thing I do" — "Book a Class," "Cancel a Booking," "Log an Equipment Issue," "Generate a Utilization Report."
- Too small (a fragment, not a use case): "Enter Email Address," "Click Confirm." These are steps *inside* a use case's flow, not use cases themselves.
- Too big (a whole subsystem, not a use case): "Manage Bookings" is vague — is that creating, canceling, viewing, reporting? Split it into the actual distinct interactions.

### 5. The fully dressed use-case description
- A use-case diagram shows *that* an interaction exists; the description says *exactly what happens*. Standard fields:
  - **ID and name** — e.g., UC-04, "Book a Class."
  - **Primary actor**, **supporting actors**.
  - **Brief description** — one or two sentences.
  - **Trigger** — what starts this use case.
  - **Preconditions** — what must be true before it can start (the member is logged in; the class session exists and is in the future).
  - **Main flow of events** — numbered steps, alternating actor action and system response, ending in success.
  - **Alternate/exception flows** — numbered branches off a specific main-flow step, each with its own outcome (e.g., "3a. If the class is full, offer to join the waitlist (see UC-07)").
  - **Postconditions** — what's true after successful completion.
- Why the discipline matters: this description is what Week 7's sequence diagram will trace step-by-step, and what Week 13's test cases will be written against. A vague use-case description produces vague tests later.

### 6. A note on granularity of alternate flows
- Don't try to enumerate every possible thing that could go wrong — capture the alternate flows that matter to the business (a full class → waitlist; a member with no active membership → prompt to renew) and leave pure system-failure handling (network timeout, database error) to nonfunctional requirements and later design, not the use-case description.

---

## Worked example (do on the board)

**A fully dressed use-case description for Pulse Fitness.**

> **UC-04: Book a Class**
> **Primary actor:** Member. **Supporting actors:** none (payment already covered by membership).
> **Brief description:** A member reserves a spot in a scheduled class session.
> **Trigger:** Member selects a class session and chooses "Book."
> **Preconditions:** Member has an active membership; the class session exists and its start time is in the future.
> **Main flow:**
> 1. Member selects a class session from the schedule.
> 2. System checks the member's membership status and the session's available capacity.
> 3. System reserves a spot for the member and marks the booking **Confirmed**.
> 4. System sends the member a confirmation.
> **Alternate flows:**
> - **2a. Session is at capacity.** System offers to add the member to the waitlist (see UC-07: Join Waitlist) instead of Step 3.
> - **2b. Member's membership is not active (frozen/cancelled).** System informs the member and directs them to renew (see UC-02: Renew Membership); use case ends without a booking.
> **Postconditions:** A Booking record exists in status **Confirmed** (main flow) or **Waitlisted** (2a), linked to the member and the class session.

Then sketch the diagram fragment on the board: Member —association— (Book a Class); (Join Waitlist) —«extend»→ (Book a Class); (Book a Class) and (Schedule a Personal Training Session) both —«include»→ (Verify Active Membership).

---

## In-class exercise (15 min, graded as in-class engagement)

In groups, each takes one Pulse use case from this list: **Cancel a Booking**, **Check In at Front Desk**, **Log an Equipment Issue**, **Generate a Utilization Report**. For your use case:
1. Name the primary actor and any supporting actors.
2. Write preconditions and postconditions.
3. Write a 4–6 step main flow.
4. Write one alternate flow branching off a specific step.

Two groups present; the class checks that the alternate flow branches off a *specific numbered step* (not a vague "if something goes wrong").

---

## Discussion prompt

**(Graded Canvas post, due before Week 6.)** Find a real app or website you use and identify one "use case" it clearly supports well and one interaction that feels like it's missing a use case entirely (something you want to do that isn't a first-class flow — you have to work around it). In ~200 words, name the actor and describe what you think the missing use case's main flow should look like. Reply to one classmate.

---

## Key terms
use case · actor (primary, supporting) · use-case diagram · association · include relationship · extend relationship · generalization (actor or use case) · extension point · fully dressed use-case description · trigger · precondition · postcondition · main flow of events · alternate/exception flow

## Common misconceptions to preempt
- *"Include and extend just mean 'happens after.'"* They capture shared (include) or conditional/optional (extend) behavior, not plain sequencing — sequencing belongs in the flow of events and the sequence diagram.
- *"A use case is one user action, like a button click."* That's a step inside a use case, not a use case itself — a use case is a complete, valuable interaction.
- *"More alternate flows is always better analysis."* Capture the alternate flows that matter to the business; exhaustively enumerating system failures belongs elsewhere.
- *"The use-case diagram is the deliverable."* The diagram shows structure; the fully dressed descriptions carry the actual detail everything downstream depends on.

## Looking ahead
Week 6 moves from *what the system does* (use cases) to *what the system is made of* (a class diagram) — deriving classes, attributes, and relationships directly from this week's use-case descriptions. Assignment 3 (Use-Case Model) and Lab 01 (Use-Case Model Validator) are due at the start of Week 6; Assignment 4 (Class Diagram) and Lab 02 (Class Diagram Checker) are assigned this week.
