# Assignment 1 — Solution Guide & Grading Key

**ETI 3XX: Technology Project Management** · 100 points · Instructor / TA key

This guide has three parts: (1) a condensed **A-grade exemplar**, (2) the **financial model** worked in full, (3) **per-criterion grading guidance** with common errors. Student numbers will differ; grade the *method, assumptions, and coherence*, not a match to these figures.

---

## Part 1 — Condensed A-grade exemplar

### Business Case

**A1. Problem / opportunity.**
Summit's RegPro v7 POS reaches end of support on Sept 30 next year; after that there are no security patches and the payment processor will not certify v7 for the next PCI-DSS cycle, so running v7 through the holiday season creates card-data compliance exposure (potential fines, forced remediation, brand damage — order of magnitude $0.5–2M plus mandatory upgrade anyway). Separately, POS/StockTrak mismatches (3.8% of SKUs/day) consume ~11,000 associate labor-hours/year (~$308K at a $28 loaded rate). Online is 6.1% of revenue vs. a ~19% peer average, and Finance needs 9 business days to close because sales come from three hand-assembled extracts. **Inaction** means paying to upgrade POS anyway (on a worse timeline), continuing the labor drain, and forgoing e-commerce growth.

**A2. Options.**

| Option | One-time cost | Key benefits | Key risks | Strategic fit |
|---|---:|---|---|---|
| **1. Minimal / do-nothing** — buy extended RegPro support, defer e-comm & DW | ~$0.4M (support premium) + forced upgrade later | Lowest near-term spend | PCI exposure if cert denied; no e-comm growth; upgrade cost recurs | Poor — ignores strategy and deadline risk |
| **2. POS only** — replace POS + hardware + rollout | ~$4.4M | Removes PCI/EOL risk; some inventory accuracy gain | Leaves e-comm and finance-close problems; second program later | Partial |
| **3. Full program** (recommended) — POS + e-commerce + data warehouse | ~$6.15M | Removes EOL/PCI risk; e-comm platform for growth; single sales view; inventory accuracy | Largest scope/coordination risk; bandwidth unknowns; data-team capacity | Strong — addresses all four drivers |

**A3. Financial analysis** — see Part 2. Recommended option (3): payback ≈ **2.9 years**, NPV @ 10% ≈ **+$1.25M**, discounted ROI ≈ **+20%**. Financials support the investment; the **largest estimate risk is the e-commerce incremental-margin assumption**, which drives most of the benefit.

**A4. Recommendation.** Approve **Option 3 (full program)**. The immovable Sept 30 deadline and PCI exposure make POS replacement non-optional; adding e-commerce and the warehouse in one program (rather than sequential programs) captures the strategic upside, shares rollout/integration cost, and still clears a positive NPV. The recommendation depends most on (a) e-commerce reaching ≥ ~10% share within ~18 months and (b) the $6.2M ceiling holding, i.e., contingency not being fully consumed by bandwidth remediation.

### Charter (condensed)

**B1. Purpose.** Authorizes the Store Systems Modernization program to replace end-of-life POS before vendor support ends, modernize e-commerce, and create a single sales/inventory data view, per the approved business case.

**B2. Measurable objectives (examples that earn full credit):**
- **Schedule:** All 120 stores live on the new POS by **September 30 [year]**; pilot (8 stores) complete by end of Month 8.
- **Cost:** Total one-time program spend ≤ **$6.2M**; monthly cost variance within ±5% of the cost baseline after Month 3.
- **Quality/operational:** Median in-store transaction time **≤ 45 seconds** and POS uptime **≥ 99.9%** in each store's first 60 days post-go-live; POS↔StockTrak daily SKU mismatch **< 1.0%** within 90 days of full rollout.
- **Business value:** E-commerce share of revenue **≥ 12%** within 12 months of platform launch; Finance monthly close **≤ 5 business days** within 2 close cycles of warehouse go-live.

**B3. High-level scope.** In: WS‑1 POS replacement, WS‑2 e-commerce platform, WS‑3 central data warehouse, WS‑4 store rollout, WS‑5 training & change, WS‑6 program management. Product scope (3 sentences): a cloud POS across all stores with refreshed lane hardware and certified payments; a cloud commerce platform with catalog/cart/checkout, store-inventory visibility, and BOPIS; a cloud data warehouse fed nightly by POS, e-commerce, and the DC/inventory system with reconciliation and finance reporting. **Out of scope:** self-checkout kiosks, loyalty redesign, warehouse automation, StockTrak replacement, international stores, wholesale systems.

**B4. High-level risks (examples):**
- Because rural-store bandwidth is unverified, cloud POS latency may exceed limits at ~10 stores, forcing on-site network upgrades (+cost, +schedule).
- Because the data team is only 50% allocated, warehouse feeds may slip, delaying the finance-close benefit.
- Because payment certification has a fixed ~10-day external lead time, a failed first submission could push a store wave past a freeze window.
- Because POS and rollout run in parallel against a hard date, a pilot failure leaves little schedule buffer before rollout waves.
- Because six workstreams and four vendors must integrate, weak cross-team coordination (a known culture gap) could cause integration defects at cutover.

**B5. Milestones & budget.**

| Milestone | Target |
|---|---|
| Planning & vendors finalized | Month 2 |
| Design complete (POS, e-comm, DW) | Month 4 |
| Pilot go-live (8 stores) | Month 8 |
| Last store live on new POS | Month 9 (before Sept 30) |
| Warehouse feeds fully live | Month 12 |
| Program closeout | Month 14 |

Budget: one-time program cost held to the **$6.2M** ceiling (indicative plan ≈ $6.15M incl. ~$0.6M program management & contingency). Recurring cloud subscriptions are a separate operating line, out of program scope.

**B6. Stakeholders & authority.** Sponsor: Dana Whitfield (VP Retail Operations). Steering committee: CIO, CFO, VP Merchandising, VP Stores, sponsor. Program manager: [student], reporting to the sponsor. **Authority:** the PM may approve changes with cost impact **< $50K** and schedule impact **< 5 working days** that do not affect a hard constraint; anything larger, or any change to the Sept 30 date or the $6.2M ceiling, goes to the steering committee acting as the change control board. Signature block: sponsor + CIO + CFO.

---

## Part 2 — Financial model (worked)

**Stated assumptions (example):** loaded associate rate $28/hr; 80% of the 11,000 mismatch-hours recovered once stable (~$246K/yr, phased); e-commerce incremental revenue phases in $8M / $18M / $26M / $28M over years 1–4 at a 10% contribution margin; finance-close efficiency ~$60K/yr; expected value of avoided PCI/security incident ~$100K/yr. Investment $6.15M at Year 0. Discount rate 10%.

| Year | Labor | E-comm margin | Close | PCI risk avoided | **Net benefit** | Discount factor (1/1.1^t) | **Present value** |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 0 | — | — | — | — | **−6,150,000** | 1.0000 | **−6,150,000** |
| 1 | 150,000 | 800,000 | 60,000 | 100,000 | **1,110,000** | 0.9091 | 1,009,091 |
| 2 | 300,000 | 1,800,000 | 60,000 | 100,000 | **2,260,000** | 0.8264 | 1,867,769 |
| 3 | 300,000 | 2,600,000 | 60,000 | 100,000 | **3,060,000** | 0.7513 | 2,299,024 |
| 4 | 300,000 | 2,800,000 | 60,000 | 100,000 | **3,260,000** | 0.6830 | 2,226,633 |
| | | | | | | **PV of benefits** | **7,402,517** |

- **NPV** = 7,402,517 − 6,150,000 = **+$1,252,517** (> 0 → clears the 10% hurdle).
- **Simple payback:** cumulative net benefit −6.15M → −5.04M (Y1) → −2.78M (Y2) → **+0.28M (Y3)**; payback = 2 + 2,780,000 / 3,060,000 ≈ **2.9 years**.
- **Discounted ROI** = PV benefits / PV costs − 1 = 7,402,517 / 6,150,000 − 1 ≈ **+20.4%**.
- **Biggest estimate risk:** the e-commerce margin line contributes ~$8.0M of the $9.6M undiscounted benefit; if incremental online margin is half the assumed level, NPV turns slightly negative. A defensible business case names this explicitly.

Acceptable variation: discount factors rounded to 3–4 places; benefits phased differently with justification; PCI risk treated as "avoided cost, not a cash inflow" (then NPV ≈ +$0.9M — still positive). Any internally consistent model with stated assumptions and correct discounting earns full A3 credit.

---

## Part 3 — Per-criterion grading guidance

**A1 Problem statement (10).** Full: ≥3 quantified data points + explicit cost of inaction. −3 if inaction not addressed. −5 if mostly qualitative. Common error: listing symptoms without numbers, or treating "we need a new POS" as self-evidently justified.

**A2 Options (15).** Full: ≥3 differentiated options *including do-nothing*, with a comparison table covering cost/benefit/risk/fit. −7 if do-nothing/minimal is missing (most common deduction). −4 if options are not genuinely different (e.g., three flavors of "do the whole thing"). −3 if no comparison table.

**A3 Financial analysis (20).** Full: correct payback + NPV@10% + discounted ROI, discounted-cash-flow table shown, every benefit assumption stated and plausible. −5 for a missing measure. −5 for no discounting (using raw sums for "NPV"). −4 for unstated/implausible assumptions. −3 for arithmetic slips with correct method. Zero-out only if there is no recognizable model. Note: students who compute NPV with the investment as a Year-0 outflow *or* net it against Year-1 both acceptable if consistent.

**A4 Recommendation (10).** Full: one clear choice justified by *both* financials and non-financial drivers (deadline, PCI, strategy) + names 1–2 dependency assumptions. −4 if only financials or only narrative. −6 if no clear single recommendation.

**B2 Measurable objectives (12).** Full: ≥4 objectives, all specific/measurable/time-bound, spanning schedule + cost + quality/operational + business value. −3 per objective that is not measurable or not time-bound (cap −9). Common error: "improve customer experience," "ensure high quality" — no credit for these.

**B3 Scope incl. exclusions (8).** Full: correct in-scope workstreams + explicit, sensible out-of-scope list + charter-level product description (not a WBS). −4 if exclusions missing (very common). −3 if the student writes a detailed WBS/task breakdown in the charter (altitude error).

**B1/B4/B5 Charter completeness (17).** 5 purpose / 6 risks / 6 milestones+budget. Full risks credit needs ≥4 program-level risks, ideally cause→risk→effect. −2 each missing element. Common error: risks that are actually issues ("the data team is understaffed" stated as fact) or generic ("scope creep") with no Summit specificity.

**B6 Stakeholders & authority (8).** Full: sponsor + committee + PM named *and* explicit authority thresholds (a dollar/day figure) *and* a signature block. −4 if authority is vague ("the PM has authority to run the project").

**Professionalism & clarity (up to −10).** Deduct for: over/under the page limit, missing title page, undefined jargon, broken tables, no AI-use note when AI clearly used. Not additive points — a penalty only.

### Score bands (for norming)
- **90–100:** correct financials with stated assumptions; ≥4 truly measurable objectives; explicit exclusions; authority thresholds present; reads like a document a sponsor could act on.
- **75–89:** solid but one of {do-nothing option, discounting, measurable objectives, exclusions} is weak.
- **60–74:** two or more of those weak; financial model present but flawed.
- **< 60:** no real options analysis or no discounting; objectives not measurable; charter incomplete.
