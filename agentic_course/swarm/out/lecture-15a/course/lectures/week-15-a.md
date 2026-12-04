---
week: 15
lecture: a
title: Installation and operation: conversion, change management and post-implementation
status: deck-based
minutes: 60
objectives: CO-10, CO-11
---

## Overview

A system that has passed its tests has been proven, but it has not been installed. Installation is the work of getting an organization from the as-is system to the to-be system, and it has a technical side and a human side. The technical side is conversion: installing hardware and software and moving the data. The human side is change management: preparing, motivating and training the people whose daily work changes. This lecture teaches the unfreeze, move and refreeze model of change, the three independent choices that shape a conversion (style, location and modules), and a way to weigh each choice on risk, cost and time. It then covers DevOps and continuous delivery, the three roles and four tools of change management, and the post-implementation activities of support, maintenance and project assessment. Throughout, the Pulse Fitness Booking and Membership System (PBMS) is moved from ClassSpot, FitBill and a paper binder into live use at four studios.

## Why it matters

Systems analysts are often asked to write the migration plan, because they know the as-is processes, the to-be design and the stakeholders better than anyone else on the project. A plan that says "go live on the first of the month" is not a plan. A useful plan names the conversion style for each piece of the system, the order of the studios, the data checks, the people who will lead and the people who will resist, the training each audience gets and the signal that tells you to stop and roll back. Assignment 6, Parts B and C, asks you to produce exactly this for Pulse Fitness. Beyond the course, installation is where most sponsors judge a project: a technically correct system that front-desk staff avoid is a failed project in the sponsor's eyes.

## Learning objectives

- Describe the unfreeze, move and refreeze stages, assign project activities to each, and explain how cultural dimensions change the way a group adopts a system. (CO-11)
- Distinguish direct from parallel conversion, pilot from phased from simultaneous conversion, and whole-system from modular conversion, and rate each on risk, cost and time. (CO-10)
- Recommend a conversion strategy for a described system, defend it against stated constraints, and explain why different pieces of one system can deserve different strategies. (CO-10)
- Build a change management plan that names the sponsor, change agent and adopters, the policies to revise, a cost and benefit view for each stakeholder, a motivation strategy and a training mode for each audience. (CO-10)
- Explain system support, system maintenance and project assessment, and choose measures that show whether a new system has become the normal way of working. (CO-10)

## Key terms

- **Unfreeze, move, refreeze**: a three-stage model of organizational change: loosen existing habits and norms, move to the new way of working, then make the new way the habit.
- **Migration plan**: the plan for moving an organization from the as-is system to the to-be system; it has a technical part (conversion) and an organizational part (change management).
- **Direct conversion**: the new system starts and the old one stops at the same instant.
- **Parallel conversion**: the new and old systems run side by side, both in use, until the new one is trusted.
- **Pilot, phased and simultaneous conversion**: the location choices. A pilot converts one or a few sites first as a test, phased converts sets of sites in sequence, and simultaneous converts every site on the same date.
- **Whole-system and modular conversion**: the module choices. Whole-system installs everything at one time; modular converts one separate, distinct module at a time.
- **Change management**: the organizational side of installation: revising policies, assessing costs and benefits for each group, motivating adoption and conducting training.
- **Sponsor, change agent and adopter**: the three key roles in a major change: the person with the power to commit resources, the person who leads the change, and the person whose work must change.
- **Informational and political strategy**: two ways to motivate adoption: convince people the change is better, or use organizational power to require it.
- **System support**: helping users operate the system after it is handed over to the operating group, including problem reports, online help and vendor management.
- **System maintenance**: refining the system after go-live so that it keeps meeting business needs, through updates, inspections and repairs.
- **Project assessment**: a structured look at what worked in the system and the project, what should continue and what should improve.

## Installation as a change: unfreeze, move, refreeze

Changing over to a new system, with computers or without, ranks among the hardest tasks an organization faces. People have habits, shortcuts and relationships built around the as-is system, and a new system rearranges all three. Because the challenge is large, most organizations start planning conversion and change management while the programmers are still writing the software, not after the last test passes.

### Three stages

A classic way to organize the work comes from the social psychologist Kurt Lewin. Picture a block of ice shaped like the old way of working. It cannot be reshaped while it is solid, so it must first thaw, then flow into a new shape, then harden again.

- **Unfreeze** loosens the existing habits and norms of the as-is system so that change becomes possible. It happens during analysis and design: users learn that a new system is coming, and some of them take part in shaping it.
- **Move** (the transition) carries the organization to the to-be system through the migration plan. The migration plan has two components. The technical component covers how the new system is installed and how data in the as-is system reaches the to-be system. The organizational component covers helping users grasp what is changing and giving them reasons to take it up.
- **Refreeze** makes the new way the habitual way of doing the work, so that the system becomes the standard method for the business function it supports. Securing this outcome is a central purpose of the activities after go-live.

{{svg: w15a-change-curve.svg | A line chart with three shaded stages named unfreeze, move and refreeze. The line is flat at the as-is baseline during unfreeze, drops after go-live into a learning dip, climbs during a hypercare period of extra support, and settles slightly above the old baseline as the new normal. A dashed line marks the post-implementation review | The change curve for an installation. The shape is illustrative, not measured: its lesson is that go-live is the middle of the change, not the end, and that support must be planned for the dip.}}

Read the curve from left to right. During unfreeze the work continues as before, but awareness and participation are growing. At go-live the way of working changes and, in the picture, performance falls while people learn. Whether a dip appears, and how deep it is, depends on the system, the training and the support, so treat it as a planning assumption and not a prediction. The extra support after go-live, often called hypercare, shortens the dip. In refreeze the new level holds because policies, rewards and routines now point at the new system.

### Pulse Fitness through the three stages

| Stage | What Pulse does | Evidence it worked |
|---|---|---|
| Unfreeze | Instructor representatives and front-desk staff join the requirements sessions, including the Joint Application Development (JAD) session of Week 4, and review the wireframes. Managers see early demonstrations. | Staff can say what is changing and why before they see the real system. |
| Move | Hardware is installed, data is converted, each studio goes live in turn, and people are trained just before their own go-live. | Bookings made before the cutover appear in the new system; check-ins continue. |
| Refreeze | ClassSpot is switched off, the paper roster and equipment binder are retired, written procedures are updated, and new hires are trained into the new routine. | No parallel paper lists survive; new associates learn PBMS as simply "how check-in works". |

Most failed installations share a pattern: they skip unfreeze, rush the move and forget refreeze. The rest of this lecture gives you the tools to avoid each.

### Cultural issues in adoption

Groups differ in how they receive a new system, and the differences affect how you write documentation, schedule training and communicate. The deck for this lecture lists several cultural dimensions. Hofstede's well-known dimensions (power distance, uncertainty avoidance, individualism versus collectivism, masculinity versus femininity, and long-term versus short-term orientation) are joined by three communication dimensions: speed of message, context and time. See the course textbook for its exact wording of each.

| Dimension | Question for the analyst | A Pulse Fitness illustration |
|---|---|---|
| Speed of message | Does this group want quick answers or deep, detailed content? | Front-desk staff want a one-page card; studio managers may want a full explanation of the reports. |
| Context | Do people expect to understand the whole picture of how the system fits the enterprise? | Managers who want the cross-studio view will ask how check-in data feeds their reports. |
| Time | How long should training be spread, and how flexible is the schedule? | Part-time associates may only be available in short shifts, so training is split into short pieces. |
| Power distance | How are decisions about the new system shaped by who holds authority? | Will an associate tell a studio manager that the console is slow, or stay silent? |
| Uncertainty avoidance | How much risk and ambiguity will the group accept? | Instructors with loyal regulars may accept little risk to those relationships. |
| Individualism versus collectivism | Do benefits fall on individuals or on the team? | An instructor's live roster helps one person; the cross-studio report helps the company. |
| Masculinity versus femininity | Does the group stress achievement and competition, or care and quality of life, and do all groups benefit fairly? | Does PBMS reward only the studios with the highest fill rates, or also those that support members well? |
| Long-term versus short-term orientation | Is the system seen as a lasting platform or a short-term fix? | Corporate sees a platform for a fifth and sixth studio; a contract instructor may see this term's annoyance. |

Two cautions apply. First, these dimensions describe tendencies of groups, including the culture of an organization or a department, and they never predict a particular person. Pulse's instructors and its front desk already differ from each other inside one company, so use the dimensions to ask questions, not to stereotype individuals. Second, the list is a checklist of things to ask during unfreeze, such as how people prefer to learn and who they will not contradict in public, not a source of answers.

## Conversion: the technical plan and its three choices

**Conversion** is the technical side of putting a new system in place of an old one. It moves users from the as-is business processes and programs to the to-be processes and programs. It is tied to the deployment and configuration workflow and to the change management workflow of the Unified Process from Week 4. The conversion plan has three components, shown on the left of the framework below: install hardware, install software and convert data. The change management plan runs alongside it, and both lead to the day operations begin on the new system.

{{svg: w15a-conversion-framework.svg | A boundary labeled migration plan holds two columns. The left column is the conversion plan with three boxes for hardware, software and data, and a note that style, location and modules shape it. The right column is the change management plan with four boxes for policies, costs and benefits, motivation and training. Arrows from both columns lead to a box labeled commence operations | The migration plan has a technical plan and an organizational plan. They are written together and meet on the day operations commence.}}

### The three components for Pulse Fitness

The case packet gives the shape of each component. Front-desk hardware (tablets and kiosks for four studios) has an indicative cost of $18,000. Data migration for membership records, booking history and equipment records has an indicative cost of $30,000. Training and change management together are budgeted at $20,000. Software installation depends on the Week 8 decision to build, buy or outsource, so the plan states it as "install the chosen platform" until that decision is made.

Data conversion deserves the most attention because it is where members feel mistakes. The sequence has five steps: extract the records from the old system, map each field to the new data model, clean the records, load them, and reconcile the result by comparing counts and samples against the source. Two Pulse examples show why each step needs a decision. ClassSpot has no real waitlist, so there is no waitlist data to convert, and any informal lists kept at a desk would have to be collected by hand (the case packet does not say whether they exist). Members sometimes double-book in ClassSpot, so the mapping rules must say what happens to overlapping bookings. The hard constraint that members must not lose existing reservations means upcoming bookings come across first and are checked; older booking history can follow later.

### Three separate choices

The conversion style, location and modules are three independent questions. A real strategy is a combination of one answer from each.

**Style** is about how the old and new systems overlap in time at one site.

- **Direct conversion**: the old system is switched off the instant the new one is switched on. It is the simplest, most straightforward approach and is typical when commercial software is upgraded from one version to the next. It is also the riskiest, because any problem that escaped testing can disrupt the organization with no fallback.
- **Parallel conversion**: the new system runs side by side with the old one and both are in use. This is more likely to catch major bugs before they hurt the organization: if problems appear, the new system is turned off, fixed and started again. The price is paying to operate two systems that do the same work.

**Location** is about which sites or groups convert, and when.

- **Pilot conversion**: one or more locations, units or work groups inside a location are converted first as a test. If the system passes, it is installed at the remaining locations. The advantage is additional real-world testing; the disadvantage is that different units may use different versions for a while.
- **Phased conversion**: the system is installed at sequential sets of locations until all are converted. Its strengths and weaknesses mirror those of a pilot.
- **Simultaneous conversion**: every location switches on one preset date. It is usually paired with direct conversion.

A pilot and a phased rollout are not rivals. A pilot is a test whose result decides whether to go on, and a phased rollout is a schedule for the sites that follow. Many real plans are "pilot, then phased". A pilot also differs from the alpha and beta testing of Week 14: it is real production use, with real members, at a real studio, so its failures cost something.

**Modules** is about how much of the system moves at once.

- **Whole-system conversion** installs the entire system at one time. It is the most common choice, simple and easy to understand, but harder for a large system and hard to learn in one step.
- **Modular conversion** converts one module at a time when the modules are separate and distinct. It reduces the training needed to begin, at the price of a longer conversion.

The word "distinct" matters. Two modules that depend on each other should travel together. Pulse's check-in console depends on membership status (a frozen or cancelled membership blocks check-in), so booking and membership belong in the same step. Equipment tracking depends on neither and can move on its own schedule.

## Choosing a conversion strategy: risk, cost and time

The deck compares the seven options on three measures. **Risk** covers everything that could go wrong with the system, its integration and each of its modules. **Cost** covers the money spent on salaries, travel and similar items. **Time** is the elapsed time needed to move from the old system to the new one.

| Option | Group | Risk | Cost | Time |
|---|---|---|---|---|
| Direct | Style | High | Low | Short |
| Parallel | Style | Low | High | Long |
| Pilot | Location | Low | Medium | Medium |
| Phased | Location | Medium | Medium | Long |
| Simultaneous | Location | High | High | Short |
| Whole system | Modules | High | Medium | Short |
| Modular | Modules | Medium | High | Long |

These are relative ratings from the course materials, not measurements. Use them as a starting point and adjust for your situation. Three readings are worth practicing.

1. **There is no free option.** No row is low risk, low cost and short time at once. Direct is cheap and quick but risky; parallel is safe but expensive and slow. Choosing a strategy is choosing which of the three you will pay with.
2. **The ratings describe one choice at a time.** Style, location and modules are separate rows of decisions, so the costs and risks do not add up like a bill. A pilot is rated for the pilot step alone; the studios that follow need their own decision. In the table a pilot is rated no worse than phased on any measure. That does not make a phased rollout pointless, because it is how you finish after the pilot proves the system.
3. **A rating can be overridden by a rule.** A weighted comparison cannot express a hard constraint. The Pulse case packet says conversion must be phased or parallel-run, not a single flip, because active bookings may not be disrupted. That removes the single-flip combination whatever the scores say, in the same way the Week 8 strategy tool screened out options that missed the deadline or the budget ceiling.

{{widget: conversion-chart | Choose what is being converted, adjust how much risk, cost and time matter, and switch on the case rule to see which option fits best in each of the three groups}}

### A way to decide

1. **Split the system into pieces.** Billing, booking, check-in and equipment records do not carry the same danger.
2. **Size the damage if a piece goes wrong.** Ask how many people are affected, how fast the problem becomes visible and whether it can be undone. A wrong charge may go unnoticed for a whole billing cycle; a wrong booking is visible the same day.
3. **List the hard rules.** Deadlines, budget ceilings, no-disruption promises.
4. **Weight risk, cost and time for each piece.** The piece with the costliest mistakes gets the most weight on risk.
5. **Choose style, location and modules, then check the combination.** Look for conflicts, such as direct plus simultaneous being a single flip.
6. **Write the go and no-go criteria and the way back.** Say what result at the pilot releases the next wave, and how to return to the old system if a cutover fails. A conversion plan without a way back is a gamble.

## DevOps and continuous delivery

In a **DevOps** approach, updates reach production continuously, in a steady flow of small releases. The name joins development (Dev) with information technology operations (Ops): operational staff are part of the development team, and a set of practices and automation connects building, testing and releasing. **Continuous delivery** is the habit of keeping the software always in a releasable state, with every change passing automated checks, so that releasing is a routine business decision and not a special project. Continuous deployment goes one step further and releases each passing change automatically. For fuller definitions, see the course textbook and the further reading below.

### What changes, and what does not

A conversion is a big, rare event. DevOps tries to make releasing small and routine, so that each change is easy to test and, if it fails, easy to reverse. The trend toward service architectures and microservices, which split a system into small services that can be deployed independently, is happening across industries. It also helps conversion: a service that is separate and distinct can be released, or converted, without touching the others.

It does not remove the first conversion. Moving 9,000 members from ClassSpot to PBMS is still a migration with a data move, a cutover and training. What changes is life after go-live. Instead of saving up a year of changes for one annual release, a team ships small updates, such as adjusting a waitlist rule or fixing a check-in message, and each one can be announced to staff in a short note.

### Prerequisites

The deck names four requirements for DevOps, and each is a question to ask before promising it.

- **Infrastructure**: separate environments for test and production and a way to deploy to them.
- **Automation**: automated builds, tests and deployments, because manual steps do not survive frequent releases.
- **Domain understanding**: people who know the business well enough to judge whether a change is safe.
- **Project management**: coordination of who may release what and when.

For Pulse the answer depends on the Week 8 strategy. If the booking platform is a packaged service, the vendor releases updates on its own schedule and Pulse receives them. Change management then becomes a habit and not a project: someone must read each release note, decide whether front-desk staff need a heads-up, and update the quick-reference card. Frequent change has a cost for the adopter, so a released-weekly screen that moves a button every month will undo the training investment. A change calendar that batches visible changes protects the front desk.

## Change management: roles, resistance, policies and costs and benefits

Change management is the organizational half of the migration plan. It consists of four activities: revising management policies, assessing costs and benefits, motivating adoption and conducting training. This section covers the roles, resistance, policies and costs and benefits; the next covers motivation and training.

### Three key roles

Every major organizational change needs three roles, and a plan names who fills each.

- The **sponsor** is the person with the authority to commit resources and to make the change legitimate. For PBMS this is Renee Okafor, the owner and general manager.
- The **change agent** is the person or team that leads the change day to day: planning, communicating, answering questions and reporting problems. Often it is the project lead or the systems analyst, helped by a champion at each studio.
- The **potential adopters** are the people whose work must change. They decide in practice whether the system becomes the normal way of working.

One person can fill more than one role, but each role must be filled on purpose. A change with a sponsor who never speaks, or with no named change agent, tends to stall.

### Understanding resistance

People resist change for rational reasons. A change that helps the organization can still hurt the people inside it. A front-desk associate may lose a shortcut learned over months, an instructor may fear for the regulars who follow her, and a coordinator may see a new logging task replace nothing. Treat resistance as information: it usually points to a cost the adopter bears that the plan has not yet addressed.

### Revising management policies

Management policies set goals, define how work should be done and decide who is rewarded for what. A system will not be adopted successfully unless the organization's policies back it. Three tools are available.

| Tool | What it is | Pulse Fitness example |
|---|---|---|
| Standard operating procedures (SOPs) | The habitual routines for how work is done, formal and informal | The written opening checklist says "check members in on the PBMS console", and the paper roster is removed from the desk. |
| Assigning meaning to events | Deciding what counts as success or good work | The weekly manager meeting reviews booking complaints and no-show rate from PBMS, so using the system is visibly part of doing the job well. |
| Resource allocations | Using money, time and staff to change behavior directly | An extra associate on shift during the first week at each studio, and paid training time for contract instructors. |

Notice what each tool says about priorities. Time is a resource. If go-live week schedules are unchanged, staff learn that learning is not valued.

### Assessing costs and benefits

Conduct a cost-benefit analysis from the point of view of the organization, and then repeat it for each group of potential adopters. The organization may gain overall while one group loses, and that group is where resistance will come from. The analysis also separates front-end users, who work directly in the interface, from back-end users, who depend on the data and reports behind it. Different groups see different parts of the system and bear different costs. Finish the analysis with the impact and an action for each affected group: reduce its cost, raise its benefit, or decide knowingly to accept the difficulty.

| Stakeholder | Cost of changing | Benefit | Likely stance | Action |
|---|---|---|---|---|
| Front-desk associates (about 20) | Learn a new console while staff turn over often | End of re-entering member data in two systems; fewer booking complaints (FR-04) | Positive if training is short | Quick-reference card; extra shift cover in week one |
| Instructors (about 35) | Leave ClassSpot habits; worry about regulars | Live class roster at least 24 hours before class (FR-05) | Skeptical | Involve representatives in the pilot; keep valuable roster views |
| Studio managers (4) | Learn reporting views; more visibility into their own studio | Cross-studio visibility they lack today | Positive | Deeper one-on-one training and a role in their own rollout |
| Equipment coordinators (4) | New logging habit | Replaces the paper binder; log an issue in under two minutes (FR-08) | Cautiously positive | Keep logging short; retire the binder on a stated date |
| Members (about 9,000) | New booking interface | Real waitlist, status shown clearly (FR-02, FR-07) | Positive unless the experience worsens | Clear notice before cutover; bookings carried across |

The table is deliberately blunt. Instructors have the most to lose and the least formal control, and the plan has to spend effort accordingly.

## Motivating adoption and training

### Motivating adoption

Everyone expected to use the new technology has to be persuaded that the to-be system gives them more than the change costs them. That takes clear, convincing evidence of the need for change. The deck describes two strategies.

- **Informational strategy**: persuade the people affected that the change leaves them better off. It works when the adopters' cost-benefit set has more benefits than costs.
- **Political strategy**: organizational power, not information, motivates change. It is often used when the adopters' cost-benefit set has more costs than benefits.

Use the stakeholder table to decide. Front-desk associates gain from the end of double entry, so a short live demonstration of one fast check-in is informational and persuasive. A group with more costs than benefits will not be moved by a presentation, and the sponsor may have to set a rule, such as "after cutover, ClassSpot is read-only and bookings are made only in PBMS". Political strategy is legitimate, but it has side effects: people comply without commitment, keep unofficial workarounds and remember how the change was imposed. A good plan reduces the group's costs first, explains the reason plainly and keeps the rule for the cases that need it.

### Training

Training gives people the know-how to take up the change, and it is one of the most commonly overlooked parts of system development. Two questions shape it: what to train and whom to train.

**What to train.** Teach tasks, not features. A front-desk associate needs to check a member in, handle a walk-in, and deal with the exceptions the use-case descriptions list, such as a member with no booking or a frozen membership. A manager needs the reporting views. Use a practice environment with synthetic data, in line with the Week 14 advice never to use real member records in test environments, and train close to the go-live date so the skill is fresh.

**Whom to train.** Each audience has a different job, different available time and different tolerance for detail. The deck compares three modes.

| Mode | Cost to develop | Cost to deliver | Impact | Reach |
|---|---|---|---|---|
| One-on-one | Low to medium | High | High | Low |
| Classroom | Medium | Medium | Medium to high | Medium |
| Computer-based | High | Low | Low to medium | High |

The pattern is a trade between up-front cost and cost per person. Computer-based training is expensive to build and almost free to repeat, which suits a large audience with turnover, such as part-time front-desk associates who will need the same lesson every semester. One-on-one training costs most per person but has the highest impact, which suits the four managers and four coordinators. Classroom sessions sit between them, which suits instructors gathered at one studio. Most plans mix modes and add peer support, such as a trained super-user on each shift, and a fast reference such as a one-page card for people who need an answer in ten seconds.

## After go-live: support, maintenance and assessment

Go-live is the middle of the change, not the end. The post-implementation activities are system support, system maintenance and project assessment, and together they are how refreeze actually happens.

### System support

At the formal handover of the system to the operating group, that group becomes responsible for running it, whereas the project team was responsible for building it. **System support** means helping the users use the system. It covers online help and a help desk, a way to report problems, and vendor management for any outside product or service. Plan the handover before go-live by naming who answers a question at six on a Saturday morning, where problem reports are logged, and who decides whether a problem is urgent. Defects found after go-live follow the same lifecycle you saw in Lecture 14B: reported, triaged by severity and priority, fixed and retested. A time-boxed period of enhanced support after each studio's go-live, hypercare, gives new users a short path to a person.

### System maintenance

**System maintenance** refines the system so that it continues to meet business needs, through updates, inspections and repairs that keep it efficient, secure and reliable. A common classification (see the course textbook for its version) separates four kinds, illustrated here with Pulse.

| Kind | Purpose | Pulse Fitness example |
|---|---|---|
| Corrective | Fix a defect found in use | Check-in wrongly refuses a member who arrives after class has ended |
| Adaptive | Keep up with a change in the environment | The payment gateway retires an interface version, or Northside opens as a fifth studio |
| Perfective | Improve something that works | Make the roster load faster, or refine the waitlist ordering rule |
| Preventive | Reduce the chance of future trouble | Apply security updates, or restructure a class that has grown hard to change |

Maintenance is not optional, and it is not free. The case packet separates the one-time project budget from ongoing hosting and subscription costs, and a maintenance budget is part of the same honest accounting.

### Project assessment

**Project assessment** asks what was successful about the system and about the project activities and should continue, and what needs to improve. It has two halves. The first judges the system against the business case: for Pulse, booking-related complaints against a target of under 40 a month (from about 150) and the no-show rate against a target of 6 to 8 percent (from about 12 percent). The second judges the project process: estimates against actuals, scope control, how the training and the conversion worked, and how the team worked together. Collect the evidence you will need on purpose, such as the share of bookings made in PBMS compared with workarounds, help requests by topic and training completion, and hold the review at a time agreed in advance so it feeds the next round of improvement.

### How you know it has refrozen

Refreeze is complete when the change has become the habit, not when the project ends. Signs include that the old system is switched off or read-only, the old paper records are gone, the written procedures describe the new routine, new hires learn the new way first, rewards and reports measure the new way, and unofficial workarounds have faded or have been made official because they were useful. If an unofficial workaround persists, treat it as a finding: either the system lacks something people need or the training or policy missed a group.

## Pulse Fitness worked example

**Task.** Plan the conversion and change management for PBMS across the four Pulse Fitness studios, using the case packet's timeline (installation and conversion in Months 7 and 8) and its hard constraints. All schedule details, ratings of blast radius and training mixes below are illustrative assumptions for the exercise unless the case packet states them.

**Step 1: Gather the facts.** The ClassSpot sunset falls at Month 8 and does not move. Active bookings must not be disrupted, so conversion must be phased or parallel-run, not a single flip. Budget lines already inside the $310,000 ceiling are $18,000 for hardware, $30,000 for data migration and $20,000 for training and change management. Northside opens about two months after the deadline and will use the playbook this rollout produces.

**Step 2: Split the system and size the damage.**

| Piece | If converted badly | Visible when | Reversible? | Risk tolerance |
|---|---|---|---|---|
| Membership billing (replacing FitBill's role) | Wrong charges, lost trust, disputes | Possibly a full billing cycle later | Hard once money has moved | Very low |
| Booking and check-in | Lost reservations, desk queues | The same day | Mostly, if ClassSpot is kept read-only | Low to moderate |
| Equipment records | A wrong status in a log | Slowly | Yes, from the paper binder | Moderate |

**Step 3: Choose the style per piece.** Run billing in parallel with FitBill for one billing cycle, with FitBill still the billing of record and the two outputs compared (assume monthly billing). Convert booking and check-in directly at each studio after acceptance testing passes and the reconciliation below succeeds. Convert equipment records directly, keeping the paper binder available for a short fixed period.

**Step 4: Choose the location.** Pilot at one studio, then phase the rest. Pick the pilot studio for a representative class mix, a supportive manager and a calm calendar. The case packet gives no per-studio details, so assume Riverside has the typical mix; choosing the smallest studio instead to limit damage would also be defensible, and the written reasoning matters more than the name. Release the next wave only when the pilot meets its exit criteria: no open Critical defects (Week 14B), the imported upcoming-booking count matches the ClassSpot export, and the billing comparison matches within an agreed tolerance.

**Step 5: Choose the modules.** Move membership and booking together, because check-in depends on membership status. Equipment tracking is separate and distinct, so it can follow on its own schedule.

**Step 6: Build the schedule.**

{{svg: w15a-pulse-rollout.svg | A timeline of nine weeks from the pilot go-live. Riverside goes live in week 1 with three weeks of hypercare, Uptown in week 4, Harbor in week 6 and Eastgate in week 7. A billing row shows a four-week parallel run with FitBill and then PBMS as billing of record. Weeks 8 and 9 are held as a buffer and the ClassSpot sunset marks the end of week 9 | An illustrative rollout. Gaps between waves shrink as lessons accumulate, and the last two weeks are held in reserve. Only the end date and the phased approach come from the case packet.}}

**Step 7: Write the cutover procedure for one studio.** Announce the date to members and staff. After the last class on the cutover day, set ClassSpot to read-only. Export upcoming bookings, map them to Booking states (a future reservation becomes a Booking in Confirmed), load them, and reconcile counts and a sample of names. Open the console the next morning with the extra associate on shift. The way back is explicit: if reconciliation fails, ClassSpot stays the booking system for that studio and the cutover is repeated after the fault is fixed.

**Step 8: Plan the people.** The stakeholder table in the change management section gives the cost and benefit for each group. Use an informational strategy with front-desk staff, managers and coordinators. For instructors, who carry the most cost, reduce the cost first by involving representatives in the pilot, and rely on the deadline only as the final, plainly explained rule. Choose training modes as follows.

| Audience | Mode | Timing | Fast reference |
|---|---|---|---|
| Front-desk associates | Short computer-based module plus a 20-minute hands-on practice | Just before their studio's go-live, repeated for new hires | One-page check-in card at the console |
| Instructors | Classroom session at the studio | The week before go-live | Roster quick-start sheet |
| Studio managers and coordinators | One-on-one | During their studio's planning | Reporting guide |

**Step 9: Plan post-implementation.** Enhanced support runs three weeks at the pilot and shorter at later studios. Assessment at an agreed interval reports complaints, no-shows, the share of bookings made in PBMS, help requests by topic and spending against the ceiling.

The reasoning style matters more than the specific answers: split the system, size the damage, apply the hard rule, weigh risk, cost and time for each piece, then plan the people as carefully as the data.

## Common mistakes

- **Treating installation as a day, not a change.** Teams that start change management at go-live have skipped unfreeze. Begin the migration plan, including the organizational part, while the software is being built.
- **Choosing one strategy for the whole system.** Style, location and modules are three separate choices, and different pieces carry different risks. Billing and booking rarely deserve the same conversion style.
- **Mixing up the choices or misreading the ratings.** Direct is a style and simultaneous is a location, and a pilot is a test, not a whole schedule. The risk, cost and time ratings are relative, and a hard rule from the sponsor or the case overrides them.
- **Reading resistance as stubbornness.** People resist for rational reasons. Build the cost-benefit view for each group, and reach for a political strategy only where information cannot help.
- **Declaring victory at go-live.** Without support, maintenance and a planned assessment the new way does not refreeze, and workarounds grow back.

## Check yourself

{{check
q: Pulse retires the paper roster, rewrites the opening checklist to say "check members in on the console", and trains every new associate in that routine. Which stage of change is this?
a: Unfreeze
a: Move
a: Refreeze | correct
a: Conversion
why: Making the new way the habitual way of working, through procedures, routines and training of new people, is refreeze.
}}

{{check
q: Pulse converts one studio first, studies the results, and only then installs PBMS at the other studios. Which choice is this?
a: Parallel conversion
a: Pilot conversion | correct
a: Simultaneous conversion
a: Modular conversion
why: Converting one or a few locations first as a test, then the rest if it passes, is pilot conversion. It is a choice about location, not style or modules.
}}

{{check
q: Pulse runs PBMS and FitBill side by side for one billing cycle and compares the invoices. What profile do the course ratings give this style?
a: Low risk, high cost, long time | correct
a: High risk, low cost, short time
a: Medium risk, medium cost, medium time
a: Low risk, low cost, short time
why: Parallel conversion catches problems while the old system still carries the work, but running two systems costs more and takes longer.
}}

{{check
q: When is an informational strategy for motivating adoption most likely to work?
a: When the adopters' costs outweigh their benefits
a: When the adopters' benefits outweigh their costs | correct
a: When the sponsor is unwilling to speak
a: When no training is available
why: Information persuades when the adopters genuinely gain. Where costs outweigh benefits, information alone rarely works and organizational power is often used.
}}

{{check
q: The payment gateway announces that an old interface version will be retired, and the Pulse team updates PBMS to the new version. Which post-implementation activity is this?
a: System support
a: System maintenance | correct
a: Project assessment
a: Conversion
why: Updating the system so it keeps working as its environment changes is system maintenance, specifically the adaptive kind.
}}

## In-class activity

**Scenario.** The Eastgate studio goes live in two weeks. The studio manager reports two problems: the instructors are nervous about losing their regulars, and the associate who knew the system best has just quit. Your team is the change agent group for Pulse Fitness.

**Team size:** 3 to 4 students. The session takes 30 minutes.

**Steps:**

1. (0 to 5 minutes) List the facts from the case packet and this lecture that constrain the plan, including at least one hard rule.
2. (5 to 12 minutes) Choose a conversion style for booking and for equipment at Eastgate, and a location and module choice, using the conversion chart. Write one sentence of reasoning for each.
3. (12 to 20 minutes) Build a cost and benefit table for three stakeholder groups, name the motivation strategy for each and decide the action.
4. (20 to 26 minutes) Choose a training mode and a fast-reference item for two audiences, and name one policy you would revise.
5. (26 to 30 minutes) Swap plans with another team. Name one risk in their plan and one way to reduce it.

**Deliverable:** one page with the three choices and reasoning, the stakeholder table, the training choices, and the three measures you would use at the post-implementation review.

**Rubric:**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Strategy terms used correctly, the hard rule respected, strategy matched to the piece being converted | 10 |
| Pulse Fitness fit | Uses case packet facts, real stakeholders and the Eastgate situation, not generic advice | 8 |
| Clarity | Reasoning is one sentence per choice, the table is readable, the measures are specific | 7 |

## Summary

Installation moves an organization from the as-is system to the to-be system, and it works best when planned as a change in three stages: unfreeze, move and refreeze. The migration plan has a technical part and an organizational part. The technical part, conversion, installs hardware and software and converts data, and it rests on three separate choices: style (direct or parallel), location (pilot, phased or simultaneous) and modules (whole system or modular). Each choice trades risk, cost and time, no option is best on all three, and a hard rule can remove an option outright. Different pieces of a system, such as billing and booking, can and often should use different strategies. DevOps and continuous delivery make later releases small and routine but do not remove the first conversion. Change management names a sponsor, a change agent and the adopters, revises policies through procedures, meaning and resources, assesses costs and benefits for each group, motivates adoption by an informational or a political strategy, and trains each audience in the mode that suits it. After go-live, support, maintenance and project assessment let the change refreeze and feed the next round of improvement.

## What's next

Lecture 15B, Social informatics and course synthesis, is the last lecture of the course. It explains why the same system can succeed in one organization and fail in another by studying seven ideas about how technology and its social setting shape each other, and then ties the whole course together by following one Pulse Fitness requirement from the first complaint to the post-implementation review. Today's change management tools are the practical side of those ideas. Assignment 6, Parts B and C, uses both lectures, so start drafting your conversion strategy and change risks now.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, the installation and operations chapter (Chapter 13 in the course reading plan): conversion, change management and post-implementation activities. Check its wording for each definition and for the strategy ratings.
- Lewin, K. (1947), "Frontiers in group dynamics", *Human Relations*: the source of the unfreeze, move and refreeze model of change.
- Hofstede's cultural dimensions, as summarized in the course textbook: the framework behind the cultural issues table.
- Humble, J. and Farley, D. (2010), *Continuous Delivery*: a book-length treatment of releasing software through automated, repeatable pipelines.
- ISO/IEC/IEEE 14764, *Software life cycle processes: Maintenance*: the standard behind the corrective, adaptive, perfective and preventive classification.
- Pulse Fitness case packet and the Week 8 strategy decision tool (course materials): the company, the hard constraints, the budget lines and the timeline. All ratings, schedules and training mixes in this lecture that are not in the case packet are illustrative assumptions.
