---
week: 2
lecture: b
title: Social informatics lead-in: technology and society as a two-way process
status: gap-filled
minutes: 60
objectives: CO-11, CO-2
---

> Gap-filled lecture: no instructor deck exists for this topic, so it was drafted from the course notes, the textbook themes and our own Pulse Fitness case. It is flagged for instructor review. Lecture 15B returns to these ideas and completes the list.

## Overview

Imagine it is six weeks after the new booking system goes live at Pulse Fitness. The software works exactly as built, and yet a treadmill has a handwritten "out of order" sign because the equipment coordinator stopped logging breakages once a report ranked his studio last. This lecture explains how that can happen. It starts from social informatics, the study of how information and communication technologies (ICTs) are designed, used and changed inside real organizations, and its central claim that technology and society shape each other. From there it asks whose interests a design serves, how to map who gains and who pays, and why effects can be unintended or even paradoxical. It adds a short ethics checklist for any feature that collects data. You will finish by writing the one-page human impact view that a sponsor would actually use before a steering meeting.

## Why it matters

A systems analyst is often the only person in the room who sees both the requirements document and the people who will live with it. Sponsors ask three questions that models alone cannot answer: who will be unhappy, why, and what are you doing about it. An analyst who can answer with a stakeholder table, a mitigation and a list of questions for the requirements phase protects the project from quiet failure through workarounds, resentment and turnover. The same habits also feed the organizational part of a feasibility study, which Week 3 builds, and the change plan you will write near the end of the course.

## Learning objectives

- Explain technology and society as a two-way process, giving a Pulse Fitness example for each direction. (CO-11)
- Argue that a design decision such as a waitlist rule or a report is not value-neutral by naming the value it encodes, who it favors and who pays. (CO-11)
- Produce a stakeholder analysis of gains and costs for a proposed change to the Pulse Booking and Membership System (PBMS) and propose a mitigation for the heaviest loss. (CO-2)
- Distinguish intended, unintended and paradoxical effects, and name a measure that would reveal each one early. (CO-11)
- Apply a six-question ethics checklist to a feature that collects or uses data about people. (CO-11)

## Key terms

- **Social informatics**: the study of how information and communication technologies are designed, used and changed within their social and institutional settings, and what results for organizations and the people in them.
- **ICT (information and communication technology)**: any technology for creating, storing, moving or presenting information, including a booking app, a spreadsheet or a paper log together with the habits around it.
- **Mutual shaping**: the process by which a technology and its social setting influence each other over time, so that neither one alone explains the outcome. Some authors call it co-evolution.
- **Technological determinism**: the belief that technology arrives from outside and forces people to adapt, so that behavior follows the tool.
- **Value-neutral**: the claim that a technology has no values of its own and that only its users can be good or bad. Social informatics holds that design choices embed values.
- **Stakeholder**: anyone who affects, or is affected by, a system or project.
- **Net effect**: the overall balance of gains and costs a change produces for one group, judged across several dimensions and not as a verdict on anyone's character.
- **Unintended effect**: a result of using a system that nobody planned. It may be harmless, helpful or harmful.
- **Paradoxical effect**: an unintended effect that works against the purpose of the system in the situation where it is used.
- **Measure that becomes a target**: a number that stops being a reliable measure once people are judged by it and start managing the number. It is often called Goodhart's law.
- **Pre-mortem**: a short meeting held before go-live in which the team assumes the change has already backfired and lists how it happened.

## Technology and society as mutual shaping

### Two simple stories, and a third position

People tell two stories about technology, and both are too simple. The first is **technological determinism**: technology arrives from outside and forces people to adapt, so if members stop turning up, the new app must have made them. The second says the opposite. Technology is clay in human hands, so the tool barely matters and a failed rollout means the users used it wrongly. Each story is comforting because it puts the cause in one place.

**Social informatics** takes a third position, called **mutual shaping**. People design technology at a particular time, in a particular culture and organization, so the design carries their assumptions, priorities and blind spots. Once the technology is in use, it changes what people do, who talks to whom, who knows what and who decides. Those changes feed back into what people ask for next. Neither side leads alone, and the process has a history. Think of a road: engineers design it, towns then grow along it, traffic settles into patterns, and the next road is planned around what the first one did.

Lecture 2A introduced this as a two-way, socio-technical process and then asked how fast organizations adopt a technology. This lecture asks what happens after adoption, to the people who have to live with it.

### The loop at Pulse

{{svg: w02b-mutual-shaping-loop.svg | A four-step loop: social context shapes design choices, design choices are deployed into daily routines, use produces intended and unintended consequences, and consequences reshape the social context. A box below notes that the ClassSpot small-business tier ending in eight months fixes the date of the next lap | The mutual shaping loop at Pulse Fitness. Each lap starts from a context that the previous lap changed, and outside events can set the calendar.}}

Start with the social context. Pulse has about 35 instructors, mostly part-time or on contract, and several have built personal followings on ClassSpot. Front-desk staff turn over often. Members have learned workarounds for a booking app that never handled waitlists. That context shapes the design choices for PBMS: waitlist order, cancellation rules, who sees which screen, what the reports measure. The choices are deployed into the daily routines of four studios. Use then produces consequences, some intended and some not, and the consequences reshape the context. Members now expect automatic promotion from a waitlist, and managers expect numbers they never had. The next lap starts somewhere new.

### Three consequences of technology in organizations

Social informatics highlights three consequences that follow from the loop.

| Consequence | What it means | Pulse Fitness example |
|---|---|---|
| Different people interpret and use it differently | One system, many meanings. Requirements gathered from one viewpoint describe a different system from the one other groups will live with. | See the table below. |
| It enables and constrains social action | A system makes some actions easy and others tedious or impossible. Each rule is a social rule built into software. | A member can reserve a seat from a sofa, and is limited by capacity numbers and a cancellation window. |
| It alters the control structure | Who can see a roster, override a booking or read a report is a change to who holds power in the organization. | Knowledge that lived in a front-desk associate's head moves into a database that managers can query. |

The first row deserves a closer look. The same PBMS has four different meanings at Pulse.

| Who | What PBMS means to them |
|---|---|
| A member | A convenience: grab a seat from the sofa. |
| An instructor | Possibly a threat: relationships built over years sit in a tool the company is about to switch off. |
| A studio manager | A window into operations that corporate never offered. |
| The owner | A deadline, a budget line and a promise to the members. |

All four are correct. When someone says the system is simple, ask who it is simple for, and who does the work that makes it look simple.

### Mutual shaping over years

Pulse already has a short history that shows the loop turning. A consumer scheduling tool such as ClassSpot is a sensible choice for one small studio. Pulse then grew to four studios and the tool did not change. Members built workarounds for the missing waitlist, instructors built followings inside it, and the front desk learned to enter each member twice, once for booking and once for billing. None of those habits was designed, yet each is now part of how Pulse really works. Then the vendor announced that its small-business tier ends in 8 months, and a decision made outside the company set the date for a change. The tool shaped the habits, the habits shape what Pulse expects from the next system, and an outsider set the timing. Technology alone did not steer, and neither did people alone.

## Technology is not value-neutral

### The half-truth in "it's just a tool"

You will often hear that technology is just a tool and only the user can be good or bad. That claim contains a half-truth. The true half is that technology does not decide outcomes on its own: the same waitlist can be run fairly or unfairly, depending on policy and enforcement. The false half is that the design is neutral. A building with a staircase and no ramp never displays a sign saying wheelchair users may not enter, yet the design decides anyway.

Systems work the same way. Defaults, required fields, the order in which rules fire, what gets measured and what stays invisible were all chosen by people with goals. A designed system makes some actions easy, some tedious and some impossible. **Value-neutral** is therefore the wrong description of a design, even though a design alone does not determine what happens.

### Design decisions and the values they encode

Each row below is a decision PBMS forces Pulse to make. The value is the idea of what matters that the rule carries out, and the software will apply it thousands of times without asking again.

| Design decision | Value it encodes | Who it favors | Who pays |
|---|---|---|---|
| Waitlist: strict first come, first served | Fairness measured by time of request | Members who book early and stay organized | Members with irregular schedules, and Elite members whose tier promised them something |
| Waitlist: Elite members first | Loyalty and revenue from the top tier | Elite members and the owner's revenue plan | Basic and Premium members, and instructors whose regulars sit on lower tiers |
| Booking only through a smartphone app | Convenience for people who already live in apps | Members with recent phones and data plans | Members with older phones, limited data or a preference to talk to a person |
| Report fill rate by instructor | Popularity and utilization measure success | Corporate, which wants to compare four studios | Instructors who teach early or niche classes that will never fill like a Saturday cycling class |
| Log equipment condition in a shared system | Transparency about downtime | Members and managers, who can see what is broken | Coordinators, whose work is now recorded and measured by people who never saw it |

Each row looks like a small technical choice. Each one is a decision about whose interests count. The Elite row is a good example of a choice that is legitimate and still has a price: the case packet lists priority waitlist as an Elite benefit, so Pulse has already priced it. The canonical Booking state machine, however, promotes a waitlisted booking on the spotOpened event with the guard "next in line" and does not say whether tier changes who is next. That gap is a requirements question, not a detail for a developer to settle alone.

### Two questions and two cautions

Notice what this section is not saying. It does not say designers are villains. Every design embeds values because every design has to choose. The professional mistake is choosing without noticing and then treating the result as a natural fact about how the software works. Watch especially for the assumed typical user: tools and workplaces get built around one imagined body, device and schedule, and everyone who differs from that image pays a little extra. Nobody meant harm, and nobody asked either.

For every significant rule, default or report, ask two questions: **whose interests does this serve, and whose does it set back?** Write the answers down so the people who decide can see them. Two cautions keep the idea honest.

1. Not value-neutral does not mean technology determines outcomes. Policy, enforcement and culture still matter, and a waitlist rule can be applied generously or harshly.
2. It does not mean every design choice is a moral crisis. Most are ordinary. The aim is awareness. If the owner knowingly chooses Elite priority, that is a legitimate business decision. It becomes an unwelcome surprise only when nobody noticed it was a decision.

**Try it first.** Take the two waitlist rules, first come first served and Elite first. For each, name the value it encodes, one winner and one loser. A model answer follows. First come, first served encodes fairness by time. Its winners are early, organized bookers, and its losers are members with irregular schedules and Elite members whose tier promised them more. Elite first encodes loyalty and revenue. Its winners are Elite members and the owner's plan, and its losers are Basic and Premium members and instructors whose regulars sit in lower tiers. If you found a loser in both versions, you have the main insight: every real choice distributes gains and costs.

## Stakeholder analysis: winners and losers

### From values to a stakeholder analysis

A **stakeholder analysis** lists each group affected by a change and asks what the change does to them. "Winners and losers" is shorthand for net effects, and it says nothing about anyone's character. To keep the analysis from collapsing into good guys and bad guys, assess each group on four dimensions.

| Dimension | Question | Why it matters |
|---|---|---|
| Daily effort | Does the work get easier or harder? | The most visible effect, and the easiest to see in a demo. |
| Control | Does the group decide more or less about its own work? | Systems quietly move decisions to rules, reports and other people. |
| Visibility | How seen and measured does the work become? | More visibility can mean recognition or surveillance, and the same feature can be both. |
| Standing and security | Does the change affect status, income or the sense that one's skills still matter? | These effects arrive slowly and drive resistance. |

A group can gain on one dimension and lose on another. A front-desk associate may gain on daily effort because double entry ends, and lose on visibility because the console now times every check-in. That is why most groups come out mixed. If your analysis shows clean winners and clean losers, you probably looked at one dimension only.

### The six groups at Pulse

The groups below come from the stakeholder roster in the case packet. Gains and costs are reasoned from the packet, not measured, and formal power means authority over the project, which is different from influence.

| Group | Likely gains | Likely costs | Formal power |
|---|---|---|---|
| Members (about 9,000) | A real waitlist, fewer overfilled classes, a view across studios | A new app to learn, rules that now apply to them, more of their behavior tracked | None, but they can cancel their memberships |
| Instructors (about 35) | Rooms that stop overfilling, better schedule tools | Disrupted followings, fill-rate scrutiny, less flexibility | Low |
| Front-desk associates (about 20) | End of double entry, faster check-in | A new console learned in a busy lobby, stricter procedures, permanent training because of turnover | Low |
| Studio managers (4) | Cross-studio visibility, fewer complaints | Parallel running at go-live, comparison with the other studios | Medium |
| Owner and corporate | Deadline met, one view of the business, a platform that can add Northside | Budget pressure, launch risk | High |
| Equipment coordinators (4) | The paper binder is replaced, which they want | Work becomes visible and measured, data entry takes time from repairs | Low |

Notice when each group's costs arrive. The instructors' costs come at go-live, while their benefits come later and are shared. That timing matters as much as the totals.

### Net effect against formal power

{{svg: w02b-power-map.svg | A three by three grid with net effect from loses to gains across the bottom and formal power from low to high up the side. Owner and corporate sit at gains and high, studio managers at gains and medium, members at gains and low, front-desk associates and equipment coordinators at mixed and low, and instructors at loses and low | One placement of the six groups. It is a discussion starter built on judgment, and you can argue with it.}}

Put the six groups on one picture and a pattern appears that is common in real projects: benefits tend to collect where the power is, and costs land on people with little say. A second layer sits under it. Costs are usually immediate and local ("learn the console this week"), while benefits are delayed and central ("better reporting next quarter"). A project can be a clear net gain for the company and still ask one associate to carry a heavy burden alone.

Six groups are a start, not the whole roster. The case packet also lists about 12 personal trainers, who want session scheduling that does not collide with class bookings, the corporate operations lead, who wants utilization and downtime reporting, the payment gateway provider and the candidate vendors. Each deserves a row. Then ask the harder question: who is not on the roster at all? People who would join Pulse but cannot use a smartphone-only booking flow, members who bring guests, anyone whose cost is easy to ignore because nobody speaks for them in the meeting. Asking who is missing from the room improves an analysis more than adding another column.

### Try the sorter

{{widget: winners-losers | Choose one of four proposed Pulse changes, sort the six stakeholder groups into Gains, Mixed, Loses or Little effect, check your sort against a reasoned model with four-dimension chips, then tick the mitigation to see who moves}}

Use the sorter in three passes. First, pick a change and sort all six groups before you look at any answer. Second, press Check and read each group's reasoning, especially where the model accepts more than one defensible verdict, because analysis involves judgment. Third, tick the mitigation. In the fill-rate change, the instructors move from Loses to Mixed when the report shows context and is used for coaching. The data is the same and the design is different, so the distribution of pain is different. Losses are partly designed.

### What to do about losses

An analyst should not pretend losses are absent, and should not assume the losers are merely resisting change. Resistance is information: it often points at a real cost the design ignored. You have five tools.

1. **Redesign** the feature so the cost shrinks, for example by letting instructors hold seats for their regulars.
2. **Sequence** the change so the heaviest burden arrives with support, for example by phasing go-live by studio with a trained super-user on every shift.
3. **Compensate** the cost with paid training time, recognition or a say in the rules.
4. **Give voice** by interviewing affected groups early and giving them a seat at design reviews, before the design hardens.
5. **Decide knowingly.** Sometimes a loss stays. Then the sponsor should choose that on purpose, with the cost written down, instead of discovering it at go-live and calling it a surprise.

## Unintended and paradoxical effects

### Three kinds of effect

Every system has **intended effects**, the outcomes written in the business case. It also has side effects nobody planned. Some are harmless. Some are pleasant surprises: a cross-studio calendar might lead members to try a second studio, which could lift attendance, though for Pulse that is a guess and not a fact. Some are harmful. And some are **paradoxical**: in the situation where the system lands, it produces the opposite of its purpose. Buying or building the technology and getting the outcome you wanted are two separate claims, and a business case quietly treats them as one. An analyst keeps them apart and looks for evidence of the second after go-live.

### Two famous examples

The paperless office is the first. Computers were expected to make paper disappear, and in many organizations printing went up because another copy became cheap and easy. The second is the productivity paradox. In the 1980s economists noticed heavy spending on computers with little visible gain in productivity statistics. Several explanations have been offered: workers needed time to learn the tools, knowledge work is hard to measure, and organizations needed time to reorganize around what the tools could do. You do not need to settle the debate. Keep the lesson: technology does not deliver value by itself. Value appears when people and processes change around it, and sometimes the change goes somewhere nobody expected. At Pulse, a modest example is the paper binder: if a tablet is awkward in the equipment room, the binder may simply survive beside the new system.

### Five sources of unintended effects

| Source | What happens | Pulse Fitness illustration |
|---|---|---|
| Adaptation and workarounds | People route around rules that cost them. | Members keep double-booking if the waitlist feels unreliable. |
| Measures that become targets | When a number is used to judge people, they manage the number. | A downtime ranking changes what gets logged. |
| Interaction between rules | Two sensible rules combine into something nobody designed. | A cancellation cutoff plus a waitlist promotion window leaves a seat empty for a few hours. |
| Crowding and scale | A feature behaves differently when four studios and about 9,000 members share the same data. | Live capacity across studios piles members into one popular class. |
| Context differences | The same feature meets a different culture in each place. | A rule that fits a weekday morning crowd may not fit a Saturday one. |

### The downtime paradox

{{svg: w02b-downtime-loop.svg | Six boxes in a loop marked R for reinforcing: corporate ranks studios by downtime, managers are judged on that figure, logging a breakage counts against the studio, coordinators log fewer breakages, downtime looks low so nobody investigates, and broken machines stay in service while complaints rise and add pressure for better numbers | The downtime paradox as a reinforcing loop. The scenario is illustrative, not case fact.}}

Trace the opening story step by step. Corporate wants equipment downtime visible across studios, which is a good goal. A report ranks the studios by downtime, so managers are now judged on one figure, and logging a breakage starts to count against the studio. Sensible coordinators log fewer breakages. Reported downtime looks low, so nobody investigates. Meanwhile broken machines stay in service and members complain. Complaints add pressure for better numbers, and the loop turns again. A loop where each turn strengthens the next is called a reinforcing loop and is marked R. Every step is reasonable alone. No one lied and the software worked. The paradox came from the combination of a measure, an incentive and a person with a sensible reason to protect their studio.

Here are three more plausible Pulse hypotheses. A no-show fee might cut no-shows, which sit near 12 percent today, but it might also push members to stop booking classes they are unsure about, so seats go empty after all. Faster check-in is a clear win for the lobby, but managers might read it as a reason to cut desk staffing and busy hours could get worse. Live capacity across studios could pile members into one popular class while the neighboring studio sits half full. None of these is a prediction. They are hypotheses, and the skill is generating them before go-live, cheaply, while changing the design is still inexpensive. For every rule, ask what a reasonable person will do in response and whether that response still serves the goal.

### Pair every number with a counter-measure

Never track a number alone. Pair it with a counter-measure that would move the other way if people were gaming it. Reported downtime should sit beside the number of breakage entries logged in each studio, member complaints about broken machines and the days from report to repair. If downtime falls while entries fall and complaints rise, the dashboard has told you that the figure is being managed instead of the equipment. The no-show rate pairs with bookings per member and membership cancellations. Seconds per check-in pairs with member comments at the desk. A paired measure costs a little more to build and turns a dashboard from a scoreboard into an early-warning system.

### Pre-mortem and look back

You cannot foresee everything, but you can raise the odds. Before go-live, hold a short **pre-mortem**: assume it is six months later and the feature has backfired, then list how it happened. Teams are surprisingly good at explaining a failure that has already happened in imagination. Then plan the look back. A post-implementation review, which Week 15 covers, should ask what the system actually changed, not only whether it met the original requirements. If coordinators log fewer breakages after a report launches, that is a signal to change the report, not to scold the coordinators.

**Try it first.** Take a proposed no-show fee. Name one unintended effect it might cause and one measure you would watch to catch it early. One good answer: members book fewer classes they are unsure about, so the no-show rate drops, which looks like success, while seats go empty and total attendance falls. The early signals are bookings per member per week and membership cancellations, tracked beside the no-show rate. Another good answer: members cancel just before the fee window opens, so no-shows improve while late cancellations rise. Both answers think about how people respond to rules, which is the heart of this topic.

## Ethics in everyday analysis

### What we owe other people

Ethics is reasoning about what we owe other people: avoiding harm, treating people fairly, respecting their rights and being honest. In systems work it is concrete, because every data field, report and automated rule decides what we know about people, who can see it and what we do with it. Law matters here, and privacy and employment rules vary by place and change over time, so checking with qualified counsel is part of a real project. But law is a floor, not a ceiling. A practice can be legal and still be unfair or intrusive enough to damage trust, and trust is a business asset at a studio where members hand over their routines, their money and their bodies. The fee example above shows the link: a no-show fee decides who bears the risk when plans change, the studio or the member. That is a fairness question, and fairness questions are ethical questions.

### Inventory what PBMS will hold

Start with an inventory of the data. PBMS will know each member's identity and contact details. It will know when and where they train, which reveals routines. It will know how often they skip classes they booked, which associate checked them in and how long that took. It will rank instructors by fill rate. It will hold equipment records, which are low risk for people but valuable to the company. One item is missing, and its absence is a good design: the case packet keeps Pulse's existing payment gateway and has PBMS integrate with it, so PBMS can avoid storing card numbers at all. The safest data is the data you never collect.

### The six-question checklist

| # | Question | Ask it like this |
|---|---|---|
| 1 | Need | Do we need this data or feature to meet a stated goal, or are we collecting it because we can? |
| 2 | Access | Who can see it, and is that the smallest group that needs to? |
| 3 | Purpose | Will it be used only for the reason we gave when we collected it? |
| 4 | Retention and accuracy | How long do we keep it, and how can a person correct it? |
| 5 | Fairness | Does a rule or automated decision treat groups differently, and can we justify that? |
| 6 | Transparency | Could we explain the rule plainly to the person it affects, and would they accept the explanation? |

Apply the first three to attendance data. Need: Pulse needs attendance to manage waitlists and no-shows, but does it need a minute-by-minute record of arrival? Access: a studio manager may need totals, but does every associate need to see how often a named member skips? Purpose: was it collected for scheduling, and is it quietly becoming a basis for sales calls?

### A harder case: timing the front desk

A studio manager asks PBMS to record how many seconds each front-desk associate takes per check-in. Is that unethical? Not automatically. The data could support fair staffing: if Saturday mornings need two associates instead of one, a manager should know. The same data can also become surveillance, and a part-time student could be disciplined for a long conversation with a nervous new member. Run the remaining questions. Retention: do we need individual records for a year, or would weekly averages do? Fairness: does the metric punish associates who help members with the most questions? Transparency: will associates be told in writing exactly what the data is used for? An honest answer might be: we collect team-level averages, keep them for a stated short period (the length is a design decision for the steering group) and do not use them for discipline. That is a design, not a refusal.

### Fair access and professional codes

Ethics also covers who can use the system at all. Earlier, smartphone-only booking favored members who live in apps. Members with older phones or limited data, members with a disability that makes a small touch screen hard to use and members who prefer to talk to a person would lose a service they pay for, and nobody would have decided that on purpose. The practical answers are modest: a mobile-responsive web page so no download is required, booking at the front desk, which the check-in console already supports, and readable text and controls that work for everyone. The case packet allows an app or a mobile-responsive web experience, so the option is on the table. The analyst's contribution is to ask early and write the alternative into the requirements.

The Association for Computing Machinery (ACM) publishes a Code of Ethics and Professional Conduct for people who build computing systems. Its principles include avoiding harm, being fair and not discriminating, respecting privacy and being honest. For an analyst the practical duty is concrete: when a requirement conflicts with those principles, raise the concern, document it and make sure the sponsor has heard it. That is not insubordination. It is the job, and sponsors usually want to know, because a privacy problem found in design costs little and the same problem found after a complaint costs a great deal. Ethics is not a separate phase. It appears in elicitation, when you decide whom to ask, in modeling, when you decide what gets recorded, in design, when you set defaults, and in testing, when you check who the system fails.

## Where this fits in a project, and the seven ideas

### The same four questions at every stage

You will never be handed a deliverable called social informatics. You use these ideas inside the work you already do.

| Project stage | Where the ideas appear |
|---|---|
| Initiation | A stakeholder analysis feeds the organizational feasibility section of the business case, which Week 3 builds. |
| Requirements determination | Interview the groups likely to lose as carefully as the groups likely to gain, because they know where the process breaks. |
| Analysis and design | Review defaults, rules and reports for embedded values, and run the ethics checklist on every new data field. |
| Installation | Change management turns your mitigations into a plan with training, phasing and support. Week 15 covers it. |
| After go-live | Look for the effects nobody predicted and feed them back into the rules. |

The same few questions return at every stage. Who gains? Who pays? What will people do in response? What do we owe them?

### Seven ideas, four today

Social informatics is usually summarized as a list of key ideas, seven in the version this course uses. Today you met four.

| # | Idea | Where you met it today |
|---|---|---|
| 1 | The context of use directly affects what an ICT means and what role it plays. | Mutual shaping and one system with four meanings |
| 2 | ICTs are not value-neutral, and their use creates winners and losers. | The design decisions table and the stakeholder analysis |
| 3 | Use has multiple and often paradoxical effects. | The downtime loop |
| 4 | Use has ethical aspects. | The six-question checklist |

Three more are coming in Lecture 15B, previewed here so that nothing ambushes you. Idea 5 says systems are configurable: organizations assemble different combinations of components, so no two end up the same. At Pulse that becomes real in Week 8, when the design strategy decision weighs building PBMS, buying a package or outsourcing it. Idea 6 says technologies follow trajectories: products have versions, and past choices constrain later ones. The ClassSpot sunset is a trajectory in action, because a vendor decision about a product tier forces Pulse's hand. Idea 7 says design, development and use co-evolve, which is the loop from the start of this lecture followed through the whole life of a project. Lecture 15B adds the vocabulary and the full lifecycle around it.

### A note on spirit

None of this is meant to stop projects or make you suspicious of every feature. Most real changes have losers, and a design with none is rare. The goal is to make the distribution of gains and costs a conscious decision made by people who can see it, instead of an accident discovered at go-live. A good analyst helps a sponsor say: yes, instructors will carry the heaviest cost, here is how we reduce it, and here is what we are not willing to do.

## Pulse Fitness worked example

Renee Okafor, the sponsor, asks for a one-page view of the human impact of go-live before the steering group meets. She does not want a lecture. She wants to know who will be unhappy, why, and what you are doing about it. You start from the stakeholder roster in the Pulse Fitness case packet and build one row per group with four columns: what the change gives them, what it costs them, one plausible unintended effect and a mitigation. You are using the stakeholder analysis, the unintended-effects list and the mitigation tools from this lecture, in that order, on a real page that someone will use to make a decision.

| Group | Gives them | Costs them | Plausible unintended effect | Mitigation |
|---|---|---|---|---|
| Members | A real waitlist, a view across studios | A new app, rules now enforced | Crowding: with live capacity everywhere, members pile into the same popular classes | Suggest a similar class nearby, and explain the rules plainly before they bite |
| Instructors | Fewer overfull rooms | Disrupted followings, fill-rate scrutiny | Some steer regulars outside the system through private messages, which erodes the data PBMS depends on | Migrate each instructor's regular list at go-live; use fill rate with context for coaching, not ranking |
| Front-desk associates | End of double entry, faster check-in | New console learned in a busy lobby, permanent training burden | Speed targets: associates rush members once check-in time is logged | Train before go-live with a super-user on each shift; write down what the logs are and are not used for |
| Studio managers | Cross-studio reporting, fewer complaints | Parallel running at go-live, comparison with other studios | Managing the dashboard instead of the studio | Pair every number with context and review it regularly |
| Owner and corporate | Deadline met, one view of the business, a platform for Northside | Budget pressure, launch risk | Over-reading rankings as judgments of performance | Agree up front what each report may and may not be used for |
| Equipment coordinators | End of the paper binder | Work becomes visible and measured; typing takes time from repairs | The downtime loop: fewer breakages get logged | A quick mobile log form, with downtime reported by cause so waiting for a part is not blamed on the coordinator |

**Reading the table.** The owner and the managers gain the most and hold the most power. Instructors and equipment coordinators carry the most visible costs and hold little. Members gain overall but have no formal voice. The front desk is mixed and also has little voice. That asymmetry is the finding, and it is the sentence Renee needs. It does not say the project is bad: the deadline is hard, the ClassSpot sunset is real and doing nothing is not an option. It says that the people who decide whether the system works day to day are mostly the people who gain least and are heard least, and systems fail there quietly, through workarounds, resentment and turnover, long before a dashboard shows a problem.

**Three recommendations.** First, a regular-list migration so each instructor's following moves into PBMS. Second, a reporting policy that separates coaching from ranking, agreed with corporate before any report goes live. Third, a quick mobile log form for equipment coordinators, with downtime reported by cause. The case packet's indicative budget already sets aside about $20,000 for training and change management within the $310,000 ceiling, so you are not asking for a new budget. You are asking the steering group to spend part of an existing line deliberately, on the groups that need it. Each recommendation names a group, a cost and a fix, which gives the steering group something to approve.

**Weak memo against strong memo.** The weak version says PBMS is a net positive and stakeholders will adapt. Every word might be true, and the memo is still nearly useless: it hides who pays, names no mitigation, treats adaptation as free and never mentions that the system will hold attendance data and staff activity logs. The strong version gives the table, states the asymmetry, recommends three fixes against an existing budget line and records two ethical questions for the requirements phase: who can see staff activity logs and member attendance data, and how long is each kept?

## Common mistakes

- **Saying the technology is just a tool.** It sounds modest and responsible, and it hides every value choice in the defaults, rules and reports. Name the value and say who it favors.
- **Letting "net positive for the company" end the analysis.** A total benefit says nothing about who pays. Write the distribution of gains and costs into the page that reaches the decision maker.
- **Labeling a group a winner or a loser once, for everything.** Most groups are mixed, and the answer depends on the dimension. Use effort, control, visibility and standing, and write down the mix.
- **Treating resistance as irrational.** Instructors who push back may be accurately predicting that regulars they spent years building will get harder to reach. Interview the people who resist and ask what they expect to lose.
- **Assuming someone else will notice.** Two habits share this root: assuming the business case will come true and never looking back, and treating ethics as the lawyer's or the sponsor's job. Plan a post-implementation check, and ask the six questions yourself, because you are in the room when data fields are chosen.

## Check yourself

{{check
q: Which statement best describes mutual shaping?
a: Technology is designed by people and then forces everyone to adapt without any feedback
a: Users decide everything, so the design of a tool has little effect on what they do
a: Design is shaped by its social setting, and use then changes that setting, which shapes the next design | correct
a: A technology's meaning is fixed by its feature list at the moment of release
why: Mutual shaping is a loop. The first two options are the one-direction stories of determinism and of technology as clay, and the last ignores that meaning is made in use.
}}

{{check
q: A manager says the new waitlist is just a tool and the rule itself is neutral. What is the best response?
a: Agree, because software only does what users tell it to do
a: Ask what value the rule encodes, whom it favors and whom it sets back, then write the answers down | correct
a: Reject the rule, because any rule that favors a group is unethical
a: Wait for the first complaint before analyzing the rule
why: Design choices carry values whether or not anyone intended it. The analyst makes the choice visible so that people with authority can decide knowingly, without assuming every choice is a crisis.
}}

{{check
q: After a report ranks studios by equipment downtime, coordinators log fewer breakages and complaints about broken machines rise. Which description fits best?
a: A paradoxical effect, produced by a measure that became a target | correct
a: An intended effect, because reported downtime fell
a: A harmless side effect that needs no response
a: Resistance caused by laziness among coordinators
why: Reported downtime fell, yet the real goal of working equipment suffered. People responded sensibly to an incentive, so the outcome worked against the system's purpose.
}}

{{check
q: Which measure is the best counter-measure to pair with a no-show fee's no-show rate?
a: The number of studios that use the new system
a: Bookings per member per week and membership cancellations | correct
a: The number of instructors on the schedule
a: The total number of emails sent to members
why: A fee can lower no-shows by discouraging booking altogether. Bookings per member and cancellations would move the wrong way and reveal that.
}}

{{check
q: A manager wants individual check-in times for every associate kept for a full year. Which checklist question asks whether weekly team averages would do instead?
a: Transparency
a: Fairness
a: Access
a: Retention and accuracy | correct
why: Retention asks how long data is kept and in what form. Weekly averages that are discarded quickly answer the staffing goal with less risk to individuals.
}}

## In-class activity

**Team size:** 3 or 4. Total time: 30 minutes.

Each team receives one proposed PBMS change, treated as an illustrative assumption and not as part of the case packet: (A) a no-show fee for bookings cancelled after a cutoff, (B) smartphone-only booking, (C) live capacity shown across all four studios, or (D) automatic promotion from the waitlist with a short window to confirm the seat. Your team writes the one-page human impact view that Renee Okafor would take to the steering group.

**Steps:**

1. (0 to 3 min) Read the change. Write one sentence stating its purpose and the value it encodes.
2. (3 to 11 min) Build the table: one row for each of the six groups in the lecture plus two more from the case packet roster. Give each row a gain, a cost and a note on which of the four dimensions moves.
3. (11 to 16 min) Place the groups on a net effect against formal power sketch. Name the heaviest cost and who bears it, and name one person or group who is missing from the roster.
4. (16 to 22 min) For each heavily affected group, write one plausible unintended effect and the paired measure that would reveal it early.
5. (22 to 27 min) Choose a mitigation for the heaviest loss using the five tools, and run the six-question checklist on one data item the change creates.
6. (27 to 30 min) Write a two-sentence memo to the sponsor stating the asymmetry and what you recommend.

**Deliverable:** one page with the table, the sketch, the unintended effects with paired measures, the mitigation and checklist answers, and the two-sentence memo. One person per team submits it.

**Rubric:**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Gains and costs are assigned to the right groups across several dimensions, unintended effects follow from how people would respond, and the checklist questions are used as defined | 10 |
| Pulse Fitness fit | Reasoning uses specific facts from the case packet (roster, tiers, deadline, budget, constraints) and labels any assumption | 8 |
| Clarity | The memo states the asymmetry and a specific recommendation that a steering group could approve | 7 |

## Summary

Technology and society shape each other. People with goals, habits and power build systems, and those systems then change routines, relationships and control, which changes what people want next. Because designs encode choices, technology is not value-neutral: waitlist rules, reports and defaults favor some groups and set back others, and PBMS will do that for members, instructors, front-desk associates, managers, the owner and equipment coordinators in different ways. Most groups are mixed, so a stakeholder analysis across effort, control, visibility and standing, with a mitigation for the heaviest loss, is a core analyst habit. Effects can be unintended or paradoxical, so hold a pre-mortem, pair every number with a counter-measure and plan a look back. Data collection and automation raise ethical questions about need, access, purpose, retention, fairness and transparency. You now hold four of the seven social informatics ideas, and Lecture 15B teaches all seven.

## What's next

Lecture 3A moves into the context of the systems development life cycle (SDLC): planning, project initiation, feasibility and the business case. This is where today's stakeholder thinking gets its first formal home. Feasibility is not only technical and economic. It is also organizational, which asks whether the people and the setting can absorb the change and who must carry the costs if they can. A business case that counts only the company's gains will mislead the steering group. Bring the stakeholder table from your activity, because you will extend it there. Before then, try the winners and losers sorter on this page and run all four changes with and without the mitigation.

## Sources & further reading

- Kling, R., Rosenbaum, H., & Sawyer, S. (2005). *Understanding and Communicating Social Informatics*. Information Today. The source of the key ideas of social informatics used in this course; Lecture 15B returns to the full list.
- Association for Computing Machinery. *ACM Code of Ethics and Professional Conduct* (2018 revision). The profession's statement of duties to avoid harm, be fair, respect privacy and be honest.
- Tornatzky, L. G., & Fleischer, M. (1990). *The Processes of Technological Innovation*. Lexington Books. This week's reading on organizational adoption, which Lecture 2A covers; today's lecture asks what happens to people after adoption.
- Dennis, A., Wixom, B. H., & Tegarden, D. *Systems Analysis and Design: An Object-Oriented Approach with UML* (DWT). See the course textbook for how stakeholders and organizational feasibility fit into project initiation.
- The Pulse Fitness case packet in this course, which is the source of the roster, tiers, budget and constraints used throughout.
