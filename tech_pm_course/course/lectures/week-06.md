# Week 6 — Schedule Management II: Gantt Charts, Compression, and Resources

**Reading:** Schwalbe 9e, Chapter 6, §6.6–6.8 and Appendix A
**Advances course objectives:** 4 (build and analyze a schedule)

## Week-level learning objectives
By the end of this week a student can:
1. Represent a schedule as a Gantt chart and set a schedule baseline.
2. Apply schedule compression — crashing and fast-tracking — and analyze their cost and risk trade-offs.
3. Choose least-cost crashing by comparing per-day crash costs along the critical path.
4. Distinguish resource loading from resource leveling and predict leveling's effect on the critical path.
5. Explain the critical chain / buffer approach and how it differs from CPM.
6. Describe schedule-control metrics and how a scheduling tool supports (and misleads) the PM.

---

## Slide outline with speaker notes

### 1. From network to calendar
- CPM gave working-day numbers. The Gantt maps them onto real dates via **calendars** (weekends, holidays, store blackout dates like Black Friday), **resource availability**, and **constraints** ("no store cutovers in December").
- A **Gantt chart** = horizontal bars on a timeline, one per activity/summary, showing start, finish, dependencies, and often % complete and the baseline vs. actual.
- Good Gantts show: the critical path highlighted, milestones as diamonds, baseline bars beneath actual bars, and resource names.

### 2. The schedule baseline
- The approved version of the schedule model — start/finish dates you measure performance against. Changes only through integrated change control.
- Keep the **baseline** visible next to **actuals** — "we're 8 days behind on the payment-integration branch" only means something against a baseline.

### 3. Schedule compression — the two moves
- **Crashing** — add resources to critical-path activities to shorten duration. Costs money (overtime, extra staff, more equipment). Only helps on the **critical path** and only on activities that are **effort-driven** (not fixed-duration like acquirer certification).
- **Fast-tracking** — do activities in parallel that were planned in sequence, by breaking **discretionary** dependencies or accepting overlap via leads. Costs **rework risk** and coordination overhead, not necessarily cash.
- Neither adds scope; both trade something (cash or risk) for time.

### 4. Least-cost crashing — the method
1. Identify the critical path and its duration.
2. For each critical activity, get its **crash cost per day** = `(crash cost − normal cost) / (normal duration − crash duration)`, and its **max crash days**.
3. Crash the **cheapest** critical activity first, one day at a time.
4. **Recheck the critical path after every day** — crashing can make another path critical; then you must crash on *both* paths (or the cheapest combination that shortens all currently-critical paths).
5. Stop when you hit the target date, run out of crashable activities, or the crash cost exceeds the value of a saved day (e.g., liquidated damages, lost revenue).

### 5. Fast-tracking — where the risk comes from
- You start a successor before its predecessor is truly done, betting the not-yet-finished part won't force rework.
- Summit example: begin **store network readiness** before **final POS build sign-off**, on the bet that network specs won't change. If the build changes the bandwidth requirement, some site work is redone.
- Manage it with: explicit assumptions, a checkpoint where you confirm the bet still holds, and a rework contingency.

### 6. Resource loading vs. resource leveling
- **Resource loading** — how much of each resource the current schedule demands over time (a histogram). Reveals **over-allocation** (the one payment engineer scheduled at 250% for three weeks).
- **Resource leveling** — adjust start/finish dates (usually consuming float, sometimes extending the project) so demand fits available supply. **Leveling frequently lengthens the project and can change the critical path** — the constraint becomes a resource, not the logic.
- **Resource smoothing** — a gentler variant that only uses free/total float and does **not** extend the project; it may not fully resolve over-allocation.
- Teaching point: a CPM schedule that ignores resource limits is a fantasy. Always level (or smooth) before committing.

### 7. Critical chain project management (CCPM) — the short version
- Developed from the Theory of Constraints. Differences from classic CPM:
  - Build the schedule with **aggressive (50%-likely) activity estimates** — strip the padding individuals hide in each task.
  - Aggregate the removed safety into **buffers**: a **project buffer** at the end of the chain, and **feeding buffers** where non-critical chains join the critical chain.
  - The **critical chain** is the longest path considering **both dependencies and resource contention**.
  - Manage by **buffer consumption** ("we've used 60% of the project buffer with 40% of the chain done — act") rather than by individual task dates.
- Why it can help: fights Student Syndrome (starting late), Parkinson's Law (work expands to fill time), and the failure to pass time saved forward.
- Why it's hard: requires cultural buy-in to give up task-level padding and date commitments.

### 8. Scheduling tools — help and hazard
- Tools (MS Project, ProjectLibre, Smartsheet, Jira plans) compute the passes, level resources, roll up costs, and track baseline vs. actual automatically.
- **Hazards to name for students:**
  - Garbage dependencies in → confident critical path out.
  - Auto-leveling can silently push your finish date; always inspect what it moved.
  - Over-constrained tasks ("Must start on") hide true float.
  - A 900-line Gantt is not communication; executives need the milestone view.
- Appendix A demo: enter the Week 5 worked-example network, show the tool's critical path matches the hand calc, then over-allocate a resource and watch leveling extend the schedule.

### 9. Schedule control
- Metrics: **schedule variance** and **schedule performance index** (formal versions in Week 7 with EVM), plus milestone slip, critical-path buffer/float trend, and % of activities starting/finishing on time.
- Responses to a slipping schedule, in rough order of preference: recover float on non-critical paths → re-sequence (fast-track discretionary links) → add resources (crash) → reduce scope (with sponsor) → move the date (last resort, change control).

### 10. Assignment 3 preview
- You'll take a given Summit sub-network, build the schedule, identify the critical path, then compress it to a target date using a supplied table of crash costs and crashable days — choosing least-cost — and write a one-page recommendation covering the cost and the added risk. Rubric in the assignment file.

---

## Worked example (do on the board)

**Least-cost crashing.** Critical path A → B → D → F, duration 26 days (from Week 5). Target: **22 days** (cut 4).

Crash data:

| Act | Normal dur | Crash dur | Normal cost | Crash cost | Max crash days | Cost per day |
|---|---:|---:|---:|---:|---:|---:|
| A | 5 | 4 | 10,000 | 13,000 | 1 | 3,000 |
| B | 10 | 7 | 40,000 | 52,000 | 3 | 4,000 |
| D | 6 | 4 | 24,000 | 34,000 | 2 | 5,000 |
| F | 5 | 4 | 15,000 | 22,000 | 1 | 7,000 |

Non-critical path A → C → D → F = 5+8+6+5 = 24; A → E → F = 5+12+5 = 22.

Step through:
- **Day 1 cut:** cheapest critical activity is A ($3,000). Crash A to 4. New durations: CP = 4+10+6+5 = 25. Path A-E-F = 4+12+5 = 21. Path A-C-D-F = 4+8+6+5 = 23. Still one critical path. Cost so far $3,000.
- **Day 2 cut:** A is exhausted. Next cheapest critical is B ($4,000). Crash B to 9. CP = 4+9+6+5 = 24. A-C-D-F = 23. A-E-F = 21. Cost $7,000.
- **Day 3 cut:** B again ($4,000). B to 8. CP = 4+8+6+5 = 23. A-C-D-F = 4+8+6+5 = **23 — now also critical.** Cost $11,000.
- **Day 4 cut:** now shortening the project needs **both** B-path and C-path to drop a day. D is on **both** paths → crash D once ($5,000) shortens both simultaneously. D to 5. CP via B = 4+8+5+5 = 22. Via C = 4+8+5+5 = 22. A-E-F = 21. Target met. Cost $16,000.

**Result:** 26 → 22 days for **$16,000** of crash cost, choosing D over crashing B and C separately ($4,000 + $5,000 = $9,000 would also work here and is actually cheaper — walk the class through checking that, then note that crashing D keeps fewer paths critical, lowering execution risk). This is the judgment part: cheapest isn't automatically best if it leaves three paths critical.

Then: the one-page recommendation would say *"Compressing to 22 days costs ~$16K and leaves two critical paths; recommend also holding a 3-day management reserve because two critical paths roughly doubles the chance of a slip."*

---

## In-class exercise (15 min, graded as in-class engagement)

Groups get a 7-activity network with a crash-cost table and a target 3 days shorter than the critical path. Produce:
1. The crash sequence (which activity each day, cost each day, running total).
2. The critical path after each cut (show it changing).
3. One sentence on the added risk you'd flag to the sponsor.

Compare group answers — expect different valid sequences; grade the *reasoning and the path re-checks*, not a single "right" number.

---

## Discussion prompts

- **(Graded Canvas post #6, due before Week 7.)** Fast-tracking trades rework risk for time. In ~200 words, describe a situation (any domain) where starting the next step before the previous one was "done" paid off — and one where it backfired. What distinguished them? Reply to one classmate.
- In class: "Resource leveling can push your finish date. Is a leveled schedule that's later 'worse' than an unleveled one that's a fantasy?"
- In class: "Critical chain says stop committing to task-level dates. What breaks in a client relationship if you do that?"

---

## Key terms
Gantt chart · schedule baseline · schedule compression · crashing · crash cost per day · fast-tracking · rework risk · resource loading · resource histogram · over-allocation · resource leveling · resource smoothing · critical chain project management (CCPM) · aggressive/50% estimate · project buffer · feeding buffer · buffer consumption · Student Syndrome · Parkinson's Law · schedule variance · schedule performance index · management reserve

## Common misconceptions to preempt
- *"Crashing any activity shortens the project."* Only critical-path, effort-driven activities — and only until another path becomes critical.
- *"Fast-tracking is free."* It trades cash for rework risk and coordination cost; sometimes that's a bad trade.
- *"Resource leveling just rearranges bars harmlessly."* It commonly extends the finish date and can move the critical path.
- *"The tool's critical path is authoritative."* It's only as good as the dependencies and constraints you entered; inspect leveling changes and hard constraints.
- *"Cheapest crash sequence is always best."* Leaving many paths critical raises execution risk; weigh that against the dollars saved.

## Looking ahead
Week 7 puts money on the schedule: estimating and budgeting costs, building the cost baseline, and using Earned Value Management to measure cost *and* schedule performance from one integrated data set — then forecasting the final cost. Assignment 3 (Schedule & Compression) is due; the **midterm is next week** (Weeks 1–7).
