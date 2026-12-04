---
week: 8
lecture: b
title: Design strategy in depth and design-model review workshop
status: gap-filled
minutes: 60
objectives: CO-7, CO-8
---

## Overview

Lecture 8A introduced the three ways to acquire a system: build it yourself (custom development), buy a ready-made product (packaged software) or hire an outside firm to build it (outsourcing). This lecture goes one level deeper and makes the choice for Pulse Fitness with real reasoning instead of a slogan. You will compare the options on control and fit, time to value, total cost of ownership with the hidden costs on both sides, vendor lock-in, integration with the three disconnected tools, risk and in-house skills. You will see why a hybrid (buy the booking platform, build equipment tracking) is often the only option that survives the case's hard constraints, how a request for proposal (RFP) and a scripted vendor demonstration turn a sales pitch into evidence, and how a weighted decision matrix helps and where it fails. The second half is a workshop: a checklist for reviewing the whole set of analysis models before they harden into design. We check that the use-case, activity, sequence, class and state models agree, that every requirement is traced, that names are consistent, that every class has a layer and a package, and that coupling and cohesion smells are caught early. Everything runs on the Pulse Booking and Membership System (PBMS).

## Why it matters

The design strategy decision is the most expensive choice a project makes, and it is made when the team knows the least about what delivery will really cost. A wrong call is not a small rework. At Pulse Fitness it could mean a custom build that is still unfinished when ClassSpot, the current booking app, shuts down its small-business tier, or a bought product that cannot track equipment and leaves one of the three disconnected tools exactly as disconnected as before. Systems analysts are the people who put the evidence in front of the sponsor: the cost picture, the schedule, the risks and the assumptions behind each number. The model review matters for the same reason from the other direction. A design built on models that disagree with each other builds the disagreement into code, tests and the database. Reviewing the models costs hours when they are still drawings and weeks once they are software.

## Learning objectives

- Compare custom, packaged, outsourced and hybrid strategies for Pulse Fitness on control and fit, time to value, total cost of ownership, lock-in, integration, risk and in-house skills, naming the hidden costs on each side. (CO-7)
- Apply hard-constraint screens (deadline, one-time budget ceiling, required scope) before scoring options in a weighted decision matrix, and explain what a weighted sum cannot represent. (CO-7)
- Describe what an RFP contains and design a scripted demonstration that tests a vendor against Pulse Fitness scenarios and requirement identifiers. (CO-7)
- Review a set of analysis models for fidelity between use-case, activity, sequence, class and state models, and trace every requirement to a model element and back. (CO-8)
- Assign every class to a layer and a package, and spot coupling and cohesion smells, including a package dependency cycle, in a design model. (CO-8)

## Key terms

- **Total cost of ownership (TCO)**: The full cost of an option over its useful life, counting purchase or build cost plus running, support, change and exit costs, not just the first invoice.
- **Vendor lock-in**: A situation in which leaving a supplier is so costly in money, time or data that the supplier effectively controls price and roadmap.
- **Hybrid strategy**: Acquiring different parts of one system in different ways, for example buying a booking platform and building equipment tracking.
- **Seam**: The set of interfaces and glue code where a bought component meets a built one; it is owned and maintained by the buyer.
- **Request for proposal (RFP)**: A formal document sent to candidate suppliers that states requirements, constraints and evaluation rules and asks each supplier for a solution, schedule, price and qualifications.
- **Fit-gap analysis**: A comparison of each requirement with what a product does out of the box, by configuration, by workaround or not at all.
- **Hard constraint**: A condition an option must meet to be acceptable at all, such as the ClassSpot deadline; failing it removes the option however well it scores elsewhere.
- **Weighted decision matrix**: A table that scores each option on weighted criteria and sums the results (the textbook by Dennis, Wixom and Tegarden, called DWT in this course, calls it an alternative matrix).
- **Sensitivity analysis**: Re-running a decision with changed weights, scores or estimates to see whether the recommendation survives.
- **Design-model review**: A structured peer examination of the analysis and design models that looks for disagreement, gaps and smells before construction starts.
- **Traceability**: The ability to follow each requirement forward to the model elements that satisfy it, and each element backward to the requirement that justifies it.
- **Fidelity**: The degree to which two models of the same system tell the same story, so that a fact in one is present and consistent in the other.

## The decision in context: three pure options and a hard set of constraints

### What each option means

Lecture 8A defined the three pure strategies. This section restates them only as far as the comparison needs.

- **Custom development** means Pulse designs and builds the software to its own models, using its own staff or contractors working under its direction. Pulse owns the code and every decision, and every line of it.
- **Packaged software** (also called commercial off-the-shelf, or COTS) means Pulse licenses an existing product made for a category of business, such as fitness studios, and configures it. Configuration adjusts the product with its own settings. Customization changes it with new code. A workaround is a separate add-on that works around something the product cannot do.
- **Outsourcing** means an outside firm builds custom software to Pulse's specification. The software is bespoke, but the building is done by someone else, under a contract.

A **hybrid** mixes these on one project. Nothing in the case packet forces Pulse to pick one label for the whole of PBMS, and the system has several parts that are very different kinds of work.

### The constraints Pulse brings

The case packet fixes several facts before any vendor is called. They shape every comparison that follows.

| Constraint | Where it comes from | What it does to the choice |
|---|---|---|
| Booking live at all four studios before ClassSpot's small-business tier ends, 8 months from kickoff | Case packet, hard constraints | Cannot move. Anything not ready in time is out. |
| One-time budget ceiling of $310,000; hosting and subscription costs are a separate operating line | Case packet, hard constraints and cost picture | The core build-or-license line is indicated at $140,000 and the other one-time lines already add up to the rest of the ceiling. |
| Strategy decision in Month 4; installation and conversion phased by studio in Months 7 and 8 | Case packet, timeline shape | After the decision about four months remain, and booking must be ready for conversion by about Month 7. |
| No disruption to active bookings at go-live | Case packet, hard constraints | Phased or parallel conversion. The new system must be ready before the old one can be turned off. |
| Northside opens in about 10 months | Case packet | Whatever is chosen must add a fifth studio without a redesign, and must not price each new studio painfully. |
| Three disconnected tools: FitBill for billing, ClassSpot for booking, paper for equipment | Case packet | The strategy must close the gap, not just replace one tool. |
| Small corporate team, no development staff described | Case packet, staff table | Building in-house would require hiring or contracting skills Pulse does not have today. |

Notice what is missing from this table: any preference for building or buying. The case packet leaves that open on purpose. Our job is to let the constraints, not the taste of whoever is loudest in the steering meeting, decide.

## Trade-offs that separate the options

The comparison below uses seven dimensions. The first six are explained one at a time here. Cost has its own section after them because it is the dimension where the most mistakes are made. Every score and estimate in this lecture is an **illustrative assumption** made for the exercise unless it is attributed to the case packet.

### Control and fit

Custom development gives the best fit by construction. The Booking state machine, with its Waitlisted state and its Elite tier priority rule, can be implemented exactly as modelled. A package gives the fit its vendor designed for the whole market. For mainstream functions such as classes, bookings, waitlists and check-in, that is usually a good fit, because many fitness businesses have the same needs. Where Pulse is unusual, the fit degrades into configuration tricks and workarounds. Equipment tracking with condition status and maintenance history per studio is the likely gap: it is not a booking function and many booking platforms do not offer it.

Control is the other half. A custom system's roadmap is Pulse's roadmap. A package's roadmap belongs to its vendor, and Pulse can only request. The honest question is whether control is worth its price for a given capability. A booking calendar is not what makes a boutique fitness studio special, so paying for control over it is paying for something the business does not need.

### Time to value

Time to value is how soon real members and staff get use from the system. Building starts from nothing: requirements are already modelled, but architecture, construction and testing remain. A package starts from a working product: the work is configuration, data load and integration. Outsourcing adds the time to choose a firm and negotiate a contract before building even begins, and the firm needs time to learn the domain.

At Pulse the deadline makes this dimension a gate, not just a preference. If the decision is made in Month 4 and booking must be ready by about Month 7, then three months of work is the whole budget for the critical path.

### Integration with the three disconnected tools

Pulse has booking in ClassSpot, billing in FitBill and equipment on paper. The cost of the disconnection is visible in the case: front-desk staff re-enter member information, and corporate cannot see equipment condition across studios. Strategy has to be judged by how much of that gap it closes.

A packaged booking platform usually integrates through the vendor's published interfaces, and it replaces ClassSpot. It may connect to FitBill or to the payment gateway, but it will not bring equipment records into the picture unless it contains an equipment feature. A custom build can use one data model across booking, membership and equipment, which is the cleanest closure of the gap, and Pulse decides how the FitBill and payment connections work. An outsourced build can also do this if the specification says so, and the integration is only as good as the interfaces Pulse describes to the firm.

### Risk

Each option moves risk rather than removing it. Custom development puts construction risk on Pulse: estimating errors, defects, security, and the loss of the one or two people who understand the code. A package carries much less construction risk, because it already runs elsewhere, but it has fit risk (a gap discovered late) and vendor risk (the vendor changes terms, is bought or fails). Outsourcing shifts some construction risk to the firm on paper, but if the firm delivers late or badly, the members and the front desk still feel it, and the contract is slow to correct. The right question is not which option has the least risk but which risks Pulse is equipped to manage.

### In-house skills

The case describes a corporate team of an owner, two operations staff and a bookkeeper. There is no development group. Building in-house therefore starts with recruiting, or with contractors, which blurs the line with outsourcing. A package needs configuration skill and vendor management skill, which operations staff can learn. Outsourcing needs strong specification and contract skills from the analyst and the sponsor, because the firm will build exactly what is written down and charge for changes.

### Lock-in

Lock-in is the cost of leaving. Pulse already holds a live example: ClassSpot is discontinuing the small-business tier and Pulse has no say in it. Packaged software creates this exposure again with a new vendor unless the contract protects it. Protections include data export in a usable format, notice periods for price and feature changes, and, for critical products, an exit assistance clause. Custom code removes vendor lock-in and creates key-person lock-in: the people who built it can leave. An outsourced system can lock Pulse in to the firm that holds the knowledge, even if Pulse legally owns the code.

### A summary table

| Dimension | Custom | Packaged | Outsourced | Hybrid |
|---|---|---|---|---|
| Fit to Pulse rules | Exact | Good for booking, gap for equipment | Good if the specification is complete | Good for both, with configuration for booking |
| Time to value | Slowest | Fastest | Slow, contract first | Fast on the deadline path |
| Closes the three-tool gap | Fully | Partly | Fully, if specified | Fully, through the seam |
| Construction risk | All on Pulse | Low | Shared, in theory | Low on the critical path, higher on the custom module |
| Needs skills Pulse lacks | Yes | Little | Contract and specification skill | Configuration plus a small build |
| Lock-in | Key people | The vendor | The firm | Vendor for booking, free for equipment |

## Total cost of ownership: hidden costs on both sides

The first number everyone asks for is the price. The first mistake is treating that number as the cost. Total cost of ownership (TCO) counts everything an option will cost across its life. At Pulse there is a second reason to look past the first invoice: the case packet puts the one-time budget ceiling at $310,000 and treats hosting and subscription costs as a separate operating line. A decision made only against the ceiling is blind to the running cost.

### Illustrative figures

The packet's indicative cost picture puts the core build or license line at $140,000 and the other one-time lines (analysis and design, data migration, hardware, testing, training, project management and contingency) at $170,000 together. The table below keeps those other lines fixed, a simplification, and replaces the core line with an illustrative estimate for each option.

| Option | Core line, one-time | One-time total (ceiling $310K) | Running cost per year | Core plus five years of running cost | Booking ready, project month |
|---|---|---|---|---|---|
| Custom | $215K | $385K | $52K | $475K | 9.5 |
| Packaged | $75K | $245K | $48K | $315K | 6.0 |
| Outsourced | $190K | $360K | $50K | $440K | 8.5 |
| Hybrid | $120K | $290K | $58K | $410K | 6.4 |

These are assumptions made up for this lecture. What they are built to show is the shape, not the amounts. Custom costs the most up front and the most overall, packaged is cheapest, and hybrid sits between. The packaged five-year figure is not a like-for-like comparison, because that option leaves equipment tracking on paper. It is cheaper partly because it does less.

### Hidden costs on the build side

- **Maintenance never ends.** Fixes, security updates, hosting, upgrades of underlying software and small changes in business rules all fall on Pulse.
- **Key-person dependence.** The knowledge lives in a few heads, and replacing them is slow and expensive.
- **Reinventing solved problems.** Calendars, notifications, accounts and password reset are commodity features. Building them spends effort on things that give Pulse no advantage.
- **Testing and documentation.** A package arrives tested by other customers. Custom code is tested only by the project.
- **Opportunity cost.** The same budget and attention could go to the classes and members.

### Hidden costs on the buy side

- **Per-studio and per-user fees that grow.** A price per location is cheap with four studios and larger with a fifth and sixth, which Northside makes real.
- **Customization and workaround costs.** Every requirement the package does not cover costs money, either in vendor charges or in a separate tool.
- **Integration upkeep.** The connection to FitBill and the payment gateway has to be maintained each time either side changes.
- **Price changes at renewal and forced upgrades.** The vendor sets the terms.
- **Training and data migration.** Both are needed whatever is chosen, but a package often needs more mapping of old data into its fixed structure.
- **Exit costs.** Getting data out, in a form another system can use, may be costly or contractually difficult.

### Hidden costs on the outsourcing side

- **Vendor management time.** Someone at Pulse must direct the firm, review work and approve milestones.
- **Change orders.** Every gap in the specification becomes a priced change. A vague requirement is cheap to write and expensive to fix.
- **Knowledge transfer.** When the firm leaves, Pulse needs documentation and a handover, or it pays again for the knowledge.
- **Warranty and support.** The fixed price covers delivery. Fixes after go-live often need a separate support agreement.

The lesson is symmetric. Neither building nor buying is cheap in disguise. The question is which hidden costs an option leaves, and whether Pulse can carry them.

## The hybrid option, RFPs and vendor evaluation

### Why hybrid fits Pulse

Booking and membership management are mainstream functions that mature products handle. Equipment tracking is a smaller, Pulse-shaped need: about 35 major items per studio, a condition status and a maintenance history, with corporate reporting on downtime. A hybrid buys the first and builds the second.

{{svg: w08b-hybrid-components.svg | UML component diagram of the hybrid design: a bought booking and membership platform on the left, built equipment tracking and built cross-studio reporting inside a dashed seam on the right, and the external payment gateway below the platform | The hybrid design for PBMS. The dashed frame is the seam: the interfaces and code Pulse builds, owns and maintains. The platform depends on the payment gateway; the built components depend on the platform's interfaces.}}

The picture shows the price of a hybrid as well as its benefit. The seam is real work. The equipment module needs the studio and staff directory from the platform, and reporting needs the platform's booking export and the equipment status. Each is an interface that can change on the vendor's schedule. The hybrid is only as good as the interfaces the chosen platform offers, which is the first thing to test with vendors.

### Request for proposal

An RFP is how Pulse asks several suppliers to answer the same questions in the same format. A request for information (RFI) is a lighter first step used to learn what exists, and a request for quote (RFQ) asks only for a price on a defined item. For a decision of this size an RFP is the usual tool. A good one contains:

1. **Background and goals.** Who Pulse is, what PBMS must achieve, and the problems driving it.
2. **Scope.** In scope and out of scope, copied from the case packet, so suppliers do not bid on payment processing, which Pulse keeps with its existing gateway.
3. **Mandatory requirements.** The hard constraints stated as pass or fail: ready for phased conversion by Month 7, within the one-time ceiling, and able to add a fifth studio without a redesign.
4. **Desirable requirements.** The numbered functional and nonfunctional requirements (FR-01 to FR-10 and the nonfunctional ones from the requirements table), each with a response format: supported, configurable, workaround or not supported.
5. **Pricing format.** One-time and recurring costs separately, price per studio, and what a fifth studio costs.
6. **Evaluation method.** How responses will be scored, stated in advance, so no supplier is surprised.
7. **Supplier information.** References, how long the product has been in use, support terms and data export.
8. **Timeline.** Question deadline, submission date, demonstration window and decision date, which must sit inside Month 4.

An RFP should not be so long that serious suppliers decline to answer, and it should not leave out the numbers that matter. If the deadline is hard, the RFP says so on page one.

### Fit-gap analysis and scripted demonstrations

A vendor's brochure says what the product can do. A fit-gap analysis says what it does for Pulse. List the requirements, and for each, mark the product Supported, Configurable, Workaround or Not supported. An illustrative result for a packaged booking platform might read: FR-01 booking, FR-02 waitlist, FR-04 front-desk booking list, FR-05 instructor roster and FR-07 status display supported; FR-03 auto-promotion with Elite priority configurable, pending a demo; FR-09 membership changes configurable; FR-10 reporting a workaround for the equipment downtime measure; FR-06 cross-studio equipment visibility and FR-08 logging an equipment issue not supported. That one table already tells the story of the hybrid.

A **scripted demonstration** removes the gloss. Pulse, not the vendor, writes the scenario and the vendor performs it live. For example: an Elite member and a Premium member both join the waitlist for a full cycling class, a Confirmed member cancels, and the system must show who is promoted and why. Another scenario: freeze a membership and show what happens to the member's upcoming bookings. Add reference calls with a similar multi-location customer, and ask for a short pilot at one studio. Evidence from the scenarios becomes the scores.

### Contracts, briefly

A fixed-price contract suits work whose scope is clear, because the supplier carries the cost of its own estimating error. It suits uncertain scope badly, because suppliers pad their bids and fight over what the specification meant. A time-and-materials contract suits uncertain scope but gives the buyer no cost ceiling, which clashes with Pulse's fixed budget. Whatever the type, tie payments to acceptance tests derived from the use cases, agree who owns the code and the data, and require exit assistance.

## The weighted decision matrix, and what it cannot capture

### Building the matrix

A weighted decision matrix (DWT's alternative matrix) lists criteria down the side, options across the top, gives each criterion a weight for its importance and each cell a score, and sums weight times score for each option. The widget in this section uses seven criteria and scores from 1 (poor) to 5 (strong), all illustrative. For the cost row a high score means cheap. For risk a high score means safe. Weights below come from a balanced steering group, an illustrative set.

| Criterion | Weight | Custom | Packaged | Outsourced | Hybrid |
|---|---:|---:|---:|---:|---:|
| Fit to requirements | 7 | 5 | 3 | 4 | 4 |
| Time to value | 6 | 1 | 5 | 2 | 4 |
| Five-year total cost | 6 | 1 | 4 | 2 | 3 |
| Integration, three-tool gap | 6 | 5 | 2 | 4 | 3 |
| Control, low lock-in | 4 | 5 | 2 | 3 | 3 |
| Delivery risk (high is safe) | 6 | 1 | 4 | 2 | 3 |
| Match to in-house skills | 4 | 1 | 4 | 3 | 3 |
| **Weighted score (out of 5)** | 39 | **2.74** | **3.46** | **2.87** | **3.33** |

The arithmetic for the hybrid: 7 times 4 is 28, 6 times 4 is 24, 6 times 3 is 18, 6 times 3 is 18, 4 times 3 is 12, 6 times 3 is 18 and 4 times 3 is 12. The sum is 130, and 130 divided by the total weight of 39 gives 3.33. The packaged option sums to 135, which gives 3.46. On the matrix alone, the package wins.

### Screens before scores

A package that does not track equipment cannot deliver an in-scope requirement. The matrix leader is therefore not an acceptable choice, and no weight setting changes that. A weighted sum is **compensatory**: a high score on one criterion can buy back a low score on another. That is right for soft preferences. It is wrong for a hard constraint, which is pass or fail. A custom build can score 5 on fit and 1 on time to value, and with enough weight on fit the matrix will average the two and call it a good option, while the deadline passes.

So hard constraints are tested first, as screens, and only the options that pass are scored against each other. The figure applies three screens to the four options.

{{svg: w08b-screens-before-scores.svg | A grid of four options against three screens. Custom build fails the deadline and the budget; packaged fails the scope screen because it has no equipment tracking; outsourced fails the deadline and the budget; hybrid passes all three and goes on to scoring | Screens before scores. The ceiling, deadline and conversion months come from the case packet; the option estimates are illustrative.}}

Under the figures in this lecture, only the hybrid passes all three screens. The matrix then has nothing to rank, and that is an honest result: the constraints made the decision and the matrix confirms that the survivor is also competitive, at 3.33 against 3.46 for the package that was screened out. If several options survive, the matrix does its real work, ranking survivors.

### Sensitivity: how fragile is the answer?

Weights are opinions, and scores are estimates. Try other weights. Under a control-and-fit wish list (heavy weight on fit, integration and control), custom scores about 3.92 and leads the matrix. Under a speed-and-cost-first set of weights the package leads at about 3.92. In both cases the screens remove the leader and the hybrid remains. Scores move too: one point on one criterion shifts an option's total by the weight divided by 39, roughly 0.10 to 0.18 here, which is larger than the 0.13 gap between the package and the hybrid under balanced weights. Never present a matrix result without saying how much the scores can move before the answer changes.

The screens have tolerances as well. Under the illustrative figures the hybrid needs about 2.4 months of work against the 3 months available, so a schedule slip of about 25 percent breaks the deadline. Its core line can overrun by about 16 percent before the one-time total passes the ceiling. That is a feasible option, not a safe one, and the recommendation must say so.

{{widget: strategy-decision | Set the weights, switch the deadline, budget and scope screens on and off, change the slip and overrun sliders and watch the matrix leader, the screens and the recommendation change}}

### What no matrix holds

- **Vendor viability.** A product that scores well today is worth little if its maker is gone in two years. ClassSpot is the example.
- **People.** Instructors with personal followings on the current app may resist change. That is a change-management risk, not a cell.
- **Estimate quality.** The matrix inherits every error in its inputs and makes them look precise.
- **Anything nobody thought of.** A criterion that was never listed has weight zero by default.

If every option fails a screen, a real analyst does not choose the least bad failure. The analyst goes back to the sponsor with the facts and asks which constraint can change, for example by agreeing to a booking-only first release with equipment tracking in a later phase. That is a decision for the sponsor, not for the analyst.

## Design-model review: fidelity and traceability

The second half of the lecture turns to the models themselves. By Week 8 the Pulse analysis team has a use-case model, activity diagrams, sequence diagrams, a class model with 11 classes and a Booking state machine. Each was drawn by a different person at a different time, and each answers a different question. A **design-model review** checks that together they describe one system. Lecture 8A introduced fidelity and balancing. Here we turn them into a checklist you can run on a real set of models.

{{svg: w08b-model-fidelity.svg | Six model boxes in two rows: requirements, use-case model and sequence model above; activity model, state machine model and class model below. Labelled arrows show the review question between each pair, and a band lists the cross-cutting checks | The review as a set of questions between pairs of models. Each arrow is a question a reviewer asks; the band at the bottom lists checks that apply to every model.}}

### Fidelity between pairs of models

| Pair | Review question | Pulse Fitness example |
|---|---|---|
| Requirements to use cases | Does every requirement have a use case, and does every use case serve a requirement? | FR-03 (auto-promote from the waitlist) must appear in a use case flow, not just in a list |
| Use cases to activity | Is each flow a path through the activity diagram, with actors as swimlanes? | The alternate flow "member has no booking for today" is a branch, not missing |
| Use cases to sequence | Does each scenario have an interaction, with the same steps in the same order as the activity diagram? | Check In at Front Desk has one sequence for the main flow and one for the blocked check-in |
| Sequence to class | Is every participant a class, and does the receiving class have an operation for every message? | A message `checkIn()` sent to Booking needs `checkIn()` on Booking |
| Class to state machine | Does the class carry the state attribute, and does it have the data the guards test? | Booking has a status, and a guard about class day needs the session start time |
| State machine to use cases | Does every state-changing flow in the use cases have a transition, and every transition a trigger from some flow? | Cancel a Booking and the Confirmed to Cancelled transition |

Disagreements are rarely dramatic. They look like a verb in one diagram and a different verb in another, an attribute that exists in the class model but is never set by any message, or an alternate flow nobody drew.

### Traceability in both directions

**Forward** tracing starts at each requirement and finds the use case, the model elements and later the design elements and tests that satisfy it. A requirement with no trail is uncovered. **Backward** tracing starts at each model element and finds the requirement that justifies it. An element with no requirement is either gold plating or evidence that a requirement was never written down. The same rule applies to the nonfunctional requirements: the front-desk check-in time target must land somewhere, for instance as a performance goal for the data management and physical architecture layers, rather than only on a page in the requirements document.

## Design-model review: naming, layers, packages, coupling and cohesion

### Naming

One concept gets one name in every model. If the class model says ClassSession, the use cases should not say "class" or "session" or "the booking slot". If the state machine says Waitlisted, no sequence diagram should send a message to a "waiting list" as if it were a different thing. A short glossary, built during analysis and checked in the review, is the cheapest fix. Typed state values help too: a `status` attribute typed as a free string invites spelling variants, while a status typed as an enumeration with exactly the state machine's seven state names cannot drift.

### Layers and packages

Every class belongs to one of the layers named in Lecture 8A: foundation, problem domain, data management, human-computer interaction (HCI) and physical architecture. A reviewer asks for each class: which layer is it in? Problem-domain classes such as Booking and Membership hold business meaning and should not contain screen layout or database commands. Then ask which **package** it belongs to. A package is a named group of related classes. The Pulse classes fall into natural groups: booking (ClassSession, Booking, PersonalTrainingSession), membership (Member, Membership), staff (StaffMember, Instructor, PersonalTrainer), and equipment (Equipment, MaintenanceRecord), with Studio shared across them.

{{svg: w08b-package-cycle.svg | Two package diagrams side by side. Before: Booking and Membership each depend on the other, forming a cycle. After: Booking depends on Membership, and Membership announces a membershipFrozen event that Booking listens for, so dependencies run one way. A band notes both packages sit in the problem-domain layer | A cycle between packages and one way to break it. Dependencies between packages should run one way.}}

A package dependency exists when one package uses another. Dependencies should form a tree, not a loop. A loop means neither package can be understood, tested or changed alone. At Pulse a loop appears naturally: Booking must check that a membership is active, and Membership must check upcoming bookings before it allows a freeze. One repair is to let Membership announce a membership-frozen event, which Booking listens for, so Membership no longer needs to know Booking exists. There are other repairs, such as moving the shared rule into a third package. The reviewer's job is to spot the cycle. The designer chooses the repair.

### Coupling and cohesion smells

Coupling is how strongly modules depend on each other. Cohesion is how well the contents of one module belong together. We want low coupling and high cohesion. In a review, these show up as smells:

| Smell | What the reviewer sees | Pulse Fitness example | Fix |
|---|---|---|---|
| God class | One class with many unrelated operations | ClassSession that also formats email and calculates payroll | Split by reason to change, give the extra work to its own class |
| Change that ripples | One rule change needs edits in many classes | Changing the cancellation window touches Booking, ClassSession, Member and the front-desk screen | Put the rule in one place; others ask for it |
| Message chain | A sequence diagram where one class reaches through several others | Front-desk screen asks Booking for the Member, then the Membership, then its status | Ask the nearest class one question, hide the path |
| Package cycle | Two packages that depend on each other | Booking and Membership, as above | Break the loop with one-way dependency or an event |
| Layer leak | A class that does work for two layers | A Booking operation that builds a screen message or writes database commands | Move the work to the HCI or data management layer |
| Thin class | A class with one attribute and no behavior | A `Waitlist` class with only a counter | Fold into the owner or find its real responsibilities |

The point of listing smells is that you can find them by reading diagrams, long before code exists.

### Running the review

A review is a short meeting with roles. The **author** presents the models and answers questions but does not defend them. A **reviewer** or two read the models against the checklist beforehand. A **facilitator** keeps time, and a **scribe** records findings. The meeting finds problems and records them, and does not fix them on the spot. Each finding gets a severity: *blocking* if design cannot start until it is resolved, *major* if it will cause rework, and *minor* if it is cosmetic. The output is a log with an owner and a due date for each finding.

## Pulse Fitness worked example

This Pulse Fitness example does both jobs of the lecture: a recommendation memo for the strategy decision, and a review log from checking the Pulse models. Every cost, month and score is an illustrative assumption from this lecture. The ceiling, the 8-month deadline, the Month 4 decision and the Month 7 and 8 conversion come from the case packet.

**Part 1: the strategy recommendation, as the analyst would present it in Month 4**

| Step | Result |
|---|---|
| Hard-constraint screens | Custom fails the deadline (ready about Month 9.5) and the ceiling ($385K). Outsourced fails both (Month 8.5, $360K). Packaged fails scope: no equipment tracking. Hybrid passes all three. |
| Weighted matrix on the survivor and the alternatives | Hybrid 3.33; the package that was screened out scores 3.46 and would lead on the matrix alone. |
| Tolerances | The hybrid absorbs about 25 percent schedule slip and about 16 percent core-line overrun. |
| Recommendation | Buy a packaged booking and membership platform and build equipment tracking and reporting. |
| Conditions | A scripted demonstration must show the Elite priority waitlist, the platform must offer a studio and staff directory and a booking export, the contract must include data export and a price for a fifth studio. |
| If conditions fail | Return to the sponsor and ask whether a booking-only first release with equipment tracking later is acceptable. |

**Part 2: a review log from checking two of the course's own Pulse models against each other.** The use case Check In at Front Desk (from Assignment 3) and the Booking state machine (from Lab 03) were written at different times. Read side by side they disagree in realistic ways, which is exactly what a review should find.

| ID | Models compared | Finding | Severity | Proposed repair |
|---|---|---|---|---|
| R1 | Use case and state machine | The use case checks that the class has not yet started. The Confirmed to CheckedIn transition is guarded by class day and before class end. The check-in window differs. | Major | Ask studio managers for the rule, then state it identically in both models. |
| R2 | Use case and state machine | The use case blocks check-in if the membership is frozen or cancelled. The transition has no membership guard. | Major | Add a membership-active guard, or decide that a freeze cancels future bookings, and record the rule in both. |
| R3 | State machine and class model | A Waitlisted booking is promoted when it is "next in line", but no model says how the order is set. The case packet gives the Elite tier a priority waitlist, and the class model has no position or priority data. | Blocking | Define the ordering rule, add the data it needs, and trace it to FR-03. |
| R4 | Requirements and class model | FR-10 asks for a cross-studio utilization report, but no class owns it. | Minor | Treat reporting as a design-layer service reading the problem-domain classes, and record it. |
| R5 | Class model and state machine | `status` is a free string on several classes, while the state machine names seven states. | Minor | Type Booking status as an enumeration of the seven state names. |
| R6 | Package diagram | Booking and Membership depend on each other: booking verifies membership, and a freeze checks upcoming bookings. | Major | Break the cycle with a one-way dependency and a membership-frozen event. |

One line of the log changes the design strategy conversation too. R3 and R4 show that the logic Pulse cares most about (waitlist order, reporting) must be confirmed against the vendor's platform in the demonstration, which links the review back to the RFP.

## Common mistakes

- Choosing by price alone, or comparing a one-time license with a five-year build as if the lines were like for like. Count hidden costs on both sides and say what each option leaves unmet.
- Putting a hard constraint into a weighted matrix as one more criterion. A strong score elsewhere can then hide a failure that cannot be offset. Screen first, then score.
- Presenting matrix results with false precision: two decimals on scores that came from opinions, with no sensitivity check and no mention of what the matrix leaves out.
- Treating the choice as one strategy for the whole system, or treating a hybrid as free. A hybrid creates a seam that Pulse owns, and the seam needs its own design and upkeep.
- Reviewing each model alone. A set of individually correct models can still contradict each other, so review the pairs, trace every requirement both ways and check every class for a layer and a package.

## Check yourself

{{check
q: Under an illustrative weighting, the packaged option leads the weighted matrix at 3.46, but it has no equipment tracking, which the case packet puts in scope. What should the analyst do?
a: Recommend the package because the matrix is the objective method
a: Raise the weight on fit until the hybrid wins
a: Treat missing in-scope capability as a failed screen, remove the package, and score the options that pass | correct
a: Average the package's score with the hybrid's
why: A weighted sum lets strengths offset a failure, but a missing required capability cannot be offset. Hard constraints are tested as screens before the surviving options are scored.
}}

{{check
q: Which statement describes a hidden cost of buying a packaged platform rather than building?
a: The code must be maintained and secured by Pulse for as long as it runs
a: A per-studio fee that grows when Northside opens, and integration work that must be redone when a connected system changes | correct
a: The system is guaranteed to match every Pulse rule exactly
a: The cost is paid once, so it never appears again
why: Packaged software moves costs rather than removing them: location-based pricing, workaround and integration upkeep, and exit costs recur. Maintenance of code is a hidden cost of building.
}}

{{check
q: Pulse writes a scenario in which an Elite member and a Premium member are both waitlisted and a spot opens, and asks each vendor to perform it live. What is this called, and what does it test?
a: A scripted demonstration, which tests whether the product meets Pulse's actual rules rather than the vendor's brochure | correct
a: A sensitivity analysis, which tests whether the weights are fair
a: A request for information, which asks vendors to describe their company
a: A fit-gap analysis, which scores the vendor's price
why: A scripted demonstration is written by the buyer and performed by the supplier, so the evidence comes from Pulse's scenario. A fit-gap analysis compares requirements to product features and does not measure the price.
}}

{{check
q: A reviewer finds that the sequence diagram sends a message `promoteNextWaitlisted()` to ClassSession, but the class model has no such operation on ClassSession. Which review question caught this?
a: Traceability from requirements to use cases
a: Whether the state machine has an initial state
a: Whether every class has a package
a: Sequence to class: every message must be an operation on the receiving class | correct
why: Each message in a sequence diagram must map to an operation of the receiver's class. A message with no matching operation shows the two models disagree.
}}

{{check
q: Booking depends on Membership to check an active membership, and Membership depends on Booking to check upcoming bookings before a freeze. What is the smell, and one repair?
a: A god class, repaired by merging both packages into one
a: A package dependency cycle, repaired by making dependencies run one way, for example with an event | correct
a: A thin class, repaired by deleting Membership
a: A layer leak, repaired by moving both into the HCI layer
why: Two packages that depend on each other form a cycle, so neither can be changed or tested alone. Making Membership announce an event that Booking listens for turns the loop into a one-way dependency.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 3 to 4 students.

**Scenario.** Pulse's steering group meets in Month 4. Your team is the analysis team. You will screen and score the four acquisition options with the strategy decision tool, write the recommendation, and then review a model fragment for faults. Use the Pulse Fitness case packet. Every figure in the tool is illustrative, and your memo should say so.

**Steps**

1. (0 to 8 minutes) Open the strategy decision tool. Choose a weight preset that you think a steering group member would argue for, and record the matrix leader. Then switch on all three screens and record which options are removed and why.
2. (8 to 14 minutes) Use the slip and overrun sliders to find how much slip and overrun the recommended option survives. Write two sentences on one thing the matrix cannot capture and one condition you would put in the vendor contract.
3. (14 to 22 minutes) Review this fragment. The class model has ClassSession with 0..* Booking. The Booking state machine moves Waitlisted to Confirmed on spotOpened when the booking is next in line. The use case Join Waitlist says Elite members go first. The sequence diagram sends `promote()` to Booking. Booking has attributes bookingId, status and createdAt. List at least four findings, each with the models compared, a severity and a repair.
4. (22 to 27 minutes) Assign each class in the fragment to a layer and a package, and say whether any dependency forms a cycle.
5. (27 to 30 minutes) Choose the single finding that would most change your recommendation and say why, in one sentence.

**Deliverable:** One page per team with the screen results and recommendation (steps 1 and 2) and a review log with at least four findings (steps 3 to 5), submitted at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Screens are applied before scores, the recommendation follows from the screens, and findings name the correct pair of models, a sensible severity and a valid repair | 10 |
| Pulse Fitness fit | The memo uses the case packet's deadline, ceiling and three-tool gap, labels estimates as illustrative, and findings come from the Elite waitlist and Booking lifecycle | 8 |
| Clarity | The recommendation, tolerance and contract condition are stated briefly, and each finding is a precise sentence with a repair | 7 |

## Summary

The design strategy for Pulse Fitness is decided by facts before opinions. Custom, packaged, outsourced and hybrid options differ in control and fit, time to value, total cost of ownership, lock-in, integration, risk and skills, and each option has hidden costs on its own side. The deadline, the $310,000 ceiling and the required scope are hard constraints, so they are tested as screens before any weighted scoring. Under the illustrative figures only the hybrid survives: buy the booking and membership platform, build equipment tracking and reporting, and own the seam between them. An RFP, a fit-gap analysis and scripted demonstrations turn vendor claims into evidence, and a sensitivity check tells the sponsor how fragile the answer is. The design-model review then checks that the use-case, activity, sequence, class and state models agree, that every requirement is traced in both directions, that names are consistent, that every class has a layer and a package, and that coupling and cohesion smells such as package cycles are found while they are still drawings.

## What's next

The midterm covers Weeks 1 to 8 and takes place in Week [[plan:midterm_week]]. Lecture 9A is the midterm review lecture: it walks back through the whole course so far, from systems and the development life cycle to requirements, the three analysis models, and this week's design material. Lab 04 (Coupling and Cohesion Analyzer) is assigned this week, and its due date is on the week overview. Use the review checklist from today on your own Assignment 4 class diagram before you submit it.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, Chapter 7: verifying and validating analysis models, layers and packages, design strategies, the alternative matrix and the request for proposal.
- Pulse Fitness Case Packet v1.0: the 8-month ClassSpot deadline, the $310,000 one-time ceiling, the indicative cost picture, the project timeline and the three disconnected tools.
- Pulse Fitness Assignment 2, 3 and 4 solution keys: the numbered requirements, the use cases and the 11-class model reviewed in the worked example.
- Object Management Group, *Unified Modeling Language (UML) Specification*: notation for packages, component diagrams and dependencies used in the figures.
