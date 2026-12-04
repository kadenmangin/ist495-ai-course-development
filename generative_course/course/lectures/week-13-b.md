---
week: 13
lecture: b
title: Deployment diagram workshop and nonfunctional requirements to architecture decisions
status: gap-filled
minutes: 60
objectives: CO-8, CO-3
---

## Overview

Lecture 13A introduced the physical architecture layer: where the four software functions run, the server-based, client-based and client-server patterns, cloud and Internet of Things (IoT) options, and the notation of a deployment diagram. This lecture puts that vocabulary to work on the Pulse Booking and Membership System (PBMS). We start from the nonfunctional requirements (NFRs), the qualities the system must have, and turn each into a measurable target and then into a concrete architecture decision. We use a requirements-to-architecture trace matrix to see that every decision serves some requirements and strains others, and we practice naming those trade-offs instead of hiding them. Then we run a deployment diagram workshop: a repeatable set of steps that builds the PBMS diagram stage by stage, specifies each node, and tests the finished drawing with failure walkthroughs. We close with six drawing errors that reviewers see again and again. The result is a diagram and a decision log that a developer, a hosting provider and a sponsor can all read and challenge.

## Why it matters

A systems analyst is often the person who has to say, in a meeting, why the design costs what it costs. "The architecture is cloud-based" is not an answer. "Check-in must survive a 30-minute outage, so the tablet keeps a copy of today's roster, and that copy is why we encrypt the tablet" is an answer, because it connects a stakeholder concern to a design choice and names its price. Reviewers, auditors and hosting vendors ask the same questions every time: what happens when this link fails, where does this data live, who runs this box. A well-built deployment diagram answers those questions on one page, and a trace from requirement to decision shows that nothing was left to chance. Analysts who skip this work discover the gaps during installation (Week 14), when fixing them is slowest and most expensive.

## Learning objectives

- Rewrite a vague nonfunctional requirement as a measurable, testable target that names who or what is measured and under what conditions. (CO-3)
- Map each nonfunctional requirement to one or more architecture decisions, and for each decision state which requirements it serves and which it strains. (CO-8)
- Build a deployment diagram for the PBMS by following a staged workshop method, using nodes, execution environments, artifacts, labeled communication paths, multiplicities and a clear boundary between what Pulse deploys and what others run. (CO-8)
- Test a deployment diagram against failure scenarios and identify which requirement each scenario exercises. (CO-8)
- Spot and correct the six common deployment diagram errors, and record the surviving trade-offs in a decision log. (CO-8)

## Key terms

- **Nonfunctional requirement (NFR)**: a statement about how well the system must behave (speed, availability, security, learnability, growth) rather than which function it performs.
- **Architecture decision**: a choice about structure, placement or technology that shapes how well the system meets its NFRs, recorded with its reasons and consequences.
- **Trace matrix**: a grid linking requirements to the decisions that serve them, used here with a second mark for decisions that strain a requirement.
- **Percentile target**: a performance target stated for a share of cases, such as 95% of check-ins within 2 seconds, so that slow outliers are visible instead of averaged away.
- **Availability**: the share of a period during which the system works for its users, for example 99.5% of the minutes in a 30-day month.
- **Single point of failure**: one component whose failure stops the whole service because nothing can take over from it.
- **Deployment diagram**: a UML (Unified Modeling Language) diagram showing the hardware and execution environments of a system, the software artifacts placed on them, and the paths between them.
- **Node**: a computational resource on which artifacts run, shown as a three-dimensional box; a device is a physical node and an execution environment is software that hosts other software.
- **Execution environment**: a node-level software platform, such as a web browser, an application runtime or a database management system (DBMS), that hosts artifacts.
- **Artifact**: a physical file that is deployed, such as an executable, a package, a script or a database schema file, shown as a rectangle marked with the artifact keyword.
- **Communication path**: an association between two nodes over which they exchange signals, labeled with the protocol or medium it uses.
- **Decision log**: a short record per architecture decision listing the requirement it answers, the options considered, the choice, the consequences and the owner.

## From nonfunctional requirement to design question

Lecture 13A sorted nonfunctional requirements into four families, following the textbook by Dennis, Wixom and Tegarden (DWT): operational, performance, security, and cultural and political. This lecture assumes you can sort a requirement into its family. The harder skill is the next one: reading a requirement as a question that the architecture must answer.

### From adjective to target

Stakeholders speak in adjectives. The sponsor wants check-in to be "fast", the system "secure" and the rollout "easy on the front desk". None of those can be built, tested or priced. A usable nonfunctional requirement has four parts: a **quality** (what is measured), a **measure** (the unit), a **threshold** (how good is good enough) and a **condition** (when, where and for whom). "Fast" becomes "check-in is confirmed within 2 seconds for 95% of check-ins at the desk, measured at the tablet." Each part removes an argument you would otherwise have in month six.

The percentile wording deserves a second look. An average hides slow cases: 179 instant check-ins and one that takes 40 seconds average out to a respectable-looking number, while the associate and the member at the front of the queue are standing there. Stating the target for 95% of check-ins says openly that up to 5% may be slower, and about nine of a weekday's 180 check-ins in one studio are allowed to exceed 2 seconds. If the sponsor will not accept nine slow check-ins a day, the target should be 99%, and the architecture will cost more. The conversation about the percentile is the conversation about money.

Everything in this lecture that has a number in a requirement target is an **illustrative exercise value**, to be confirmed with the sponsor. The Pulse case packet gives the real context (about 180 check-ins per studio per weekday, about 250 on weekends, Wi-Fi not built for a business-critical system, an 8-month hard deadline, the fifth studio Northside to come), but it does not fix these targets. In a real project the analyst proposes them and the sponsor confirms them.

### The seven PBMS targets

{{svg: w13b-nfr-trace.svg | A grid of eight architecture decisions against seven nonfunctional requirements, with green cells where a decision serves a requirement and amber cells where it strains one | The requirements-to-architecture trace for PBMS. Read the rows as decisions and the columns as requirements. The targets are listed under the grid.}}

The grid above is the finished product of this lecture. Start with its columns, the requirements, and the question each one asks of the architecture.

| ID | Target (illustrative) | Family | The question it asks |
|---|---|---|---|
| N1 | Check-in confirmed within 2 s for 95% of check-ins at the desk | Performance | How many network round trips sit between the associate's tap and the answer? |
| N2 | Check-in keeps working through a 30-minute Wi-Fi or Internet outage | Performance (reliability) | What can the tablet do with no connection at all? |
| N3 | Booking and check-in available 99.5% of the minutes in a 30-day month | Performance (availability) | Which single failure takes everything down? |
| N4 | No card numbers stored in, or passing through, PBMS | Security and legal | Which system actually touches the card? |
| N5 | A lost tablet exposes at most that day's roster, and the roster is encrypted | Security | What data lives on a device that can walk out the door? |
| N6 | A fifth studio is added with no redesign | Operational (capacity, maintainability) | Is a studio data or structure? |
| N7 | A new associate checks in unaided after a 15-minute walkthrough | Cultural (staff turnover) | How much new behavior does the console demand? |

Two notes on classification. N7 comes from the Pulse culture notes: front-desk staff are mostly part-time students who turn over often. DWT's cultural and political family lists items such as customization, language and unstated norms; learnability under turnover is a closely related usability concern, and the exact family matters less than the fact that it is written down. N4 is both a security concern and a legal one, because card data is governed by an industry standard (the Payment Card Industry Data Security Standard) and by the contract with the payment gateway. A requirement may belong to more than one family. The architecture does not care about the label; it cares about the target.

Notice what is missing from the list: raw size. Even if all 250 weekend check-ins at one studio landed in one hour, that is about four a minute, which any modern server handles without effort. The PBMS is small in load and demanding in quality. That is typical of business systems, and it is why the nonfunctional requirements, not the transaction count, drive this architecture.

## From requirement to decision

### The mapping chain

A decision is justified when you can walk a chain from a stakeholder concern to a physical choice and back. Use four links: **requirement**, **question**, **lever**, **decision**. The requirement is the measurable target. The question is what the architecture must answer (the right-hand column above). The lever is a general technique that could answer it. The decision is the specific choice you make for Pulse, with its price.

The levers you will reach for again and again are these:

- **Placement.** Move a software function to a different node, as lecture 13A showed with the four functions and the tiers.
- **Replication.** Run more than one copy of a component so that one failure does not stop service.
- **Caching.** Keep a copy of data near the user so the user does not wait for a distant system.
- **Isolation.** Put a risky or regulated activity inside someone else's system so yours never touches it.
- **Encryption and access control.** Make captured data unreadable and limit who can reach it.
- **Standardization.** Use one shared structure for all sites so growth means adding rows, not designing again.
- **Familiarity.** Reuse interaction patterns people already know so training is short.

### Worked reasoning: N1 and N2

Follow one chain. N1 asks for a fast check-in at the desk. A check-in that works only by calling the cloud passes through the studio Wi-Fi, the Internet, a load balancer, the application server and the database, and back. Each hop adds delay, and on a bad afternoon the Wi-Fi alone can add seconds. The same chain fails completely during an outage, which is exactly what N2 prohibits. One lever answers both questions: caching. Decision D1 puts today's roster, with each member's booking status, on the tablet, plus a queue of check-in events to send when the link allows. The tablet confirms the check-in against its own copy in a fraction of a second and syncs in the background.

That decision has consequences, and a careful analyst writes them down immediately. The roster is now a copy on a portable device, which strains N5. The copy can be stale: a member who cancelled a minute ago still appears confirmed on the tablet. The Booking state machine tells you what to do: Confirmed moves to CheckedIn on checkIn, with the guard that it is the class day and the class has not ended, while Confirmed moves to Cancelled on memberCancels before class start. When the queued check-in reaches the server and the booking is already Cancelled, the server's state wins and the desk sees a "needs review" flag. The tablet queue holds only check-in events, so a walk-in or a payment that needs the server waits for the connection. That limit is itself a decision, and it belongs in the log, because the sponsor must know that offline mode means "check in members who already booked", not "run the whole studio".

### Worked reasoning: N3 and the arithmetic of availability

N3 asks for 99.5% availability. A 30-day month has 43,200 minutes, and 0.5% of that is 216 minutes, or 3 hours 36 minutes of allowed downtime. Compare the neighbors: 99% allows 432 minutes (7 hours 12 minutes), and 99.9% allows 43.2 minutes. Each extra "nine" is roughly ten times less downtime, and the cost of the architecture climbs with it. Asking "which nine does the sponsor really need?" is a legitimate analyst question.

Two small rules explain most availability design. Components in a chain, where each is needed, multiply: two parts that are each up 99.9% of the time give a chain that is up about 99.8% of the time, so the chain is always less available than its weakest part. Components in a redundant pair, where either can serve, fail together only when both are down: two independent instances that are each up 99% of the time are both down about 0.01% of the time, a pair availability of 99.99%. Treat those numbers as an illustration of the idea, not a promise. Real failures are not always independent, switching over takes a moment, and the load balancer and the database in front of and behind the pair can still be single points of failure. That is why the PBMS design has D2 (two application instances) and D3 (a standby database) together. Replicating one tier while leaving another single is the classic way to pay for resilience and not receive it.

Now suppose the sponsor raises N3 to 99.9%, which allows 43.2 minutes a month, five times less than 216. Three things follow. The lone load balancer in front of the pair becomes the first worry, because a pair nobody can reach is no pair at all. The time the standby needs to take over now counts against the allowance, so failover time becomes part of the requirement. And planned maintenance counts as downtime unless you avoid it, which is why two instances are patched one at a time (a rolling patch) so that users never notice. Then tell the sponsor the price and ask what a missed minute is worth.

### The decision log

Each decision gets a short record, in the spirit of lightweight architecture decision records. Four fields carry most of the value: the requirement it answers, the options considered, the consequence, and the owner who accepts it.

| ID | Answers | Decision | Alternative rejected | Consequence | Owner |
|---|---|---|---|---|---|
| D1 | N1, N2 | Roster cache and check-in queue on the tablet | Always call the server | Strains N5; stale data possible; walk-ins and payments need a connection | Ops lead |
| D2 | N3 | Two application instances behind a load balancer | One bigger instance | Extra hosting cost; sessions must not depend on one instance | Hosting partner |

Keep the log beside the diagram. The diagram says what is deployed where. The log says why, and what you gave up.

## Trade-offs and the trace matrix

### Serving and straining

No decision is free. A decision **serves** a requirement when it moves the system toward the target, and it **strains** a requirement when it makes some other target harder to hit. The trace matrix at the top of this lecture records both. Green cells are service; amber cells are strain. Reading it takes thirty seconds and tells you more than a page of prose.

Read it by columns first. Each requirement should have at least one green cell; a column with none is a requirement nobody designed for. In the matrix, N1 and N2 rest only on D1, so D1 is carrying two promises, and if the sponsor drops N2 the cache is still justified by N1. Then read by rows. A row with only green cells deserves suspicion: you may have missed its cost. Rows with amber cells are where the real design thinking happened.

The four tensions in the PBMS matrix are worth knowing by heart:

- **D1 strains N5.** The cache that makes check-in fast and outage-proof is a copy of member data on a device that can be lost.
- **D5 strains N7.** Auto-lock and encryption protect a lost tablet, but they make a new associate unlock the screen again and again.
- **D6 strains N3.** Treating a studio as a row of data means one shared deployment, and one failure now reaches all four studios.
- **D7 strains N2.** A browser console is easy to learn and needs no installation, but offline use depends on the browser's storage, which can be cleared or limited.

### Three ways to handle a tension

When two requirements pull against each other, you have exactly three honest options.

1. **Add a compensating decision.** D1 strains N5, so D5 encrypts the cache and allows remote wipe. D6 strains N3, so D2 and D3 remove single points of failure inside the one deployment. This is the best option when it is affordable.
2. **Relax or re-aim a target.** If remote wipe proves impractical, the sponsor may accept "at most that day's roster, encrypted, with a 4-hour lock" as the new N5. This is a legitimate move only when the sponsor makes it knowingly.
3. **Accept and record.** D5 strains N7 and no decision removes it. Shorten the unlock steps with a studio PIN, teach it in the walkthrough, and put the trade-off in the log with an owner. An accepted tension that is written down is a managed risk. One that is not written down is a surprise.

What you must never do is pretend the tension is not there. Hidden trade-offs turn into the ugly conversations of go-live week.

### Asking the sponsor

Choosing between the three options is a business judgment, so put three plain questions to the sponsor. How likely is the bad event? For a lost tablet, how often does equipment go missing at a front desk, and how different is a tablet that stays on a counter? Who is affected and how badly? A lost day's roster touches the members booked that day, and their names and class times are the exposure. What would you accept? If the sponsor can live with an encrypted roster that unlocks for four hours but not with an unencrypted one, you have found the line between relaxing a target and breaking a promise. Write the answer in the log in the sponsor's own words, so the choice sits with the person who owns the consequence.

{{widget: nfr-architecture-mapper | Tick architecture decisions for PBMS and watch which requirements become met, which carry a tension, and which stay unmet. Use the effort budget and the best-fit button to see trade-offs under a limit.}}


Two further observations. First, dependencies between decisions are common: D5 protects a cache that D1 creates, so without D1 it protects nothing, and the mapper warns you about that. Second, priorities decide which tension you resolve first. With a fixed one-time budget of $310,000 (Pulse case packet) and an 8-month deadline, effort is scarce, so you rank requirements with the sponsor and spend on the ones that cannot be missed. The mapper's effort points are an illustrative stand-in for that scarcity.

## Deployment diagram workshop: building the diagram

### The notation in one minute

Lecture 13A covered the notation in detail, so here is only what the workshop uses. A **node** is a three-dimensional box with a keyword: the device keyword for physical hardware, and the execution environment keyword for a software platform that hosts other software. An **artifact** is a rectangle marked with the artifact keyword, placed inside the node that runs it. A **communication path** is a line between nodes, labeled with its protocol or medium. A multiplicity such as 1..* shows how many instances exist. Keywords sit in guillemets, as in «device». A dashed region marking "what Pulse hosts" is a drawing convention rather than a formal UML element, so label it. Components such as BookingService belong on the logical component diagram; the deployment diagram shows the artifact that packages them.

### Seven workshop steps

Run these in order. They turn "draw the architecture" into a procedure a team can follow in 30 minutes.

1. **Collect the constraints.** List the nonfunctional targets that affect placement: N1 to N7 here. Draw nothing yet.
2. **List what must be deployed.** Name the software pieces from the design: the booking page, the check-in console, the manager dashboard, the application package, the report job, the database schema, the roster-and-queue copy.
3. **Name the nodes.** For each piece ask where it runs. Group pieces that run on the same machine and platform, and give each machine a device node and each platform an execution environment.
4. **Place the artifacts.** Put each artifact inside its execution environment. If you cannot say where an artifact runs, the design is unfinished.
5. **Draw and label the paths.** Connect nodes that talk. Label every line with the protocol or medium, and add multiplicities where more than one instance exists.
6. **Mark the boundary.** Show what Pulse deploys and operates, and draw the systems owned by others outside it.
7. **Test and document.** Walk failure scenarios against the drawing, then record the decisions and trade-offs in the log.

### Building the PBMS diagram in stages

{{svg: w13b-pbms-deployment.svg | UML deployment diagram of PBMS with client devices at the top, the Internet, a dashed cloud boundary holding a load balancer, an application server with two instances, a database and a standby, and two external systems at the right | The finished PBMS deployment diagram. Blue boxes are artifacts, amber nodes belong to other organizations, and the dashed region is what Pulse deploys in the cloud.}}

Build it in six passes, and look at the finished figure as you go.

**Pass one: the clients.** Three kinds of device reach PBMS. A member's phone runs a web browser with the booking page. The front-desk tablet runs a browser with the check-in console and the roster-and-queue artifact that D1 requires. A manager's laptop runs a browser with the dashboard. Every client is an execution environment hosting artifacts, and none holds business rules or database credentials.

**Pass two: the studio network.** The tablet does not reach the Internet by itself. It goes through the studio Wi-Fi router, one per studio: four now, five with Northside. The multiplicity 1..* near the tablet says a studio may have more than one tablet, and the note beside the router says the router count follows the studio count. This pass makes the case packet's warning visible: connectivity at the studio is a link in the chain, and it is labeled Wi-Fi so a reviewer can think about it.

**Pass three: the cloud boundary and the application tier.** Inside the dashed region, a load balancer feeds an application server virtual machine (VM) that runs two instances of the application runtime. The runtime hosts two artifacts: the application package and the report job. The multiplicity labels 1 and 2 on the link between balancer and server say one balancer in front of two instances. That is D2 on the page.

**Pass four: the data tier.** The application server reaches the database server over SQL (Structured Query Language) carried over TLS (Transport Layer Security). The database server runs a relational DBMS holding the schema artifact, and a standby database with the same schema stays in step through a synchronization path. That is D3.

**Pass five: the outside world.** The payment gateway and the notification provider are amber nodes outside the boundary, reached by HTTPS (Hypertext Transfer Protocol Secure) API calls. Pulse deploys nothing there. Drawing them is not decoration: they are dependencies Pulse does not control, and D4 relies on the first one.

**Pass six: labels and multiplicities.** Check that every line has a label, that every artifact sits inside a node, and that the legend explains your color use. Colors are help for the reader; the keywords and shapes carry the meaning.

### What a path label tells a reviewer

Labels do real work. Wi-Fi says the first hop is local, shared and the least reliable link in the chain, so ask what the tablet does when it drops. HTTPS says traffic crosses the public Internet encrypted in transit, so ask who renews the certificates. SQL over TLS says the application server talks to the database inside the hosting environment over an encrypted connection, so ask who holds the credentials and who else can reach that path. Synchronization between the database and its standby says the standby may lag a little, so ask how much lag is acceptable at the moment of failover. A bare line asks none of these questions.

### Specifying each node

A diagram names the nodes; a specification sizes them. For each node, write a minimum specification the vendor can price. The values below are illustrative assumptions to be confirmed by load testing and vendor quotes, not measurements.

| Node | Minimum specification (illustrative) | Why this much |
|---|---|---|
| Front-desk tablet | Current mainstream tablet, 4 GB memory, 64 GB storage, device encryption on, managed enrollment | Runs a browser and a small encrypted cache; enrollment is what allows remote wipe (D5) |
| Studio router | Business-grade Wi-Fi router per studio with a guest network separate from the staff network | Staff devices should not share a network with members' phones |
| Application server VM | 2 virtual processors and 8 GB memory per instance, two instances | Light load; the second instance is for D2, not for speed |
| Database server | 4 virtual processors, 16 GB memory, encrypted solid-state storage, plus a standby of the same size | The standby must be able to carry the full load after a failover |

## Deployment diagram workshop: testing the diagram

### Failure walkthroughs

A deployment diagram is a model of failure as much as of structure. Take each scenario, find the path or node on the drawing that fails, and say what the user experiences and which requirement is under test.

| Scenario | What fails on the diagram | What happens | Requirement tested |
|---|---|---|---|
| The Harbor studio loses Wi-Fi for 20 minutes | The Wi-Fi path from tablet to router | The tablet checks members in from the cached roster and queues the events; syncs when the link returns | N2 (and N1) |
| One application instance crashes during a patch | One of two instances behind the load balancer | The balancer sends traffic to the other instance; users notice nothing | N3 |
| The primary database fails | The database server | The standby is promoted; booking is briefly unavailable during the switch | N3 |
| The payment gateway is down | The external gateway node | Bookings and check-ins continue; renewals wait; no card data is handled by PBMS either way | N4 |
| A tablet is left in a taxi | The tablet node | The encrypted roster of that day is exposed at most; remote wipe is sent | N5 |
| Northside opens | New router and tablets; new rows | No change to the cloud nodes | N6 |
| A new associate's first shift | The tablet console and its auto-lock step | A new hire gets the fifteen-minute walkthrough, then faces the first queue; time the unlock in a usability test | N7 |
| The load balancer fails | The balancer node | Everything stops: it is a single point of failure that the drawing exposes | N3 |

Notice that the scenarios cover the human requirements too, N6 and N7, or the cultural requirement would never be tested. The load balancer row is the useful one. The diagram shows one load balancer, so a walkthrough found a weakness that the matrix did not list. The answer may be a managed balancing service that is itself redundant, or a decision to accept the risk because the hosting provider's guarantee covers it. Either way, the workshop earned its keep by raising the question before launch.

### Six common drawing errors

{{svg: w13b-six-errors.svg | Six small panels each showing a mistaken deployment drawing and its fix | The six most common deployment diagram errors, marked in red, each with a one-line correction.}}

Review a diagram against the six panels:

1. **The tablet talks straight to the database.** Business rules and database credentials would then live on a device in a studio. Route the path through the application server.
2. **A class is drawn as a node.** BookingService is a component. Show the artifact that packages it, placed on a node that can run it.
3. **Someone else's system sits inside your boundary.** The payment gateway is run by another organization. Draw it outside, with a labeled path.
4. **A communication path has no protocol.** Label every path so a reviewer can check speed and security.
5. **One box called Server holds everything.** Separate the web, application and database roles so that failure, patching and security can be reasoned about.
6. **The deploy arrow points the wrong way.** A dependency from an artifact to the node it is deployed on points from the artifact to the node. Nesting the artifact inside the node says the same thing more cleanly.

### Documenting what you decided

Finish the workshop with three deliverables: the diagram, the trace matrix, and the decision log. They must agree. If the diagram shows a standby database, the log has a D3 entry and the matrix has a green cell for N3. Teams that keep these three in step find that reviews are short. Teams that let them drift apart find that every review starts with "which one is right?"

## Pulse Fitness worked example

At Pulse Fitness the sponsor, Renee Okafor, wants an agreed architecture baseline before construction ramps up in months five to seven, whatever mix of build, buy and outsource the design strategy produces. You are the systems analyst. You have the seven illustrative targets above. This is the path from requirements to a signed-off architecture.

**Step 1: confirm the targets.** At the steering meeting you present N1 to N7 with their percentiles and ask the sponsor and the four studio managers to confirm or change them. Suppose the Harbor manager reports, as a hypothetical for this exercise, that the studio's Wi-Fi sometimes drops for a stretch of minutes, and everyone agrees that Saturday morning is the busiest time. That confirms N2 as a requirement rather than a nicety, in line with the case packet's warning about connectivity.

**Step 2: propose decisions and record the tensions.** You propose D1 to D8 and present the matrix. You point at the four amber cells and give each tension an owner and one of the three handling options: D1 against N5 is handled by D5, D6 against N3 by D2 and D3, D5 against N7 is accepted and logged with the studio PIN idea, and D7 against N2 is accepted with an offline test added to the test plan.

**Step 3: draw the diagram.** Using the seven steps, you draw the PBMS deployment diagram. During the failure walkthrough the team finds the load balancer weakness and two further issues: the report job shares the application VM, so a heavy monthly report could slow check-in, and the diagram does not yet show who restores the database from backup. The report job is moved to its own instance that reads from the standby database, which turns the standby into a working asset rather than idle insurance. The figure in this lecture shows the baseline before that change, with the report job still on the application VM.

**Step 4: price it.** The node specification table goes to the hosting partner and to the vendors in the build-or-buy process. The one-time budget in the case packet is $310,000 and hosting cost sits in the separate operating line, so the specification states which items are one-time (tablets, routers) and which are recurring (hosting, the standby).

**Step 5: sign off.** The sponsor accepts the log, including the two accepted tensions and the offline limit (check-in of booked members only). The three artifacts, diagram, matrix and log, go into the project repository as the architecture baseline.

| Check at sign-off | Evidence | Status |
|---|---|---|
| Every requirement has a serving decision | Matrix columns N1 to N7 each contain at least one green cell | Pass |
| Every strain has an owner and a handling option | Log entries for D1, D5, D6 and D7 | Pass |
| Every artifact sits inside a node | Diagram review against step 4 | Pass |
| Every path is labeled | Diagram review against step 5 | Pass |
| Failure walkthrough has no unanswered scenario | Load balancer redundancy decision pending with hosting partner | Open |

## Common mistakes

- **Writing requirements as adjectives.** "Fast" and "secure" cannot be tested or priced. Add a measure, a threshold, a percentile where it fits, and a condition.
- **Presenting a decision as free.** If your matrix has only green cells, you have not found the cost yet. Name what each decision strains before the sponsor does.
- **Replicating one tier and calling the system highly available.** Two application instances in front of one database, or behind one balancer, still stop when the single part stops. Walk the chain and multiply.
- **Assuming the cloud provides the quality.** A cloud provider offers building blocks. Whether you run two instances and a standby is still your decision, and it appears in your diagram and your log.
- **Letting the diagram, matrix and log drift apart.** A diagram with a standby database and a log that never mentions it will be wrong in the next review.

## Check yourself

{{check
q: Which wording is a testable nonfunctional requirement?
a: The check-in screen must feel fast
a: Check-in is confirmed within 2 seconds for 95% of check-ins at the desk | correct
a: The system will use an efficient database
a: Check-in will be faster than ClassSpot, if possible
why: It names a measure, a threshold, a percentile and a condition, so a test can pass or fail. The other options are adjectives or intentions that cannot be tested.
}}

{{check
q: A 30-day month has 43,200 minutes. How much downtime does an availability target of 99.5% allow?
a: 21.6 minutes
a: 216 minutes | correct
a: 432 minutes
a: 2,160 minutes
why: 0.5% of 43,200 is 216 minutes, which is 3 hours 36 minutes. A target of 99.9% would allow 43.2 minutes and 99% would allow 432.
}}

{{check
q: Pulse adds a roster cache to the front-desk tablet so check-in survives a Wi-Fi outage. Which requirement does this decision most obviously strain?
a: The requirement that a fifth studio be added with no redesign
a: The requirement that no card numbers pass through PBMS
a: The requirement that a lost tablet exposes at most that day's roster, encrypted | correct
a: The requirement for 99.5% availability
why: The cache is a copy of member data on a device that can be lost, so it strains the lost-tablet requirement. Encryption and remote wipe are the compensating decisions.
}}

{{check
q: In a deployment diagram, where does an artifact such as pbms-app belong?
a: Inside the execution environment that runs it, on a node | correct
a: Inside a class box on a class diagram
a: Outside every node, floating beside the Internet
a: On the communication path between two nodes
why: An artifact is a deployed file and is shown inside the node or execution environment that hosts it. Classes belong on the class diagram, and paths carry protocol labels, not artifacts.
}}

{{check
q: A reviewer finds the payment gateway drawn inside Pulse's cloud boundary. What is the correction?
a: Rename the gateway as an application server
a: Move the gateway outside the boundary and label the path to it | correct
a: Delete the gateway from the diagram because Pulse does not run it
a: Add a second gateway inside the boundary for redundancy
why: The gateway belongs to another organization, so it sits outside what Pulse deploys, but it stays on the diagram because PBMS depends on it. The path to it is labeled with its protocol.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 3 to 4 students.

**Scenario.** Northside, Pulse's fifth studio, will open with a self-service check-in kiosk by the door as well as the associate's tablet. The case packet allows for kiosks in the front-desk hardware budget. Sponsor Renee Okafor says three things: "Members should walk up and check in themselves without waiting", "A kiosk must never show another member's details", and "If the Internet drops, the kiosk should still let people in." Your team turns those sentences into requirements, decisions and a deployment diagram fragment for the kiosk.

**Steps**

1. (0 to 7 minutes) Rewrite the three sponsor sentences as measurable targets with a measure, a threshold and a condition, using the form of N1 to N7. Label each target as an illustrative value and give its family. Add one question each target asks of the architecture.
2. (7 to 15 minutes) Propose at least three decisions for the kiosk. For each, list which of your three targets or which of N1 to N7 it serves and which it strains, using the nfr-architecture-mapper as a model. Decide how each strain is handled: compensate, relax, or accept and record.
3. (15 to 24 minutes) Draw the kiosk part of the deployment diagram on paper: the kiosk device and its execution environment, the artifacts on it, the path to the Northside router and onward to the cloud, and the multiplicity for the kiosk. Label every path. Keep the boundary between what Pulse runs and what others run.
4. (24 to 28 minutes) Walk two failure scenarios against your drawing (one connectivity failure and one theft or tampering case) and write what the member and the associate experience.
5. (28 to 30 minutes) Write two decision log entries: one for your strongest decision and one for an accepted tension, each with an owner.

**Deliverable:** One page per team with the three targets, a small serve-and-strain table, the diagram fragment, the two walkthroughs and the two log entries, handed in at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Targets are measurable and testable; serve and strain marks are justified; the diagram uses correct node, artifact and path notation with labeled paths and multiplicity; artifacts sit inside nodes | 10 |
| Pulse Fitness fit | Uses Northside, the kiosk, the case constraints and the existing N1 to N7 decisions, and respects the boundary with the payment gateway and other external systems | 8 |
| Clarity | One readable page, each decision has a one-sentence reason, and at least one tension is named with an owner instead of hidden | 7 |

## Summary

Nonfunctional requirements drive physical architecture, and they become useful only when they are measurable. A requirement leads to a question, a lever and a decision, and every decision serves some requirements while straining others. The trace matrix shows both, and three honest responses to a strain exist: compensate, relax the target, or accept and record. The deployment diagram workshop turns the decisions into a drawing by listing what must be deployed, naming nodes, placing artifacts, labeling paths and marking the boundary. Testing the drawing with failure walkthroughs finds weaknesses, such as a lone load balancer, before launch. Six common errors, from tablets talking straight to databases to arrows pointing the wrong way, are easy to avoid when you know them. Keep the diagram, the matrix and the decision log in agreement. The next lecture moves from designing the system to building it.

## What's next

Lecture 14A, System construction: programming, documentation and testing, begins the construction phase. The architecture you recorded here becomes the environment that developers build for and that testers must exercise: the offline queue from D1, the failover from D3 and the labeled paths on the diagram turn into test cases in the same way that the Booking state machine did. Bring your decision log; it is the source of several nonfunctional test cases.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, the physical architecture layer chapter (Chapter 11 in the course reading plan): nonfunctional requirements and their effect on architecture, hardware and software specification, and deployment diagrams.
- Object Management Group, *Unified Modeling Language* specification, the deployment chapter: nodes, devices, execution environments, artifacts and communication paths with their keywords.
- Pulse Fitness case packet (course materials): the company, the PBMS scope, constraints, the Wi-Fi assumption and the check-in volumes used in the worked reasoning. All requirement targets and effort points in this lecture are illustrative exercise values, not case facts.
