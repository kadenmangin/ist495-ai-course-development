# Assignment 6 — Project Closeout and Lessons-Learned Report

**ETI 3XX: Technology Project Management**

| | |
|---|---|
| **Points** | 100 |
| **Weight** | ~4.17% of course grade |
| **Assigned** | Week 13 |
| **Due** | Finals week, the day before the final exam (submit on Canvas) |
| **Estimated effort** | 5–7 hours |
| **Objectives assessed** | CO‑10 (monitoring, closure, governance, ethics); synthesizes CO‑1–CO‑9 |
| **Reading** | Schwalbe 9e Ch. 3 (closing), Ch. 4 (closing), the posted PMI *Code of Ethics and Professional Conduct*; Week 14 lecture; Case Packet v1.0 |
| **Submission** | One PDF, 5–8 pages (excluding an optional appendix). This is a written report, not a worksheet — write in full sentences with headings. |
| **Resources** | Open resources. Generative AI permitted with an AI‑use note. Individual work. |

---

## Scenario — end-of-program snapshot

The Store Systems Modernization program has finished its rollout. You are writing the closeout report. Use these results (a Case Packet addendum):

**Outcome vs. targets**
- **Scope:** All 120 stores live on the new POS by **September 22** (8 days before the deadline). E-commerce platform launched with **3 of 4** planned increments; the 4th (advanced promotions) deferred to a phase 2. Data warehouse: POS and e-commerce feeds live; the **DC/inventory feed is live but unstable** (fails ~1 night in 6).
- **Schedule:** POS met the hard date. E-commerce launched **6 weeks late**. Warehouse feeds **10 weeks late** overall.
- **Cost:** Final one-time spend **$6.71M** against a **$6.2M** baseline (**+8.2%**); the steering committee approved a ceiling increase to $6.8M in Month 9 after the bandwidth issue materialized.
- **Quality:** POS median transaction time **41 s** (target ≤ 45). POS uptime **99.93%** (target ≥ 99.9%). Two Severity-1 incidents during hypercare, both resolved within SLA. Daily POS↔StockTrak SKU mismatch down to **1.3%** (target < 1.0% — not yet met). Finance monthly close **6 business days** (target ≤ 5 — not yet met; blocked by the unstable DC feed).
- **Risk that occurred:** the rural-bandwidth risk (T1) materialized at **14 stores**, costing **~$430K** in on-site upgrades and pushing 9 stores into later waves. The SKU-corruption risk (T2) was mitigated by the profiling sprint and did **not** occur. The data-team-capacity risk (O1) materialized — the DC feed instability traces directly to the data team being pulled onto POS firefighting during rollout.
- **Benefits status:** e-commerce share of revenue is **8.4%** two months post-launch (target ≥ 12% within 12 months — on track but unproven). Labor savings from inventory accuracy **partially realized** (~$180K annualized so far). Finance-close benefit **not yet realized** (DC feed).
- **Vendor performance:** Northstar (POS) — strong, met dates. FieldServe (rollout) — adequate; crew shortfalls in weeks 4–5 of rollout caused a one-week wave slip. E-commerce vendor — slow on decisions, contributed to the 6-week slip. One **open claim**: FieldServe disputes ~$60K of charges for return visits to bandwidth-failed stores.

---

## Part A — Phase/Program Gate & Acceptance (18 points)

**A1 (10).** The program is at its **closeout gate**. Recommend **go-to-close / close-with-open-items / hold**. Justify against: business case still valid?, deliverables accepted?, residual risk acceptable?, benefits owner assigned? List the **open items** that must be tracked after closure and who owns each (the unstable DC feed, the deferred e-commerce increment, the SKU-mismatch target, the FieldServe claim, the finance-close target).
**A2 (8).** Write **formal acceptance criteria** for program closure: what specifically must be true (and who signs) for Summit to declare the program closed despite the open items. Distinguish "the program is closed" from "every benefit is realized."

---

## Part B — Closeout Checklist (18 points)

Produce a **closure checklist** covering all of: deliverable acceptance & sign-off, transition to operations (run-book, support model, monitoring, hypercare exit criteria), **contract closeout** (including the open FieldServe claim), resource release, financial closure (final actuals, reserve release, close cost accounts), records archive, final report, and team recognition. For each line, note **status** (done / open) given the scenario and the **owner**. Minimum 12 lines.

---

## Part C — Lessons-Learned Register (28 points)

Produce a lessons-learned register with **at least 8 entries**. Each entry: **situation → what happened → impact → root cause → specific, actionable recommendation** (something a future program could actually adopt — "communicate better" earns no credit; "add a store-level bandwidth pre-check as a gate before any wave is scheduled" does). Cover at least: the bandwidth risk, the data-team capacity conflict, the schedule compression / uncrashable certification, the e-commerce vendor decision latency, the SKU-profiling sprint (a **success** to institutionalize), and the DC-feed instability. Mark each lesson **Reinforce (worked)** or **Change (didn't)**.

---

## Part D — Benefits Realization Plan (18 points)

The project team is disbanding but the benefits are not all realized. Build a **benefits realization table**: each benefit from the business case, its **metric and target**, **current value**, **who owns realizing it** after the program closes (a named role in operations/finance/merchandising — not the PM), the **measurement date(s)**, and the **action still required**. Include a short paragraph on why benefits ownership must transfer out of the project.

---

## Part E — Ethics Reflection (18 points)

During Month 8, before the pilot gate, the sponsor asked you to report the program status to the board as "green" to protect the ceiling-increase request, even though cost and the e-commerce schedule were trending red. Analyze this using the PMI Code framework:
- affected stakeholders;
- which **Code value(s)** apply (responsibility, respect, fairness, honesty) and any regulatory/governance duty;
- at least **two options** with their consequences;
- your **recommended action**, and specifically **how you would document and escalate** it.
~300–400 words.

---

## Deliverable checklist

- [ ] Gate recommendation with justification + tracked open items and owners
- [ ] Formal closure acceptance criteria (with signers) distinguishing closure from full benefits realization
- [ ] Closeout checklist ≥12 lines with status + owner, including contract claim
- [ ] Lessons register ≥8 entries, each with root cause + actionable rec, tagged Reinforce/Change
- [ ] Benefits realization table with non-PM owners + measurement dates + remaining action
- [ ] Ethics reflection using the PMI Code framework, ~300–400 words
- [ ] AI-use note if applicable

---

## Grading rubric (100 points)

| Criterion | Exemplary | Proficient | Developing | Beginning | Pts |
|---|---|---|---|---|---:|
| **A1 Gate decision** | Defensible recommendation tested against all four gate questions; every open item has an owner | Recommendation + most questions addressed | Recommendation with thin justification | No clear call | 10 |
| **A2 Closure criteria** | Specific, signable criteria; clean closure-vs-benefits distinction | Criteria present; distinction thin | Vague criteria | Missing | 8 |
| **B Closeout checklist** | ≥12 lines covering all required areas incl. contract claim; status + owner each | 10–11 lines or 1 area missing | < 10 or several areas missing | Fragmentary | 18 |
| **C Lessons register** | ≥8 entries, all with true root cause + adoptable recommendation; Reinforce/Change tagged; covers the required topics | 6–7 solid, or 1–2 recs generic | < 6, or recommendations are platitudes | List of complaints | 28 |
| **D Benefits plan** | Every business-case benefit, metric/target/current, **non-PM** owner, measurement date, remaining action; ownership-transfer rationale | 1 benefit or field thin | Owners still the PM / no dates | Missing | 18 |
| **E Ethics** | Stakeholders + correct Code value(s) + regulatory/governance duty + ≥2 options with consequences + a documented/escalated action | Most elements; one thin | Names the issue, weak analysis | Not attempted | 18 |
| **Professionalism** | Report format, headings, full sentences, within length | Minor issues | Worksheet-style / disorganized | Hard to follow | −10 max penalty |

*Late policy per syllabus §5.2. AI-use note if AI used (§5.4).*

---

## Academic integrity & AI use
Individual work. This assignment is largely reflective; AI may help with structure and prose, but the judgments — especially the lessons' root causes and the ethics recommendation — must be your own and explainable. AI-use note required if used.
