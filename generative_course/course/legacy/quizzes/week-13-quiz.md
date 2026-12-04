# Week 13 Quiz — System Construction and Testing

**IST 420: Systems Analysis and Design**

| | |
|---|---|
| **Points** | 10 (10 questions × 1 pt) |
| **Time limit** | 15 minutes |
| **Attempts** | 1 |
| **Availability** | Opens after Week 13, Meeting 2; due before Week 14, Meeting 1 |
| **Resources** | Open notes and readings. No generative AI. No collaboration. |
| **Covers** | Week 13 lecture; DWT Ch. 12 |
| **Objectives assessed** | CO‑10 (construction and testing) |

---

**Q1. [Multiple Choice · 1 pt · Comprehension · CO‑10]**
**Unit testing** verifies:

- A. The whole assembled system against all requirements at once
- B. One small piece (a function, method, or class) in isolation
- C. That the business problem is solved, from the customer's perspective
- D. That two systems integrate correctly over a network

---

**Q2. [Multiple Choice · 1 pt · Comprehension · CO‑10]**
**Acceptance testing** is distinguished by:

- A. Being performed by developers, testing their own code in isolation
- B. Being performed by the customer/business to verify the system solves the chartered problem
- C. Testing one function at a time with no dependencies
- D. Happening before any code is written

---

**Q3. [Multiple Choice · 1 pt · Comprehension · CO‑10]**
**Integration testing** specifically catches:

- A. Bugs in a single isolated function
- B. Interface mismatches between units that work correctly alone but fail when connected to real collaborators
- C. Whether the business problem is actually solved
- D. Typos in documentation

---

**Q4. [Multiple Choice · 1 pt · Application · CO‑10]**
A test case reads: "Book a full class session; expect the Booking's status to become Waitlisted." This test case traces to:

- A. UC-04's main flow only
- B. UC-04's alternate flow 2a (class full → waitlist)
- C. No specific use case — it's a generic test
- D. A nonfunctional requirement only

---

**Q5. [Multiple Choice · 1 pt · Analysis · CO‑10]**
A test suite for the Booking state machine should include:

- A. Only tests that legal transitions succeed
- B. Tests that legal transitions succeed AND tests that illegal transitions are correctly rejected
- C. Only tests for the Requested state
- D. No tests for final states, since they never change again

---

**Q6. [Multiple Choice · 1 pt · Comprehension · CO‑10]**
A properly formed defect report must include:

- A. Only a general description of the problem
- B. Reproducible steps, expected result, actual result, and environment/version information
- C. The developer's name who will fix it, nothing else
- D. A severity rating only, no reproduction steps

---

**Q7. [Multiple Choice · 1 pt · Comprehension · CO‑10]**
**Severity** and **priority** of a defect:

- A. Are the same thing, always ranked identically
- B. Are independent axes — a defect can be severe but low priority, or minor but high priority
- C. Only severity matters; priority is not a real concept
- D. Are decided solely by the customer, never the development team

---

**Q8. [Multiple Choice · 1 pt · Analysis · CO‑10]**
Turning a reported bug into an automated regression test is valuable because:

- A. It guarantees the bug can never happen in any form again
- B. It ensures that specific defect can't silently reappear later without being caught immediately
- C. It removes the need for any other kind of testing
- D. It's required by academic integrity policy

---

**Q9. [Multiple Choice · 1 pt · Application · CO‑10]**
Given Pulse's hard 8-month deadline, this week's lecture recommends:

- A. Deferring all test case design until construction is fully complete
- B. Starting test case design as soon as construction starts, since use cases are already written
- C. Skipping acceptance testing to save time
- D. Only unit testing, since it's the fastest level

---

**Q10. [Short Answer · 1 pt · Application · CO‑10]**
Write one test case (setup, action, expected result) for UC-04's alternate flow 2b (inactive membership), including what should **not** exist afterward.

---

*End of quiz.*
