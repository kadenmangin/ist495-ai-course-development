# Week 12 — User Interface Design

**Reading:** DWT Ch. 11
**Advances course objectives:** 9 (interface design, wireframes, navigation, forms/reports)

## Week-level learning objectives
By the end of this week a student can:
1. Apply core interface design principles (consistency, feedback, error prevention, recognition over recall) to evaluate and improve a screen design.
2. Design a navigation structure for a multi-screen application and justify its shape.
3. Produce a wireframe for a given use case at an appropriate level of fidelity.
4. Design a form with validation rules and a report with a clear purpose and audience.
5. Apply basic accessibility principles to an interface design.

## Slide outline with speaker notes

### 1. The layer users actually judge you on
- Every model so far (use cases, classes, states, data) can be exactly right and the system will still feel broken if the interface is confusing. This week is where the analysis becomes something a front-desk associate or a member actually touches.

### 2. Core interface design principles
- **Consistency** — the same action looks and behaves the same way everywhere in the system (a "Cancel" button doesn't mean something different on two screens). Reduces learning time and errors.
- **Feedback** — the system visibly confirms what just happened (a booking that succeeds shows a clear confirmation; one that fails shows *why*, not just "error"). Silence after an action is a design defect.
- **Error prevention over error messages** — better to make an invalid action impossible or unlikely (gray out "Book" on a full class instead of letting the member click it and then explaining why it failed) than to catch it after the fact.
- **Recognition over recall** — show the options (a list of today's classes) rather than requiring the user to remember and type something (a class code). Front-desk staff under pressure, and members on a phone, should recognize what to do, not recall it.
- **Minimize the user's workload** — every field you don't ask for, every click you remove, is a real win, especially for a screen used hundreds of times a day (the front-desk console).

### 3. Navigation design
- Navigation structure should mirror the **use-case model**, not the class diagram or the database — organize screens around what an actor is trying to *do* (Book a Class, Check In, Log an Equipment Issue), not around what tables exist.
- Common structures: a flat menu (few top-level destinations, fine for a small actor-specific app like the front-desk console); a hierarchical structure (categories containing screens, for a richer member app — Classes, Membership, Profile); a task-flow/wizard structure for a specific multi-step use case (membership signup).
- Different actors legitimately need **different navigation entirely**, even against the same underlying data — the front-desk console's navigation (fast check-in, walk-in booking) looks nothing like the member app's navigation (browse classes, manage my membership), even though both ultimately touch the same Booking and Member data.

### 4. Wireframes — fidelity is a deliberate choice, not an accident
- **Low-fidelity** (boxes, labels, rough layout, no real styling) — fast, invites structural feedback ("is this the right set of elements and flow?") without anyone getting distracted by color choices. Appropriate early, and appropriate for this course's deliverables.
- **High-fidelity** (close to final visual design) — appropriate once the structure is validated and you're testing visual/brand details — a later step this course doesn't require.
- A wireframe for a given use case should show, at minimum: what information is displayed, what actions are available, and what happens next for each action (often as a small set of connected wireframes — one per screen state — rather than one static image).

### 5. Forms
- Every form field should trace to a real data need (Week 11's schema) — don't ask for information the system doesn't use. Group related fields; label clearly; show validation rules *before* the user fails them where possible (e.g., "password must be 8+ characters" shown up front, not only after rejection).
- **Validation rules** worth designing explicitly per field: required vs. optional, type (email format, phone format, date), range (a class session's capacity must be a positive integer), and cross-field rules (a membership freeze's end date must be after its start date).
- Error messages should say what's wrong **and how to fix it** ("Email must contain an @ symbol," not "Invalid input").

### 6. Reports
- A report is not "a screen with a table on it" — it has a **purpose** (what decision or action it supports) and an **audience** (who reads it, and what they already know). Design the report around that, not around "everything the database has."
- Pulse's utilization report (Week 10's case, corporate's core ask) has a clear audience (corporate ops, studio managers) and purpose (spot underused class slots, equipment downtime, no-show trends) — design it to surface exactly those things prominently, not as a raw data dump.

### 7. Accessibility basics
- Sufficient color contrast; don't rely on color alone to convey meaning (a red "full" indicator should also say "Full," not just turn red); logical tab/keyboard order; readable font sizes; alt text for meaningful icons/images. These aren't optional polish — a front-desk associate or member with a visual impairment is a real user, not an edge case.

---

## Worked example (do on the board)

**Applying the principles to redesign one screen.**

Original front-desk check-in screen (as first drafted): a single search box where the associate types a member's name, then a list of that member's bookings for today, each with a plain "Check In" button — no indication of whether the member is even *supposed* to be here today, no confirmation after clicking.

Apply the principles:
- **Recognition over recall:** replace the name-search-first flow with today's class roster already on screen (the associate recognizes the member's name in the list rather than recalling and typing it).
- **Error prevention:** if a member isn't booked into any class today, don't show an enabled "Check In" button at all — show their membership status and a "Walk-in booking" action instead, so there's nothing incorrect to click.
- **Feedback:** after clicking "Check In," show an immediate, visible confirmation (the row changes state, a brief success indicator appears) rather than a silent state change the associate has to double-check.
- **Consistency:** use the same "Confirmed / Waitlisted / Checked In" status language and color coding here as the member-facing app uses — Week 7's state machine terms, reused verbatim in the UI, not re-invented per screen.

---

## In-class exercise (15 min, graded as in-class engagement)

In groups: sketch a low-fidelity wireframe (boxes and labels, on paper or a whiteboard) for the **member-facing "Book a Class" screen**, showing: what's displayed for each class session, what actions are available, and what the screen shows after a successful booking versus a full-class (waitlist) case. Then design the validation rules for one field on the membership-signup form (e.g., a start-date field, or an emergency-contact phone field).

---

## Discussion prompt

**(Graded Canvas post, due before Week 13.)** Find a form (any app or website) that asks for something before telling you the rule it needs to follow (you find out only after you fail). In ~200 words, describe the form, the rule you discovered the hard way, and rewrite how the interface should have shown that rule up front. Reply to one classmate.

---

## Key terms
consistency · feedback · error prevention · recognition over recall · navigation design (flat, hierarchical, task-flow) · wireframe · low-fidelity vs. high-fidelity prototype · form design · validation rule · report design (purpose, audience) · accessibility (contrast, non-color-dependent meaning, keyboard order, alt text)

## Common misconceptions to preempt
- *"A report is just a screen with a table on it."* A report has a specific purpose and audience that should shape what's shown and how, not a dump of every available column.
- *"High-fidelity mockups are always better than wireframes."* Low fidelity is deliberately chosen early to get structural feedback without visual-design distraction; fidelity should match the question you're actually asking users.
- *"Error messages just need to exist."* A message must say what's wrong *and how to fix it*; "Invalid input" fails the interface-design bar as much as no message at all.
- *"Navigation should mirror the database structure."* It should mirror what actors are trying to do (the use-case model), which is often a very different shape than the schema.

## Looking ahead
Week 13 moves from designing the interface to actually building and testing the system: unit, integration, system, and acceptance testing, and how to design test cases that trace back to the use-case descriptions and requirements you wrote weeks ago. Assignment 5 (Architecture & Data Design) is due at the start of this week; Assignment 6 (UI Design & Installation/Conversion Plan) and Lab 06 (UI Wireframe & Form Validator) are assigned this week.
