# Week 11 Quiz — Data Layer Design

**IST 420: Systems Analysis and Design**

| | |
|---|---|
| **Points** | 10 (10 questions × 1 pt) |
| **Time limit** | 15 minutes |
| **Attempts** | 1 |
| **Availability** | Opens after Week 11, Meeting 2; due before Week 12, Meeting 1 |
| **Resources** | Open notes and readings. No generative AI. No collaboration. |
| **Covers** | Week 11 lecture; DWT Ch. 10 |
| **Objectives assessed** | CO‑9 (data access layer, CRUD, ORM, database design) |

---

**Q1. [Multiple Choice · 1 pt · Comprehension · CO‑9]**
The **data access layer (DAL)** exists primarily to:

- A. Replace the need for a database entirely
- B. Give business logic a stable, focused interface to data, instead of scattering raw SQL through the codebase
- C. Generate UML diagrams automatically
- D. Handle user interface rendering

---

**Q2. [Multiple Choice · 1 pt · Recall · CO‑9]**
CRUD stands for:

- A. Create, Read, Update, Delete
- B. Class, Relationship, Use case, Diagram
- C. Connect, Retrieve, Unify, Deploy
- D. Coupling, Response, Update, Design

---

**Q3. [Multiple Choice · 1 pt · Comprehension · CO‑9]**
The **object-relational impedance mismatch** refers to:

- A. A conflict between two competing UML notations
- B. The gap between how object models represent identity/relationships/behavior and how relational tables represent rows, columns, and foreign keys
- C. A performance problem unrelated to modeling
- D. The difference between Waterfall and Agile

---

**Q4. [Multiple Choice · 1 pt · Comprehension · CO‑9]**
An **ORM** (object-relational mapping tool):

- A. Removes the need to ever design a relational schema
- B. Automates translating between object-model operations and the SQL needed to persist them
- C. Is a UML diagram type
- D. Only works with NoSQL databases

---

**Q5. [Multiple Choice · 1 pt · Application · CO‑9]**
A `Member "1" —— "0..*" Booking` association is mapped to a relational schema as:

- A. A `member_id` foreign key column on the `bookings` table, referencing `members.id`
- B. A `booking_id` foreign key column on the `members` table
- C. No foreign key is needed for a one-to-many association
- D. A new junction table is always required

---

**Q6. [Multiple Choice · 1 pt · Comprehension · CO‑9]**
A genuine many-to-many association (e.g., PersonalTrainer works at multiple Studios, and a Studio has multiple PersonalTrainers) is mapped as:

- A. A foreign key on one side only
- B. An associative/junction table holding both sides' foreign keys
- C. It cannot be represented relationally
- D. A single shared primary key

---

**Q7. [Multiple Choice · 1 pt · Comprehension · CO‑9]**
**1NF (first normal form)** requires:

- A. No non-key column depends on another non-key column
- B. Every non-key column depends on the whole primary key
- C. Every column holds a single, atomic value — no repeating groups or comma-separated lists
- D. Every table must have exactly one foreign key

---

**Q8. [Multiple Choice · 1 pt · Application · CO‑9]**
A `bookings` table includes columns `member_name`, `member_email`, and `class_studio_address` alongside `booking_id` and `status`. This design:

- A. Is correctly normalized
- B. Violates the spirit of normalization — these facts depend on the member or the studio, not the booking, and will duplicate/drift across rows
- C. Is required for performance and should never be changed
- D. Has nothing to do with normalization

---

**Q9. [Multiple Choice · 1 pt · Analysis · CO‑9]**
Storing a MaintenanceRecord as create-and-read-only (never updated or deleted) rather than giving it full CRUD by default is:

- A. Always wrong — every table needs all four CRUD operations
- B. A legitimate, deliberate design decision when the record represents an append-only history
- C. Impossible in a relational database
- D. Only acceptable for the Member table

---

**Q10. [Short Answer · 1 pt · Application · CO‑9]**
Name one column that should **not** live on the `class_sessions` table because it's derivable/duplicated from another table, and state which table it actually belongs on.

---

*End of quiz.*
