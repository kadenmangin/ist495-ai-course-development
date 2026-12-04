---
week: 15
lecture: b
title: Social informatics and course synthesis
status: gap-filled
minutes: 60
objectives: CO-11, CO-1, CO-10
---

> Gap-filled lecture: no instructor deck exists for this topic, so it was drafted from the course notes, the textbook themes and our own Pulse Fitness case. It is flagged for instructor review. Ideas 1 to 4 of social informatics were introduced in Lecture 2B; this lecture completes the list and then reviews the whole course.

## Overview

This is the last lecture of IST 420, and it does two jobs. First, it completes the study of social informatics, the field that asks how information and communication technologies (ICTs) and their settings shape one another. You met four of its ideas in Lecture 2B; here you get all seven, including the three that only make sense once you have watched a project unfold: configurability, trajectories and co-evolution. Second, it pulls the entire course into one picture by following a single Pulse Fitness requirement, FR-03, from the first complaint to the post-implementation review. Along the way you will use a whole-course SDLC map, predict the ripple of a change across the lifecycle, and learn a decision guide that matches a question to the right tool. The aim is not new content but connection, so that on the final and on the job you reach for the right model, check it against its neighbors and ask who the system will help and who it will cost. Because Pulse Fitness is fictional, every number that is not in the case packet is an illustrative assumption.

## Why it matters

Most of what decides whether a system succeeds happens after the models are signed off. A correct design still meets a vendor that retires a version, an instructor who asks for a feature nobody planned, and a measure that people learn to game. An analyst who knows the seven ideas can predict where that pressure will come from and write the answer into the plan: an owner for every setting, an adapter at every outside boundary, a review at ninety days. The synthesis half matters for a different reason. Sponsors, employers and exam writers all test whether you can choose a tool for a question, trace a requirement across artifacts and explain a trade-off in a minute. Practicing that on one case, now, is the cheapest rehearsal you will get.

## Learning objectives

- Explain each of the seven social informatics ideas in your own words and apply each to a Pulse Booking and Membership System (PBMS) situation, naming the evidence that would show it at work. (CO-11)
- Analyze how configurability, trajectories and co-evolution turn early design decisions into later constraints, and propose analyst moves that keep options open. (CO-11)
- Predict the ripple of a change across the lifecycle artifacts, from requirement to post-implementation review, and name the earliest artifact that must change. (CO-1)
- Trace one Pulse Fitness requirement through the SDLC and state, for each phase, the artifact, the check that verifies it and the question it answers. (CO-1)
- Choose the right model or method for a lifecycle question and plan the review that compares outcomes with the business case. (CO-10)

## Key terms

- **Social informatics**: the study of how ICTs are designed, configured, used and changed inside their social and institutional settings, and what results for organizations and groups.
- **Context of use**: the people, rules, history, power relations and physical setting in which a system is actually used; it changes what the system means and does.
- **Value-neutral**: the disputed claim that a technology has no values of its own; social informatics holds that design choices embed values and so create winners and losers.
- **Paradoxical effect**: an outcome that runs against the purpose of the technology in the situation where it is used.
- **Configurability**: the property that an ICT system is assembled from distinct components, many of them nearly commodities, and set up in a way that is unique to each organization.
- **Sociotechnical network**: the web of people, practices, rules and technical components that together make up a working system in one organization.
- **Trajectory**: the history and expected future of a component, seen as a series of versions, which limits the choices available later.
- **Path dependence**: the effect by which choices made earlier, such as a data format or a vendor, narrow the options available later.
- **Co-evolution**: the process by which the design, development and use of a system shape one another over time, so the system in use differs from the system as delivered.
- **Technology-in-use**: what a system becomes in daily practice, including workarounds and new routines, as opposed to what its designers intended.
- **Traceability**: the ability to follow a requirement forward to the models, code, tests and rollout that realize it, and back to its source.
- **Post-implementation review**: a planned look at a live system, usually some months after go-live, that compares outcomes with the business case and feeds the next round of change.

## Social informatics in one page

Social informatics treats an information system as a social object as well as a technical one. Its central claim is that an ICT never exists alone. The culture and institutions around it affect how it is developed, which configurations are workable, how it is put into use and what happens to the organizations and groups that live with it. That is why the same package can thrive in one company and be quietly abandoned in another, and why no amount of technical correctness guarantees adoption. You first saw this as the socio-technical view in Week 1 and as mutual shaping in Lecture 2B. Today it becomes a working checklist.

### Three consequences of ICTs

Social informatics studies start from three observations about what ICTs do inside organizations.

1. **People interpret and use them differently.** The Pulse check-in console is a speed tool to a front-desk associate, a window into operations to a studio manager and possibly a form of watching to an instructor with a loyal following.
2. **They enable and constrain.** A booking system lets a member reserve a seat from a phone and also limits that member to the capacity and cancellation rules built into it.
3. **They change who controls what.** Whoever can see a roster, override a booking or read a report holds a different kind of power after PBMS than before it.

### The seven ideas

The seven key ideas are the findings that follow from those observations. Treat them as questions to carry into every project, not as laws that predict outcomes.

| # | Idea | What it says | Question for the analyst | Where first met |
|---|---|---|---|---|
| 1 | Context affects meaning | Where and how a system is used changes what it means and what role it plays. | Where will this be used, by whom and under what pressure? | Lecture 2B |
| 2 | Not value-neutral | Design choices favor some people, so use creates winners and losers. | Who benefits, who pays and who decided? | Lecture 2B |
| 3 | Paradoxical effects | Use has multiple effects, some intended, some unintended, some the opposite of the purpose. | What will a reasonable person do in response to this rule? | Lecture 2B |
| 4 | Ethical aspects | Building and using systems raises questions of privacy, access and fairness. | Do we need this data, who sees it and why? | Lecture 2B |
| 5 | Configurable, with options | Systems are assembled from components into a unique configuration for each organization. | What did we choose, what did we configure and who owns each setting? | Today |
| 6 | Follows trajectories | Components evolve through versions, so history and future constrain the present. | Where is each component heading, and what does that do to our plan? | Today |
| 7 | Co-evolution | Design, development and use shape each other over the whole life of a system. | How will we hear what use teaches us, and who decides what changes? | Today |

{{svg: w15b-seven-ideas.svg | A rounded boundary labeled context holds two groups of boxes: ideas 2 to 4 on use and its consequences, and ideas 5 to 7 on structure and time, with a strip naming the three consequences of ICTs along the bottom | The seven ideas as one picture. Idea 1 is the frame, ideas 2 to 4 describe what use produces, and ideas 5 to 7 describe what a system is made of and how it changes through time.}}

Read the picture from the outside in. Idea 1 is the frame: everything else happens inside a setting. Ideas 2 to 4 describe what use produces: values that favor someone, effects that surprise, obligations that follow from data. Ideas 5 to 7 describe the system itself: a configuration of parts, each with a history, changing together with its users. The first four you have practiced. The next sections sharpen them with new Pulse situations and then spend most of their time on the last three.

## Ideas 1 to 4 revisited: context, values, paradox and ethics

Lecture 2B built these four with the priority waitlist, the fill-rate report and the downtime loop. Here each one gets a new Pulse situation and a working test, so that you hold it as a tool and not as a vocabulary word.

### Idea 1: context changes what a system means

Picture the same check-in console on a Saturday morning at two studios. At Riverside a part-time student at the desk sees a screen that must answer in two seconds because a queue is forming. At Harbor, where the case packet warns that Wi-Fi was not built for a business-critical system, the same screen is a source of anxiety because it might freeze. The software is identical and the meaning is not. Context has a physical layer (Wi-Fi, room layout), a social layer (turnover, who trusts whom) and an institutional layer: instructors are mostly part-time or on contract, the vendor contract sets what can be changed, and habits decide who may override a booking.

A useful test is to describe one feature three times, once for each of three roles or studios. If the three descriptions disagree about what the feature is for, you have found a context problem, and the requirements gathered from only one of those roles describe a different system from the one the others will meet. Observation helps here, with one caution that applies to the observation technique from Week 4: people behave differently when they know they are being watched, the Hawthorne effect, so pair observation with other techniques.

### Idea 2: values, with a short audit

Lecture 2B showed a table of embedded values. In practice an analyst needs something quicker, so use three questions on any rule, default or report: who benefits, who pays and who decided. Add a fourth for the long run: can it be changed later, and by whom?

Apply it to cancellation. The canonical Booking state machine lets a Confirmed booking be cancelled by the member before class start. Suppose a sponsor wants a stricter cutoff, for example two hours before class instead of any time before it (an illustrative change). That is a design choice with a winner: studios that dislike empty bikes and members on waitlists who gain seats earlier. It also has a payer: members with unpredictable days, such as shift workers and parents. Neither side is wicked. The decision encodes whose uncertainty counts, and it lives in a guard on a transition, which is why it belongs in the requirements and not in a developer's head. If a packaged platform ships with a default cutoff, someone else has already answered the first question for you.

### Idea 3: paradox, and how it arises

A paradoxical effect has a recognizable mechanism. A rule changes what is cheap or costly. People respond sensibly. The response defeats the purpose of the rule. Take auto-promotion from the waitlist, the heart of FR-03, which exists to lower the no-show rate from the case packet's baseline of about 12 percent toward the 6 to 8 percent target. Suppose joining a waitlist costs nothing. A member who wants a 6 p.m. class joins the waitlists for three classes that evening, intending to take whichever offer arrives first. The other two promotions go to someone who has already made other plans and does not show. The feature built to cut no-shows manufactures a new kind of them. This is an illustration, not a prediction, but notice how a reasonable person produced it.

Two habits catch such effects. Before go-live, run a pre-mortem: assume it is six months later, the no-show rate has not moved, and list the reasons. After go-live, hold a post-implementation review that compares the measured result with the business case instead of assuming the case came true. Keep three words apart: an intended effect is in the business case, an unintended effect is a side effect nobody planned (harmless, helpful or harmful), and a paradoxical effect is the special case where the outcome works against the purpose.

### Idea 4: ethics as a design property

Ethics is not a separate phase. PBMS will hold attendance and lateness, which associate checked whom in, and equipment logs that name coordinators. The six-question checklist from Lecture 2B (need, access, purpose, retention and accuracy, fairness, transparency) still applies. What is worth adding at the end of the course is where in the lifecycle each question gets its answer, because an ethical commitment that is not built into an artifact is only a wish.

| Ethical question | Where the answer is built | Pulse Fitness example |
|---|---|---|
| Do we need this data, and for what purpose? | Requirements and use-case descriptions | Record a purpose for each personal data item, or drop the item |
| Who may see it? | Architecture and screens | Role-based access: front desk sees today's roster, not payment history |
| How long do we keep it? | Data management layer | A retention rule for cancelled members' booking history |
| Is the rule fair? | Business rules, guards, state machine | The waitlist ordering rule is explicit and explainable to a member |
| Can we explain it plainly? | Screens, training, policy | A short notice saying what check-in records about the associate |

The data layer work of Week 11 suggests a simple principle: a column that is never created can never leak. Law is a floor, not a ceiling, and the Association for Computing Machinery (ACM) Code of Ethics and Professional Conduct asks professionals to avoid harm, be fair and respect privacy. An analyst's practical duty is to raise the concern, document it and make sure the sponsor has heard it.

## Idea 5: configurability and optionality

### A system is an assembly

The first four ideas are about use. The fifth is about what the system is. An ICT system is rarely one thing. It is a collection of distinct components, many nearly commodities, assembled into a collection that is unique to each organization. Two companies can buy the same booking package and end up with different systems, because they pair it with different gateways, hardware and networks, set it up with different rules, and wrap different people and routines around it. The unit that matters is the sociotechnical network, the technical parts plus the practices and people that make them work.

### Pulse's configuration

Suppose Pulse follows the Week 8 worked example and buys a packaged booking and membership platform while building equipment tracking and reporting itself. The technical part of the configuration then includes the platform, the custom equipment module, the existing payment gateway (kept, as the case packet requires), a notification provider, a cloud host, tablets at four desks and the studio Wi-Fi. The people part includes the desk routine, a super-user on each shift, the managers' weekly review and instructors' habits for holding seats. Put them together and you have a configuration nobody else has. The old configuration was ClassSpot, FitBill and a paper binder, and it had the same property.

### Choosing and configuring

Options appear twice. Before the build you choose components: which platform, which gateway, which host. After the build you configure settings: the waitlist ordering rule, the cancellation cutoff, the notification timing, the tier priorities, the definition of a no-show in reports. Each setting is a small design decision with its own winners and losers, so each needs an owner. Imagine the Eastgate manager sets a six-hour cancellation cutoff while the other studios use twelve (both illustrative) and members who train at two studios discover the difference by being refused. The tension is real: local flexibility pleases managers, and a cross-studio system promises consistency. Neither answer is wrong, but someone must decide it on purpose.

### Optionality has a price

An option is a way of keeping a future open. An adapter around the payment gateway means Pulse could switch providers by changing one class, the Adapter pattern from Week 10 and the low-coupling principle from Week 8. That option is not free: it costs design and testing effort now. The practical rule is to pay for options at boundaries that are likely to move, such as the gateway, the notification provider and hosting, and not everywhere. A system with an option at every joint is expensive to build and hard to understand.

What the analyst does with this idea:

- Keep a configuration inventory: every component, its version, its owner and every setting that someone can change.
- Give each setting a named owner and a change process, so that local tuning does not quietly become a policy.
- Draw the configuration honestly, including nodes that other parties run, as the deployment diagram workshop required.
- Distrust the sentence "they use the same package, so we will get their results".

## Idea 6: trajectories and path dependence

### Components have histories and futures

Every component of a configuration is a series of versions with a past and an expected future. Vendors publish roadmaps, announce end-of-support dates and change their prices. Pulse already lives inside a trajectory that ended: ClassSpot is discontinuing its small-business tier in eight months, and that fact, not a strategy workshop, is why PBMS exists. A component's trajectory can become your project.

{{svg: w15b-trajectories.svg | A timeline from month 0 to month 16 with four rows: Pulse milestones, ClassSpot ending at month 8, three releases of an illustrative booking platform, and an illustrative payment gateway interface whose version 2 is retired at month 14 after version 3 appears at month 9 | Pulse's decisions sit among component trajectories that run on other parties' schedules. Only ClassSpot's month 8 end and the Northside opening at about month 10 come from the case packet; the other bars are illustrative.}}

Read the diagram by rows. The platform's releases arrive on the vendor's calendar, so the Northside opening lands in the middle of release 5, and a regression test plan has to expect that. The gateway shows an overlap window in which both versions work. That window is a gift, because migration can happen at a calm moment, and an analyst who has asked for the support dates in advance can plan to use it. The last bar, the point where version 2 disappears, is a deadline set by someone else.

### Path dependence inside your own project

Trajectories are not only outside the project. Each decision you make narrows later ones, and the narrowing grows as data accumulates. A choice that cost an afternoon on paper in Week 6 costs a migration once 9,000 members' bookings are live. The reflection in Assignment 6 asks you to name one such decision from your own work. These are Pulse examples to compare against yours.

| Decision | When | What it later constrained | How to keep the cost down |
|---|---|---|---|
| Booking status modeled as seven named states | Weeks 6 and 7 | Screen messages, reports, notifications, test cases | Keep one list of states and derive the rest from it |
| Waitlist order stored as tier and time of joining, not a position number | Week 11 | Promotions after cancellations, the position shown to a member | Compute position when needed, so a joiner does not rewrite everyone's row |
| Payment gateway reached through an adapter | Week 10 | Any future gateway change | Test the adapter against the real interface on a schedule |
| Hybrid strategy: buy the platform, build equipment tracking | Week 8 | Upkeep of the custom module stays with Pulse for good | Put its maintenance in the operating budget from the start |
| Cloud hosting with a standby database | Week 13 | Recurring cost, backup routine, who restores | Keep these in the operating line and in the decision log |

### Analyst moves for trajectories

- Ask each vendor for its roadmap, its support dates and its terms for exporting your data. The Week 8 demonstration conditions (data export, a price for a fifth studio) were trajectory questions in disguise.
- Wrap outside components, so that a new version touches one place.
- Record versions and end-of-support dates in the decision log and the configuration inventory.
- Budget for maintenance. The case packet's $310,000 is a one-time ceiling, with hosting and subscriptions on a separate operating line, and trajectories live on the operating line.
- Do not treat a roadmap as destiny. Vendors change their minds, so hedge with exit rights and clean interfaces.

## Idea 7: co-evolution of design, development and use

### The system in use is not the system delivered

The seventh idea says the first six keep interacting for the whole life of a system. Design, development and use shape each other. Design is an ongoing conversation among developers and between developers and the people who will use the system. Even project selection is shaped by politics and strategy: who sponsors, which problem gets funded, what the sponsor must show the owner. Implementation is a social process. The result is technology-in-use, which is what the system becomes in daily practice, workarounds included.

Follow it at Pulse. A week after the Riverside go-live, the front desk keeps a paper note beside the console listing regulars who need a seat held. That note is a workaround, and a workaround is a requirement that nobody has written yet. Two months later, instructors ask for a way to pin seats for their regulars, the worry the case packet recorded on day one. Six months later managers redefine what the weekly report counts as a no-show. None of this means the analysis was poor. It means use taught something the analysis could not.

### Three loops

- **Use to requirements.** Workarounds and requests reveal needs. Treat them as discovery.
- **Use to context.** Once members get automatic promotion at Riverside, they expect it at Eastgate, so the setting changes.
- **Design to use.** Rules teach people how to behave, as the waitlist hedging example showed.

### Governing co-evolution

Change after launch is certain, so the question is whether it is governed. A helpful triage question for a request is: does it serve a goal in the business case, or does it reveal a goal we missed, and who loses if we grant it? Calling every request scope creep ignores the second possibility. Four practices make change governable:

- A channel for requests, and a named owner who decides.
- A cadence: a review at about ninety days, then at regular intervals.
- Living artifacts: keep the traceability matrix and the models current, so that you can judge a change by its ripple.
- Tests as memory: an automated test records what was agreed, so a change that breaks agreed behavior is noticed.

Adaptive methods from Week 4 build co-evolution into the process through short cycles and user feedback. A predictive plan needs an explicit change-control process and maintenance releases to do the same job. After go-live, both become the support, maintenance and assessment work that Lecture 15A described.

### Putting numbers on the review

A post-implementation review compares measured results with the business case. For Pulse that means booking complaints against the target of under 40 a month (from about 150), no-shows against 6 to 8 percent (from about 12 percent) and members retained, the assumption on which most of the Lecture 3A payback figure rested. Co-evolution adds one more duty. If behavior has changed so much that a metric no longer measures what it was meant to, say so and revise the metric instead of forcing the data to fit.

## Applying the seven ideas across the lifecycle

The ideas are not a phase. They are a pass you make over the work at each phase, asking where each idea is most likely to bite and where you will record the answer.

| Phase | Ideas most likely to bite | Question to ask | Where you record the answer |
|---|---|---|---|
| Planning | 1, 2, 6 | Who surrounds the system, who gains or loses, and which components have fixed end dates? | Stakeholder analysis, business case assumptions |
| Analysis | 1, 2, 4 | Have we heard the groups that lose? Why do we need each item of personal data? | Requirements, use-case descriptions, trace notes |
| Design | 2, 4, 5, 6 | Which defaults encode values? Where are the component boundaries? | Strategy recommendation, method specifications, deployment diagram, decision log |
| Implementation | 1, 3, 4 | Do tests include reasonable misuse? Do training and policy fit each setting? | Test plan, conversion and training plan |
| Operation | 3, 6, 7 | Did the target move for the right reason? What is changing under us? Who decides changes? | Post-implementation review, change queue, configuration inventory |

A five-minute pass before each sign-off uses seven short questions, one per idea: Where will this be used and by whom? Who benefits, who pays and who decided? What will a reasonable person do in response? Do we need this data and who sees it? What did we choose, what did we configure and who owns it? Where is each component heading? How will we hear what use teaches us? If you cannot answer one, that is the finding.

## The whole course on one map

The SDLC from Week 3 has four phases: planning, analysis, design and implementation. Every week of the course produced an artifact that belongs in one of them, and the artifacts are not independent. Each is built from earlier ones and checked against them.

{{svg: w15b-course-map.svg | A concept map with a foundations band across the top, four SDLC phase columns listing the course topics and weeks, a dashed arrow showing findings returning to earlier phases, and a social informatics band across the bottom | The whole course on one map. Planning, analysis, design and implementation hold the artifacts. The dashed arrow reminds you that findings travel backward, and the bottom band shows that social informatics runs through every phase.}}

### What each phase produces and how it is checked

- **Planning** produces a decision to proceed. It is checked by the three feasibility lenses (technical, economic, organizational), a payback check and an honest do-nothing option.
- **Analysis** produces requirements and models: use cases, a class model and behavioral models. They are checked by traceability (every use case traces to a requirement, every requirement to a model) and by balancing (every state machine event appears as a message somewhere, every class is used by some behavior).
- **Design** turns the models into a buildable plan: strategy, layers, method specifications, data, screens and architecture. It is checked by verifying fidelity back to analysis, by coupling, cohesion and instability, and by tracing each nonfunctional requirement to an architecture decision.
- **Implementation** builds, tests and delivers. Four levels of testing each point back to something specified: unit tests to method specifications, integration tests to the architecture, system tests to the requirements and nonfunctional targets, and acceptance tests to the users' needs. Conversion and change management then move the people and the data.

Verification asks whether we built it right. Validation asks whether we built the right thing. The checks above include both, and the social informatics pass is mostly validation.

### Three threads through every phase

1. **Traceability.** If you can follow a requirement from its source to its test and rollout, you can judge any change by its ripple.
2. **Trade-offs written down.** The strategy matrix with constraints screened before scores, the decision log with serve-and-strain marks and the owners of accepted tensions are all the same habit.
3. **Social context.** The seven ideas, applied as a pass at each phase.

{{widget: course-sdlc-map | Explore the fourteen artifacts of the course. Pick a Pulse change, mark the artifacts you think must change, reveal the ripple and compare, or switch to the seven-ideas view to see where each idea bites and what the analyst does.}}

Use the widget in three steps. In the plain map, select a few artifacts and read what each answers and what feeds it. In Apply a change, choose a change before you look at any answer, mark the artifacts you expect to be rewritten, then reveal the ripple. Pay attention to how few cells light up for the Northside change and how many for the instructor request. In the seven-ideas view, pick an idea and see the artifacts where it bites hardest.

## One requirement through the whole lifecycle

The best way to see the course as one thing is to follow one requirement all the way through. Take FR-03 from Assignment 2: the system shall auto-promote the next waitlisted member when a spot opens.

{{svg: w15b-requirement-thread.svg | Twelve boxes in three rows follow FR-03 from the booking complaints problem through requirement, use case, class model, state machine, build or buy demonstration, method specification, data, screen, architecture, test and rollout | One requirement, twelve artifacts. The shaded boxes all depend on one definition of next in line, Elite priority first and then time of joining.}}

| Step | Weeks | Artifact | What verifies it | Idea most likely to bite |
|---|---|---|---|---|
| 1. Problem | 1 to 3 | About 150 booking complaints a month; target under 40 | Business case and feasibility lenses | 6 (the ClassSpot end date) |
| 2. Requirement | 4 and 5 | FR-03 with a source in the case packet | Quality checks; entry in the traceability matrix | 2 (whose queue order?) |
| 3. Use case | 5 | Join Waitlist extends Book a Class at the extension point class is full | Include versus extend rules; trace to FR-03 | 1 |
| 4. Class model | 6 | ClassSession holds Bookings; Booking has a status | Check against use cases; multiplicities | 5 |
| 5. State machine | 7 | Waitlisted to Confirmed on spotOpened when next in line | Guards do not overlap; events appear in sequences | 2, 3 |
| 6. Strategy | 8 | A demonstration of the Elite priority waitlist before any contract | Hard-constraint screen, then weighted matrix | 5, 6 |
| 7. Method spec | 10 | promoteNext with a precondition (a seat opened) and a postcondition (one booking confirmed) | Contract review | 5 |
| 8. Data | 11 | Tier and join time stored; order computed when needed | Mapping from the class model | 4 |
| 9. Screen | 12 | Class-full screen with join-waitlist and the member's position | Six interface principles audit | 1, 4 |
| 10. Architecture | 13 | Promotion runs on the server; notices go through an outside provider | Nonfunctional trace; failure walkthrough | 6 |
| 11. Test | 14 | Cancel in a full class and check that the first in line is confirmed | Test plan traced to FR-03 | 3 |
| 12. Rollout and review | 15 | Phased by studio; no-show rate watched against the 12 percent baseline | Post-implementation review | 3, 7 |

Three observations make the table useful. First, the phrase next in line appears in at least six of these artifacts. If each author defines it separately, the definitions drift, which is exactly what the Week 8 review log found when it showed that the waitlist order was undefined in the models. A single definition, written once and traced, removes the drift. Second, the idea column is never empty: no step is purely technical. Third, a change to the rule, such as the one in the worked example below, touches every shaded box, and the traceability matrix is what tells you which ones before you begin.

## Final review: choosing the right tool

The midterm review in Lecture 9A organized the first half of the course by decision, and the same approach works for the whole course. Instead of memorizing topics, learn to hear a question and name the tool that answers it.

| If the question is | Reach for | Taught in |
|---|---|---|
| Is this worth doing, and can we? | Three feasibility lenses, business case, payback and its key assumption | Week 3 |
| How should we run the work? | Methodology fit by clarity, risk, urgency and team; most programs are hybrid | Week 4 |
| What do users need, and how well? | The five gathering techniques; functional versus nonfunctional; quality checks | Week 4 |
| Does every requirement lead somewhere? | Traceability matrix, as-is and to-be | Week 5 |
| What can each actor do? | Use-case diagram and fully dressed description | Week 5 |
| What must the system know? | Class diagram, CRC cards | Week 6 |
| What happens, in what order, and how does an object's life run? | Activity, sequence, state machine | Week 7 |
| Build, buy or outsource? | Strategy matrix with hard-constraint screens first | Week 8 |
| Is the design tangled? | Coupling, cohesion, connascence, instability | Week 8 |
| How exactly does a class behave, and has this problem been solved? | Contracts, specifications, design patterns | Week 10 |
| How do we store and reach the data? | Persistence choice, data access layer, CRUD mapping | Week 11 |
| Is the screen usable? | Six interface principles, navigation, input validation, wireframes | Week 12 |
| Where does it run and what does failure cost? | NFR targets, architecture decisions, deployment diagram | Week 13 |
| Does it work? | Unit, integration, system and acceptance testing; defect tracking | Week 14 |
| How do we move people and data over? | Conversion strategy, change management, training | Week 15, Lecture A |
| What will it do to people and the organization over time? | The seven social informatics ideas | Weeks 2 and 15 |

### Distinctions to keep straight

- **Include versus extend.** Include is mandatory, reusable behavior of the base use case; extend is optional or conditional behavior added at an extension point. Verify Active Membership is included in Book a Class; Join Waitlist extends it.
- **Aggregation versus composition.** Aggregation is a whole-part link in which the part can outlive the whole (hollow diamond). Composition ties the part's life to one whole (filled diamond).
- **Class diagram versus database diagram.** A class diagram models what the business knows and does; a database diagram models storage.
- **Precondition, postcondition, invariant.** What must hold before a call, what the call guarantees afterward, and what is always true.
- **Deferred event.** A deferred event is held in a pool until the object reaches a state that can handle it.
- **Coupling, cohesion and instability.** Between modules (keep low), within a module (keep high), and I = Ce / (Ca + Ce).
- **Architectures.** Server-based, client-based (clients do presentation, application and data-access logic and the file server only stores files) and client-server in two-tier, three-tier and n-tier form. Three-tier or n-tier client-server, often on a cloud, is the mainstream pattern today.
- **NoSQL.** MongoDB is a document store with JSON-like documents, not an object-oriented database; time-series stores are another NoSQL family.
- **Scrum.** A lightweight framework with defined roles (Product Owner, Scrum Master, developers) and self-managing teams. It is one Agile framework, not a synonym for Agile.
- **Hype cycle.** After the peak of inflated expectations comes the Trough of Disillusionment, then the slope of enlightenment and the plateau of productivity.
- **Conversion.** Direct versus parallel is the style; pilot, phased and simultaneous is the location; whole system versus modular is the scope. The document is a conversion plan.
- **Hawthorne effect.** People change their behavior when they know they are observed, which is a caution for the observation technique.

### Five habits of a good analyst

1. Trace it: know where each requirement came from and where it went.
2. Check each artifact against its neighbors before you trust it.
3. Put constraints before scores, so a hard limit cannot be bought off with points.
4. Write the trade-off down with an owner, including the ones you accept.
5. Plan to look after go-live, because the system will keep changing and so will its setting.

To study, take the map and tell the story of one requirement from FR-03 to the review without notes, then tell it again for a second requirement such as FR-08, equipment issue logging in under two minutes. Wherever you stall, that is the week to reread.

## Pulse Fitness worked example

At Pulse Fitness, the sponsor, Renee Okafor, proposes a change after the first quarter of operation: extend the priority waitlist from Elite members to Premium members, so that Premium members also go ahead of Basic members when a seat opens. You are the systems analyst. Work through the change with the ripple view and the seven-idea pass. All member names and queue arrangements below are illustrative assumptions for the exercise; the tier names and the Elite priority come from the case packet.

**Step 1: make the rule concrete.** A full class has six people waiting, in order of joining: Ana (Basic), Ben (Premium), Chen (Elite), Dee (Basic), Eli (Premium) and Fay (Elite). The current rule puts Elite first and then everyone else by time of joining. The proposed rule ranks Elite, then Premium, then Basic, with time of joining inside each tier.

| Place in the promotion order | Current rule | Proposed rule |
|---|---|---|
| 1 | Chen (Elite) | Chen (Elite) |
| 2 | Fay (Elite) | Fay (Elite) |
| 3 | Ana (Basic) | Ben (Premium) |
| 4 | Ben (Premium) | Eli (Premium) |
| 5 | Dee (Basic) | Ana (Basic) |
| 6 | Eli (Premium) | Dee (Basic) |

If two or three seats typically open before a full class (an illustrative figure), Ana, who joined first, is promoted under the current rule when three seats open and under the proposed rule only when five open. In this queue a Basic member would almost never get in. That is the winners and losers pattern from Lecture 2B in six lines.

**Step 2: find the ripple.** Use the map. Four artifacts must change and several need review.

| Artifact | Effect | Action |
|---|---|---|
| Requirement FR-03 | Must change: the wording and every trace link | Edit the requirement first, then follow the matrix forward |
| Booking state machine | Must change: the guard next in line needs a new definition | Redefine the guard once and refer to it from the sequence diagrams |
| promoteNext method specification | Must change: ordering rule and postcondition | Keep the order as a replaceable sort key |
| Test plan | Must change: ordering cases | Add mixed-tier cases like the table above |
| Vendor demonstration (Week 8 condition) | Review: the platform must support two priority tiers | Repeat the scripted demonstration |
| Data layer | Review: queries sort by tier rank, then time | Check indexes; keep join time and tier, compute position |
| Screens and communication | Review: position shown to a member now means something new | Reword the position text; tell members before the rule applies |

The architecture needs no change. That is itself information.

**Step 3: run the seven-idea pass.**

| Idea | Finding |
|---|---|
| 1 Context | Instructors whose regulars are Basic members will hear about the rule at the desk, not from corporate. |
| 2 Not value-neutral | The rule moves access toward higher-paying members and away from Basic members who joined first. |
| 3 Paradox | If Basic members stop trusting the waitlist they may book more classes as a hedge or leave, which raises no-shows or churn. |
| 4 Ethics | Treating members by tier is lawful and still needs a plain explanation they would accept. |
| 5 Configurability | The tier order should be a setting with an owner and a change process, not code. |
| 6 Trajectories | Decide whether a member who upgrades while waiting moves up. The platform's roadmap may or may not support that. |
| 7 Co-evolution | This is one of many rule changes to come. A governed channel and a 90-day review make it routine. |

**Step 4: recommend.** Do not ship the change as asked. Present the arithmetic to Renee and recommend a one-studio pilot with a measure agreed in advance, for example Basic member cancellations and complaints compared with the other three studios. Define next in line once, in one named rule, and reference it everywhere. Record the upgrade-while-waiting decision, the owner of the setting and the review date in the decision log. If the pilot shows a cost that the sponsor still accepts, the change goes ahead with its cost written down, which is what deciding knowingly means.

## Common mistakes

- **Treating social informatics as a stakeholder meeting at the end.** The ideas are a pass you make at every phase, and the cheapest time to find a loser is before the design hardens.
- **Reading "not value-neutral" as "technology decides" or as "every choice is a villain".** The same waitlist can be run fairly or unfairly. The claim is only that design choices favor someone, and that the analyst should notice and make them visible.
- **Calling every post-launch request scope creep.** Use teaches things analysis could not. Triage by asking whether the request serves a goal in the business case or reveals a missing one, and who loses.
- **Choosing a component without looking at its trajectory.** Ask for the roadmap, the support dates and the export terms, and wrap the component so that a new version touches one place.
- **Studying the course as separate topics.** If you cannot follow one requirement across the artifacts, the models will drift apart in practice and in the exam.

## Check yourself

{{check
q: Two fitness chains buy the same booking package and get different results. Which social informatics idea explains this best?
a: Systems are configurable, so each organization assembles its own mix of components, settings and routines | correct
a: Technology is value-neutral, so results depend only on how hard people try
a: Systems follow trajectories, so the older chain always has the better version
why: Configurability says an ICT system is a unique assembly of parts and practices for each organization, so the same package produces different networks. Trajectories concern how components change over versions, which is a different question.
}}

{{check
q: The payment gateway announces that its current interface version will stop working on a fixed date. What is the best analyst response, and which idea is it?
a: Wait for the date and then fix whatever breaks; this is a paradoxical effect
a: Plan the migration inside the overlap window and confine the change behind the payment adapter; this is a trajectory | correct
a: Ask the sponsor to add a new feature to compensate; this is co-evolution
why: A component's version history and end dates are its trajectory. An adapter limits the change to one place, and an overlap window gives time to migrate. Waiting wastes the option you paid for.
}}

{{check
q: Waitlists grow, yet the no-show rate does not fall, because members join several waitlists and take whichever offer comes first. What is this?
a: A paradoxical effect, because a feature meant to reduce no-shows produces a new kind of no-show | correct
a: An ethical violation by the members who hedge
a: Proof that the waitlist requirement was wrong and should be removed
why: The members responded sensibly to a rule that costs nothing, and the response works against the purpose of the feature. The fix is to examine the incentive, for example with a confirm window, and then measure again.
}}

{{check
q: Two months after go-live, instructors ask to pin seats for their regulars. Which reading best fits co-evolution?
a: It is scope creep, so the request should be declined because the requirements were signed off
a: It is a signal from technology-in-use, so triage it against the business case and run it through the lifecycle as a new requirement | correct
a: It is a defect in the original design, so the analyst should patch the database directly
why: Co-evolution says use reveals needs that analysis could not. Treat the request as a candidate requirement with an owner and a winners and losers check, then follow its ripple through the artifacts.
}}

{{check
q: The sponsor changes the rule behind FR-03. Which artifact is the earliest one that must change?
a: The test plan, because tests run last
a: The deployment diagram, because rules run on servers
a: The requirement FR-03 itself, because every later artifact traces back to it | correct
why: A change that alters what the system must do starts at the requirement and flows forward through the traced models, specifications and tests. The deployment diagram usually does not change for a rule change.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 3 or 4 students.

**Scenario.** It is 90 days after the Riverside go-live of PBMS. The steering group asks you to run the first post-implementation review. Your team receives six observations. Each one is an illustrative scenario for the exercise.

1. Front-desk staff at Harbor keep a paper list of regulars next to the console.
2. Waitlists have doubled in length, but the no-show rate has not fallen from the 12 percent baseline.
3. The booking platform's vendor announces that the next major release will drop the export format that the equipment module reads.
4. The Eastgate manager set a six-hour cancellation cutoff while the other studios use twelve, and members who train at two studios are complaining.
5. Instructors want to hold seats for regulars, and nobody owns the decision.
6. A manager used check-in times to criticize a part-time associate in front of the team.

**Steps**

1. (0 to 8 minutes) For each observation, name the one or two social informatics ideas that best explain it, and write a one-sentence reason that points to something in the observation.
2. (8 to 15 minutes) Using the course SDLC map, mark for each observation the artifact that should have anticipated it and the artifact that must now be updated. Name the earliest one.
3. (15 to 23 minutes) Write a response for each: what changes, who owns the decision, and one measure that will show whether the response worked.
4. (23 to 28 minutes) Choose the two observations with the highest risk to members or staff, and write one sentence on who loses and how you would reduce the loss.
5. (28 to 30 minutes) Swap with another team and check that every response has an owner and a measure.

**Deliverable:** One page with a six-row table (idea, earliest artifact affected, response, owner, measure) and two sentences on the highest-risk observations.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Ideas are matched to evidence in each observation; artifacts named on the map are correct and the earliest affected one is identified | 10 |
| Pulse Fitness fit | Responses use case facts (tiers, studios, the 12 percent baseline, front-desk turnover) and respect the constraints of the project | 8 |
| Clarity | One readable page; every response has an owner and a measurable check; the highest-risk items are easy to find | 7 |

## Summary

Social informatics says that an information system is a social object as well as a technical one. Its seven ideas are that context affects meaning, that design is not value-neutral, that use has multiple and sometimes paradoxical effects, that systems raise ethical questions, that systems are configurable assemblies, that components follow trajectories, and that design, development and use co-evolve. The last three are structural and temporal: each organization ends up with a unique configuration, every component has a history that narrows later choices, and the system in use keeps changing with its users. The whole course is one chain of artifacts, each built from earlier ones and checked against them, and following FR-03 shows how a single idea such as next in line has to stay identical in six places. A change enters the chain at its earliest affected artifact and flows forward, which is why traceability and a post-implementation review matter. The final review is a decision guide: hear a question, name the tool.

## What's next

This is the last lecture. Finish Assignment 6, which asks you to synthesize your UI design, conversion plan and change risks across the semester; the week overview shows the due date. Then use the map and the distinctions list to prepare for the final exam, whose format and rules are on the exam page. After the course, the same habits apply in any project: trace it, check it, write the trade-off down, and look again after launch.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, the installation and operations chapter (Chapter 13 in the course reading plan): conversion, change management and post-implementation activities that frame the social context of a system.
- Kling, R., Rosenbaum, H. and Sawyer, S. (2005). *Understanding and Communicating Social Informatics*. A book-length introduction that organizes the field's key ideas; the basis for the seven ideas in this lecture. Verify exact citation details against the assigned social informatics readings.
- Orlikowski, W. J. (2000). Using technology and constituting structures: a practice lens for studying technology in organizations. *Organization Science*. The source of the practice view behind technology-in-use: people shape what a system becomes by how they use it.
- Association for Computing Machinery, *ACM Code of Ethics and Professional Conduct*. The professional standard behind the ethics checklist: avoid harm, be fair, respect privacy and be honest.
- Pulse Fitness case packet (course materials): the company, the PBMS scope, the constraints and the baseline figures. The ClassSpot end date and the Northside opening are case facts. Every other figure in this lecture, including release and gateway dates, queue examples and review intervals, is an illustrative assumption for the exercise.
