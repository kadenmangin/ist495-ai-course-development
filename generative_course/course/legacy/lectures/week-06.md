# Week 6 — Structural Modeling: Class Diagrams

**Reading:** DWT Ch. 6
**Advances course objectives:** 5 (class diagrams / structural model)

## Week-level learning objectives
By the end of this week a student can:
1. Derive candidate classes from use-case descriptions using CRC cards.
2. Draw a class with attributes and operations in correct UML notation.
3. Model associations with correct multiplicity, and distinguish association, aggregation, and composition.
4. Model generalization/inheritance correctly, including when it is and isn't appropriate.
5. Apply the 100%-style discipline of a class diagram: every class earns its place, every important relationship is captured.

## Slide outline with speaker notes

### 1. From behavior to structure
- Week 5 modeled *what the system does*. This week models *what it's made of* — the classes that exist, what they know, what they can do, and how they relate. This is the **structural model**; Week 7's state machine and sequence diagrams are the **behavioral model** built on top of it.
- The same objects you find here are the ones a developer will eventually implement as code classes and a database designer (Week 11) will turn into tables — this model has a long downstream life.

### 2. Finding candidate classes with CRC cards
- **CRC = Class, Responsibilities, Collaborators.** A lightweight technique (often done with actual index cards in a group) to discover classes: for each candidate class, list its **responsibilities** (what it knows, what it does) and its **collaborators** (what other classes it needs to talk to in order to do that).
- Where candidates come from: nouns in the use-case descriptions (Member, Booking, Class Session, Instructor, Equipment), especially ones that recur and have both data and behavior.
- Reject candidates that are really just attributes of something else (e.g., "Email Address" is an attribute of Member, not its own class) or that are actors already captured elsewhere (don't re-model "Front Desk Associate" as a domain class if it's purely an actor with no stored data of its own).

### 3. Anatomy of a class in UML
- Three compartments: **class name**, **attributes** (name : type), **operations** (name(parameters) : return type).
- Visibility markers: `+` public, `-` private, `#` protected. Most domain-model attributes are shown private (encapsulated); operations that other classes call are public.
- Keep operations at the *domain* level here (`confirmBooking()`, `promoteFromWaitlist()`), not implementation-level getters/setters — those are assumed, not worth cluttering the diagram.

### 4. Associations and multiplicity
- An **association** is a structural relationship between two classes — a line connecting them, optionally named and with **role names** at each end.
- **Multiplicity** at each end states how many instances of that class relate to one instance of the other: `1`, `0..1`, `1..*`, `0..*` (or `*`), or an exact range.
- Read multiplicity from the *far* end: "one ClassSession has 0..* Bookings" means, at the Booking end, "many," and at the ClassSession end (read from Booking's side), "one." Get students to practice reading both directions — this is the most common source of diagram errors.
- Example: `Member "1" —— "0..*" Booking` (one member has zero or more bookings); `ClassSession "1" —— "0..*" Booking` (one session has zero or more bookings; a booking belongs to exactly one session and one member).

### 5. Aggregation and composition — "part-of" relationships
- **Aggregation** (hollow diamond) — a "has-a"/whole-part relationship where the part can exist independently of the whole and could belong to more than one whole over time. Weak ownership.
- **Composition** (filled diamond) — a stronger "has-a" where the part's lifecycle is bound to the whole: if the whole is deleted, the parts go with it, and a part belongs to exactly one whole at a time. Strong ownership.
- Pulse example: a **Studio** *aggregates* **Equipment** (equipment could conceivably be reassigned or sold off independent of the studio's own record existing) — weak. A **ClassSession** is arguably *composed of* its scheduled **time slot** details in some designs — if you delete the session, its slot detail is meaningless on its own. Emphasize: this distinction is judgment-based and often debatable; the point is to reason about lifecycle dependency explicitly, not memorize a "correct" answer for every case.

### 6. Generalization / inheritance
- Use when multiple classes share attributes/operations and there's a genuine **is-a** relationship, not just superficial similarity. A generalization (hollow triangle arrow, subclass → superclass) lets the subclasses inherit the superclass's structure and add their own.
- Pulse example: **Instructor** and **PersonalTrainer** might both generalize from a **StaffMember** superclass (shared: name, contact info, employment type) while each adds specialized attributes/operations (Instructor: `certifications`, `teachClass()`; PersonalTrainer: `hourlyRate`, `bookSession()`).
- Misuse to flag: don't create a generalization hierarchy just because two classes happen to have a similar-sounding attribute — the relationship must be conceptually "is a kind of," and every subclass must genuinely be substitutable where the superclass is expected.

### 7. Building the Pulse class diagram
- Core classes from the use cases: **Member**, **Membership** (tier, status), **ClassSession**, **Booking**, **Instructor**, **Studio**, **Equipment**, **MaintenanceRecord**.
- Walk a few key associations on the board: Member 1 — 0..* Membership (a member's membership history over time, or 1–1 if only current membership is modeled — a real design decision to surface and justify); ClassSession 1 — 0..* Booking; Member 1 — 0..* Booking; Studio 1 — 0..* ClassSession; Studio 1 — 0..* Equipment; Equipment 1 — 0..* MaintenanceRecord.
- This diagram is exactly what Lab 02 will validate programmatically (multiplicity syntax, dangling associations, a generalization cycle check) and what Week 11 will turn into database tables.

---

## Worked example (do on the board)

**Deriving one class's attributes/operations and its associations from the UC-04 "Book a Class" description (Week 5).**

From the description: a Booking is created linking a Member and a ClassSession, and can end up Confirmed or Waitlisted.

```
Booking
-----------------
- bookingId : String
- status : String
- createdAt : DateTime
-----------------
+ confirm()
+ waitlist()
+ cancel()
+ checkIn()
```

Associations: `Member "1" —— "0..*" Booking` (role at Booking end: "bookings of"); `ClassSession "1" —— "0..*" Booking`.

Point out: `status` as a plain String is a placeholder for now — Week 7's state machine diagram will formalize exactly which status values are valid and how a Booking moves between them. The class diagram says *that* a Booking has a status; the state machine says *what that status can be and how it changes*.

---

## In-class exercise (15 min, graded as in-class engagement)

In groups, run a CRC-card pass on **three** more Pulse nouns: **Instructor**, **Equipment**, **MaintenanceRecord**. For each: list 2–3 responsibilities and 1–2 collaborators. Then draw one association with correct multiplicity between two of your three classes, and decide (with a one-sentence justification) whether any relationship in your set should be aggregation, composition, or plain association.

---

## Discussion prompt

**(Graded Canvas post, due before Week 7.)** Pick an app you use and name one thing in it that you suspect is modeled as generalization/inheritance in its real codebase (e.g., different kinds of posts, different kinds of accounts, different kinds of payment methods). In ~200 words, explain why you think it's a genuine "is-a" relationship rather than two unrelated classes that just look similar. Reply to one classmate.

---

## Key terms
structural model · CRC card (Class, Responsibilities, Collaborators) · class (attributes, operations) · visibility (`+`/`-`/`#`) · association · role name · multiplicity · aggregation · composition · generalization / inheritance · is-a relationship

## Common misconceptions to preempt
- *"Every noun in the use case becomes a class."* Attributes of another class (an email address, a phone number) are not their own classes.
- *"Multiplicity is read from whichever end is convenient."* It must be read consistently from the far end relative to the class you're describing; get this backwards and the diagram states the opposite of what you mean.
- *"Aggregation and composition are basically the same thing."* They differ in lifecycle dependency and exclusivity of ownership — a real, decidable (if sometimes debatable) design question.
- *"Inheritance is for anything that looks similar."* It requires a genuine is-a relationship where the subclass is substitutable for the superclass; superficial similarity is not enough.
- *"Operations on a class diagram should include getters/setters for every attribute."* Assume basic access exists; show only domain-meaningful operations to keep the diagram readable.

## Looking ahead
Week 7 adds behavior on top of this structure: state machine diagrams formalize how a single object (like a Booking) legitimately changes over time, and sequence diagrams show several objects collaborating to complete one use case. Lab 02 (Class Diagram Checker) is due at the start of Week 7; Lab 03 (State Machine Engine) is assigned this week.
