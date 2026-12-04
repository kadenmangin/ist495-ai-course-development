---
week: 8
lecture: b
title: Design strategy in depth and design-model review workshop
status: gap-filled
minutes: 60
objectives: CO-7, CO-8
---

## Overview

Lecture 8A described three ways to obtain a system: build it, buy it or hire someone to build it. This lecture makes that choice for Pulse Fitness the way an analyst has to defend it, to a sponsor who holds a fixed date and a fixed budget. The method has three moves. First, split the Pulse Booking and Membership System (PBMS) into components, because the best source for a booking engine need not be the best source for equipment tracking. Second, apply the hard constraints as pass or fail screens, score only the survivors on a weighted comparison that uses three-year cost, and test how far the weights must move before the winner changes. Third, write the result as a decision record that lists what must be verified before any contract is signed. The second half of the lecture turns to the design-model review workshop, the structured meeting in which a team checks a design against the strategy and against the Week 8A criteria before construction starts. An interactive decision tool lets you change weights and vendor results and watch the plan hold or break, and every cost, month and score that does not come from the case packet is an illustrative assumption made for the exercise.

## Why it matters

The strategy decision is one of the most expensive choices on the project, and it is made while the facts are still soft. At Pulse it falls around Month 4 of an eight-month schedule, with a one-time budget of $310,000, and the vendors who answer the request for proposals are people with something to sell. An analyst who cannot separate a deal-breaker from a preference, or who accepts a demonstration the vendor controlled, will recommend whatever scored best on the day. The review workshop matters for the mirror-image reason. Once a strategy is chosen, the design models must match it, and the cheapest moment to find a model that contradicts the decision, the layers or another model is before anyone builds from it. Both skills are daily work for a systems analyst: bring a defended recommendation to the steering group, then run the meeting that finds what is wrong with the design before it becomes code.

## Learning objectives

- Separate the hard constraints of a Pulse Fitness component from its weighted criteria, and apply the pass or fail screens before any scoring. (CO-7)
- Build a weighted comparison that uses three-year cost, compute each option's score, and test how far a weight must move before the winner changes. (CO-7)
- Compare custom, packaged and outsourced delivery for a component, naming the cost, the risk and the obligation each places on Pulse, including vendor management. (CO-7)
- Write a strategy decision record for a hybrid plan, with the conditions to verify before a contract is signed. (CO-7)
- Run a design-model review: assign the four roles, apply the six-part checklist, and log findings with a severity and a verdict. (CO-8)

## Key terms

- **Hard constraint**: A condition an option must meet to be acceptable at all, such as a fixed go-live date; it is tested pass or fail and never traded against other criteria.
- **Screen**: The pass or fail test that applies one hard constraint to each option; an option that fails any screen is removed before scoring.
- **Weighted comparison**: A table that scores each surviving option from 1 to 5 on several criteria, multiplies each score by the criterion's weight, and divides by the total weight to give a score out of 5.
- **Compensatory scoring**: The property of a weighted sum that a high score on one criterion can make up for a low score on another, which is why untradeable conditions must be screens and not weights.
- **Sensitivity analysis**: Re-running a comparison with changed weights or scores to see how far an input must move before the winner changes.
- **Total cost of ownership (TCO)**: The one-time cost plus the recurring costs over a stated period; this lecture uses three years.
- **Fit and gap analysis**: Comparing each requirement with what a packaged product does out of the box, marking it fit, partial or gap, and deciding how each gap will be closed.
- **Hybrid strategy**: Using different strategies for different components of one system, such as a bought platform with custom modules.
- **Seam**: The boundary between two components that come from different sources, where data must cross; the interface at the seam decides whether a hybrid plan works.
- **Strategy decision record**: A short document stating the decision, the options considered, the screens and scores, the assumptions, the conditions to verify and the triggers to revisit it.
- **Design-model review**: A structured meeting at which reviewers check design models against a checklist and log findings before construction begins.
- **Finding**: One recorded defect, question or risk from a review, with its location, the check that caught it, a severity and an owner.

## Decide by component, not by system

Corporate has not yet decided between custom, packaged and outsourced delivery. The case packet says so directly and assigns the decision to Week 8, with the timeline putting it in Month 4. By then the analysis models exist, the steering group is the four studio managers and the corporate operations lead under the sponsor, Renee Okafor, and two kinds of candidate vendors have come forward: packaged-software vendors and outsourcing firms. Neither kind is neutral. A vendor's job is to make its option look like the answer, so the analyst's job is to turn each claim into something that can be tested.

A strategy choice is also a design choice, because it decides what design work is left. Under custom delivery, all of Weeks 9 to 14 applies to the whole system. Under a packaged product, the problem-domain classes are the vendor's, and your design work moves to configuration, integration, data conversion and the places where the product does not fit. Under outsourcing, the design work becomes a specification and a contract interface. You cannot plan the rest of the design until the strategy is settled.

Do not decide for the whole system at once. The partitions from Lecture 8A show that PBMS is several units with different characters, and the right source for each may differ.

| Component | What it holds | Character of the need | Size and risk |
|---|---|---|---|
| Booking, waitlist and membership | Member, Membership, ClassSession, Booking, the member app and the front-desk console | Common to many studios, but with Pulse's own rules (Elite members first on the waitlist) | Large, member-facing, tied to the Month 8 date |
| Equipment tracking | Equipment, MaintenanceRecord, status and cross-studio view | Specific: log an issue in under two minutes and let any manager see every studio | Small and well understood |
| Cross-studio reporting | Fill rates, no-show rates and equipment downtime for corporate | Specific: it uses Pulse's own definitions, and it needs data from the other two | Small, but depends on both |

The payment gateway is not on the list. The case packet keeps it and requires PBMS to integrate with it, so there is nothing to choose.

One phrase needs care. The case packet describes a single integrated system, and integrated is a property of the data, not of the purchase order. If the booking platform and an equipment module read the same member and studio records, the staff retype nothing and the system is integrated even though two sources made it. That is exactly the failure Pulse lives with today: three tools that do not share a record. A hybrid plan succeeds only if the record is shared, and the point where it is shared is called the seam, which we return to below.

One more assumption deserves to be visible. The case packet lists the corporate team as the owner, two operations staff and a bookkeeper, with no software developers. So custom delivery at Pulse means a project team that Pulse assembles and directs, for example the analyst working with contract developers. Pulse keeps the design authority and owns the code. That differs from outsourcing, where, as Lecture 8A said, decision making moves toward the vendor. This lecture treats the project team as an assumption of the exercise, and notes that it is a gap in the case packet.

{{svg: w08b-screen-then-score.svg | Left-to-right flow for the booking core. Three options enter three pass or fail screens. Custom build and outsourced fail the deadline and are never scored. Packaged continues to a weighted score and then a recommendation with conditions. A note says to go back to the sponsor if every option fails. | The decision flow used in this lecture: screens first, scores second, then a recommendation with the conditions to verify. Months are illustrative.}}

## Hard constraints first: screening the options

A hard constraint is a condition that an option must meet to be acceptable at all. Because it cannot be traded for something else, it is applied as a screen: a pass or fail test that runs before any score is computed. The case packet gives Pulse its constraints in plain words.

| Constraint | Where it comes from | How an option is screened |
|---|---|---|
| Live at all four studios by Month 8 | The date does not move; ClassSpot's small-business tier ends | Months from the Month 4 decision to go-live must be four or fewer |
| No lost active bookings at go-live | Conversion must be phased or parallel | The option can import ClassSpot bookings and run beside it during cutover |
| Existing payment gateway stays | PBMS integrates with it and does not replace it | The option has an interface to the gateway |
| A fifth studio without a redesign | Northside opens in about ten months | Adding a studio is configuration or data, with a method and a price in writing |
| Elite members first on the waitlist | The Elite tier carries a priority waitlist, and FR-03 is the functional requirement (FR) to promote the next member in line | Demonstrated from a script, not from a brochure |
| One-time cost within the ceiling | $310,000 total, with a core build-or-license line of $140,000 in the indicative cost table | The sum of the chosen options must fit; checked on the whole plan |

The time screen is arithmetic from the timeline. The decision falls in Month 4, construction and testing take Months 5 to 7, and installation and conversion finish in Month 8. That leaves four months from decision to go-live at every studio. In this exercise we assume a custom build of the whole booking core needs seven months after the decision and an outsourced build needs five, so both fail. A configured package needing three months passes. Those month counts are illustrative, but the method is not: an option's schedule is compared with the window the sponsor has, and an option that does not fit is removed.

A note on scope, because it affects what you ask the sponsor. The case packet binds the booking system to the ClassSpot date. Equipment tracking and reporting are part of the project plan for Month 8, but the sunset itself does not force them. The decision tool applies the Month 8 screen to every component because the indicative timeline schedules all of PBMS through Month 8. Whether equipment tracking could move to a second phase is one of the questions you could bring to the sponsor, and a good analyst asks it before treating the date as unmovable for everything.

Some screens can be tested on paper, such as the months. Others need evidence, and a vendor's claim is not evidence. A demonstration that you script is. Your analysis models are the script: take the Booking state machine and ask the vendor to put a booking through Requested, Waitlisted and Confirmed on spotOpened, with an Elite member and a Premium member waiting, and show who is promoted first. A demonstration that the vendor scripts is a sales presentation.

### Why screens come before scores

A weighted sum is compensatory, which means strong scores on some criteria can buy back a failure on another. Suppose Pulse compares two options with weights of 5 for fit, 4 for cost and 3 for speed. Option Q scores 5 on fit, 5 on cost and 1 on speed, and Option P scores 3, 4 and 5. Q totals 25 plus 20 plus 3, which is 48, and over the weight total of 12 that is 4.00. P totals 15 plus 16 plus 15, which is 46, or 3.83. Q wins, even though a score of 1 on speed means it misses the date by a wide margin.

The tempting repair is to raise the weight on speed until P wins. With a weight of 6 on speed, Q is 51 over 15, or 3.40, and P is 61 over 15, or 4.07. That works, but notice what happened: the weights were adjusted after the result was known, so they no longer express what the sponsor values, and a different option with different scores could still sneak past. A date that cannot move is not a matter of weight. It is a screen, and Q never reaches the scoring table.

If every option fails a screen, the analyst does not pick the least bad failure. The analyst returns to the sponsor with the failed screens and asks which constraint can change, and what changing it would cost.

## Weighted comparison, lifetime cost and sensitivity

Only the survivors are scored. Five criteria are enough for Pulse, each scored from 1 to 5 with a high score always meaning good for Pulse.

- **Fit to requirements**: 5 means the models are met as written, 3 means most are met with configuration and a workaround or two, 1 means major gaps.
- **Speed to go-live**: how much slack the option leaves inside the window. The deadline is already a screen, so this criterion rewards margin and does not count the date twice.
- **Cost over three years**: the TCO, scored so that cheaper is higher.
- **Delivery risk**: 5 means a well-understood piece of work with proven delivery, 1 means unproven, large or dependent on people Pulse does not have.
- **Ease of keeping it running**: 5 means the vendor carries most of the upkeep, 1 means Pulse carries all of it.

The sponsor sets the weights before anyone scores, from 1 (matters little) to 10 (matters most), so that nobody can tune them toward a favorite. The score is the sum of weight times score, divided by the sum of the weights, which gives a number out of 5.

### Cost belongs on two axes

The case packet keeps the one-time budget separate from the operating line: hosting and subscription costs are outside the $310,000 ceiling. That separation means a subscription can look free to the project budget and still cost the company. So Pulse uses the one-time cost for the budget screen on the whole plan, and the three-year total, one-time plus three years of recurring cost, for scoring. All figures below are illustrative assumptions, in thousands of dollars.

| Component and option | One-time | Per year | Three-year total | Months after decision |
|---|---:|---:|---:|---:|
| Booking core: custom | 190 | 30 | 280 | 7 |
| Booking core: packaged | 70 | 36 | 178 | 3 |
| Booking core: outsourced | 150 | 28 | 234 | 5 |
| Equipment tracking: custom | 40 | 6 | 58 | 3 |
| Equipment tracking: packaged tool | 30 | 12 | 66 | 2 |
| Equipment tracking: outsourced | 55 | 8 | 79 | 4 |
| Reporting: custom | 22 | 5 | 37 | 3 |
| Reporting: packaged tool | 18 | 10 | 48 | 2 |
| Reporting: outsourced | 40 | 8 | 64 | 4 |

Read the equipment rows. The packaged tool is cheaper to start, 30 against 40, and more expensive over three years, 66 against 58, because a subscription recurs while a small custom module costs only its hosting and a maintenance retainer. The ordering flips with the horizon, and Pulse expects to run this system for much longer than three years.

### Scoring the equipment component

With the screens passed, the equipment options are scored with illustrative weights of 5 for fit, 3 for speed, 4 for cost, 3 for risk and 2 for upkeep, which total 17.

| Criterion | Weight | Custom | Packaged tool | Outsourced |
|---|---:|---:|---:|---:|
| Fit | 5 | 5 | 3 | 4 |
| Speed | 3 | 3 | 5 | 3 |
| Cost over three years | 4 | 4 | 3 | 2 |
| Delivery risk | 3 | 4 | 3 | 3 |
| Ease of keeping it running | 2 | 2 | 4 | 3 |
| **Weighted sum (out of 85)** | 17 | 66 | 59 | 52 |
| **Score out of 5** | | **3.88** | **3.47** | **3.06** |

Custom wins by 0.41. The next question is how much that margin is worth, and answering it is sensitivity analysis. Moving weights first: the winner changes only if the weight on fit falls from 5 to 1, or the weight on speed rises from 3 to 7, or the weight on upkeep rises from 2 to 6. Each takes a four-point move, so the ranking is reasonably steady against disagreement about weights. Moving a score next: custom's delivery risk of 4 rests on the assumption that Pulse can staff a small build. If that score falls to 2, custom totals 60 over 17, which is 3.53, against 3.47 for the packaged tool. The recommendation survives, but only just, and that is the finding to report. The weights rarely break a decision. An assumption does, and the analyst's job is to name which one.

## What each strategy means for Pulse

The comparison hides what each option asks of Pulse. This section reads the three strategies of Lecture 8A against the case.

### Custom delivery

Custom delivery gives Pulse exactness. Instructors worry that a new system will disrupt their regulars, and a custom system can encode the exact priority rules Pulse wants. It also puts everything on Pulse: the design, the defects, the upgrades and the people who understand the code. With no developers on staff, the team Pulse assembles disbands after go-live, and someone must still be able to change the module in year two. That is why the decision record must name an owner and an operating-budget line for upkeep. Custom delivery is the longest road, so it fails the Month 8 screen for the booking core. It suits small, specific modules where the need is unusual and the work is well understood.

### Packaged software

A package gives Pulse speed and a lower starting price, and it asks Pulse to adapt. The three ideas from Lecture 8A all apply. Configuration is safe, because it uses the vendor's own settings. A workaround is a small program Pulse writes to cover a gap, and it must be maintained as the product changes. Legacy integration is the hard part: ClassSpot's booking history has to be converted, and the platform has to take over what ClassSpot and FitBill do today, with card processing still handled by the existing gateway.

Two risks deserve a name. The first is the vendor's future. Pulse is running this project because ClassSpot discontinued its small-business tier, so Pulse has already lived the main risk of packaged software, which is depending on someone else's roadmap. The defense is in the contract: written notice before support ends, price protection for added studios, and the right to export the data in a usable format at exit. Dependence on a vendor that is costly to leave is called lock-in.

The second is fit. Fit and gap analysis does the work: list each requirement and mark it fit, partial or gap against what the product does, then decide how each gap closes. A gap can be closed by configuration, by a workaround, by changing Pulse's process, or by dropping the requirement. At Pulse the Elite waitlist order is the likely partial fit, and the in-house add-on that would close it is a workaround. In the decision tool, the workaround costs 25 more up front and one more month, and it pushes the plan over its budget line.

Under a package the analysis models do not disappear. They become the yardstick: the use cases and the Booking state machine are the script for the demonstration, and the class model becomes a map of Pulse's concepts onto the product's own data model.

### Outsourcing

Outsourcing gives Pulse a contract in place of code. The firm might build custom software or configure a package, so outsourcing is a way of delivering either of the other two. What changes is who holds the design decisions. The firm's team sits at the greatest distance from Pulse, so the agreement between them must be as explicit as possible, which is the connascence lesson of Lecture 8A applied to people.

The money has two shapes. A fixed price for a defined scope gives predictability, and every change to the scope is priced as an extra, so the vendor builds risk into the price and the requirements must be firm. A variable price (time and materials) bends to change but leaves the total open. The usual compromise is a fixed baseline with a capped variable allowance for changes. Vendor management matters as much as the price: a named contact on each side, regular demonstrations, acceptance tests taken from the analysis models, and a clear answer to who holds the code, the documents and the data when the engagement ends. In the exercise numbers, an outsourced booking core needs five months, so it fails the date screen, and for the small modules the added relationship costs more than it buys.

| | Custom | Packaged | Outsourced |
|---|---|---|---|
| What Pulse controls | Everything | Configuration and the interfaces | The specification and the contract |
| Speed | Slowest | Fastest | Between, and depends on the firm |
| Cost shape | High one-time, modest upkeep | Low one-time, recurring subscription | Mixed, with a fixed baseline and variable changes |
| Who carries delivery risk | Pulse | The vendor for the product, Pulse for the fit | Shared by the contract terms |
| What Pulse must be good at | Building and maintaining software | Testing claims and managing a vendor | Writing precise requirements and managing a vendor |

## The hybrid recommendation and the decision record

Try the tool before reading the recommendation. Pick a component, set the weights, then change the vendor demonstration results and watch what happens to the plan.

{{widget: strategy-decision | Choose a Pulse Fitness component, set five weights, and toggle three vendor demonstration results. The tool applies the screens, ranks the survivors, reports how far a weight must move to change the winner, and totals the plan against the one-time line.}}

With the default weights and every demonstration passing, the tool arrives at a hybrid plan: buy the platform for booking, waitlist and membership, and build the equipment tracking and reporting modules on the platform's shared records.

{{svg: w08b-pulse-hybrid-plan.svg | UML component-style diagram. A packaged booking, waitlist and membership platform exposes a PlatformData interface. Two custom modules, reporting and equipment tracking, depend on that interface, and reporting also depends on equipment for downtime. The platform depends on the existing payment gateway. ClassSpot and FitBill send migrated data to the platform and the paper binder sends records to the equipment module. | The hybrid plan. Shading shows each component's source, dashed arrows show dependencies, and the seam rule is stated under the diagram.}}

The plan in numbers: one-time cost of 70 plus 40 plus 22, which is 132, against the 140 core line, leaving 8 to spare. The longest road is three months after the decision. The three-year total is 178 plus 58 plus 37, which is 273. The bought platform depends on no custom module, which is the healthy direction under the Week 8A rule that dependencies point toward the stable side.

### What the hybrid commits Pulse to

A hybrid is only as strong as its seam. The recommendation is conditional on three results from the scripted vendor demonstration and written terms, each of which you can toggle in the tool.

1. **The Elite waitlist order works as scripted.** If it does not, the booking core has no option left, because custom and outsourced already failed the date. Add the workaround and the core passes at 95 one-time and four months, but the plan total rises to 157, which is 17 over the line. That is now a decision for the sponsor, who might fund it from the 22 contingency line or ask a second vendor to demonstrate.
2. **Pulse's own modules can read booking, member and studio data through an interface or an export.** If they cannot, every option for equipment and reporting fails the shared-record screen, because a module with its own copy of the studio list would be a fourth disconnected tool. The hybrid does not exist until the platform exposes its data.
3. **The fifth studio has a written method and price.** Without it the packaged core fails the Northside screen, and Pulse has no way of knowing what growth costs.

These conditions are not afterthoughts. They are the screens that depend on evidence, and the decision record exists to say so.

### The strategy decision record

The record is short and has a fixed shape, so a steering group can read it in minutes and a future analyst can see why the choice was made.

| Field | Pulse Fitness entry (illustrative figures) |
|---|---|
| Decision | Hybrid: buy the booking, waitlist and membership platform; build equipment tracking and reporting as custom modules; keep the payment gateway |
| Options considered | Custom, packaged and outsourced for each of the three components |
| Screens applied | Month 8, Elite waitlist order, fifth studio, shared record, one-time line; custom and outsourced booking cores failed the date |
| Scores | Equipment 3.88, 3.47, 3.06; reporting 4.12, 3.53, 3.06 (custom, packaged, outsourced) |
| Assumptions | Pulse can staff a small build (risk score 4); month counts and costs are estimates |
| Conditions before contract | The waitlist demonstration, the data interface or export terms, and the written fifth-studio price |
| Money | 132 one-time against the 140 line; 273 over three years; recurring cost goes in the operating line |
| Ownership | A named owner and an operating-budget line for upkeep of each custom module |
| Triggers to revisit | A failed demonstration, a quote above the line, a sunset notice from the vendor, a change to the waitlist rule |

The record recommends and does not decide. The steering group decides, and the vendors who bid are interested parties whose claims the record only counts once they have been tested.

## The design-model review workshop

Once the strategy is chosen, the design models have two jobs: they must agree with each other, and they must agree with the decision. A design-model review is the structured meeting that checks both before construction starts. It sits between a casual look at a colleague's diagram and a formal audit. It is a walkthrough with a checklist, run to a few rules.

Keep the scope small. A review that tries to cover the whole design covers none of it. Take one scenario at a time, such as Cancel a Booking, and send the reviewers a package: the decision record, the package diagram, and for the scenario the use-case description, activity diagram, sequence diagram, state machine and the classes involved.

{{svg: w08b-review-workshop.svg | Five steps in a row: package, prepare, walk through, verdict, follow up. Below them are four roles, a six-part checklist of fidelity, balancing, layers, coupling and cohesion, connascence, and strategy fit, and three severity labels: major, minor and question. | The workshop at a glance: the process, the roles, the checklist and the severity scale.}}

### Roles and rules

- **Facilitator**: keeps the time and the rules, and stops arguments about fixes.
- **Presenter**: the author, who explains the models and answers questions and does not defend them.
- **Reviewers**: read beforehand with the checklist and look for defects in the models, never in the person.
- **Scribe**: writes every finding down in a log, so nothing is decided by memory.

The rules are few. Comment on the model, not the modeler. Log the finding and move on; fixes belong to the owner after the meeting. The review ends with a verdict: accept, accept with changes, or re-review.

### The six-part checklist

The checklist turns Weeks 5 to 8 into questions a reviewer can ask of any package.

| Check | The question | A Pulse defect it catches |
|---|---|---|
| Fidelity | Do the use case, activity, sequence, state and class models tell one story? | The activity lets a member cancel after class starts, but the Booking state machine allows cancelling only before class start |
| Balancing | Does every message land on an operation, and every event on a handler? | A sequence diagram sends `releaseSeat` to ClassSession, which has no such operation |
| Layers | Do dependencies point toward the problem domain, with no layer skipped? | The Booking class calls the notification gateway directly |
| Coupling and cohesion | Do the instability arrows run toward the stable side, and does each class have one purpose? | A reporting class also exports a mailing list |
| Connascence | Are the strong forms confined to short distances? | A custom module reads a vendor table by column position |
| Strategy fit | Does every component have a source, and does the model match the decision record? | The model draws a custom WaitlistService, but the record says the platform supplies the waitlist |

The last check is the one a generic review lacks. The strategy changes what you review. For a bought component you review the configuration, the interface and the fit and gap list, because the classes belong to the vendor. For a custom component you review the classes in full. For an outsourced component you review the specification and the acceptance tests, because that is the contract.

### Findings, severity and verdict

Each finding goes in a log with an identifier, a location, the check that caught it, the finding itself, a severity and a repair or owner. Three severities are enough. A **major** finding is a contradiction between models, a broken rule, or a failed screen. A **minor** finding is wording, naming or layout. A **question** is something the author must answer before anyone can judge. Any open major finding rules out a plain accept, and the facilitator verifies each major finding after the owner's fix, so the review closes the loop and does not end with a list nobody reads.

## Pulse Fitness worked example

This Pulse Fitness worked example runs the strategy decision for PBMS from end to end, then reviews the package. Figures are the illustrative ones used in the lecture and in the decision tool.

**Step 1: components and facts.** The three components are the booking core, equipment tracking and reporting. The case packet gives the facts: a Month 4 decision, a Month 8 go-live, a $310,000 ceiling with a core line of $140,000, a payment gateway to keep, a fifth studio to come and an Elite priority waitlist.

**Step 2: screens.**

| Component | Option | Months | Deadline (four allowed) | Other screens | Result |
|---|---|---:|---|---|---|
| Booking core | Custom | 7 | Fail | Not tested | Out |
| Booking core | Packaged | 3 | Pass | Waitlist and fifth studio pass if demonstrated | In, on conditions |
| Booking core | Outsourced | 5 | Fail | Not tested | Out |
| Equipment | Custom, packaged, outsourced | 3, 2, 4 | Pass | Shared record passes if the platform exposes its data | All in |
| Reporting | Custom, packaged, outsourced | 3, 2, 4 | Pass | Shared record passes if the platform exposes its data | All in |

**Step 3: scores.** The booking core has one survivor, so no weight can change it. Equipment scores 3.88 for custom, 3.47 for the packaged tool and 3.06 for outsourced. Reporting scores 4.12, 3.53 and 3.06. Custom wins both small components.

**Step 4: the plan.** Packaged core 70, custom equipment 40 and custom reporting 22 total 132 one-time, which is within the 140 line with 8 to spare. The longest road is three months after the decision, and the three-year total is 273.

**Step 5: conditions and triggers.** The record lists the waitlist demonstration, the data interface and the fifth-studio price, and it names an owner and an operating-budget line for the two custom modules.

**Step 6: review the reporting module.** The team reviews the draft reporting module and its seam. The log below is a model of what a good review produces.

| ID | Where | Check | Finding | Severity | Repair |
|---|---|---|---|---|---|
| W-1 | No-show query | Fidelity | It counts Cancelled bookings as no-shows. In the Booking state machine a booking becomes NoShow only from Confirmed, on classEnds, when the member never checked in | Major | Count bookings in the NoShow state only |
| W-2 | No-show query | Question | Which bookings form the denominator of the no-show rate? | Question | Ask the corporate operations lead and write the definition into the record |
| W-3 | Data access | Connascence | The module reads the vendor's tables and takes the status from column position 7. This is connascence of position and meaning across a vendor boundary, and an upgrade can break it silently | Major | Read through PlatformData and map to named statuses |
| W-4 | `exportMemberList()` | Cohesion | An unrelated second purpose lowers the cohesion of ReportingService | Minor | Remove it, or move it to a module someone has asked for |
| W-5 | Decision record | Strategy fit | The module is custom, but no owner and no operating-budget line exist for upkeep when the platform upgrades | Major | Name an owner and add the line |

The verdict is accept with changes. Three majors are open, so the facilitator will verify W-1, W-3 and W-5 after the fixes, and W-2 must be answered before the report is built.

## Common mistakes

- Putting a hard constraint into the weights, for example giving the deadline a weight of 5. A weighted sum is compensatory, so a strong fit can buy back a missed date. Constraints that cannot move are screens.
- Comparing only the one-time price. Subscriptions and upkeep recur, and the operating line is separate from the project ceiling, so a cheap start can be the most expensive path over three years.
- Accepting the vendor's demonstration or brochure as evidence. Script the demonstration from your own models, such as the Booking state machine with an Elite member waiting, and treat an unscripted claim as unverified.
- Choosing one strategy for the whole system by default, or treating integrated as meaning one vendor. A hybrid needs a shared record, an interface at the seam and an owner for each custom module.
- Running a review with no scope, no checklist or no roles, or letting it turn into a rewrite in the room. Log the finding, assign it, and check that the models match the strategy as well as each other.

## Check yourself

{{check
q: A packaged product has the highest weighted score of all options, but it needs five months after the decision and the date allows four. What should the analyst do?
a: Raise the weight on speed until a faster option wins
a: Remove it with a pass or fail screen before scoring, because the date is a hard constraint | correct
a: Keep it, because its total score is the highest
a: Choose it and ask the sponsor to move the date
why: A date that cannot move is a hard constraint. A weighted sum is compensatory, so it would let strong scores elsewhere hide the failure, and adjusting weights after seeing the result defeats their purpose.
}}

{{check
q: A packaged equipment tool costs 30 to start and 12 a year. A custom module costs 40 to start and 6 a year. Which statement is correct over three years?
a: The packaged tool is cheaper, because it costs less to start
a: They cost the same, because recurring costs are in the operating line
a: The custom module is cheaper, 58 against 66, because the subscription recurs | correct
a: The custom module is cheaper, 40 against 30, because fit is higher
why: Three-year cost is the one-time cost plus three years of recurring cost: 30 plus 36 is 66, and 40 plus 18 is 58. The operating line is separate from the project ceiling, but the cost is still real.
}}

{{check
q: Pulse buys the platform, and the vendor demonstration shows no way for Pulse's own modules to read booking and studio data. What does that mean for the plan?
a: Nothing, because the modules can keep their own copy of the studio list
a: The custom modules would be a fourth disconnected tool, so the hybrid plan is not valid until the platform exposes its data | correct
a: The booking core must be rebuilt as a custom system
a: The weights should be changed so that custom wins
why: Integration is a property of the shared record. Without an interface at the seam, the modules fail the shared-record screen, and the fix is a different platform or terms, not a different weight.
}}

{{check
q: In a review, a reviewer starts redesigning the cancellation flow on the spot. What should the facilitator do?
a: Let the team finish the redesign before moving on
a: Log it as a finding with an owner and move on, because fixes happen after the meeting | correct
a: Ask the presenter to defend the current design
a: End the review and call a new meeting
why: A review finds defects and does not repair them. Logging keeps the meeting on its checklist and gives each problem an owner.
}}

{{check
q: The sequence diagram shows a custom WaitlistService, but the decision record says the platform supplies the waitlist. Which check does this fail?
a: Balancing, because a message has no operation
a: Layers, because a dependency points the wrong way
a: Strategy fit, because the model disagrees with the decision record | correct
a: Cohesion, because the class has too many methods
why: The model and the record contradict each other. Either the vendor does the waitlist and the model should not draw it, or Pulse is building a workaround and the record must show its cost.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 3 to 4 students.

**Scenario.** Your team reviews a draft of the equipment tracking module, which the hybrid decision made a custom module. The draft: the decision record line reads "Equipment tracking: custom module on the platform's shared records, 40 one-time, three months" and says nothing about who maintains it afterward. The module has four packages: EquipmentScreen (human-computer interaction layer), EquipmentService (problem domain), EquipmentRepository (data management) and PlatformGateway (physical architecture), which offers `readStudios()` and `readStaff()`. EquipmentScreen depends on EquipmentService and on EquipmentRepository. EquipmentService depends on EquipmentRepository and PlatformGateway. The Equipment class calls `EquipmentRepository.save()` inside `markNeedsMaintenance()`. For Log an Equipment Issue the sequence is: the Equipment Coordinator calls `submit` on EquipmentScreen, which calls `logIssue` on EquipmentService, which calls `markNeedsMaintenance` on Equipment, then `create` on MaintenanceRecord, then `scheduleRepair` on Equipment. The class model gives Equipment only `markNeedsMaintenance()` and `markInService()`. MaintenanceRecord has an `editDescription()` operation, although the Assignment 4 key makes records append-only. Finally, `EquipmentService.listStudios()` runs a Structured Query Language (SQL) query directly on the platform's `studio` table and reads the studio name from column 2.

**Steps**

1. (0 to 3 minutes) Assign the four roles: facilitator, presenter, scribe and reviewer or reviewers. Open a findings log with the columns from the worked example.
2. (3 to 7 minutes) The presenter walks through the draft once, with no comments from reviewers.
3. (7 to 19 minutes) Reviewers apply the six checks in order. The scribe logs each finding with its location, check and a proposed severity. The facilitator stops any redesign.
4. (19 to 25 minutes) Agree the severity of each finding, then reach a verdict and name which findings the facilitator must verify.
5. (25 to 30 minutes) Write the repair for the three most serious findings and one question the author must answer before the next review.

**Deliverable:** One findings log per team with at least five findings (each with a location, the check that caught it, a severity and a repair), a verdict, and one open question, submitted at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | At least five real findings, each matched to the correct check and a defensible severity, and a verdict that follows from the open majors | 10 |
| Pulse Fitness fit | Findings use the draft, the Booking and equipment models and the hybrid decision, including at least one strategy-fit or seam finding | 8 |
| Clarity | The log is complete and readable, each repair is specific, and the roles were visibly used | 7 |

## Summary

The strategy decision is made per component, because the right source for a booking core need not be the right source for equipment tracking or reporting. Hard constraints come first as pass or fail screens: at Pulse the Month 8 date leaves four months after the Month 4 decision, so the exercise's custom and outsourced booking cores are removed before any scoring. Only survivors are scored, on a weighted comparison that uses three-year cost, and sensitivity analysis shows how far a weight or an assumption must move before the winner changes. Each strategy hands Pulse a different obligation: control and upkeep for custom, vendor dependence and fit gaps for packaged, specification and vendor management for outsourced. The recommendation is a hybrid of a bought platform and two custom modules, sound only if the vendor demonstration, the data interface and the fifth-studio price are verified, and it is written down in a decision record. A design-model review then checks the design against its own models and against that record, using four roles, a six-part checklist and a severity scale, and ends with a verdict and a verified fix for every major finding.

## What's next

Lecture 9A is the midterm review for Weeks 1 to 8. It rehearses the moves you practiced here, such as screens before scores and reading dependency direction, alongside the earlier weeks, and the exam page for Week [[plan:midterm_week]] gives the format and rules. Assignment 5 later starts from this week's outcome: it designs the architecture and data layer for the pieces Pulse builds or configures itself, which in this lecture are the two custom modules and the configuration of the platform. Keep your findings log from the activity, because a review checklist is a good tool for checking your own design before you submit it.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, Chapter 7, on moving into design and the custom, packaged and outsourced strategies. Check the factors for choosing between them against your edition.
- Pulse Fitness Case Packet v1.0: the Month 8 date, the $310,000 ceiling and the indicative $140,000 core line, the payment gateway, the fifth studio, the membership tiers and the stakeholder roster used throughout this lecture.
- Assignment 4 solution key and Lecture 7B: the canonical class model and the Booking state machine that the review findings refer to.
- Fagan (1976), "Design and code inspections to reduce errors in program development", IBM Systems Journal: the original description of structured inspections with defined roles.
- Wiegers (2002), *Peer Reviews in Software: A Practical Guide*: a practical account of walkthroughs and inspections, including roles and how to run a review meeting.
- The Institute of Electrical and Electronics Engineers (IEEE) Standard 1028, *Software Reviews and Audits*: defines walkthroughs, technical reviews and inspections. Check the current edition before citing details.
