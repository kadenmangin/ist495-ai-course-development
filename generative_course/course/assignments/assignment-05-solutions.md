# Assignment 5 — Solution Guide & Grading Key

**IST 420: Systems Analysis and Design** · 100 points · Instructor / TA key

---

## Part A — Coupling & Cohesion (model)

### A1 — Instability
| Module | Ce | Ca | I = Ce/(Ca+Ce) |
|---|---:|---:|---:|
| BookingController | 2 | 0 | **1.00** |
| BookingService | 3 | 2 | **0.60** |
| MemberRepository | 1 | 4 | **0.20** |
| NotificationService | 0 | 2 | **0.00** |
| ReportingService | 2 | 1 | **0.67** |

### A2 — Diagnostic read
**ReportingService** looks architecturally suspicious: a reporting module's normal role is to *consume* data from services/repositories and present a summary — nothing should typically need to depend *on* it (Ca should be close to 0, like BookingController). Having **Ca = 1** here suggests something else in the system calls into the reporting module, which is backwards for its role and worth investigating (is another module wrongly pulling aggregate data through Reporting instead of going to the repository directly?). *(Accept a well-reasoned case for BookingService instead — its Ce = 3 is the highest efferent count in the table, which could be flagged as "doing too much" for a mid-layer service; grade the reasoning, not only the module named.)*

### A3 — Cohesion read (model, using `Booking`)
`Booking`'s operations: `confirm()`, `waitlist()`, `cancel()`, `checkIn()`. All four touch the same attribute — `status` — and implicitly `bookingId` to identify the record. Every method pair shares at least one attribute access, so cohesion is **high**; no split is warranted. *(Contrast: if a class's operations split into two attribute-disjoint groups, as in Week 8 Lecture A's "waitlist logic + PDF card generation" example, that's the signal to split — a student who picks such a class should recommend splitting it.)*

---

## Part B — Patterns & Physical Architecture (model)

### B1 — Two patterns, new scenarios
- **Factory:** A `ReportFactory` creates the right report object (`UtilizationReport`, `EquipmentDowntimeReport`, `NoShowReport`) from a report-type code, so `ReportingService` doesn't need type-specific branching scattered through its code — new report types can be added by adding a factory case, not touching calling code.
- **Observer:** When `Equipment` transitions `InService → NeedsMaintenance`, an Observer pattern lets the studio-manager dashboard, a corporate cross-studio rollup, and a parts-reorder reminder all react independently — `Equipment` never needs to know any of them exist, matching the loose-coupling goal directly.

### B2 — Physical architecture
Recommend a **3-tier, cloud-hosted** architecture (presentation: front-desk console + member web app; business logic: a cloud-hosted application tier; data: a managed cloud database), justified against:
1. **The 8-month deadline** — cloud hosting avoids building and provisioning per-studio on-premises infrastructure, which would consume schedule the project doesn't have.
2. **The $310K ceiling** — managed cloud infrastructure trades capital hardware spend for operating cost, fitting a fixed one-time budget better than buying servers for 4 (soon 5) studios.
3. **Weak studio Wi-Fi** — the front-desk client should queue check-ins/bookings locally and sync when connectivity returns, rather than assume an always-on link to the cloud tier.
4. **The planned 5th studio** — a cloud-hosted, multi-studio-aware design scales to Northside by adding a studio record, not new per-site hardware.

---

## Part C — Data Layer Design (model)

### C1 — Relational schema (from the Assignment 4 canonical class diagram)

| Table | Primary key | Foreign keys |
|---|---|---|
| members | id | — |
| memberships | id | member_id → members.id |
| studios | id | — |
| staff_members | id | *(discriminator column `role`: Instructor/PersonalTrainer — single-table generalization mapping)* |
| class_sessions | id | studio_id → studios.id; instructor_id → staff_members.id |
| bookings | id | member_id → members.id; class_session_id → class_sessions.id |
| equipment | id | studio_id → studios.id |
| maintenance_records | id | equipment_id → equipment.id |
| personal_training_sessions | id | member_id → members.id; trainer_id → staff_members.id |

(9 tables shown, ≥6 required.)

### C2 — Normalization violation and fix
**Draft (violates 3NF):** `class_sessions(id, studio_id, topic, start_time, instructor_name, instructor_certifications)` — `instructor_name` and `instructor_certifications` depend on the instructor, not the session, and would duplicate/drift across every session that instructor teaches.
**Fixed:** `class_sessions(id, studio_id, topic, start_time, instructor_id)`, with `instructor_id` referencing `staff_members`, which owns `name` and `certifications` in one place.

### C3 — Junction table determination
No many-to-many relationship is required in this schema as scoped — every studio-facing role (instructor, equipment) is tied through a mediating entity (`class_sessions`, `equipment` itself) rather than a direct M:N. If Pulse later wants to track which studios an instructor is generally *authorized* to work at (independent of any one scheduled session), a `studio_instructors(studio_id, staff_id)` junction table would become necessary — but nothing in the current scope requires it.

---

## Per-criterion grading guidance

- **A1 (12):** −2.4 per wrong value.
- **A2 (8):** full credit for ReportingService with the stated reasoning, or a well-reasoned alternate (BookingService) — no credit for a module named with no architectural reasoning.
- **A3 (10):** must actually check attribute-sharing across the chosen class's own operations, not just assert an answer; must state a split/no-split call.
- **B1 (15):** 7.5 per pattern; scenario must be genuinely new (not a restatement of the lecture's MembershipFactory/Booking-notification/NotificationStrategy examples) and the pattern must actually fit (e.g., Observer requires multiple independent reactors, not just one).
- **B2 (15):** 5 per constraint tie-in (cap 3); a recommendation with no specific constraint referenced is generic and capped at 5 total.
- **C1 (25):** −4 per table below 6; FK direction must be correct (on the "many" side); a discriminator/generalization-mapping choice should be stated, not silently assumed.
- **C2 (10):** the violation must be a real transitive-dependency/duplication issue (not a 1NF atomicity issue mislabeled), and the fix must actually resolve it via a foreign key.
- **C3 (5):** either determination (needed or not needed) earns full credit with real reasoning; a bare "no" or "yes" with no reasoning earns half.
- **Professionalism (−10 max):** inconsistent table formats, missing AI-use note.

### Score bands
- **90–100:** all instability values correct with a sound diagnostic; real cohesion analysis; two well-fitted new-scenario patterns; architecture tied to ≥3 real constraints; ≥6-table schema with correct FKs; a real normalization fix; a reasoned junction-table call.
- **75–89:** solid but one pattern scenario echoes the lecture, or the architecture recommendation is generic on one constraint.
- **60–74:** schema has FK errors, or cohesion/consistency analysis is superficial.
- **<60:** instability miscalculated broadly; patterns misapplied; schema doesn't match the student's own class diagram.
