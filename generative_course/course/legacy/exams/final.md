# Final Exam

**IST 420: Systems Analysis and Design**

| | |
|---|---|
| **Administered** | Finals week |
| **Time** | 110 minutes |
| **Points** | 100 |
| **Coverage** | Cumulative. ~35% Weeks 1–7, ~65% Weeks 8–14 (build/buy/outsource, architecture, data layer, UI design, testing, installation/conversion). |
| **Allowed** | Two double-sided pages of notes. No phones, laptops, or smartwatches. Bring your annotated case-packet notes. |
| **Format** | Section I MC/short answer (30) · Section II applied problems (30) · Section III short essay — 2 of 3 (20) · Section IV integrative scenario (20) |

Show your work on Section II. Round calculations as specified per item.

---

## Section I — Multiple Choice & Short Answer (30 points)

*Q1–16 multiple choice, 1.5 pts each (24 pts). Q17–18 short answer, 3 pts each (6 pts).*

**1.** A key strength of custom-build over packaged software is:
- A. It's always fastest
- B. Exact fit to requirements and full roadmap control
- C. No analysis effort is required
- D. The vendor handles all support

**2.** An RFP (request for proposal) is:
- A. A casual chat with one vendor
- B. A packaged product's user manual
- C. A formal document with requirements/constraints/evaluation criteria sent to candidate vendors
- D. A use-case description

**3.** Coupling measures:
- A. How strongly one module depends on another
- B. How well a module's own elements relate to one purpose
- C. The number of classes in a system
- D. Pattern count

**4.** Cohesion measures:
- A. Inter-module dependency
- B. Deployment tier count
- C. Foreign key count
- D. How well a module's own elements relate to a single, well-defined purpose

**5.** Connascence classifies:
- A. Lines of code
- B. What kind of dependency exists and how risky it is to change
- C. Database normalization level
- D. UML diagram types only

**6.** The Observer pattern is the right fit when:
- A. Interchangeable algorithms must be selected at runtime
- B. Object creation logic needs centralizing
- C. One object's state change must automatically notify multiple independent dependents, without it knowing who they are
- D. You need a strictly layered architecture

**7.** The data access layer (DAL) exists primarily to:
- A. Give business logic a stable interface to data instead of scattering raw SQL through the codebase
- B. Replace the database
- C. Render the user interface
- D. Generate UML diagrams

**8.** An ORM (object-relational mapping tool):
- A. Removes the need to design a schema
- B. Is a UML diagram type
- C. Only works with NoSQL
- D. Automates translating between object operations and the SQL needed to persist them

**9.** 3NF specifically adds, beyond 2NF:
- A. Every column is atomic
- B. Every non-key column depends on the whole primary key
- C. No non-key column depends on another non-key column
- D. Every table needs exactly one foreign key

**10.** "Recognition over recall" means:
- A. The interface should show available options rather than require the user to remember and type something
- B. Users should memorize codes to type manually
- C. Every screen should look different
- D. Error messages should be memorized

**11.** Acceptance testing is distinguished by:
- A. Developers testing their own code in isolation
- B. Testing one function with no dependencies
- C. Happening before any code exists
- D. The customer/business verifying the system solves the chartered problem

**12.** A defect report must include:
- A. Only a general description
- B. Reproducible steps, expected result, actual result, environment/version
- C. The fixing developer's name only
- D. Severity only, no steps

**13.** Parallel conversion means:
- A. Running old and new systems simultaneously, cross-checking, before retiring the old one
- B. Switching off the old system the instant the new one goes live
- C. Converting one location fully before any others
- D. Converting one function at a time only

**14.** Pilot conversion is especially well suited to Pulse because:
- A. Pulse has only one location
- B. It requires no training
- C. Pulse already has four (soon five) naturally separate instances of the same operation to convert one at a time
- D. It is always the cheapest option regardless of context

**15.** Social informatics is concerned with:
- A. Marketing strategy
- B. Database schema design
- C. UML notation standards
- D. How information systems and their social context shape each other — adoption is not purely a technical outcome

**16.** Which statement about the whole-semester arc is correct?
- A. Later artifacts (schema, test cases, training plans) directly consume earlier ones (class diagram, use cases, conversion strategy)
- B. Each week's artifact is independent of the others
- C. Only the final exam's content matters; weekly artifacts are disconnected practice
- D. The SDLC phases apply only to custom-built systems

**17. (Short answer, 3 pts.)** Define connascence and give one example each of a static and a dynamic connascence risk.

**18. (Short answer, 3 pts.)** Explain why "every alternate flow in a use case must produce a state-machine transition" is false, using the reasoning from Week 7.

---

## Section II — Applied Problems (30 points)

### Problem A — Weighted alternative matrix (10 points)

| Requirement (weight) | Packaged X | Packaged Y | Custom-Build |
|---|---:|---:|---:|
| Real-time equipment tracking (3) | 0 | 1 | 3 |
| Cross-studio reporting (2) | 2 | 3 | 3 |
| Meets the 8-month deadline (3) | 3 | 3 | 1 |
| Front-desk check-in speed (2) | 3 | 2 | 3 |

**A1 (6).** Compute the weighted total score for each of the three options.
**A2 (2).** Which option wins on score alone?
**A3 (2).** Name one risk the matrix score doesn't fully capture for the winning option, and why it matters.

### Problem B — Coupling and cohesion (10 points)

| Module | Depends on (Ce) | Depended on by (Ca) |
|---|---:|---:|
| PaymentAdapter | 1 | 3 |
| WaitlistEngine | 2 | 1 |

**B1 (4).** Compute instability (I = Ce/(Ca+Ce)) for both modules.
**B2 (3).** `PaymentAdapter` wraps the external payment gateway integration. Explain why its Ca value is architecturally worth flagging.
**B3 (3).** A class `NotificationDispatcher` has three operations: `sendBookingConfirmation()` and `sendWaitlistPromotion()` (both use `memberEmail` and `bookingId`), and `generateMonthlyInvoicePDF()` (uses `memberBillingAddress` and `invoiceTotal`, sharing no attributes with the other two). Is this class cohesive? State your conclusion and one specific refactor.

### Problem C — Normalization (10 points)

A draft table: `equipment(id, name, status, studio_name, studio_address, last_maintenance_description)`.

**C1 (5).** Identify the normalization problem and name which normal form's spirit it violates.
**C2 (5).** Propose the corrected table design (which columns move where, and what foreign key(s) result).

---

## Section III — Short Essay (20 points; answer TWO of three, 10 each)

Mark which two you are answering. 200–300 words each.

**S1 — Test design.** For UC-04-style use case "Book a Class" (main flow: book with available capacity; alternate 2a: class full → waitlist; alternate 2b: inactive membership → no booking created), write three test cases (setup/action/expected result) and explain why each testing *level* (unit, integration, system, or acceptance) is or isn't the right level for verifying each one.

**S2 — Interface design under constraint.** Pulse's studio Wi-Fi is unreliable. Explain three interface-design principles from Week 12 you would apply differently for the front-desk console versus a typical always-connected consumer app, and why the connectivity constraint changes each one.

**S3 — Conversion strategy trade-offs.** Explain why "one conversion strategy for the whole system" is usually the wrong frame, using Pulse's billing versus booking pieces as your example, and state the risk-allocation principle behind choosing differently for each.

---

## Section IV — Integrative Scenario (20 points)

**The Design Review.** Pulse's PBMS project has completed analysis and is partway through design. A design-review meeting surfaces these findings:

- The design strategy (Week 9) landed on a **hybrid**: buy/configure a packaged booking-and-membership platform ("StudioFlow") and custom-build the equipment-tracking module.
- Integration testing against StudioFlow's **payment-gateway sandbox** reveals the production API differs in ways that will need an estimated **3 extra weeks** of adapter rework.
- A **Wi-Fi field test** at two studios (Harbor, Eastgate) shows connectivity drops averaging **4 times/day** — longer and more frequent than the architecture (Week 10) assumed; the front-desk offline-tolerance design needs to be more robust than originally scoped.
- An **instructor focus group** reacting to a booking-app prototype strongly wants to keep a **personal-roster view** feature that was never in the original use-case model — a genuinely new/changed request, not something you simply missed.
- **Studio managers** now want a **daily** (not monthly) utilization digest — grown since Assignment 2.
- The deadline (Month 8) is unchanged. If every new ask is accommodated as scoped, the project projects **~$22,000 over** the $310,000 ceiling.

**Answer all four parts.**

**IV‑1 (6).** Make a design-review recommendation: proceed to construction / proceed with conditions / pause design for rework. Justify against: is the architecture still valid given the Wi-Fi finding? is scope still controlled given the new asks? is the budget/schedule still credible given the payment-adapter rework? If "proceed with conditions," list **at least four** specific conditions, each with an owner.

**IV‑2 (5).** The $22,000 gap is not funded. Describe **at least three** options you would bring to the steering group, each with its change-control mechanism, and your recommendation.

**IV‑3 (5).** Identify the **two most urgent risks** going into construction given these findings, write each as cause → risk → effect, and give a specific response strategy and owner for each.

**IV‑4 (4).** Is the instructors' "personal-roster view" request in-scope, a legitimate change request, or scope creep? Explain how you'd decide, and how you'd communicate that decision to the instructor focus group so they stay engaged rather than become resistant.

---

*End of exam. Confirm your name is on every page and you've marked which two Section III essays you answered.*
