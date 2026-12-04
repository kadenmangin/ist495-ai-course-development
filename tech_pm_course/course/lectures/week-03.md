# Week 3 — Project Integration Management: Business Case, Charter, and Change Control

**Reading:** Schwalbe 9e, Chapter 4
**Advances course objectives:** 2 (charter/business case), 10 (governance), and previews 3–9

## Week-level learning objectives
By the end of this week a student can:
1. Explain what "integration management" means and why it is the PM's unique responsibility.
2. Build a business case: problem statement, options considered, costs/benefits, recommendation.
3. Compute and interpret simple financial justification measures: payback period, net present value (NPV), return on investment (ROI), and internal rate of return (IRR) at a conceptual level.
4. Write a project charter that authorizes the project and names the PM.
5. Describe the project management plan as the integration of all subsidiary plans and baselines.
6. Run a change through an integrated change control process and explain why "just say yes" and "just say no" are both wrong.

---

## Slide outline with speaker notes

### 1. What is integration management?
- The other nine knowledge areas each optimize one thing (scope, schedule, cost…). Integration is where the PM makes them **coherent** — trade-offs across areas, one plan, one change process, one source of truth.
- Six integration processes (Schwalbe/PMBOK): develop charter · develop PM plan · direct & manage project work · manage project knowledge · monitor & control project work · perform integrated change control · close project or phase.
- The through-line: *only the PM sits at the center of all of these.* Nobody else can integrate.

### 2. Pre-initiation: how a project gets picked at all (portfolio view)
- Before there's a charter, someone decided this project beats the alternatives for scarce budget.
- Common selection inputs:
  - Alignment with strategy (a documented strategic plan / IT roadmap).
  - Financial return (payback, NPV, ROI, IRR — next slides).
  - Weighted scoring model (criteria × weights across candidate projects).
  - Necessity — regulatory, or "the vendor is ending support" (this is Summit's driver).
- Summit's POS project is partly a *necessity* project (end-of-support) and partly *value* (e-commerce growth). That mix matters for how you argue the business case.

### 3. The business case — structure
1. **Problem / opportunity** — what's broken or possible, quantified. ("POS vendor support ends Q3 next year; a security incident on an unsupported system risks PCI compliance and ~$X exposure. Separately, online is 6% of revenue vs. 19% category average.")
2. **Options considered** — always at least three, including "do nothing":
   - Do nothing / minimal (extend support at premium, accept risk).
   - Replace POS only.
   - Replace POS + e-commerce + data warehouse (the proposed program).
3. **For each option:** cost (one-time + recurring), benefits (quantified where possible), risks, strategic fit.
4. **Financial analysis** — payback, NPV, ROI (next slides).
5. **Recommendation + rationale.**
6. **Assumptions and constraints.**
- Teaching point: the business case is written *before* the charter and is usually owned by the sponsor / a business analyst, not the PM — but the PM must be able to read and defend it.

### 4. Financial justification — payback period
- **Payback period** = time until cumulative benefits recover the initial investment.
- Simple method: run a year-by-year table of net cash flow and cumulative cash flow; payback is where cumulative crosses zero (interpolate within the year).
- Strengths: intuitive, communicates risk exposure ("we're in the hole for 2.3 years").
- Weaknesses: ignores the time value of money; ignores everything *after* payback.

### 5. Net present value (NPV)
- Money later is worth less than money now. Discount each future cash flow:
  - `PV = cash flow / (1 + r)^t`, where `r` is the discount rate and `t` is the period.
- `NPV = Σ (discounted cash flows) − initial investment` (or include the investment as period-0 outflow).
- Decision rule: **NPV > 0 → the project clears the required rate of return.** Higher NPV is better when choosing among projects.
- Do one small worked example by hand (see Worked Example below).

### 6. ROI and IRR (conceptual)
- **ROI** = (total discounted benefits − total discounted costs) / total discounted costs. Express as a %. Higher is better; often a hurdle like "must exceed 20%."
- **IRR** = the discount rate that makes NPV exactly 0. Compare IRR to the company's required return / cost of capital. Computed by trial and error or a spreadsheet's `IRR()`; students should *interpret* it, not hand-compute it.
- One caution: these measures assume you trust the benefit estimates. Garbage benefits in, confident-looking percentage out. Always ask how the benefits were estimated and who owns delivering them.

### 7. The project charter — what it is and does
- A short document (1–3 pages) that **formally authorizes the project** and **gives the PM authority to apply resources.** Signed by the sponsor.
- Without a charter the PM has no legitimate standing to ask functional managers for people.
- Typical contents:
  - Project purpose / justification (link to the business case).
  - Measurable objectives and success criteria.
  - High-level requirements and high-level scope (in and *out*).
  - High-level risks.
  - Summary milestone schedule and summary budget.
  - Key stakeholders.
  - Named project manager, their authority level, and the sponsor.
  - Approval / signatures.
- The charter is deliberately *high level*. Detail comes in planning. If you're writing a WBS in the charter, you're doing it wrong.

### 8. Assumptions, constraints, and success criteria (get these right)
- **Assumption** — something taken as true for planning without proof ("stores have sufficient network bandwidth for cloud POS"). Every assumption is a risk if wrong; log them.
- **Constraint** — a hard limit ("go-live before Q3 vendor end-of-support"; "budget ceiling $6.2M"; "no store closures for install").
- **Success criteria** — *measurable*. Not "improve checkout." Instead: "average transaction time ≤ 45s; ≥ 99.9% POS uptime in the first 90 days; online revenue share ≥ 12% within 12 months of e-commerce launch."
- Assignment 1 will be graded partly on whether your objectives are measurable.

### 9. The project management plan
- Not one document you write once — it's the **integration of all subsidiary plans**: scope, requirements, schedule, cost, quality, resource, communications, risk, procurement, stakeholder-engagement management plans, plus the three **baselines** (scope, schedule, cost) and change/configuration management plans.
- It is **progressively elaborated** and **baselined** — once approved, changes go through change control.
- Distinction students must keep: *project management plan* (how we'll manage) vs. *project documents* (risk register, issue log, stakeholder register, etc. — working artifacts, not part of the baselined plan).

### 10. Integrated change control
- **Why "always say yes" fails:** unmanaged change = scope creep = the schedule and budget quietly break; quality absorbs the difference.
- **Why "always say no" fails:** legitimate, valuable change gets blocked; the product ships wrong; stakeholders route around you.
- The process:
  1. Change requested (anyone) → logged in a change log.
  2. **Impact analysis** — effect on scope, schedule, cost, risk, quality, resources. This is the PM's craft.
  3. Decision by the **Change Control Board (CCB)** — who's on it and their authority is defined in advance. Small changes may be pre-delegated to the PM under a threshold.
  4. If approved: **update the baselines and the plan**, communicate, execute. If rejected: record why.
  5. Never implement an approved change without updating the baseline — otherwise you're measuring against a plan that no longer exists.
- Configuration management vs. change control: configuration management controls *the product's* versions/specs; change control governs *changes to baselines*. Related, not identical.

### 11. Kickoff
- Purpose: shared understanding, visible sponsor commitment, team and stakeholder alignment on goals, roles, communication norms, and the near-term plan.
- Outputs: everyone knows the objective, the PM's authority is publicly acknowledged, the next 2–4 weeks are clear.

### 12. Assignment 1 walk-through
- Deliverable: a business case (with at least three options and a payback + simple NPV) **and** a project charter for Summit Outdoors, using the case packet.
- Rubric is in the assignment file; highlight the "measurable objectives" and "options include do-nothing" criteria now so nobody loses points there.

---

## Worked example (do on the board)

**NPV, small and by hand.** A project costs **$500K** now (period 0). It returns **$180K, $220K, $260K** at the ends of years 1, 2, 3. Discount rate **10%**.

| t | Cash flow | Discount factor 1/(1.1)^t | Present value |
|---|---:|---:|---:|
| 0 | −500,000 | 1.000 | −500,000 |
| 1 | 180,000 | 0.9091 | 163,636 |
| 2 | 220,000 | 0.8264 | 181,818 |
| 3 | 260,000 | 0.7513 | 195,342 |
| | | **NPV** | **+40,796** |

Interpretation: NPV ≈ **+$40.8K > 0**, so the project clears a 10% required return — accept on financial grounds. Then ask: how solid are those inflows, and who is accountable for realizing them?

Quick payback check (undiscounted): cumulative is −500 → −320 (yr1) → −100 (yr2) → +160 (yr3). Payback ≈ **2 + 100/260 ≈ 2.4 years.**

---

## In-class exercise (15 min, graded as in-class engagement)

Give each group a one-line change request against Summit (samples: "add Apple Pay to the in-store POS," "support a second language in the e-commerce UI," "the CFO wants the data warehouse to also feed the year-end audit," "a store manager wants a custom receipt logo per region"). Each group produces, in 10 minutes, a mini impact analysis:
- Effect on scope, schedule, cost, risk, quality (qualitative is fine).
- Recommend: approve / approve with conditions / defer to phase 2 / reject — with one sentence of rationale.
- Who should decide — PM under threshold, or the CCB?

Debrief two groups. Emphasize: the recommendation is only as good as the impact analysis behind it.

---

## Discussion prompts

- **(Graded Canvas post #3, due before Week 4.)** Businesses often fund projects on optimistic benefit estimates that no one is later held to. In ~200 words: propose one concrete practice that would make benefit estimates in a business case more honest or more accountable. Reply to one classmate.
- In class: "Who should own the business case — the sponsor, a business analyst, or the PM? What goes wrong with each choice?"
- In class: "A charter is supposed to be high-level. What's the cost of a charter that's too vague? Too detailed?"

---

## Key terms
integration management · portfolio selection · weighted scoring model · business case · do-nothing option · payback period · time value of money · discount rate · present value · net present value (NPV) · return on investment (ROI) · internal rate of return (IRR) · project charter · sponsor · project manager authority · assumption · constraint · measurable success criteria · project management plan · subsidiary plans · scope/schedule/cost baseline · project documents · integrated change control · change request · impact analysis · change control board (CCB) · configuration management · kickoff meeting

## Common misconceptions to preempt
- *"The PM writes the business case."* Usually the sponsor or a BA does; the PM must read, pressure-test, and defend it.
- *"NPV > 0 means the project is a good idea."* It means it clears the discount-rate hurdle *if the cash-flow estimates hold.* The estimates are the weak link.
- *"The charter is where scope gets defined."* No — the charter is high-level authorization; detailed scope is Week 4 planning.
- *"Change control means resisting change."* It means *evaluating* change and updating the baseline when change is accepted. The failure mode is unrecorded change, in either direction.
- *"Once the plan is approved, it's fixed."* It's baselined, not frozen — it changes through a controlled process, and the baseline moves with approved changes.

## Looking ahead
Week 4 is scope: turning the charter's high-level scope into a defensible scope statement and a work breakdown structure — the backbone every later plan (schedule, budget, risk) is built on. Lab 01 (WBS Builder & Validator) is assigned; Assignment 2 (Scope Statement & WBS) follows in Week 5.
