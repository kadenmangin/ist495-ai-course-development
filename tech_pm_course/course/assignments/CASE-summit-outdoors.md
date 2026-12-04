# Case Packet — Summit Outdoors "Store Systems Modernization"

**ETI 3XX: Technology Project Management** · Shared case for all assignments and exams
**Version 1.0 — posted Week 1.** Later assignments add detail; nothing here is contradicted later. When an assignment gives a number that conflicts with your assumptions, the assignment wins.

> This is a fictional company built for coursework. Any resemblance to a real retailer is coincidental.

---

## 1. The company

**Summit Outdoors, Inc.** is a specialty retailer of outdoor gear and apparel (camping, climbing, trail running, paddling). Founded 1994, headquartered in Boulder, Colorado.

| Attribute | Value |
|---|---|
| Stores | 120, in 22 U.S. states; formats range from 3,500 to 22,000 sq ft |
| Employees | ~4,100 (≈3,400 in stores, ≈700 corporate/DC) |
| Annual revenue | ≈ $452M (last fiscal year) |
| E-commerce share of revenue | 6.1% (category peers average ≈ 19%) |
| Distribution centers | 2 (Reno NV, Harrisburg PA) |
| Fiscal year | Feb 1 – Jan 31 |
| IT organization | ≈ 55 staff; balanced-matrix structure; a small (3-person) PMO |

Culture notes (from an internal assessment): moderate risk tolerance, strong store-operations identity ("the field knows best"), rewards individual tenure, tolerant of open disagreement, historically weak at cross-department coordination.

---

## 2. Why now — the problem

1. **POS end of support.** The current point-of-sale software (vendor: "RegPro", on-premise, version 7) reaches **end of support on September 30 next year**. After that date: no security patches, and the payment processor will not certify version 7 for the next PCI-DSS cycle. Running unsupported POS through the holiday season would put card-data compliance at risk.
2. **Inventory accuracy.** POS and the separate legacy inventory system ("StockTrak") reconcile by an overnight batch. Mismatches average **3.8%** of SKUs daily; store staff spend an estimated **11,000 labor-hours/year** on manual corrections.
3. **E-commerce underperformance.** The current e-commerce site is a dated hosted template with no real tie to store inventory (no "buy online, pick up in store," no store-stock visibility). Merchandising believes online share could reach **12–15%** within a year of a modern platform.
4. **No single view of sales.** Finance assembles company sales from three extracts (POS, e-commerce, wholesale) by hand each period; the close takes 9 business days.

---

## 3. The program

**Name:** Store Systems Modernization (a *program* containing several projects/workstreams).
**Sponsor:** Dana Whitfield, VP Retail Operations.
**Program manager (the role you occupy in the assignments):** reports to the sponsor; authority to direct the internal project team and to request functional-manager resources per the program charter.

**Steering committee:** CIO (Marcus Lee), CFO (Priya Raman), VP Merchandising (Tom Alvarez), VP Stores (Gwen Okafor), plus the sponsor.

### Workstreams
| # | Workstream | One-line description |
|---|---|---|
| WS‑1 | **POS replacement** | New cloud POS (vendor "Northstar Commerce") in all 120 stores; hardware refresh (registers, scanners, payment terminals, receipt printers) |
| WS‑2 | **E-commerce platform** | New cloud commerce platform; catalog, cart, checkout, payments, tax, order management; store-inventory visibility and buy-online-pickup-in-store (BOPIS) |
| WS‑3 | **Central data warehouse** | Cloud data warehouse; nightly feeds from POS, e-commerce, and the DC/inventory system; reconciliation and finance reporting |
| WS‑4 | **Store rollout** | Site network readiness, hardware staging/logistics, pilot (8 stores) then phased waves, hypercare |
| WS‑5 | **Training & change management** | Curriculum, train-the-trainer, associate training, comms to the field |
| WS‑6 | **Program management** | Planning, controls, risk, stakeholder/communications, governance, closeout |

### Hard constraints
- **All 120 stores live on the new POS before September 30 next year** (vendor end-of-support). This date does not move.
- **Program budget ceiling: $6.2M** (one-time). Recurring cloud subscription costs are a separate operating line and out of program scope.
- **No store closures** for installation; cutover happens overnight or during low-traffic hours.
- **No production cutovers between November 15 and January 5** (holiday freeze).
- Payment changes must pass the processor's certification (a fixed external lead time of about **10 business days** per certification cycle).

### Key assumptions (as of Version 1.0)
- Store broadband is "generally adequate," but bandwidth has **not been individually verified** at rural stores.
- Northstar (POS) and the chosen e-commerce vendor provide standard APIs; no custom vendor development is assumed.
- The internal data team (4 people) is available at ~50% allocation to the program.
- StockTrak (legacy inventory) will remain the system of record for inventory during this program; a StockTrak replacement is explicitly **out of scope**.

### Explicitly out of scope
Self-checkout kiosks, a loyalty-program redesign, warehouse automation/robotics, replacing StockTrak, international stores, and any change to wholesale systems.

---

## 4. Timeline shape (indicative, not a schedule)

| Phase | Rough window |
|---|---|
| Program planning & vendor finalization | Months 1–2 |
| Design (POS, e-comm, warehouse) | Months 2–4 |
| Build & integration | Months 3–8 |
| Pilot (8 stores) | Month 8 |
| Rollout waves (112 stores) | Months 9–13 |
| Warehouse feeds incremental go-live | Months 6–12 |
| Closeout | Months 13–14 |

Program clock: assume the program starts **February 1** (fiscal-year start). Month 13 ≈ mid-February the following year; the September 30 POS deadline falls around **Month 8–9**, which is why the pilot and first rollout waves are the tightest part of the plan.

---

## 5. Indicative cost picture (for planning; refine in your assignments)

| Category | Rough one-time cost |
|---|---|
| POS software implementation (config, integration, PM) | $1.15M |
| POS hardware (120 stores × ~5 lanes avg + spares) | $1.30M |
| E-commerce platform implementation | $1.10M |
| Data warehouse build + integration | $0.75M |
| Store network readiness + rollout logistics (vendor) | $0.95M |
| Training & change management | $0.35M |
| Program management & contingency | $0.60M |
| **Indicative total** | **≈ $6.15M** (against the $6.2M ceiling) |

---

## 6. Stakeholder roster (starter — you will expand this in Assignment 5)

| Stakeholder | Role / interest | Notes |
|---|---|---|
| Dana Whitfield | Sponsor, VP Retail Operations | Wants the deadline hit and the field kept happy; schedule-focused |
| Priya Raman | CFO | Cost-focused; watching the $6.2M ceiling and the finance-close benefit |
| Marcus Lee | CIO | Owns IT resources and architecture standards; concerned about cloud security/PCI |
| Tom Alvarez | VP Merchandising | Wants e-commerce growth; skeptical the program will prioritize it over POS |
| Gwen Okafor | VP Stores | Represents store managers; worried about disruption during rollout |
| Store managers (120) | Operate stores through cutover | Fragmented; influence via VP Stores |
| Store associates (~3,400) | Use POS daily; will be trained | High interest, low formal power; some anxiety about job impact |
| Northstar Commerce | POS vendor | Contracted; delivery and support obligations |
| E-commerce platform vendor | Selected in planning | Implementation partner |
| "FieldServe" (rollout vendor) | Network readiness + install crews | Capacity partner for the 120-store rollout |
| Payment processor | Certifies payment changes | External dependency; fixed cert lead time |
| Internal Audit / PCI compliance | Can block go-live on compliance grounds | Often engaged late |
| Data team (4) | Build warehouse + feeds | 50% allocated; a capacity constraint |
| Finance operations team | Consumes warehouse reporting; does the close | Beneficiary of WS‑3 |

---

## 7. A few concrete numbers you may reuse

- Stores by connectivity tier (planning estimate): **86** urban/suburban (good broadband), **24** small-metro (adequate), **10** rural (**unverified**, higher risk).
- SKU count in StockTrak: **≈ 41,000** active SKUs.
- Average register lanes per store: **5** (range 2–12).
- Pilot store set: 8 stores chosen to span all three connectivity tiers and both DC regions.
- Rollout waves after pilot: **~14 stores per week** target for 8 weeks, then a cleanup wave.
- Historical analogous data: a peer retailer's POS rollout averaged **1.4 store-days of on-site effort per store** and had a **6%** rate of stores needing a return visit.

---

*End of Case Packet v1.0.*
