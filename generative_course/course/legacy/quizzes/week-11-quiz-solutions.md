# Week 11 Quiz — Solutions and Grading Key

**IST 420: Systems Analysis and Design** · 10 points · Instructor / TA key

## Q1 — B
**Correct: B.**
- **A — wrong.** The DAL sits in front of a database; it doesn't replace it.
- **C, D — wrong.** Unrelated to the DAL's purpose.
*Lecture ref: Week 11, "Why a separate data layer."*

## Q2 — A
**Correct: A.**
- **B, C, D — wrong.** Not the CRUD acronym.
*Lecture ref: Week 11, "CRUD."*

## Q3 — B
**Correct: B.**
- **A, C, D — wrong.** None matches the defined term.
*Lecture ref: Week 11, "Object-relational mapping (ORM) and the impedance mismatch."*

## Q4 — B
**Correct: B.**
- **A — wrong.** You still design the schema; the ORM automates the translation, not the design.
- **C — wrong.** Not a UML concept.
- **D — wrong.** ORMs are primarily associated with relational databases, not NoSQL specifically.
*Lecture ref: Week 11, "Object-relational mapping (ORM)."*

## Q5 — A
**Correct: A.** The foreign key goes on the "many" side, referencing the "one" side's primary key.
- **B — wrong.** Reverses which side gets the foreign key.
- **C — wrong.** A foreign key is exactly how a one-to-many association is represented relationally.
- **D — wrong.** A junction table is needed for many-to-many, not one-to-many.
*Lecture ref: Week 11, "From class diagram to relational schema."*

## Q6 — B
**Correct: B.**
- **A — wrong.** A single foreign key on one side cannot represent a genuine many-to-many relationship.
- **C — wrong.** It can be represented, via a junction table.
- **D — wrong.** Not how many-to-many is modeled.
*Lecture ref: Week 11, "From class diagram to relational schema."*

## Q7 — C
**Correct: C.**
- **A — wrong.** Describes 3NF.
- **B — wrong.** Describes 2NF.
- **D — wrong.** Not a 1NF requirement; foreign-key count isn't fixed by any normal form.
*Lecture ref: Week 11, "Normalization refresher."*

## Q8 — B
**Correct: B.** Exactly the transitive-dependency/duplication problem the lecture's worked example fixes.
- **A — wrong.** This is the unnormalized "draft" the worked example explicitly identifies as flawed.
- **C — wrong.** Performance can be a legitimate reason to selectively denormalize, but this design wasn't chosen for that reason and isn't described as such here — as given, it's simply unnormalized.
- **D — wrong.** This is precisely a normalization question.
*Lecture ref: Week 11, worked example.*

## Q9 — B
**Correct: B.**
- **A — wrong.** Contradicts the lecture's explicit point that not every table needs all four CRUD operations by default.
- **C — wrong.** Perfectly possible relationally (simply never issue UPDATE/DELETE statements against it, and/or restrict permissions).
- **D — wrong.** Not limited to any one table.
*Lecture ref: Week 11, "CRUD" (MaintenanceRecord example).*

## Q10 — Short Answer (1 pt)
**Model answer:** `instructor_name` (or similarly, a studio's address) should not live on `class_sessions` — it's derivable from the `instructors` table (via the session's `instructor_id` foreign key) or the `studios` table (via `studio_id`), and duplicating it risks drift if the instructor's name or the studio's address changes.

**Scoring:**
- **1.0** — names a plausible derivable/duplicated column and the correct table it actually belongs on.
- **0.5** — names a column that's genuinely part of `class_sessions` (e.g., start time) — shows misunderstanding of what belongs where — partial credit if the reasoning about *why* is otherwise sound.
- **0** — no real column named, or reasoning doesn't address duplication/derivability.
*Lecture ref: Week 11, "Designing the Pulse schema" and worked example.*
