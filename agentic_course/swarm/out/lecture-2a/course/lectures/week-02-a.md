---
week: 2
lecture: a
title: Technology and society, diffusion, TOE and the hype cycle
status: deck-based
minutes: 60
objectives: CO-11, CO-7
---

## Overview

An analyst's career is full of one question in many disguises: should we adopt this technology? This lecture gives you four lenses for answering it without relying on a hunch or the loudest voice in the room. Lens one is the two-way relationship between technology and society, which tells you that every tool carries assumptions and changes the people who use it. Lens two is diffusion, which explains how a new technology spreads and why adoption follows an S-shaped curve. Lens three is the technology-organization-environment (TOE) framework, which sorts the factors inside and around an organization that decide whether adoption works, and lens four is the Gartner Hype Cycle, which describes how expectations rise and fall. We then take a short tour of technology in organizations from the 1950s to the 2020s, and finish with the most practical question of all: build it, buy it or do some of each. Pulse Fitness is the running case, and every lens is applied to one hypothetical request: letting members link a fitness watch to their profile.

## Why it matters

Sooner or later a sponsor forwards you a press release and writes one line: why don't we have this? Two managers agree, a vendor sends a brochure, and the project clock keeps running. A systems analyst who answers with "yes" or "no" on instinct will be wrong often and unable to explain why. An analyst who can say what the technology assumes, who would adopt it first, whether the organization can absorb it now, how much of the excitement is evidence and what building versus buying really costs gives the sponsor something to act on. Those answers feed the feasibility study and business case in Week 3 and the formal design-strategy decision in Week 8.

## Learning objectives

- Explain technology and society as a mutually shaping, socio-technical process, using a Pulse Fitness example for assumptions, trajectory and consequences. (CO-11)
- Describe how a technology diffuses (drivers, the S-curve and the five adopter groups) and question an adoption chart before relying on it. (CO-11)
- Sort the factors in an adoption decision into the technology, organization and environment contexts of the TOE framework. (CO-11)
- Place a technology on the five phases of the Gartner Hype Cycle from observable evidence, and name a sensible response for that phase. (CO-11)
- Compare building, buying and a hybrid using five decision factors and the dominant constraint, and defend a lean for one Pulse Fitness feature. (CO-7)

## Key terms

- **Socio-technical process**: change in which people, roles, rules and habits on one side and software and devices on the other are tangled together and change each other over time.
- **Diffusion**: the process by which a new technology spreads, over time, among individuals, organizations and societies.
- **S-curve**: the shape of cumulative adoption over time: a slow start, a steep middle and a flattening at saturation.
- **Adopter groups**: innovators, early adopters, early majority, late majority and laggards, named by when they adopt.
- **TOE framework**: Tornatzky and Fleischer's technology-organization-environment framework, which explains an organization's adoption decision using three contexts.
- **Absorptive capacity**: an organization's ability to recognize the value of new knowledge, take it in and apply it.
- **Hype Cycle**: Gartner's model of how expectations for a technology rise, fall and settle over time, in five phases.
- **Trough of Disillusionment**: the third Hype Cycle phase, when early results disappoint and interest drops; the word is trough, a low point, never "through".
- **Build, buy and hybrid**: building is custom software written by your own team, buying is a packaged or hosted product you configure, and a hybrid mixes the two.
- **Total cost of ownership**: the full cost of a system over its life, including upkeep, upgrades, integration, training and growth, not only the first price.
- **Dominant constraint**: the single fact, such as an immovable deadline or a legal duty, that outweighs the others in a decision.

## Technology and society shape each other

Start with a claim that sounds simple and has large consequences: technology is not built in a vacuum. People design it at a particular time, with particular values, habits and limits, and the result carries their fingerprints. Once it is in use it changes the people around it, and those changes feed what they ask for next. This is a mutual process over time, and calling it socio-technical is a reminder that you cannot understand the technical half without the social half.

### Technology records assumptions

ClassSpot is a consumer scheduling app. Its designers quietly assumed one location, one provider and a simple schedule, and nobody wrote that on a requirements list because it was simply what they took for granted. That is why ClassSpot has no real waitlist and no view across studios, and why it strains now that Pulse Fitness runs four. When you meet a technology you are meeting a record of decisions made by particular people in a particular era. Ask what the tool assumes about the world, and whether your world still matches.

### Technology reshapes people

The reverse also happens. Because ClassSpot has no waitlist, members learned to double-book to protect their plans, popular classes overfill, and the front desk fields an estimated 150 or more complaints a month. Instructors built personal followings through the app, and those followings are now a social fact the new system must respect. Society shaped ClassSpot, and ClassSpot reshaped Pulse. The practical lesson is that you cannot swap one technical piece and expect people to behave as before. Changing the tool changes the work, the expectations and sometimes who holds power.

### Trajectory and consequences

Two more ideas complete the picture. First, technology has a trajectory: it develops in steps that depend on earlier steps, so yesterday's choices constrain today's. Pulse did not design its three disconnected tools as a set. It chose a paper binder for equipment, FitBill for billing and ClassSpot for booking, each to solve a problem at the time, and that accidental patchwork is now the starting point for the Pulse Booking & Membership System (PBMS). Second, technology has consequences, intended and unintended, good and harmful. A working waitlist should reduce the roughly 12% no-show rate, but it might also tempt members to hold spots in several classes at once. Good analysts look for both kinds early.

### The analyst's standing habit

The loop runs through you. When you decide whose needs a system will serve, which users get a voice and which edge cases to ignore, you help set the direction of the loop. A front-desk associate who turns over every semester is a stakeholder, and so is a member who can cancel. Treat three questions as a standing habit rather than a one-time topic: what does this technology assume, who does it change, and who bears the cost? Lecture 2B presses on these questions much harder, asking whether technology is ever neutral and who wins and loses. Here, hold the frame: technology and society shape each other, over time, with consequences.

## How technologies spread: diffusion

Diffusion is the study of how a new technology spreads after it first appears. The word that matters is spreads. Diffusion is not a launch day. It is a process that accumulates over time among individuals, among organizations and across whole societies. Mobile phones, the Internet, television, cloud computing and, more recently, generative artificial intelligence (AI) each spread through different channels at different speeds.

### Four things in every diffusion

Four elements shape any diffusion. The **innovation** itself: what it does and how it behaves. The **communication channels**: how people hear about it and talk about it. The **social system**: the community whose norms and networks decide who listens to whom. And the **adopters**: the people or organizations choosing whether to try it. For an organization the hoped-for payoff is digital transformation, new economic opportunities and gains in productivity and efficiency. Hoped-for is the key phrase, which is why we study what speeds or slows the spread.

### Drivers

Researchers point to a handful of drivers, and they are worth knowing cold.

| Driver | The question adopters ask | On a new Pulse member booking app |
|---|---|---|
| Economics | What does it cost, and what does it save? | A waitlist that fills seats and cuts no-shows |
| Perceived advantage | Do I believe it beats what I use today? | The waitlist finally works, unlike ClassSpot's |
| Compatibility | Does it fit existing systems, skills and habits? | It runs on the phone members already carry and works with the existing payment gateway |
| Complexity | How hard is it to understand and use? | Front-desk associates who turn over each semester must learn the console quickly |
| Influence of others | Are my peers or competitors adopting it? | Members book classes with friends, which pulls the friends in |

Notice that perceived advantage is about belief, not measured benefit. A technology can be better and still spread slowly because adopters cannot see the advantage, or it does not fit what they already do.

### The S-curve

Plot the cumulative number of adopters against time and you usually get an S.

{{svg: w02a-s-curve.svg | S-shaped cumulative adoption curve divided into five adopter groups from innovators to laggards, with a Pulse member-app example under each group | Cumulative adoption: slow start, steep middle, flattening at saturation. The horizontal spacing is schematic, not data.}}

The start is slow because only a few venturesome people will try something unproven, and the risk of being wrong falls on them. The middle is steep because the technology has proved itself and people copy their neighbors. The top flattens because most of the people who will ever adopt already have, a ceiling called saturation. The word cumulative matters: each point is the total so far, not the number adopting this month, so the curve cannot fall. A flat stretch at the top means the pool of remaining non-adopters is small, not that the technology is failing. If you remember one thing, remember that fast growth and flattening are both normal.

### Five adopter groups

Researchers also split adopters into five groups by when they adopt. **Innovators** go first and want anything new. **Early adopters** follow, and they are respected enough that others watch them. The **early majority** waits until something is proven. The **late majority** waits until most people have it. **Laggards** adopt last, often because they see little reason to change. For a Pulse member app, innovators are the few members who already book on three apps, early adopters are the regulars who tell their class neighbors, the early majority signs up once friends say it works, the late majority signs up when the front desk starts nudging, and laggards still prefer to phone. These labels describe timing, not intelligence. Each group needs different support, so a launch plan should include a front-desk script for the late majority and an easy phone path for laggards instead of treating everyone as an early adopter.

### Reading an adoption chart

Adoption evidence usually arrives as charts: market share for cloud computing, or a survey of which technology categories organizations are investing in, such as networking, security, digital workplace, IT automation, and computing and storage. Treat every chart as a claim and ask five questions.

| Question | Why it matters |
|---|---|
| What is measured? | Share using, share planning to use and money spent are different things. |
| Who is in the population? | A survey of large enterprises tells you little about a four-studio fitness company. |
| Is the curve cumulative? | If so, a flat line means saturation, not failure. |
| Who produced it? | Vendors and consultancies publish adoption charts as part of selling. |
| What is missing? | A chart of well-known technologies quietly leaves out the ones that faded before anyone drew the curve. |

Cloud computing shows why the questions matter. Organizations rarely move everything at once. They move particular workloads at different times, perhaps email first, then reporting, and later something more sensitive. A single "share adopted" line adds all of that into one smooth curve and hides the variation underneath. For Pulse, "is cloud adoption high?" is the wrong question. The useful one is whether tools like booking, check-in and equipment records are commonly run that way by organizations of Pulse's size, and whether they work there. This lecture quotes no adoption percentages on purpose: a number without its source, population and date is worse than no number.

Diffusion tells you how a technology spreads in general. It cannot tell you whether your organization is ready. For that you need a framework that looks inside the organization.

## The TOE framework

Two organizations facing the same technology can make opposite decisions, and both can be right. To explain that, Tornatzky and Fleischer proposed the technology-organization-environment (TOE) framework in their 1990 book on the processes of technological innovation. Its key feature is the level of analysis. Some theories, such as the Technology Acceptance Model, are about individuals: does this person find the tool useful and easy to use? TOE works at the level of the organization: what about this firm, its situation and its surroundings makes adoption likely or unlikely? The two views are complements. An organization decides to adopt, then individuals must actually use the thing, and a good analyst keeps both in view.

{{svg: w02a-toe-pulse.svg | Three boxes labeled Technology, Organization and Environment, each listing Pulse Fitness facts about a possible wearable-sync feature, with arrows to a decision box | TOE for a hypothetical wearable-sync request: look in all three places before committing.}}

### Technology context

The technology context covers the technologies the organization already uses and those available around it, current and emerging, that bear on its operations and its ability to innovate. Typical factors are how complex the existing infrastructure is, how compatible a new technology is with what is there, and how mature the technologies involved are. A mature technology has been tested by many users and behaves predictably. An immature one may be exciting and brittle. For Pulse the headline fact is the three disconnected tools: ClassSpot, FitBill and a paper binder. Any new capability lands on a patchwork where nothing shares data automatically, so compatibility is the big question. Will the new thing plug into what exists, or become a fourth island?

### Organization context

The organization context is about internal characteristics and resources that help or hinder adoption: size, spare resources (sometimes called slack), whether senior leaders back the change, how decisions are governed, and absorptive capacity. A company with plenty of money can still adopt badly if nobody on staff can judge a vendor's claims, wire the tool into daily work and teach others. At Pulse the corporate team is small, front-desk associates turn over often and need software that is fast to learn, and instructors are loyal to the brand but skeptical of corporate software. On the plus side the owner, Renee Okafor, is an engaged sponsor. Support from the top is strong, while capacity to absorb change is limited.

### Environment context

The environment context is everything outside the firm that presses on its decisions: industry structure, regulation and standards, the nature of the market and competition, and how mature the vendor market is. Pulse has several such forces. ClassSpot is discontinuing its small-business tier in 8 months, a deadline set by someone else. The payment gateway is a fixed outside partner that PBMS works with and does not replace. Competitors announce features, which creates pressure to match them. And if a feature touches health-related data, privacy rules may apply, and Pulse would need to check which ones before collecting anything. Environmental factors are easy to forget because they are not on the org chart, yet they often decide whether and when you can act.

### Sorting a fact into a context

When a factor feels ambiguous, ask which of the three questions it actually answers: how does the technology fit, can we absorb it, or what presses from outside? Try four Pulse facts.

| Fact | Context | Reason |
|---|---|---|
| ClassSpot ends its small-business tier | Environment | A deadline set by an outside vendor that Pulse cannot negotiate |
| Instructors are skeptical of corporate software | Organization | An internal attitude that decides whether a new tool is used |
| Three tools that do not talk to each other | Technology | The existing infrastructure and the compatibility problem it creates |
| The payment gateway publishes a usable interface | Technology | The company is outside, but the interface is an external technology Pulse can use |

The last row is the tricky one. The gateway company is an outsider, so it is tempting to file it under environment, but what matters here is the interface, and the technology context explicitly includes external technologies.

### Limits of TOE

TOE lists factors without weighting them, so you must supply the judgment. A single factor can also cut both ways: a large company may have more resources and more inertia. Use TOE as a structured checklist for a conversation with stakeholders, not as a formula that outputs an answer.

## The Gartner Hype Cycle

Diffusion told us how technologies spread and TOE told us how to read the organization. The third lens is about the mood around a technology. The Gartner Hype Cycle models how expectations for a new technology tend to move over time. Time runs along the bottom. Up the side is expectations, not real value, and that distinction is the whole point. The curve rises sharply, peaks, drops to a low point, then climbs a gentler slope to a flat plateau.

| Phase | What happens | At Pulse (illustrative) | Sensible response |
|---|---|---|---|
| 1. Innovation Trigger | A breakthrough, demonstration or launch sparks interest; a story but little proof | A rival's press release announces watch syncing | Watch and learn; a cheap experiment at most |
| 2. Peak of Inflated Expectations | Excitement outruns today's capabilities; successes travel, failures stay quiet | Every manager wants it next quarter; no comparable studio is known to run it every day | Slow down; ask for evidence; keep it out of a fixed-deadline scope |
| 3. Trough of Disillusionment | Results disappoint, adoption is slow, weak vendors fold | A neighbor's data arrives late and in mismatched formats; the feature is hidden | Look past the mood; if the need is real, learn from the survivors |
| 4. Slope of Enlightenment | Early adopters get past hurdles; lessons spread; second-generation products appear | Two pilot studios find members want a weekly summary and clear consent screens | Pilot with written success measures |
| 5. Plateau of Productivity | Benefits are demonstrated, risk is low, adoption becomes ordinary | New studios assume wearable sync is standard; buyers compare price and support | Treat as standard; choose by fit, cost and support |

Please spell the third phase correctly: it is the Trough of Disillusionment, like a low point in a wave, not "through". Notice how the questions change across the curve. First: is this real? Then: does it work? Then: how do we use it well? Finally: which vendor is cheapest?

The trough deserves a note. It is a mood, not a verdict. The underlying need, members wanting to see their workouts in one place, may be perfectly real. What failed was the first generation of products and the over-promising around them, which is why the trough can be a good time to start learning: survivors have fixed early flaws, the promises are smaller and prices tend to be sober.

{{widget: hype-cycle | Explore the five phases and watch the wearable-sync ring move along the curve, then switch to Place a signal and decide which phase each piece of evidence points to.}}

### Hype Cycle versus S-curve

The two curves answer different questions. The S-curve counts adopters. The Hype Cycle describes expectations. A technology can sit in the trough and still be picking up quiet, realistic adopters, because the people who adopt after the trough have more sober goals. Both are useful. Never confuse them.

### Four cautions

- It is a model, not a law. Not every technology completes the cycle, and some never reach the plateau.
- Different technologies move at different speeds, and nothing graduates on a schedule.
- Read the phase from evidence: how loud the promises are, whether anyone like you runs it daily, what vendors are doing, whether early adopters have published lessons. Newness and gut feeling are not evidence.
- Gartner publishes new charts regularly, so where a technology such as generative AI sits changes from year to year. Check the current chart rather than a remembered one.

My reading of wearable sync at Pulse today is the peak, which argues for caution about adding it to a project with a fixed 8-month deadline.

## A short history of technology in organizations

Each decade changed what organizations expected technology to do, and so what analysts were asked to do. The characterizations below are deliberately broad.

{{svg: w02a-history-timeline.svg | Timeline with eight decade markers from the 1950s to the 2020s, each with a short note on what organizations focused on | Technology in organizations by decade: from automating tasks to integration to platforms. Pulse's three disconnected tools are typical products of this history.}}

- **1950s.** Efficient automation of existing processes, beginning in manufacturing and industrial engineering. The question was how to do today's work faster and with fewer errors.
- **1960s.** Procedural third-generation languages (3GLs) such as COBOL arrived, and computers became faster and more reliable. Organizations began writing larger programs. First automate what you do, then improve the tools for building automation.
- **1970s.** System development began to look like an engineering discipline, with talk of method, structure and professional practice instead of craft alone.
- **1980s.** A cluster of breakthroughs: fourth-generation languages (4GLs) that said more with less code, computer-aided software engineering (CASE) tools that automated parts of the analyst's own work such as drawing and checking diagrams, and object-oriented methods that organize software around things in the business, like members and bookings.
- **1990s.** The focus shifted to integration: graphical user interface (GUI) applications, client-server architecture that split work between users' machines and shared servers, and the Internet. This is also when the Unified Modeling Language (UML), the notation you use in this course, was consolidated from several competing object-oriented notations.
- **2000s.** Web applications matured, and the Agile Manifesto appeared in 2001 (Week 4 returns to it). This decade is often skipped in summaries, and skipping it makes the story jump from the Internet straight to the cloud.
- **2010s.** Web application development, wireless technology and smartphones, component-based applications, and application service providers (ASPs), who hosted software for customers who did not want to run it themselves. That is the ancestor of software as a service (SaaS).
- **2020s.** Data platforms, generative AI, cloud computing, blockchain, the Internet of Things (IoT), machine learning and augmented reality. These sit at very different places on the Hype Cycle at the same time.

Two accuracy notes. Some summaries list UML under the 1980s; the underlying ideas belong to that decade, but the standard notation belongs to the 1990s. And the history above is a teaching summary, not a ranking: many technologies overlapped across decades.

Two patterns are worth remembering. First, the center of gravity keeps moving: from doing a task faster, to building software faster, to engineering the process, to tooling and modeling, to connecting systems, to running on shared platforms. Second, and more comforting, the analyst's core job did not change. In every decade the person who understands the business need before choosing the technology is the person who prevents expensive mistakes. Pulse shows both patterns. Its three disconnected tools are typical products of this history, each acquired to solve one problem. PBMS is an integration project in the 1990s sense, but delivered with 2020s options for hosting, buying and assembling.

## Build, buy or hybrid

Sooner or later an adoption decision becomes an acquisition decision: where does the system come from? There are two poles. **Build** means custom software written and run by your own team. **Buy** means a packaged or hosted product you configure rather than code. A **hybrid** combines them. A third option, outsourcing, in which an outside firm builds the system for you, is treated alongside the others in the Dennis, Wixom and Tegarden (DWT) textbook, and Week 8 handles all three as a formal design strategy. Today we stay with build, buy and hybrid. Moving toward build gives more control and costs more effort. Moving toward buy gives more speed and costs some control. Neither end is better; they suit different situations.

### Standard versus distinctive needs

Before weighing build against buy, build a useful habit: separate what is commodity from what makes your organization different. Take five capabilities in the Pulse system. Payment processing is the clearest commodity, and the case packet says Pulse keeps its existing payment gateway and integrates with it. Waitlist booking, front-desk check-in and equipment tracking are mostly standard needs, since many studios want a waitlist, a fast check-in and a list of broken equipment, and many products exist for them. The possibly distinctive parts are how Pulse runs its business: cross-studio utilization reporting for corporate, and the rules around the Elite tier's priority waitlist. Reasonable teams can differ, and some will argue even those are standard enough. The habit matters more than the verdict.

### What building gives and costs

Building gives customization, because the system can match your processes exactly however unusual they are, and control over how it is developed, when it is deployed and how it changes. It costs more money up front, and the first price is rarely the last because building tends to consume unplanned resources. It usually takes longer, sometimes much longer. It needs skilled people, and you need them again later to maintain the result. Delivery risk is yours: if the project slips or the design is wrong, nobody else absorbs it. For Pulse the case packet describes a small corporate team and no in-house development group, so building would mean hiring or contracting for skills Pulse does not have today.

### What buying gives and costs

Buying gives speed, since a finished product can be in use much sooner. A product used by many customers is more tested than something written last month. The vendor provides support and ships upgrades, including new features and security patches. It costs a product that may not fit your processes perfectly, ongoing license fees, dependence on a vendor whose priorities are not yours, and the work of fitting the product into your existing systems. Do not believe that buying is free of hidden costs. Configuration, integration, data migration and training all take effort, and heavy customization of a package makes upgrades harder because every vendor update must be re-tested against your changes. Buying shifts risk and cost around. It never makes them vanish.

### Five decision factors

| Factor | Pushes toward build | Pushes toward buy |
|---|---|---|
| Business needs | Needs are specific or unusual | Needs are standard |
| Budget (total cost of ownership) | Can fund a large up-front effort | Prefers a smaller up-front cost |
| Time to market | The deadline allows months or more | The deadline is close |
| Resources and expertise | Skilled developers on staff | Little in-house capability |
| Scalability and future needs | The system must evolve exactly your way | The vendor roadmap fits your growth |

Take budget carefully. Do not look only at the first price; look at total cost of ownership, the full cost over the system's life including upkeep, upgrades, integration, training and growth. A cheap license that needs expensive workarounds is not cheap. A costly build that you run for years may be reasonable. Pulse even keeps ongoing hosting and subscription costs on a separate operating line, so that distinction matters in its case. No factor is a trump card alone. They are five questions that structure the conversation.

### Hybrids and low-code tools

A hybrid is more common than pure build or pure buy. One version buys the commodity core and builds the parts that distinguish the business. Another buys a product and builds the integration that connects it to everything else. Low-code tools blur the lines further: they let people assemble applications with little hand-written code, which can speed a custom build, and many packaged products now include low-code editors for configuration. A caution about numbers: comparisons of build and buy, including claims that low-code makes something a certain percentage faster, often come from vendors and consultancies that sell one of the options. That does not make them false. It means you should ask what was measured, in what setting and by whom, and treat published figures as claims to test.

### The dominant constraint

The lenses connect. In TOE terms, resources and expertise belong to the organization context and the maturity of the vendor market belongs to the environment. In Hype Cycle terms, buying at the peak means paying for promises, while a product on the slope or plateau usually carries less risk. A practical rule: score the five factors, then ask which single constraint is dominant. If the deadline cannot move, as with ClassSpot, it may outweigh everything else. If a regulation demands a particular behavior, that may be your dominant constraint. The scores start the conversation, and the dominant constraint helps you finish it.

## Pulse Fitness worked example

Suppose Renee Okafor forwards the competitor's announcement and asks whether PBMS should let members link a wearable watch so their workouts show up in their profile. Here is the reasoning pattern, one lens at a time.

**Scope check first.** This request is my assumption for the exercise. It is not in the Pulse Fitness case packet, and the packet's out-of-scope list names nutrition and wellness-tracking features. So wearable sync is not just a technical question: adding it would be a scope change, and the sponsor should make that choice consciously instead of letting it slip in because a brochure sounded good.

**Lens 1, Hype Cycle.** Evidence: every studio manager wants it next quarter, a vendor deck claims go-live in days, and nobody has shown a comparable studio running it every day. Loud promises and thin evidence point to the Peak of Inflated Expectations. Note what was not used as evidence: how new the idea is, or how anyone feels. The reading carries a to-do: find out whether any organization like Pulse runs this daily, and what it learned. Response at the peak: slow down, ask for evidence, keep it out of a fixed-deadline scope.

**Lens 2, TOE.**

| Context | Finding at Pulse | Effect on adoption now |
|---|---|---|
| Technology | Three disconnected tools; a new integration lands on a patchwork | Risk of a fourth island |
| Organization | Small corporate team, high front-desk turnover, instructors skeptical of corporate software; engaged owner | Strong support, thin capacity |
| Environment | ClassSpot sunset in 8 months; fixed payment gateway; possible privacy duties for health-related data | Hard deadline, legal checks needed |

No context says the idea is bad. All three say now is a difficult moment to absorb it. TOE agrees with the Hype Cycle reading for different reasons: one is about mood, the other about capacity and context.

**Lens 3, diffusion.** The first adopters would be members who already track workouts and would link a watch the day it is offered. Most members would follow only after they see value, such as a friend showing a weekly summary. Some would rather not link anything, especially if health data is involved. Influence of others applies too: a summary page is more interesting when more class neighbors use it. Expect a slow start, and plan consent and privacy carefully because the late majority and laggards will watch how Pulse treats data before joining.

**Lens 4, build or buy, for this feature only.** Scores run from 1 (strongly favors build) to 5 (strongly favors buy). They are illustrative judgments you may argue with.

| Factor | Reasoning | Score |
|---|---|---|
| Business needs | Showing synced workouts is a standard need; Pulse's distinctive value is the class experience | 4 |
| Budget | The one-time budget is already at the $310,000 ceiling, with $22,000 set aside for project management and contingency; a subscription sits on the separate operating line | 4 |
| Time to market | The ClassSpot deadline leaves no slack for custom work | 5 |
| Resources and expertise | No in-house development team is described, so building means hiring or contracting | 5 |
| Scalability and future needs | A vendor that maintains device connections keeps up as devices change, but Pulse also wants control of its member data | 3 |

{{svg: w02a-build-buy-scores.svg | Spectrum bar from build through hybrid to buy above five horizontal bars of scores for wearable sync, with an average line at 4.2 | Illustrative build-or-buy scores for wearable sync. The average (4.2) leans strongly toward buying, and the dominant constraint is the fixed deadline.}}

Add them: 4 + 4 + 5 + 5 + 3 = 21, and 21 divided by 5 is 4.2, which leans strongly toward buying. But look at how the number is used. It starts the discussion. The dominant constraint is the deadline, which would point toward deferral even if the average were lower. Scores summarize reasoning and never replace it. If someone changes a score, the useful question is why.

**Recommendation.** Keep wearable sync out of the PBMS core scope for go-live. The Hype Cycle reading says slow down, TOE says Pulse has limited capacity right now, and the deadline will not move. After go-live, run a small pilot at one studio with written success measures, and use what it teaches to write real requirements. If the pilot proves valuable, acquire the device connection from a vendor and build only a thin mapping to Pulse's own member records. That is a hybrid: the commodity part stays with a vendor and the Pulse-specific part stays under Pulse's control. This is a decision about one feature. The formal choice among building, buying and outsourcing for the whole system is Week 8 territory, and nothing here pre-decides it.

**Talking to the sponsor.** Renee asks, "Competitors have it, won't we lose members if we wait?" Do not dismiss that. A good reply has three parts. Acknowledge the concern and put it in context: members leave when their experience gets worse, and today that experience suffers from double-booking, overfilled classes and about 150 complaints a month, so fixing booking is the stronger retention lever right now. Offer a path, not a refusal: the idea is scheduled after go-live as a one-studio pilot with written success measures. And say what would change your mind: evidence that a studio of Pulse's size runs this daily with good results, or a sponsor decision to move the scope line and accept the schedule risk.

## Common mistakes

- **Treating technology and society as a one-way street.** "The technology caused this" ignores the choices and values that shaped it and the ways people adapted it. Look in both directions.
- **Reading an adoption chart as a prediction.** An S-curve shows what happened to technologies that spread. It does not promise yours will, and a flattening cumulative line is saturation, not failure. Ask what is measured, who is in the population, who produced it and what is missing.
- **Using TOE as a single-context list.** Teams list features and compatibility, which are all technology, and forget the organization and environment contexts that so often decide the outcome. A good TOE table has entries in all three columns.
- **Confusing hype with value.** The peak does not prove a technology works, and the trough does not prove it fails. The phase describes expectations, so read the evidence behind it, and do not treat the cycle as a calendar.
- **Comparing only the sticker price.** Build versus buy is decided on lifetime cost, time, expertise, fit and future needs. A low first price can hide recurring fees, integration, migration and training; a high one can buy control you will use for years. Name the hidden costs on both sides.

## Check yourself

{{check
q: Pulse's front-desk associates mostly turn over each semester, so the new console must be learned quickly. Which diffusion driver does this describe?
a: Perceived advantage
a: Compatibility
a: Complexity | correct
a: Influence of others
why: Complexity is how hard a technology is to understand and use. The harder it is, the slower it spreads, so a console that must be learned by constantly changing staff makes simplicity essential.
}}

{{check
q: A chart shows the cumulative share of organizations using a technology rising steeply and then flattening near the top. What is the most defensible reading?
a: The technology is failing because growth has stopped
a: Most organizations likely to adopt already have, so the pool of remaining adopters is small | correct
a: The technology will keep growing at the same rate
a: The technology has reached the Plateau of Productivity
why: A cumulative curve cannot fall, and flattening means saturation: few non-adopters remain. It says nothing about expectations, which is what the Hype Cycle describes.
}}

{{check
q: The payment gateway publishes a well-documented interface that PBMS can call. Which TOE context does this fact belong to?
a: Technology, because the interface is an external technology Pulse can use | correct
a: Environment, because the gateway company is outside Pulse
a: Organization, because Pulse's staff will integrate it
a: It does not belong to any context
why: The technology context includes external technologies available to the firm. The gateway company is an outsider, but the usable interface is a technology fact about compatibility.
}}

{{check
q: A vendor deck claims go-live in days, three managers want a feature next quarter, and nobody can name a similar organization running it daily. Where does this evidence point on the Hype Cycle, and what is the sensible response?
a: Innovation Trigger; run a cheap experiment and change nothing else
a: Peak of Inflated Expectations; slow down and ask for evidence | correct
a: Trough of Disillusionment; look past the mood and learn from survivors
a: Slope of Enlightenment; pilot with written success measures
why: Loud promises with thin evidence from comparable organizations are the signature of the peak, where the response is to slow down and keep the idea out of a fixed-deadline scope.
}}

{{check
q: A team compares two ways to get a feature. Option A costs less to license this year. Option B costs more this year but needs no workarounds and little maintenance. What should the team do before choosing?
a: Pick Option A because the first price is lower
a: Pick Option B because higher prices mean better quality
a: Compare total cost of ownership over the system's life, including upkeep, integration and training | correct
a: Use the Hype Cycle phase to decide
why: Build versus buy is decided on lifetime cost, not the sticker price. A cheap license needing expensive workarounds is not cheap, and a costly option run for years may be reasonable.
}}

## In-class activity

**Team size:** teams of 3 or 4. **Time:** 30 minutes. Your team is the analysis group advising Renee Okafor. Pick one of three hypothetical proposals (they are assumptions for the exercise, not part of the case packet): A, AI-generated class recommendations in the member app; B, phone-based QR-code self check-in at the studio door; C, sensors on equipment that report faults automatically. Apply all four lenses.

**Steps** (minute marks add to 30):

1. 0 to 3 minutes: choose a proposal and write one sentence saying what it would do for Pulse.
2. 3 to 9 minutes: place it on the Hype Cycle. Write the observable evidence you used (promises, who runs it daily, vendor behavior, published lessons) and the evidence you wish you had. Name the phase and its sensible response.
3. 9 to 16 minutes: build a TOE table with at least two entries in each of the technology, organization and environment contexts, using Pulse Fitness case facts.
4. 16 to 19 minutes: name who would adopt first, who would follow and who would hold out, and one support action for the late majority.
5. 19 to 25 minutes: score the five build-or-buy factors from 1 (build) to 5 (buy) with one-line reasons, compute the average, and name the dominant constraint.
6. 25 to 30 minutes: write a recommendation for go-live, a path forward and a three-part reply to the sponsor that says what would change your mind.

**Deliverable:** one page, with the Hype Cycle placement and evidence, the TOE table, the score table and a recommendation. Make the reasoning visible so a reader can disagree with a specific score instead of a vague feeling. Hand it in at the end of class.

**Rubric** (25 points):

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Phase read from evidence, not newness; TOE entries sit in the correct contexts; scores follow from stated reasons; no invented numbers | 10 |
| Pulse Fitness fit | Uses case facts (three tools, small team, 8-month deadline, budget ceiling, gateway) and labels assumptions as assumptions | 8 |
| Clarity | One page, readable table, a clear recommendation with a path and a stated change-of-mind condition | 7 |

## Summary

Technology and society shape each other, so any technology is read in its social context, with its assumptions, trajectory and consequences. Innovations diffuse along an S-curve through five adopter groups, driven by economics, perceived advantage, compatibility, low complexity and the influence of others, and every adoption chart deserves questions about what is measured and by whom. The TOE framework sorts adoption factors into technology, organization and environment, so that you do not look in only one place. The Hype Cycle describes expectations in five phases, from the Innovation Trigger to the Plateau of Productivity, and each phase suggests a different response. A brief history showed the emphasis moving from automation to integration to platforms while the analyst's core job stayed the same. Build, buy or hybrid is decided on business needs, lifetime budget, time to market, expertise and future needs, and the dominant constraint often decides. The reasoning pattern to carry away is four steps: evidence, not mood; three contexts, not one; adopters over time; lifetime cost and the dominant constraint.

## What's next

Lecture 2B takes the first idea from today and presses harder. Its title is Social informatics lead-in: technology and society as a two-way process. It asks whether technology is ever value-neutral, who wins and who loses when a system arrives, what unintended effects follow and where ethics enters the analyst's work. Those questions return near the end of the course in Lecture 15B. Before then, play with the hype-cycle widget and try to place signals you have not seen, finish the check-yourself questions, and bring your team to the activity ready to recommend. After that, Week 3 moves into planning and feasibility, where today's reasoning feeds the business case.

## Sources & further reading

- Tornatzky, L. G., & Fleischer, M. (1990). *The Processes of Technological Innovation*. The source of the technology-organization-environment framework.
- Dennis, Wixom & Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*: the course textbook; the Week 2 reading covers Chapter 1 and the build-versus-buy discussion. Outsourcing as a third alternative appears there, and Week 8 returns to it.
- Gartner Hype Cycle: Gartner's published model of the five phases of expectation, and its yearly charts for specific technologies. Check the current chart before citing where a technology sits.
- Everett Rogers, *Diffusion of Innovations*: the standard source for the S-curve and the five adopter groups. Verify any adoption percentages against the source and its date before quoting them.
