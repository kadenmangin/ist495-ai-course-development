# Assignment 4 — Risk Register and Analysis

**ETI 3XX: Technology Project Management**

| | |
|---|---|
| **Points** | 100 |
| **Weight** | ~4.17% of course grade |
| **Assigned** | Week 8 (Part A–B after the Week 8 risk lecture; Part C after the Week 9 quantitative-risk lecture) |
| **Due** | Start of Week 10, Meeting 1 (submit on Canvas) |
| **Estimated effort** | 6–9 hours |
| **Objectives assessed** | CO‑6 (identify, analyze, respond to risk) |
| **Reading** | Schwalbe 9e Ch. 11; Weeks 8–9 lectures; Case Packet v1.0 |
| **Submission** | One PDF for the narrative sections **plus** the risk register as a spreadsheet (`.xlsx` or `.csv`) or a well-formed table in the PDF. Include your decision-tree sketch (photo or drawing tool). |
| **Resources** | Open resources; calculator/spreadsheet expected. Generative AI permitted with an AI‑use note. Individual work. |

---

## Scenario

Planning is complete and build is underway. The steering committee wants a full **risk analysis** for the Store Systems Modernization program: an identified and analyzed risk register, quantitative analysis on the top risks, response plans, and a reserve recommendation.

Use the **calibrated scales below** for qualitative analysis (these are the program's agreed scales — use them, don't invent your own).

| Level (value) | Probability | Cost impact | Schedule impact |
|---|---|---|---|
| Very low (0.1) | < 10% | < $25K | < 1 week |
| Low (0.3) | 10–30% | $25K–$100K | 1–2 weeks |
| Moderate (0.5) | 30–50% | $100K–$300K | 2–4 weeks |
| High (0.7) | 50–70% | $300K–$1M | 1–2 months |
| Very high (0.9) | > 70% | > $1M | > 2 months |

**Score** = probability value × impact value, computed for cost and for schedule separately; use the **higher** of the two as the risk's score. **Zones:** score ≥ 0.35 = **Red** (response + quantitative analysis required); 0.10–0.34 = **Amber** (response planned, monitor); < 0.10 = **Green** (watchlist).

---

## Part A — Risk Identification (25 points)

**A1 (18).** Identify **at least 15 risks**, organized by a **risk breakdown structure** with these branches: Technical, External, Organizational, Project Management. Each risk written as **cause → risk (uncertain event) → effect on objective(s)**. At least **two must be opportunities** (positive risks).
**A2 (7).** For four of your risks, name the identification **technique** that would surface it (assumptions analysis, checklist, interview, SWOT, document analysis, root-cause) and the **trigger condition** you would watch.

Draw at least three risks from the packet's own signals (unverified rural bandwidth; 50%-allocated data team; fixed payment-certification lead time; parallel POS build against a hard date; known weak cross-department coordination; StockTrak data quality).

---

## Part B — Qualitative Analysis (20 points)

**B1 (12).** Rate every risk with the scales above: probability value, cost-impact value, schedule-impact value, score (higher of cost/schedule), zone. Present as the register.
**B2 (5).** Produce a **ranked list** (highest score first) and a short **watchlist** of Green risks.
**B3 (3).** One paragraph: where is your Red risk **concentrated** (which RBS branch or which workstream), and what does that concentration tell you?

---

## Part C — Quantitative Analysis (25 points)

**C1 (12).** For your **top four risks by score**, compute **EMV** (probability × cost impact; use a specific dollar figure within the band, and state it). Threats negative, opportunities positive. Sum the EMVs.
**C2 (13).** Build and solve **one decision tree** for a real mitigation choice in the program (e.g., "run a $40K legacy-data profiling-and-cleanup sprint now, or not," or "single payment vendor vs. dual vendor"). Show the chance-node EMVs, roll back to the decision node, and state which branch you choose and the expected value of choosing it.

---

## Part D — Response Planning and Reserves (30 points)

**D1 (18).** For your **top five risks**, give: response **strategy** (threats: avoid/transfer/mitigate/escalate/accept; opportunities: exploit/share/enhance/escalate/accept), a **specific action** (a "mitigate" that only says "monitor" earns no credit), the **owner** (a role), the **residual risk**, and any **secondary risk** the response creates.
**D2 (7).** Recommend a **contingency reserve** figure, tied to your summed EMV (C1) with any stated adjustment for tail risk or correlation, and explain how it differs from the **management reserve** you would ask the sponsor to hold.
**D3 (5).** One paragraph on **monitoring**: cadence, what gets reviewed, and what happens at the pilot gate.

---

## Deliverable checklist

- [ ] ≥15 risks in an RBS (Technical/External/Organizational/PM), cause→risk→effect, ≥2 opportunities
- [ ] Technique + trigger for 4 risks
- [ ] Full qualitative register (P, cost impact, schedule impact, score, zone) using the given scales
- [ ] Ranked list + Green watchlist + concentration paragraph
- [ ] EMV for top 4 with stated dollar figures, summed
- [ ] One solved decision tree with a stated choice
- [ ] Response plan for top 5 (strategy, specific action, owner, residual, secondary)
- [ ] Contingency vs. management reserve recommendation
- [ ] Monitoring paragraph
- [ ] AI-use note if applicable

---

## Grading rubric (100 points)

| Criterion | Exemplary | Proficient | Developing | Beginning | Pts |
|---|---|---|---|---|---:|
| **A1 Identification** | ≥15 risks, correct RBS branches, all cause→risk→effect, ≥2 real opportunities, Summit-specific | 12–14 risks or a few malformed statements | < 12, or several are issues/causes not risks, or no opportunities | Sparse / generic list | 18 |
| **A2 Technique & trigger** | 4 risks with a fitting technique and a concrete, observable trigger | 3 solid | 2, or vague triggers | Not attempted | 7 |
| **B1 Qualitative rating** | Every risk rated on all three dimensions with the given scales; scores correct | ≤2 scoring slips | Scales misapplied or invented | Ratings missing | 12 |
| **B2 Ranked list + watchlist** | Correct ranking; sensible watchlist | Minor ordering error | Partial | Missing | 5 |
| **B3 Concentration** | Identifies a real concentration and its implication | States a concentration only | Vague | Not attempted | 3 |
| **C1 EMV** | Top 4 correct, dollar figures stated and within band, signs correct, summed | 1 slip | 2 errors or unstated figures | Mostly wrong | 12 |
| **C2 Decision tree** | Correct structure, chance-node EMVs, roll-back, stated choice + its expected value | Minor arithmetic slip | Structure right, math wrong | Not a valid tree | 13 |
| **D1 Responses** | All 5 with strategy + *specific* action + owner + residual + secondary | 4 complete, or "specific action" thin on 1–2 | Strategies named but actions generic ("monitor") | Missing elements throughout | 18 |
| **D2 Reserves** | Contingency tied to EMV with a reasoned adjustment; clear contingency-vs-management distinction | Figure given, distinction thin | Number with no basis | Not attempted | 7 |
| **D3 Monitoring** | Cadence + review content + gate behavior | Two of three | One | Missing | 5 |
| **Professionalism** | Register is clean and usable; terms correct; within limits | Minor issues | Hard to use | — | −10 max penalty |

*Late policy per syllabus §5.2. AI-use note if AI used (§5.4).*

---

## Academic integrity & AI use
Individual work. AI may help structure the register or check EMV arithmetic; the risks, ratings, response actions, and the decision-tree choice must be your own. AI-use note required if used.
