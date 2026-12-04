---
week: 2
lecture: a
title: Technology and society, diffusion, TOE and the hype cycle
status: deck-based
minutes: 60
objectives: CO-11, CO-7
---

## Overview

A systems analyst rarely decides in a vacuum whether an organization should adopt a technology. The decision sits inside a society that shapes what gets built, inside an organization with its own strengths and weaknesses, and inside a market that is always telling stories about what is coming next. This lecture gives you four lenses for reading that situation: technology and society as a two-way, socio-technical process, the diffusion of innovations, the technology-organization-environment (TOE) framework, and the Gartner Hype Cycle. It then places the present moment in a short history of technology in organizations, from the 1950s to the 2020s. Finally it turns to the practical question every project eventually faces: build the system, buy it, or combine the two. Throughout, the Pulse Fitness case supplies the decisions, and a hypothetical wearable-sync feature serves as the running test.

## Why it matters

When a sponsor forwards a competitor's press release and asks, "Should our system do this too?", the analyst is the person who has to answer with more than a hunch. That answer needs an honest read of how hyped the technology is, whether the organization can absorb it, what pressures come from outside the company, and whether Pulse should write the code, license a product, or do some of each. Analysts who skip this reasoning tend to commit scarce time and money to a technology at its loudest moment, or to ignore one that is quietly becoming standard. The vocabulary in this lecture is how you make the case in a meeting and in a feasibility document.

## Learning objectives

- Explain technology and society as a mutual, socio-technical process and illustrate it with a Pulse Fitness example. (CO-11)
- Describe how an innovation diffuses (S-curve, adopter groups and drivers) and read an adoption chart without claiming more than it shows. (CO-11)
- Apply the TOE framework to sort the factors in an adoption decision into technology, organization and environment contexts. (CO-11)
- Place a technology on the five-phase hype cycle from evidence, and name a sensible organizational response for each phase. (CO-11)
- Compare build, buy and hybrid using five decision factors and defend a lean for a Pulse Fitness feature. (CO-7)

## Key terms

- **Socio-technical process**: the view that technology and the society around it shape each other over time, so neither can be understood alone.
- **Diffusion of innovation**: the way a new technology spreads, over time, through the individuals, organizations and communities that might use it.
- **S-curve**: the typical shape of cumulative adoption: slow at first, then fast, then flattening as it approaches saturation.
- **Adopter categories**: the labels innovators, early adopters, early majority, late majority and laggards, used to describe who adopts at which point on the curve.
- **TOE framework**: Tornatzky and Fleischer's organization-level model that explains adoption through three contexts: technology, organization and environment.
- **Absorptive capacity**: an organization's ability to recognize the value of new knowledge, take it in and apply it.
- **Hype cycle**: Gartner's model of how expectations for a new technology change over time, in five phases from trigger to plateau.
- **Trough of Disillusionment**: the hype-cycle phase in which results fall short of promises and enthusiasm drops.
- **Hybrid approach**: acquiring a system by combining a bought product (or service) with custom-built parts, usually buying the commodity core and building what is distinctive.
- **Total cost of ownership**: the full cost of a system over its life, including upkeep, upgrades, integration and training, not only the first price.

## Technology and society

Technology is not built in a laboratory and then dropped into the world. People design it inside a particular time, with particular values, habits and constraints, and the result carries those fingerprints. Once a technology is in use, it changes the habits and expectations of the people around it, and those changes feed the next round of design. This back-and-forth is called a **socio-technical** process, and the useful consequence is that you can no longer ask "what does this technology do?" without also asking "to whom, where and under what rules?"

Three further ideas come with this view. First, technology has a trajectory: it develops in steps that depend on what came before, so today's tools are partly explained by yesterday's choices. Second, technology has consequences, some intended and some not, some good and some harmful, and these include effects on the natural environment as well as on people. Third, because the process runs in both directions, you can influence it. Analysts are among the people who decide which social needs a system will serve and which it will ignore.

Pulse Fitness shows the loop in miniature. ClassSpot was designed as a consumer scheduling app for a single class provider, so it has no waitlist and no view across studios. Those design choices pushed members to double-book and let classes overfill, which produced the complaints at the front desk. In the other direction, instructors built personal followings on ClassSpot, and the people now worry that a new system will disrupt those regulars. The old tool shaped Pulse's habits, and those habits now shape what the replacement must respect.

| Direction of influence | Pulse Fitness illustration |
|---|---|
| Society shapes technology | Members expect to book from a phone and to cancel without calling, so the booking design has to meet that expectation. |
| Technology shapes society | A booking tool without a waitlist trains members to double-book, and a tool with a waitlist changes how they treat cancellations. |

This lecture uses the idea as a starting frame. Lecture 2B develops it, asking whether technology is ever neutral and who wins and loses, and Week 15 returns to the ethics.

## Diffusion and adoption trends

**Diffusion** describes how a new technology spreads after it first appears. It is a process that accumulates over time rather than a single event. Four things matter: the characteristics of the innovation itself, the channels through which people hear about and talk about it, the social system in which it spreads, and the people who adopt it. Common examples are mobile phones, the Internet, television, cloud computing and, more recently, generative AI.

Researchers who study diffusion list several drivers that make a technology spread faster or slower:

- **Perceived advantage**: adopters believe it is better than what they use now, often because it saves money or effort.
- **Compatibility**: it fits existing systems, skills and habits instead of demanding that everything else change.
- **Complexity**: the harder it is to understand and use, the slower the spread.
- **Influence of others**: adoption by peers, competitors or a critical mass of users makes the next adoption more likely and often more valuable.

For an organization, the payoff of successful diffusion is usually described as digital transformation, new economic opportunities, and gains in productivity and efficiency. Those are potential benefits, not guarantees.

{{svg: w02a-diffusion-s-curve.svg | Cumulative adoption rising in an S shape toward a saturation line, with five adopter groups arranged along the time axis | Cumulative adoption over time. Successive groups adopt until few non-adopters remain.}}

Plot the cumulative share of adopters against time and the usual picture is an **S-curve**. The start is slow because only a few venturesome people try an unproven technology. Growth accelerates as the technology proves itself and people copy their neighbors. It then flattens as most of those who will ever adopt have done so, which is called saturation. The standard labels for the successive groups are innovators, early adopters, early majority, late majority and laggards. A Pulse example: when a new member booking app launches, the members who already book from a phone are the early adopters, the bulk of members follow once they see friends using it, and the few who prefer to call the front desk are the laggards. Your rollout and training plan should differ for each group.

### Reading an adoption chart

Adoption evidence usually arrives as charts: market share for cloud computing, surveys of which technology categories organizations are investing in (network, security, digital workplace, IT automation, computing and storage), or the S-curve for a product. Treat each chart as a claim and ask five questions before using it.

1. **What is measured?** Share of organizations using the technology, share planning to, or money spent are different things.
2. **Who is in the population?** A survey of large enterprises says little about a four-studio fitness company.
3. **Is the curve cumulative?** A cumulative curve cannot fall, so a flat line does not mean the technology is failing.
4. **Who produced it, and why?** Vendors and consultancies publish adoption charts as part of their business.
5. **What is missing?** Charts that follow a technology everyone knows about quietly leave out those that faded before anyone drew the curve.

Cloud computing shows why the questions matter. Organizations rarely move everything at once; they move particular workloads at different times, so a single "share adopted" line hides a lot of variation. This lecture does not quote adoption percentages, because a number without its source, population and date is worse than no number.

## The TOE framework

Tornatzky and Fleischer (1990) proposed the **technology-organization-environment (TOE) framework** to explain why some organizations adopt an innovation and others do not. It works at the level of the organization, not the individual. (Individual-level theories, such as the Technology Acceptance Model, focus on whether a person finds a tool useful and easy to use. They complement TOE rather than replace it.) TOE sorts the relevant factors into three contexts.

| Context | What it covers | Example factors |
|---|---|---|
| Technology | The technologies the organization already has and those emerging around it | How complex the current infrastructure is, how compatible the new tool is with it, how mature the existing technologies are |
| Organization | Internal characteristics and resources that help or hinder adoption | Company size, slack resources, executive backing, how decisions are governed, and absorptive capacity |
| Environment | Everything outside the firm that presses on it | Industry structure, regulation, the nature of the market and competition, maturity of the vendor market and of standards |

{{svg: w02a-toe-framework.svg | Three boxes labeled Technology, Organization and Environment, each listing factors and a Pulse Fitness example, with lines joining them into one adoption decision box | The TOE framework: three contexts feed one adoption decision.}}

Absorptive capacity deserves a sentence of its own. An organization with plenty of money may still adopt badly if nobody on staff can judge a vendor's claims, wire the tool into daily work and teach others to use it. The idea comes from research on organizational learning (Cohen and Levinthal, 1990).

Apply it to Pulse Fitness and wearable sync, a hypothetical request for members to link their fitness watches to their profile. In the **technology** context, Pulse has three tools that do not talk to each other, so any new integration lands on a patchwork. In the **organization** context, the corporate team is small, front-desk staff turn over often and need tools that are quick to learn, and instructors are skeptical of corporate software. In the **environment** context, ClassSpot's sunset sets a hard external deadline, the payment gateway is a fixed outside dependency, and health-related data from a watch may bring privacy rules that Pulse would have to check. Notice that no single context answers the question. The value of TOE is that it makes you look in all three places before you commit.

TOE has limits. It lists factors without weighting them, and the same factor can push in opposite directions: a large company may have more resources but also more inertia. Treat it as a structured checklist for conversation, not a formula.

## The hype cycle

The Gartner Hype Cycle describes how expectations for a new technology tend to move over time. Its vertical axis is expectations, not real value, and its horizontal axis is time. It has five phases.

| Phase | What is happening | Sensible organizational response |
|---|---|---|
| 1. Innovation Trigger | A breakthrough, demonstration or product launch sparks interest, with little proof | Watch and learn; run cheap experiments; do not rewrite plans |
| 2. Peak of Inflated Expectations | Excitement outruns what the technology can currently do; success stories circulate and failures stay quiet | Slow down; ask for evidence from organizations like yours |
| 3. Trough of Disillusionment | Real results fall short, adoption is slower than hoped, financial return is late, and enthusiasm fades | Look past the mood; if the need is real, learn from survivors |
| 4. Slope of Enlightenment | Some early adopters get past the hurdles and see benefits; others learn where it pays off and where it does not | Pilot with clear success measures |
| 5. Plateau of Productivity | Benefits are demonstrated, risk is lower, and adoption rises until the technology is ordinary | Choose by fit, cost and support |

The third phase is the **Trough** of Disillusionment (a trough is a low point, like a feeding trough or a wave trough). The name is easy to misspell.

The cycle is a model, not a law. Not every technology completes it, and different technologies move at different speeds. Gartner publishes new charts regularly, so where a given technology sits (generative AI is a frequently discussed example) changes from year to year; check the current chart instead of trusting an old slide. The hype cycle and the S-curve also answer different questions. The S-curve counts adopters, and the hype cycle describes expectations. A technology can be in the trough and still be picking up quiet, realistic adopters, which is exactly why the trough can be a good time to start learning.

Use the widget to place the Pulse wearable-sync idea. Judge by the evidence in each signal, not by how old the idea is.

{{widget: hype-cycle | Explore each phase and place the Pulse Fitness wearable-sync idea on the curve from illustrative signals}}

The skill the widget trains is reading the phase from evidence: how loud the promises are, whether anyone like you runs it daily, what vendors are doing, and whether the early adopters have published lessons. For Pulse, a sensible reading today is the Peak: managers want it immediately and brochures promise setup in an afternoon, while nobody can point to a daily-use studio of Pulse's size. That reading argues for caution about adding it to a project with a fixed eight-month deadline.

## A modern history of technology in organizations

Standing back, each decade changed what organizations expected technology to do, and so what analysts were asked to do. The characterization below follows common course sources, with one bridge decade added so the story has no gap.

{{svg: w02a-history-timeline.svg | Timeline of eight decades in two rows, from 1950s automation to 2020s data platforms, cloud and generative AI | Technology in organizations by decade, 1950s to 2020s.}}

- **1950s**: the focus is efficient automation of existing processes, beginning in manufacturing and industrial engineering. The question is how to do the current work faster.
- **1960s**: procedural third-generation languages (3GL), such as COBOL, arrive, and computers become faster and more reliable. Programming becomes more productive.
- **1970s**: system development starts to be treated as an engineering discipline, with method, structure and professional practice.
- **1980s**: fourth-generation languages (4GL), computer-aided software engineering (CASE) tools and object-oriented methods break through. Tools begin to automate parts of the analyst's own work. The Unified Modeling Language (UML), which this course uses, grew from merging competing object-oriented notations in the 1990s.
- **1990s**: the emphasis moves to integration: graphical user interface (GUI) applications, client-server architecture and the Internet.
- **2000s (a bridge decade added here)**: web applications mature, and the Agile Manifesto appears in 2001, which Week 4 returns to.
- **2010s**: web application development, wireless technology and smartphones, component-based applications, and application service providers (ASPs), which hosted software for customers and foreshadowed today's software as a service (SaaS).
- **2020s**: data platforms, generative AI, cloud computing, blockchain, the Internet of Things (IoT), machine learning and augmented reality.

Two patterns are worth remembering. The center of gravity keeps moving from doing a task, to building software faster, to engineering the process, to connecting systems, to running on shared platforms. And the analyst's core job did not change: understand the business need before choosing the technology. Pulse's three disconnected tools are a typical product of this history, each acquired to solve one problem, and the Pulse Booking and Membership System (PBMS) project is an integration project in the 1990s sense, delivered with 2020s options for hosting and buying.

## Build, buy or hybrid

Eventually an adoption decision becomes an acquisition decision: where does the system come from? The two poles are **build** (custom software written and run by your own team) and **buy** (a packaged or software-as-a-service product that you configure). Outsourcing, in which an outside firm builds it for you, is a third alternative that Week 8 treats in full, as part of a formal design strategy. The reading in Dennis, Wixom and Tegarden (DWT) introduces the same trade-offs.

**Building** gives you customization, since the system can match your processes exactly, and control over its development, deployment and future changes. It also costs more upfront, usually takes longer, needs skilled people, and carries real delivery risk. **Buying** gives you speed, because a finished product can be in use quickly, plus a tested and supported product whose vendor handles upgrades and security fixes. Its costs are a product that may not fit your processes perfectly, ongoing license fees, dependence on the vendor, and the work of integrating it with what you already run. Buying is not free of hidden cost: configuration, integration, data migration and training all take effort, and heavy customization of a package makes upgrades harder.

{{svg: w02a-build-buy-spectrum.svg | A spectrum from build in-house through hybrid to buy, with a table giving for five factors the condition that pushes toward build and the condition that pushes toward buy | Build, hybrid and buy, with the five factors that push a decision each way.}}

Five factors structure the choice:

1. **Business needs.** Are the needs standard, which favors buying, or specific and distinctive, which may justify building?
2. **Budget.** Compare total cost of ownership over the life of the system, not only the first price. Building usually needs more money upfront and can consume unplanned resources.
3. **Time to market.** Buying is usually faster, and building can take months or longer.
4. **Resources and expertise.** Does the organization have, or can it afford to hire, people who can build and maintain the system?
5. **Scalability and future needs.** Will the solution grow with the organization and adapt as needs change?

A **hybrid** approach mixes the two. The most common version buys the commodity core and builds the parts that distinguish the business, or buys a product and builds the integration that connects it to the rest of the organization's systems. Low-code tools, which let people assemble applications with little hand-written code, blur the line further: they can speed up a custom build, and many packaged products now include low-code editors for configuration. Be careful with figures. Comparisons of build and buy, including low-code claims such as percentages faster, often come from vendors and consultancies that sell one option, so ask what was measured and by whom.

The build-buy choice connects to the earlier lenses. In TOE terms, "resources and expertise" is organizational context, while "maturity of the vendor market" is environmental. In hype-cycle terms, buying a technology at the Peak means paying for promises, while a product that has reached the Slope or Plateau usually carries less risk.

## Pulse Fitness worked example

Suppose Renee Okafor forwards a competitor's announcement and asks whether PBMS should let members link a wearable watch so their workouts appear in their profile. This request is an illustrative assumption, not part of the case packet, whose scope excludes nutrition and wellness tracking. Adding it would therefore be a scope change. Here is how an analyst reasons through it, using the lenses of this lecture.

**Hype phase.** Managers are excited, a vendor brochure promises setup in an afternoon, and nobody can name a studio of Pulse's size running it daily. That points to the Peak of Inflated Expectations.

**TOE.** Technology: three disconnected tools make any new integration harder. Organization: a small corporate team, high front-desk turnover and skeptical instructors limit what Pulse can absorb. Environment: the ClassSpot sunset in eight months is non-negotiable, the payment gateway is a fixed dependency, and health data may carry privacy duties.

**Diffusion.** Early adopters would likely be the members who already track workouts. Most members would follow only after seeing value, and the feature gains value as more members use it.

**Build or buy.** Score each factor from 1 (strongly favors build) to 5 (strongly favors buy). The scores below are illustrative judgments for the exercise.

| Factor | Pulse Fitness reasoning | Score |
|---|---|---|
| Business needs | The need is standard: show synced workouts on a member profile. Pulse's distinctive value is the class experience, not tracking. | 4 |
| Budget | The indicative one-time budget is already at the $310,000 ceiling with $22,000 reserved for contingency; a subscription falls in the separate operating line. | 4 |
| Time to market | The ClassSpot deadline leaves no slack for custom work. | 5 |
| Resources and expertise | The case describes no in-house development team. | 5 |
| Scalability and future needs | A vendor that maintains device connections scales to new devices, but Pulse wants control of its own member data. | 3 |

The average is (4 + 4 + 5 + 5 + 3) / 5 = 4.2, which leans strongly toward buying. The lean is a conversation starter, not a verdict: the strongest constraint, the deadline, would have pointed to deferral even if the average were lower.

**Recommendation.** Keep wearable sync out of the PBMS core scope for go-live. After go-live, run a small pilot at one studio. If it proves valuable, acquire the device connection from a vendor and build only a thin mapping to Pulse's own member records, which is a hybrid. The formal build, buy or outsource decision for PBMS as a whole is the subject of Week 8 and is not made here.

**Talking to the sponsor.** Expect the reply, "Competitors have it, so won't we lose members if we wait?" Answer in three parts. First, acknowledge the worry and put it in context: members leave when their experience worsens, and today double-booking, overfilled classes and roughly 150 complaints a month hurt that experience, so fixing booking is the stronger retention lever. Second, offer a path instead of a refusal: the idea is scheduled as a post-go-live, one-studio pilot with written success measures. Third, say what would change your mind, such as evidence that a studio of Pulse's size runs it daily with good results, or a sponsor decision to move the scope line and accept the schedule risk.

## Common mistakes

- **Treating technology and society as a one-way street.** Saying "the technology caused this" ignores the choices and values that shaped the technology and the ways people adapted it. Look in both directions.
- **Reading an adoption chart as a prediction.** An S-curve shows what happened to technologies that spread. It does not say yours will saturate, and a cumulative line that flattens is not a failing technology. Ask what is measured, for whom and by whom.
- **Using TOE as a single-context list.** Teams list only technology factors, such as features and compatibility, and forget the organizational and environmental contexts that so often decide whether adoption succeeds.
- **Confusing hype with value.** The Peak is not proof that a technology works, and the Trough (not "Through") is not proof that it fails. The phase describes expectations, so read the evidence.
- **Comparing only the sticker price.** Build versus buy is decided on lifetime cost, time, expertise, fit and future needs. Buying has hidden costs and building has hidden risks.

## Check yourself

{{check
q: Pulse's wearable-sync idea has just been dropped by a neighboring chain after the data arrived late and mismatched, and enthusiasm among Pulse managers is falling. Which hype-cycle phase does this describe?
a: Innovation Trigger
a: Peak of Inflated Expectations
a: Trough of Disillusionment | correct
a: Plateau of Productivity
why: Real results falling short of promises and enthusiasm fading are the signature of the Trough of Disillusionment.
}}

{{check
q: Pulse front-desk associates turn over often and need tools that are fast to learn. Which TOE context does this factor belong to?
a: Technology context
a: Organization context | correct
a: Environment context
why: Workforce characteristics and the capacity to learn and absorb a tool are internal to the organization.
}}

{{check
q: A chart shows the cumulative share of organizations using a cloud service rising and then flattening. What is the safest conclusion?
a: The service is now in the Trough of Disillusionment
a: Most of the organizations that will adopt it have done so, so growth is slowing | correct
a: The service is losing customers
why: A cumulative curve cannot fall, and flattening means the pool of remaining non-adopters is small. The chart says nothing about expectations or satisfaction.
}}

{{check
q: Pulse needs a standard function, has a hard deadline close at hand and has no in-house developers. Which acquisition lean fits best?
a: Build custom software for maximum control
a: Buy a packaged or software-as-a-service product and configure it | correct
a: Wait for the technology to reach the Plateau before deciding anything
a: Build the core first and consider buying later
why: A standard need, a close deadline and little in-house expertise are three of the five factors that push toward buying.
}}

## In-class activity

**Team size:** 3 or 4. Total time: 30 minutes.

Each team receives one hypothetical Pulse Fitness proposal: (A) wearable sync, (B) a generative AI assistant that answers member questions at the front desk, or (C) Internet of Things sensors that report equipment usage and condition. Treat each as an assumption for this exercise, not part of the case packet.

**Steps:**

1. (0 to 3 min) Read the proposal. Agree on one sentence stating what the technology does for Pulse.
2. (3 to 10 min) Place the technology on the hype cycle and list three pieces of evidence that support your placement. Name who the likely early adopters would be among members or staff.
3. (10 to 18 min) Fill in a TOE table with at least two factors in each of the three contexts, using facts from the case packet.
4. (18 to 26 min) Score the five build-versus-buy factors from 1 to 5 with a one-sentence reason each, then state a build, buy or hybrid lean.
5. (26 to 30 min) Write a two-sentence recommendation: adopt now, pilot, delay or reject, with the deciding reason.

**Deliverable:** one page with the hype placement and evidence, the TOE table, the factor scores with reasons, and the recommendation. One person per team submits it.

**Rubric:**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Hype phase is justified by evidence, TOE factors sit in the correct contexts, and build-versus-buy factors are applied as defined | 10 |
| Pulse Fitness fit | Reasoning uses specific facts from the case packet (the deadline, staffing, tools, budget) rather than generic statements | 8 |
| Clarity | The recommendation follows from the scores, and a reader can see why in one page | 7 |

## Summary

Technology and society shape one another, so an analyst reads any technology in its social context. Innovations diffuse along an S-curve through successive adopter groups, driven by perceived advantage, compatibility, low complexity and the influence of others, and any adoption chart should be read with questions about what is measured and by whom. The TOE framework sorts adoption factors into technology, organization and environment contexts and keeps analysts from looking in only one place. The hype cycle describes expectations in five phases, from Innovation Trigger to Plateau of Productivity, and each phase suggests a different organizational response. A brief history shows how the emphasis moved from automation to integration to platforms. Finally, build, buy or hybrid is decided on business needs, lifetime budget, time to market, expertise and future needs, and a hybrid often wins for a mix of standard and distinctive needs.

## What's next

Lecture 2B, "Social informatics lead-in: technology and society as a two-way process," picks up the first idea from today and asks harder questions: whether technology is ever value-neutral, who wins and who loses when a system arrives, what unintended effects follow, and how ethics enters the analyst's work. Week 3 then moves into planning and feasibility, where the adoption reasoning from this lecture feeds the business case.

## Sources & further reading

- Tornatzky, L. G., & Fleischer, M. (1990). *The Processes of Technological Innovation*. Lexington Books. The source of the technology-organization-environment framework.
- Dennis, A., Wixom, B. H., & Tegarden, D. *Systems Analysis and Design: An Object-Oriented Approach with UML* (DWT), Chapter 1. Introduces the build, buy and outsource alternatives; Week 8 returns to them.
- Gartner Hype Cycle, Gartner, Inc. The five-phase model of expectations over time; consult the current published charts for where specific technologies sit.
- Rogers, E. M. (2003). *Diffusion of Innovations* (5th ed.). Free Press. The standard reference for diffusion, the S-curve and the adopter categories.
- Cohen, W. M., & Levinthal, D. A. (1990). Absorptive capacity: A new perspective on learning and innovation. *Administrative Science Quarterly*. Origin of the absorptive-capacity concept.
- Davis, F. D. (1989). Perceived usefulness, perceived ease of use, and user acceptance of information technology. *MIS Quarterly*. The individual-level counterpart to TOE.
- Thoughtworks and Forbes Technology Council (2025) articles on enterprise build versus buy decisions, which the five-factor list draws on; both are practitioner commentary and worth reading critically.
