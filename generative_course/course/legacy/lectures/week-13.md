# Week 13 — System Construction and Testing

**Reading:** DWT Ch. 12
**Advances course objectives:** 10 (construction and testing)

## Week-level learning objectives
By the end of this week a student can:
1. Describe what "construction" covers beyond writing code (environment setup, code generation from models, code review, configuration management).
2. Distinguish unit, integration, system, and acceptance testing by what each verifies and who typically performs it.
3. Design a test case that traces to a specific use-case flow or requirement.
4. Describe a basic defect-tracking workflow and why every defect needs a reproducible test case, not just a description.

## Slide outline with speaker notes

### 1. Construction is where every earlier model gets cashed in
- If Weeks 4–11 were done well, construction is "translate the models into working code," not "figure out what to build while building it." A vague or contradictory analysis model turns into slow, argument-filled construction — the cost of skipping earlier discipline lands here.
- Construction includes more than writing code: setting up development/staging/production environments, code review practices, configuration/version management, and (per Week 9) managing whatever mix of in-house, packaged, and outsourced work is actually happening.

### 2. The testing pyramid — four levels
- **Unit testing** — tests one small piece (a function, a method, a class) in isolation, with its dependencies faked/stubbed where needed. Fast, cheap, run constantly; written by developers. Example: does `Booking.confirm()` correctly reject a call when the guard condition (Week 7) isn't met?
- **Integration testing** — tests that multiple units work correctly *together* (the BookingService actually talking to the real ClassSessionRepository and a real database, not a stub). Catches interface mismatches unit tests can't see. Example: does creating a Booking through BookingService actually produce a consistent row in the `bookings` table with the right foreign keys (Week 11)?
- **System testing** — tests the whole assembled system against its full requirements, including nonfunctional ones (does front-desk check-in complete in under 5 seconds under realistic load? does the system correctly support all four studios plus a simulated fifth?). Usually performed by a dedicated QA function, not the developers who wrote the code.
- **Acceptance testing** — the customer/business (studio managers, a representative front-desk associate, the sponsor) verifies the system actually solves the business problem it was chartered (Week 3) to solve, typically by walking through real use cases end to end. This is the last checkpoint before installation (Week 14).
- Each level catches classes of defects the others structurally can't: a unit test can't catch a wrong database schema assumption; a system test can't efficiently pinpoint which of a thousand functions has a logic bug — you need all four, not the "best" one.

### 3. Designing a test case that actually traces to something
- A good test case names: the use case or requirement it verifies, the preconditions/setup, the exact steps, and the **expected result** — specific enough to be unambiguously pass/fail.
- Trace test cases directly to Week 5's use-case flows: UC-04's main flow → a test case that books an available class and expects status Confirmed; alternate flow 2a (class full) → a test case that books a full class and expects status Waitlisted; alternate flow 2b (inactive membership) → a test case that attempts a booking with a frozen membership and expects a rejection with the renewal prompt, and expects **no Booking record created at all**.
- This is also where Week 7's state machine pays off directly: a solid set of unit tests for a stateful object is essentially "attempt every transition from every state, with the guard both satisfied and not satisfied, and check the resulting state (or that the transition is correctly rejected)" — exactly what Lab 03's engine and its tests already did.

### 4. Defect tracking
- A defect report needs: what you did (reproducible steps), what you expected, what actually happened, and environment/version information. "It doesn't work" is not a defect report — it's a shrug.
- A defect should be tied to a **failing test case** wherever possible — turning a bug report into an automated regression test means it can never silently reappear later without being caught immediately.
- Severity and priority are different axes: severity is how bad the defect is (data loss vs. a cosmetic label), priority is how soon it needs fixing (a cosmetic defect on the most-used screen might outrank a severe defect in a rarely-used report). Both matter independently.

### 5. Construction and testing under Pulse's constraints
- Given the 8-month hard deadline (case packet), construction and testing cannot be an afterthought squeezed at the end — test case design (from use cases, already written) can start as soon as construction starts, not after. This is also an argument (Week 2) for testing-friendly methodology choices on the booking-UX workstream specifically, since that's the area with the most requirements churn risk.
- Acceptance testing should involve the actual front-desk associates and a studio manager, not only the project team — they are the ones who will discover a technically-passing system that still doesn't fit the real Saturday-morning rush (Week 4's observation lesson, paying off again here).

---

## Worked example (do on the board)

**Test cases for the Booking state machine (Week 7), directly reusable as Lab 03's automated tests.**

| Test case | Setup | Action | Expected result |
|---|---|---|---|
| TC-1: Confirm when capacity available | A class session with 1 open seat | `requestBooking()` then capacity check | Booking status = **Confirmed** |
| TC-2: Waitlist when class full | A class session with 0 open seats | `requestBooking()` then capacity check | Booking status = **Waitlisted** |
| TC-3: Promote from waitlist | A Waitlisted booking; this member is next in line; a spot opens | `spotOpened` event fires | Booking status moves **Waitlisted → Confirmed** |
| TC-4: No-show marked correctly | A Confirmed booking; class ends; member never checked in | `classEnds` event fires | Booking status = **NoShow** |
| TC-5: Invalid transition rejected | A Completed (final-state) booking | Attempt `memberCancels` | Transition rejected; status remains **Completed**; system reports the invalid-transition error rather than silently ignoring it or corrupting state |

Point out TC-5 explicitly: a good test suite tests that **illegal** transitions are correctly *rejected*, not only that legal ones succeed — this is exactly the discipline Lab 03 must implement (an engine that only allows guard-satisfying transitions and errors clearly otherwise).

---

## In-class exercise (15 min, graded as in-class engagement)

In groups: write three test cases (setup, action, expected result) for the **Equipment** state machine from Week 7's in-class exercise, including at least one that verifies an illegal transition is correctly rejected. Then write one properly-formed defect report for a hypothetical bug: "equipment marked Retired can still be selected when booking a personal training session that requires equipment" (make up reasonable reproduction steps).

---

## Discussion prompt

**(Graded Canvas post, due before Week 14.)** Describe a bug you've personally experienced in software (anything — a game, an app, a website). In ~200 words: which of the four testing levels (unit, integration, system, acceptance) do you think should have caught it, and why do you think it slipped through anyway? Reply to one classmate.

---

## Key terms
construction · configuration/version management · unit testing · integration testing · system testing · acceptance testing · test case (setup, steps, expected result) · traceability (test case to use case/requirement) · defect report · regression test · severity vs. priority

## Common misconceptions to preempt
- *"More testing levels means redundant work."* Each level structurally catches defects the others can't — skipping one leaves a real gap, not just "less thorough" coverage of the same gap.
- *"A defect report just needs a description of what's wrong."* Without reproducible steps and expected-vs-actual, a report can't be reliably fixed or verified as fixed.
- *"Acceptance testing is the developers double-checking their own work."* It's the business/customer verifying the system solves the chartered problem — a different check than developer-run system testing.
- *"Severity and priority are the same thing."* A defect can be severe but low priority (rare edge case) or minor but high priority (cosmetic bug on the busiest screen) — they're independent judgments.

## Looking ahead
Week 14 is the last content week: installation and conversion strategies, organizational change management, and social informatics — why a technically correct, well-tested system can still fail if the people who have to use it aren't brought along. Course synthesis and final-exam review close the week. Lab 05 (CRUD/DAL Prototype) is due at the start of this week.
