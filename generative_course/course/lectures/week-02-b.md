---
week: 2
lecture: b
title: Social informatics lead-in: technology and society as a two-way process
status: gap-filled
minutes: 60
objectives: CO-11, CO-2
---

> Gap-filled lecture: no instructor deck exists for this topic, so it was drafted from the course notes, the textbook themes and our own Pulse Fitness case. It is flagged for instructor review. Lecture 15B teaches the full list of social informatics ideas; this lecture plants the first four and promises the rest.

## Overview

Every information system lands in a place full of people, habits, rules and power, and it changes that place as surely as the place changes it. Social informatics is the field that studies this two-way process: how information and communication technologies (ICTs) are shaped by their social setting, and how they reshape work, relationships and control once they are in use. This lecture gives you four starting ideas. First, technology and society shape each other over time. Second, technology is not value-neutral, because design choices favor some people over others. Third, the effects of a new system are often mixed, unintended or even the opposite of what was planned. Fourth, building and running systems raises ethical questions that an analyst cannot hand to someone else. Pulse Fitness is the running example: we ask who gains and who loses when the Pulse Booking & Membership System (PBMS) replaces ClassSpot, the spreadsheets and the paper equipment log.

## Why it matters

A systems analyst who sees only the sponsor's goals will write requirements that look complete and still fail on go-live day. Front-desk associates, instructors and equipment coordinators decide whether a system works in practice, and each group experiences it differently. Asking early who gains, who loses and what could go wrong gives you better requirements, a more honest organizational feasibility assessment (Week 3), more realistic change plans (Week 15) and fewer surprises after launch. It also protects you professionally: when a design choice quietly harms a group of people or exposes their data, "the requirements said so" is a weak defense.

## Learning objectives

- Explain technology and society as a two-way, mutually shaping process, using a Pulse Fitness example in each direction. (CO-11)
- Argue why a design decision such as a waitlist rule or a report is not value-neutral by naming the value it encodes, who it favors and who bears the cost. (CO-11)
- Produce a stakeholder gain-and-loss analysis for a proposed system change and propose a mitigation for the heaviest loss. (CO-11, CO-2)
- Distinguish intended, unintended and paradoxical effects, and predict at least one unintended effect of a proposed feature. (CO-11)
- Identify the ethical questions a data-collecting feature raises and apply a short checklist to them. (CO-11)

## Key terms

- **Social informatics**: the study of how information and communication technologies are designed, used and changed inside their social and institutional settings, and what results for organizations and groups.
- **Information and communication technology (ICT)**: any computer-based technology used to capture, store, process or communicate information; a booking system is an ICT.
- **Mutual shaping**: the process in which a technology and its social context repeatedly change one another over time, also called co-evolution.
- **Value-neutral**: the claim that a technology carries no values of its own and only people's uses are good or bad; social informatics argues design choices embed values.
- **Stakeholder**: any person or group who affects, or is affected by, a system or project.
- **Winners and losers**: the groups that gain or bear costs when a system changes work; most groups gain on some dimensions and lose on others.
- **Unintended consequence**: an effect of using a technology that its designers and sponsors did not plan for; it can be harmful, harmless or beneficial.
- **Paradoxical effect**: an outcome that runs against the technology's purpose, such as a measure meant to improve maintenance that hides breakdowns.
- **Mitigation**: a deliberate change to the design, plan or support that reduces a loss one stakeholder group would otherwise carry.
- **Ethics**: reasoning about duties, rights, fairness and harm; in systems work it covers what we build, what data we collect and who is affected.

## Technology and society shape each other

Two simple stories about technology are both wrong. The first, called technological determinism, says a technology arrives from outside and forces people to adapt: install the system and behavior follows. The second says technology is clay in human hands and the tool itself barely matters. Social informatics takes a third position. Technology is designed by people inside a particular time, culture and organization, so it carries their assumptions. Once in use it changes what people do, who talks to whom and who decides, and those changes feed back into what people ask for next. Neither side leads alone. The process is mutual shaping, and it unfolds over years, which is why technologies have histories.

{{svg: w02b-mutual-shaping.svg | Cycle diagram: social context shapes design choices, which are deployed as technology in use, which produces consequences, which reshape the social context | Mutual shaping as a loop, with a Pulse Fitness example in each box. Each lap starts from a changed context.}}

Follow the loop with Pulse Fitness. The social context includes instructors who built personal followings, front-desk staff who turn over often, and members who learned to live with a booking app that never handled waitlists. Those facts shaped what Pulse asked of the next system: a real waitlist, a fast check-in console, cross-studio visibility. The design choices that follow, such as waitlist order, cancellation rules and who sees which screen, are deployed into daily routines at four studios. The consequences then reshape the context: members expect to be promoted from a waitlist automatically, instructors watch their fill rates, and managers expect numbers they never had before. The next lap starts from that changed context, and it will include requests nobody can predict today.

Three practical points follow from this view.

- **Context changes meaning.** The same system means different things to different people. To a member PBMS is a convenience, to an instructor it may be a threat to a hard-won following, to a studio manager it is a window into operations, and to the owner it is a deadline and a budget line. Requirements gathered from only one of these viewpoints describe a different system from the one the others will experience.
- **Technology enables and constrains.** A booking system lets members reserve seats from a phone, and it also constrains them with capacity limits and cancellation windows. Whatever a system allows or forbids is a built-in rule about social behavior.
- **Technology moves control.** Who can see a roster, override a booking or read a report is a change to the organization's control structure. A new system can quietly shift power from people who held information in their heads to people who hold it in a database.

Lecture 2A gave you tools for asking whether and how fast an organization adopts a technology: diffusion of innovations and the technology-organization-environment (TOE) framework. This lecture asks the question that comes after adoption: what does the technology do to the people who live with it?

## Technology is not value-neutral

A common objection says a tool is neutral: a spreadsheet does not care what you do with it, so only the user can be good or bad. The objection holds a half-truth, since technology does not decide outcomes on its own. But a designed system makes some actions easy, some tedious and some impossible, and those choices were made by people with goals. Defaults, required fields, rule orderings, what the system measures and what it leaves invisible all favor someone. That is what "not value-neutral" means: the system embeds values, whether or not anyone intended it to.

Look at the decisions PBMS forces Pulse Fitness to make.

| Design decision | Value it encodes | Who it favors | Who may bear the cost |
|---|---|---|---|
| Waitlist order is strictly first come, first served | Fairness measured by time of request | Members who book early and stay organized | Members with irregular schedules; Elite members, who lose the priority their tier promised |
| Elite members go to the front of the waitlist | Loyalty and revenue from the top tier | Elite members and the owner's revenue plan | Basic and Premium members behind them; instructors with loyal lower-tier regulars |
| Booking is available only through a smartphone app | Convenience for people with modern phones | Members who already live in apps | Members without a suitable phone or with limited data |
| Fill rate is reported by instructor | Popularity and utilization as measures of success | Corporate, which wants cross-studio comparison | Instructors with early or niche classes |
| Equipment condition is logged in a shared system | Transparency about downtime | Members and managers, who see what is broken | Coordinators, whose work is now recorded and measured |

Notice that none of these decisions is wicked. Every system embeds some values because every design has to choose. The professional error is choosing without noticing, and then treating the result as if it were a natural fact about "how the software works". The assumed typical user is a classic case: tools and workplaces built around one imagined body, device or schedule disadvantage everyone who differs from that image, and the designers rarely meant any harm.

Two cautions keep this idea honest. Not value-neutral does not mean technology determines outcomes; the same waitlist can be run fairly or unfairly depending on policy and enforcement. And it does not mean every design choice is a moral crisis. It means the analyst should ask, for each significant rule or default, whose interests it serves and whose it sets back, and should make that visible to the people who decide.

## Winners and losers

Once you accept that systems embed values, the next question is who gains and who pays. A stakeholder is anyone who affects or is affected by the system. A stakeholder analysis lists each group and asks what the change does to them along several dimensions: daily effort, control over their own work, how visible and measured their work becomes, and their standing, income or security. Do not let "winner" and "loser" mislead you. They are shorthand for net effects, they say nothing about anyone's character, and most groups come out mixed.

Here is a first-pass view of PBMS for Pulse Fitness. The gains and costs are reasoned from the case packet; treat the placement as a discussion starter, not a measurement.

| Group | Likely gains | Likely costs | Formal power over the project |
|---|---|---|---|
| Members | Real waitlist, fewer overfilled classes, cross-studio view | Learn a new app; rules apply to them; more tracked data | None, but they can cancel |
| Instructors | Fewer overfull rooms; schedule tools | Disrupted followings; fill-rate scrutiny; loss of flexibility | Low |
| Front-desk associates | End of double entry; faster check-in | New console while the lobby is busy; stricter procedures | Low |
| Studio managers | Cross-studio visibility; fewer complaints | Parallel running at go-live; comparison with other studios | Medium |
| Owner and corporate | Deadline met; one view of the business; growth path | Budget pressure; churn risk if the launch goes badly | High |
| Equipment coordinators | Paper binder replaced | Their work becomes visible and measured; data entry time | Low |

{{svg: w02b-winners-map.svg | Scatter diagram of Pulse Fitness stakeholder groups by net effect (loses to gains) and formal power over the project | An illustrative map: the owner and managers gain and hold power; instructors lose with little power; members gain with little formal power; coordinators and front desk are mixed with little power.}}

The map shows a pattern that recurs across organizations: benefits tend to collect where the power is, while costs land on people with little say. The asymmetry has a second layer. Costs are usually immediate and local (learn the console this week), while benefits are delayed and central (better reporting next quarter). A project can be a clear net gain for the company and still ask a front-desk associate to carry a heavy burden alone.

{{widget: winners-losers | Pick a PBMS change, sort the six stakeholder groups into Gains, Mixed, Loses or Little effect, check against a model analysis, then switch on the mitigation and watch which verdicts move.}}

What should an analyst do about losses? Not pretend they are absent, and not assume the losers are simply resisting change. Resistance is information: it often points at a real cost the design ignored. The practical tools are these.

- **Redesign** the feature so the cost shrinks, for example by letting instructors pin seats for their regulars.
- **Sequence** the change so the heaviest burden arrives with support, for example a phased go-live by studio with a super-user on each shift.
- **Compensate** the cost with training time, recognition or a say in the rules.
- **Give voice** to the affected group early, through interviews and a seat at design reviews, before the design hardens.
- **Decide knowingly.** Sometimes a loss stays. Then the sponsor should choose that on purpose, with the cost written down, rather than discover it at go-live.

## Unintended and paradoxical effects

Every system has intended effects, the outcomes in the business case. It also has side effects nobody planned. Some are harmless and some are pleasant surprises: a cross-studio calendar might lead members to try a second studio. Some are harmful. And some are paradoxical, meaning the system produces the opposite of its purpose in the situation where it lands. The best-known examples are the promise of the paperless office, which in many organizations led to more printing, and the productivity paradox, in which economists noticed in the 1980s that heavy computer spending was hard to see in productivity statistics. Common explanations are learning time, the difficulty of measuring knowledge work and the lag before organizations reorganize around new tools. You do not need to settle that debate; you need to remember that "we bought the technology" and "the outcome we wanted occurred" are separate claims.

Unintended effects tend to come from a handful of sources:

- **Adaptation and workarounds.** People route around rules that cost them. If the tablet is awkward in the equipment room, the paper binder quietly survives next to the new system.
- **Measures that turn into targets.** When a number is used to judge people, they begin managing the number. This pattern is often summarized as Goodhart's law: a measure used as a target stops being a good measure.
- **Interaction between rules.** Two sensible rules can combine into an outcome nobody designed.
- **Crowding and scale.** What works at one studio can behave differently when four studios and 9,000 members share the same data.
- **Context differences.** The same feature meets a different culture at Riverside than at Eastgate.

{{svg: w02b-paradox-loop.svg | Reinforcing loop in six boxes: a report ranks studios by downtime, managers are judged on it, logging breakages counts against the studio, coordinators log fewer breakages, downtime looks low, broken machines stay in service and complaints rise | An illustrative paradox: measuring downtime can hide it. The loop feeds itself because complaints add pressure for better numbers.}}

The diagram is an illustration, not a fact about Pulse Fitness, but it is easy to imagine. Corporate wants equipment downtime visible across studios, which is a good goal. If studios are then judged on the figure, logging a breakage starts to cost the person who logs it, and the figure improves while the equipment gets worse. Other plausible Pulse examples: a no-show fee may cut no-shows and also push members to stop booking classes they might skip; faster check-in may lead managers to cut desk staffing, which then makes busy hours worse; showing live capacity across studios may pile members into the one popular class and leave neighboring studios half full.

You cannot foresee everything, but you can raise the odds. Hold a short pre-mortem before go-live: assume it is six months later and the feature has backfired, then list how. For every rule or measure ask, "What will a reasonable person do in response, and does that still serve our goal?" Plan to look for unintended effects after launch, in the post-implementation review (Week 15), instead of assuming the business case came true.

## Ethics in everyday analysis work

Ethics is reasoning about what we owe other people: avoiding harm, treating people fairly, respecting their rights and being honest. In systems work it is not abstract. Every data field, report and automated rule has an ethical side because it decides what we know about people, who can see it and what we do with it. Law matters, and privacy and employment rules vary by place and change over time, so checking with qualified counsel is part of the job. But law is a floor, not a ceiling. A practice can be legal and still be unfair or intrusive enough to damage trust.

Think about what PBMS will hold. It will know each member's identity and contact details, when and where they train, and how often they skip. It will log which associate checked someone in and how long it took. It will rank instructors by fill rate. Payment card processing stays with Pulse's existing gateway, which is itself a privacy-friendly choice: PBMS can avoid storing card numbers at all.

A short checklist helps turn worry into questions an analyst can raise in a requirements meeting.

1. **Need.** Do we need this data or feature to meet a stated goal, or are we collecting it because we can?
2. **Access.** Who can see it, and is that the smallest group that needs to?
3. **Purpose.** Will it be used only for the reason we gave when we collected it?
4. **Retention and accuracy.** How long do we keep it, and how can a person correct it?
5. **Fairness.** Does a rule or automated decision treat groups of people differently, and can we justify it?
6. **Transparency.** Could we explain the rule plainly to the person it affects, and would they accept the explanation?

Professional codes back this up. The Association for Computing Machinery (ACM) Code of Ethics and Professional Conduct tells computing professionals to avoid harm, to be fair and not discriminate, to respect privacy and to be honest. For an analyst the practical duty is to raise a concern when a requirement conflicts with those principles, to document the concern and to make sure the sponsor has heard it. Ethics is not a separate phase; it runs through elicitation, modeling, design and testing.

## What an analyst does with this

You will not write a "social informatics" deliverable. You will apply these questions inside work you already do. During initiation, a stakeholder analysis feeds the organizational feasibility section of the business case. During requirements determination, you interview the groups likely to lose as carefully as the groups likely to gain. During design, you review defaults, rules and reports for embedded values. During installation, change management turns the mitigations into a plan. After go-live, you look for the effects nobody predicted.

Social informatics is usually summarized as a set of key ideas. This lecture planted the first four; Lecture 15B teaches all seven formally and ties them to the whole development lifecycle.

| Idea | Where we met it today | Status |
|---|---|---|
| Context shapes what a technology means and does | Mutual shaping; same system, different meanings | Introduced here |
| Technology is not value-neutral and creates winners and losers | Design decisions table; stakeholder analysis | Introduced here |
| Use has multiple, often paradoxical effects | Unintended and paradoxical effects | Introduced here |
| Use has ethical aspects | Ethics checklist | Introduced here |
| Systems are configurable: organizations assemble different combinations of components | Hinted at when Pulse weighs build versus buy | Promised for Lecture 15B |
| Technologies follow trajectories: versions evolve and past choices constrain later ones | Hinted at by the ClassSpot sunset | Promised for Lecture 15B |
| Design, development and use co-evolve | The loop in the first diagram | Promised for Lecture 15B |

## Pulse Fitness worked example

Suppose you are the systems analyst on the Pulse Fitness PBMS project and the sponsor, Renee Okafor, asks for a one-page view of the human impact of go-live before the steering group meets. You start from the stakeholder roster in the case packet and ask, for each group, what the change gives, what it costs and what it could do in the wrong conditions.

| Group | Gain | Cost | Plausible unintended effect | Mitigation |
|---|---|---|---|---|
| Members | Real waitlist; cross-studio view | New app; rules enforced | Crowding into a few popular classes | Show a "similar class nearby" suggestion; communicate rules plainly |
| Instructors | Fewer overfull rooms | Followings disrupted; fill-rate scrutiny | Instructors leave or steer regulars outside the system | Migrate regular lists; use fill rate with context for coaching |
| Front-desk associates | No double entry; faster check-in | New console during busy hours | Speed targets set from console logs | Train before go-live; state in writing what the logs are used for |
| Studio managers | Cross-studio reporting | Parallel running; comparison between studios | Managing the dashboard instead of the studio | Pair numbers with context; review regularly |
| Owner and corporate | Deadline met; scalable platform | Budget pressure; launch risk | Over-reading rankings as performance | Agree what each report may and may not be used for |
| Equipment coordinators | Paper retired | Work becomes visible and measured | Fewer breakages logged if downtime is used to judge studios | Quick mobile log; report downtime by cause |

Reading the Pulse Fitness table, the owner and managers gain the most and hold the most power. Instructors and equipment coordinators carry the most visible costs and hold little. That asymmetry is the finding. You recommend that the change plan include a regular-list migration for instructors, a reporting policy that separates coaching from ranking, and a quick mobile log for coordinators. These can be funded within the training and change-management line of roughly $20,000 in the indicative budget, which the case packet already sets aside. You also record two ethical questions for the requirements phase: who can see staff activity logs and member attendance data, and how long each is kept. The sponsor now has a plain answer to "who will be unhappy and what are we doing about it", and the steering group can accept the remaining losses with open eyes.

## Common mistakes

- **Saying the technology is just a tool.** This hides the value choices in defaults, rules and reports. Name the value and who it favors.
- **Letting "net positive for the company" end the analysis.** A total benefit says nothing about who pays. Always ask how costs and gains are distributed.
- **Labeling groups as winners or losers once, for everything.** Most groups are mixed, and the result depends on the dimension: effort, control, visibility or standing.
- **Treating resistance as irrational.** Resistance usually points at a real cost the design ignored. Interview the resisters.
- **Assuming the business case will come true and never looking back.** Unintended and paradoxical effects appear in use. Plan a check after go-live, and treat ethics as part of the work and not as someone else's job.

## Check yourself

{{check
q: Which statement best describes technology and society as a two-way, mutually shaping process?
a: People decide what a technology means, so the technology itself has no influence on behavior
a: A new system changes the organization, and the organization's culture and power relationships shape how the system is designed and used | correct
a: Technology arrives from outside and forces every organization to change in the same way
why: Mutual shaping means influence runs in both directions over time. The other options each describe only one direction, which is what the loop diagram corrects.
}}

{{check
q: Pulse Fitness gives Elite members priority on waitlists. A colleague says the waitlist is a neutral tool. Which reply is most accurate?
a: Neutral is correct, because software only follows instructions and never makes choices
a: The rule is unethical, so the feature should be removed
a: The rule encodes a value, loyalty and revenue, that favors Elite members and sets back members behind them in line | correct
why: A design choice about ordering is a value judgment made by people. Naming it is not the same as condemning it, since every system embeds some values, so the right move is to make the choice visible and deliberate.
}}

{{check
q: Corporate ranks studios by equipment downtime, and soon coordinators log fewer breakages while complaints about broken machines rise. What is this?
a: A paradoxical effect, because the measure used to improve maintenance ends up hiding breakdowns | correct
a: An intended effect, because fewer logged breakages means better equipment
a: A sign that coordinators are resisting change for no reason
why: The reported figure improves while the real situation worsens, the opposite of the purpose. It also shows that resistance often responds to a real incentive created by the design.
}}

{{check
q: A manager wants PBMS to record how many seconds each front-desk associate takes per check-in. Which response best reflects the ethics checklist?
a: Collect it, because the practice is legal and more data is always better
a: Ask what goal the data serves, who will see it, how long it is kept and whether staff will be told, before deciding to collect it | correct
a: Refuse to build any reporting that involves staff
why: The checklist asks about need, access, purpose, retention and transparency. Legal does not settle the ethical question, and a blanket refusal ignores that the same data might support fair staffing decisions under clear limits.
}}

## In-class activity

**Time:** 30 minutes.

**Team size:** 3 or 4 students.

**Scenario.** The Pulse Fitness steering group is considering one more PBMS feature: the check-in console will record the arrival time of every member and every associate action, and each studio manager will see a weekly report showing no-show rates by member, fill rates by instructor and average check-in time by associate.

**Steps.**

1. (5 minutes) List the six stakeholder groups from the lecture. For each, write one likely gain and one likely cost of this feature.
2. (8 minutes) Place each group on a sketch of net effect versus formal power, as in the winners map. Mark any group whose cost is heavy and whose power is low.
3. (7 minutes) Pick one value this feature encodes. Name who it favors and who bears the cost. Then describe one plausible unintended or paradoxical effect and the chain of events behind it.
4. (6 minutes) Apply the six-question ethics checklist to the data this feature collects. Record the answers you can give and the questions you cannot answer yet.
5. (4 minutes) Propose one mitigation for the heaviest loss and one change to the feature or its reporting rules that would address your top ethical concern.

**Deliverable.** One page containing the stakeholder table (gain, cost, power for six groups), the sketch, the value and unintended effect, the checklist answers and the two proposed changes.

**Rubric.**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Gains, costs and effects follow logically from the feature and the case packet; value, unintended effect and checklist are used correctly | 10 |
| Pulse Fitness fit | Uses the real roster, numbers and constraints from the case; the mitigation is workable for the actual groups | 8 |
| Clarity | One readable page; the heaviest loss and the top ethical concern are easy to find | 7 |

## Summary

Technology and society shape each other. People with goals, habits and power build systems, and those systems then change routines, relationships and control, which changes what people want next. Because designs encode choices, technology is not value-neutral: waitlist rules, reports and defaults favor some groups and set back others, and PBMS will do that for Pulse Fitness members, instructors, front-desk staff, managers, the owner and equipment coordinators in different ways. Most groups are mixed rather than clean winners or losers, so a stakeholder analysis along several dimensions, plus a mitigation for the heaviest loss, is a core analyst habit. Effects can be unintended or paradoxical, so plan a pre-mortem and a post-go-live review. Data collection and automation always carry ethical questions about need, access, purpose, retention, fairness and transparency. Four of the seven social informatics ideas appeared here; Lecture 15B teaches all seven.

## What's next

Lecture 3A moves into the SDLC context: planning, project initiation, feasibility and the business case. The stakeholder thinking from today has its first formal home there, in organizational feasibility and in the question of whether a project's gains justify who carries its costs. Come with your stakeholder table from the activity; you will extend it when you assess the feasibility of PBMS.

## Sources & further reading

- Kling, R. (2007). What is social informatics and why does it matter? *The Information Society*. A foundational overview of social informatics, reprinted from an earlier magazine article; start here for the field's framing.
- Kling, R., Rosenbaum, H., and Sawyer, S. (2005). *Understanding and Communicating Social Informatics*. A book-length introduction that organizes the field's key ideas; the basis for the seven ideas in Lecture 15B. Verify exact citation details against the assigned social informatics readings.
- Winner, L. (1980). Do artifacts have politics? *Daedalus*. A classic essay arguing that technologies can embody political choices; read it with the understanding that some of its historical examples have been disputed.
- Tornatzky, L., and Fleischer, M. (1990). *The Processes of Technological Innovation*. The source of the technology-organization-environment framework from Lecture 2A, useful background for the organizational context of adoption.
- Dennis, A., Wixom, B., and Tegarden, D. *Systems Analysis and Design: An Object-Oriented Approach with UML*, Chapter 1. The role of the systems analyst and the project context in which stakeholders appear.
- Association for Computing Machinery (2018). *ACM Code of Ethics and Professional Conduct*. The professional principles on avoiding harm, fairness, privacy and honesty cited in the ethics section.
- Status note: this page is gap-filled, so every Pulse Fitness gain, cost and effect beyond the case packet is an illustrative judgment for discussion and awaits instructor review.
