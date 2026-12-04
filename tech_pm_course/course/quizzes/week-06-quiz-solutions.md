# Week 6 Quiz — Solutions and Grading Key

**ETI 3XX: Technology Project Management** · 10 points · Instructor / TA key

---

## Q1 — A
**Correct: A.** Crashing = add resources to critical activities (costs money); fast-tracking = overlap sequential activities (adds rework risk). Neither changes scope.
- **B — wrong.** Neither technique changes scope.
- **C — wrong.** Both are predictive-schedule techniques; neither is Agile-specific.
- **D — wrong.** They are distinct techniques with different costs.
*Lecture ref: Week 6, "Schedule compression — the two moves."*

## Q2 — B
**Correct: B. On the critical path and effort-driven.** Crashing a non-critical or fixed-duration activity does not shorten the project.
- **A — wrong.** Cost/size is irrelevant to whether crashing helps.
- **C — wrong.** Largest float means it is *not* critical; crashing it does nothing for the finish date.
- **D — wrong.** Position in the network does not determine crash effectiveness.
*Lecture ref: Week 6, "Least-cost crashing — the method."*

## Q3 — $5,000 per day
**Correct: $5,000/day.** (50,000 − 30,000) / (10 − 6) = 20,000 / 4 = 5,000. Accept "$5,000" or "5000". A response of "$20,000" (forgot to divide by days saved) earns 0.
*Lecture ref: Week 6, "Least-cost crashing — the method" (step 2).*

## Q4 — B
**Correct: B. Re-identify the critical path after each day shortened.** Crashing can make a parallel path critical, after which you must crash on all currently-critical paths.
- **A — wrong.** Crashing does not add activities.
- **C — wrong.** No fixed 10% rule.
- **D — wrong.** Day-by-day sponsor sign-off is not the method.
*Lecture ref: Week 6, "Least-cost crashing — the method" (step 4).*

## Q5 — B
**Correct: B.** Leveling resolves over-allocation even when float is exhausted, so it may extend the finish date and shift the critical path (a "resource-critical path"). Smoothing only uses available float and does not extend the project.
- **A — wrong.** Leveling changes dates by design.
- **C — wrong.** Applies to any resource-constrained schedule.
- **D — wrong.** Leveling is done on an existing network/schedule.
*Lecture ref: Week 6, "Resource loading vs. resource leveling."*

## Q6 — B
**Correct: B.** Safety is aggregated into a project buffer (end of chain) and feeding buffers (where non-critical chains join the critical chain); you manage by buffer consumption.
- **A — wrong.** It is not deleted; it is pooled as buffer.
- **C — wrong.** CCPM removes per-activity padding rather than standardizing it at 20%.
- **D — wrong.** Buffers are inside the schedule model, not handed off as management reserve.
*Lecture ref: Week 6, "Critical chain project management (CCPM)."*

## Q7 — $14,000
**Correct: $14,000.** Need to cut 4 days (30 → 26), no other path becomes critical, so crash the cheapest critical activities in order:
- B: 2 days × $3,000 = $6,000 (B's max is 2)
- D: 2 more days × $4,000 = $8,000 (D allows up to 3)
- Total = **$14,000**. F ($6,000/day) is not needed.
Common wrong answers: $12,000 (crashed 4 days of B, but B only allows 2) → 0; $20,000 (used F unnecessarily) → 0. Award 0.5 for a correct method with one arithmetic slip.
*Lecture ref: Week 6, worked example (least-cost crashing).*

## Q8 — B
**Correct: B. The approved schedule model used to measure performance, changed only via integrated change control.**
- **A — wrong.** An unapproved daily-updated schedule is the working schedule, not the baseline.
- **C — wrong.** Milestones alone are not the baseline.
- **D — wrong.** The histogram is a resource view.
*Lecture ref: Week 6, "The schedule baseline."*

## Q9 — B
**Correct: B.** Auto-leveling can move the finish date without an obvious flag, and hard constraints hide float.
- **A, C — wrong.** Tools do compute the critical path and draw Gantts.
- **D — wrong.** Resource availability is fully editable; the tool does not force infinite resources.
*Lecture ref: Week 6, "Scheduling tools — help and hazard."*

## Q10 — Short Answer (1 pt)
**Model answer:** Do nothing costly yet — the slip (6 days) is smaller than the path's float (9 days), so the project finish is not threatened; monitor the path and only act if it consumes its remaining float. Crashing the critical path would spend money to shorten work that is already on schedule, which does not address the problem and wastes budget.

**Scoring:**
- **1.0** — recognizes the slip is within float so the finish is not at risk (watch/monitor), and explains crashing the critical path spends money without helping.
- **0.5** — correct action but weak or missing justification, or vice versa.
- **0** — recommends immediately crashing, or claims the project is late.
*Lecture ref: Week 6, "Schedule control" (ordered responses).*
