# Assignment 6 — Solution Guide & Grading Key

**ETI 3XX: Technology Project Management** · 100 points · Instructor / TA key

This is a synthesis assignment. Grade **judgment and specificity**: a defensible gate call, closeout items that are actually complete/incomplete per the scenario, lessons with *true root causes and adoptable recommendations*, benefits owned by someone other than the PM, and an ethics analysis that lands on truthful reporting with a concrete escalation path.

---

## Part 1 — A-grade exemplar (condensed)

### A1 — Gate decision (model)
**Recommendation: close-with-open-items.**
- *Business case still valid?* Yes — the POS/PCI risk is retired, e-commerce is live and tracking toward target (8.4% at 2 months), the DCF still clears even at $6.71M.
- *Deliverables accepted?* Mostly — POS and e-commerce increments 1–3 accepted; the DC feed and increment 4 are not, and are moved to a warranty/phase-2 backlog with acceptance criteria attached.
- *Residual risk acceptable?* Yes, if the DC-feed instability has an owner and a fix plan; the SKU-mismatch gap (1.3% vs 1.0%) is an operational tuning item, not a program blocker.
- *Benefits owner assigned?* This is the gate condition — closure cannot complete until Finance owns the close-time benefit and Merchandising owns the e-commerce-share benefit in writing.

**Open items tracked after closure:**
| Open item | Owner |
|---|---|
| DC/inventory → DW feed instability (fix to < 1 failure/month) | IT Operations / Data Platform manager |
| Deferred e-commerce increment 4 (advanced promotions) | Merchandising, as a phase-2 backlog item |
| POS↔StockTrak mismatch 1.3% → < 1.0% | Store Systems operations lead |
| FieldServe ~$60K claim | Procurement + Legal |
| Finance close 6 → ≤ 5 days | Controller (contingent on the DC feed fix) |

### A2 — Formal closure acceptance criteria (model)
Program is declared **closed** when: (1) POS and e-commerce increments 1–3 have signed acceptance from the business owners; (2) a signed transition-to-operations record exists (run-book delivered, support model live, hypercare exited against its criteria); (3) every open item above has a named owner, a target date, and a funding source, recorded in the operations backlog; (4) all contracts are closed or have a documented claim path (FieldServe claim assigned to Procurement); (5) financial closure is complete (final actuals booked, unused reserve released, cost accounts closed); (6) the final report and lessons register are archived; (7) sign-off by the sponsor, CIO, and CFO. **Closure ≠ full benefits realization:** the program delivered the *capabilities*; the e-commerce-share and finance-close *benefits* are measured months later and are owned by operations, not the (now disbanded) program.

### B — Closeout checklist (sample; full ≥12)
| Line | Status | Owner |
|---|---|---|
| POS build & payment integration — business acceptance signed | Done | Store Ops lead |
| E-commerce increments 1–3 — acceptance signed | Done | Merchandising |
| E-commerce increment 4 — moved to phase-2 backlog with criteria | Open | Merchandising |
| DC/inventory feed — conditional acceptance + fix plan | Open | Data Platform mgr |
| Run-book & knowledge transfer to operations | Done | PM → IT Ops |
| Support model live; hypercare exited against criteria | Done | Service Desk mgr |
| Monitoring/alerting in place for POS, e-comm, feeds | Partial (feed alerts noisy) | IT Ops |
| Northstar contract — final acceptance & closure | Done | Vendor mgr |
| FieldServe contract — **open claim ~$60K** | Open | Procurement + Legal |
| E-commerce vendor contract — closure + performance evaluation on file | Done | Vendor mgr |
| Resource release — team back to functional managers / phase-2 | In progress | PM |
| Financial closure — final actuals ($6.71M), reserve release, accounts closed | Open | Program finance analyst |
| Records archive — plan, baselines, registers, decisions, contracts | Open | PMO |
| Final report issued to steering committee | Open | PM |
| Team recognition / retrospective held | Open | PM |

### C — Lessons-learned register (sample entries; full ≥8)

| # | Situation → what happened → impact | Root cause | Actionable recommendation | Tag |
|---|---|---|---|---|
| 1 | Rural bandwidth assumed "adequate"; 14 stores failed on cutover → ~$430K upgrades, 9 stores rescheduled | An unvalidated planning assumption was carried into scheduling without a verification step | Make a per-store network/latency test a **mandatory gate** that must pass before a store enters any rollout wave; budget a bandwidth-remediation line from day one | Change |
| 2 | Data team (50% allocated) pulled onto POS firefighting during rollout → DC feed shipped unstable, 10 weeks late, finance-close benefit unrealized | No protected-capacity mechanism; shared resource with an implicit "POS wins" priority under pressure | For any shared critical resource, get a **written capacity commitment with backfill** and a change-control rule before its capacity can be reallocated | Change |
| 3 | Schedule compressed to protect the date; certification (F) left as an uncrashable 10-day step on the critical path | Compression analysis optimized cost per day without weighting *un-compressible external* steps | In compression, flag external fixed-lead steps as constraints; **book and pre-check** them first; hold reserve specifically against them | Change |
| 4 | E-commerce vendor slow on decisions → contributed 6 weeks of the launch slip | No decision-turnaround SLA in the contract; no single empowered product owner early | Put a **decision-response SLA** in implementation contracts; name an empowered product owner before kickoff | Change |
| 5 | $50K legacy-data profiling & cleanup sprint run early → SKU-corruption risk did **not** occur; migration reconciled cleanly | Early data profiling + iterated mock migrations + business sign-off | **Institutionalize** a data-profiling spike in the first 60 days of any integration/migration program; make business sign-off on reconciliation a standard gate | Reinforce |
| 6 | POS workstream hit its hard date 8 days early with quality targets met | Hard external deadline forced early scope discipline, a real pilot gate, and protected focus | Keep the **pilot-gate go/no-go with objective criteria**; resist the pressure to skip the pilot to "save time" | Reinforce |
| 7 | Ceiling raised to $6.8M in Month 9 *after* the bandwidth risk hit | Original $6.2M ceiling was set before risk was quantitatively priced | Price identified risk (EMV/simulation) **before** the ceiling is fixed; present the funded-vs-unfunded risk gap to the steering committee at chartering | Change |
| 8 | Monitoring/alerting for the feeds is "noisy," so operations can't tell a real failure from a false alarm | Alerting thresholds were built for go-live, never tuned; transition treated monitoring as "delivered" not "operable" | Transition criteria must include a **2-week operational shakedown** of monitoring with the ops team before sign-off | Change |

### D — Benefits realization plan (model)

| Benefit | Metric / target | Current | Owner (post-close) | Measurement date(s) | Remaining action |
|---|---|---|---|---|---|
| E-commerce growth | Online share ≥ 12% within 12 mo of launch | 8.4% at 2 mo | **VP Merchandising** (via e-comm director) | Months 6 and 12 post-launch | Ship increment 4; conversion optimization; marketing plan |
| Inventory-accuracy labor savings | ≥ $250K/yr; mismatch < 1.0% | ~$180K annualized; mismatch 1.3% | **Store Systems operations lead** | Quarterly | Tune POS↔StockTrak sync rules; retrain 20 low-adherence stores |
| Faster finance close | ≤ 5 business days | 6 days | **Controller** | Next 3 close cycles | Stabilize DC feed; automate the last manual reconciliation step |
| PCI/security risk retired | Supported POS, current cert | Achieved | **CISO / IT Ops** | Annual re-cert | Maintain patch cadence; annual certification |

Paragraph (model): "The program built the capability; the value shows up in operations over the following year through adoption, tuning, and business process change the project team is not staffed to do. If ownership is not transferred to named operational leaders with measurement dates, the benefits become nobody's job and the business case quietly goes unrealized — the single most common way a 'successful' project fails to pay back."

### E — Ethics reflection (model, ~350 words)
"**Affected stakeholders:** the board (making a funding decision on the information I provide), the sponsor (whose ceiling-increase request is at stake), the steering committee, the program team, and ultimately Summit's shareholders and the store operations that depend on an adequately funded program.

**Applicable Code values:** primarily **honesty** — the Code requires truthful communication and not creating false impressions, and reporting 'green' while cost and the e-commerce schedule trend red is a false impression by selective presentation. **Responsibility** also applies: I own the accuracy of my status reports. There is additionally a **governance duty** — the board relies on management representations; a knowingly misleading status to a governing body can expose the company and me to real liability, separate from the professional code.

**Options.** (1) *Report green as asked.* Consequence: the ceiling request may succeed on false pretenses; when the bandwidth cost lands anyway, the board learns the report was wrong, the sponsor and I lose credibility, and future honest 'reds' are not believed. (2) *Report the true status — amber/red on cost and the e-commerce schedule — with the mitigation plan and the specific ask.* Consequence: a harder conversation now; the ceiling request is framed as 'we found a real risk, here is the plan and the number,' which is a stronger and defensible basis for approval. (3) *Refuse to present at all.* Consequence: avoids the lie but also abandons the sponsor and the team; not leadership.

**Recommended action:** Option 2. I would tell the sponsor directly that I will present the accurate status and that an honest 'we hit a known risk, here's the funded plan' is a better case to the board than a green light that unravels in a month. I would put the true RAG status, the EVM forecast, the bandwidth risk and its cost range, and the explicit funding ask in the written board pack; email the sponsor a summary of that recommendation before the meeting so the disagreement and my position are documented; and, if instructed in writing to misrepresent the status, escalate to the CIO and, if needed, the audit committee, and decline to sign a status I know to be false."

---

## Part 2 — Per-criterion grading guidance

- **A1 (10):** must land on a defensible call (close-with-open-items is the natural one; "hold" is defensible only with a strong argument that a specific open item is a true blocker) and test it against all four gate questions; every listed open item needs an owner. −2 per gate question not addressed; −1 per ownerless open item.
- **A2 (8):** criteria must be specific and signable; must explicitly separate "closed" from "benefits realized." A restatement of "the project is done" → 3.
- **B (18):** ≥12 lines; must include deliverable acceptance, transition to ops, **contract closeout incl. the FieldServe claim**, resource release, financial closure, archive, final report, recognition. Status must match the scenario (e.g., financial closure is *open* — final actuals not yet booked). −1.5 per missing required area; −0.5 per line missing status or owner.
- **C (28):** ~3.5 per entry. Full entry needs a *true* root cause (not a restated symptom) and a recommendation a future program could put in a template or gate. Platitudes ("communicate more," "plan better") → 1 max for that entry. Must include at least one **Reinforce** (the profiling sprint and/or the pilot gate). Must cover the required topics; −2 per required topic missing.
- **D (18):** every business-case benefit present with metric/target/current/owner/date/action. **Owner must not be the PM or the program** — that is the point of the section; any benefit still owned by the project caps D at 10. The transfer-rationale paragraph is worth ~4.
- **E (18):** needs stakeholders + the correct Code value (**honesty** central; responsibility secondary) + recognition of the governance/legal dimension + ≥2 options with real consequences + a recommendation that includes *documenting and escalating* (email trail, escalate to CIO/audit committee, decline to sign). Landing on "report green" → 3 max. Landing on "report the truth" without any documentation/escalation mechanism → 12 max.
- **Professionalism (−10 max):** worksheet fragments instead of a written report, no headings, over/under length, missing AI-use note.

### Score bands
- **90–100:** defensible gate call tested against all criteria; complete closeout checklist matching the scenario status; ≥8 lessons with real root causes and adoptable recommendations incl. a Reinforce; benefits owned by named non-PM roles with dates; ethics analysis lands on truthful reporting with a concrete escalation path.
- **75–89:** solid but lessons are partly generic, or a benefit is still PM-owned, or the ethics escalation mechanism is thin.
- **60–74:** gate call weakly justified; checklist missing areas; lessons read as complaints; benefits table lacks owners/dates.
- **< 60:** no clear gate decision; lessons are platitudes; ethics section endorses the misrepresentation or dodges it.
