# Week 6 Quiz — Structural Modeling: Class Diagrams

**IST 420: Systems Analysis and Design**

| | |
|---|---|
| **Points** | 10 (10 questions × 1 pt) |
| **Time limit** | 15 minutes |
| **Attempts** | 1 |
| **Availability** | Opens after Week 6, Meeting 2; due before Week 7, Meeting 1 |
| **Resources** | Open notes and readings. No generative AI. No collaboration. |
| **Covers** | Week 6 lecture; DWT Ch. 6 |
| **Objectives assessed** | CO‑5 (class diagrams / structural model) |

---

**Q1. [Multiple Choice · 1 pt · Recall · CO‑5]**
CRC stands for:

- A. Class, Relationship, Constraint
- B. Class, Responsibilities, Collaborators
- C. Create, Read, Change
- D. Class Requirement Checklist

---

**Q2. [Multiple Choice · 1 pt · Application · CO‑5]**
"Email Address" appears as a noun in a use-case description. It should become:

- A. Its own class
- B. An attribute of the Member class
- C. An actor
- D. A use case

---

**Q3. [Multiple Choice · 1 pt · Comprehension · CO‑5]**
Given `Member "1" —— "0..*" Booking`, reading from the Booking end, this means:

- A. One booking belongs to exactly one member
- B. One member has zero or more bookings
- C. Zero or more members share exactly one booking
- D. Bookings and members are unrelated

---

**Q4. [Multiple Choice · 1 pt · Application · CO‑5]**
A class diagram shows `Booking "0..*" —— "1" Member` on one association and, on another, `Member "1" —— "0..*" Booking`. What's wrong?

- A. Nothing — both state the same relationship correctly
- B. The multiplicities on the two associations contradict each other — a Booking can't belong to both "0..*" and "1" member for the same relationship
- C. Class diagrams cannot show the same two classes related twice
- D. Multiplicity must always be "1" on both ends

---

**Q5. [Multiple Choice · 1 pt · Comprehension · CO‑5]**
The key difference between aggregation and composition is:

- A. Aggregation is drawn with a filled diamond; composition with a hollow diamond
- B. Composition binds the part's lifecycle to the whole and the part belongs to exactly one whole; aggregation is weaker — the part can exist independently and could belong to more than one whole over time
- C. They are simply two names for the same notation
- D. Aggregation only applies to inheritance hierarchies

---

**Q6. [Multiple Choice · 1 pt · Application · CO‑5]**
`Instructor` and `PersonalTrainer` share several attributes/operations and both are genuinely "a kind of" staff member. The appropriate relationship to a `StaffMember` superclass is:

- A. Association
- B. Aggregation
- C. Composition
- D. Generalization

---

**Q7. [Multiple Choice · 1 pt · Analysis · CO‑5]**
Two classes both happen to have an attribute named `rate` with no real conceptual relationship between them otherwise. Modeling a generalization between them because of this shared attribute name is:

- A. Correct — shared attribute names always indicate an is-a relationship
- B. A misuse of generalization — there's no genuine is-a relationship, just superficial similarity
- C. Required by UML notation rules
- D. The same as an association

---

**Q8. [Multiple Answer · 1 pt · Recall · CO‑5]**
Which are shown in a class's three UML compartments?

- A. Class name
- B. Attributes
- C. Use-case relationships
- D. Operations
- E. State transitions

---

**Q9. [Multiple Choice · 1 pt · Comprehension · CO‑5]**
Why does the Week 6 lecture recommend showing only domain-meaningful operations (not every getter/setter) on a class diagram?

- A. UML notation forbids showing more than three operations
- B. Basic access is assumed; cluttering the diagram with every getter/setter obscures the operations that actually matter for understanding the design
- C. Getters and setters don't exist in object-oriented systems
- D. Operations are optional and can always be omitted entirely

---

**Q10. [Short Answer · 1 pt · Application · CO‑5]**
Write one association (with correct multiplicity on both ends) between `Studio` and `Equipment`, and state in one sentence whether you'd model it as plain association, aggregation, or composition, with a reason.

---

*End of quiz.*
