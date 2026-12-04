---
week: 3
lecture: a
title: SDLC context: planning, project initiation, feasibility and the business case
status: gap-filled
minutes: 60
objectives: CO-2, CO-1
---

## Overview

Before anyone draws a model or writes a line of code, an organization has to decide whether a systems project is worth starting at all. That decision belongs to the planning phase of the systems development life cycle (SDLC), and the analyst's job in it is to turn a vague business pain into a case that decision makers can approve or decline. Project initiation captures the business need and the sponsor's request, and feasibility analysis then tests the idea through three lenses: technical, economic and organizational. Project selection compares the candidate with other uses of limited money and attention, and the business case records the problem, the options (always including doing nothing), the feasibility reads and a recommendation. This lecture works through all of it with the Pulse Fitness Booking and Membership System (PBMS) project, including a business case mini-model whose assumptions you can change. Lecture 3B then zooms out to the whole four-phase SDLC and the analyst roles that carry a project through it.

## Why it matters

The first request a systems analyst receives is rarely "model this process". It is closer to "should we do this at all, and what happens if we do not?" Answering that well takes skills that come before any diagram: turning a business pain into a request, testing it from three directions, and writing a case that a sponsor and a steering group can say yes or no to. Done badly, the organization funds a project that should have been stopped or cancels one it badly needed, and every later model is built on that mistake. Assignment 1 asks you to do exactly this for Pulse Fitness, producing a feasibility analysis, a business case and a project charter, so this lecture is also the working method for that assignment.

## Learning objectives

- Describe where analysts fit in the planning phase, and list the parts of a system request with a Pulse Fitness entry for each. (CO-1)
- Assess a project idea through the technical, economic and organizational feasibility lenses, giving a Pulse-specific reason for each read. (CO-2)
- Build a simple cost-benefit model with one-time and running costs and tangible and intangible benefits, compute payback, return and net present value, and name the assumption the result depends on most. (CO-2)
- Compare candidate options with a weighted scorecard and a knockout rule, and explain what a weighted average can hide. (CO-2)
- Write a business case that quantifies the problem, compares at least three options including do nothing, and ends in a recommendation that names its key assumption. (CO-2)

## Key terms

- **System request**: a short document from a sponsor that states the business need, the headline business requirements, the expected business value and any special issues or constraints, so an approval group can decide whether to investigate further.
- **Project sponsor**: the person with the authority, the budget and the stake in the outcome who asks for the project and answers for its business value.
- **Feasibility analysis**: a structured search, done before major spending, for the reasons a project could fail; it ends in a read on technical, economic and organizational feasibility.
- **Technical feasibility**: whether the organization can build or acquire, run and integrate the system with the skills, technology and time it has or can obtain.
- **Economic feasibility**: whether the benefits of the system justify its costs, judged with a cost-benefit analysis.
- **Organizational feasibility**: whether the people and the organization will accept, adopt and sustain the system, judged through strategic fit and stakeholder analysis.
- **Tangible and intangible benefits**: tangible benefits can be counted in money, such as retained dues or saved staff hours; intangible benefits are real but hard to price, such as goodwill or better information.
- **Payback period**: the time it takes for the cumulative net benefits to repay the one-time cost.
- **Net present value (NPV)**: the sum of the yearly net benefits, each discounted for the time value of money, minus the initial cost.
- **Business case**: the argument for or against a project: a quantified problem, the options considered including doing nothing, a feasibility read on each, a recommendation and its assumptions.
- **Do-nothing option**: the explicit baseline in which the organization takes no action, scored honestly with its own costs and risks.
- **Knockout criterion**: a must-have test that rules an option out when it fails, whatever its weighted score.

## Where analysts fit in the planning phase

The planning phase of the SDLC answers two questions: why should this system be built, and how will the team go about it? Lecture 3B draws the full four-phase map. This lecture stays inside planning and looks at it closely, because the decisions made here set the size, the date and the credibility of everything that follows.

Planning has two steps. **Project initiation** identifies the business value a system could create and tests the idea well enough for decision makers to approve or decline it. **Project management** begins once the project is approved: the team builds the workplan, staffs the project and puts controls in place. Most of this lecture concerns initiation, because that is where an analyst's judgment matters most. The workplan appears here only as far as it feeds the charter.

### Who is in the room

Several roles meet during planning, and it helps to keep them apart.

| Role | What they own | Pulse Fitness |
|---|---|---|
| Sponsor | The business problem, the money and the final yes | Renee Okafor, owner and general manager |
| Approval committee or steering group | Choosing among projects, releasing funds, settling conflicts | The four studio managers and the corporate operations lead, with the sponsor |
| Systems analyst and project lead | Facts, estimates, options and a clear recommendation, but not the decision | The role you play in the assignments |
| Specialists and vendors | Technical, financial and operational input | The payment gateway provider and, later, candidate vendors and development partners |
| Affected users | The reality of day-to-day work | Front-desk associates, instructors, equipment coordinators, members |

The analyst does not decide whether the project goes ahead. The analyst makes the decision possible by finding the facts, putting numbers where numbers exist, stating assumptions where they do not, and laying out options so the people with authority can choose with open eyes. The Dennis, Wixom and Tegarden (DWT) textbook treats this work as part of the analyst's job from the first day of a project.

### Why early work carries so much weight

Planning decisions are cheap to change and expensive to ignore. Two forces make early work heavy. First, the money committed after approval is far larger than the money spent deciding, so a small amount of careful thinking steers a large amount of spending. Second, once an organization has spent money and announced a project, stopping it becomes politically hard even when the facts have changed. A weak case approved today can become a failing project that nobody wants to cancel. A strong case also pays later: when a change request arrives mid-project, the business case and charter say what the project is for, which makes it possible to judge whether the change serves that purpose.

### What planning produces

| Artifact | Question it answers | Pulse Fitness example |
|---|---|---|
| System request | What is the need, and who is asking? | Renee Okafor's request about the ClassSpot sunset and booking chaos |
| Feasibility analysis | Can it work, is it worth it, will people use it? | A three-lens read on each option |
| Business case | Which option should we choose, and why? | Do nothing, a stopgap or the full PBMS, with a recommendation |
| Project charter | Who authorizes the project, with what goals, limits and authority? | A one-to-three page document signed by the sponsor |
| Baseline project plan | What happens when, and what could derail it? | A phase-level timeline, milestones and top risks |

Feasibility is not a one-time gate. The first read is rough and cheap. It is revised when analysis ends and the system proposal carries a better-informed view, and again whenever scope, cost or the environment changes materially.

## Project initiation: from a business need to a system request

### Where projects come from

Projects rarely arrive as neat ideas. They come from three kinds of pressure, and the kind shapes the urgency.

| Source | What it looks like | Pulse Fitness |
|---|---|---|
| Problem | Something hurts today | About 150 booking complaints a month, a no-show rate near 12 percent, member data typed into two systems |
| Opportunity | Something valuable is within reach | A planned Northside studio and an eventual sixth location |
| Directive | An outside party forces the timing | ClassSpot ends its small-business tier in 8 months |

PBMS has all three at once, which explains why it is urgent and why it is risky: a forced date leaves less room to choose well. Organizations also have more candidate projects than money and attention, so each request competes with others. That competition is why a request must be written so that people who do not work at the front desk can judge it.

### The system request

A **system request** is a short document that describes the business reasons for building a system and the value it is expected to provide. Many organizations call it a project proposal. DWT describes five elements, and each one has a Pulse Fitness entry.

| Element | What it says | PBMS entry |
|---|---|---|
| Project sponsor | Who asks and owns the value | Renee Okafor, owner and general manager |
| Business need | The problem or opportunity, in business terms | Booking runs on a consumer app that is ending its small-business tier in 8 months; double-bookings and overfilled classes cause about 150 complaints a month; booking, billing and equipment records live in three disconnected tools |
| Business requirements | What the system must do for the business, at headline level | Membership management, class booking with waitlists, front-desk check-in, equipment tracking and cross-studio reporting |
| Business value | The benefits, tangible and intangible, and how they would be measured | Complaints from about 150 a month toward under 40; no-shows from about 12 percent toward 6 to 8 percent; less duplicate typing; a platform that can add a fifth studio |
| Special issues or constraints | Anything that bounds the solution | Month 8 deadline; $310,000 one-time ceiling; no disruption to active bookings; must support Northside; payment processing stays with the existing gateway |

Business requirements at this stage are headline capabilities, not detailed requirements. The detailed requirements come from the gathering techniques in Lecture 4B.

### Writing a good request

- **State the need as a problem, not a solution.** "Members cannot reliably book and cancel classes across four studios" keeps every option open. "Buy a mobile app" wipes out the comparison before it starts.
- **Quantify with real numbers.** The case packet gives you complaint counts, a no-show rate and a deadline. A request that says "booking is a mess" cannot be judged.
- **Name the sponsor.** A request with no owner has no one to defend its value or to be accountable for it.
- **List constraints honestly.** A deadline that does not move is a different problem from one that does.
- **Keep it to about a page.** Models and detailed schedules do not belong here.

{{svg: w03a-initiation-flow.svg | UML activity diagram with three swimlanes for the sponsor, the systems analyst and the approval committee: identify a need, submit a system request, assess feasibility, draft the business case, committee review, then a decision with approved, declined and needs more work paths | From need to decision. The needs-more-work path loops back to the feasibility assessment, and a declined request ends with the reasons recorded.}}

Read the diagram from the top. The sponsor identifies a need and submits the request. The analyst assesses feasibility and drafts the business case, with options. The committee reviews and decides. A request that needs more work loops back to the feasibility assessment, and that loop is normal. A request that is declined is also a valid outcome, as long as the reasons are recorded so the same question is not reopened without new facts.

## Feasibility analysis: the three lenses and technical feasibility

**Feasibility analysis** is a structured search for the reasons a project could fail, carried out before the large spending starts. Its output is not a plain yes or no. It is a read: where the project is solid, where it is exposed, and what would reduce the exposure. A request that comes out "feasible, with these named risks and these mitigations" is far more useful to a sponsor than one that comes out "looks good".

{{svg: w03a-three-lenses.svg | A system request box feeds three columns for technical, economic and organizational feasibility, each listing its checks with a Pulse Fitness example and an illustrative read for the full PBMS, and all three reads feed a go, revise or stop decision | The three lenses. The reads shown are illustrative judgments for the full PBMS option, not facts from the case packet.}}

At this stage the evidence is thin on purpose. You work with rough ranges, interviews and a few cheap tests, and you say so. Depth grows with the money at stake, and the same three lenses are used again later with better information. Some organizations add separate schedule and legal lenses. This course folds schedule realism into the technical lens and treats legal or regulatory exposure as a risk to list.

### Technical feasibility: can we build it and run it?

Technical feasibility asks whether the organization can build or acquire the system, integrate it and run it, given the skills, technology and time available. DWT points to four sources of technical risk: familiarity with the application area, familiarity with the technology, project size and compatibility with existing technology (see the course textbook for its full discussion). Here is how they apply to PBMS.

| Factor | Pulse Fitness evidence | Read |
|---|---|---|
| Application area | Booking, memberships and check-in are well understood problems, and many products exist | Low risk |
| Technology | The case describes no in-house development team, and the build, buy or outsource choice is open until Month 4 | Moderate; depends on the choice |
| Size | Four studios, about 9,000 members, about 160 classes a week and five major functions | Moderate |
| Compatibility | An existing payment gateway assumed to have a usable application programming interface (API), a separate billing package called FitBill, and Wi-Fi not built for a business-critical system | Moderate; test the gateway assumption early |
| Schedule | A fixed Month 8 date, with phased conversion needed before it | Tight; the most pressing factor |

Notice that the technical read does not say "we can do it". It says where the project could break and what to test first. Ask the cheap questions early: get the gateway's documentation, confirm with the provider that the planned use is allowed, talk to a business that integrated with the same gateway, and see a vendor demonstration before believing a brochure. A short proof of concept against the gateway costs days, and it can retire or confirm the riskiest technical assumption before the budget is committed.

The most common technical trap is confusing "this technology exists" with "we can use it here, now, with these people". The second is size: a project that spans four studios, five functions and a fixed date is larger than any one of its parts.

## Economic feasibility: do the benefits justify the cost?

**Economic feasibility** asks whether the benefits justify the costs. The method is a cost-benefit analysis, done at a rough level at this stage.

### Costs and benefits

Costs come in two kinds. **Development costs** are one-time: the effort and purchases needed to get the system running. **Operating costs** recur every year: hosting, subscriptions, support and someone to maintain the system. The case packet gives the one-time picture and keeps operating costs on a separate line, which means the analyst must estimate them.

| One-time cost category | Indicative cost |
|---|---|
| Analysis and design effort | $55,000 |
| Core build or license | $140,000 |
| Data migration | $30,000 |
| Front-desk hardware | $18,000 |
| Testing and quality assurance | $25,000 |
| Training and change management | $20,000 |
| Project management and contingency | $22,000 |
| **Total** | **$310,000** |

Benefits also come in two kinds. **Tangible benefits** can be counted in money: dues kept because fewer members cancel, class seats refilled from a waitlist, desk hours no longer spent fixing booking problems. **Intangible benefits** are real but hard to price: member goodwill, a reputation for reliable booking, better information for managers, readiness for a fifth studio. List intangible benefits, describe them, and do not invent a dollar figure to make a spreadsheet look complete. If you must price one, give a range and flag it.

Three habits keep estimates honest: use ranges when you can, label every assumption as an assumption, and test the result against pessimistic benefits and optimistic costs, not the other way around.

### Three measures

- **Payback period.** The time for cumulative net benefit to repay the one-time cost. In its simplest form it is the one-time cost divided by the net benefit per year, where net benefit is yearly benefit minus yearly running cost.
- **Return on investment (ROI).** Over a chosen horizon, total benefits minus total costs, divided by total costs.
- **Net present value (NPV).** Money received later is worth less than money received now. Divide each year's net benefit by one plus the discount rate, raised to the power of the year number, add them up, and subtract the one-time cost. A positive NPV means the project earns more than the discount rate over the horizon.

At the feasibility stage payback is usually the first number people ask for. ROI and NPV matter more when projects compete for the same money. Whichever you use, state the horizon and the discount rate. See the course textbook for the layout it uses for a cost-benefit table.

### The Pulse Fitness mini-model

The case packet gives no dollar benefits and no running cost, so the numbers below that are not case facts are **illustrative assumptions** made up for the exercise. The case facts are about 160 classes a week with an average capacity of 20, a no-show rate near 12 percent and a 6 to 8 percent target, and about 9,000 members.

| Benefit line | Calculation | Per year |
|---|---|---|
| Retained members | 90 members at $70 a month for 12 months (about one percent of members, assumed) | $75,600 |
| Extra seats filled | 160 classes times 20 seats is 3,200 seats a week; no-shows fall from 12 percent to about 7 percent, which is 160 fewer empty seats a week; assume half are refilled at $12 each: 80 times $12 times 52 | $49,920 |
| Desk and manager time | 100 hours a month at $18 an hour for 12 months | $21,600 |
| **Total benefit** | | **$147,120** |
| Running cost | Hosting, subscriptions, support (assumed) | -$50,000 |
| **Net benefit** | | **$97,120** |

Divide the $310,000 one-time cost by $97,120 and payback is about 3.2 years, or about 38 months. Over five years the return is about 57 percent, and at a discount rate of 8 percent (assumed) the net present value is about $77,800.

{{svg: w03a-payback-curve.svg | Line chart of cumulative net cash over five years: the base case starts at minus 310 thousand dollars and crosses zero near year 3.2, while a case with only 60 percent of the benefits stays below zero at year five | Cumulative net cash for the illustrative model. The base case pays back near year 3.2; with 60 percent of the benefits the project does not pay back within five years.}}

### Sensitivity: which assumption carries the case?

Change one input at a time and see what moves. If benefits turn out to be 60 percent of the estimate, the yearly benefit is about $88,000, the net benefit is about $38,000 and payback stretches to more than 8 years. The reason is leverage: net benefit is the difference between two estimates, so a modest error in either one swings the result a long way.

Turn the question around. For payback within five years the net benefit must be $62,000 a year. Holding the other lines as they are, that needs about 49 retained members a year, roughly half a percent of the membership. To pay back in 18 months the net benefit would have to be about $207,000 a year, which none of these lines supports. The honest summary of this model is that the retained-members line carries the case, so the recommendation must name it as the key assumption.

### Which baseline? The cost of inaction

Every number above compares PBMS with a world in which ClassSpot continues. That world ends in 8 months. Compare against doing nothing instead. If, say, 10 percent of members left within a year because Pulse had no booking system (an illustrative figure), that is 900 members at $840 a year, or $756,000 of yearly revenue at risk. Against that, a $310,000 project looks inexpensive.

That figure is not an argument for the full PBMS over every alternative. A stopgap that restores booking avoids most of the same loss for far less money. So the comparison that separates the stopgap from the full PBMS is the benefit beyond restoring booking (equipment visibility, one data model, cross-studio reporting, readiness for Northside) against the extra cost. Name your baseline in the business case, and do not credit the same avoided loss to every option as a reason to choose the most expensive one.

## Organizational feasibility: will people use it?

**Organizational feasibility** asks whether the people and the organization will accept, adopt and sustain the system. DWT looks at two things: strategic alignment, meaning whether the project fits what the business is trying to do, and stakeholder analysis, meaning who is affected and how they are likely to react. The textbook names the project champion, organizational management and the system users among the stakeholders to consider. Lecture 2A introduced the organization as one of the contexts in the technology, organization and environment (TOE) framework, and this lens applies that idea to one project.

For PBMS, strategic fit is strong. The project answers a forced deadline, a booking problem, a visibility gap and a growth plan. The sponsor is engaged, and the owner is watching the budget. The risk is in adoption.

| Stakeholder | Stands to gain or lose | Likely stance | What would help |
|---|---|---|---|
| Sponsor | The deadline met and members retained | Strong support | Visible sponsorship through rollout, not only at kickoff |
| Studio managers | Cross-studio visibility; fear of a slow front desk | Supportive if the desk stays fast | Involve them in design and pilot at one studio first |
| Front-desk associates | Daily users; high turnover | Neutral to supportive if it is easy | Training short enough for a new hire to absorb in a shift |
| Instructors | Personal followings built on ClassSpot | Skeptical, possibly resistant | Involve them early; protect the continuity of their regulars |
| Equipment coordinators | Today invisible to corporate; want less paperwork | Supportive if effort drops | Forms designed for the gym floor, not the office |
| Members | About 9,000 people who can leave | Indifferent until something breaks | No lost reservations; clear communication |

These stances come from the case packet's culture notes and stakeholder roster. A real analyst would confirm them by talking to people. Lecture 2B asked who wins and who loses when technology changes an organization, and that is the right question here: anyone who loses something, such as an instructor's easy access to regulars, is a likely source of resistance and deserves attention early.

Mitigations are part of the analysis. Pulse's charter can already name several: a change-management and training line in the budget, a phased studio-by-studio conversion so reservations are never lost, early involvement of instructors and managers, and training sized for high-turnover staff.

Teams tend to underweight this lens. Technical and economic reads produce numbers. Organizational findings are conversations, which are harder to put in a spreadsheet and sometimes uncomfortable to report. Yet a system that is technically sound and economically justified still fails if instructors keep a private spreadsheet and the front desk routes around it. Put the organizational read in the same table as the other two and give it the same weight in the argument.

## Project selection and the business case

### Project selection: choosing among candidates

Organizations have more good ideas than money. **Project selection** is the process by which an approval group chooses among candidates, using criteria such as strategic fit, value, cost, risk, urgency and the three feasibility reads. Pulse's version is partly forced by the deadline, but the owner still faces competing uses of $310,000, such as opening Northside sooner or refreshing equipment.

A **weighted scorecard** makes the comparison explicit. The method is simple.

1. List criteria and group them under the three lenses.
2. Agree the weights first, before anyone scores an option, so the weights are not tuned to reach a favorite answer.
3. Score each option on each criterion with a one-line reason.
4. Compute the weighted score: the sum of weight times score, divided by the sum of weights.
5. Test sensitivity: change the weights and see whether the ranking flips.
6. Apply must-haves separately, as knockout criteria.

For the three PBMS options, with six criteria (two per lens), scores from 1 to 5 and balanced weights, the scores come out at about 2.95 for doing nothing, 3.32 for the stopgap and 3.38 for the full PBMS. Two things stand out. The full PBMS leads the stopgap by only 0.06, so a small shift in priorities could change the order. And doing nothing, at 2.95, is not far behind, even though it ends in no booking system at all. That is the weakness of averages: a strong score on cheapness and low technical risk can cover a score of 1 on the benefits and fit criteria. A knockout criterion fixes that by treating a fatal failure as disqualifying, whatever the average.

{{widget: feasibility-scorecard | Weight six criteria, set a knockout line and compare three options on the Scorecard tab, then change the assumptions behind the PBMS business case on the Business case tab and watch payback and net present value move}}

Try these in the widget. Choose "Cost and speed first": doing nothing takes the top raw score, and the knockout line removes it. Raise the knockout line to 2 and every option is ruled out, which shows that a harsh gate is not a decision rule. Then tick the mitigations box and see the full PBMS survive the gate and gain about 0.3 points. On the Business case tab, move retained members down and see payback cross five years, then switch the baseline to doing nothing and see the avoided loss change the picture.

### The business case

A **business case** is the written argument for a decision. It has five parts.

1. **The problem or opportunity, quantified.** Use the case-packet numbers.
2. **The options considered, always including do nothing.** Describe each with a rough cost.
3. **A feasibility read on each surviving option.** Technical, economic and organizational, one line each.
4. **A recommendation and its reasons.** One option, tied to the reads. Name the single biggest assumption it depends on and the trigger that would make you change course.
5. **Assumptions and constraints.** Separate what is fixed (the deadline, the ceiling) from what is assumed (benefit estimates, vendor behavior).

The do-nothing option matters even when everyone knows it is wrong. It is the baseline against which every other option is justified, and naming it shows decision makers what they are rejecting and why. For Pulse, doing nothing means that ClassSpot's small-business tier ends and Pulse has no booking system. That is easy to score badly, and it still must be scored.

| Option | Rough one-time cost | Feasibility read | Verdict |
|---|---|---|---|
| Do nothing | About $0 now | Technically trivial; economically the worst, because booking ends at the sunset; organizationally it fails | Reject, and keep it as the baseline |
| Stopgap: move booking only to another consumer app | About $25,000 (illustrative) plus a subscription | Technically easy; cheap now, but equipment and the three-tool gap remain and it likely needs replacing as Pulse grows | Fallback if the full program slips |
| Full PBMS | About $310,000 | Moderate technical risk; plausible economics that rest on assumptions; adoption is the main risk | Recommend, with conditions |

A good recommendation reads like this: choose the full PBMS because it answers all four drivers in the case, and the stopgap would only defer cost; the key assumption is that retention and seat-filling benefits arrive roughly as estimated; and the trigger is that if the design strategy is not decided by Month 4 or the gateway test fails, the steering group revisits the case and uses the stopgap for booking.

### From business case to project charter

The business case justifies the project. The **project charter** authorizes it. It is a short document, one to three pages, that names the sponsor and the project lead, states the purpose, sets measurable objectives, draws the scope with explicit exclusions, lists constraints, assumptions, high-level risks, milestones and a budget summary, and says who has authority over what.

A measurable objective has a number and a time. "Reduce booking complaints" is a wish. "Reduce booking-related complaints from about 150 a month to under 40 within 90 days of full rollout" is an objective, and so is "all four studios live on PBMS booking by Month 8".

A **constraint** is a hard limit, such as the 8-month deadline, the $310,000 ceiling or no disruption to active bookings. An **assumption** is something taken as true for planning that could be wrong, such as the gateway's interface being usable as it stands. Every assumption is a candidate risk. Scope at charter altitude is a paragraph, not a diagram: PBMS covers membership management, class booking with waitlists, front-desk check-in, equipment tracking and cross-studio reporting, and it does not cover payment processing itself, a public marketing site, a loyalty program, franchise support or nutrition tracking.

Charters also name milestones a steering group can track (feasibility approved, requirements signed off, design strategy decided, design approved, construction complete, each studio converted) and a lightweight decision structure: the sponsor approves changes to scope, budget or deadline, the project lead approves small changes, and studio managers are consulted on anything touching daily operations. That answers "who do I go to when something has to change?" before the question arises. Detailed models and schedules do not belong in a charter, because Weeks 4 to 12 exist to produce them.

## Pulse Fitness worked example

This walkthrough builds the PBMS business case the way a steering group would meet it, from facts to a recommendation. Every Pulse Fitness fact comes from the case packet, and every dollar figure labeled illustrative is an assumption for the exercise.

**Step 1: quantify the problem.** ClassSpot ends its small-business tier in 8 months, so booking disappears unless Pulse migrates. Booking problems produce about 150 complaints a month, the no-show rate is about 12 percent, equipment condition lives in paper binders, and three tools do not talk to each other. The cost of inaction is no booking system on the sunset date, with the Northside opening blocked.

**Step 2: options and three-lens reads.**

| Lens | Do nothing | Stopgap app | Full PBMS |
|---|---|---|---|
| Technical | Trivial | Easy, small migration | Moderate: gateway link, open build-or-buy choice, tight date |
| Economic | Near $0 now, largest loss at Month 8 | Cheap, but replaced as Pulse grows | $310,000 with plausible but assumption-driven payback |
| Organizational | Fails staff and members | Low disruption, three tools remain | Strong sponsor and fit; instructor and desk adoption is the risk |

**Step 3: score.** With balanced weights the scorecard gives 2.95, 3.32 and 3.38. A knockout line of 1 removes doing nothing, because it scores 1 on benefits, fit and acceptance. With the charter mitigations applied (design strategy on time, a change-management line, early instructor involvement, phased rollout) the full PBMS rises to about 3.68.

**Step 4: numbers for the full PBMS.** Net benefit is about $97,120 a year, payback is about 3.2 years, five-year return is about 57 percent and five-year net present value is about $77,800 at 8 percent. If benefits are only 60 percent of the estimate, payback passes 8 years. About 49 retained members a year are enough for payback within five years.

**Step 5: recommend.** Choose the full PBMS, conditional on two triggers: the design strategy is decided by Month 4, and the gateway proof of concept succeeds. The biggest assumption is the benefit estimate, above all the retained members. If a trigger fails, revisit the case and use the stopgap for booking.

**Gaps to flag.** The case packet gives no dollar benefits and no running cost, so a real analyst would replace these assumptions with interviews and vendor quotes before presenting. The case also does not say whether ClassSpot's replacement fees are already in the budget.

## Common mistakes

- **Treating feasibility as a formality.** Writing the analysis to justify a decision already made turns a risk screen into decoration. If the read cannot come out negative, it is not an analysis.
- **Leaving out do nothing, or scoring it as free.** Without the baseline, the case has nothing to be justified against, and for Pulse the cost of inaction is the largest number on the table.
- **Counting only one-time costs and presenting estimates as facts.** Running costs recur every year, and an estimate without a stated assumption cannot be challenged or improved. Name the assumption the result depends on most.
- **Treating organizational feasibility as soft and optional.** Technically sound, economically justified systems still fail when the people affected route around them. Give this lens the same weight and the same evidence as the others.
- **Letting an average hide a fatal flaw.** A weighted score can rank an option first even though it fails a must-have. Apply knockout criteria separately, set the weights before scoring, and test whether the ranking flips.

## Check yourself

{{check
q: Which question belongs to technical feasibility for PBMS?
a: Will instructors keep their regulars after the switch?
a: Can the payment gateway link be built and tested before the deadline? | correct
a: Do the benefits cover the $310,000 one-time cost?
a: Is the sponsor committed through the rollout?
why: Whether the integration can be built and tested in time is a technical and schedule question. The others are organizational or economic.
}}

{{check
q: An analyst lists "members trust the booking experience and recommend Pulse to friends" as a benefit of PBMS. How should it be classified?
a: A tangible benefit, because members pay dues
a: An intangible benefit, listed and described without inventing a dollar figure | correct
a: An operating cost
a: A development cost
why: The benefit is real but hard to price. List it, describe it and, if you must price it, give a flagged range instead of a made-up figure.
}}

{{check
q: A project costs $200,000 one time and yields $90,000 a year in benefits and $40,000 a year in running costs. What is its payback period?
a: About 2.2 years
a: 4 years | correct
a: 5 years
why: Net benefit is $90,000 minus $40,000, or $50,000 a year, and $200,000 divided by $50,000 is 4 years. Ignoring the running costs gives the wrong answer of 2.2 years.
}}

{{check
q: Why does a business case name the do-nothing option even when everyone knows it is wrong?
a: It is the baseline every other option is justified against, and it shows decision makers what they are rejecting and why | correct
a: Doing nothing is usually the cheapest option, so it is usually chosen
a: Every business case must list exactly four options
why: Without a baseline there is nothing to justify the other options against. For Pulse, the cost of doing nothing is the loss of booking at the sunset date.
}}

{{check
q: Option X has the highest weighted score but cannot meet the fixed Month 8 deadline. What is the sound response?
a: Recommend X anyway, because the average is highest
a: Treat the deadline as a knockout criterion: rule X out unless a mitigation fixes the schedule problem | correct
a: Lower the weight on the deadline until X wins
why: A must-have should disqualify an option regardless of its average, and changing weights to reach a favorite answer defeats the purpose of agreeing them first.
}}

## In-class activity

**Team size:** 3 to 4 students. **Duration:** 30 minutes.

Scenario: the steering group has asked for a recommendation among three candidates. A is the full PBMS. B is the booking-only stopgap. C is a standalone equipment tracker for the four studios that the coordinators want, which would leave booking on ClassSpot. Use only the case packet, and label every added number as an assumption.

**Steps**

1. (5 min) Agree six criteria (two per lens), their weights from 0 to 10 and one knockout rule before looking at any option.
2. (10 min) Score A, B and C from 1 to 5 on each criterion with a one-sentence reason. Compute the weighted scores.
3. (7 min) Build a quick payback estimate for one option: the one-time cost, a running cost and at least two benefit lines, each with its basis written down.
4. (5 min) Change the weights to "cost and speed first", then to "growth first". Record whether the ranking changes and what that tells the steering group.
5. (3 min) Write a three-sentence recommendation that names the key assumption and one trigger that would change your mind.

**Deliverable:** one page with the scorecard, the payback estimate with labeled assumptions, the weight-sensitivity note and the recommendation.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Lenses, weights, scores, payback arithmetic and the knockout rule are used correctly, and do nothing or a baseline is addressed | 10 |
| Pulse Fitness fit | Reasons and numbers come from the case packet, and added numbers are labeled assumptions | 8 |
| Clarity | The recommendation, key assumption and trigger can be read and challenged in under two minutes | 7 |

## Summary

Planning answers why and how, and the analyst's job in it is to make a decision possible. Project initiation turns a problem, an opportunity or a directive into a system request with a sponsor, a need, headline requirements, value and constraints. Feasibility analysis reads the idea through the technical, economic and organizational lenses, and an honest read names risks and mitigations instead of saying "looks good". Economic feasibility compares one-time and running costs with tangible and intangible benefits using payback, return and net present value, and every model rests on an assumption that must be named. Selection uses weighted scorecards plus knockout criteria so an average cannot hide a fatal flaw. The business case compares at least three options including do nothing and ends in a recommendation, and the charter then authorizes the project with measurable objectives, scope, constraints, assumptions and decision authority.

## What's next

Lecture 3B, introduction to systems analysis and design, steps back from planning to the whole SDLC. It shows the four phases, the steps and deliverables inside each, how detail grows through gradual refinement, and the five analyst roles, with the idea that an analyst's goal is value to the organization rather than a wonderful system. Lecture 4A then compares methodologies, and Lecture 4B covers requirements determination. Before then, try the feasibility scorecard widget, finish the check yourself questions and start Assignment 1; the week overview lists its due date.

## Sources & further reading

- Dennis, Wixom and Tegarden, *Systems Analysis and Design: An Object-Oriented Approach with UML*, this week's reading (Ch. 2, Ch. 1): the system request, feasibility analysis, cost-benefit measures and the planning phase of the SDLC. See the course textbook for its checklists and formulas.
- IST 420 Pulse Fitness case packet: the source of every Pulse Fitness fact and number in this lecture, except those labeled illustrative assumptions.
- Tornatzky and Fleischer (1990), *The Processes of Technological Innovation*: the technology, organization and environment contexts behind the organizational lens, introduced in Week 2.
