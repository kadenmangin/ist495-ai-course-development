# Assignment 5 — Solution Guide & Grading Key

**ETI 3XX: Technology Project Management** · 100 points · Instructor / TA key

Grade **placement reasoning, C/D gap-to-action linkage, correctly typed communication methods, and the salience call on the store associates**. Wording will vary widely; the model below is one strong answer.

---

## Part 1 — A-grade exemplar (condensed)

### A1 — Stakeholder register (sample rows; full submission ≥15)

| Stakeholder | Org | Stake / interest | Expectation | Influence | Current attitude |
|---|---|---|---|---|---|
| Dana Whitfield (Sponsor, VP Retail Ops) | Internal | Hit Sept 30; keep the field on side | Weekly truth, no surprises | H | Leading |
| Priya Raman (CFO) | Internal | $6.2M ceiling; finance-close benefit | Cost forecast + reserve status monthly | H | Neutral |
| Marcus Lee (CIO) | Internal | Architecture standards; cloud/PCI security | Compliance evidence; standards upheld | H | Supportive |
| Tom Alvarez (VP Merchandising) | Internal | E-commerce growth; margin | WS‑2 not starved by POS | H | Resistant |
| Gwen Okafor (VP Stores) | Internal | Minimal store disruption | Rollout plan honors store calendars | H | Neutral |
| Store managers (120) | Internal | Operate through cutover | Clear dates, training, support | M (via VP Stores) | Resistant (rumor-driven) |
| Store associates (~3,400) | Internal | Daily POS users; job security | Training, respect for workflow, honesty about impact | L (formal) | Unaware/Anxious |
| Internal Audit / PCI compliance | Internal | Can block go-live | Early engagement, no surprises | H | Unaware |
| Finance operations team | Internal | Consumes DW reporting | Reliable feeds, faster close | M | Supportive |
| DC operations manager (Reno/Harrisburg) | Internal | Inventory feed accuracy | Feed changes don't break DC ops | M | Neutral |
| Northstar Commerce (POS vendor) | Vendor | Delivery + support revenue | Clear requirements, timely decisions | M | Supportive |
| E-commerce platform vendor | Vendor | Implementation revenue | Access to a real product owner | M | Neutral |
| FieldServe (rollout vendor) | Vendor | Crew utilization | Locked wave schedule, site access | M | Neutral |
| Payment processor | External | Certification integrity | Complete artifacts, booked slots | M (gatekeeper) | Neutral |
| Corporate Communications (self-identified) | Internal | Consistent field/customer messaging | Advance notice of milestones | L | Unaware |
| Store-manager council rep (self-identified) | Internal | Voice of the 120 managers | Two-way channel, influence on sequencing | M | Resistant |

### A2 — Protection note (model)
"The register holds candid attitude and influence judgments; a stakeholder reading 'resistant' about themselves damages trust. Keep the full register access-controlled to the sponsor, program manager, and the two track leads; publish only a de-identified summary ('key groups and how we'll engage them') to the wider team."

### B1 — Power–interest placement (sample)
- **Manage closely (high power / high interest):** Sponsor, VP Merchandising, VP Stores, Northstar (during build).
- **Keep satisfied (high power / low-ish interest):** CFO, CIO, Internal Audit/PCI, payment processor.
- **Keep informed (low power / high interest):** store associates, store managers, finance ops, DC ops manager, store-manager council rep.
- **Monitor (low power / low interest):** corporate communications (until near a milestone), e-comm vendor's non-key staff.
(Justification table: one specific line each — e.g., "CFO: controls the budget ceiling (high power) but is not in weekly delivery detail (lower interest) → keep satisfied with a monthly cost/reserve view.")

### B2 — Salience (model)
- **Store associates:** power L, legitimacy **H** (they run the registers), urgency **H** (go-live dates are near) → **Dependent** stakeholder. Implication: their concerns are legitimate and time-critical but they lack the power to force attention, so they need an advocate — the sponsor and VP Stores must carry their issues; build a direct feedback channel and pilot-store champions.
- **Internal Audit / PCI:** power **H** (can block go-live), legitimacy **H**, urgency **L until late** → **Dominant** now, becomes **Definitive** near go-live. Implication: engage now while urgency is low and it's cheap; do not let them first appear at the go-live gate.
- **Store-manager council rep:** power M, legitimacy **H**, urgency **M** → **Dominant/expectant**. Implication: a real seat at rollout-sequencing decisions converts resistance into ownership.

### B3 — Engagement assessment matrix (sample; full ≥10)

| Stakeholder | C | D | Gap-closing action | Owner |
|---|---|---|---|---|
| VP Merchandising | Resistant | Supportive/Leading | Co-own the WS‑2 product-owner role; biweekly e-comm review at steering; protected WS‑2 capacity floor | PM + Sponsor |
| Store associates | Unaware | Supportive | Roadshow + pilot-store champions + two-way feedback channel + training preview | VP Stores |
| Internal Audit/PCI | Unaware | Neutral/Supportive | Scoping meeting in the next 2 weeks; standing invite to gate reviews | PM |
| Store managers | Resistant | Neutral/Supportive | Publish the wave calendar; monthly manager webinar; council rep at sequencing | VP Stores + council rep |
| CFO | Neutral | Supportive | Monthly 1:1 with EVM forecast + reserve status; pre-brief before steering | PM |
| Corporate Comms | Unaware | Supportive | Add to the milestone calendar; 2-week advance notice protocol | PM |

### C1 — Communications plan (sample rows; full ≥10)

| Audience | Info need | Method | Format | Frequency | Owner | Escalation |
|---|---|---|---|---|---|---|
| Delivery teams | Daily progress toward sprint/wave goals, blockers | Interactive | 15-min standup | Daily | Track leads | PM |
| PM + track leads | Cross-workstream status, risks, decisions | Interactive | Working meeting + dashboard | Weekly | PM | Sponsor |
| Cross-track integration | Interface/cutover dependencies | Interactive | Integration sync | Biweekly | Integration lead | PM |
| Steering committee | RAG, EVM indices, top risks, decisions needed | Interactive + push | 1-page report + 45-min meeting | Monthly + at gates | PM | Sponsor → CEO |
| Store managers | Wave dates, what to expect, training logistics | Push + interactive | Email brief + monthly webinar | Monthly / pre-wave | VP Stores | PM |
| Store associates | Training schedule, workflow changes, support | Push + pull | In-store posters, LMS, manager talking points | Pre-go-live per store | VP Stores | VP Stores |
| Vendors (each) | Decisions pending, milestone status, issues | Interactive + push | Vendor status call + action log | Weekly | Vendor manager | PM |
| Internal Audit/PCI | Compliance evidence, architecture decisions | Interactive + pull | Review meeting + evidence repository | Monthly + at gates | PM | CIO |
| Finance ops | Feed go-live dates, reconciliation results | Push | Status note + reconciliation report | Per feed go-live | DW lead | PM |
| All stakeholders | Milestone achieved / gate decision | Push | Announcement (Comms-reviewed) | Per milestone | PM + Corporate Comms | — |

### C2 — Channels
- 14 people: 14 × 13 / 2 = **91** channels.
- 18 people: 18 × 17 / 2 = **153** channels (+62).
- Implication: a 4-person growth nearly doubles informal channel count; the plan must hold — one weekly sync, one status format, one shared dashboard/source of truth — rather than letting coordination happen in 153 ad hoc threads.

### C3 — Barriers (model)
- **Four vendors on four toolsets** → a single shared action log and one integration sync with a standard agenda; contract language requiring participation.
- **Store associates have no corporate email** → in-store physical channels, the LMS, and manager-delivered talking points; never rely on email to reach the field.
(Other valid: HQ/field distrust → pilot-store champions and two-way feedback; time-zone spread across 22 states → recorded webinars + written follow-ups.)

### D — Hard stakeholders (model, abbreviated)
- **VP Merchandising (Resistant → Supportive/Leading).** Where they are: they believe a POS-first program under a hard deadline will quietly deprioritize e-commerce, and they have seen it before. Moves: give them genuine authority over WS‑2 (co-PO), a protected capacity floor that steering must vote to breach, a standing biweekly e-comm review, and early visible e-comm increments (browse → cart) so progress is undeniable. Conflict mode: **confronting/problem-solving** — there is time and a durable solution (the capacity floor) both sides can support; forcing would confirm their fear.
- **Internal Audit / PCI (Unaware → Neutral/Supportive).** Where they are: not yet engaged, historically brought in late, which makes them a go-live blocker with grievances. Moves: a scoping meeting now, a shared evidence repository they can inspect any time, a standing seat at gate reviews, and agreed compliance acceptance criteria written into the scope statement. Conflict mode: mostly not conflict yet — **collaborate** to co-define the criteria; if they later demand a control that threatens the date, **compromise** on timing (phase the control) rather than **forcing**.

---

## Part 2 — Per-criterion grading guidance

- **A1 (18):** ≥15 incl. ≥1 self-identified; every field carries information; attitudes are varied and defensible (not all "neutral"). −1 per empty/again-repeated field, −4 if < 15, −4 if the attitude column is uniform.
- **A2 (7):** needs an access decision (who) *and* a reason (candid judgments). "Keep it confidential" alone → 3.
- **B1 (12):** correct quadrant labels; every stakeholder placed; justifications reference *this* stakeholder's power and interest. −2 per clear misplacement (e.g., store associates in "manage closely," CFO in "monitor"). Generic justifications ("important person") cap at 8.
- **B2 (10):** 3 stakeholders, must include associates. Full credit: associates classified **dependent** with the "needs an advocate" implication. Classifying them "definitive" or "manage closely with decision power" misreads the model → 5 max. Each of the other two needs a classification *and* an implication.
- **B3 (8):** ≥10 rows with C and D; every C≠D row has one specific action and a named owner. Generic actions ("communicate more") → −0.5 each.
- **C1 (20):** ≥10 rows, all columns populated, method type correct (a mass email is **push**, a standup is **interactive**, a portal is **pull**), cadences that fit the program (daily team / weekly leads / biweekly integration / monthly steering / per-wave field). −2 per missing column across the table; −4 if method types are confused; −1 per missing required row type below 10.
- **C2 (5):** 91 and 153 with the formula shown + an implication about holding the plan structure. Wrong formula (n² or n(n−1)) → 0.
- **C3 (5):** barriers must be *specific to this program*; "people don't read email" is too generic unless tied to the no-corporate-email field reality. 2.5 each.
- **D (15):** 7.5 each. Full: why-they're-there (a real reason, not "they're difficult") + specific moves + an apt TK mode with justification. Description with no plan → 3.
- **Professionalism (−10 max):** unusable tables, wrong terms (calling push "interactive"), over length, missing AI-use note.

### Score bands
- **90–100:** varied, defensible register; correct grid with specific reasoning; associates correctly read as "dependent"; C/D gaps each tied to an owned action; a properly typed 10+ row comms plan; correct channel math.
- **75–89:** solid but salience or method-typing is partly off, or engagement actions are generic.
- **60–74:** grid misplacements, uniform attitudes, comms plan under 8 rows or columns missing.
- **< 60:** register incomplete; no salience analysis; comms "plan" is a paragraph, not a table.
