# Week 10 Quiz — Solutions and Grading Key

**IST 420: Systems Analysis and Design** · 10 points · Instructor / TA key

## Q1 — B
**Correct: B.**
- **A — wrong.** Describes cohesion, not coupling.
- **C, D — wrong.** Not what coupling measures.
*Lecture ref: Week 10, "Coupling — how tangled the modules are."*

## Q2 — B
**Correct: B.**
- **A — wrong.** Describes coupling.
- **C, D — wrong.** Not what cohesion measures.
*Lecture ref: Week 10, "Cohesion — how well a module's own parts belong together."*

## Q3 — B
**Correct: B.** Two unrelated responsibilities in one module — the lecture's own example of low cohesion.
- **A — wrong.** Convenience doesn't make it cohesive; it's the opposite of the lecture's point.
- **C — wrong.** This scenario is about a module's internal purpose, not its dependencies on other modules.
- **D — wrong.** Not a Factory-pattern scenario.
*Lecture ref: Week 10, "Cohesion" (Pulse example).*

## Q4 — B
**Correct: B.**
- **A — wrong.** Connascence is presented as a current, useful, finer-grained lens.
- **C — wrong.** Applies broadly to code dependencies, not only databases.
- **D — wrong.** Not a code-size metric.
*Lecture ref: Week 10, "Connascence — a sharper lens on coupling."*

## Q5 — 1.00
**Correct: 1.00 (or 1).** I = Ce/(Ca+Ce) = 2/(0+2) = 1.0.
*Lecture ref: Week 10, "Coupling" (instability formula).*

## Q6 — 0.25
**Correct: 0.25.** I = 1/(1+3) = 0.25.
*Lecture ref: Week 10, "Coupling" (instability formula).*

## Q7 — B
**Correct: B.** A repository (foundational, data-adjacent) with low instability (many depend on it, it depends on little) is the expected, healthy shape.
- **A — wrong.** High instability for a top-level, nothing-depends-on-it module (like a reporting service) is normal and expected, not automatically a problem — contradicts the lecture's explicit point.
- **C — wrong.** The two values (1.00 vs. 0.25) are not identical.
- **D — wrong.** Contradicts the whole point of computing the metric.
*Lecture ref: Week 10, worked example discussion.*

## Q8 — B
**Correct: B.** Automatic notification of multiple dependents without the subject knowing who they are — the Observer pattern by definition.
- **A, C, D — wrong.** None matches this specific "notify dependents automatically" scenario.
*Lecture ref: Week 10, "Four design patterns worth knowing now" (Observer).*

## Q9 — A
**Correct: A.** Interchangeable algorithms/behaviors behind one interface, selected at runtime — the Strategy pattern by definition.
- **B, C, D — wrong.** None matches "interchangeable, swappable behavior selected at runtime."
*Lecture ref: Week 10, "Four design patterns worth knowing now" (Strategy).*

## Q10 — Short Answer (1 pt)
**Model answer:** Non-functional requirement: the front-desk client must tolerate brief connectivity loss rather than assuming an always-on connection to the cloud-hosted backend. Design response: queue check-ins/bookings locally on the client and sync them once connectivity returns, rather than blocking the front desk entirely during a brief outage.

**Scoring:**
- **1.0** — a real non-functional requirement tied to unreliable connectivity, plus a concrete architectural response (local queuing/offline tolerance, a lightweight local cache, etc.).
- **0.5** — names the requirement but no concrete design response, or vice versa.
- **0** — ignores the connectivity constraint or proposes something unrelated (e.g., a UI color choice).
*Lecture ref: Week 10, "Physical architecture" (non-functional requirements drive the choice).*
