# Midterm Exam

**ETI 3XX: Technology Project Management**

| | |
|---|---|
| **Administered** | Week 8, Meeting 1 |
| **Time** | 75 minutes |
| **Points** | 100 |
| **Coverage** | Weeks 1–7 (Schwalbe Ch. 1–7, Ch. 11 not included) |
| **Allowed** | One double-sided page of handwritten or typed notes; a standalone calculator. No phones, laptops, or smartwatches. |
| **Format** | Section I multiple choice / short answer (38 pts) · Section II quantitative problems (37 pts) · Section III scenario / short essay (25 pts) |

Write your name on every page. For quantitative problems, **show your work** — a correct final number with no work earns half credit; a wrong number with correct method earns most of the credit. Round money to the nearest dollar and indices to two decimals unless told otherwise.

---

## Section I — Multiple Choice & Short Answer (38 points)

*Questions 1–14 are 2 points each (28 pts). Questions 15–16 are short answer, 5 points each (10 pts).*

**1.** A project is best defined as:
- A. Any large, complex, expensive undertaking
- B. A temporary endeavor undertaken to create a unique product, service, or result
- C. A permanent team organized around a technology
- D. A set of operational tasks with a deadline

**2.** "Progressive elaboration" means:
- A. Continuously adding new features as stakeholders request them
- B. Developing project detail in greater depth as more becomes known
- C. Escalating decisions up the management chain
- D. Increasing the budget as the project proceeds

**3.** In a **balanced matrix** organization, project-manager authority is best described as:
- A. None — functional managers control everything
- B. Total — the team reports solely to the PM
- C. Shared — genuine negotiation between the PM and functional managers
- D. Limited to budget decisions only

**4.** Which is the correct order of the five process groups as they *begin*?
- A. Planning, Initiating, Executing, Closing, Monitoring & Controlling
- B. Initiating, Planning, Executing, Monitoring & Controlling, Closing
- C. Initiating, Executing, Planning, Closing, Monitoring & Controlling
- D. Planning, Executing, Monitoring & Controlling, Initiating, Closing

**5.** The project charter's main purpose is to:
- A. Provide a detailed work breakdown structure
- B. Formally authorize the project and give the PM authority to apply resources
- C. Record the daily status of the project
- D. List every project risk with a response plan

**6.** A business case should always include, among its options, a:
- A. Fixed-price contract
- B. Do-nothing / minimal option
- C. Cloud-hosting option
- D. Change control board

**7.** NPV is preferred to simple payback period because NPV:
- A. Requires no discount rate
- B. Accounts for the time value of money and the full analysis horizon
- C. Is always positive for good projects
- D. Ignores cash flows after breakeven

**8.** Which is a **measurable** objective suitable for a charter?
- A. "Improve the customer checkout experience"
- B. "Deliver a reliable, modern POS"
- C. "Achieve median transaction time ≤ 45 seconds within 60 days of a store's go-live"
- D. "Make stakeholders happy"

**9.** The scope baseline consists of:
- A. The charter and the business case
- B. The approved scope statement, the WBS, and the WBS dictionary
- C. The schedule baseline and the cost baseline
- D. The requirements traceability matrix only

**10.** The **100% rule** for a WBS means:
- A. Every work package is exactly 100 hours
- B. The children of each element together represent all — and only — the work of that element
- C. 100% of the team must sign off on the WBS
- D. The WBS must be 100% complete before planning starts

**11.** "Gold plating" is:
- A. Uncontrolled expansion of scope requested by stakeholders
- B. The team adding features that were never requested
- C. Formal customer acceptance of deliverables
- D. A schedule-compression technique

**12.** On a schedule network, an activity's **total float** is:
- A. LS − ES (time it can slip without delaying the project finish)
- B. The number of resources assigned
- C. The difference between its optimistic and pessimistic estimates
- D. Always zero for the first activity

**13.** Crashing shortens a project only when applied to an activity that is:
- A. The most expensive in the plan
- B. On the critical path and effort-driven
- C. The one with the most total float
- D. Performed by an external vendor

**14.** If CPI = 0.90 and SPI = 1.05, the project is:
- A. Over budget and behind schedule
- B. Over budget but ahead of schedule
- C. Under budget and ahead of schedule
- D. Exactly on plan

**15. (Short answer, 5 pts.)** In two or three sentences, explain the difference between the **project life cycle**, the **systems development life cycle (SDLC)**, and the **product life cycle**, with one example of each from an IT context.

**16. (Short answer, 5 pts.)** A store manager emails you a "small" new requirement. Describe the steps of **integrated change control** you would follow, and explain why both "always say yes" and "always say no" are wrong.

---

## Section II — Quantitative Problems (37 points)

### Problem A — Financial justification (9 points)

A technology project requires **$300,000** now (period 0). It returns net cash flows of **$90,000**, **$140,000**, and **$160,000** at the end of years 1, 2, and 3. The discount rate is **10%**.

**A1 (3).** Compute the **simple (undiscounted) payback period** to one decimal place.
**A2 (5).** Compute the **NPV** at 10%. Show the discounted cash flow for each year.
**A3 (1).** State whether the NPV supports proceeding, and why.

### Problem B — Critical path method (16 points)

All dependencies are Finish-to-Start. Durations in working days. Day 1 is the first working day; `EF = ES + Duration − 1`.

| Activity | Duration | Predecessors |
|---|---:|---|
| A | 6 | — |
| B | 8 | A |
| C | 5 | A |
| D | 9 | B, C |
| E | 4 | C |
| F | 3 | D, E |

**B1 (8).** Compute ES, EF, LS, LF, and total float for every activity (table).
**B2 (4).** State the **critical path** and the **project duration**.
**B3 (4).** Activity **C** slips by 3 days (now 8). Does the project finish date move? By how much? Explain using float.

### Problem C — Earned Value Management (12 points)

Status date: end of Month 5. **BAC = $900,000.**
`PV = $400,000` · `EV = $340,000` · `AC = $400,000`

**C1 (6).** Compute **CV, SV, CPI, SPI**.
**C2 (4).** Compute **EAC assuming CPI continues** and **VAC**.
**C3 (2).** Compute **TCPI to hit BAC** and state in one sentence whether hitting BAC is credible.

---

## Section III — Scenario / Short Essay (25 points)

Answer **two** of the following three. Each is worth 12.5 points. Clearly mark which two you are answering. Aim for 200–300 words each.

**S1. Life-cycle choice.** Summit Outdoors must (a) roll out new POS hardware and software to 120 stores and (b) build a new customer-facing e-commerce site. Recommend a delivery approach (predictive, Agile, or hybrid) for **each**, and justify each choice against at least three factors (requirements stability, value of partial delivery, customer availability, regulatory constraint, cost of change). Explain why one program can legitimately run two different approaches.

**S2. Charter quality.** You are handed a draft charter whose objectives read: "modernize the POS," "keep costs reasonable," and "satisfy the stores." Rewrite each as a measurable objective, and explain what specific problems a vague charter causes later in scope, schedule, and change control.

**S3. EVM narrative.** A workstream reports CPI 0.82 and SPI 0.88 at the one-third mark, against a hard external go-live date. Write the status narrative you would give the steering committee: what the numbers mean, whether the original budget is still credible, how the schedule pressure and the cost pressure interact, and what you recommend.

---

*End of exam. Check that your name is on every page and that your work is shown for Section II.*
