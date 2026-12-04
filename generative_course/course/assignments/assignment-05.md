# Assignment 5 — Architecture & Data Design

**IST 420: Systems Analysis and Design**

| | |
|---|---|
| **Points** | 100 |
| **Weight** | ~4.17% of course grade |
| **Assigned** | Week 11 |
| **Due** | Start of Week 14, Lecture A (submit on Canvas) |
| **Estimated effort** | 6–8 hours |
| **Objectives assessed** | CO‑8 (architecture), CO‑9 (data layer — light) |
| **Reading** | DWT Ch. 9–10; Week 8 Lecture A, Week 10 Lectures A and B, Week 11 Lectures A and B and Week 13 Lectures A and B; your Assignment 4 class diagram |
| **Submission** | One PDF. |
| **Resources** | Open resources; calculator permitted. Generative AI permitted with an AI‑use note. Individual work. |

---

## Scenario

Design-strategy has been decided (Week 8 Lectures A and B). Now design the architecture and data layer for whichever pieces Pulse is building/configuring itself.

---

## Part A — Coupling & Cohesion Analysis (30 points)

You are given this module dependency table:

| Module | Depends on (Ce) | Depended on by (Ca) |
|---|---:|---:|
| BookingController | 2 | 0 |
| BookingService | 3 | 2 |
| MemberRepository | 1 | 4 |
| NotificationService | 0 | 2 |
| ReportingService | 2 | 1 |

**A1 (12).** Compute **instability (I = Ce/(Ca+Ce))** for all five modules.
**A2 (8).** Identify the module whose instability looks "wrong" for its apparent architectural role, and explain why in 1–2 sentences.
**A3 (10).** Pick **one class** from your Assignment 4 class diagram with ≥3 operations. List which attributes each operation would plausibly touch, and compute a simple cohesion read: are the operations tightly related (share attributes) or not? State whether the class should be split, and why.

## Part B — Patterns & Physical Architecture (30 points)

**B1 (15).** Select **two** of the four patterns (Factory, Observer, Strategy, Layered Architecture) and apply each to a specific PBMS scenario **not already used as the lecture's example** — describe the scenario and why the pattern fits.
**B2 (15).** Recommend a physical architecture (tiers, cloud vs. on-premises, any IoT/edge consideration) and justify it against **at least 3 specific case-packet constraints** (the 8-month deadline, the $310K ceiling, weak studio Wi-Fi, the planned 5th studio).

## Part C — Data Layer Design (40 points)

**C1 (25).** From your Assignment 4 class diagram, produce a relational schema: for **at least 6 tables**, list the table name, its primary key, and any foreign keys (naming which table/column each references).
**C2 (10).** For **one** table, show it violating a specific normal form (1NF, 2NF, or 3NF) in a "draft" version, then show the fixed version.
**C3 (5).** State whether your schema needs any many-to-many junction table, and if so, name it and its foreign keys (if none is needed, justify why not in one sentence).

---

## Deliverable checklist

- [ ] Instability computed for all 5 modules
- [ ] One "wrong-looking" module identified with reasoning
- [ ] A real cohesion read on one of your own classes, with a split/no-split decision
- [ ] Two patterns applied to new (non-lecture) PBMS scenarios
- [ ] A physical-architecture recommendation tied to ≥3 specific constraints
- [ ] ≥6-table relational schema with PKs/FKs
- [ ] A normalization violation-then-fix example
- [ ] A many-to-many/junction-table determination
- [ ] AI-use note if applicable

## Grading rubric (100 points)

| Criterion | Exemplary | Proficient | Developing | Beginning | Pts |
|---|---|---|---|---|---:|
| **A1 Instability calc** | All 5 correct | 4 correct | 2–3 correct | ≤1 correct | 12 |
| **A2 Diagnostic read** | Correct module + sound architectural reasoning | Correct module, thin reasoning | Wrong module, reasoning partly sound | Not attempted | 8 |
| **A3 Cohesion read** | Real attribute-sharing analysis + a defensible split/no-split call | Analysis present, call thin | Superficial | Not attempted | 10 |
| **B1 Patterns applied** | 2 patterns, new scenarios, correct fit | 1 strong + 1 weak | Both generic/copy lecture scenario | 0–1 correctly applied | 15 |
| **B2 Physical architecture** | Recommendation tied to ≥3 specific constraints | 2 constraints | 1 constraint | Generic, no constraint tie-in | 15 |
| **C1 Schema** | ≥6 tables, correct PK/FK, matches the class diagram | 4–5 tables or minor FK errors | 2–3 tables | <2 or systematically wrong | 25 |
| **C2 Normalization** | Correct violation identified + correctly fixed | Fixed but violation misidentified | Attempted, fix incomplete | Not attempted | 10 |
| **C3 Junction table** | Correct determination + reasoning | Correct determination, thin reasoning | Incorrect determination | Not attempted | 5 |
| **Professionalism** | Organized, clear, within length | Minor issues | Hard to follow | — | −10 max penalty |

*Late policy per syllabus §5.2. AI-use note required if AI used (§5.4).*

## Academic integrity & AI use
Individual work. AI may help with formatting or arithmetic checks; the module diagnosis, pattern choices, and schema design must be yours and defensible. AI-use note required if used.
