# Week 11 — Data Layer Design

**Reading:** DWT Ch. 10
**Advances course objectives:** 9 (data access layer, CRUD, ORM, database design)

## Week-level learning objectives
By the end of this week a student can:
1. Explain the data access layer (DAL) pattern and why business logic should not talk to the database directly.
2. Define CRUD and map each use case's data needs onto create/read/update/delete operations.
3. Explain object-relational mapping (ORM) and the object-relational impedance mismatch it exists to manage.
4. Derive a normalized relational schema from a UML class diagram, and check it against 1NF, 2NF, and 3NF.

## Slide outline with speaker notes

### 1. Why a separate data layer
- Week 10's layered architecture put the data layer at the bottom for a reason: business logic (booking rules, waitlist promotion) should be written against a stable, simple interface — not against raw SQL scattered through the codebase. If the database technology or schema changes later, only the data layer should need to change.
- The **data access layer (DAL)** is that interface: a focused set of modules whose whole job is reading and writing data on behalf of the rest of the system. High cohesion (Week 10) applied directly — a DAL module's only job is data access, nothing else.

### 2. CRUD
- **Create, Read, Update, Delete** — the four fundamental data operations every persistent object needs some version of.
- Map operations from your use cases directly: "Book a Class" → **Create** a Booking; "Cancel a Booking" → **Update** a Booking's status (rarely a true delete — you usually want to keep history, which is itself a design decision worth stating explicitly); "Generate a Utilization Report" → **Read** (aggregate) across ClassSessions and Bookings; "Log an Equipment Issue" → **Create** a MaintenanceRecord and **Update** the Equipment's status.
- Not every class needs all four in practice — a MaintenanceRecord might be create-and-read-only (append-only history), never updated or deleted, which is itself worth designing deliberately rather than defaulting to "every table gets all four."

### 3. Object-relational mapping (ORM) and the impedance mismatch
- Your class diagram (Week 6) models **objects**: instances with identity, behavior, and relationships expressed as associations. A relational database models **tables**: rows and columns, related by foreign keys, with no built-in concept of behavior. This gap is the **object-relational impedance mismatch**.
- An **ORM** (e.g., the kind of tool behind Python's SQLAlchemy, Java's Hibernate, or Ruby's ActiveRecord) auto-generates the translation: it lets code create/read/update/delete objects, and translates that into the SQL that actually touches the tables. Lab 05 builds a small, deliberately manual DAL (no ORM library) precisely so you feel what an ORM is automating for you.
- Where the mismatch bites hardest: multiplicity and relationships. A UML association with multiplicity `1 —— 0..*` becomes a **foreign key** on the "many" side pointing back to the "one" side's primary key — the object model's bidirectional-feeling association becomes a one-directional column in the table, and "give me all of a Member's Bookings" becomes a query, not a free in-memory traversal.

### 4. From class diagram to relational schema
- Each class typically becomes a table; each attribute becomes a column; each object instance becomes a row, identified by a **primary key**.
- Each `1 —— 0..*` association becomes a **foreign key** column on the "many" side's table, referencing the "one" side's primary key.
- A `*` —— `*` (many-to-many) association needs an **associative/junction table** of its own, holding both sides' foreign keys (and any attributes that belong to the relationship itself, not either class — e.g., if a PersonalTrainer can work at multiple Studios and a Studio has multiple PersonalTrainers, the assignment's start date might belong to the junction table, not either class).
- Generalization (Week 6) has more than one valid mapping: **single-table** (one table with a "type" column and nullable subclass-only columns), **class-table** (one table per class, subclass tables linked by foreign key to the superclass table), or **concrete-table** (one table per concrete subclass, duplicating shared columns). Each trades simplicity against normalization and query complexity — there is no universally correct choice; state your reasoning.

### 5. Normalization refresher
- **1NF (first normal form)** — every column holds a single, atomic value (no repeating groups, no comma-separated lists stuffed into one column).
- **2NF** — 1NF, plus every non-key column depends on the *whole* primary key (relevant once you have composite keys, e.g., a junction table's key).
- **3NF** — 2NF, plus no non-key column depends on another non-key column (no "transitive" dependencies — e.g., don't store both `studioId` and `studioAddress` on the Booking table; the address depends on the studio, not the booking).
- Normalization reduces update anomalies (fixing an address in one place instead of accidentally-inconsistent duplicates) at some cost to query simplicity (more joins) — a real, legitimate design trade-off, not a rule to apply blindly to the point of hurting readability or performance for no benefit.

### 6. Designing the Pulse schema
- From Week 6's class diagram: `members`, `memberships` (foreign key to `members`), `studios`, `class_sessions` (foreign key to `studios` and to `instructors`), `bookings` (foreign keys to `members` and `class_sessions`), `instructors`, `equipment` (foreign key to `studios`), `maintenance_records` (foreign key to `equipment`).
- Walk one full mapping on the board: `ClassSession "1" —— "0..*" Booking` → `bookings` table has a `class_session_id` foreign key column referencing `class_sessions.id`; `Member "1" —— "0..*" Booking` → `bookings` also has a `member_id` foreign key. A single `bookings` row therefore fully represents one member's one booking of one class session — exactly the object the Week 7 state machine describes the life of.

---

## Worked example (do on the board)

**Checking a draft `bookings` table against normal form, and fixing it.**

Draft (violates normalization):

| id | member_name | member_email | class_session_id | class_topic | class_studio_address | status |
|---|---|---|---|---|---|---|
| 1 | Jordan Lee | jordan@example.com | 42 | Yoga | 100 Riverside Ave | Confirmed |

Problems: `member_name`/`member_email` depend on the member, not the booking (a transitive/derivable dependency — violates the spirit of 3NF, since a member's booking table shouldn't be where their name/email live); `class_topic`/`class_studio_address` depend on the class session (and the session's studio), not the booking, and duplicate on every booking for that session — a change to the studio's address would require updating every historical booking row, the classic update anomaly.

Fixed: `bookings(id, member_id, class_session_id, status)`, with `member_id` referencing a `members` table that owns `name`/`email`, and `class_session_id` referencing a `class_sessions` table that (via its own `studio_id`) reaches the studio's address through `studios`. Now each fact lives in exactly one place.

---

## In-class exercise (15 min, graded as in-class engagement)

In groups: draft a `class_sessions` table and an `equipment`/`maintenance_records` pair of tables from Week 6's class diagram. Identify the primary key and every foreign key. Then take a deliberately denormalized version (the instructor will hand out one with a repeated/derivable column) and state which normal form it violates and how to fix it.

---

## Discussion prompt

**(Graded Canvas post, due before Week 12.)** Think of an app where you've noticed the same piece of information (your name, an address, a price) showing up slightly differently in two places, as if it had been copied rather than looked up from one source. In ~200 words, describe what you saw and which normalization problem you think caused it (a denormalized/duplicated column, most likely). Reply to one classmate.

---

## Key terms
data access layer (DAL) · CRUD (create, read, update, delete) · object-relational mapping (ORM) · object-relational impedance mismatch · primary key · foreign key · associative/junction table · generalization mapping (single-table, class-table, concrete-table) · normalization · 1NF · 2NF · 3NF · update anomaly

## Common misconceptions to preempt
- *"Business logic can just query the database directly if it's more convenient."* That's exactly the coupling the DAL exists to prevent — it becomes expensive the moment the schema or database technology changes.
- *"An ORM removes the need to understand the relational schema."* It automates the mechanical translation; you still design the schema and still need to understand what SQL it's generating, especially for performance.
- *"Every class becomes exactly one table, always."* Generalization hierarchies have multiple valid mapping strategies; a many-to-many association needs its own junction table, not a foreign key on either side.
- *"Normalize everything to the highest form possible, no exceptions."* Normalization trades off against query simplicity/performance; the goal is eliminating real update anomalies, not maximizing a normal-form number for its own sake.

## Looking ahead
Week 12 moves to the layer most users actually see: interface design principles, navigation design, wireframes, and forms/reports. Lab 05 (CRUD/DAL Prototype) is due at the start of Week 13 (giving two weeks for this build-heavy lab); Lab 06 (UI Wireframe & Form Validator) and Assignment 6 (UI Design & Installation/Conversion Plan) are assigned next week.
