# Week 8 — Midterm Review and Midterm Exam

**Reading:** none new — review Weeks 1–7
**Structure:** Meeting 1 = review session (below). Meeting 2 = midterm exam.

## Week-level learning objectives
By the end of this week a student can:
1. Synthesize Weeks 1–7 into one coherent picture: methodology choice → planning/feasibility → requirements → use cases → class diagram → behavioral models, as one continuous thread on one project.
2. Diagnose a flawed diagram fragment (wrong multiplicity, a misused include/extend, an ambiguous state machine) rather than only draw diagrams from scratch.
3. Sit the midterm exam under its actual conditions and time limit.

---

## Part A — Review Session (Meeting 1)

### 1. The thread, in one pass
Walk the whole arc using Pulse Fitness as the through-line, emphasizing how each week's artifact **consumes** the previous week's output:
- **Week 2 (methodology)** → chooses *how* the rest of the project will be paced (Pulse's hybrid: iterative booking UX, more predictive billing integration, RAD-style equipment tracking).
- **Week 3 (feasibility/charter)** → authorizes the project with measurable objectives, before any modeling starts.
- **Week 4 (requirements determination)** → produces business/functional/nonfunctional requirement statements from interviews, JAD, questionnaires, document analysis, observation.
- **Week 5 (use-case model)** → organizes those requirements around actors and goals; produces the use-case diagram and fully dressed descriptions.
- **Week 6 (class diagram)** → derives the system's structure (classes, attributes, operations, associations, multiplicity, aggregation/composition, generalization) from the use-case descriptions via CRC cards.
- **Week 7 (state machine & sequence diagrams)** → adds behavior on top of that structure: one object's lifecycle, and multiple objects' collaboration for one use case.

### 2. Diagnostic practice, not just drawing practice
- The exam will include "spot the modeling error" items, not only "draw this from scratch" items. Practice reading a diagram fragment critically:
  - A multiplicity that's backwards (`Booking "1" —— "0..*" Member` instead of the reverse) — does it even make sense read aloud both directions?
  - An «extend» relationship used where the behavior is actually *always* required (should be «include») or vice versa.
  - A state-machine transition with a guard that overlaps another transition's guard from the same state (ambiguous — which one fires?).
  - A use-case alternate flow with no corresponding state-machine transition where one is actually needed (or a "forced" transition added for a flow that never touches that object, per Week 7's worked example).

### 3. Review mechanics
- Bring your annotated diagrams from Assignments 1–4 and Labs 01–03 — the exam's scenario items pull from the same kind of material, applied to a **new**, small scenario you haven't seen, not Pulse Fitness itself (so memorizing Pulse's diagrams won't substitute for understanding the modeling rules).
- Revisit each week's "Common misconceptions" section — these are exactly the wrong answers the multiple-choice items are built to test against.

---

## Part B — Midterm Exam (Meeting 2)

- Covers Weeks 1–7. Closed book, one double-sided page of notes, standalone calculator not needed (no heavy computation this course; bring one anyway in case a feasibility cost comparison appears).
- Format: multiple choice/short answer on concepts from Weeks 1–4; diagram-reading and diagram-correction problems from Weeks 5–7 (use-case relationships, class-diagram multiplicity/aggregation/composition/generalization, state-machine guard consistency); a short scenario essay applying the methodology-selection framework (Week 2) or the feasibility framework (Week 3) to a new mini-scenario.
- Bring: pencil, a calculator (just in case). No phones/laptops/smartwatches.
- The exam file and its solutions are in `exams/`.

---

## Worked synthesis example (do on the board during review)

**One more use case, traced through all three analysis artifacts, end to end.**

*Use case:* "Log an Equipment Issue" — an Equipment Coordinator reports that a piece of equipment needs maintenance.

- **Use-case description (Week 5):** Primary actor: Equipment Coordinator. Precondition: the equipment item exists in the system. Main flow: (1) Coordinator selects the equipment item; (2) Coordinator describes the issue; (3) System creates a MaintenanceRecord and marks the Equipment `NeedsMaintenance`; (4) System notifies the studio manager. Postcondition: a MaintenanceRecord exists; Equipment status is no longer `InService`.
- **Class diagram (Week 6):** `Equipment "1" —— "0..*" MaintenanceRecord` (one equipment item accumulates a maintenance history over time); `Studio "1" —— "0..*" Equipment`.
- **State machine (Week 7):** Equipment: `InService` → (event `issueLogged`) → `NeedsMaintenance` → (event `repairStarted`) → `OutOfService` → (event `repairCompleted`, guard `[fixable]`) → `InService`, or → (event `assessmentComplete`, guard `[beyond repair]`) → `Retired` (final).
- **Sequence diagram (Week 7):** `:EquipmentCoordinator` → `:EquipmentService`: `logIssue(equipmentId, description)`; `:EquipmentService` → `:Equipment`: `markNeedsMaintenance()`; `:EquipmentService` → `:MaintenanceRecord`: `create(...)`; `:EquipmentService` → `:StudioManager` (actor, notified): `notify()`.

Point out: every artifact traces to the same use case and the same objects — this consistency check *is* the skill the exam's diagnostic items test.

---

## Discussion prompt
None this week — review week. Post your Week 7 discussion reply if you haven't yet.

---

## Looking ahead
Week 9 opens the Design phase: now that the system is fully analyzed, how should Pulse actually *acquire* it — build it themselves, buy a packaged/COTS product, or outsource it? Assignment 4 (Class Diagram) is due at the start of Week 9.
