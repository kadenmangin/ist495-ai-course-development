---
week: 15
lecture: b
title: Social informatics and course synthesis
status: gap-filled
minutes: 60
objectives: CO-11, CO-10, CO-1
---

> Gap-filled lecture: no instructor deck exists for this topic, so it was drafted from the course notes, the earlier lectures, the textbook themes and the Pulse Fitness case packet. It is flagged for instructor review. Figures marked illustrative are values invented for this lecture, not facts from the case packet.

## Overview

A technology that works is not the same as a technology that has landed, because the social half of every information system keeps changing after the project team has gone home. This last lecture finishes social informatics by adding the three ideas that Lecture 2B promised: systems are configurable assemblies, components follow trajectories, and design, development and use co-evolve. With the four ideas you already know (context, values, paradoxical effects and ethics) they make a checklist of seven questions that an analyst can put to every phase of a project. The second half turns that checklist into a review of the whole course. You will see the system development life cycle (SDLC) as a single map, follow one Pulse Fitness requirement through twelve artifacts, practice predicting how far a change ripples, and rehearse the tools and distinctions that the final exam rewards. A worked example, the sponsor's request to widen the priority waitlist, ties it all together.

## Why it matters

Analysts are judged less on what they drew before sign-off than on what happens afterward. A system can pass every test and still stumble, because the desk keeps a paper list beside the console, because a vendor retires a component on its own timetable, or because a small rule change touches a dozen documents and nobody knows which. Social informatics supplies questions that surface those problems early, and the course map supplies the habit of checking every artifact against its neighbors. You will use both in Assignment 6, where you reflect on how an early decision of yours constrained a later one, and in the final exam, which is cumulative and weighted toward the later weeks. They also describe ordinary working life: a sponsor asks for something small, and your value lies in the ripple analysis and the recommendation, not in the typing.

## Learning objectives

- Put each of the seven social informatics ideas into your own words and apply each one to a Pulse Fitness situation by asking its question. (CO-11)
- Show how configurability, trajectories and co-evolution convert early design choices into later limits, and name two actions an analyst can take on each. (CO-11)
- Predict how far a proposed change ripples across the lifecycle artifacts, separate those that must change from those that only need review, and name the earliest artifact touched. (CO-1)
- Follow one requirement through every phase of the lifecycle, stating what artifact it becomes there, what checks that artifact and which question it answers. (CO-1)
- Choose the right tool when given a lifecycle question, and plan a post-implementation review that compares outcomes with the business case. (CO-10)

## Key terms

- **Social informatics**: the study of how information and communication technologies (ICTs) are designed, used and changed inside their social and institutional settings.
- **Sociotechnical network**: the whole assembly that makes a system work: technical components plus the practices, roles and people around them.
- **Configurability**: the finding that an ICT system is a collection of components and settings assembled differently by each organization, with choices made both when parts are selected and when they are configured.
- **Trajectory**: the series of versions a component goes through, with a past and an expected future that its owner, not you, controls.
- **Path dependence**: the way each early decision narrows later ones, so that changing it gets more expensive as data and dependent artifacts accumulate.
- **Technology-in-use**: what a system becomes in daily practice, including the workarounds, as opposed to the system as delivered.
- **Workaround**: a practice people invent to get a job done around the system; often a requirement nobody has written yet.
- **Co-evolution**: the continuing process in which design, development and use shape one another for the life of a system.
- **Ripple**: the set of artifacts affected by a change, split into those that must change and those that only need review.
- **Traceability matrix**: a table linking each requirement to the artifacts downstream of it, used to find the ripple of a change.
- **Verification and validation**: verification asks whether we built the thing right; validation asks whether we built the right thing.
- **Seven-idea pass**: a short review, one question per social informatics idea, run on the artifacts of each phase before sign-off.

## A system is a social object

### A note beside a working console

Picture the Riverside studio three months after the Pulse Booking and Membership System (PBMS) goes live. The data moved cleanly, the tests passed and no member lost a reservation. Yet a handwritten list of regulars now leans against the check-in console. No manager requested it and no policy forbids it. This small paper note illustrates what social informatics studies. The field begins from the observation that an information and communication technology (ICT) is never alone. It sits inside a culture, inside institutions with rules and budgets, and inside daily routines, and those surroundings shape how the technology is built, which setups are practical, how people take it up and what happens to the groups that depend on it. An information system is therefore both a technical object and a social one. You met the idea in Week 1 as the socio-technical view and in Lecture 2B as mutual shaping. Today it becomes a working checklist.

### The same package, different systems

Think of two kitchens handed the same recipe and the same oven. One turns out something wonderful every night and the other starts ordering takeout. Nobody blames the recipe. Now consider two fitness chains that purchase an identical booking package, with the same version and the same price. One flourishes and the other drifts back to spreadsheets. The software was never the difference. The first chain may have connected it to a different payment gateway and different tablets, set its waitlist rule one way where the other chose differently, and employed a desk crew that has worked together for years while its rival trains a new crew every semester. The package matched. The system, meaning the package together with its settings, devices, routines and people, did not. Remember this when someone claims that a rival uses the same tool, so we will get the same outcome.

### Three findings about ICTs

Studies of technology in workplaces keep returning to three findings.

1. **Interpretation differs.** People read a technology in different ways and so use it in different ways. The check-in console keeps the line moving for a part-time associate, offers a window onto operations for a studio manager, and may feel like surveillance to an instructor with a loyal following.
2. **Technology opens and closes options.** PBMS lets a member grab a seat from a phone, and in the same moment holds that member to capacity limits and cancellation rules.
3. **Control moves.** Whoever can see a roster, overrule a booking or pull a report gains an ability that someone else just lost.

Treat these as a lens. The seven ideas are what you notice when you look through it.

### The seven ideas as one picture

Idea one, context, is the outer frame: where and how a system is used changes what it means and what job it does, so everything else happens inside a particular setting. Ideas two to four cover what use produces. Technology is not value-neutral, so people end up on different sides of a design. Use has many effects, and some are paradoxical. And building and running systems raises ethical questions. Ideas five to seven cover the system itself and how it ages. Each organization assembles its own mix of parts (configurability). Every part has versions and a future (trajectories). And design, building and use keep reshaping one another (co-evolution). You rehearsed the first four in Lecture 2B. This lecture adds the other three and then puts all seven to work.

{{svg: w15b-seven-ideas.svg | A large boundary labelled context contains two groups of three boxes. The left group, what use produces, holds not value-neutral, paradoxical effects and ethical aspects. The right group, the system through time, holds configurable, trajectories and co-evolution. Each box shows the question an analyst asks | The seven social informatics ideas as one picture, with the analyst's question under each idea. Context is the frame around the other six.}}

### Findings, not laws

A word about status. These ideas are patterns that researchers found by studying real organizations. They are not physical laws, and none promises an outcome: no study says every system produces a paradox or that every rule hands someone an unfair advantage. They tell you where to point the flashlight. In practice each idea becomes one question. Where will this system live, and who will touch it? Who gains, who bears the cost, and who made the call? How might a sensible person bend this rule? Is the data needed, and who gets to see it? What did we pick, what did we configure, and who is responsible for it? Which parts are headed for retirement? How will we find out what daily use is teaching? Pilots run a checklist before every flight. It does not fly the plane. It keeps them from skipping something obvious.

### Idea one: context changes what a system means

Lecture 2B carried the first four ideas on three examples, a priority waitlist, a fill-rate report and an equipment downtime loop. Here each gets a new setting so that you carry it as a tool and not as an anecdote. Take one check-in screen at two studios on a busy Saturday. At Riverside the associate is a student with a line forming, and the screen must answer in about two seconds. At Harbor, the case packet reminds us that the wireless network was never designed to carry a business-critical system, so the very same screen carries a background worry that it will hang. The code is identical and the meaning is not. It helps to sort context into three layers: a **physical** layer (network, floor plan), a **social** layer (turnover, trust) and an **institutional** layer (contracts, who may override a booking).

**A test for context.** Pick a feature and ask three people, or three studios, what it is for. If the answers do not match you have found a context problem, and a requirements document built from one of those voices describes a system the other two will not recognize. Watching people work teaches context, but you know the catch from Week 4: people act differently under observation, which is the Hawthorne effect. Combine observation with interviews and with the paperwork people actually use. Give instructors particular attention. Many are contractors who built their own audiences on ClassSpot, and to them the console raises a question about who owns the relationship with their regulars. Same screen, different meaning: that gap is what context means.

## Ideas two to four as working questions

### Not value-neutral: who gains, who pays, who decided

Lecture 2B handed you a table, but on a busy project you want something faster. For any rule, default or report ask who gains, who pays and who made the call, then add a question about time: can this be changed later, and by whom? Run it on cancellation. In the canonical Booking state machine a Confirmed booking may be cancelled by the member until class starts. Now imagine, purely as an illustration, that the sponsor prefers a two-hour cutoff. Studios see fewer empty bikes and waitlisted members get seats sooner. The people who pay are members whose days are hard to predict, such as shift workers and parents. Nobody is a villain. The rule settles whose uncertainty counts, and the setting lives in a guard (the condition in square brackets) on a transition. Such rules belong in the requirements, with an owner. If a developer types the number into code late on a Friday, the choice is made by whoever holds the keyboard and nobody else knows a choice occurred.

### Paradoxical effects have a mechanism

Paradoxical effects follow a pattern in three beats: a rule makes something cheap or costly, people react sensibly, and the reaction undermines the rule's own purpose. Walk through requirement FR-03, automatic promotion from the waitlist, which exists to pull the no-show rate from about 12 percent toward the 6 to 8 percent target. Suppose joining a waitlist is free. A member wants a 6 p.m. class tonight, so she joins the lists for three different classes and plans to take whichever offer lands first. Two of those promotions then go to someone who already made other plans, and that person never arrives. The feature meant to reduce no-shows has produced a fresh batch. This is an illustration, not a forecast, but notice how sensible she was.

**Two habits help you catch these effects.** Before launch, hold a pre-mortem: pretend six months have passed, the no-show rate is stuck, and write down every reason you can think of. After launch, run a post-implementation review that measures the result and compares it with the business case instead of assuming the case came true. Keep three terms apart. An *intended* effect is one the business case promised. An *unintended* effect is a side effect nobody planned, and it may be harmless, welcome or harmful. A *paradoxical* effect is the narrow case where the result works against the technology's own goal. When a number moves the wrong way, ask which kind you face, because the remedies differ. A paradox needs a better incentive, not a lecture for your members.

### Ethics is built into artifacts

At the end of a course the useful move is to stop treating ethics as a topic and treat it as a property of your artifacts. PBMS will record who attended and who arrived late, which associate checked in whom, and equipment logs that carry a coordinator's name. You already own the six questions from Lecture 2B. What changes now is that each has an address.

| Ethical question | Where the answer is built |
|---|---|
| Need and purpose: do we need this data, and for what? | Requirements and use-case descriptions |
| Access: who may see it? | Architecture (roles, security) and the screens |
| Retention and accuracy: how long do we keep it, and can a person correct it? | Data layer design |
| Fairness: does a rule treat groups differently, and can we justify it? | Business rules and guards in the state machine |
| Transparency: could we explain it plainly to the person affected? | Screens, messages and training |

The data layer teaches one dependable rule: information you never record cannot be stolen or misused. If a report works without a member's reason for cancelling, leave the field out. Laws about privacy differ by place and change over time, so consulting a qualified lawyer is part of the job, but the law is a minimum, not a goal. Something can be legal and still unfair or intrusive enough to cost you trust. The code of ethics of the Association for Computing Machinery (ACM) asks professionals to avoid harm, treat people fairly and respect privacy. For an analyst the daily version is modest: raise the concern, put it in writing, and confirm the sponsor heard it.

### Try it: a red flag on the roster

Instructors would see a red flag next to any member who missed two classes without cancelling last month. State one value this encodes, who bears the cost, one paradoxical effect it could cause, and one ethical question you would put to the sponsor. Try it before reading on.

The value is dependability, with the studio's wish for full rooms ranked above members' flexibility. The cost falls on members dealing with illness, caregiving or shifting work hours, and on anyone who now has a label next to their name in front of an instructor. The paradox can run two ways. Flagged members may drift away, so rooms empty out. Or members may stop cancelling early, since a late miss and an early cancellation are only distinguishable if the rule defines the difference. The ethical questions come from the table: why collect it, who else can see it, how long does it stay, and can a member challenge it. If you landed on three of those, ideas one to four are working for you.

## Ideas five and six: configurability and trajectories

### Idea five: a system is an assembly

The first four ideas deal with use. Idea five asks what a system actually is. We say "the system" as though it were one object, but real systems are bundles. Inside are separate components, plenty of them close to off the shelf, and each organization fits them into a mix nobody else owns. Social informatics calls the whole bundle a **sociotechnical network**. It counts the machines, and it also counts the habits and people who make the machines worth having: the desk routine, the Monday review a manager runs, the instructor who turns up early to set up the room. Sketch only the hardware and you have drawn something that cannot operate on its own. What determines success is the network, and every organization has a different one.

Apply it to Pulse. Suppose Pulse follows the Week 8 worked example: it buys a packaged booking and membership platform and writes equipment tracking and reporting in house.

| Part of the configuration | Technical | Human |
|---|---|---|
| Core | Packaged booking and membership platform | A super-user on each shift |
| Built | Custom equipment module and reporting | Coordinators who log issues; managers' weekly review |
| Outside | Existing payment gateway (kept, per the case packet), notification provider, cloud host | Vendor support contacts |
| Edge | Tablets at four desks, studio Wi-Fi | The desk routine, instructors' habits for holding seats |

Added up, that is a combination found nowhere else. The old arrangement, ClassSpot with FitBill and a paper binder, was just as unique. No fitness chain has ever run on a standard-issue system.

### Options arrive in two waves, and each has a price

Choices arrive in two waves. Before the build you pick components: the platform, the gateway, the host. After the build you configure settings: how the waitlist is ordered, when cancellation closes, when messages go out, how tiers rank, and what the reports count as a no-show. Each setting is a small design decision with winners and losers, so each needs an owner. As an illustration, suppose the Eastgate manager picks a six-hour cancellation cutoff while the other three studios use twelve. A member who trains at two studios finds the gap by being turned away at the wrong desk. The pull is genuine: local freedom keeps managers happy, while a cross-studio system promises the same rules everywhere. Neither answer is wrong, but someone must choose on purpose and record the choice.

An option keeps a future open, and it costs something. Wrap the payment gateway in an adapter (the Adapter pattern from Week 10) and Pulse can switch providers by editing one class. That is the low-coupling principle from Week 8 earning its keep, yet building and testing the wrapper takes effort now. So spend on options where change is likeliest: the gateway, the messaging provider and the hosting. The inside of your booking logic is a poor place to spend. A system with an option at every seam is costly to build and hard to understand.

**What an analyst does about configurability.** Maintain a configuration inventory: every component, its version, its owner and every setting a person can change. Assign every setting an owner and a route for changes, so that tuning at one studio never hardens into company policy unnoticed. Draw the configuration as it really is, including machines that other parties operate, which is what the Week 13 deployment diagram workshop demanded. And be wary of anyone who argues that a rival's package guarantees a rival's results.

### Idea six: components follow trajectories

A trajectory is a run of versions with a history behind it and an expected future ahead. Vendors publish roadmaps, announce when support ends and revise prices, all on their own schedule. Pulse already sits inside a trajectory that finished: ClassSpot withdraws its small-business tier in 8 months. That date, rather than a planning workshop, is why this project exists. The path of a component can turn into your project, and an analyst who files the vendor roadmap as light reading may find it is the real schedule.

{{svg: w15b-trajectories.svg | A timeline from month zero to sixteen with four rows: Pulse milestones, the ClassSpot tier which is withdrawn at month eight, three illustrative booking platform releases with the Northside opening inside release five, and an illustrative payment gateway where version two is retired at month fourteen after version three appears at month nine | Pulse's decisions sit among component trajectories on other parties' calendars. Only the build or buy month, the conversion months, the ClassSpot end and the Northside opening come from the case packet; the release and gateway dates are illustrative.}}

Read the figure one row at a time. Pulse's own milestones are on top, and ClassSpot ends at month 8. The platform releases arrive on the vendor's calendar, and Northside, at about month 10, opens in the middle of release five, so the test plan should expect an upgrade in that window. The gateway row holds the useful lesson. From month 9 to month 14 both interface versions work. That **overlap window** is a gift: the move can happen at a calm moment, with testing and a rollback plan. The red block at the end is a deadline someone else set. Ask about support dates during design, when you choose a vendor, and the wall never surprises you in the middle of a Saturday rush. Vendors are not being difficult here. Their calendars are simply real inputs to your plan.

### Path dependence inside your own project

Trajectories are not only outside the project. Every decision you make narrows the next ones, and the squeeze tightens as data accumulates. This is path dependence.

| Early decision | What it later constrains | Why it gets costly |
|---|---|---|
| Model booking status as seven named states (Week 7) | Screen messages, reports, notifications and test cases | Every artifact copies the list, so keep one list and derive the rest |
| Store waitlist order as tier plus time of joining, not a position number (Week 11) | Every promotion and every position shown to a member | A stored position forces a rewrite of other rows each time an Elite member joins; computing the position avoids it |
| Wrap the payment gateway in an adapter (Week 10) | Any future gateway change | Limited to one place, which is the payoff |
| Hybrid strategy: custom equipment module (Week 8) | The operating budget | The module stays with Pulse for as long as the system runs, so its upkeep is an operating cost from day one |
| Cloud hosting with a standby database (Week 13) | Recurring cost, backups, who restores | The decision arrives with a monthly bill and a duty |

A choice that took an afternoon on paper in Week 6 becomes a data migration once 9,000 members' bookings are live. Assignment 6 asks you to name one decision from your own work that later boxed you in and to say what you would do differently. Think of that as training your eye for path dependence, not as admitting a mistake.

**What an analyst does about trajectories.** Ask every vendor where the product is headed, how long each version stays supported and how you get your data out if you leave (the conditions in the Week 8 demonstration, a data export and a quoted price for a fifth studio, were trajectory questions in costume). Put outside components behind a thin wrapper so a new version disturbs one spot. Log versions and end-of-support dates in the decision log and the inventory. Set money aside for upkeep: the case packet's $310,000 is a one-time ceiling, hosting and subscriptions sit on a separate operating line, and trajectories show up there. A roadmap is a promise by a company, and companies reconsider, so keep exit rights and tidy interfaces as your hedge. You are not trying to forecast. You are trying to stay ready for more than one future.

## Idea seven: co-evolution and governing change

### Technology-in-use

Idea seven says the first six never stop interacting. For as long as a system lives, design, development and use keep reshaping each other, and the outcome is **technology-in-use**: what the system becomes in everyday practice, workarounds and all. Trace it through Pulse. One week after the Riverside go-live, the desk has a paper list of regulars by the console. That is a workaround, and a workaround is a requirement that nobody has written down yet. Two months later, instructors ask for a way to pin seats for their regulars, the very worry the case packet noted on day one. Six months later, managers alter what the weekly report counts as a no-show. None of this proves the analysis was weak. It proves that use teaches lessons analysis cannot.

Social informatics makes three claims about how this unfolds. First, design is a continuing conversation among developers and between developers and future users, and it does not end when somebody signs off. Second, deciding which projects exist is shaped by politics and strategy: who sponsors, which problem is funded and what the sponsor must show the owner all influence the result, and even a budget cap carries someone's priorities. Third, implementation is a social process in which people learn, push back, adapt and coach each other. Picture implementation as installing software and you miss that staff are fitting the system into their work at the same moment, and will mold it as they go.

{{svg: w15b-co-evolution.svg | Three boxes, design and development, use, and context, joined by arrows. Use points back to design because workarounds reveal requirements, use points to context because it changes expectations, and design points to use because rules teach behavior. A dashed arrow shows context raising the next requirement | Three loops of co-evolution. Because design moves the context, you cannot freeze the context and design against it.}}

Picture three loops. The first runs from **use to requirements**: workarounds and requests expose needs, so treat them as discovery, not noise. The second runs from **use to context**: once Riverside members enjoy automatic promotion, Eastgate members expect it too, so the setting itself shifts and the next requirement is born there. The third runs from **design to use**: rules train behavior, as the waitlist hedging story showed, because a free waitlist teaches members to join everything. Combine the three and the conclusion is uncomfortable: you cannot hold the context still and design against it, because your design pushes the context to move. That is how a system can be correct at launch and off target a year later with nobody having erred.

### Governing change

Since change after launch will come regardless, the real question is whether anyone governs it. A good first screen for any request has two questions: does it advance a goal already in the business case, or does it expose a goal we overlooked, and either way, who loses if we approve it? Filing every request under scope creep throws away the second possibility. Four routines make change manageable:

- **A channel** for requests, with a named person who decides.
- **A cadence** of reviews, the first at around 90 days and further ones on a schedule.
- **Living artifacts**: models and a traceability matrix kept up to date, so any proposal can be judged by how far it spreads.
- **Tests as memory**: automated tests record what was agreed, so a change that breaks agreed behavior is caught by the team before members run into it.

Link this to the methodologies of Week 4. An adaptive approach has co-evolution built in, because short cycles and constant contact with users keep feeding lessons back. A predictive approach must supply the same function another way, through a formal change-control step and planned maintenance releases. Whichever you chose, once the system goes live the project turns into operations, and the work resembles the support, maintenance and assessment activities of Lecture 15A. The name of your methodology matters less than a pair of questions. When the system is in service, who learns what use is teaching, and who may decide what changes? If nobody can answer, co-evolution is happening anyway, unmanaged, and you can recognize it by the growing pile of workarounds.

### What the review compares

The post-implementation review puts three things side by side for Pulse: booking complaints, which should fall from roughly 150 a month to under 40; no-shows, targeted at 6 to 8 percent from about 12 percent; and member retention, the assumption behind most of the payback calculation in Lecture 3A. Co-evolution adds a duty. Behavior may shift so far that a measure no longer means what it once meant: imagine cross-studio booking changing what a missed class at one studio represents. If that happens, say so and change the measure rather than squeezing the data into the old one. Good reviewing includes doubting your own yardstick, because a review that always agrees with the business case is probably measuring the wrong thing.

### Try it: Northside opens

Northside opens as the fifth studio. Think of the course as 14 artifacts, from the business case to the post-implementation review. Predict which must be rewritten, which only deserve a read, and which is the earliest one touched. Then compare with this answer.

Just two artifacts must be rewritten: the conversion plan and operations. A few others deserve a read. Requirements, use cases, the class model, the behavioral models and the method specifications stay untouched, because earlier decisions already made room. In the class model a studio is simply an object, not a new class, and the growth requirement had demanded that a fifth studio arrive without any redesign. A short ripple is not luck. It is what Weeks 6, 8 and 13 bought you. Contrast it with instructors asking to pin seats for their regulars, which demands a new requirement, a use case, a guard in the state machine, a database column, a screen and tests. Nearly every box turns on. Anything that begins in use sends you around the entire lifecycle again.

## The whole course on one map

### Four phases, each checked against the one before

Now zoom out. The SDLC from Week 3 has four phases: planning, analysis, design and implementation. Weeks 1 and 2 are the ground floor beneath them. Each week of the semester produced an artifact that sits somewhere on this map, and none stands alone: each is derived from earlier work and tested against it.

{{svg: w15b-course-map.svg | Four phase boxes in a row, planning, analysis, design and implementation, each listing what the phase produces and how it is checked, with a foundations band above, a dashed arrow below showing findings returning to earlier phases, and three threads running underneath: traceability, trade-offs written down and the social context pass | The whole course on one map. Each phase produces artifacts and checks them against the phase before. Three threads cross every phase.}}

- **Planning** yields a decision about whether to proceed, examined through the three feasibility lenses (technical, economic and organizational), a payback calculation and an honest option of doing nothing.
- **Analysis** yields requirements, use cases, a class model and behavioral models, examined through traceability and balancing. Every use case should lead back to a requirement, every event on a state machine should appear as a message elsewhere, and every class should be exercised by some behavior.
- **Design** converts the models into something buildable: strategy, layers, method specifications, data, screens and architecture. It is examined by comparing it with analysis, by measuring coupling, cohesion and instability, and by tracing each nonfunctional requirement (NFR) to an architecture decision.
- **Implementation** builds, tests and delivers, and the checks keep pointing backward. Unit tests answer to method specifications, integration tests to the architecture, system tests to requirements and nonfunctional targets, and acceptance tests to users' needs. Conversion and change management then carry the people and the data across.

The dashed arrow under the map runs in reverse because discoveries flow backward too. A failing acceptance test can send you to a requirement, and that trip is routine. Two words keep the checks straight. **Verification** asks whether we built the thing correctly: does the design match the analysis, and do the tests match the specifications? **Validation** asks whether we built the right thing: would the people who live with this system say it fits their work? The checks on the map include both. Balancing and unit tests lean toward verification. Acceptance testing and the post-implementation review lean toward validation. The social informatics pass is nearly all validation, because it asks whether the right thing is also right for these people in these studios.

### Three threads through every phase

1. **Traceability.** When you can follow a requirement from its origin to its test and rollout, a proposed change can be judged by how far it spreads, and orphans and gaps show up before an outside reviewer finds them.
2. **Trade-offs written down.** The strategy matrix that screens out constraint violators before scoring, the decision log with its serve and strain marks, and a named owner for every tension you decide to live with share one habit: never conceal what a choice costs.
3. **Social context.** The seven ideas applied as a pass during each phase.

The threads support one another. Traceability says where a change lands, the log says what it costs and who accepts that, and the social pass says who will notice.

### The seven-idea pass

The seven ideas do not form a phase. Treat them as a sweep across each phase, because different ideas matter in different places.

| Phase | Ideas that bite hardest | What to record, and where |
|---|---|---|
| Planning | 1 context, 2 values, 6 trajectories | Stakeholder analysis and business case assumptions: who surrounds the system, who gains or loses, which components have fixed end dates |
| Analysis | 1 context, 2 values, 4 ethics | Requirements and use-case descriptions: did we listen to the groups that come out behind, and what justifies each piece of personal data |
| Design | 2 values, 4 ethics, 5 configurability, 6 trajectories | Strategy recommendation, method specifications, deployment diagram and decision log: which defaults encode values, where the component boundaries are |
| Implementation and operation | 1 context, 3 paradox, 4 ethics, 6 trajectories, 7 co-evolution | Tests for reasonable misuse, training that fits each setting, post-implementation reviews and a change queue |

Here is a cheap ritual. Before each sign-off, spend five minutes on seven questions, one per idea.

1. Where will this live, and who will touch it?
2. Who gains, who bears the cost, and who decided?
3. How would a reasonable person respond?
4. Is this data necessary, and who sees it?
5. What did we pick and configure, and who is accountable for it?
6. Where is each component going?
7. How will we learn what daily use teaches?

Any question you cannot answer is a finding, and finding it now is cheap. Be clear about what the ritual is not: a separate social report added at the end, or a session run by a different team. It is the same analyst, at the same desk, putting seven additional questions to artifacts already on the table.

### Try the map

{{widget: course-sdlc-map | Select any of the 14 lifecycle artifacts to see what it answers and what feeds it. Then choose Apply a change, mark the artifacts you expect to be rewritten before you reveal the ripple, and compare with the model answer. A third view shades where each social informatics idea bites hardest.}}

Try the Northside change and the pin-seats request one after the other and compare how much of the map each lights up. The seven ideas view shades the artifacts where a chosen idea matters most and offers one analyst move at each. A checkbox on the plain map highlights topics from the late weeks that the final exam leans on, so the map doubles as a study guide.

## One requirement through the lifecycle, and the final review

### One requirement, twelve artifacts

To see the course as one piece, follow a single requirement from end to end. Take FR-03 from Assignment 2: the system shall automatically promote the next waitlisted member when a spot opens.

{{svg: w15b-fr03-chain.svg | Twelve numbered boxes in three rows trace FR-03 from the problem of about 150 booking complaints a month, through the requirement, use case, class model, state machine, strategy, method specification, data, screen, architecture and test, to rollout and review. A banner says every box depends on one definition of next in line | One requirement through twelve artifacts. The phrase next in line appears in at least six of them, so it must be defined once and traced.}}

| Step | Artifact | What FR-03 becomes there |
|---|---|---|
| 1 | Problem | About 150 booking complaints a month, with a goal of fewer than 40 |
| 2 | Requirement | FR-03, with its source in the case packet and a row in the traceability matrix |
| 3 | Use case | Join Waitlist extends Book a Class where a class is full |
| 4 | Class model | A ClassSession holds Bookings, and each Booking carries a status |
| 5 | State machine | Waitlisted to Confirmed on spotOpened, guarded by [next in line] |
| 6 | Strategy | A scripted demonstration of the Elite priority waitlist, run before any contract is signed |
| 7 | Method specification | promoteNext requires that a seat has opened and guarantees that exactly one waitlisted booking becomes Confirmed |
| 8 | Data | Tier and join time are stored; the order is computed on demand |
| 9 | Screen | A class-full screen with a join button and the member's place in line, checked against the six interface principles |
| 10 | Architecture | Promotion runs on the server and notices travel through an outside provider, so the failure walkthrough must cover that provider |
| 11 | Test | Cancel a booking in a full class and verify the first person in line is confirmed |
| 12 | Rollout and review | Studio by studio, with the no-show rate tracked against its 12 percent starting point |

Three things make this chain useful. First, the phrase *next in line* shows up in at least six artifacts. If every author defines it privately the meanings drift, and the Week 8 review log caught exactly that, because no model said how waitlist order was set. Writing one definition and tracing it removes the drift, and ours is Elite first, then earliest joiner. Second, social informatics is present at every step, so none is purely technical. Third, when the rule changes, every shaded box is affected, and the traceability matrix identifies them before you begin editing. Treat traceability as the map you consult when a rule moves, not as paperwork.

### The final review: hear the question, name the tool

The final review is organized by decision, not by chapter, as the midterm review was. Practice hearing a question and naming a tool.

| When you hear | Reach for |
|---|---|
| Should we do this at all? | The three feasibility lenses, the business case, and the payback calculation with its key assumption |
| What do users need, and to what standard? | The five gathering techniques; the split between functional and nonfunctional requirements |
| Who can do what with the system? | Use cases and the use-case diagram |
| What does the system have to remember? | The class diagram |
| In what order do things happen, and how does one object's life unfold? | Activity, sequence and state machine diagrams |
| Make it, license it or hire it out? | A strategy matrix that applies the hard-constraint screens before any scoring |
| Is the design knotted together? | Coupling, cohesion, connascence and instability |
| Where will it run, and what does an outage cost? | Nonfunctional targets and a deployment diagram |
| Does it behave as specified? | Four levels of testing: unit, integration, system, acceptance |
| How do people and data cross over? | A conversion plan and a change management plan |
| Who is affected, and what will change after launch? | The seven-idea pass and the post-implementation review |

### Distinctions to keep straight

Some distinctions deserve saying aloud before an exam.

- **Include** means mandatory, reusable behavior belonging to the base use case. **Extend** means optional or conditional behavior attached at an extension point. Verifying an active membership is included in Book a Class, while Join Waitlist extends it.
- **Aggregation** is a whole-part link in which the part can outlive the whole, drawn with a hollow diamond. **Composition** binds the part's life to a single whole, drawn with a filled diamond.
- A **class diagram** describes what the business knows and does. A **database diagram** describes storage.
- A **precondition** has to be true before a call, a **postcondition** is promised afterward, and an **invariant** holds throughout. A **deferred** event sits in a pool until a state able to handle it arrives.
- **Instability** is I = Ce / (Ca + Ce), where Ce counts the modules this one depends on and Ca counts the modules that depend on it. The target is low coupling with high cohesion. Two components are connascent if a change to one requires a change to the other to preserve correctness.
- Architectures are **server-based**, **client-based** (clients handle presentation, application logic and data access while the file server merely stores files) or **client-server**, in two-tier, three-tier and n-tier forms. Three-tier or n-tier, frequently in the cloud, is today's mainstream.
- **MongoDB** stores JSON-like documents (JSON is JavaScript Object Notation). It is a NoSQL document store, not an object-oriented database.
- **Scrum** defines a handful of roles and relies on self-managing teams. It is one Agile framework among several, not another word for Agile.
- On the hype cycle, the **Trough** of Disillusionment comes after the peak.
- Conversion has a **style** (direct or parallel), a **location** approach (pilot, phased or simultaneous) and a **scope** (whole system or modular). The planning document is the **conversion plan**.
- The **Hawthorne effect** means people behave differently when they know someone is watching.

### Five habits of a good analyst

1. **Trace everything.** Know where each requirement originated and where it ended up.
2. **Compare each artifact with its neighbors** before trusting it.
3. **Apply constraints before scores**, so points can never buy a way around a hard limit.
4. **Record every trade-off with an owner**, including the ones you accept.
5. **Plan a second look after go-live**, since the system and its setting will both keep moving.

To study, take the map and narrate one requirement's journey, from FR-03 to the review, with no notes. Then do it again for another, such as FR-08, which lets an equipment coordinator log a maintenance issue in under two minutes. The place where you stall is the week to reread.

## Pulse Fitness worked example

At Pulse Fitness, a quarter after launch, the sponsor, Renee Okafor, asks you to widen the priority waitlist. Today only Elite members jump the line. She wants Premium members ahead of Basic members too. You are the analyst. The tier names and the Elite priority come from the case packet. The queue below, the names and the number of seats are illustrative values made up for this exercise.

**Step 1: make the rule concrete.** A full class has six members waiting, listed in order of joining.

| Joined | Member | Tier |
|---|---|---|
| 1st | Ana | Basic |
| 2nd | Ben | Premium |
| 3rd | Chen | Elite |
| 4th | Dee | Basic |
| 5th | Eli | Premium |
| 6th | Fay | Elite |

The existing rule serves Elite first and everyone else by joining time, so the promotion order is Chen, Fay, Ana, Ben, Dee, Eli. The proposed rule ranks Elite, then Premium, then Basic, using joining time within a tier, so the order is Chen, Fay, Ben, Eli, Ana, Dee. Assume two or three seats usually open before a full class. Ana joined before anyone, so under the existing rule three open seats reach her. Under the proposal four people stand ahead of her, so she needs five. In this queue a Basic member would almost never get in, and waiting longer stops helping a Basic member at all. That is the winners and losers pattern from Lecture 2B, compressed into six names, and nobody needed a workshop or a spreadsheet to see it. A tiny queue sketched before anything exists shows the cost to the person who must approve it.

**Step 2: find the ripple with the map.** Open the traceability matrix row for FR-03 and ask of each cell whether that artifact states the ordering rule or merely relies on it. Stating means rewrite. Relying means review.

| Artifact | Verdict | Why |
|---|---|---|
| Requirement FR-03 | Must change | Its wording and every trace link |
| Booking state machine | Must change | The guard [next in line] needs a fresh definition |
| promoteNext method specification | Must change | The ordering rule and its postcondition shift |
| Test plan | Must change | Needs mixed-tier cases like the queue above |
| Vendor demonstration, data layer, screens, member communication | Review | The platform must prove two priority tiers, queries now sort by tier rank then time, and a position means something new to members |
| Architecture | No change | That is useful knowledge too |

The earliest artifact that must change is the requirement, so the work starts there.

**Step 3: run the seven-idea pass.**

1. Context: instructors with Basic regulars will learn of the rule at the desk, not from head office.
2. Values: access shifts toward higher-paying members and away from Basic members who queued first.
3. Paradox: Basic members who lose faith in the waitlist may join many lists or leave, raising no-shows or churn.
4. Ethics: tiered treatment is lawful, but it still needs an explanation members would accept.
5. Configurability: tier order belongs in a setting with an owner and a change process, not in code.
6. Trajectories: decide whether someone who upgrades while waiting moves up, and check that the platform's roadmap can do it.
7. Co-evolution: more rule changes will follow, so a governed channel and a 90-day review make them ordinary.

**Step 4: recommend.** Do not ship the change as requested. Take the arithmetic to Renee and propose a pilot at one studio, with a measure fixed beforehand, such as Basic member cancellations and complaints there against the other three studios. Define *next in line* once, as a single named rule that everything references. In the decision log, record what happens when a member upgrades mid-wait, who owns the setting and when it will be reviewed, and agree the pilot's stop rule up front: which result would make you reverse the change. If the pilot shows a cost the sponsor still accepts, proceed with the cost written down. That is deciding knowingly. You did not stop the sponsor. You gave her the sums, the ripple and the risks, and left with an owner and a date.

**Gaps in the case specification.** The case packet gives Elite a priority waitlist but never says how Premium members, ties or mid-wait upgrades are ordered, and the Booking state machine's guard [next in line] does not define the order either. The rule above is therefore a decision to make and record, not a fact to look up.

## Common mistakes

- **Treating social informatics as a stakeholder meeting held at the end.** These ideas are a sweep you make in every phase, and the cheapest moment to spot a loser is before the design sets like concrete. A review held at the end finds problems exactly when fixing them costs the most.
- **Reading "not value-neutral" to mean "technology decides" or "every choice has a culprit."** A waitlist can be run well or badly. The claim is narrower: design choices favor somebody, and an analyst should spot that and make it visible. If you hear yourself say "the system decides," ask which choice was made, by whom, and whether it can be reopened.
- **Labeling every post-launch request scope creep.** Use teaches what analysis could not. Sort requests by whether they serve a goal in the business case or reveal a missing one, and by who loses.
- **Picking a component without checking its trajectory.** Ask for the roadmap, support dates and export terms, and wrap the component so a new version disturbs only one place. ClassSpot is the example: its small-business tier closes in 8 months, which dictates the project deadline, and no one at Pulse controls that date.
- **Studying the course as isolated topics.** If you cannot walk one requirement through the artifacts, your models will drift apart in real projects, and the final will notice too. All five mistakes feel responsible while you make them, which is why they are easy to miss. They are errors of timing and connection, not effort, and the cure is to look earlier and to look sideways.

## Check yourself

{{check
q: Two chains buy the identical booking package at the same version and price, and only one succeeds. Which idea best explains the difference?
a: The package must have contained a hidden defect in one copy
a: Each organization assembles its own configuration of components, settings, routines and people, so the systems differ | correct
a: Technology determines outcomes regardless of the setting
why: Configurability says a system is a sociotechnical network unique to each organization, so the same package becomes different systems in different settings.
}}

{{check
q: Automatic waitlist promotion is meant to cut no-shows, but joining a waitlist is free, so members join three waitlists for one evening and no-shows rise. What is this?
a: An intended effect, because the feature is working as planned
a: A paradoxical effect, because a sensible response to the rule defeats its purpose | correct
a: A purely technical defect in the promotion code
why: A rule changed what is cheap, people responded sensibly, and the response worked against the purpose. The fix is a change to the incentive, not a scolding of members.
}}

{{check
q: Pulse's gateway version 2 is supported until month 14 and version 3 is available from month 9. What is the best way to use months 9 to 14?
a: Wait until month 14 and migrate in one weekend
a: Treat them as an overlap window and migrate at a calm moment with testing and a rollback plan | correct
a: Ignore the vendor calendar because it is not Pulse's schedule
why: Both versions work in the overlap, so the migration can be planned. The vendor's calendar is a real input to the plan.
}}

{{check
q: Three months after go-live, the front desk keeps a paper list of regulars who need a seat held. How should the analyst treat it?
a: As evidence the staff are breaking the rules and need retraining
a: As noise to ignore until the next major release
a: As a workaround, which is a requirement nobody has written yet, and so as input to triage | correct
why: Technology-in-use includes workarounds. They reveal needs the analysis could not, and a governed channel decides what to do with them.
}}

{{check
q: Instructors ask to pin seats for their regulars. Which artifact is the earliest that must change?
a: The requirements, because this is a new need that flows into use cases, the state machine, data, screens and tests | correct
a: The conversion plan, because it is the last artifact
a: The deployment diagram, because seats are stored on a server
why: A change that begins in use is another lap of the lifecycle and enters at the earliest artifact it touches, here the requirements. The traceability matrix shows the rest.
}}

## In-class activity

**Team size:** teams of 3 or 4.

**Time:** 30 minutes.

**Scenario.** Eight months after launch, instructors ask for a feature to pin up to two seats in each class for their regulars. Your team is the analysis group advising Renee Okafor.

**Steps:**

1. (0 to 5 minutes) Restate the request as a testable requirement in one sentence, and say which other artifacts must change using the course map. Name the earliest one.
2. (5 to 18 minutes) Build a one-page table with one row for each of the seven ideas and these columns: idea, earliest artifact where it bites, your response, an owner, and a measure you could check at the 90-day review.
3. (18 to 25 minutes) Write two sentences naming the two highest risks and the one decision you would put in the decision log.
4. (25 to 30 minutes) Swap tables with another team and mark one row of theirs where the owner or the measure is too vague to act on.

**Deliverable:** the one-page table plus the two risk sentences, handed in at the end of class.

**Rubric:**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | The earliest artifact and the ripple are right, and each idea is applied correctly | 10 |
| Pulse Fitness fit | Responses use Pulse facts (tiers, studios, instructors' followings, the case packet's targets) and owners are real roles | 8 |
| Clarity | Each owner and measure is specific enough to check at a review, and the page is readable | 7 |

## Summary

Social informatics holds that an information system is a social object as well as a technical one, and its seven ideas turn that claim into questions: where will it be used and by whom, who gains, pays and decided, how might a sensible person bend the rule, is the data needed and who sees it, what did we pick, configure and who owns it, where is each component headed, and how will we learn what use teaches. The last three concern structure and time. Each organization ends up with a configuration of its own, every component has a past that narrows later options, and a system in use keeps changing alongside its users. The course itself is a single chain of artifacts, each built on earlier ones and tested against them. Verification asks whether we built it right, validation asks whether it was the right thing, and a change enters at the earliest artifact it touches, which is why traceability and a post-implementation review belong in every plan.

## What's next

This is the last lecture of the course. Finish Assignment 6, which asks you to combine your interface design, your conversion plan and your change risks into one piece; the week overview shows the due date. Then review with the map and the distinctions list for the final exam, whose format and rules are on the exam page. Beyond this class, four habits will carry you into any project: trace it, compare it with its neighbors, write down the trade-off, and look again once it is live. Somewhere there is a front desk with a handwritten list propped against a console that works. When you meet it, you will recognize what it means and know what to ask.

## Sources & further reading

- Kling, R., Rosenbaum, H., and Sawyer, S. (2005). *Understanding and Communicating Social Informatics*. The book-length organization of the seven key ideas used in this lecture. Verify exact citation details against the assigned social informatics readings.
- Orlikowski, W. J. (2000). Using technology and constituting structures: a practice lens for studying technology in organizations. *Organization Science*. The source of the idea of technology-in-use: people shape a technology through how they use it. Verify details against the assigned readings.
- Dennis, A., Wixom, B. H., and Tegarden, D. (DWT). *Systems Analysis and Design: An Object-Oriented Approach with UML*, Ch. 13 on installation and operations. Conversion, change management and post-implementation.
- Association for Computing Machinery. *ACM Code of Ethics and Professional Conduct*. The professional duties to avoid harm, be fair and respect privacy.
- Pulse Fitness case packet, Assignment 2 requirements table, and the Week 8 review log for the facts and artifacts used throughout.
