# Assignment 3 — Schedule Development, Compression, and EVM Status

**ETI 3XX: Technology Project Management**

| | |
|---|---|
| **Points** | 100 |
| **Weight** | ~4.17% of course grade |
| **Assigned** | Week 5 (do Parts A–B after the Week 5–6 schedule lectures; Part C after the Week 7 EVM lecture) |
| **Due** | End of Week 7, Meeting 2 (submit on Canvas) |
| **Estimated effort** | 6–9 hours |
| **Objectives assessed** | CO‑4 (schedule), CO‑5 (EVM — light) |
| **Reading** | Schwalbe 9e Ch. 6, Ch. 7 §7.4; Weeks 5–7 lectures; Case Packet v1.0 |
| **Submission** | One PDF: your network diagram (hand-drawn photo, tool screenshot, or table), the CPM tables, the crash analysis table and narrative, and the EVM section. Show your work — an answer with no work earns half credit at most. |
| **Resources** | Open resources; calculator/spreadsheet expected. Generative AI permitted with an AI‑use note. Individual work. |

---

## Given: the POS workstream sub-network (WS‑1)

All dependencies are **Finish-to-Start**. Durations are in **working days**. Day 1 is the first working day; use `EF = ES + Duration − 1` and integer days.

| ID | Activity | Duration | Predecessors |
|---|---|---:|---|
| A | POS requirements & solution design | 15 | — |
| B | POS software configuration | 25 | A |
| C | Payment adapter build | 20 | A |
| D | POS ↔ StockTrak interface build | 18 | A |
| E | Product / price / tax data migration | 22 | A |
| F | Payment processor **certification** (external) | 10 | C |
| G | Lane hardware procurement & staging | 30 | A |
| H | System integration test (SIT) | 15 | B, D, F |
| I | User acceptance test (UAT) | 12 | E, H |
| J | Pilot cutover prep & rollback design | 8 | G, I |

**Crash data** (activities not listed cannot be crashed):

| ID | Normal dur | Crash dur | Normal cost | Crash cost | Max crash (days) |
|---|---:|---:|---:|---:|---:|
| A | 15 | 12 | $45,000 | $60,000 | 3 |
| B | 25 | 20 | $80,000 | $100,000 | 5 |
| C | 20 | 15 | $60,000 | $90,000 | 5 |
| H | 15 | 11 | $50,000 | $74,000 | 4 |
| I | 12 | 9 | $40,000 | $58,000 | 3 |
| J | 8 | 6 | $20,000 | $30,000 | 2 |

Note: **F (certification) cannot be crashed** — it is a fixed external lead time.

---

## Part A — Critical Path Analysis (35 points)

**A1 (10).** Draw the activity-on-node network.
**A2 (12).** Compute ES, EF, LS, LF and **total float** for every activity. Present as a table.
**A3 (5).** State the **critical path** and the **project duration** in working days.
**A4 (8).** Identify the **near-critical path** (smallest non-zero float) and its float. Explain in two sentences why you would monitor it and what event would make it critical.

---

## Part B — Schedule Compression (35 points)

Leadership needs the POS workstream done in **72 working days** instead of its current duration, to preserve buffer before the September 30 go-live.

**B1 (18).** Using **least-cost crashing**, produce a step-by-step table: for each day removed, which activity you crash, the cost of that day, the running total cost, and the critical path length after that step. Re-check the critical path after each step.
**B2 (7).** State the **minimum total crash cost** to reach 72 days and the final crash amounts per activity.
**B3 (10).** Write a one-paragraph recommendation to the sponsor: the cost, the added execution risk (e.g., how many paths are now critical, the fact that F is an un-crashable external dependency on the critical path), and one thing you would do to protect the compressed plan (e.g., hold a small schedule reserve, lock the certification slot early).

---

## Part C — EVM Status Check (30 points)

At the **end of working day 40**, the POS workstream reports (BAC for this workstream = **$1,150,000**):

| Metric | Value |
|---|---:|
| Planned value (PV) | $560,000 |
| Earned value (EV) | $500,000 |
| Actual cost (AC) | $580,000 |

**C1 (10).** Compute **CV, SV, CPI, SPI**. State in plain language what each says.
**C2 (10).** Compute **EAC assuming CPI continues**, **VAC**, and **TCPI to still hit BAC**.
**C3 (10).** Write a 4–6 sentence status narrative for the steering committee: where the workstream stands on cost and schedule, whether hitting the original budget is credible, and how the cost picture interacts with the schedule-compression decision from Part B. Recommend an action.

---

## Deliverable checklist

- [ ] Network diagram
- [ ] Full ES/EF/LS/LF/float table; critical path; project duration
- [ ] Near-critical path identified with the triggering condition
- [ ] Step-by-step least-cost crash table with critical path re-checked each step
- [ ] Minimum crash cost and per-activity crash amounts
- [ ] Sponsor recommendation paragraph (cost + risk + a protective action)
- [ ] EVM: CV, SV, CPI, SPI, EAC, VAC, TCPI, all with work shown
- [ ] Steering-committee narrative linking cost and schedule
- [ ] AI-use note if applicable

---

## Grading rubric (100 points)

| Criterion | Exemplary | Proficient | Developing | Beginning | Pts |
|---|---|---|---|---|---:|
| **A1 Network** | Correct AON with all dependencies and merge/burst points | 1–2 link errors | Several errors | Not a valid network | 10 |
| **A2 CPM table** | All ES/EF/LS/LF/float correct | ≤2 cells wrong (propagation consistent) | Forward pass right, backward pass wrong | Major errors | 12 |
| **A3 Critical path & duration** | Both correct (A‑C‑F‑H‑I‑J, 80 days) | Path right, duration off by arithmetic | One right | Both wrong | 5 |
| **A4 Near-critical path** | Correct path & float + valid triggering event | Path right, weak explanation | Identifies a floated path but wrong one | Not attempted | 8 |
| **B1 Crash steps** | Correct cheapest-first sequence, cost per day, running total, CP re-checked each step | Minor slip; method sound | Crashes non-critical or fixed activity once; or no CP re-check | Method absent | 18 |
| **B2 Min crash cost** | Correct total ($43,000) and per-activity amounts | Off by one crash step | Wrong but consistent with B1 | Missing | 7 |
| **B3 Recommendation** | Cost + specific added risk (paths critical, F uncrashable) + a concrete protective action | Two of three | One of three | Generic | 10 |
| **C1 Variances & indices** | All four correct with correct plain-language reading | ≤1 slip | 2 errors or weak interpretation | Mostly wrong | 10 |
| **C2 Forecasts** | EAC, VAC, TCPI all correct | 1 slip | 2 errors | Missing | 10 |
| **C3 Narrative** | Correctly says BAC not credible; links cost pressure to the crash decision; clear action | Mostly there; linkage thin | States numbers, no synthesis | Not attempted | 10 |
| **Professionalism** | Work shown, organized, labeled | Minor issues | Hard to follow | — | −10 max penalty |

*Late policy per syllabus §5.2. AI-use note if AI used (§5.4).*

---

## Academic integrity & AI use

Individual work. You may use a spreadsheet or an AI tool to check arithmetic, but the network logic, the crash sequence, and the narratives must be your own and you must show your work. AI-use note required if a tool was used.
