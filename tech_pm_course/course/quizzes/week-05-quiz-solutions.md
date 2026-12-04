# Week 5 Quiz — Solutions and Grading Key

**ETI 3XX: Technology Project Management** · 10 points · Instructor / TA key

### Full network solution (for Q4–Q7)

Forward pass (Day 1 start, `EF = ES + Dur − 1`):

| Act | Dur | ES | EF |
|---|---:|---:|---:|
| A | 4 | 1 | 4 |
| B | 6 | 5 | 10 |
| C | 9 | 5 | 13 |
| D | 5 | 11 | 15 |
| E | 3 | 16 | 18 |

E's ES = max(EF C = 13, EF D = 15) + 1 = 16. **Project duration = 18 working days.**

Backward pass (`LS = LF − Dur + 1`), LF(E) = 18:

| Act | LS | LF | Total float (LS − ES) |
|---|---:|---:|---:|
| E | 16 | 18 | 0 |
| D | 11 | 15 | 0 |
| C | 7 | 15 | **2** |
| B | 5 | 10 | 0 |
| A | 1 | 4 | 0 |

**Critical path: A → B → D → E** (4 + 6 + 5 + 3 = 18), zero float. C carries 2 days of total float.

---

## Q1 — B
**Correct: B. A zero-duration marker of a significant event.**
- **A, C, D — wrong.** A milestone has no duration and is not defined by being on the critical path, having float, or being last in the WBS.
*Lecture ref: Week 5, "Milestones."*

## Q2 — B
**Correct: B. Mandatory (hard logic).** It is physically required — you cannot rack hardware that has not arrived.
- **A — wrong.** Discretionary dependencies are preferred practice and can be resequenced; this one cannot.
- **C — wrong.** Start-to-finish is a rare relationship type, not a description of "must be delivered first."
- **D — wrong.** No resource constraint is described.
*Lecture ref: Week 5, "Sequencing" (dependency origin).*

## Q3 — B
**Correct: B. (O + 4M + P) / 6** — the beta/PERT expected duration.
- **A — wrong.** That is the *triangular* mean.
- **C — wrong.** That is the PERT *standard deviation*, `(P − O) / 6`.
- **D — wrong.** Not a standard estimating formula.
*Lecture ref: Week 5, "Estimating durations — methods."*

## Q4 — 18
**Correct: 18 working days.** (See network solution above.) A common wrong answer is 21 (adding B and C in series instead of recognizing they run in parallel after A) — mark 0.

## Q5 — 0
**Correct: 0.** B is on the critical path (A → B → D → E). A frequent error is answering 2 (that is C's float, not B's) — mark 0.

## Q6 — A, B, D, E
**Correct: A → B → D → E**, in order. Any other set, or correct set out of order without justification, earns 0.5 max at instructor discretion.

## Q7 — 0
**Correct: 0 days.** C has 2 days of total float; increasing C from 9 to 11 exactly consumes that float, so the project finish does not move (A–C–E becomes 18, tying the existing critical path). Recompute: EF(C) = 15, E's ES = max(15, 15) + 1 = 16, EF(E) = 18 — unchanged.
Common wrong answer: 2 (assuming any increase propagates). Mark 0. Award full credit for "0" even without work shown, since the question is numeric; award 0.5 for "2" only if the student explicitly reasons about float but mis-applies it.
*Lecture ref: Week 5, "Float / slack and the critical path"; "Why the critical path moves."*

## Q8 — A
**Correct: A. How long the activity can slip without delaying the project's finish.**
- **B — wrong.** That defines *free* float.
- **C — wrong.** That is the estimate range, unrelated.
- **D — wrong.** Float is a time property, not a resource count.
*Lecture ref: Week 5, "Float / slack and the critical path."*

## Q9 — C
**Correct: C.** The critical path is the longest path with zero/minimum total float.
- **A — wrong.** Critical says nothing about difficulty; a trivial activity can be critical.
- **B — wrong.** Multiple critical paths are possible.
- **D — wrong.** The critical path can and does shift as actuals come in; recompute every status cycle.
*Lecture ref: Week 5, "Float / slack and the critical path"; "Why the critical path moves."*

## Q10 — B
**Correct: B. Coordination/communication overhead, ramp-up, and non-parallelizable work.**
- **A — wrong.** Not about union rules.
- **C — wrong.** Even equally skilled additions incur onboarding and coordination cost; the law is not just about skill.
- **D — wrong.** Fixed-duration activities are a separate reason not to crash certain tasks, not the explanation of Brooks's Law.
*Lecture ref: Week 5, "Resources and duration."*
