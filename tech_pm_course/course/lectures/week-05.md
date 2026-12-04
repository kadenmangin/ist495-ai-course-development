# Week 5 — Schedule Management I: Activities, Networks, and the Critical Path

**Reading:** Schwalbe 9e, Chapter 6, §6.1–6.5
**Advances course objectives:** 4 (build and analyze a schedule)

## Week-level learning objectives
By the end of this week a student can:
1. Break work packages into schedule activities and put them in a sequence using precedence diagramming (PDM).
2. Identify and apply the four dependency types (FS, SS, FF, SF) and distinguish mandatory, discretionary, and external dependencies; apply leads and lags.
3. Estimate activity durations using analogous, parametric, and three-point (PERT) methods, and state the resource/duration relationship.
4. Perform a forward pass and backward pass to compute ES, EF, LS, LF for every activity.
5. Identify the critical path, compute total float and free float, and state what "critical" does and does not mean.
6. Explain why the critical path can change during execution.

---

## Slide outline with speaker notes

### 1. From WBS to schedule
- The WBS gave us **work packages** (nouns/deliverables). Scheduling needs **activities** (verbs, time-bounded): "1.2.3 Payment integration" → "design payment interface," "build payment adapter," "integration test with gateway sandbox," "certify with acquirer."
- **Define activities → sequence activities → estimate durations → develop schedule.** This week is the first three plus the CPM math; Week 6 is developing and compressing the actual schedule.
- Output artifacts: activity list, activity attributes, milestone list.

### 2. Milestones
- Zero-duration markers of significant events: "Charter approved," "Pilot go-live," "Last store live," "Sponsor acceptance."
- Useful for reporting to executives (who don't want the 400-line schedule) and for contract/payment triggers.

### 3. Sequencing: the precedence diagramming method (PDM / activity-on-node)
- Nodes = activities; arrows = dependencies. (The older activity-on-arrow method is mostly historical; we use AON.)
- **Four dependency types:**
  - **Finish-to-Start (FS)** — B can't start until A finishes. The default and most common. ("Can't test the build until the build finishes.")
  - **Start-to-Start (SS)** — B can't start until A starts. ("Start data validation once data migration starts," often with a lag.)
  - **Finish-to-Finish (FF)** — B can't finish until A finishes. ("Documentation can't finish until development finishes.")
  - **Start-to-Finish (SF)** — rare; B can't finish until A starts. (Shift-handover style.)
- **Dependency origin:**
  - **Mandatory ("hard logic")** — physically/contractually required. Can't rack the register before the hardware arrives.
  - **Discretionary ("soft logic")** — a preferred practice or team choice; can be resequenced. This is the flexibility you exploit when fast-tracking (Week 6).
  - **External** — depends on something outside the project (acquirer certification slot, vendor delivery date).
  - **Internal** — within the team's control.
- **Leads and lags:**
  - **Lag** — a mandatory wait *after* a predecessor: "begin UAT 3 days after build completes (FS + 3d lag)" to allow environment refresh.
  - **Lead** — an overlap: "start integration test 5 days before build fully completes (FS − 5d lead)" because the last module isn't on the test path.

### 4. Estimating durations — methods
- **Analogous (top-down)** — use a similar past project/activity. Fast, cheap, least accurate. "Last chain's POS rollout averaged 1.5 days per store."
- **Parametric** — a rate × quantity model. "0.6 hours per SKU to map × 40,000 SKUs." Accurate when you have a good unit rate and scalable work.
- **Three-point (PERT)** — account for uncertainty with optimistic (O), most likely (M), pessimistic (P):
  - Triangular mean: `(O + M + P) / 3`
  - Beta/PERT mean: `(O + 4M + P) / 6`
  - PERT standard deviation (per activity): `(P − O) / 6`
- **Bottom-up** — estimate each small activity and sum; most accurate, most effort. Usually done once the schedule network exists.
- Always record **basis of estimate** and whether it's effort (person-hours) or duration (calendar time) — they differ once you add resource counts, availability, and calendars.

### 5. Resources and duration
- `Duration ≈ Effort / (Number of resources × productivity × availability)` — with limits.
- **Non-linear reality:** doubling people rarely halves duration (coordination overhead, ramp-up, tasks that can't be parallelized). Brooks's Law: *adding people to a late software task makes it later.*
- Some activities are **fixed duration** regardless of staffing ("acquirer certification takes 10 business days"). Don't "crash" those by adding people.

### 6. The forward pass — earliest dates
- Convention (this course): Day 1 is the first working day. `EF = ES + Duration − 1`. Successor `ES = max(EF of all predecessors) + 1` (for FS).
- Start at project start (ES of first activities = day 1), move left→right, take the **maximum** predecessor EF at each merge (you can't start until *all* predecessors are done).
- The largest EF among the final activities = the **project duration / earliest finish**.

### 7. The backward pass — latest dates
- Start from the project's finish; set `LF` of ending activities = project EF. `LS = LF − Duration + 1`. Predecessor `LF = min(LS of all successors) − 1`.
- Move right→left, take the **minimum** successor LS at each burst (delaying past the earliest successor need would push the project).

### 8. Float / slack and the critical path
- **Total float** = `LS − ES` (equivalently `LF − EF`). How long an activity can slip **without delaying the project finish**.
- **Free float** = how long an activity can slip **without delaying any successor's ES** = `min(successor ES) − EF − 1`.
- **Critical path** = the longest path through the network = the chain of activities with **zero (or minimum) total float** = the shortest time the project can possibly take.
- What "critical" means: on the longest path; a day lost here is a day lost to the project. What it does **not** mean: "most important," "hardest," or "most risky." A trivial activity can be critical; a hard activity can have float.
- There can be **more than one** critical path. Near-critical paths (small float) deserve attention too — they become critical if they slip.

### 9. Why the critical path moves
- Actuals differ from estimates: a non-critical path consumes its float and becomes critical.
- Approved scope changes add/remove activities.
- Resource constraints (Week 6) can create a **resource-critical path** ("critical chain") longer than the logic-only critical path.
- Practical rule: **recompute the critical path every status cycle**, not once at baseline.

### 10. Reading a schedule network critically
- Long chains of FS with no parallelism → look for discretionary dependencies to break (fast-track candidates).
- One resource on many "parallel" paths → those paths aren't really parallel; you have a hidden resource conflict.
- Every path converging on one external dependency (acquirer cert) → that external date is a program-level risk; escalate early.

---

## Worked example (do on the board — students will redo a variant in the quiz and Assignment 3)

Activities (durations in working days), all dependencies Finish-to-Start:

| Act | Description | Dur | Predecessors |
|---|---|---:|---|
| A | Finalize POS requirements | 5 | — |
| B | Configure POS software | 10 | A |
| C | Build payment adapter | 8 | A |
| D | Integration test (POS + payment) | 6 | B, C |
| E | Prepare pilot stores (network, hardware) | 12 | A |
| F | Pilot go-live + hypercare | 5 | D, E |

**Forward pass** (Day 1 start, `EF = ES + Dur − 1`):
- A: ES 1, EF 5
- B: ES 6, EF 15
- C: ES 6, EF 13
- D: ES = max(EF B, EF C) + 1 = max(15,13)+1 = 16, EF 21
- E: ES 6, EF 17
- F: ES = max(EF D, EF E) + 1 = max(21,17)+1 = 22, EF 26
- **Project duration = 26 working days.**

**Backward pass** (LF of F = 26, `LS = LF − Dur + 1`):
- F: LF 26, LS 22
- D: LF = LS(F) − 1 = 21, LS 16
- E: LF = LS(F) − 1 = 21, LS 10
- B: LF = LS(D) − 1 = 15, LS 6
- C: LF = LS(D) − 1 = 15, LS 8
- A: LF = min(LS B, LS C, LS E) − 1 = min(6,8,10) − 1 = 5, LS 1

**Float:** `TF = LS − ES`
- A: 0 · B: 0 · C: 2 · D: 0 · E: 4 · F: 0
- **Critical path: A → B → D → F (length 26), zero float.**
- C has 2 days total float; E has 4 days total float.

Discuss: if E (pilot store prep) is riskier than it looks and slips 5 days, it consumes its 4 days of float and adds 1 day to the project — E's path becomes critical. This is why near-critical paths get watched.

---

## In-class exercise (15 min, graded as in-class engagement)

Hand out a 8–10 activity network (provided). In groups:
1. Do the forward and backward pass; list ES/EF/LS/LF and total float for every activity.
2. State the critical path and project duration.
3. One activity has an FS + 3d **lag** — recompute its successor's ES and note the effect on the critical path.
4. Identify one discretionary dependency you could break to shorten the schedule, and by how much.

Two groups put their network on the board; class checks the float math.

---

## Discussion prompts

- **(Graded Canvas post #5, due before Week 6.)** "Adding people to a late task makes it later." In ~200 words, describe a time you saw more people added to rescue a late effort — did it help? What made it help or not help? Reply to one classmate.
- In class: "Analogous vs. parametric vs. three-point — for Summit's per-store rollout duration, which would you trust and why?"
- In class: "If the critical path can change every week, what's the point of identifying it at baseline?"

---

## Key terms
activity · milestone · precedence diagramming method (PDM) / activity-on-node · finish-to-start / start-to-start / finish-to-finish / start-to-finish · mandatory / discretionary / external / internal dependency · lead · lag · analogous estimate · parametric estimate · three-point / PERT estimate · beta (PERT) mean `(O+4M+P)/6` · PERT standard deviation `(P−O)/6` · effort vs. duration · Brooks's Law · forward pass · backward pass · early start / early finish / late start / late finish · total float · free float · critical path · near-critical path

## Common misconceptions to preempt
- *"Critical = important or hard."* Critical = on the longest path with zero float. Nothing about difficulty or value.
- *"There's exactly one critical path."* There can be several; and near-critical paths matter almost as much.
- *"Effort and duration are the same."* Effort is person-hours of work; duration is calendar time and depends on resources, availability, and calendars.
- *"Doubling the team halves the duration."* Coordination overhead and non-parallelizable work break the linear assumption; some activities are fixed-duration.
- *"You compute the critical path once."* Recompute every status cycle; actuals move it.

## Looking ahead
Week 6 turns the network into a calendar schedule (Gantt), baselines it, and then compresses it: crashing vs. fast-tracking and their costs, resource loading and leveling, and the critical-chain view. Lab 02 (Critical Path Method Engine) is assigned; Assignment 3 (Schedule & Compression Analysis) is assigned this week and due at the end of Week 7.
