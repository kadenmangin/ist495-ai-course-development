---
week: 13
lecture: b
title: Deployment diagram workshop and nonfunctional requirements to architecture decisions
status: gap-filled
minutes: 60
objectives: CO-8, CO-9
---

*STATUS: gap-filled, review needed. This lecture has no instructor deck behind it. It was drafted from the course notes, the earlier lecture on the same layer and the textbook topics, so check any detail against the course textbook before relying on it.*

## Overview
Lecture 13A gave you the choices: server-based, client-based, client-server, cloud, and the deployment diagram that records the result. This lecture is a workshop in using them. We start with the raw material, nonfunctional requirements (NFRs), the statements of how well, how fast, how safe and how available a system must be. Most of them arrive as adjectives, so the first skill is turning "fast" into a sentence a tester can check. The second skill is tracing each requirement to an architecture decision, and each decision back to the requirements it serves, strains and costs. The third is a staged method for drawing the deployment diagram as a team, ending with failure scenarios that test the picture before anything is bought. Throughout, the Pulse Booking and Membership System (PBMS) is the case, now including the fifth studio, Northside. We finish with the document a sponsor actually reads: a short decision memo that lists what was chosen, what it costs and what is still unanswered.

## Why it matters
A systems analyst is often the only person in the room who can say both "the owner wants it never to be down on Saturdays" and "that is a number of minutes, and each minute removed has a price." Hosting vendors, developers and sponsors all use the same words with different meanings. A requirement with no number cannot be tested, a decision with no requirement behind it cannot be defended, and a diagram nobody has stress-tested fails in production, on a weekend, in front of members. The case packet gives you hard limits to defend against: a booking go-live before the ClassSpot sunset in 8 months, a one-time budget ceiling of $310,000, Wi-Fi that was not built for a business-critical system, and a fifth studio that must not force a redesign. Assignment 5, Part B2, asks you to recommend a physical architecture and tie it to at least three of those constraints. The trace you practice today is exactly the evidence that answer needs.

## Learning objectives

- Rewrite a vague nonfunctional requirement as a testable statement with a measure, a threshold, a condition and a test method, and check the arithmetic behind availability and capacity targets. (CO-8)
- Map each requirement to one or more architecture decisions, and for each decision state the requirements it serves, the requirements it strains and its cost. (CO-8)
- Build a deployment diagram in stages (boundary, clients, servers, artifacts, labeled paths, annotations, review) and review it against a checklist. (CO-8, CO-9)
- Test a deployment design with failure scenarios, identify single points of failure and compute the availability of parts in a chain with and without redundancy. (CO-8)
- Write a one-page decision memo for a sponsor that states the recommendation, its cost, its risks and the open questions, without inventing rules the case does not give. (CO-8)

## Key terms

- **Nonfunctional requirement (NFR)**: A statement of how well, how fast, how safely or under what limits the system must work, rather than what function it performs.
- **Measure, threshold, condition**: The three parts of a testable requirement: what is counted or timed, the number it must reach, and the circumstances in which it must reach it.
- **Percentile target**: A threshold stated for a share of cases, such as 95 percent of requests, so that a few slow cases do not hide behind an average.
- **Architecture decision**: A choice among alternatives about where software runs or how parts connect, recorded with the requirements it serves, the ones it strains and its cost.
- **Traceability (requirement to decision to test)**: The ability to follow a requirement forward to the decision that satisfies it and the test that proves it, and backward from a decision to the reason it exists.
- **Single point of failure**: One part whose failure stops the whole service.
- **Availability**: The share of time a service works, such as 99.9 percent of each month; for parts in a chain, the product of the parts' availabilities.
- **Redundancy**: Running more than one copy of a part so that the failure of one copy does not stop the service.
- **Execution environment**: Software that hosts other software on a node, such as an operating system, a browser or an application runtime; drawn with the stereotype «executionEnvironment».
- **Multiplicity (on a communication path)**: The number of nodes at an end of a path, such as 1..* tablets per studio, written beside that end.
- **Decision memo**: A short document that gives a sponsor the recommendation, the reasons, the costs, the risks and the questions only the sponsor can answer.

## Writing nonfunctional requirements a tester can check

### Adjectives are not requirements

Renee Okafor, the sponsor, says three things in the first meeting: PBMS must be fast, it must never be down on Saturdays, and the front desk must find it easy. Everyone nods, and nobody can build, test or price any of it. A vendor asked "fast how?" has no answer, and a tester has no pass mark. A testable nonfunctional requirement has four parts.

- **Measure:** what is timed or counted (seconds from search to confirmation; minutes of downtime; requests per second).
- **Threshold:** the number that counts as success.
- **Condition:** when and under what load it must hold (at the Saturday peak; across a calendar month; during the booking-open burst).
- **Method:** how a tester will check it (a stopwatch run with five associates; an uptime monitor's monthly report; a load test).

The sentence shape is: under a condition, the system shall meet a threshold on a measure, checked by a method. If any part is missing, the statement is a wish.

| Spoken | Testable rewrite | What the rewrite exposes |
|---|---|---|
| "It has to be fast" | NFR-01: Check-in takes 5 seconds or less from search to confirmation for 95 percent of members at peak (illustrative target). Method: timed runs at a studio on a weekend day. | "Peak" needs a definition, and the five seconds must be shared among the associate's taps and the system's work. |
| "Never down on Saturdays" | NFR-04: Booking and check-in are available at least 99.9 percent of each calendar month, excluding announced maintenance between 1 and 4 a.m. (illustrative). Method: uptime monitor, monthly report. | 99.9 percent is a price tag: about 43 minutes a month. Is that what the owner meant? |
| "Easy for the front desk" | NFR-10: A new front-desk associate completes a check-in unaided after one 30-minute training session (illustrative). Method: observed trial with new hires. | The requirement comes from staff turnover, so it is a cultural requirement with design consequences. |
| "Ready for Northside" | NFR-02: A fifth studio can be added by configuration and device setup only, with no change to the application code or data model. Method: add a test studio during testing and run a booking. | The requirement is about change, so it is checked by performing a change. |

NFR-01 and NFR-02 are carried over from the earlier requirements work; the others are new for this workshop. In a real project the numbers come from the requirements baseline, and any number that is not confirmed is marked as a proposal. In this lecture every threshold that does not come from the case packet is labeled illustrative, and a real team would confirm each one with the studio managers.

### Percentiles, not averages

NFR-01 says 95 percent, not "on average". An average of two seconds is compatible with one request in ten taking twenty. At the front desk a queue forms behind the slow one, and members remember the slow one. A percentile target says how many slow cases you tolerate: with 95 percent, one check-in in twenty may miss the mark. Pick the share to match the pain. A check-in queue deserves 95 percent. A seat decision that must never be wrong deserves a different kind of statement altogether, as NFR-06 below shows: not "99 percent right" but "never more bookings than seats."

### The arithmetic behind the numbers

Numbers in requirements should survive a calculation.

**Availability.** A 30-day month has 43,200 minutes. At 99.9 percent, 0.1 percent may be lost: 43.2 minutes. At 99.5 percent the allowance is 216 minutes, three and a half hours. Over a year (8,760 hours), 99.9 percent allows 8.76 hours and 99.5 percent allows 43.8 hours. Each extra nine is cheaper to write than to deliver, and not every function needs it. The seat count must be right; a reporting screen can be down for an hour.

**Capacity.** The case gives about 9,000 members across four studios, so an average of 2,250 per studio. A design for Northside and the eventual sixth studio the case mentions should be sized for six studios: 6 times 2,250 is 13,500 members. Weekend check-ins are about 250 per studio per day, which is 1,500 a day across six studios. Spread across a day, that is small. The burst is what matters. As an illustrative assumption, if 600 members tap Book in the two minutes after weekly booking opens, that is 600 divided by 120 seconds, five requests a second. Test at three times that figure, 15 a second, so the design has headroom. One modest server can do this, which tells you that raw load is not what drives this design.

### Three more requirements that drive PBMS

The workshop uses ten requirements in all, NFR-01 to NFR-10, shown together in the worked example. Beyond the four above, three matter most for architecture.

- **NFR-05, offline check-in:** When a studio's internet link is down, check-in keeps working for at least 4 hours, and queued check-ins reach the central system within 5 minutes of the link returning, with none lost (illustrative). This comes straight from the case packet's warning about Wi-Fi.
- **NFR-06, seat integrity:** No class session ever has more Confirmed and CheckedIn bookings than seats, even when 50 simultaneous requests arrive for the last seat; exactly one succeeds (the 50 is an illustrative test size).
- **NFR-07, access control:** Staff see only what their role needs: the front desk sees today's bookings for its own studio, managers see their studio's reports, corporate sees all studios.

## From requirements to architecture decisions

### What counts as a decision

An **architecture decision** is a choice between alternatives about where software runs or how parts connect, made for a reason. "Put the booking rules on a central application server in the cloud" is a decision. "Use three tiers" is a pattern name; the decision is the specific use of it, with its reasons. Record each decision in the same few fields so anyone can challenge it.

| Field | Example: the tablet cache |
|---|---|
| Decision (D4) | The front-desk tablet keeps a local copy of today's roster and a queue for check-ins |
| Requirements served | NFR-05 (works with the link down), NFR-01 (the lookup is local, so it is fast) |
| Requirements strained | NFR-06 (a queued check-in may disagree with the central record); NFR-07 (roster data now sits on a device) |
| Alternative rejected | A server room at every studio: works offline too, but costs hardware at every site and strains NFR-02 and NFR-09 |
| Cost | Small: client development, plus a sync mechanism to test |
| How verified | Unplug the studio link for 4 hours during testing and check in 30 members |

Notice the strained row. A decision with no strain is rare, and an analyst who lists none has not looked. Take D5, making each seat decision in one database transaction. It serves NFR-06 completely, and it strains booking speed a little, because the database briefly locks that class's seat row and simultaneous requests for the same class take turns. For Pulse that is exactly what we want, but it is a cost, so the load test includes 50 requests for one seat.

### The trace runs both ways

The mapping from requirements to decisions is many-to-many. One decision serves several requirements, and one requirement usually needs several decisions.

{{svg: w13b-requirement-to-decision.svg | Two columns. Four requirements with their tests on the left, seven architecture decisions on the right, joined by solid lines for serves and dashed lines for strains | Four requirements traced to decisions. The tablet cache serves offline check-in and strains seat integrity and access control. The database standby serves availability and strains seat integrity through failover lag.}}

Two checks follow from the picture, and they are the traceability ideas from the requirements weeks applied to design.

- **Forward check:** every requirement has at least one decision. A requirement with no decision is a promise nobody will keep.
- **Backward check:** every decision serves at least one requirement. A decision with no requirement behind it is either gold plating or a sign that a real requirement is missing from the list. Adding a separate web tier "because n-tier is more professional" is the classic orphan: more cost, one more hop and a lower availability, with no requirement asking for it.

### Signals and typical decisions

Experienced analysts read requirements for signals. The table is a starting point, not a rulebook.

| If a requirement says | A decision to consider | Watch for |
|---|---|---|
| The system must keep working when a link is down | Local cache and queue on the client | Data that disagrees after the link returns |
| Rules change often and users run many device types | One central application tier that holds the rules | The central tier becomes a dependency |
| Load comes in bursts | More copies of the application tier, or room to add them | Shared state between copies |
| A resource must never be double-sold | One authority that decides, in one transaction | Slower simultaneous requests for the same item |
| Different roles see different data | Enforce roles in the central tier, not on clients | Offline copies of protected data |
| More sites are coming | Treat a site as data (a record and settings), not as a software build | Per-site exceptions creeping in |
| Uptime must be provable | Redundancy plus monitoring | Redundancy without evidence |

### When requirements pull against each other

Requirements conflict, and the architecture is where the conflict becomes visible. NFR-05 wants check-in to work offline. NFR-06 wants seats decided in one place. Both are satisfiable once you decide what may happen offline: check-in, yes; new bookings, no, because a booking is a seat decision. That is a business rule, and the owner must confirm it. NFR-04 wants more redundancy and the budget wants less. NFR-07 wants data kept off devices and NFR-05 wants a roster on the tablet; the compromise is that the tablet holds only today's bookings for its own studio. The analyst's job is to surface each conflict, state the options and their prices, and take the decision to the people who own it. A Joint Application Development (JAD) session with the studio managers and the sponsor is a good setting, because the people who must live with each trade-off are in the room.

### Try it: the mapper

{{widget: nfr-architecture-mapper | Three tabs: tick architecture decisions and see which of ten requirements are met, partly met or not met with the cost against a budget; replay seven failure events against your decisions; and multiply availability for parts in a chain with and without two copies}}

Use the Map tab first. Start with Cheapest start and see which requirements are not met, then add one decision at a time and watch which requirements it moves. Try Over-engineered and look at what the summary says about decisions that serve nothing.

## The deployment diagram workshop

### Seven stages, one output each

Lecture 13A introduced the notation and a first diagram. A workshop adds discipline: a fixed order, a product at each stage and a rule that stops the usual mistakes. Teams of three or four work on one large sheet. Each stage ends when the team can say its product aloud.

1. **Draw the boundary.** Mark three zones: what Pulse owns or controls (studio tablets, manager laptops), what Pulse rents (the cloud hosting), and what Pulse merely talks to (the payment gateway, the message provider, members' own phones). The rule: anything outside Pulse's control is labeled as such, because a failure there is handled differently.
2. **Place the clients.** List who touches the system and with what device. Add multiplicity: a studio has one or more tablets, members are many. The rule: one node per kind of device, not per person.
3. **Place the servers.** Use the decisions from the mapper to put one node per tier, and an «executionEnvironment» where software hosts software (an application runtime, a browser). The rule: every node exists because a decision put it there; if you cannot name the decision, remove the node.
4. **Place the artifacts.** Put each deployable file on the node it runs on: executables, configuration, the database file, the local cache. The rule: an artifact lives on exactly one kind of node unless you deliberately copy it, and a copy is drawn as a copy.
5. **Draw the paths.** Connect nodes with solid lines, label each with its protocol, such as Hypertext Transfer Protocol Secure (HTTPS) or Structured Query Language (SQL) over Transport Layer Security (TLS), and give each end a multiplicity where it is not one. The rule: every path has a reason, and nothing connects to the database except the application tier.
6. **Annotate.** Attach the requirement identifiers and the numbers that explain the picture: "2 copies (NFR-04)", "cache for 4 hours (NFR-05)". The rule: a reader should be able to ask "why is this here?" and find an identifier.
7. **Review and break it.** Walk the failure scenarios, then run the review checklist below. The rule: record open questions on the sheet. Do not settle a question the case does not answer by inventing an answer.

### The review checklist

- Every artifact is on a node, and every node hosts something or connects something.
- Every communication path has a protocol, and no solid line is used for a dependency.
- Nothing from the class diagram has crept in: no classes, no operations, no associations.
- Nothing outside Pulse's control is drawn as if Pulse runs it.
- No single point of failure is left unmentioned: either it is removed or the diagram's notes say why it stays.
- Every requirement on the list is annotated somewhere, and every annotation points at a real requirement.
- The diagram says whether it is at type level or instance level.

### Type level, instance level and replicas

A **type-level** diagram shows kinds of node: "Front-desk tablet", with a multiplicity such as 1..* per studio. An **instance-level** diagram names each machine, such as harbor-desk-1 : Front-desk tablet. For architecture work, type level is enough, and it has one practical advantage here: adding Northside changes the number at the studio boundary and nothing else. An instance-level diagram would need a new set of nodes. Replicas follow the same logic. "Application server (2 copies)" on one node says both copies are identical. Draw them as two nodes only when they differ, for example when they sit in different zones.

Unified Modeling Language (UML) has no standard symbol for a cloud availability zone. Use a labeled node or a note, and say in the diagram that this is a course convention. Do not invent a stereotype and treat it as standard.

## Reading the finished PBMS diagram

{{svg: w13b-pulse-deployment-northside.svg | A deployment diagram. A dashed boundary for each studio holds front-desk tablets. Member phones and manager laptops connect over HTTPS to a load balancer in a cloud provider node. The load balancer feeds an application server drawn with two copies, which connects over SQL over TLS to a primary database that copies to a standby. Payment gateway, message provider and monitoring service sit outside | The PBMS deployment diagram after the workshop. Compare it with the first draft from Lecture 13A: the load balancer, two copies, the standby and the monitoring service are the additions, and each answers a requirement.}}

### What changed and what forced it

| Element | Requirement that put it there |
|---|---|
| Load balancer and two application copies | NFR-04: no single application server can stop booking |
| Database standby in a second zone | NFR-04, with a strain on NFR-06 if replication lags behind |
| Monitoring service receiving metrics | NFR-04 and NFR-05: the evidence that the targets were met, and the alert when a check-in queue stops draining |
| local-cache.db and the frontdesk-console on the tablet | NFR-05 and NFR-01: the roster is local, so lookup is fast and survives a link failure |
| Studio boundary with 1..* tablets | NFR-02: Northside copies the boundary, not the cloud side |
| No server at any studio | NFR-02, NFR-09 and the cost line: one place to run, one place to change |
| HTTPS and SQL over TLS on every path | NFR-08: every path is encrypted in transit |

### Northside and the case's blind spots

Northside is a fifth copy of the studio boundary. Its tablets reach the same load balancer and nothing in the cloud changes. That is NFR-02 working as designed, and the studio-as-data decision (a studio record and its settings) is what makes it true.

The diagram does not answer everything, and two gaps are in the case materials, not in the design. First, the case packet's front-desk hardware line of $18,000 covers tablets and kiosks for four studios, so Northside's devices are not clearly inside the $310,000 one-time ceiling, and the packet does not say who pays for them. Second, the packet separates hosting from the one-time budget but gives no figure for ongoing hosting, so the cost of the two application copies and the standby cannot be stated in dollars. Both go on the open-questions list; neither should be filled with a guessed number.

## Testing the design with failure scenarios

### Ask what if for every node and every path

A deployment diagram is a hypothesis about the system. Test it by walking the nodes and paths and asking what happens when each one stops. Each answer is a sentence the owner can understand, and each names the requirement being exercised.

| Scenario | What happens with the workshop design | Exercises |
|---|---|---|
| Harbor's internet link drops at the Saturday peak | Check-in continues from the tablet cache and queues; new bookings wait, because seat decisions are central | NFR-05, NFR-01 |
| One application server copy crashes | The load balancer sends traffic to the other copy; a few requests in flight fail and are retried | NFR-04, NFR-03 |
| The primary database server fails | The standby takes over after failover; check that seat counts match before reopening booking | NFR-04, NFR-06 |
| The payment gateway is unavailable for an hour | Existing bookings and check-in are unaffected; sign-ups and renewals cannot complete, and no listed decision says what the member sees: an open question, not a design failure | NFR-04, NFR-08 |

A **single point of failure** is a node whose failure stops the whole service. The first draft from 13A had several: one application server, one database, and a Wi-Fi link per studio. The workshop design removes the first two with copies and softens the third with the cache. It does not remove the load balancer, the cloud provider or the payment gateway. Leaving a single point of failure in place can be correct, but the diagram must say so and say what happens when it fails.

### Parts in a chain multiply

A booking request needs a load balancer, an application server and a database. If any one fails, the request fails, so the availability of the chain is the product of the availabilities. Three parts at 99.9 percent each give 0.999 times 0.999 times 0.999, about 99.70 percent: roughly 129 minutes of downtime in a 30-day month against the 43.2 minutes that NFR-04 allows. Every part meeting the target is not enough, because the chain is weaker than any part.

Copies in parallel work the other way: a pair fails only when both copies fail, so a pair of parts at availability *a* gives 1 minus (1 minus *a*) squared. With illustrative figures of 99.5 percent for one application server and 99.5 percent for one database server, the chain is 0.995 times 0.995, about 99.0 percent: roughly 431 minutes, over seven hours, in a month. Two copies of each, with a load balancer at 99.99 percent, give about 99.985 percent: about 6.5 minutes.

{{svg: w13b-availability-chain.svg | Two rows of boxes. The top row chains an application server at 99.5 percent and a database server at 99.5 percent into 99.0 percent, about 431 minutes down per month. The bottom row chains a load balancer, an application tier with two copies and a database with a standby into 99.985 percent, about 6.5 minutes down per month | Parts in a chain multiply; copies in parallel share the risk. The figures are illustrative assumptions, not provider commitments.}}

Treat the second result with suspicion. It assumes the two copies fail independently, that failover actually works and that someone notices when a copy has failed. A bad software release that goes to both copies at once is a failure they share, and the Availability tab of the mapper has a slider for exactly that. This is why monitoring appears in the design: redundancy without evidence is a hope. Real figures for the cloud parts come from the provider's published commitments; do not substitute your own.

### The offline trade-off, in the Booking state machine

Offline check-in is where the architecture meets the Booking state machine, and the two collide in a place the case does not settle. The state machine has seven states and five events, which gives 35 state and event pairs; 7 pairs have a transition and 28 do not. Consider the tablet at Harbor with its link down. A member taps check-in at 9:55 for a 10:00 class. The tablet queues the check-in. The link returns at 11:10, after the class has ended. On arrival, the central system finds the booking already NoShow, because Confirmed goes to NoShow on classEnds when the member never checked in. The pair NoShow and checkIn is one of the 28 without a transition.

A second case runs the other way. The member cancels online at 9:50 while the desk is offline and checks them in at 9:55. If the cancellation arrives first, the booking is Cancelled and the queued check-in meets a pair with no transition. If the check-in were applied first, the booking would be CheckedIn, and CheckedIn has no transition for memberCancels either.

The case materials do not say which should win, whether the guard on checkIn is judged by the time the member tapped or the time the message arrived, or what the member is told. Do not invent the rule. Write the question on the sheet, name the options (honor the tablet's timestamp; refuse late arrivals; hold for a manager) with their consequences, and take it to the product owner. This is the discipline of the whole lecture: when the design exposes a gap in the specification, the finding is an open question, not a made-up rule.

## Trade-offs, open questions and the decision memo

### Count the cost the case actually gives

Cost belongs in the trace because decisions are not free. The case packet gives the shape: a one-time ceiling of $310,000 that includes front-desk hardware ($18,000 for tablets and kiosks across four studios), and hosting as a separate operating line. That has two consequences. A server room at every studio (the alternative in the mapper) is an unbudgeted hardware line, and it is also a per-site installation that strains the 8-month deadline. Cloud hosting moves cost from the one-time column to the operating column, which suits a fixed ceiling, but the operating figure is not in the packet, so the analyst states relative cost and says what must be confirmed.

The mapper's cost points are relative running costs for the exercise: three for a decision such as the second application copy, one for a small one. They exist to show the trade-off, not to price it. When you use them, say so, and when you present real numbers, say where each came from.

### The open-questions list

By the end of the workshop the team should have a short list of questions only stakeholders can answer. For PBMS the list includes:

1. How should a queued check-in be treated when it arrives after the class has ended?
2. What happens when a member cancels online and the desk, offline, has already checked them in?
3. What should happen to sign-ups and renewals when the payment gateway is unavailable?
4. Are Northside's front-desk devices inside the $310,000 ceiling, and who owns the decision?
5. What is "peak" for NFR-01: the busiest minute, the busiest fifteen minutes, the weekly booking-open burst?
6. What is the ceiling on ongoing hosting cost?

Each is a gap in the case or its state machine. None is answered here, because the case does not answer it.

### The decision memo

The last product is a memo of one page that a sponsor can read in five minutes. Write it in her words, not the architecture's. A memo has six parts.

1. **Recommendation:** one sentence. "Host PBMS in the cloud in three tiers, with two copies of the booking server, a standby database and a small cache on each front-desk tablet."
2. **Why, in the sponsor's terms:** three or four reasons, each tied to a case constraint (the 8-month deadline, the $310,000 ceiling, weak studio Wi-Fi, Northside).
3. **What it costs:** one-time and ongoing, with each assumption labeled.
4. **What could go wrong and how we would know:** the strains and the monitoring that exposes them.
5. **What we need from you:** the open questions, phrased as decisions.
6. **Alternatives considered:** one line each, with the reason rejected.

Say "two copies of the booking server", not "redundant application tier". If the sponsor has to ask what a word means, the memo has failed.

## Pulse Fitness worked example

**Running the workshop for PBMS.** The task: take the ten nonfunctional requirements, choose the decisions, draw the diagram, test it and write the memo. Pulse Fitness has four studios and a fifth, Northside, planned in about ten months; about 9,000 active members; booking must be live before ClassSpot's small-business tier ends in 8 months; the one-time ceiling is $310,000; Wi-Fi at the studios was not built for a business-critical system.

**Step 1: the requirement-to-decision table.** Thresholds beyond the case are illustrative.

| ID | Requirement (shortened) | Decisions that serve it | Strained by | Test |
|---|---|---|---|---|
| NFR-01 | Check-in in 5 seconds or less, 95 percent at peak | D1 central tier, D4 tablet cache | none noted | Timed runs on a weekend day |
| NFR-02 | Fifth studio by configuration only | D1, D6 studio as data | A server room per studio | Add a test studio and book |
| NFR-03 | Booking answer in 3 seconds or less in the opening burst | D1, D2 two copies for headroom | D5 short lock on the seat | Load test at 15 requests a second |
| NFR-04 | 99.9 percent available each month | D2, D3 standby, D9 monitoring | An extra web tier | Uptime report |
| NFR-05 | Check-in works 4 hours with the link down | D4, D9 queue alerts | none noted | Unplug the link for 4 hours |
| NFR-06 | No oversold seats | D1, D5 one transaction | D4 queued check-ins, D3 failover lag | 50 requests for one seat |
| NFR-07 | Role-based access | D1, D7 role rules | D4 roster on a device | Desk login tries another studio |
| NFR-08 | Encrypted traffic, no card numbers stored | D8 TLS and tokens | none noted | Review of paths and stored data |
| NFR-09 | One release changes the rules | D1 central tier | A server room per studio | Release a rule change, check all clients |
| NFR-10 | New associate checks in after a 30-minute session | D10 same console online and offline | none noted | Observed trial |

**Step 2: draw it in stages.** Boundary, three zones: studio devices, rented cloud, external parties. Clients: tablet (1..* per studio), phone (0..*), laptop. Servers: load balancer, application server (2 copies), primary and standby database. Artifacts: member-app, frontdesk-console, local-cache.db, pbms-web, pbms-services, pbms-gateways, pulse-db. Paths with protocols. The result is the diagram shown earlier. Annotations: NFR-04 beside the load balancer, NFR-05 beside the cache.

**Step 3: break it.** Seven events, with the design above. A Harbor link drop: check-in survives, bookings wait. A crashed application copy: survives with a retry. A failed primary database: survives after failover, with a seat-count check. 600 members in two minutes: survives, about five requests a second decided one at a time. Northside opens: survives, a studio record and tablets. The payment gateway down for an hour: open question, the case does not say whether sign-ups queue. A queued check-in arriving after class: open question, the state machine has no transition.

**Step 4: write the memo.** "We recommend cloud-hosted three-tier PBMS with two copies of the booking server, a standby database and a small cache on each front-desk tablet. It meets the 8-month deadline without server rooms, keeps check-in working when a studio's Wi-Fi fails, and lets Northside open by adding a studio record. The running cost is a set of illustrative points until the provider's quote arrives. We need three decisions from you: how to treat late check-ins, what happens to sign-ups if the payment gateway fails, and whether Northside's devices are inside the $310,000."

## Common mistakes

- Writing requirements with adjectives or averages. "Fast" and "reliable" give a tester nothing, and an average hides the slow cases. State a measure, a percentile threshold, a condition and a method.
- Making decisions with no requirement behind them, or requirements with no decision. An extra tier added "because it is professional" is an orphan, and a requirement nobody addressed is an unkept promise. Run the forward and backward checks.
- Trusting redundancy without checking it. Parts in a chain multiply, copies only help if they fail independently, failover can fail, and without monitoring nobody knows the target was met.
- Drawing deployment diagrams that hide things: external services drawn as if Pulse runs them, paths without protocols, class boxes on nodes, a single point of failure left unmentioned, or a diagram that does not say whether it is type level or instance level.
- Filling a gap in the specification with an invented rule. When a queued check-in meets a state with no transition, write an open question for the product owner instead of deciding it silently.

## Check yourself

{{check
q: Which statement is a testable nonfunctional requirement?
a: The booking system should respond quickly
a: A booking request returns Confirmed or Waitlisted within 3 seconds for 95 percent of requests during the weekly booking-open burst | correct
a: Booking should feel as fast as the old app
a: The booking service must be as fast as possible
why: It has a measure (response time), a threshold (3 seconds for 95 percent), a condition (the booking-open burst) and a method a tester can follow. The others contain adjectives or comparisons nobody can measure.
}}

{{check
q: A booking request needs three parts in a chain, and each part is 99.9 percent available. Which is closest to the chain's availability?
a: 99.97 percent
a: 99.9 percent
a: 99.7 percent | correct
a: 100 percent
why: Parts in a chain multiply: 0.999 times 0.999 times 0.999 is about 0.997. The chain is weaker than any single part, which is why NFR-04 needs copies and not just good parts.
}}

{{check
q: A proposed decision costs money but serves none of the listed requirements. What does that most likely mean?
a: It is an orphan decision: either gold plating or a missing requirement | correct
a: It is a nonfunctional requirement in disguise
a: It should be kept because more tiers are better
a: It proves the requirements are complete
why: Backward traceability asks why a decision exists. A decision with no requirement behind it is either extra scope nobody approved or evidence that a real requirement is missing from the list.
}}

{{check
q: The tablet keeps a cache and a queue so check-in works with the studio link down. Which pair of requirements does this decision serve and strain?
a: It serves seat integrity and strains check-in speed
a: It serves offline check-in and strains seat integrity and access control | correct
a: It serves availability and strains nothing
a: It serves encryption and strains the budget
why: The cache keeps check-in working offline, but a queued check-in can disagree with the central record and the roster now sits on a device. Listing the strain is part of recording the decision.
}}

{{check
q: A check-in queued offline reaches the server after the class has ended, and the Booking is already NoShow. What should the analyst do?
a: Add a rule that late check-ins always win
a: Let the tablet decide whether to override the booking
a: Record an open question for the product owner, because the state machine has no transition for that pair | correct
a: Discard the queue to avoid conflicts
why: The Booking state machine does not define a transition for checkIn in NoShow, so any rule would be invented. The finding is an open question with its options and consequences.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 3 to 4 students.

**Scenario.** The sponsor will accept an architecture only if it comes with a trace, a diagram and a memo. Your team has a cost budget of 12 points in the mapper (the cheapest set that covers the most). Use the case packet, today's notes and the mapper. Any figure you add must be labeled as an assumption.

**Steps**

1. (0 to 5 minutes) Rewrite three statements so a tester could check them, giving the measure, threshold, condition and method for each: "Corporate reports should load quickly", "The equipment log must work where the storage room Wi-Fi is poor", and "The system must be secure".
2. (5 to 12 minutes) In the mapper, set the budget to 12 points and tick decisions. Record the set, the cost, which requirements are met, partly met and not met, and the requirement your team chose to give up and why.
3. (12 to 20 minutes) Sketch the deployment diagram for your set on paper, using the seven stages. Include the studio boundary with multiplicity, the artifacts, labeled paths and at least three requirement annotations.
4. (20 to 26 minutes) Use the Failure walk tab. Pick three events, write what happens in your design and which requirement each exercises, and find one open question the case does not answer.
5. (26 to 30 minutes) Write a five-sentence decision memo: recommendation, two case constraints it answers, its main cost, its main risk and one question for the sponsor.

**Deliverable:** One page per team with the three rewritten requirements, the decision set with its cost, the diagram sketch, the three failure results with the open question and the memo, submitted at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Rewrites have all four parts, the mapper results are read correctly, diagram notation (nodes, artifacts, solid labeled paths, multiplicities) is right and failure outcomes follow from the chosen decisions | 10 |
| Pulse Fitness fit | The memo and diagram answer at least three case constraints, the studio boundary supports Northside, and the open question is a real gap rather than an invented rule | 8 |
| Clarity | The trace can be followed from requirement to decision to test, the sketch is readable, and every assumption is labeled | 7 |

## Summary

A nonfunctional requirement is useful only when it has a measure, a threshold, a condition and a test method, and its numbers should survive arithmetic: a 99.9 percent monthly target is 43.2 minutes, and a booking burst of 600 requests in two minutes is five a second. Each requirement is traced forward to the architecture decisions that serve it and backward from each decision to the requirements that justify it, with the strains and costs recorded. A deployment diagram is built in seven stages (boundary, clients, servers, artifacts, paths, annotations, review) and checked against a list, and it is tested with failure scenarios that find single points of failure. Parts in a chain multiply availability and copies in parallel share risk, but only if they fail independently and failover works. Where the design exposes a gap in the specification, such as a queued check-in meeting a Booking state with no transition, the right output is an open question, not an invented rule. The decision memo carries the recommendation, the reasons, the costs, the risks and the questions to the sponsor.

## What's next

Lecture 14A, System construction: programming, documentation and testing, moves from design to building. The nonfunctional requirements you made testable today become test cases there: the timed check-in run, the 50-request seat test and the unplugged-link test are system tests waiting to be scheduled, and the models you have drawn become the specification that programmers and testers work from. Bring your one-page workshop deliverable. Assignment 5, Part B2, asks for a physical architecture tied to at least three case constraints, and the trace from today is the evidence it needs; its due date is on the week overview.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, Chapter 11: physical architecture layer design, nonfunctional requirements, architecture options and deployment diagrams. For any detail in this gap-filled lecture, see the course textbook.
- Pulse Fitness Case Packet v1.0, Assignment 5 Part B2 and the Booking state machine from Lab 03: the facts, constraints, states and events used throughout.
- UML specification, deployment diagrams chapter, from the Object Management Group: the formal notation for nodes, devices, execution environments, artifacts and communication paths.
