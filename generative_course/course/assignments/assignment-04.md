# Assignment 4 — Class Diagram (Structural Model)

**IST 420: Systems Analysis and Design**

| | |
|---|---|
| **Points** | 100 |
| **Weight** | ~4.17% of course grade |
| **Assigned** | Week 6 |
| **Due** | Start of Week 8, Lecture A (submit on Canvas) |
| **Estimated effort** | 6–8 hours |
| **Objectives assessed** | CO‑5 (class diagrams / structural model) |
| **Reading** | DWT Ch. 6; Week 6 Lectures A and B; your Assignment 3 use-case descriptions |
| **Submission** | One PDF: the class diagram (draw.io/diagrams.net or any UML tool, or a clear table-based representation per the format note below) plus CRC cards. |
| **Resources** | Open resources. Generative AI permitted with an AI‑use note. Individual work. |

---

## Format note
If you don't draw a visual diagram, a complete **table-based representation** is accepted: one table per class (name, attributes with types, operations) plus one **associations table** (class A, role, multiplicity A-side, multiplicity B-side, class B, relationship type: association/aggregation/composition/generalization). This must fully substitute for a drawn diagram — it will be graded identically.

---

## Scenario

Derive the structural model for PBMS from your own Assignment 3 use-case descriptions (or this course's model descriptions, if you want a clean baseline — state which you used).

---

## Part A — CRC Cards (20 points)

**A1 (20).** Produce CRC cards (Class, Responsibilities, Collaborators) for **5 classes**, at least one of which must be a class you discovered yourself (not directly named in the case packet's starter list).

## Part B — Class Diagram (55 points)

**B1 (15).** At least **8 classes**, each with ≥3 attributes (with types) and ≥2 domain-meaningful operations.
**B2 (20).** At least **8 associations**, each with **correct multiplicity on both ends**, consistent in both directions (no contradictions — Week 6 Lecture B's flagged defect).
**B3 (10).** At least **one aggregation or composition relationship**, with a one-sentence justification of which you chose and why.
**B4 (10).** At least **one generalization** relationship, with a one-sentence justification that it's a genuine is-a relationship, not superficial similarity.

## Part C — Consistency Check (25 points)

**C1 (15).** For **3** of your classes, show the specific use-case description (from Assignment 3) each class's attributes/operations were derived from.
**C2 (10).** State one thing you found while building the class diagram that revealed a gap or inconsistency in your use-case model (a missing use case, a missing actor, a scoping problem) — and how you resolved it.

---

## Deliverable checklist

- [ ] 5 CRC cards, ≥1 self-discovered class
- [ ] ≥8 classes with attributes (typed) and domain operations
- [ ] ≥8 associations, consistent multiplicity both directions
- [ ] ≥1 aggregation/composition with justification
- [ ] ≥1 generalization with is-a justification
- [ ] Traceability for 3 classes back to use-case descriptions
- [ ] A found-and-fixed consistency gap
- [ ] AI-use note if applicable

## Grading rubric (100 points)

| Criterion | Exemplary | Proficient | Developing | Beginning | Pts |
|---|---|---|---|---|---:|
| **A1 CRC cards** | 5 complete, ≥1 self-discovered, real responsibilities/collaborators | 4 complete | 2–3 | ≤1 | 20 |
| **B1 Classes** | ≥8, each with ≥3 typed attributes, ≥2 domain operations | 6–7 or one underspecified | 4–5 | <4 | 15 |
| **B2 Associations & multiplicity** | ≥8, all correct and mutually consistent | 6–7, or 1 inconsistency | 4–5, or several inconsistencies | <4 or systematically backwards | 20 |
| **B3 Aggregation/composition** | Present, correctly justified | Present, weak justification | Present, mislabeled | Missing | 10 |
| **B4 Generalization** | Present, genuine is-a justified | Present, weak justification | Present, superficial-similarity only | Missing | 10 |
| **C1 Traceability** | 3 correct, specific derivations shown | 2 correct | 1 correct | None | 15 |
| **C2 Consistency check** | A real, specific gap found and resolved | Vague gap | Describes something other than a real gap | Not attempted | 10 |
| **Professionalism** | Clean, consistent notation, within length | Minor issues | Hard to read | — | −10 max penalty |

*Late policy per syllabus §5.2. AI-use note required if AI used (§5.4).*

## Academic integrity & AI use
Individual work. AI may help format the diagram/tables; the class discovery, multiplicity, and relationship-type decisions must be yours and defensible. AI-use note required if used.
