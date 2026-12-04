# Week 10 Quiz — Architecture Design

**IST 420: Systems Analysis and Design**

| | |
|---|---|
| **Points** | 10 (7 multiple-choice/short × 1 pt + 3 numeric × 1 pt) |
| **Time limit** | 15 minutes |
| **Attempts** | 1 |
| **Availability** | Opens after Week 10, Meeting 2; due before Week 11, Meeting 1 |
| **Resources** | Open notes and readings; calculator permitted. No generative AI. No collaboration. |
| **Covers** | Week 10 lecture; DWT Ch. 9 |
| **Objectives assessed** | CO‑8 (architecture: coupling, cohesion, connascence, patterns, physical architecture) |

**Use this module table for Q5–Q7:**

| Module | Depends on (Ce) | Depended on by (Ca) |
|---|---:|---:|
| ReportingService | 2 | 0 |
| BookingRepository | 1 | 3 |

---

**Q1. [Multiple Choice · 1 pt · Comprehension · CO‑8]**
**Coupling** measures:

- A. How well a module's own internal elements relate to one single purpose
- B. How strongly one module depends on another module's internals
- C. The number of classes in a system
- D. How many design patterns are used

---

**Q2. [Multiple Choice · 1 pt · Comprehension · CO‑8]**
**Cohesion** measures:

- A. How strongly one module depends on another
- B. How well a module's own elements relate to a single, well-defined purpose
- C. The physical deployment tier count
- D. The number of foreign keys in a schema

---

**Q3. [Multiple Choice · 1 pt · Comprehension · CO‑8]**
A class both computes waitlist-promotion logic and generates PDF membership cards. This is an example of:

- A. High cohesion — convenient to keep related code together
- B. Low cohesion — two unrelated jobs bundled into one module
- C. Tight coupling
- D. A Factory pattern

---

**Q4. [Multiple Choice · 1 pt · Comprehension · CO‑8]**
Connascence differs from coupling in that it:

- A. Is an unrelated, older term no longer used
- B. Classifies *what kind* of dependency exists and how risky it is to change (e.g., name, type, meaning, position vs. algorithm, timing, value, identity)
- C. Only applies to database design
- D. Measures lines of code

---

**Q5. [Numeric · 1 pt · Application · CO‑8]**
Using the table above, what is **ReportingService's** instability (I = Ce / (Ca + Ce))? Round to two decimals.

---

**Q6. [Numeric · 1 pt · Application · CO‑8]**
Using the table above, what is **BookingRepository's** instability? Round to two decimals.

---

**Q7. [Multiple Choice · 1 pt · Analysis · CO‑8]**
Given the instability values from Q5–Q6, which statement is correct?

- A. ReportingService's high instability is a problem, since nothing should ever depend on nothing
- B. BookingRepository's low instability is appropriate for a foundational, widely-depended-upon module
- C. Both modules have identical, therefore equally concerning, instability
- D. Instability values don't reveal anything useful about architecture

---

**Q8. [Multiple Choice · 1 pt · Application · CO‑8]**
Pulse wants the Booking object to automatically notify the front-desk console, a notification service, and a reporting module when its state changes, without the Booking class needing to know about any of them directly. The appropriate pattern is:

- A. Factory
- B. Observer
- C. Singleton
- D. Strategy

---

**Q9. [Multiple Choice · 1 pt · Application · CO‑8]**
Pulse wants to support interchangeable notification channels (email, SMS, push) selected per member preference, without the calling code caring which is active. The appropriate pattern is:

- A. Strategy
- B. Observer
- C. Layered architecture
- D. Factory

---

**Q10. [Short Answer · 1 pt · Application · CO‑8]**
Given Pulse's studio Wi-Fi is not enterprise-grade (case packet), state one non-functional requirement this implies for the front-desk client's architecture, and one concrete design response to it.

---

*End of quiz.*
