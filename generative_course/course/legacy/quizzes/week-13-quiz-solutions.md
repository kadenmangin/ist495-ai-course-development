# Week 13 Quiz — Solutions and Grading Key

**IST 420: Systems Analysis and Design** · 10 points · Instructor / TA key

## Q1 — B
**Correct: B.**
- **A — wrong.** Describes system testing.
- **C — wrong.** Describes acceptance testing.
- **D — wrong.** Describes integration testing.
*Lecture ref: Week 13, "The testing pyramid — four levels."*

## Q2 — B
**Correct: B.**
- **A — wrong.** Describes unit testing performed by developers.
- **C — wrong.** Describes unit testing's isolation property.
- **D — wrong.** Acceptance testing happens after construction, near installation (Week 14), not before code exists.
*Lecture ref: Week 13, "The testing pyramid."*

## Q3 — B
**Correct: B.**
- **A — wrong.** Describes unit testing.
- **C — wrong.** Describes acceptance testing.
- **D — wrong.** Not a testing-level concern at all.
*Lecture ref: Week 13, "The testing pyramid."*

## Q4 — B
**Correct: B.** Matches the specific alternate flow (class full → waitlist), not the main flow.
- **A — wrong.** The main flow results in Confirmed, not Waitlisted.
- **C — wrong.** It traces to a specific, identifiable use-case branch.
- **D — wrong.** This is a functional-behavior test, not a nonfunctional one.
*Lecture ref: Week 13, "Designing a test case that actually traces to something."*

## Q5 — B
**Correct: B.**
- **A — wrong.** Contradicts the lecture's explicit TC-5 example (testing that illegal transitions are correctly rejected).
- **C, D — wrong.** A complete suite covers all states and transitions, not just one state, and final states still need at least one test confirming no further transition is possible.
*Lecture ref: Week 13, worked example (TC-5).*

## Q6 — B
**Correct: B.**
- **A — wrong.** "It doesn't work" is explicitly called out as insufficient.
- **C, D — wrong.** Missing the reproducible-steps/expected-vs-actual core of a usable defect report.
*Lecture ref: Week 13, "Defect tracking."*

## Q7 — B
**Correct: B.**
- **A, C — wrong.** Contradict the lecture's explicit point that they're independent judgments.
- **D — wrong.** Both are typically informed by the team and the business together, not the customer alone.
*Lecture ref: Week 13, "Defect tracking."*

## Q8 — B
**Correct: B.**
- **A — wrong.** Overclaims — it catches a regression of that specific defect, not all possible bugs.
- **C — wrong.** Regression tests don't replace unit/integration/system/acceptance testing.
- **D — wrong.** Not an academic-integrity matter.
*Lecture ref: Week 13, "Defect tracking."*

## Q9 — B
**Correct: B.**
- **A, C, D — wrong.** All contradict the lecture's explicit recommendation given the deadline pressure.
*Lecture ref: Week 13, "Construction and testing under Pulse's constraints."*

## Q10 — Short Answer (1 pt)
**Model answer:** Setup: a Member with a frozen/cancelled membership; a class session with available capacity. Action: the member attempts to book the session. Expected result: the system informs the member and directs them to renew; **no Booking record is created at all**.

**Scoring:**
- **1.0** — correct setup, action, and expected result, explicitly stating no Booking record should exist afterward.
- **0.5** — correct setup/action but misses the "no Booking record created" detail, or states an incorrect expected status (e.g., Cancelled) instead of "none created."
- **0** — describes a different alternate flow or the main flow.
*Lecture ref: Week 13, "Designing a test case that actually traces to something" (UC-04 alternate flow 2b).*
