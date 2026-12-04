# Final Exam — Solutions and Grading Key

**IST 420: Systems Analysis and Design** · 100 points · Instructor / TA key

---

## Section I — Multiple Choice & Short Answer (30)

| Q | Ans | Note |
|---|---|---|
| 1 | **B** | Exact fit to requirements + roadmap control is custom-build's core advantage. |
| 2 | **C** | RFP = formal document: requirements, constraints, evaluation criteria, sent to candidate vendors. |
| 3 | **A** | Coupling = inter-module dependency strength. |
| 4 | **D** | Cohesion = how well a module's own elements relate to one purpose. |
| 5 | **B** | Connascence classifies dependency kind and change-risk. |
| 6 | **C** | Observer: one subject's state change notifies multiple independent dependents without knowing who they are. |
| 7 | **A** | DAL gives business logic a stable interface instead of scattered raw SQL. |
| 8 | **D** | ORM automates translating object operations into the SQL needed to persist them. |
| 9 | **C** | 3NF beyond 2NF: no non-key column depends on another non-key column (no transitive dependency). |
| 10 | **A** | Recognition over recall: show options, don't require memorization. |
| 11 | **D** | Acceptance testing = customer/business verifying the system solves the chartered problem. |
| 12 | **B** | A defect report needs reproducible steps, expected result, actual result, environment/version. |
| 13 | **A** | Parallel conversion: old and new run simultaneously, cross-checked, before retiring the old system. |
| 14 | **C** | Pulse already has four (soon five) naturally separate studio instances — ideal for converting one at a time and applying lessons forward. |
| 15 | **D** | Social informatics: information systems and their social context shape each other; adoption isn't purely technical. |
| 16 | **A** | Later artifacts (schema, test cases, training plans) directly consume earlier ones (class diagram, use cases, conversion strategy) — the whole semester is one continuous model, not disconnected weekly exercises. |

Scoring: 1.5 pts each, no partial credit on MC (24 pts total).

**Q17 (3 pts).** Model: Connascence classifies *what kind* of dependency exists between two pieces of code and how risky it is to change one without breaking the other. **Static** example: connascence of name — both `BookingService` and its test file must use the identical method name `bookClass()`; renaming one without the other breaks the build. **Dynamic** example: connascence of timing — the front-desk check-in console and the booking system must agree on execution order (a check-in must not be processed before the booking is confirmed), a runtime-ordering dependency that static analysis alone won't catch. Rubric: 1 pt for a correct general definition, 1 pt each for a plausible static and dynamic example (static = visible in source/structure; dynamic = only manifests at runtime).

**Q18 (3 pts).** Model: A state machine models only the object's *own* legal states and the events/guards that move it between them — not every possible path a use case's narrative can take. Many alternate flows in a use case describe *how the system responds or what the user sees* (e.g., "the system displays an error message and returns to the booking screen") without the object whose state machine you're modeling actually changing state at all. Only alternate flows that correspond to a genuine change in the object's own status (e.g., capacity reached → route to Waitlisted) produce a transition; flows that are purely about UI feedback, validation messages, or a flow that ends without changing anything do not. Rubric: 2 pts for the core distinction (not every alternate flow changes the modeled object's state), 1 pt for a concrete example.

---

## Section II — Applied Problems (30)

### Problem A — Weighted alternative matrix (10)

**A1 (6).** Weighted totals (score × weight, summed per column):

| | Packaged X | Packaged Y | Custom-Build |
|---|---:|---:|---:|
| Real-time tracking (×3) | 0 | 3 | 9 |
| Cross-studio reporting (×2) | 4 | 6 | 6 |
| Meets 8-month deadline (×3) | 9 | 9 | 3 |
| Check-in speed (×2) | 6 | 4 | 6 |
| **Total** | **19** | **22** | **24** |

2 pts per option for a correct total (6 total).

**A2 (2).** Custom-Build wins on raw score (24 vs. 22 vs. 19).

**A3 (2).** Full credit names a risk the matrix score obscures: Custom-Build's deadline-fit score is only 1 out of what the other criteria imply is a demanding weight (×3) — the weighted sum rewards it for excelling elsewhere (real-time tracking, check-in speed) while masking that it is the *worst* option specifically on the one criterion (8-month deadline) that is a hard constraint in this project, not just a preference. A matrix score is an aggregate; it doesn't flag when one option's weakness lands on a non-negotiable constraint rather than a soft preference.

### Problem B — Coupling and cohesion (10)

**B1 (4).** 2 pts each:
- `PaymentAdapter`: I = Ce/(Ca+Ce) = 1/(3+1) = **0.25**
- `WaitlistEngine`: I = 2/(1+2) = **0.67**

**B2 (3).** Model: `PaymentAdapter`'s low instability (I = 0.25, meaning it's relatively stable/depended-upon) is exactly what you'd want for most modules — but it's worth flagging here precisely *because* it wraps a volatile external dependency (the payment gateway, which this exam's own Section IV shows can change on short notice). A stable module with three internal dependents (Ca = 3) concentrates blast radius: if the external gateway's API changes, the ripple affects all three dependents through this one point, and the adapter itself is hard to change without touching what depends on it. The fix isn't to make it less stable — it's to make sure the interface it exposes to its three dependents is narrow and gateway-agnostic, so gateway churn stays contained inside the adapter.

**B3 (3).** Model: Not cohesive. `sendBookingConfirmation()` and `sendWaitlistPromotion()` share attributes (`memberEmail`, `bookingId`) and a clear single purpose (booking-related member notification); `generateMonthlyInvoicePDF()` shares no attributes with the other two and serves an unrelated purpose (billing document generation). Refactor: split into two classes — e.g., `BookingNotifier` (the two booking-notification methods) and `InvoiceGenerator` (the PDF method) — each with one well-defined purpose.

### Problem C — Normalization (10)

**C1 (5).** The table has a **transitive dependency**: `studio_address` depends on `studio_name`, not directly on the table's key (`id`) — this violates the spirit of **3NF** (every non-key column must depend on the key, the whole key, and nothing but the key). `studio_name`/`studio_address` are really facts about a *studio*, not facts about a piece of equipment.

**C2 (5).** Split into two (arguably three) tables:
- `studio(studio_id PK, name, address)`
- `equipment(id PK, name, status, studio_id FK → studio.studio_id)`
- `maintenance_record(id PK, equipment_id FK → equipment.id, description, ...)` — `last_maintenance_description` is itself a repeating fact (equipment accumulates many maintenance events over time) and belongs in its own table keyed by equipment, not as a single column that can only hold the most recent entry.

Full credit identifies the studio split with a correct FK; the maintenance-record split is worth partial credit as a bonus-quality observation (the core violation being graded is the studio transitive dependency).

---

## Section III — Short Essay (20; two of three at 10 each)

Grade each on: correctness of concepts (4), application to the specifics given (4), clarity (2).

**S1 — Test design.** Full credit gives three well-formed test cases and correctly reasons about level: (1) main flow booking with available capacity — best verified at the **system** level (it's a full end-to-end flow through the booking feature, not one isolated function) though a unit test on the capacity-check logic is also defensible as a complement; (2) alternate 2a, class full → waitlist — again a **system**-level behavior (crosses the capacity guard, the state transition to Waitlisted, and the queue-position assignment) though the underlying state-machine guard logic itself is a good **unit**-test target in isolation; (3) alternate 2b, inactive membership → no booking created — this is fundamentally an **integration** concern (booking logic must correctly consult membership status from a separate component/service) and also the most natural candidate for **acceptance** testing since it's a business rule ("no booking without active membership") the business specifically cares about verifying end-to-end. Deduct if a student picks one level per case with no reasoning for *why* that level fits (vs. another).

**S2 — Interface design under constraint.** Full credit names three Week 12 principles and explains how the connectivity constraint changes each: (1) *feedback* — an always-connected app can show live server-confirmed feedback instantly; the front-desk console must show optimistic local feedback immediately and reconcile/flag when sync completes, since waiting for a round-trip may hang indefinitely; (2) *error prevention* — a consumer app can prevent errors by validating against live server state (e.g., current capacity); the offline-tolerant console must allow the action locally and handle conflicts (e.g., double-booking discovered on reconnect) after the fact, since blocking the action pending connectivity would halt front-desk operations; (3) *consistency* — the console needs a visible "offline/syncing" state consistently signaled across every screen (so staff always know whether they're looking at synced or pending data), a state a typical always-connected app doesn't need to represent at all.

**S3 — Conversion strategy trade-offs.** Full credit explains that different pieces of a system carry different risk if conversion goes wrong, so the conversion strategy should match each piece's specific risk profile rather than applying one blanket strategy. Billing has direct financial/trust consequences if a conversion error occurs (a member incorrectly charged or not billed), which argues for the more cautious, slower, costlier **parallel** strategy (cross-check old and new before fully retiring old). Booking has a much smaller blast radius (an annoying glitch, not a financial error), which argues for a faster, cheaper **direct** (or phased) cutover once acceptance testing passes. The underlying principle: **allocate conversion rigor to risk, not uniformly across the whole system** — spending parallel-run cost on low-risk pieces wastes time/budget, while direct-cutting high-risk pieces courts real damage.

---

## Section IV — Integrative Scenario (20)

**IV‑1 (6).** Model recommendation: **proceed with conditions** (not pause, not proceed unconditionally). Reasoning: the architecture is not invalidated by the Wi-Fi finding — it needs a more robust offline-tolerance design within the existing hybrid approach, not a redesign from scratch; scope is not yet out of control, but the instructor roster request and daily-digest growth need an explicit decision (not silent acceptance) to stay controlled; budget/schedule are strained (3-week payment-adapter slip, $22K gap) but not yet broken given the deadline is unchanged and the gap is a known, boundable number. At least four conditions, each with an owner, e.g.: (1) offline-tolerance design revised and re-reviewed before construction resumes on the front-desk console — owner: architecture lead; (2) payment-adapter rework re-estimated with a firm date and a documented effect on the critical path — owner: integration lead/PM; (3) the instructor roster-view request routed through formal change control (scope decision made explicitly, not absorbed silently) — owner: product owner/PM; (4) the $22K gap brought to the steering group with funding or de-scoping options before construction proceeds further — owner: PM/sponsor.

**IV‑2 (5).** At least three funding options, each with its change-control mechanism and a recommendation: (1) **descope** a lower-priority original feature (e.g., defer the daily-digest upgrade back to monthly) to offset cost — routed through the change-control board as a formal scope reduction; (2) **extend the deadline** modestly for the payment-adapter rework specifically, isolating it from the rest of the timeline — requires sponsor/steering approval since it touches the chartered Month-8 constraint; (3) **add budget** from contingency/reserve if the charter has one, or request incremental funding from the steering group — requires steering-group sign-off since it exceeds the original $310K ceiling. Recommendation: favor descoping the digest-frequency growth (an unrequested-by-charter scope increase) over extending the deadline or requesting new money, since it resolves the gap without touching the hard deadline or asking for more budget for scope that was never in the original charter.

**IV‑3 (5).** Two most urgent risks, cause → risk → effect, with response and owner:
1. **Cause:** production payment API differs from the sandbox → **Risk:** the adapter rework is incomplete or has undiscovered edge cases at go-live → **Effect:** live payment failures during launch, directly damaging member trust and revenue. **Response:** extend integration testing specifically against a production-like payment environment before cutover, and keep the old billing system's parallel run in place until the adapter passes a defined acceptance threshold. **Owner:** integration/payments lead.
2. **Cause:** Wi-Fi field test shows more frequent drops than the architecture assumed → **Risk:** front-desk check-in fails or produces inconsistent data during outages at go-live → **Effect:** front-desk operational disruption and member-facing check-in failures at the pilot studio, undermining confidence in the whole rollout. **Response:** harden the offline-tolerance design (local queuing + conflict reconciliation) and re-test under the *measured* 4x/day drop rate, not the original assumption, before Riverside's pilot go-live. **Owner:** architecture/front-end lead.

**IV‑4 (4).** Model: the instructor roster-view request is a **legitimate change request**, not scope creep and not already in-scope — it wasn't in the original use-case model, but it surfaced through a proper channel (a structured focus group reacting to a real prototype) and reflects a genuine, reasonable need rather than an attempt to quietly expand the project. Deciding: route it through the same formal change-control process as any other new request — assess its cost/schedule impact, weigh it against the existing $22K gap and unchanged deadline, and decide explicitly (accept now, defer to a fast-follow release, or decline for this phase) rather than either silently building it or silently ignoring it. Communicating it: tell the instructors clearly that the request is valued and has been heard, explain concretely *why* it's being evaluated through change control (budget and schedule are both already under pressure this cycle) rather than just saying "no," and commit to a specific decision point or a named next release where it will be reconsidered — this keeps them engaged as stakeholders rather than treating their input as something that vanished into a black box.

---

## Exam scoring summary

| Section | Points |
|---|---:|
| I — MC (Q1–16) | 24 |
| I — Short answer (Q17–18) | 6 |
| II — Problem A | 10 |
| II — Problem B | 10 |
| II — Problem C | 10 |
| III — Two essays | 20 |
| IV — Integrative scenario | 20 |
| **Total** | **100** |

### Norming notes
- Section II Problem A (A3) rewards students who notice the matrix's blind spot on a hard constraint, not just students who can multiply correctly — don't award full credit for A1/A2 alone if A3 is skipped or generic ("there could be risks").
- Section IV is intentionally open-ended; grade for *reasoning that touches all the stated findings* (architecture, scope, budget/schedule) rather than for matching this key's exact wording. A student who recommends "pause" with a well-argued case that Wi-Fi findings genuinely invalidate the architecture should not be penalized for disagreeing with this key's "proceed with conditions" call — grade the justification's rigor, not the verdict.
- Watch for students who treat IV‑2's funding options as interchangeable; full credit requires each option to name its *own* change-control mechanism, not one mechanism applied generically to all three.
