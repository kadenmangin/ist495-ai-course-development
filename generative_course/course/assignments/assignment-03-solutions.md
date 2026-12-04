# Assignment 3 — Solution Guide & Grading Key

**IST 420: Systems Analysis and Design** · 100 points · Instructor / TA key

---

## A-grade exemplar (condensed)

### Actors (A1)
**Primary:** Member, Front-Desk Associate, Instructor, Studio Manager, Equipment Coordinator.
**Supporting:** Payment Gateway (external system).

### Use cases (A2) — grouped by area
- *Membership:* Purchase Membership, Renew Membership, Freeze Membership, Cancel Membership.
- *Booking:* Book a Class, Cancel a Booking, Join Waitlist, Schedule a Personal Training Session.
- *Front-desk:* Check In at Front Desk.
- *Equipment:* Log an Equipment Issue, Update Equipment Status.
- *Reporting:* Generate Utilization Report.

(11 use cases shown; ≥10 required.)

### Relationships (A3, textual diagram description)
- "Book a Class" **«include»** "Verify Active Membership" (required every time).
- "Schedule a Personal Training Session" **«include»** "Verify Active Membership" (same shared step).
- "Join Waitlist" **«extend»** "Book a Class" at the extension point "class is full" (optional/conditional).
- "Update Equipment Status" **«extend»** "Log an Equipment Issue" at the extension point "coordinator confirms severity" (optional — only when the report escalates to a status change beyond simple logging).
- Generalization: "Personal Trainer" generalizes from "Instructor" (shares teaching-adjacent attributes/behaviors; adds trainer-specific ones) — modeled as an actor generalization.

### Sample fully dressed description (one of the five required; model for the rest)

> **UC-06: Check In at Front Desk**
> **Primary actor:** Front-Desk Associate. **Supporting actors:** none.
> **Brief description:** The associate checks in a member who has arrived for a booked class.
> **Trigger:** Member arrives and approaches the front desk.
> **Preconditions:** The member has a Confirmed booking for a class session occurring today.
> **Main flow:**
> 1. Associate selects the member from today's class roster.
> 2. System verifies the booking is Confirmed and the class has not yet started.
> 3. System marks the booking CheckedIn.
> 4. System displays a confirmation to the associate.
> **Alternate flows:**
> - **2a. Member has no booking for today.** System offers a walk-in booking flow (see UC-01: Book a Class) instead of Step 3; if no capacity, informs the associate.
> - **2b. Member's membership is frozen/cancelled.** System informs the associate; check-in is blocked until the membership issue is resolved (see UC-03: Renew Membership).
> **Postconditions:** The Booking's status is CheckedIn (main flow), or no status change occurred and the associate was redirected (2a/2b).

(Full submission needs 5 such descriptions covering booking, cancellation/waitlist, front-desk, and equipment, at minimum.)

### Traceability (C1, model)
- UC-01 (Book a Class) traces to FR-01, FR-02, FR-03 (Assignment 2 table).
- UC-06 (Check In at Front Desk) traces to FR-04 (real-time authoritative booking list at the front desk).
- UC-09 (Log an Equipment Issue) traces to FR-08 (log an issue in under 2 minutes) and FR-06 (cross-studio equipment visibility).

### Reflection (C2, model)
"I initially wrote 'Manage Memberships' as one use case, covering purchase, renewal, freeze, and cancellation. It was too broad — each of those is a distinct interaction with its own preconditions and flow (a freeze doesn't end the membership the way a cancellation does), so I split it into four separate use cases, each independently traceable to its own requirement."

---

## Per-criterion grading guidance

- **A1 (10):** −2 per missing actor below 6; primary/supporting distinction must be stated, not just a flat list.
- **A2 (15):** −2 per use case below 10; −3 per missing required area (membership/booking/front-desk/equipment/reporting); a use case that's really a fragment ("Click Book") or a whole subsystem ("Manage Everything") doesn't count toward the 10.
- **A3 (10):** each include/extend must model genuine shared/conditional behavior, not plain sequencing (the Week 5 Lecture B misconception) — a relationship used only to mean "happens after" earns no credit even if labeled correctly.
- **B (50):** 10 per description; missing fields cost proportionally (precondition/postcondition ~2 each, main flow ~3, a *specific* alternate flow ~3); a description whose alternate flow is vague ("if something goes wrong") loses the alternate-flow credit even if a flow is present.
- **C1 (10):** each trace must name a real, plausible requirement ID from the student's own Assignment 2 (or this key's model table) — a trace to a vague, unlabeled "requirement" earns partial credit only.
- **C2 (5):** must describe an actual scoping correction (too big or too small, fixed), not a different kind of revision.
- **Professionalism (−10 max):** inconsistent notation (e.g., using arrows inconsistently for include vs. extend), missing AI-use note.

### Score bands
- **90–100:** ≥10 well-scoped use cases across all areas; relationships correctly distinguished and genuinely used; all 5 descriptions complete with specific alternate flows; real traceability.
- **75–89:** solid but one relationship type misused, or one description thin on alternate flows.
- **60–74:** use-case count or area coverage short; descriptions missing fields.
- **<60:** use cases poorly scoped (fragments/subsystems); include/extend used only for sequencing.
