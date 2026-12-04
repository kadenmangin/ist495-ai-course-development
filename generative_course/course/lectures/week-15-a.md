---
week: 15
lecture: a
title: Installation and operation: conversion, change management and post-implementation
status: deck-based
minutes: 60
objectives: CO-10, CO-11
---

## Overview
A system that passes every test has still not been installed. Installation and operation cover the work of moving an organization from its old way of working to a new system and then keeping that system useful. This lecture starts with the three-stage model of change, unfreeze, move and refreeze, and with the cultural differences that shape how people take up a new technology. It then covers conversion, the technical side of the move: direct versus parallel conversion, pilot, phased and simultaneous rollout across locations, and whole-system versus modular conversion, together with the risk, cost and time trade-offs of each. DevOps and continuous delivery show what happens to conversion when releases become small and frequent. The people side follows: the sponsor, the change agent and the adopters, revising management policies, weighing costs and benefits stakeholder by stakeholder, motivating adoption and choosing training modes. We finish with post-implementation work (support, maintenance and project assessment) and apply everything to the go-live of the Pulse Booking and Membership System (PBMS) across four studios.

## Why it matters
Most of what a systems analyst produces is a plan for something that has not happened yet, and the conversion plan and the change management plan are the last two plans in the project. They decide whether the people who must use the system on Monday morning can do their jobs, whether the members at Pulse Fitness keep their reservations, and whether the money spent on analysis, design and construction ever turns into better work. A correct and tested system can still fail because the front desk was trained too late, because the one group that lost something never heard why, or because nobody owned the system once the project team left. You will use this lecture directly in Assignment 6, Part B and Part C, where you recommend a conversion strategy, sequence a rollout, design a training plan and name specific change risks, and in the final exam, which includes a conversion-strategy recommendation. Lecture 15B then steps back to ask why technology and the social setting around it shape each other.

## Learning objectives

- Describe the unfreeze, move and refreeze stages and say which project activities belong to each, including the cultural factors that change how a group adopts a system. (CO-11)
- Distinguish direct from parallel conversion, pilot from phased from simultaneous conversion, and whole-system from modular conversion, and rate each on risk, cost and time. (CO-10)
- Recommend a conversion strategy for a described system, justify it against stated constraints, and explain when different pieces of one system deserve different strategies. (CO-10)
- Build a change management plan that names the sponsor, change agent and adopters, revises policies, compares costs and benefits for each stakeholder group, chooses between informational and political motivation, and matches training modes to audiences. (CO-10, CO-11)
- Explain system support, system maintenance and project assessment, and say how they help a new way of working become the normal one. (CO-10)

## Key terms

- **Unfreeze, move, refreeze**: A three-stage model of organizational change: loosen existing habits, shift to the new system, then make the new way the routine one.
- **Migration plan**: The plan for the move stage, with a technical part (install and convert data) and an organizational part (understanding and motivation).
- **Conversion plan**: The technical plan for installing hardware, installing software and converting data so users can switch from the as-is system to the to-be system.
- **Direct conversion**: The new system is switched on and the old one is switched off at the same moment.
- **Parallel conversion**: Old and new systems both run, on the same real work, until the new one is trusted.
- **Pilot, phased and simultaneous conversion**: Three ways to roll out across locations: try one location first, convert locations in sequence, or convert all at once.
- **Whole-system and modular conversion**: Install every part of the new system at once, or one self-contained module at a time.
- **Continuous delivery**: A DevOps practice in which every change is kept ready for release and updates reach users in many small, frequent steps.
- **Change management plan**: The organizational counterpart of the conversion plan: revise policies, assess costs and benefits, motivate adoption and train.
- **Sponsor, change agent and adopter**: The three roles in any major change: the person with authority who backs it, the person who leads it day to day, and each person who must change.
- **Informational and political strategies**: Two ways to motivate adoption: persuade with evidence that the change is worth it, or use organizational power to require it.
- **Post-implementation activities**: Support, maintenance and project assessment, which carry the system through its working life.

## Installation is a change problem: unfreeze, move, refreeze

### Three stages, not one event

Moving to a new system, whether or not a computer is involved, is among the hardest things an organization does. People have habits, shortcuts and relationships built around the as-is system, and a new system rearranges all three. A widely used way to think about this is the model of change associated with the social psychologist Kurt Lewin, which describes three stages.

**Unfreeze.** Before anything changes, the habits and norms that hold the old way in place have to loosen. In project terms this starts long before installation: people learn that a new system is being built, some of them take part in requirements work and testing, and leaders say plainly why the old way is no longer enough. Unfreezing is not an announcement made the week of go-live. It is the groundwork that makes people willing to be moved.

**Move.** The organization shifts to the new system by following a **migration plan**. That plan has two parts that must run side by side. The technical part decides how the new system is installed and how data in the as-is system gets into the to-be system. The organizational part helps people understand the change and gives them reasons to adopt it. This lecture's long middle sections take the technical part (conversion) and the organizational part (change management) in turn.

**Refreeze.** A move that does not stick is not a success. The new system has to become the habitual way of doing the work, so that the old route is closed, the new one is the one everybody teaches, measures and rewards, and nobody keeps the former tool open "just in case". Refreeze is one of the main goals of the post-implementation activities at the end of this lecture.

### Plan the move while the code is being written

Teams that wait until construction finishes to plan conversion and change lose months they do not have. Most organizations start the conversion plan and the change management plan while programmers are still building, because several things depend on early decisions: training needs finished screens and a date, data conversion needs rehearsals, and unfreezing needs a long run of honest communication. The Pulse case makes this concrete. Installation and conversion sits at Months 7 to 8 of the indicative timeline, but the case also sets an immovable ClassSpot sunset at Month 8. A plan that begins at Month 7 has no room for a rehearsal that fails.

{{svg: w15a-change-curve.svg | A line chart of how well work is going over time. A flat as-is level, a small dip during unfreeze, a deeper dip at the move, recovery during refreeze to a level above the old one, and a dashed line that slides back to the old level when the move is rushed and nothing is refrozen | The three stages as a change curve. The vertical scale is a conceptual illustration, not measured data. Support, training and policy work are aimed at the dip.}}

### Reading the curve

The change curve above is a teaching picture, not a measurement. It shows a pattern change practitioners describe: effectiveness often falls while people learn the new tools and lose the old shortcuts, and then recovers. The analyst's job is to make the dip shallow and short, and to make sure the recovery ends above the old level and not below it. The dashed line shows the failure mode. If the move is rushed and nothing is refrozen, people drift back to the old habits and workarounds and the organization pays for the new system without getting its benefits.

## Cultural issues in adoption

Technology does not land in an empty room. The values, expectations and routines of a group shape how it hears about a new system, how fast it learns and what it fears. Several frameworks help an analyst ask the right questions, and the best known is Geert Hofstede's research on national cultural dimensions. Edward Hall's work on context and time adds to it. Treat every item below as a question to ask a group, not as a label to stick on it. A national average says little about the individual in front of you, and the cultures that matter most at Pulse are organizational and occupational ones: part-time front-desk students, independent instructors and corporate staff each have their own.

| Lens | The question it raises | Pulse Fitness illustration |
|---|---|---|
| Speed of message | How much detail do people expect in documentation and training, and how quickly do they want it? | Front-desk staff want a one-page card. Studio managers will read a ten-page guide on reports. |
| Context | Do people expect the whole picture and how a system fits the enterprise, or just their own task? | Corporate wants the cross-studio design explained. A new associate wants to know how to check someone in. |
| Time | Should training be compressed or spread out, and is schedule flexibility valued? | Instructors teach on set hours and cannot attend long sessions. Training must fit around classes. |
| Power distance | How are decisions about the system made, and do people expect to be consulted or told? | Do instructors expect Renee Okafor to decide, or expect a vote? That changes how the rollout is announced. |
| Uncertainty avoidance | How much risk is the group willing to absorb on a new project? | A group that dislikes surprises will prefer a pilot and a visible fallback over a single cutover. |
| Individualism and collectivism | Do the benefits fall on individuals or on the group as a whole? | Instructors with personal followings feel losses individually. Studio managers see benefits for the studio. |
| Masculinity and femininity | Does the culture stress competition and achievement, or cooperation and care, and who gains or loses by the system? | Hofstede's labels are historical. The practical question is whether every group gets fair access and benefit. |
| Long and short orientation | Is the system seen as a short-term fix or a long-term investment? | ClassSpot was a quick fit. PBMS must also support Northside and a possible sixth studio. |

The practical use is modest and powerful. Before you write the training plan, ask what each lens says about each audience. The result is a rollout in which the message, the pace and the decision process fit the people who must live with them.

## Conversion: what moves and how

### Three technical jobs

**Conversion** is the technical process by which users move from the as-is system to the to-be system. In the Unified Process it belongs to the deployment workflow and to the configuration and change management workflow, and it runs beside the change management plan. A **conversion plan** (note the spelling: it is a plan for converting, not a "conversation plan") has three components:

1. **Install the hardware.** Tablets or kiosks at the front desk, readers, network changes, and any servers or cloud accounts.
2. **Install the software.** The application, its configuration, its connections to the payment gateway, and the accounts and permissions for each role.
3. **Convert the data.** Move members, memberships, class schedules, future bookings and equipment records from the old stores into the new design, and check the result. Data conversion is where schedules usually slip, because real data is messier than the sample data used in testing.

The strategy for doing these three jobs is chosen on three independent axes: style, location and modules. You choose one option on each axis, so a complete plan is a combination.

### Style: direct or parallel

**Direct conversion** switches the new system on and the old one off at the same moment. It is the simplest and cheapest approach, and it is what happens when you update a phone app or install a new version of commercial software. It is also the riskiest, because any defect that testing missed lands on everybody immediately, with no fallback.

**Parallel conversion** runs the old and the new system side by side on the same real work. Staff enter the same bookings or transactions in both, and someone compares the outputs. If the new system misbehaves it is switched off, repaired, and the conversion starts over, and the organization has lost little. The price is the cost of doing everything twice: extra labor, extra systems and more time, and the extra effort is often underestimated. Parallel conversion is most valuable where mistakes are expensive, such as money.

### Location: pilot, phased or simultaneous

When an organization has several locations or work groups, a second choice is where and when to convert them.

**Pilot conversion** converts one location or work group first. If the system passes the pilot, it is installed everywhere else. The pilot gives real-world testing at a small scale, and it gives the team lessons to apply to the remaining rollouts. Its cost is that different locations temporarily run different versions or different systems.

**Phased conversion** installs the system at locations in sequence: a first set, then a second, then a third, until all are done. It has the same strengths and the same temporary mismatch as a pilot, and it takes longer. A pilot is a special phased conversion in which the first wave is deliberately small and treated as a test.

**Simultaneous conversion** converts every location at the same moment on a set date, and is usually combined with direct conversion. It is fast, and it concentrates all the risk on one day.

### Modules: whole system or modular

The last choice is how much of the system moves at once. **Whole-system conversion** installs the entire system in one step. It is the most common, it is simple to understand, and it is hard on users when the system is large, because they must learn everything together. **Modular conversion** moves one self-contained module at a time, when the modules are separate and distinct. It reduces the training needed before people can start, and it extends the total timeline and adds interfaces between the old and new parts while both exist.

Pulse's PBMS has natural seams: booking and check-in, membership and billing, equipment tracking and reporting. Whether to cut along those seams is a real decision, not a formality, because each seam adds a temporary interface between a new module and an old tool.

## Choosing a conversion strategy: risk, cost and time

### The comparison

Textbook comparisons rate each option on three characteristics. **Risk** covers every aspect of the system, its integration and each of its modules: how bad is the damage if something has escaped detection? **Cost** covers items such as salaries, travel and duplicated work. **Time** is how long it takes to get from the old system to the new one. The ratings below are typical tendencies and not laws.

| Option | Axis | Risk | Cost | Time |
|---|---|---|---|---|
| Direct | Style | High | Low | Short |
| Parallel | Style | Low | High | Long |
| Pilot | Location | Low | Medium | Medium |
| Phased | Location | Medium | Medium | Long |
| Simultaneous | Location | High | High | Short |
| Whole system | Modules | High | Medium | Short |
| Modular | Modules | Medium | High | Long |

{{svg: w15a-conversion-axes.svg | Three groups of options for style, location and modules, each shown with its risk, cost and time rating as a colored cell. Direct and parallel are in the first group, pilot, phased and simultaneous in the second, whole system and modular in the third | The seven options on three independent axes, rated on risk, cost and time. Darker red cells are worse for the organization; green cells are better.}}

### Reading the table as trade-offs

Look at the pattern, not the cells. No option is best on all three characteristics. The fast options (direct, simultaneous, whole system) are the risky ones, and the safe options (parallel, pilot) spend either money or time to buy that safety. The cost of safety is not fixed, either: pilot and phased are a better risk-for-cost bargain than parallel because they limit how many people a mistake can reach, while parallel catches mistakes by repeating the work.

Three further points matter in practice.

- **The axes combine.** "Pilot with direct conversion of the whole system at one studio" is a real plan, and so is "parallel, phased, modular". A plan has a style, a location choice and a module choice, and the profile of the plan comes from all three. A plan that is cautious on two axes and reckless on the third has a reckless spot.
- **Constraints come before preferences.** The case packet says members must not lose existing reservations and that conversion must be phased or parallel-run, not a single flip. That rule removes direct simultaneous conversion before any trade-off is discussed. The window of about Months 7 and 8 removes plans that need more calendar time than exists. Only the plans that survive are ranked by what the steering group cares about most.
- **The strategy need not be uniform.** Different pieces of one system can carry different risk. A booking glitch is annoying, while a billing error costs members money and trust. The same project can run the booking piece with a direct switch after acceptance testing and the billing piece in parallel with the old billing tool. Choose by piece, deliberately.

{{widget: conversion-chart | Pick a style, a location and a module approach, set what matters most (risk, cost or time), and see the profile of your plan, its estimated duration, and a ranked list of all twelve combinations after the Pulse rules remove the ones that break the case}}

## DevOps and continuous delivery

Everything so far describes conversion as an event: a day or a series of days when the organization moves. In a **DevOps** approach, software updates are deployed continuously, in small pieces, so that "go-live" becomes a steady rhythm and not a single date. DevOps brings operations staff into the development team and joins the work of building, testing, releasing and running software. **Continuous delivery** means every change that passes the automated checks is kept ready to be released; **continuous deployment** goes a step further and releases each passing change to users automatically.

This shift follows the move toward service-based architectures and microservices, in which a system is a set of small services that can each be released on its own. It is common across industries, and it has prerequisites that are easy to underestimate:

- **Infrastructure** that can create, copy and discard environments on demand, such as a cloud platform.
- **Automation** of building, testing and deploying, so that a release is a routine, repeatable step and not a weekend ordeal.
- **Domain understanding** within the team, because small and frequent changes only help if the people making them know the business well enough to judge their effect.
- **Project management discipline** to prioritize, sequence and coordinate many small changes and to keep a clear view of what each environment contains.

For the analyst, continuous delivery changes the questions. Each release is a small conversion, so risk per release falls, and a mistake can be rolled back quickly. But the change management work never ends: users face a steady flow of changes, so release notes, short training updates and a way to give feedback become permanent parts of operations, and "change fatigue" is a real hazard. A vendor-hosted PBMS would arrive this way. Pulse would not control the release date, so it would need a routine for reading release notes, checking the screens the front desk depends on and telling staff before they see something new.

## Change management: roles, resistance, policies and cost-benefit

### Three roles

Every major organizational change has three kinds of people.

- The **sponsor** has the authority and the budget. For PBMS that is Renee Okafor, the owner and general manager. A sponsor's visible, repeated backing is what makes unfreezing believable, and it must continue after kickoff.
- The **change agent** leads the change day to day: planning, communicating, training, removing obstacles. At Pulse the systems analyst and project lead fills much of this role, together with studio managers who carry the message to their own staff.
- The **adopters** are all the people who must change how they work: front-desk associates, instructors, personal trainers, equipment coordinators, studio managers and members.

### Resistance is usually rational

People usually have sound reasons for resisting a change, because a gain for the organization can be a loss for the individuals inside it. An instructor who built a personal following on the old booking app is not being difficult when she worries that a new system will disrupt her regulars. She is reading her situation accurately. The useful response is to find out what each group stands to lose and gain, not to label people as resistant.

### Revising management policies

No information system is successfully adopted unless management policies support it. Policies set goals, define how work is done and determine how people are rewarded. There are three tools for changing them.

- **Standard operating procedures (SOPs)** are the habitual routines for how work is done, formal or informal. Rewrite them so the new system is the way: check-in happens in the console, the paper sign-in sheet is retired on a stated date, class changes are entered in PBMS.
- **Assigning meaning to events** means shaping what counts as good work. If managers praise fewer booking disputes and a full waitlist handled well, staff learn what matters. If they still ask for the old spreadsheet, staff learn that too.
- **Resource allocations** change behavior quickly because they are visible. Paid time for training, a floor-walker during the first week, and a hypercare contact are resources that tell people the change is real. The case packet budgets $20,000 for training and change management, and how it is spent is a policy statement.

### Cost-benefit by stakeholder

Analysts already know cost-benefit analysis from the feasibility work in Week 3, which looked at the organization as a whole. Change management repeats it from the point of view of each group of adopters, including both the people who use the front end and those who rely on the back end. A system can be worth it for the organization and still cost one group more than it gives them, and that group is where the trouble will start. The analysis should end in actions for the people affected, not just a table.

{{svg: w15a-adoption-map.svg | A scatter plot with perceived benefit on the horizontal axis and perceived cost on the vertical axis, a diagonal line where benefit equals cost, and six Pulse Fitness stakeholder groups placed on it. Groups below the line are labeled informational strategy and groups above are labeled political strategy | An illustrative cost-benefit map for PBMS adopters. The placements are the analyst's judgment for this exercise, not survey data.}}

## Motivating and enabling adoption

### Informational and political strategies

Each prospective adopter has to believe that the new system gives more than it takes, and that belief starts with clear evidence that change is needed. There are two strategies, and the cost-benefit work above tells you which to use for whom.

- An **informational strategy** persuades adopters that they will be better off. It works when the group's benefits exceed its costs: show the evidence, demonstrate the improvement, answer questions.
- A **political strategy** uses organizational power, not information. It is used when a group's costs exceed its benefits and evidence alone will not move it: a stated expectation from the sponsor, a deadline after which the old route is closed, a change to the reward system.

Using the wrong one backfires. Pushing people who would gladly adopt makes enemies; trying to persuade people who lose something real with brochures looks like denial. A fair plan often combines both, with the political strategy used honestly and paired with ways to reduce the group's costs, such as keeping valuable workflows or involving its members in design.

### Training: what, who and how

Training provides the skills and knowledge adopters need, and it is the most commonly overlooked part of an information system project. Plan two things: **what** to train, which means the tasks each audience performs and not a tour of every feature, and **who** to train, because audiences differ in prior knowledge, time and tolerance for complexity. Then pick a **mode**.

| Mode | Cost to develop | Cost to deliver | Impact | Reach |
|---|---|---|---|---|
| One-on-one | Low to medium | High | High | Low |
| Classroom | Medium | Medium | Medium to high | Medium |
| Computer-based | High | Low | Low to medium | High |

Read the table as a trade-off again. One-on-one training is cheap to prepare and expensive to deliver, and it works best for a few people whose success matters a great deal, such as studio managers. Computer-based training is costly to build and cheap to run, and it suits large or constantly renewed audiences, such as front-desk staff who turn over often. Classroom sessions are the middle path. Mixed plans are normal.

## Post-implementation: support, maintenance and assessment

Once the system is live, the project team is no longer the owner. Three activities carry the system forward.

**System support** begins at the formal handover to the operating group, which takes over running the system from the project team that built it. Support means helping users use the system: a help desk or named contact, online help, a way to report problems, and management of any vendor. Without a planned handover, problems land on the people who know the least about the system.

**System maintenance** is refining the system so it continues to meet business needs. It includes updates, inspections and repairs that keep the system efficient, secure and reliable. A common classification separates corrective (fix defects), adaptive (adjust to a new environment or rule), perfective (improve features or performance) and preventive (reduce future problems) maintenance. Maintenance never ends, which is one reason the five-year cost of a system is larger than its one-time cost.

**Project assessment** asks what went well and should be repeated, and what should change next time. It looks at both the system (does it meet its objectives?) and the project (how well did the plan, estimates and communication work?). It is the point at which the numbers from the business case come back: are complaints and no-shows moving toward their targets?

These three also finish the refreeze. Good support makes the new system easier than the old one, maintenance keeps it from decaying into workarounds, and assessment shows the organization that the change was worth it, which is the most convincing way to make it permanent.

## Pulse Fitness worked example

**Planning the PBMS go-live at Pulse Fitness.** The task: recommend a conversion strategy for PBMS, differentiating booking from billing; sequence the four studios; plan training and motivation for each audience; and say how Pulse will know the change has stuck. Facts come from the case packet. Everything labeled as an assumption is made up for the exercise.

**Step 1: apply the hard constraints.** The ClassSpot sunset is at Month 8 and does not move. Active bookings must not be lost during go-live, so conversion must be phased or parallel-run and not a single flip. The one-time budget includes $30,000 for data migration and $20,000 for training and change management. Direct simultaneous conversion of the whole system fails the second rule before anything else is weighed.

**Step 2: choose by piece.** Treat booking and billing as separate decisions.

| Piece | Consequence of an error | Strategy | Reason |
|---|---|---|---|
| Booking and check-in | A wrong seat count or a missing reservation is annoying and fixable at the desk | Pilot, then phased by studio, with a direct switch at each studio after acceptance testing | The pilot supplies real-world testing. ClassSpot keeps running at the other studios as a fallback until each one switches. |
| Billing and membership | Charging the wrong amount costs members money and trust | Parallel with the old FitBill process at the pilot studio for one full billing cycle (assumed to be monthly), then a direct switch | A repeated comparison finds errors before anyone is charged twice. |
| Equipment records | A wrong record is an inconvenience | Direct, studio by studio, as part of each studio's go-live | The paper binder is retired when the new records are verified. |

**Step 3: sequence the studios.** Riverside goes first (an assumption: it has the most representative mix of classes), with a stabilization period of about three weeks and hypercare support. After a go or no-go review, Uptown and Harbor follow about two weeks apart, and Eastgate goes last. In weeks counted from Riverside's go-live, an illustrative plan is: Riverside in week 1, review at the end of week 3, Uptown in week 4, Harbor in week 6, Eastgate in week 7, and a final buffer week before the sunset at the end of week 8. This leaves one week of slack, which is thin. The lesson for the steering group is that a slip in the pilot or acceptance testing spends the buffer, so the pilot start date is the date to protect. Northside, opening later, uses the proven playbook.

{{svg: w15a-pulse-rollout.svg | A weekly timeline for eight weeks showing Riverside go-live in week one, a three-week stabilization and review gate, Uptown in week four, Harbor in week six, Eastgate in week seven, a billing parallel run beside FitBill for the Riverside members in weeks one to four, a buffer week, and the ClassSpot sunset at the end of week eight | The illustrative Pulse rollout. Studios convert in sequence after a pilot, billing runs in parallel at the pilot studio for one assumed monthly cycle, and one week of buffer remains before the sunset.}}

**Step 4: cost-benefit and motivation by audience.**

| Audience | Main gain | Main cost | Strategy and training |
|---|---|---|---|
| Front-desk associates (about 20) | One entry, not two; fast check-in | Learn a new console; high turnover | Informational. Short task-based classroom session in the week before their studio's go-live, a one-page quick-reference card at the console, and a computer-based module for new hires. |
| Instructors (about 35) | Roster and waitlist visibility | Loss of their own booking relationship with regulars | Informational first, then political: involve instructor representatives in the pilot review, keep valuable workflows, and have Renee Okafor state the date after which bookings run only through PBMS. A brief classroom session on their own schedule and roster. |
| Studio managers (4) | Cross-studio visibility and reports | New routines, rollout work | Informational. One-on-one training on reports and schedule management, and a seat in each go or no-go review. |
| Equipment coordinators (4) | Less paperwork once the binder retires | Entering history | Informational. One-on-one session, with the binder retired only after the records are checked. |
| Members (about 9,000) | Real waitlists, fewer double bookings | Relearn the booking flow | Informational. Notice by email and at the studio, in-app prompts, and desk staff ready to help. |

**Step 5: plan the refreeze and the assessment.** Retire the ClassSpot account and the paper sign-in sheet on stated dates, put PBMS reports into the studio managers' weekly meeting, and hand the system to a named operating owner. Judge the project against the case targets: booking complaints from about 150 a month toward under 40, and no-shows from about 12 percent toward the 6 to 8 percent range. Record lessons from the pilot before the later studios convert, and again after Eastgate.

## Common mistakes

- Treating go-live as the end. Conversion is the middle of the change. Without refreeze work (closing the old route, rewriting procedures, support and measurement), people drift back to old habits.
- Choosing one strategy for the whole system by default. Pieces with different consequences of error deserve different strategies, and constraints in the case should remove options before preferences rank the rest.
- Reading the risk, cost and time table as a ranking. No option wins on all three, and the ratings are tendencies. Say which characteristic matters most and why.
- Running an informational campaign for people who lose something real, or pushing with authority on people who would gladly adopt. Do the stakeholder cost-benefit first, then choose the strategy.
- Leaving training to the last week, treating it as one session for everyone, or skipping support after go-live. Match the mode and timing to each audience and plan hypercare.

## Check yourself

{{check
q: Pulse runs ClassSpot and PBMS side by side for the same bookings at one studio until the totals agree, then turns ClassSpot off there. Which conversion style is this?
a: Direct conversion
a: Parallel conversion | correct
a: Simultaneous conversion
a: Modular conversion
why: Running old and new systems together on the same work is parallel conversion. It lowers risk by catching errors with the old system as a check, and it costs more because the work is done twice.
}}

{{check
q: Which option describes converting one studio first, learning from it, and then installing the system at the remaining studios?
a: Pilot conversion | correct
a: Whole-system conversion
a: Direct conversion
a: Simultaneous conversion
why: A pilot converts one location or work group first and installs elsewhere only if it passes. Simultaneous conversion would convert all studios at once.
}}

{{check
q: Instructors would lose their personal booking relationships and would gain only roster visibility, so their costs exceed their benefits. Which motivation strategy does the lecture say fits this group best?
a: A purely informational strategy, because the facts will persuade them
a: A political strategy, paired with ways to reduce their costs | correct
a: No strategy, because resistance is irrational
a: A computer-based training module only
why: When costs outweigh benefits, information alone rarely moves a group, so organizational power is used, ideally with steps that reduce what the group loses. Resistance here is rational, not irrational.
}}

{{check
q: Pulse needs fast, low-cost training for about twenty front-desk associates, with new hires arriving all year. Which mode fits the constantly renewed audience best?
a: One-on-one coaching for every associate
a: Computer-based training | correct
a: A single long classroom session
a: No training; the interface is simple
why: Computer-based training costs more to build but little to deliver and reaches many people repeatedly, which suits high turnover. One-on-one coaching has high delivery cost and low reach.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 3 to 4 students.

**Scenario.** The steering group will vote next week on how PBMS goes live. Your team prepares a one-page go-live recommendation. Use the case packet and the conversion chart. Any figure you add must be labeled as an assumption.

**Steps**

1. (0 to 6 minutes) In the conversion chart, set the window to eight weeks and find every plan that passes the Pulse rules. Record the three best plans for the priorities your team chooses, and one plan that fails and why.
2. (6 to 12 minutes) Separate booking from billing. For each, pick a style, a location approach and a module approach, and write one sentence on why the consequence of an error justifies it.
3. (12 to 20 minutes) Build a cost-benefit table for five stakeholder groups: one gain, one cost, informational or political strategy, and one action for each.
4. (20 to 27 minutes) Write a training plan for three audiences (front desk, instructors, studio managers) naming the mode, the timing and one artifact for the audience that needs a fast reference.
5. (27 to 30 minutes) Name two signs that the change has been refrozen and two post-implementation measures, using case-packet targets where possible.

**Deliverable:** One page per team with the strategy recommendation for booking and for billing, the five-row stakeholder table, the three-audience training plan and the refreeze signs and measures, submitted at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Styles, locations and modules are used correctly, strategies and training modes match the trade-offs, and informational and political strategies are matched to cost-benefit | 10 |
| Pulse Fitness fit | Uses at least three case-packet facts, separates booking from billing, respects the no-single-flip rule and the Month 8 sunset, and labels assumptions | 8 |
| Clarity | The recommendation reads in under three minutes, the table is complete, and every choice has a stated reason | 7 |

## Summary

Installing a system is a change process in three stages. Unfreeze prepares people by involving them early, move installs the system and converts data under a migration plan with a technical part and an organizational part, and refreeze makes the new way the routine one. Cultural lenses such as speed of message, context, time, power distance, uncertainty, individualism, masculinity and orientation help predict how a group will respond. A conversion plan installs hardware and software and converts data, using a style (direct or parallel), a location approach (pilot, phased or simultaneous) and a module approach (whole or modular), each with typical risk, cost and time ratings. Constraints in the case remove options first, and different pieces of a system can use different strategies. DevOps and continuous delivery turn conversion into a stream of small releases and make change management permanent. Change management names the sponsor, change agent and adopters, revises policies, compares costs and benefits for each stakeholder group, chooses informational or political motivation and picks training modes. Post-implementation support, maintenance and assessment complete the refreeze. For Pulse, a pilot-then-phased booking rollout with a parallel billing run at the pilot studio fits the constraints.

## What's next

Lecture 15B continues Week 15 with social informatics: seven ideas about how technology and its social setting shape each other, from context and unequal benefit to paradoxical effects, ethics, configurability, trajectories and co-evolution. You have already met several of them in this lecture, in the winners and losers of a change and in the way a policy can make or break adoption. The lecture then closes the course with a review of the whole system development life cycle, so bring your Assignment 6 draft, especially Parts B and C, and your own list of the course decisions that most constrained later work. The due date for Assignment 6 is on the week overview.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, Chapter 13: installation and operation, the migration plan, conversion style, location and modules, change management, and post-implementation activities.
- Pulse Fitness Case Packet v1.0 and Assignment 6, Parts B and C: the studios, the Month 8 ClassSpot sunset, the no-disruption constraint, the budget lines and the stakeholder roster used in this lecture.
- Hofstede's cultural dimensions (power distance, uncertainty avoidance, individualism and collectivism, masculinity and femininity, long-term orientation): a framework for asking how national and organizational cultures shape technology adoption. Treat the dimensions as questions, not stereotypes.
- Kurt Lewin's unfreeze, move and refreeze model of change: the three-stage frame for organizational change used in this lecture.
- The Agile Manifesto (2001): the principle of delivering working software frequently, which is the background to continuous delivery and DevOps practice.
