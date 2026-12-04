# Assignment 4 — Solution Guide & Grading Key

**ETI 3XX: Technology Project Management** · 100 points · Instructor / TA key

Student registers will differ in wording and in which risks make the top 5. Grade **well-formed risk statements, correct use of the given scales, sign-correct EMV, a valid decision tree, and specific (not "monitor it") responses**. The model below is one strong answer.

---

## Part 1 — Model risk register (16 risks; scales as given in the assignment)

Score = probability value × higher of (cost-impact value, schedule-impact value).

| ID | Branch | Risk (cause → event → effect, abbreviated) | P | Cost | Sched | Score | Zone |
|---|---|---|---:|---:|---:|---:|---|
| T1 | Technical | Rural bandwidth unverified → cloud POS latency fails at ~10 stores → on-site upgrades, +$400K, +3 wk | 0.7 | 0.7 | 0.5 | **0.49** | Red |
| T2 | Technical | StockTrak lacks SKU uniqueness → duplicate/orphan SKUs corrupt DW load → re-load + rework, +$120K, +2 wk | 0.5 | 0.5 | 0.3 | 0.25 | Amber |
| T3 | Technical | New POS↔StockTrak interface on a legacy system → defects in SIT → +2 wk rework | 0.5 | 0.3 | 0.3 | 0.15 | Amber |
| T4 | Technical | Vendor APIs assumed sufficient → a gap forces vendor change requests → +$150K, +4 wk | 0.3 | 0.5 | 0.5 | 0.15 | Amber |
| T5 | Technical (opp.) | Northstar pre-built tax service exists → adopting it removes custom tax config → −$60K, −1 wk | 0.5 | 0.3 | 0.1 | 0.15 | Amber (enhance) |
| E1 | External | Fixed ~10-day cert lead + possible first-submission failure → a store wave pushed past the Nov 15 freeze → +4 wk effective | 0.4 | 0.3 | 0.7 | 0.28 | Amber |
| E2 | External | FieldServe crews shared across clients → shortfall during peak rollout → +3 wk | 0.4 | 0.5 | 0.5 | 0.20 | Amber |
| E3 | External | Globally sourced POS hardware → component shortage delays staging → +3 wk (cost contractually capped) | 0.3 | 0.1 | 0.5 | 0.15 | Amber |
| E4 | External (opp.) | E-comm vendor Q3 onboarding promo → signing early yields free implementation hours → −$80K | 0.4 | 0.3 | 0.1 | 0.12 | Amber (exploit) |
| O1 | Organizational | Data team only 50% allocated + BAU load → warehouse feed work slips → finance-close benefit deferred ~2 mo | 0.6 | 0.1 | 0.7 | **0.42** | Red |
| O2 | Organizational | "Field knows best" culture + weak coordination → store-ops rejects configured workflow late in UAT → +$100K, +3 wk | 0.5 | 0.5 | 0.5 | 0.25 | Amber |
| O3 | Organizational | Associate job-impact anxiety → training completion lags before go-lives → hypercare load spikes / go-live slips | 0.4 | 0.3 | 0.3 | 0.12 | Amber |
| O4 | Organizational | Merchandising fears POS crowds out e-comm → WS-2 deprioritized under schedule pressure → e-comm launch slips ~2 mo | 0.5 | 0.1 | 0.7 | **0.35** | Red |
| P1 | PM | 6 workstreams + 4 vendors integrate against a hard date → integration defect found only at pilot cutover → pilot slip +2 wk | 0.5 | 0.5 | 0.5 | 0.25 | Amber |
| P2 | PM | Compressed schedule leaves F (cert) uncrashable on the critical path → a cert delay hits the go-live date directly → +4 wk | 0.4 | 0.3 | 0.7 | 0.28 | Amber |
| P3 | PM | Per-store rollout duration is analogous-based → actual exceeds plan → late stores slip past Sept 30 | 0.4 | 0.3 | 0.7 | 0.28 | Amber |

**Ranked:** T1 (0.49) > O1 (0.42) > O4 (0.35) > E1 = P2 = P3 (0.28) > T2 = O2 = P1 (0.25) > E2 (0.20) > T3 = T4 = T5 = E3 (0.15) > O3 = E4 (0.12).
**Green watchlist:** none scored < 0.10 in this model; if a student's scales put minor risks there, that is fine.
**B3 concentration:** Red risk is concentrated in the **Organizational** branch (O1 resourcing, O4 internal politics) plus one large **Technical** unknown (T1 bandwidth). Implication: the program's largest threats are *not* the technology build itself but sponsor-level resource commitments and stakeholder alignment — so risk-response effort should go there, not only into technical mitigations.

---

## Part 2 — Quantitative analysis

### C1 — EMV of the top four (dollar figures chosen within band and stated)

| Risk | Probability used | Cost impact used | EMV |
|---|---:|---:|---:|
| T1 bandwidth | 0.60 | −$450,000 | **−$270,000** |
| O1 data-team slip | 0.60 | −$90,000 (BAU backfill to recover) | **−$54,000** |
| O4 e-comm slip | 0.50 | −$150,000 (deferred year-1 margin ≈ 2 mo) | **−$75,000** |
| E1 cert delay | 0.40 | −$80,000 (expedite + wave resequencing) | **−$32,000** |
| | | **Sum (top 4)** | **−$431,000** |

Including the Amber pile (rough EMV ≈ −$230K to −$300K across T2/O2/P1/E2/P2/P3 etc.), **total identified-risk EMV ≈ −$0.66M to −$0.73M**.

### C2 — Decision tree (model): run a $50K legacy-data profiling & cleanup sprint now, or not?

Impact if the DW load is corrupted at cutover (re-load + reconciliation rework + 2-week delay valued in): **$300,000**.

```
                         ┌── corruption (0.5) ── −$300,000
        ┌── Do nothing ──┤
        │                └── no corruption (0.5) ── $0
Decision┤                                                EMV(do nothing) = −$150,000
        │                ┌── corruption (0.1) ── −$120,000
        └── Mitigate ────┤   (cost −$50,000 certain)
        (−$50,000)       └── no corruption (0.9) ── $0
                                                        EMV(mitigate) = −50,000 + [0.1(−120,000) + 0.9(0)]
                                                                      = −50,000 − 12,000 = −$62,000
```

Roll back the decision node: **−$62,000 (mitigate) is better than −$150,000 (do nothing)** → **choose Mitigate**. Expected value of choosing mitigation ≈ **$88,000** better than doing nothing.
- **Residual risk:** 0.1 × $120,000 remains → hold ~**$12,000** contingency against T2.
- **Secondary risk:** the sprint consumes ~2 weeks of the (already 50%-allocated) data engineer's time → feeds **O1**.

---

## Part 3 — Response planning, reserves, monitoring

### D1 — Top-five responses

| Risk | Strategy | Specific action | Owner (role) | Residual | Secondary |
|---|---|---|---|---|---|
| T1 bandwidth | Mitigate | Paid latency test at all 34 non-urban stores in Month 2, *before* wave scheduling; pre-order upgrades for failing stores; sequence them into late waves | Network Lead (WS‑4) | 2–3 stores still fail on test day → return visits | ~$200K committed to upgrades before confirmed need (sunk if tests pass) |
| O1 data-team capacity | Escalate → Mitigate | Sponsor secures written commitment for 2 BAU backfill contractors so the internal team is truly 50% on-program; PM adds a staffing check at each gate | Sponsor (escalation); PM (checkpoint) | 3-week contractor ramp; some early feed slip remains | Contractors new to StockTrak may introduce feed defects |
| O4 e-comm deprioritized | Mitigate (stakeholder) | Give VP Merchandising co-ownership of the WS‑2 product-owner role + a standing biweekly steering review; set a WS‑2 capacity floor that cannot move to POS without steering approval | PM + Sponsor | Under acute pressure the floor may still be challenged | A rigid floor could starve a real POS emergency |
| E1 cert delay | Mitigate + Transfer | Lock the certification slot in Month 3; informal pre-check submission; contract clause putting expedite cost on the integrator for vendor-caused failures | POS Integration Lead | Cert can still fail for Summit-caused reasons (~1 wk exposure) | Expedite clause raises the integrator's bid price |
| T2 SKU corruption | Mitigate | $50K profiling + cleanup sprint (Month 2–3); iterate mock migrations to < 0.1% exceptions; business sign-off on reconciliation | Data Migration Lead | 10% chance of a smaller ($120K) issue remains → ~$12K contingency | 2 weeks of data-engineer time → feeds O1 |

### D2 — Reserves
- **Contingency reserve:** recommend **≈ $750,000**. Basis: total identified-risk EMV ≈ −$0.70M, adjusted **up ~7%** for (a) positive correlation — T1 bandwidth, P3 rollout duration, E1/P2 cert delay, and O1 all cluster around the fixed Sept 30 date, so several are likely to bite together — and (b) tail risk on T1 (the $400K figure is a mid-estimate; a bad bandwidth picture across 15+ stores exceeds it). This sits **inside** the cost baseline; the PM draws on it against its named risks.
- **Management reserve:** ask the sponsor to hold **≈ $350,000 outside the baseline** for unknown-unknowns and overall program uncertainty (first-of-kind cloud rollout, four-vendor integration). Releasing it requires sponsor approval.
- **Finding to escalate:** indicative plan ($6.15M) + $750K contingency **exceeds the $6.2M ceiling**. Priced for risk, the program does not fit under $6.2M. Recommend the steering committee either raise the ceiling by ~$0.7–1.0M or pre-approve a de-scope trigger (defer P2 POS configuration items and the DW inventory feed to a phase 2).

### D3 — Monitoring (model paragraph)
"Weekly risk-register review with the workstream leads: re-score changed risks, add new ones, confirm each owner has acted on their response, and check trigger conditions. Full re-analysis at every phase gate, with a **reserve analysis** each time (is remaining contingency ≥ remaining EMV?). The **pilot gate at Month 8** is the decisive checkpoint — the bandwidth test results (T1), the data-reconciliation results (T2), and the integration-defect count (P1) all resolve there and feed the go/no-go for the 112-store rollout."

---

## Part 4 — Per-criterion grading guidance

- **A1 (18):** ≥15 risks, correct RBS branch each, all in cause→risk→effect form, ≥2 genuine opportunities, Summit-specific. −1 per malformed statement (a cause or an issue written as a risk) up to −8. −5 if no opportunities. −6 if < 12 risks.
- **A2 (7):** ~1.75 per risk; the trigger must be observable ("Month-2 bandwidth test shows > X ms at any store"), not "if bandwidth is bad."
- **B1 (12):** must use the *given* scales. −2 per scoring slip; −6 if the student invents their own scale without mapping to the given one. Score must be the higher of cost/schedule, not the product of all three or an average.
- **B2 (5):** ranking consistent with B1 scores; a sensible (possibly empty) watchlist.
- **B3 (3):** names a real concentration *and* an implication. Concentration only → 1.5.
- **C1 (12):** 3 per risk. Dollar figure must be stated and inside the band; sign must be negative for threats / positive for opportunities; sum shown. Unstated figures → −2 each.
- **C2 (13):** valid tree structure (decision/chance/end), chance-node EMVs shown, roll-back to the decision, an explicit choice, and the value of that choice. −4 for arithmetic slip with right structure; −8 if the "tree" is just two EMV calculations with no structure or no stated choice.
- **D1 (18):** ~3.6 per risk. Full credit needs strategy + a *specific* action + a role owner + residual + secondary. "Mitigate: monitor the risk" earns 0 for that action. Missing residual/secondary → −1 each.
- **D2 (7):** contingency number tied to the EMV with a stated adjustment reason; clear contingency (in-baseline, known risks) vs. management reserve (out-of-baseline, unknowns) distinction. Bonus-worthy but not required: noticing the ceiling problem.
- **D3 (5):** cadence + review content + gate behavior; 1–2 each.
- **Professionalism (−10 max):** register not usable as a table, terms misused (risk/issue), over length, missing AI-use note.

### Score bands
- **90–100:** well-formed register with opportunities; scales applied correctly; sign-correct EMV summed; a proper decision tree with a stated choice; five specific responses with residual/secondary; reserve tied to EMV.
- **75–89:** solid but responses drift toward "monitor," or EMV figures unstated, or the tree has a math slip.
- **60–74:** several malformed risk statements, or scales misapplied, or no opportunities, or the tree is not a tree.
- **< 60:** list of concerns rather than analyzed risks; no quantitative work.
