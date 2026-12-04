# Week 9 — Moving Into Design: Custom-Build vs. Packaged vs. Outsourced

**Reading:** DWT Ch. 8
**Advances course objectives:** 7 (build/buy/outsource)

## Week-level learning objectives
By the end of this week a student can:
1. Describe the three design-strategy alternatives (custom-build, packaged/COTS, outsourced) and their typical trade-offs.
2. Evaluate packaged software against requirements using a structured comparison (a weighted alternative matrix).
3. Describe what a request for proposal (RFP) contains and how vendor responses are evaluated.
4. Identify the risks specific to outsourcing and the contract/governance mechanisms that manage them.
5. Select and justify a design strategy for the Pulse Booking & Membership System.

## Slide outline with speaker notes

### 1. Analysis is done — now decide how to build it
- The use-case, class, and behavioral models (Weeks 5–7) describe *what* the system must do and be, independent of *how* it gets built. This week is the pivot into Design: the first design decision is not architecture (Week 10) — it's **how the thing gets acquired at all.**

### 2. Custom-build
- Build the system from scratch (in-house team or a contracted development team building bespoke software) against your own requirements.
- Strengths: exact fit to your requirements; full control over roadmap and integration; no vendor lock-in to someone else's product decisions.
- Weaknesses: highest effort and elapsed time; you own all the risk of construction (Week 13) and all future maintenance; reinvents functionality (a booking calendar, a login system) that mature products already solved.

### 3. Packaged / COTS (commercial off-the-shelf) software
- License an existing product built for a category of business (e.g., a fitness-studio management platform) and configure it rather than build it.
- Strengths: fast to acquire; vendor has already solved (and battle-tested) the common problems; ongoing updates and support are the vendor's job, not yours.
- Weaknesses: fit is never exact — some requirements won't be supported, or only awkwardly; configuration still takes real analysis effort; you are dependent on the vendor's roadmap, pricing, and continued existence (the exact problem that created this project — ClassSpot discontinuing its small-business tier).
- **Evaluating packaged options — the alternative matrix:** list your must-have and nice-to-have requirements as rows, candidate products as columns, and score fit (e.g., Fully supported / Configurable / Not supported / Requires workaround) per cell. Weight rows by importance and compute a comparative score — this converts "which product feels better in the demo" into a defensible, requirements-traceable decision.

### 4. Outsourced development
- Contract an external firm to build custom software to your specification (distinct from buying a packaged product — you still get bespoke software, just not built by your own staff).
- Strengths: access to specialized skills/capacity you don't have in-house; can be faster than building an internal team from zero; cost can be more predictable if contracted well.
- Weaknesses: communication and control overhead; quality depends heavily on the specification you hand over (garbage requirements in, garbage system out, now with a contract layer making correction slower); intellectual property, security, and continuity risk if the relationship ends.
- **Requests for proposal (RFP):** a formal document sent to candidate vendors/firms containing your requirements, constraints, evaluation criteria, and submission instructions; vendors respond with a proposed solution, timeline, cost, and their qualifications. Evaluate RFP responses with the same structured alternative-matrix discipline as packaged software — score against your actual requirements, not the slickest pitch deck.
- **Outsourcing-specific risks:** ambiguous requirements becoming expensive change orders later; a vendor under-resourcing your project relative to others on their book; loss of institutional knowledge if you don't retain some internal ownership of the design. Mitigate with a clear, fixed specification (this course's Weeks 4–7 artifacts are exactly that spec), a contract structure that allocates risk sensibly (a plain-fixed-price contract on genuinely uncertain scope invites padded bids and change-order fights — the same lesson a project-management course would teach about contract types), and milestone-based acceptance criteria tied to your use cases.

### 5. Choosing among the three
- Decision factors: how differentiated is this capability to your business (a truly unique competitive workflow favors build; a commodity capability favors buy); available in-house skill and capacity; time pressure (Pulse's 8-month deadline is a real constraint on "build everything from scratch"); budget shape (license/subscription ongoing cost vs. one-time build cost vs. contract cost); long-term control needs (does Pulse need to keep evolving this fast, or is "good enough, low maintenance" fine).
- For Pulse specifically: booking and membership management have mature packaged competitors — but the case packet's central problem (three disconnected tools, no company-wide equipment visibility, needing one coherent system across current and future studios) argues for a solution that genuinely *integrates* membership + booking + equipment, which most single-purpose packaged products don't do well. A **hybrid strategy** is plausible and defensible: buy/configure a packaged booking-and-membership platform with a documented integration API, and custom-build (or lightly outsource) the equipment-tracking module and the cross-module reporting, rather than treating this as one all-or-nothing decision.

---

## Worked example (do on the board)

**A weighted alternative matrix: Pulse evaluates two packaged booking/membership platforms against a custom-build baseline, on five requirements.**

| Requirement (weight) | Packaged Product A | Packaged Product B | Custom-Build |
|---|---|---|---|
| Real waitlist with auto-promotion (weight 3) | Configurable (2) | Fully supported (3) | Fully supported (3) |
| Cross-studio utilization reporting (weight 3) | Requires workaround (1) | Configurable (2) | Fully supported (3) |
| Equipment tracking (weight 2) | Not supported (0) | Not supported (0) | Fully supported (3) |
| Front-desk check-in speed target (weight 2) | Fully supported (3) | Fully supported (3) | Fully supported (3) |
| Fits within 8-month deadline (weight 3) | Fully supported (3) | Fully supported (3) | Requires workaround — tight (1) |

Weighted score = Σ(weight × fit score): Product A = 3(2)+3(1)+2(0)+2(3)+3(3) = 6+3+0+6+9 = **24**. Product B = 3(3)+3(2)+2(0)+2(3)+3(3) = 9+6+0+6+9 = **30**. Custom-Build = 3(3)+3(3)+2(3)+2(3)+3(1) = 9+9+6+6+3 = **33**.

Discuss: custom-build scores highest here *on fit*, but the matrix alone doesn't capture that its deadline risk (a "1," tight) could sink the whole project if it slips — a reminder that the matrix informs the decision, it doesn't make it automatically. This is exactly the case for the hybrid strategy floated above: buy Product B for booking/membership (strong fit, meets the deadline) and custom-build (or outsource) just the equipment-tracking piece, where no packaged option scored above zero.

---

## In-class exercise (15 min, graded as in-class engagement)

In groups: you're given three fictional vendor one-paragraph pitches for the equipment-tracking piece (a tiny packaged inventory app, a local dev shop's outsourcing bid, and "build it ourselves with the current team"). Build a 4-row alternative matrix (pick your own weighted requirements from the case packet) and compute a score for each. Then write one sentence on a risk the matrix doesn't capture for your top-scored option.

---

## Discussion prompt

**(Graded Canvas post, due before Week 10.)** Think of a tool your school, workplace, or a club you're in uses that was clearly bought (packaged) rather than custom-built. In ~200 words: what's one requirement you personally have that this tool clearly doesn't support well, and do you think that's a reasonable trade-off for whatever the tool does well, or a sign they chose the wrong strategy? Reply to one classmate.

---

## Key terms
design strategy · custom-build · packaged / COTS software · configuration vs. customization · outsourced development · request for proposal (RFP) · alternative/weighted evaluation matrix · vendor lock-in · hybrid acquisition strategy

## Common misconceptions to preempt
- *"Buying packaged software means no analysis work."* Configuring a package against your actual requirements (and finding the gaps) is real analysis work, just aimed at fit-gap rather than a blank page.
- *"Outsourcing means you can hand over a vague idea and get a good system back."* Outsourced quality is bounded by the specification you provide — the weaker your Weeks 4–7 artifacts, the worse this goes.
- *"The alternative matrix's winner is automatically the right choice."* The matrix scores fit against weighted requirements; risks like deadline feasibility or vendor stability still need separate judgment.
- *"It has to be one strategy for the whole system."* A hybrid — buy part, build or outsource part — is often the right call, exactly as a real program often runs hybrid methodologies (Week 2).

## Looking ahead
Week 10 assumes a design strategy has been chosen and moves into architecture design: coupling, cohesion, connascence, design patterns, and physical deployment options (client-server, cloud, IoT) for whichever pieces Pulse builds or configures itself. Assignment 5 (Architecture & Data Design) and Lab 04 (Coupling & Cohesion Analyzer) are assigned this week.
