---
week: 3
lecture: a
title: SDLC context: planning, project initiation, feasibility and the business case
status: gap-filled
minutes: 60
objectives: CO-2, CO-1
---

## Overview

Every systems project starts as an idea, and most ideas should not become projects. The planning phase of the systems development life cycle (SDLC) is the filter: it decides why a system should be built and how the team will go about building it. In this lecture you follow one idea, the Pulse Booking and Membership System (PBMS), from a trigger event through a system request, a screening by an approval committee, and a feasibility analysis. You then learn to ask three different questions about any candidate: can we build it, should we build it, and will people use it. Those questions become a business case that compares real alternatives, including doing nothing. The business case, in turn, supports a short project charter that authorizes the work. Assignment 1 asks you to produce both documents for Pulse Fitness, so this lecture is written to equip you for it.

## Why it matters

The cheapest place to find out a project is a bad idea is before anyone has written a requirement. A systems analyst who can quantify a problem, compare options honestly and name the assumption that everything depends on gives decision makers something they can act on. Without that, organizations fund the loudest request, discover the technical or human obstacle late, and write off the spend. At Pulse Fitness, the owner has a fixed deadline, a fixed budget ceiling and four studios of staff who must live with the result, so the analyst's first deliverable is a defensible recommendation rather than a diagram.

## Learning objectives

- Describe the two steps of the planning phase, project initiation and project management, and the deliverable each one produces. (CO-1)
- Complete a system request for a candidate project and explain how an approval committee screens and selects projects. (CO-2)
- Assess technical, economic and organizational feasibility for a Pulse Fitness option using specific evidence rather than generic worries. (CO-2)
- Compute a payback period and a return on investment from a simple cost and benefit table and identify the assumption that drives the result. (CO-2)
- Write a business case that compares at least three options including do-nothing, and draft charter objectives that are measurable and time-bound. (CO-2)

## Key terms

- **Planning phase**: the first phase of the SDLC, which establishes why a system is worth building and how the project will be organized.
- **System request**: a short document that proposes a project by naming the sponsor, the business need, the business requirements, the expected business value and any special issues.
- **Project selection**: the process by which an organization chooses which candidate projects to fund, given limited money, people and attention.
- **Feasibility analysis**: a structured look at whether a proposed project is workable, organized around technical, economic and organizational questions.
- **Technical feasibility**: the extent to which the system can be built or bought with the skills, technology and time available.
- **Economic feasibility**: the extent to which the expected benefits justify the costs, judged through a cost-benefit analysis.
- **Organizational feasibility**: the extent to which the people affected will accept the system and fold it into daily work.
- **Payback period**: the time it takes for cumulative net benefits to equal the money invested, also called the break-even point.
- **Return on investment (ROI)**: net benefits divided by total costs over a stated period, expressed as a percentage.
- **Business case**: the argument for a decision, built from a quantified problem, compared options, a feasibility read on each, a recommendation and stated assumptions.
- **Project charter**: a short, high-level document that authorizes a project and names its objectives, scope, risks, budget and decision authority.
- **Assumption and constraint**: an assumption is taken as true for planning but could be wrong; a constraint is a hard limit that holds unless formally changed.

## The planning phase: why and how

The SDLC has four phases: planning, analysis, design and implementation. Lecture 3B tours all four; here we stay inside the first. The planning phase answers two linked questions. The first is why: what business value would this system create, and is it worth pursuing? The second is how: if it is worth pursuing, who will do the work, in what order, with what resources? The first question is answered by **project initiation** and the second by **project management**, which begins once the project is approved and produces a workplan, a staffing plan and a baseline project plan.

Systems projects do not arrive from nowhere. They enter an organization through a handful of recognizable triggers. A *forced event* comes from outside, such as a vendor retiring a product or a regulation taking effect. *Operational pain* is a recurring problem that staff already complain about. An *opportunity* is a chance to grow or to do something competitors cannot. A *risk* trigger is the possibility of something going wrong, such as a security gap. Pulse Fitness is unusual because it faces three at once: ClassSpot will discontinue its small-business tier in eight months (forced event), the front desk handles an estimated 150 or more booking complaints a month (operational pain), and the Northside studio cannot open on the current patchwork of tools (opportunity).

Where does the analyst fit? In planning, the analyst is mainly a translator. Executives speak in terms of revenue, retention and risk; developers speak in terms of components and effort. The analyst turns a vague pressure ("booking is a mess") into a specific, quantified proposal that both groups can evaluate. In a large organization separate people may play the business analyst, the systems analyst and the project manager. At Pulse, the analyst is also the project lead and reports directly to the owner, so you will wear several hats. Lecture 3B covers the formal roles; for now, notice that planning is a decision-support activity, not a design activity.

{{svg: w03a-planning-flow.svg | UML activity diagram of the planning phase: need identified, system request written, committee screens it, feasibility analysis, then a decision that either approves the project into workplan and staffing or shelves, defers or sends it back for rework | The planning phase as a flow. Initiation ends in a decision; only an approved project enters project management.}}

Two properties of planning are worth stating plainly. First, it is rough by design: at this stage estimates are ranges, because nobody has gathered requirements yet. The goal is a decision good enough to authorize the next step, not a precise forecast. Second, the SDLC is a process of gradual refinement. Every later phase revisits the numbers produced here and sharpens them, which is why recording your assumptions now is more valuable than pretending to certainty.

## Project initiation and the system request

Initiation begins by identifying a project and capturing it in a **system request**. The request is deliberately short, usually a page or two, so that busy decision makers will read it. It contains five elements:

| Element | What it answers | Pulse Fitness example |
|---|---|---|
| Project sponsor | Who is the business person asking for this and accountable for the value? | Renee Okafor, owner and general manager |
| Business need | What problem or opportunity justifies attention? | ClassSpot ends its small-business tier in 8 months; booking errors and no waitlist drive about 150 complaints a month and a roughly 12% no-show rate |
| Business requirements | What must the system do, in business terms? | Membership management, class booking with real waitlists, front-desk check-in, equipment tracking, cross-studio reporting |
| Business value | What benefit is expected, in tangible and intangible terms? | Fewer lost members and refilled class seats (tangible); staff and member goodwill, ability to open Northside (intangible) |
| Special issues or constraints | What limits or risks should reviewers know about now? | Hard 8-month deadline, $310,000 one-time ceiling, no disruption to active bookings |

Notice that the business requirements here are high-level capabilities, not detailed requirements. Detailed requirements come from the techniques you will study in Week 4. A system request that already specifies screens and database tables has gone too far, and one that says only "improve booking" has not gone far enough.

The request goes to an **approval committee**, a group with authority over the portfolio of projects. It screens the request, decides whether it deserves a feasibility study, and later decides whether to approve, defer or decline. At Pulse the steering group (the owner plus the four studio managers) plays this role.

### How projects get selected

Organizations always have more good ideas than capacity. Project selection is the discipline of choosing among them. Committees typically weigh the same families of criteria:

- **Strategic alignment**: does the project advance the organization's goals, such as growth to a fifth studio?
- **Value**: how large are the expected benefits relative to cost?
- **Urgency and obligation**: is there a deadline or a compliance duty that makes some projects mandatory?
- **Risk**: how likely is failure, and how bad would it be?
- **Capacity**: do we have the people and the money to do this now, alongside everything else?

A useful distinction is between a *must-do* project and a *should-do* project. The ClassSpot sunset makes some response mandatory: Pulse cannot leave bookings unmanaged. But mandatory does not mean any particular solution is justified. The committee still has to choose among responses, and that choice is exactly what the business case supports. A common selection technique is weighted scoring: rate each candidate against each criterion and combine the scores using weights. Its weakness is that weights are opinions. Agree on the weights before you see the scores, otherwise the weights quietly become a way to justify the answer someone already wanted. You will practise this with the widget later in the lecture.

### A request goes through screening

Picture an instructor submitting a one-page request to add wearable-device sync, so members see heart-rate data after class. The steering group asks four plain questions. Is there a sponsor who will own the value? Is the need backed by evidence rather than an impression? Does it fit the portfolio, or does it collide with a must-do that already consumes the budget and the calendar? Does it duplicate something already planned? The committee then chooses among four outcomes: approve, defer, return for rework, or decline. Here, deferring until booking is live, or returning the request for evidence, is sensible and no insult to the instructor. A clear outcome with reasons teaches people to write a better request next time.

## Feasibility analysis and technical feasibility

Feasibility analysis asks three different questions about a candidate, and a project must pass all three. **Technical feasibility** asks whether we can build or acquire it. **Economic feasibility** asks whether we should, given the money. **Organizational feasibility** asks whether the people affected will actually use it. The lenses are assessed independently because they fail independently: a system can be easy to build, profitable on paper and still ignored by the staff it was built for.

{{svg: w03a-feasibility-lenses.svg | UML activity diagram with a fork into technical, economic and organizational feasibility, a join, and a decision that sends the option on to the business case or back for rescoping | Three lenses applied in parallel to one candidate option. A fatal gap in any one lens sends the option back.}}

Technical feasibility is not a yes or no about whether the technology exists. For almost any business system the technology exists. The real question is whether this team, with this schedule, can deliver it. Four risk factors shape the answer:

1. **Familiarity with the application.** Does the team understand the business area? Analysts who have never seen a multi-studio fitness operation will take longer to see why waitlist rules differ by tier.
2. **Familiarity with the technology.** Has the team used the proposed platform, language or service before? New technology adds learning time and hidden defects.
3. **Project size.** More people, more months and more affected departments raise coordination effort faster than they raise output.
4. **Compatibility.** How well must the new system fit what already exists, such as old data, other systems and the network?

Apply these to PBMS. Application familiarity is moderate: the case provides rich detail, and the analyst can observe the front desk. Technology familiarity is the open question, because the build, buy or outsource decision is deliberately postponed to Week 9, and the payment gateway interface (an application programming interface, or API) is assumed usable but unproven. Size is moderate: four studios, five capabilities, about twenty front-desk associates. Compatibility is demanding: membership, booking and equipment data live in three disconnected tools, and the studios' Wi-Fi was not designed for a business-critical system. The deadline adds a fifth consideration, timeline realism: eight months is tight but not obviously impossible if the design strategy is decided promptly.

A good technical read ends with risk and a response, not with a verdict. For example: "Moderate risk, concentrated in the gateway integration and the open acquisition decision; reduce it by testing the gateway interface in the first month and settling the build-or-buy decision by Month 4." An answer of the form "it could be risky" earns no credit, because it names no evidence and suggests no action.

Technical reads should rest on evidence you can gather before any design exists. Four moves help. Inventory the skills the team has and the skills it must hire, contract or learn, phase by phase. For packaged products, ask vendors for reference customers of similar size, preferably multi-site businesses, and ask what went wrong in their rollouts. Test the riskiest interface early: if the gateway provider offers a test environment, push sample transactions through it before the schedule depends on the answer. And look at real data, by pulling a sample of ClassSpot records and checking for duplicates, missing fields and inconsistent names, because data quality shapes the migration line in the budget.

## Economic feasibility

Economic feasibility asks whether the benefits justify the costs. The tool is a cost-benefit analysis, built in four moves: list the costs, list the benefits, put them on a common timeline, and compute a measure that decision makers recognize.

**Costs** fall into two groups. Development costs occur once: analysis and design effort, the build or the license, data migration, hardware, testing, training and project management. Operational costs recur: hosting, subscriptions, support and upgrades. The Pulse case supplies the one-time picture, which rounds to the $310,000 ceiling:

| One-time category | Cost |
|---|---|
| Analysis and design effort | $55,000 |
| Core build or license | $140,000 |
| Data migration | $30,000 |
| Front-desk hardware | $18,000 |
| Testing and quality assurance | $25,000 |
| Training and change management | $20,000 |
| Project management and contingency | $22,000 |
| **Total** | **$310,000** |

Hosting and subscriptions are a separate operating line that the case keeps outside the one-time ceiling. Do not forget them: a system that is cheap to build and costly to run can fail the economic lens years later.

**Benefits** are either tangible, meaning you can attach a dollar figure, or intangible, meaning real but hard to price. Tangible benefits for Pulse include dues from members who would otherwise leave, class seats refilled from a working waitlist, and front-desk hours no longer spent re-entering data or handling complaints. Intangible benefits include member goodwill, instructor confidence and the freedom to open Northside. The discipline is to price what you honestly can, state how you priced it, and list the rest as unquantified rather than inflating the numbers.

Three measures turn the table into a decision:

- **Payback period** (break-even): the month in which cumulative net benefits first cover the investment. Simple and intuitive, but it ignores what happens afterward.
- **Return on investment (ROI)**: (total benefits minus total costs) divided by total costs, over a stated horizon.
- **Net present value (NPV)**: the sum of future net benefits, each discounted for the time value of money, minus the initial cost. A dollar next year is worth less than a dollar today; at an illustrative 8% discount rate, $100 received in a year is worth about $92.59 today. At this stage a payback view is usually enough, and NPV belongs to heavier financial modeling, though you should recognize the term.

Here is an illustrative Pulse model. Every benefit figure below is an assumption invented for this exercise, because the case packet gives no prices or benefit estimates; only the $310,000 cost, the 12% no-show rate, about 160 classes a week, average capacity of 20 and about 9,000 members come from the case.

| Illustrative monthly item | Assumption | Per month |
|---|---|---|
| Dues kept | 150 members kept at $95 a month | $14,250 |
| Seats refilled | no-shows fall from 12% to 7% of about 3,200 weekly seats, at $6 a seat | $4,160 |
| Front-desk time saved | 45 hours a week at $20 an hour | $3,900 |
| **Gross benefit** | | **$22,310** |
| Hosting and subscription | assumed | minus $3,000 |
| **Net benefit** | | **$19,310** |

Payback is $310,000 divided by $19,310, about 16 months after go-live. Over 36 months the net is $385,160, so ROI is $385,160 divided by $418,000 total cost (the $310,000 plus 36 months of hosting), about 92%. The clock starts when benefits start, so measured from kickoff, with eight months of building, payback lands around month 24.

{{svg: w03a-payback-chart.svg | Line chart of cumulative net cash over 36 months after go-live: a base case crossing zero at about 16 months and a weak-benefit case crossing at about 30 months | The same $310,000 investment under two benefit assumptions. Break-even moves by more than a year when only 60% of the benefits arrive.}}

The more important result is the sensitivity. About 64% of the gross benefit comes from a single assumption, members kept. If only 60% of benefits arrive, payback stretches to about 30 months. This is why a good economic read names its biggest assumption and shows what happens if it is wrong. Notice also what is small: complaint-handling labor, which feels dominant to the people suffering it, is a minor line next to retention.

Cost-benefit tables fail in predictable places. Costs hide in unbilled staff time, in training hours (about thirty-five instructors and twenty front-desk associates must learn the new tool) and in parallel running, because a phased conversion means two systems operate side by side for a while. Benefits fail differently. Double counting is the classic trap: a retained member counted as dues and again as a refilled seat is one benefit counted twice. A benefit nobody could ever measure turns the table into a wish list. And benefits begin at go-live, not at kickoff. Use ranges rather than single numbers and keep contingency visible.

## Organizational feasibility

Organizational feasibility asks whether the system will be accepted and woven into daily work. It is the most commonly underweighted lens, because its evidence is conversation and observation rather than a spreadsheet. A system that passes the other two lenses and fails this one is installed, paid for and quietly bypassed.

Three questions structure the assessment:

1. **Sponsorship.** Is there a senior person who wants the project, will defend its budget and will stay visible after kickoff? A *champion* is an influential supporter; the *sponsor* holds the authority and money. Pulse has a sponsor in Renee Okafor. The risk is not her commitment but whether she remains engaged when the work gets tedious.
2. **Strategic alignment.** Does the project fit where the organization is heading? Replacing three disconnected tools with one system supports expansion to a fifth studio, so alignment is strong.
3. **Stakeholder acceptance.** Who gains, who loses, and who can slow things down? A stakeholder map plots interest against influence. Instructors are about thirty-five mostly part-time people, attached to ClassSpot, some with personal followings; their formal power is low but their informal power over member loyalty is real. Front-desk associates have high interest and little formal power, and their frequent turnover makes the system's learnability a requirement. Studio managers want cross-studio visibility and are likely allies. Members vote with their memberships.

The Week 2 TOE framework (technology, organization, environment) from Tornatzky and Fleischer is a useful companion here: the organization branch asks about structure, size, culture and slack resources, which are exactly the points above. To assess this lens honestly, talk to the people, observe the current workaround behavior, and ask what they would do if the new tool slowed them down. Then respond in the plan: involve instructors early, protect the training and change-management line (the case includes $20,000), and convert studio by studio instead of in a single flip, which the case also requires so that no active bookings are lost.

Finally, decide in advance what adoption evidence you will accept, because organizational feasibility is a prediction and predictions should be checkable. Pick indicators that move quickly: the share of check-ins made through the console rather than on paper (a studio handles about 180 check-ins on a weekday, so the answer shows within days), the share of bookings members make themselves, training completion before each studio goes live, and the monthly complaint count. These are leading indicators. They tell you in week one whether the prediction is holding, while there is still time to fix the training or the screen. Writing them into the charter turns a soft worry into a measurable commitment.

## The business case: comparing real options

The **business case** pulls the three lenses together into an argument a steering group can decide on. Its structure has five parts: a quantified problem or opportunity; the options considered, always including do-nothing; a feasibility read on each surviving option; a recommendation with its rationale; and the assumptions and constraints. Each part has a failure mode. A problem statement full of adjectives instead of numbers invites argument. A list of options that omits do-nothing hides the baseline. A recommendation without a named assumption pretends to certainty.

Do-nothing is never skipped, even when it is obviously wrong, because every other option is justified against it. For Pulse, do-nothing means that ClassSpot's small-business tier ends in eight months and the studios have no booking system. Scoring it badly in front of the steering group, with reasons, is part of the argument. Between do-nothing and the full program sits a middle path, a stopgap: migrate only booking to another off-the-shelf consumer app for roughly $20,000 to $30,000. It is cheap and quick but fixes neither equipment visibility nor the three-tool problem, and it will likely need replacing as Pulse grows, so the cost is deferred rather than avoided.

The widget below lets you test how fragile that comparison is. On the first tab, score the three options on three feasibility lenses plus a fit-with-the-problems criterion (a project-selection consideration, not a fourth lens). Change the weights and see whether the leader changes. The "screen out any score of 1" rule models a hard-constraint check: an option that fails outright on something that must hold should not win on average points. The second tab is the illustrative payback model from the previous section, with sliders for each assumption.

{{widget: feasibility-scorecard | Weight the lenses and score three Pulse options, then switch to the business case tab and move the benefit assumptions to see how payback changes}}

Two lessons should stand out. The ranking is only as honest as the weights: with a technical-first weighting the stopgap wins, with a problem-fit weighting the full program wins, and the committee should decide the weights before it sees the scores. And the model is only as honest as its biggest assumption: the economic case rests on retention, which the case packet does not quantify.

## The project charter, assumptions and constraints

Once the committee accepts a recommendation, a **project charter** authorizes the work. It is short, often one to three pages, and written at high altitude: purpose and justification tied to the business case; measurable objectives and success criteria; high-level scope with explicit exclusions; high-level risks; a summary timeline and budget; key stakeholders; the named project lead with an authority level; and the sponsor's signature. It contains no use-case diagrams, class diagrams or detailed schedule. Those belong to Weeks 4 through 12.

**Measurable objectives** are where most charters go soft. An objective is useful only if someone could tell, on a given date, whether it was met. "Reduce booking complaints" is a wish. "Reduce booking-related complaints from about 150 a month to under 40 a month within 90 days of each studio's go-live" is an objective, because it has a baseline, a target and a deadline. Likewise "launch before the deadline" becomes "all four studios live on PBMS booking by Month 8, the ClassSpot sunset date."

**Assumptions and constraints** are different animals. A constraint is a hard limit: the 8-month deadline, the $310,000 one-time ceiling, no disruption to active bookings. An assumption is something treated as true for planning that might not be: the payment gateway has a usable API, front-desk turnover does not spike during rollout. Every assumption is a candidate risk, so write assumptions in a form that lets you check them later.

The charter also sets scope. At charter altitude, scope is a paragraph and an exclusion list, not a diagram. For Pulse, the exclusions are payment processing itself, a public marketing website, a loyalty program, franchise support and nutrition tracking. The charter finally answers a governance question in advance: who decides what? A reasonable pattern is that the project lead approves changes with no schedule or budget impact, while anything affecting the deadline, the $310,000 ceiling or cross-studio scope goes to the steering group. The planning inputs a systems analyst contributes to the baseline plan are a phase-level timeline tied to the SDLC, the skills needed per phase, the top schedule risks and the milestones a steering group will track.

For Assignment 1, map this lecture onto the parts as follows: quantified problem (initiation and system request), three-lens read (feasibility sections), options and recommendation (business case), objectives, scope, risks, milestones and authority (charter). Build on the case packet and label any assumption you add.

## Pulse Fitness worked example

Here is a compact business case that a Pulse Fitness analyst could put in front of the steering group. It uses the case packet's numbers, labels what is assumed, and ends with a recommendation that names its key assumption.

**Problem.** ClassSpot's small-business tier ends in 8 months. Until then, about 150 or more booking complaints arrive each month, about 12% of booked seats are no-shows, equipment condition is invisible to corporate, three tools do not talk to each other, and the Northside studio cannot open on this patchwork.

| | Do nothing | Stopgap: swap booking to another consumer app | Full PBMS |
|---|---|---|---|
| Rough cost | About $0 now | About $20,000 to $30,000 plus subscription fees | About $310,000 one-time plus hosting |
| Technical | Trivial | High: little integration | Moderate risk: gateway integration and the open build-or-buy decision |
| Economic | Looks free, but the cliff arrives at Month 8 | Cheap now, deferred cost as Pulse grows | Plausible payback in the illustrative model (about 16 months after go-live) if benefits arrive |
| Organizational | Fails when ClassSpot ends | Low disruption, but front desk still juggles tools | Real risk: instructors and front-desk turnover; mitigated by training budget and phased rollout |
| Solves the four problems? | None | Booking only | All four |
| Verdict | Reject | Fallback if the full program slips | Recommend |

**Recommendation.** Approve the full PBMS program with a phased studio-by-studio conversion. The stopgap is a deferred cost, not an avoided one, and do-nothing ends bookings at Month 8. **Key assumption:** the retention and no-show benefits arrive roughly as estimated; if only 60% arrive, the illustrative payback stretches from about 16 to about 30 months, so the steering group should track those two measures from the first studio's go-live. **Fallback trigger:** if the build-or-buy decision has not been made by Month 4, the steering group reconsiders the stopgap for booking only.

## Common mistakes

- Treating a feasibility analysis as a single verdict. A technical read of "it will be hard" names no evidence and no response; say which of the four risk factors is high and what reduces it.
- Leaving out the do-nothing option, or listing options that differ only in price. Options must be genuinely different, and do-nothing is the baseline everything is judged against.
- Equating economic feasibility with affordability. Having the money is not the same as benefits justifying the cost, and a payback figure built on unstated assumptions is a guess presented as a result.
- Underweighting organizational feasibility because it is hard to put in a spreadsheet. Adoption failures are among the most common reasons good systems go unused.
- Writing charter objectives that cannot be measured ("improve the booking experience") or letting the charter sink into diagram-level detail that belongs to later phases.

## Check yourself

{{check
q: A forecast says PBMS would keep 150 members who would otherwise leave, each paying $95 a month, but nobody can say where the 150 comes from. What is the best response in the feasibility analysis?
a: Remove it, because only costs can be measured in advance
a: Keep it as the central assumption, show payback if it only partly arrives, and say how it will be tracked | correct
a: Replace it with a larger number so the project clears the hurdle
why: A benefit built on an uncertain assumption should be kept visible, tested for sensitivity and tied to a measurement, rather than hidden or inflated.
}}

{{check
q: Instructors are loyal to the current booking app and some have personal followings. Which feasibility lens does this evidence mainly affect?
a: Technical feasibility
a: Economic feasibility
a: Organizational feasibility | correct
why: Acceptance, informal power and the willingness to change are questions about whether people will use the system, which is the organizational lens.
}}

{{check
q: Which statement is a constraint rather than an assumption?
a: The payment gateway interface is usable as it stands
a: Bookings must be live at every studio before ClassSpot ends its small-business tier | correct
a: Front-desk turnover will stay at its current level during rollout
a: Instructors will adopt the new system within a month
why: A constraint is a hard limit that holds unless formally changed. The others are things taken as true that could turn out false.
}}

{{check
q: Why does a business case always list do-nothing as an option?
a: It makes the report longer and more thorough
a: It is the baseline that every other option must be justified against | correct
a: Do-nothing is usually the best choice
why: Do-nothing shows decision makers what they are rejecting and what the cost of inaction is, so the other options have something to be compared with.
}}

## In-class activity

**Scenario.** Several instructors ask Pulse to add wearable-device sync to the member booking experience, so members' heart-rate data appears after a class. The request is outside the PBMS scope in the case packet, so the steering group must decide whether it deserves its own project later. Use only the case packet plus clearly labeled assumptions.

**Team size:** 3 to 4 students.

**Steps** (30 minutes):

1. (Minutes 0 to 6) Complete a five-element system request for the wearable sync idea: sponsor, business need, business requirements, business value and special issues.
2. (Minutes 6 to 16) Write a one-paragraph feasibility read for each of the technical, economic and organizational lenses, each naming one piece of Pulse-specific evidence and one response to the main risk.
3. (Minutes 16 to 22) Choose weights for four criteria (three lenses plus strategic fit) before scoring, then score the idea against the full PBMS program and do-nothing on a 1 to 5 scale and compute weighted scores.
4. (Minutes 22 to 27) State your recommendation to the steering group (approve now, defer, or decline) and the one assumption it depends on.
5. (Minutes 27 to 30) Swap with another team and mark one place where their reasoning is generic rather than Pulse-specific.

**Deliverable:** one page with the system request, three feasibility paragraphs, a weighted score table and a recommendation with its key assumption, submitted by the team.

**Rubric** (25 points):

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | System request has all five elements; each lens is applied to the right evidence; weights are chosen before scores and the arithmetic is correct | 10 |
| Pulse Fitness fit | Uses case-packet facts such as the 8-month deadline, the $310,000 ceiling, instructor attachment and Northside; labels any assumption | 8 |
| Clarity | Recommendation is stated plainly with a named key assumption; writing is concise and free of generic risk language | 7 |

## Summary

The planning phase decides why a system is worth building and how the project will be run. Initiation turns a trigger into a system request, which an approval committee screens against criteria such as strategic alignment, value, urgency, risk and capacity. Feasibility analysis then asks three independent questions: can we build it (technical), should we (economic) and will they use it (organizational). Economic feasibility rests on a cost-benefit view whose most important output is not the payback figure but the assumption that drives it. A business case compares genuinely different options, always including do-nothing, and ends in a recommendation with a named assumption. The project charter then authorizes the work at a high altitude, with measurable objectives, explicit exclusions, stated assumptions and constraints, and a clear decision authority. Assignment 1 asks you to produce the business case and charter for PBMS.

## What's next

Lecture 3B, Introduction to systems analysis and design: the SDLC and analyst roles, zooms out from planning to the whole life cycle. You will see what each of the four phases produces, meet the five analyst roles, from the business analyst to the project manager, and examine why the analyst's goal is organizational value rather than a wonderful system. Bring your first questions about Assignment 1, which is due at the start of Week 4.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, Chapter 2 on project selection and management (system request, feasibility analysis, cost-benefit measures) and Chapter 1 on the SDLC.
- Tornatzky and Fleischer (1990), *The Processes of Technological Innovation*, for the technology, organization and environment framework used in the organizational lens.
- Pulse Fitness Case Packet v1.0 for every company fact and cost figure; the benefit figures in the payback model are illustrative assumptions for this exercise only.
