# Week 5 Quiz — Use-Case Diagrams and Use-Case Descriptions

**IST 420: Systems Analysis and Design**

| | |
|---|---|
| **Points** | 10 (10 questions × 1 pt) |
| **Time limit** | 15 minutes |
| **Attempts** | 1 |
| **Availability** | Opens after Week 5, Meeting 2; due before Week 6, Meeting 1 |
| **Resources** | Open notes and readings. No generative AI. No collaboration. |
| **Covers** | Week 5 lecture; DWT Ch. 5 |
| **Objectives assessed** | CO‑4 (use-case modeling) |

---

**Q1. [Multiple Choice · 1 pt · Comprehension · CO‑4]**
A **use case** is best described as:

- A. A single button click or field entry
- B. A coherent, complete interaction that delivers value to an actor
- C. A whole subsystem's worth of functionality
- D. A database table

---

**Q2. [Multiple Choice · 1 pt · Comprehension · CO‑4]**
An **actor** in a use-case diagram represents:

- A. A specific named individual, like "Jordan Lee"
- B. A role that interacts with the system — a person, another system, or a device
- C. Only a human user, never an external system
- D. A class in the system's internal structure

---

**Q3. [Multiple Choice · 1 pt · Application · CO‑4]**
"Book a Class" and "Schedule a Personal Training Session" both always require verifying the member has an active membership first. This shared, required step is best modeled as:

- A. An «extend» relationship from "Verify Active Membership" to each use case
- B. An «include» relationship from each use case to "Verify Active Membership"
- C. A generalization from "Verify Active Membership"
- D. A plain association only

---

**Q4. [Multiple Choice · 1 pt · Application · CO‑4]**
"Join Waitlist" only happens when a class is already full — it's an optional, conditional addition to "Book a Class." This is best modeled as:

- A. "Join Waitlist" «include»s "Book a Class"
- B. "Join Waitlist" «extend»s "Book a Class," at a defined extension point
- C. A plain association with no special relationship
- D. A generalization from "Book a Class"

---

**Q5. [Multiple Choice · 1 pt · Comprehension · CO‑4]**
Which is correctly scoped as a use case (not too small, not too big)?

- A. "Click the Book button"
- B. "Manage Bookings"
- C. "Cancel a Booking"
- D. "Enter class ID"

---

**Q6. [Multiple Answer · 1 pt · Recall · CO‑4]**
Which fields belong in a fully dressed use-case description?

- A. Preconditions
- B. Main flow of events (numbered steps)
- C. A complete class diagram
- D. Postconditions
- E. Alternate/exception flows

---

**Q7. [Multiple Choice · 1 pt · Analysis · CO‑4]**
A use-case description's alternate flow reads: "2a. If something goes wrong, handle the error." What is the specific problem with this alternate flow?

- A. Alternate flows are not allowed in use-case descriptions
- B. It doesn't branch off a specific, identifiable condition at a specific step — "something goes wrong" isn't a testable branch condition
- C. It should be the main flow instead
- D. It's missing a postcondition, which is the only real problem

---

**Q8. [Multiple Choice · 1 pt · Comprehension · CO‑4]**
Which statement about include and extend is correct?

- A. Both describe sequencing — "happens after" — and are otherwise interchangeable
- B. Include captures shared/required behavior; extend captures optional/conditional behavior
- C. Extend is used for actor relationships; include is used for use-case relationships only
- D. Include means the base use case is optional

---

**Q9. [Multiple Choice · 1 pt · Application · CO‑4]**
In a use-case diagram, the **Payment Gateway** (an external system Pulse's booking system talks to) should be modeled as:

- A. A use case
- B. A supporting actor
- C. An attribute of the Member class
- D. Not modeled at all, since it's external

---

**Q10. [Short Answer · 1 pt · Application · CO‑4]**
Write preconditions and postconditions (one sentence each) for a use case "Cancel a Booking," where the primary actor is the Member.

---

*End of quiz.*
