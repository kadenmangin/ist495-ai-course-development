# Assignment 2 — Solution Guide & Grading Key

**ETI 3XX: Technology Project Management** · 100 points · Instructor / TA key

Student work will vary in structure; grade the **consistency of decomposition, the 100% rule, the presence of exclusions and measurable acceptance criteria, and dictionary completeness**. The model below is one correct answer, not the only one.

---

## Part 1 — A-grade exemplar (condensed)

### Scope statement highlights

**A2 — sample deliverables list (≥12):**
1. Approved solution designs (POS, e-commerce, warehouse)
2. Configured POS software build (all store profiles)
3. Payment-integration service, processor-certified
4. POS lane hardware, imaged and staged (registers, scanners, payment terminals, printers)
5. Migrated product/price/tax data set (POS + e-commerce)
6. E-commerce platform build (catalog, cart, checkout, OMS)
7. Store-inventory visibility + BOPIS capability
8. Central data warehouse environment
9. POS→DW, e-commerce→DW, DC/inventory→DW nightly feeds
10. Reconciliation and finance-close reporting package
11. Network-readiness certification per store
12. 8-store pilot results report with go/no-go recommendation
13. Rollout wave completion records (112 stores)
14. Training curriculum + trained associate population + train-the-trainer cohort
15. Operations run-book and support-transition package
16. Program closeout report and lessons-learned register

**A3 — sample acceptance criteria (measurable, name the accepter):**
- *Configured POS build:* passes 100% of P1 and ≥ 95% of P2 UAT scripts; median transaction time ≤ 45 s on reference hardware; store-operations lead signs the UAT acceptance form.
- *Payment-integration service:* processor issues written certification; 0 open Sev-1/Sev-2 defects; PCI compliance lead sign-off.
- *Migrated data set:* row counts match source ± 0; financial control totals match to the cent; ≤ 0.1% business-rule exceptions, each logged and dispositioned; Merchandising + Finance sign the reconciliation.
- *Per-store network readiness:* latency to POS cloud ≤ [threshold] ms at P95 over a 24-hour test; documented on the readiness checklist; FieldServe + Summit network lead sign.
- *Pilot results report:* covers all 8 stores across all 3 connectivity tiers; includes transaction success rate, defect log, and a data-backed go/no-go; steering committee accepts at the pilot gate.
- *Trained associate population:* ≥ 95% of scheduled associates complete training with a ≥ 80% knowledge-check score before their store's go-live; VP Stores sign-off.

**A4 — exclusions (≥5, sentence form):** Self-checkout kiosks are not in scope. The loyalty program will not be redesigned or re-platformed. Warehouse automation and robotics are excluded. StockTrak (legacy inventory) will not be replaced; it remains the inventory system of record. International stores and any wholesale-channel systems are out of scope. (Additional reasonable student adds: no new CRM, no POS hardware for back-office PCs, no changes to the general ledger package itself.)

**A5 — constraints carried:** hard Sept 30 POS go-live; $6.2M one-time ceiling; Nov 15–Jan 5 production-cutover freeze; no store closures for install; ~10-business-day payment-certification lead time. **Assumptions (flag each as a risk):** rural bandwidth adequate (risk if false → on-site upgrades); vendor APIs sufficient, no custom vendor dev (risk → schedule/cost); data team truly available at 50% (risk → warehouse feed slip); StockTrak data quality good enough to migrate without a major cleanup (risk → migration delay).

### WBS — program to Level 2 (deliverable-oriented, consistent)

```
1     Summit Store Systems Modernization
1.1   Program Management
1.2   POS System (WS-1)
1.3   E-Commerce Platform (WS-2)
1.4   Central Data Warehouse (WS-3)
1.5   Store Rollout (WS-4)
1.6   Training & Change Management (WS-5)
```

### WS-1 / WS-2 / WS-3 to Level 3 (sample)

```
1.2   POS System
1.2.1   POS requirements & solution design
1.2.2   POS software configuration (store profiles, tax, tender types)
1.2.3   Payment integration & processor certification
1.2.4   POS ↔ StockTrak interface
1.2.5   Product/price/tax data migration (POS)
1.2.6   Lane hardware procurement, imaging & staging
1.2.7   POS test (SIT) & user acceptance test
1.2.8   POS cutover procedures & rollback design

1.3   E-Commerce Platform
1.3.1   E-commerce requirements & solution design
1.3.2   Platform setup & environments
1.3.3   Catalog, merchandising & content
1.3.4   Cart & checkout
1.3.5   Payment, tax & fraud services
1.3.6   Store-inventory visibility & BOPIS integration
1.3.7   Order management & fulfillment routing
1.3.8   Product/price data migration (e-commerce)
1.3.9   E-commerce test & UAT
1.3.10  E-commerce launch & stabilization

1.4   Central Data Warehouse
1.4.1   Warehouse requirements & data model
1.4.2   Warehouse environment build
1.4.3   POS → DW nightly feed
1.4.4   E-commerce → DW nightly feed
1.4.5   DC/inventory → DW nightly feed
1.4.6   Reconciliation logic & exception handling
1.4.7   Finance-close reporting package
1.4.8   DW test & business acceptance
```

### B3 — 100%-rule check (model paragraph)

"Level-1 children 1.1–1.6 cover every workstream named in the charter and nothing outside it: 1.2–1.4 are the three systems, 1.5 is the field deployment of those systems, 1.6 is the people change, and 1.1 is the management effort. There is no separate 'Testing' or 'Data Migration' sibling — testing appears as 1.2.7, 1.3.9, and 1.4.8 inside each system branch, and data migration appears as 1.2.5, 1.3.8, and (for inventory) inside 1.4.5. While decomposing I found a **gap**: the charter implies BOPIS but nothing carried the *order-management* work; I added 1.3.7. I also confirmed the excluded items (self-checkout, loyalty, StockTrak replacement) appear nowhere."

### Part C — sample dictionary entry

| Field | Value |
|---|---|
| WBS ID | 1.2.3 |
| Name | Payment integration & processor certification |
| Description of work | Design and build the payment interface between the Northstar POS and the processor; implement tokenization and receipt handling; execute the processor's certification test scripts; remediate findings; obtain written certification for card-present transactions across all supported tender types. |
| Responsible owner | POS Integration Lead |
| Deliverable(s) | Payment-integration service; processor certification letter; certification test evidence pack |
| Acceptance criteria | 100% of certification scripts pass; 0 open Sev-1/Sev-2 defects; PCI compliance lead sign-off; certification letter on file |
| Effort estimate | ~35 person-days (design 8, build 12, cert cycle + remediation 15) |
| Predecessor(s) | 1.2.1 (design), 1.2.2 (config baseline) |
| Assumption | The processor grants a certification slot within 2 weeks of request; one remediation cycle only |

*(A full submission has six such entries, ≥2 each from WS-1/2/3.)*

---

## Part 2 — Per-criterion grading guidance

**A1 (8):** Full = each major deliverable described at a level a designer could act on. −4 if it merely restates the charter. Common error: describing *activities* ("we will configure the POS") instead of the *product* ("the POS supports split tender, offline mode for ≤ 2 hours, and per-store tax profiles").

**A2 (10):** Full = ≥12 genuine deliverables (nouns / tangible outputs). −1 per item that is actually an activity or a phase. Common error: "testing," "training" listed as one-word deliverables with no object.

**A3 (12):** Full = ≥6 acceptance criteria, measurable, each tied to a named deliverable and naming who accepts it. −2 per criterion that is not measurable ("works well") or has no accepter. This is the criterion students most often under-do — hold the line.

**A4 (8):** Full = ≥5 sentence-form exclusions. **−8 (zero) if exclusions are entirely absent** — this is called out in the assignment and the lecture. −3 if only a fragmentary list.

**A5 (7):** Full = all five packet constraints carried + ≥4 assumptions each flagged as a risk. −2 if assumptions are listed but not connected to risk. −2 if a hard constraint (Sept 30, freeze) is dropped.

**B1 (10):** Full = one consistent decomposition logic per branch, every element numbered, a Program Management branch present. −5 for mixed logic (a "Testing Phase" sibling next to deliverable branches). −3 for missing numbering. −3 for no PM branch.

**B2 (15):** Full = WS-1, WS-2, WS-3 each to Level 3 with work packages that could be assigned to one owner and estimated. −5 per workstream that stops at Level 2 or stays vague. Reward (not required) sensible Level-4 detail on integration/migration packages.

**B3 (10):** Full = a coverage argument (not just "this covers everything"), correct placement of testing and migration *inside* deliverable branches, and at least one real gap identified and closed. −4 if testing/migration float as siblings. −3 if the "check" is a bare assertion.

**C (20):** ~3.3 pts per entry. Full entry = all 9 fields present and realistic (effort in person-days, real predecessors). −1 to −2 per entry for missing fields or implausible estimates (e.g., "payment certification = 2 person-days"). < 3 entries caps this criterion at 8.

**Professionalism (−10 max):** numbering errors, inconsistent terms, WBS drawn as a Gantt/timeline, over length, missing AI-use note.

### Score bands
- **90–100:** consistent deliverable-oriented WBS; all three workstreams to L3; ≥6 measurable acceptance criteria; explicit exclusions; 6 complete dictionary entries; a real gap found in B3.
- **75–89:** solid WBS but one workstream shallow, or acceptance criteria partly non-measurable, or dictionary entries missing a field or two.
- **60–74:** mixed WBS logic or missing exclusions or < 4 dictionary entries.
- **< 60:** WBS is a task/time list; no exclusions; acceptance criteria absent.
