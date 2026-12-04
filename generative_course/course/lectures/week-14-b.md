---
week: 14
lecture: b
title: Test planning and defect tracking workshop
status: gap-filled
minutes: 60
objectives: CO-10, CO-6
---

## Overview

Lecture 14A named the kinds of testing and the documents that surround construction, following the textbook by Dennis, Wixom and Tegarden (DWT). This workshop shows how a team turns that vocabulary into a plan it can run and a defect process it can trust. We write a test plan for the Pulse Booking and Membership System (PBMS), rank what to test by risk, and derive test cases that trace back to use-case flows and to the Booking state machine. We then choose test inputs with four black-box techniques: partitions, boundary values, state transitions and decision tables. After that we look at what a good defect report contains, why severity and priority are separate judgments, and how a defect moves through a lifecycle that is itself a state machine. We close by running a test cycle, reading its metrics against exit criteria, and making a release recommendation that a sponsor can accept or challenge.

## Why it matters

A systems analyst rarely writes the code, but the analyst owns the answer to the question "how will we know the system does what we promised?" The test plan is where that answer is written down, and the traceability from requirement to test case is what lets a sponsor believe it. Defect tracking is the other half: a project with a hard deadline, such as the eight-month ClassSpot sunset at Pulse Fitness, will find defects every week, and the team that handles them calmly and visibly ships. The team that argues about whether something is "really a bug" burns the schedule. The Pulse case packet gives this work its own budget line: testing and quality assurance (QA) is about $25,000 of the indicative $310,000 one-time budget, a reminder that testing is planned and funded, not squeezed into whatever time is left.

## Learning objectives

- Draft a test plan outline for a Pulse Fitness release that states scope, risk-based priorities, environments, roles, and entry and exit criteria. (CO-10)
- Derive test cases from a use-case flow and from a state machine, and record each case's trace to a requirement. (CO-10)
- Apply equivalence classes, boundary values, state-transition coverage and a decision table to choose test inputs for a booking rule. (CO-10)
- Write a reproducible defect report, and assign severity and priority as two independent judgments. (CO-10)
- Trace a defect through the lifecycle state machine, naming the event and guard behind each transition, and judge a test cycle against its exit criteria. (CO-6)

## Key terms

- **Test plan**: the document that says what will be tested, at which levels, with what data and environment, by whom, when, and how the team will know testing is finished.
- **Entry and exit criteria**: the conditions that must hold before a test cycle may start (entry) and before testing may be called complete for a release (exit).
- **Test case**: one set of preconditions, inputs and steps paired with an expected result, tied to the requirement or flow it verifies.
- **Equivalence class**: a group of inputs that the system should treat the same way, so one representative test stands for the whole group.
- **Boundary value**: an input at or next to the edge between two equivalence classes, where off-by-one mistakes in comparisons hide.
- **Decision table**: a grid of conditions and the actions that result, with one column per rule, used to test combinations of conditions.
- **Traceability matrix**: a grid linking each requirement to the use cases, design elements and test cases that realize and verify it.
- **Severity**: how bad the effect of a defect is on users, data or the system, judged from the effect alone.
- **Priority**: how soon the business wants the defect fixed, decided at triage with schedule and context in mind.
- **Triage**: the meeting or routine where new defect reports are checked, classified, prioritized and assigned an owner or a disposition.
- **Defect lifecycle**: the set of states a defect report passes through from discovery to resolution, with the events and guards that govern each move.
- **Regression test**: a test run again after a change to confirm that behavior that worked before still works.

## Test planning: scope, risk and exit criteria

### What a plan is for

DWT frames testing as something that is planned level by level, with test cases written, run and recorded. The purpose is to expose differences between what the system does and what it should do. It is not to prove that no errors exist, because no finite set of tests can prove that. A test plan is the contract for that effort. It answers six questions: what is in scope, how deeply each part will be tested, in what environment and with what data, who does the work, on what schedule, and what "done" means. Standards bodies publish outlines for the document, for example the test documentation standard ISO/IEC/IEEE 29119-3 from the International Organization for Standardization (ISO), but the outline matters less than the discipline of answering the six questions in writing before testing begins.

A workable plan for a release of the PBMS has these parts:

- **Scope and out of scope.** Name the features under test and the ones that are not. The case packet already lists what PBMS does not do, such as rebuilding payment processing, and the plan inherits that boundary: the plan tests the integration with the payment gateway, not the gateway.
- **Levels and approach.** Which of unit, integration, system and acceptance testing apply, which cases are manual and which automated, and which techniques are used.
- **Environment and data.** The test environment, how it differs from production, and the data it uses.
- **Roles.** Who writes cases, who runs them, who triages defects, who fixes, who signs off.
- **Schedule.** Test cycles placed inside the construction and testing window of months five to seven in the case packet's timeline.
- **Criteria and deliverables.** Entry and exit criteria, plus what the testing produces: cases, a test log, defect reports and a summary.

### Ranking by risk

You cannot test everything equally, so the plan ranks. A simple and useful rule is risk equals likelihood times impact. Likelihood asks how probable defects are in an area: complex logic, new technology, many integrations and frequent change all raise it. Impact asks what a defect there costs: lost money, lost members, safety, legal exposure, or a missed deadline. Score each from 1 to 5 and multiply. The scores below are illustrative judgments for the exercise, not measurements.

| Area of PBMS | Likelihood | Impact | Risk score | Why |
|---|---|---|---|---|
| Waitlist and capacity logic | 4 | 5 | 20 | Concurrent requests and state rules; overfilled classes are a core complaint behind the project |
| Check-in with the offline roster queue | 4 | 4 | 16 | New caching design from Lecture 13B; stale data is possible |
| Payment gateway renewals | 3 | 5 | 15 | External dependency; money and member trust |
| Freeze and cancel effects on bookings | 3 | 4 | 12 | Two state machines interact |
| Cross-studio utilization report | 3 | 3 | 9 | Many joins; wrong numbers mislead managers but hurt no member directly |
| Equipment issue log | 2 | 3 | 6 | Simple form; low blast radius |

The top rows get every kind of test, including boundary, state and concurrency cases and an automated regression suite. The bottom rows get a smaller set. The ranking is also how you defend the plan to a sponsor: when the schedule slips, you cut from the bottom of the list, and everyone can see why.

### Entry and exit criteria

Entry criteria protect testers from wasting a cycle on a build that cannot be tested. Exit criteria protect the sponsor from a release that is not ready. Write both as checks that a person can answer yes or no. Entry criteria also tell developers what they owe: a build that cannot be deployed by the normal process goes back before anyone spends an hour testing it. These are illustrative thresholds that the sponsor would confirm.

| Kind | Criterion |
|---|---|
| Entry to a system test cycle | The build is deployed to the test environment by the normal deployment process; the smoke test (a short set of cases proving the build starts and the main paths respond) passes; test data is loaded; no open defect blocks the planned cases |
| Exit to the pilot studio | All high-risk cases have been executed; no open Critical defect; no open Major defect without a sponsor-signed workaround; every deferred defect has been reviewed by the sponsor; all cases tied to the top three risks pass |

An exit criterion that cannot be checked, such as "quality is good enough", is not a criterion. Notice that the second row is about defects and risk, not about a pass percentage alone. We return to why in the last section.

## Test cases that trace to requirements

### Anatomy of a test case

A test case is a small, complete experiment. It has an identifier, a title, a trace link to what it verifies, preconditions and data, numbered steps, an **expected result**, and fields that are filled in when it runs: the actual result, status, build number, tester and date. The expected result is the most important field and the one most often written badly. It must be specific and observable: "booking status shows CheckedIn and the confirmation banner appears" rather than "check-in works". It must also come from the specification, not from watching what the program happens to do. A tester who copies actual behavior into the expected-result column has built a test that can never fail.

Statuses are Not run, Pass, Fail and Blocked. Blocked means the case could not be executed because something else is broken, for example a login defect that stops every case behind it. Blocked cases are not passes and not failures, and a plan that lumps them in with either hides risk.

### Tracing flows to cases

{{svg: w14b-test-traceability.svg | A traceability diagram: requirement FR-04 on the left, use case UC-06 with a main flow and two alternate flows in the middle, two Booking state machine rules below them, and five test cases on the right each pointing to the flow or rule it verifies | The trace for Check In at Front Desk. Every flow and rule has at least one test, and every test points at something it verifies.}}

Traceability is the habit of linking each requirement to the models that realize it and the tests that verify it. In Pulse terms, functional requirement (FR) FR-04, a real-time, authoritative booking list at the front desk, is realized by use case (UC) UC-06, Check In at Front Desk, and the Booking state machine from Week 7B supplies the rules. Each flow in the use-case description deserves at least one test case: the main flow, and each alternate flow. A flow with no test is an unverified promise.

| Test case | Verifies | Setup | Steps | Expected result |
|---|---|---|---|---|
| TC-06-01 | UC-06 main flow | Member has a Confirmed booking for today's 6:00 class; it is 5:50 | Associate selects the member and taps Check in | Booking status becomes CheckedIn; confirmation shown to the associate |
| TC-06-02 | UC-06 alternate 2a | Member has no booking today; the class has seats | Associate selects the member and taps Check in | System offers the walk-in booking flow; no CheckedIn record is created |
| TC-06-03 | UC-06 alternate 2b | Membership is Frozen; booking is Confirmed | Associate selects the member and taps Check in | Check-in is blocked with a renewal prompt; booking stays Confirmed |
| TC-06-04 | checkIn guard: on class day, before class end | Confirmed booking; clock set to one minute before class end, then one minute after | Attempt checkIn in each case | Before end: CheckedIn. After end: refused, because classEnds has already moved the booking to NoShow |
| TC-06-05 | checkIn is not accepted outside Confirmed | One Cancelled booking and one Waitlisted booking | Attempt checkIn on each | Both refused with a message; both statuses unchanged |

Two checks make the matrix useful. Read it by requirement: every requirement should have at least one test, otherwise the matrix has found a gap. Read it by test: a test that traces to nothing means either a requirement is missing from the specification or the test has no purpose, and you should find out which. Orphan tests are a signal worth following up, not a harmless extra.

### Positive, negative and manual versus automated

Positive tests confirm that valid input produces the right result. Negative tests confirm that invalid or out-of-order input is handled safely, with a clear message and no damage. TC-06-02, TC-06-03 and TC-06-05 are negative tests and are at least as valuable as TC-06-01, because real users and real networks produce invalid input constantly. Mix them on purpose.

Cases that will be run many times, especially regression checks on high-risk areas, are worth automating: the cost of writing the script is repaid on the third or fourth cycle. Cases that depend on human judgment, such as whether the tablet screen is readable in morning glare at the front desk, stay manual, and a skilled tester also explores beyond the script. Automate the stable, repeated checks and spend human attention on the unknown.

## Choosing test inputs: partitions, boundaries, states and decisions

Exhaustive testing is impossible. A class with capacity 20, four non-Active membership conditions, several booking states and a clock offers more combinations than any team can run. Black-box techniques derive tests from the specification, without reading the code, and each one trims the space in a principled way.

### Equivalence classes

Group inputs that the system should treat the same way and test one representative from each group. For the booking request, the seat condition has two classes: at least one seat left, and none left. Membership has an Active class, where booking is allowed, and several non-Active classes, namely Pending, Frozen, PastDue and Cancelled from the Membership machine, where it is refused. The refusals may carry different messages, so each non-Active status earns one test, but you do not need to test Frozen with ten different members. One tested representative stands for the class.

### Boundary values

Defects cluster at the edges of classes, because programmers write comparisons such as "less than" where they meant "less than or equal to". Test at the boundary and on both sides of it.

{{svg: w14b-boundary-values.svg | Two scales. The top shows booking requests 1 to 20 as Confirmed and 21 onward as Waitlisted with test points at the 1st, 19th, 20th and 21st request. The bottom shows a time line with class start and class end and test points one minute before, at and one minute after each cutoff | Boundary values for capacity and for the time guards on memberCancels and checkIn.}}

For a class with capacity 20 the interesting requests are the 19th (one under), the 20th (the last seat) and the 21st (the first over). The 21st request must be Waitlisted, not Confirmed. A class that shows "21 of 20 seats" is exactly the overfilling complaint that motivated the project, and this one test finds it. The time guards have boundaries too: cancel one minute before class start, exactly at start, and one minute after; check in one minute before class end, at class end and one minute after. A tester needs a way to set the clock in the test environment, which is one reason the plan must describe the environment. Write the boundary cases as one parameterized test with a row per value, so adding a new edge later costs one line rather than one new script.

### State-transition coverage

The Booking state machine is a ready-made test design. Its states are Requested, Confirmed, Waitlisted, CheckedIn, Completed, Cancelled and NoShow. Its transitions are the eight listed in Week 7B: Requested to Confirmed or Waitlisted on capacityChecked, Waitlisted to Confirmed on spotOpened, Waitlisted or Confirmed to Cancelled on memberCancels, Confirmed to CheckedIn on checkIn, Confirmed to NoShow on classEnds, and CheckedIn to Completed on classEnds. Two layers of tests follow.

- **Legal transitions.** At least one test per transition, including both guard outcomes where a guard exists. Eight transitions need at least eight tests, and the guarded ones need a test where the guard is true and one where it is false.
- **Illegal events.** With seven states and five events there are 35 state and event pairs, and only seven of those pairs have any transition. In the other 28 the event must be rejected, the state must not change, and an error must be reported. You can drive all of them from a table of rows in one automated test: state, event, expected outcome. That is cheap, and it catches a booking that a stale tablet could otherwise push from Cancelled to CheckedIn.

### Decision tables

When a result depends on a combination of conditions, a decision table keeps the combinations honest. Consider the rule for a booking request, with one assumed business rule for the exercise: a member may not hold two bookings in the same class session.

| Condition or action | Rule 1 | Rule 2 | Rule 3 | Rule 4 |
|---|---|---|---|---|
| Membership is Active | No | Yes | Yes | Yes |
| Member already holds a booking in this session | any | Yes | No | No |
| Seat is available | any | any | Yes | No |
| **Action** | Refuse, show the membership prompt | Refuse as a duplicate | Confirm | Waitlist |

Three conditions give eight combinations, but the "any" entries collapse them to four rules, and four tests cover the table. Writing the table also exposes questions that the prose requirement skipped. Does a Waitlisted member count as already holding a booking? Does an Elite member's priority change which rule fires? A decision table is as much a requirements review tool as a test design tool.

### Worked practice: the freeze guard

Try the techniques on one more rule from the Membership machine in Week 7B: Active moves to Frozen on freezeRequested only when the member has no bookings ahead, and with bookings ahead an internal transition refuses the request and the membership stays Active. At least four cases follow. With zero bookings ahead the membership becomes Frozen and billing pauses. With exactly one booking ahead, the boundary just past zero, the request is refused, the bookings are listed and the membership stays Active. With only a Cancelled booking ahead, the state machine is silent about whether it counts, so the tester asks the sponsor instead of guessing, because a tester who guesses has invented a requirement that a developer will then build. Finally, freezeRequested while the membership is Pending, Frozen, PastDue or Cancelled is not handled, so each must be rejected with the state unchanged.

### Exploratory and concurrency testing

Scripts cover what you thought of. Exploratory testing covers what you did not, using a short written charter such as "explore the Saturday rush: two associates checking in the same member". Concurrency deserves its own cases. When two members request the last seat in the same second, exactly one must end up Confirmed and the other Waitlisted. The scripted cases above would never find a defect where both succeed, because they run one request at a time. Keep exploratory sessions short and timeboxed, and have the tester write down what was covered, so the sponsor can see what the time bought.

## Defect reports that get fixed

### Anatomy of a defect report

A defect is a difference between what the system does and what it should do. A defect report is the message that makes someone else able to see that difference, fix it and prove it fixed. The report is written for a developer who was not there, so everything needed must be on the page.

| Field | What goes in it |
|---|---|
| Identifier and title | A unique ID and a title that names the symptom and place, such as "21st booking request is Confirmed instead of Waitlisted" |
| Environment and build | Which environment, which build number, which device and browser |
| Trace | The test case that exposed it, so the failing case can be rerun after the fix |
| Steps to reproduce | Numbered, minimal, starting from a known state |
| Expected result | What the specification says should happen, with the source |
| Actual result | What happened, stated as observed fact |
| Frequency | Every time, or an intermittent rate such as 3 of 5 attempts |
| Evidence | Screenshot, log excerpt or recording |
| Severity | Proposed by the tester from the effect |
| Priority | Set at triage by the business |
| Workaround | What a user can do meanwhile, if anything |

Compare two reports of the same problem. The weak one reads: "Booking is broken for full classes." It has no build, no steps, no expected result and no evidence, and a developer will spend a morning guessing. The strong one reads: "Build 0.9.4, test environment. A Riverside 6:00 yoga session has capacity 20 and 20 Confirmed bookings. Member M-1042 with an Active membership requests a booking. Expected: status Waitlisted and a waitlist position shown (FR-02). Actual: status Confirmed; the roster shows 21 of 20. Reproduced 3 of 3 attempts. Trace: TC-01-05." A developer can reproduce that in two minutes.

Four habits make reports work. **One defect per report**, so each can be fixed, verified and tracked on its own. **Facts before theories**: write what you saw, and keep guesses about the cause in a separate comment. **Search before filing**, because a duplicate wastes triage time. **Neutral tone**: describe the product, never the person who wrote the code.

### Severity and priority are different questions

{{svg: w14b-severity-priority.svg | A two by two grid of severity against priority with a Pulse Fitness example in each cell: last seat granted twice is high and high, report export crash for a rare request is high severity and low priority, misspelled studio name on the confirmation is low severity and high priority, misaligned help text is low and low | Severity measures the effect of a defect. Priority measures how soon the business wants it fixed. The two are set by different people and can disagree.}}

**Severity** is about the effect: data corruption, a security breach, an outage or a failed core function is high; a rarely used function failing with a workaround is middling; a cosmetic flaw is low. The tester proposes it from what happened. **Priority** is about timing and is a business decision made at triage with the schedule in front of everyone. Merging the two into one "how bad" number loses information. A misspelled studio name on the booking confirmation is trivial in effect and urgent in practice, because every member will see it in the week before launch. A crash in a seldom-requested report export is serious in effect and can wait. Teams often define four severity levels such as Critical, Major, Minor and Cosmetic, and write down what each means for their system so that two testers rate the same defect the same way. When two testers rate one defect differently, the written definitions settle it, by asking whether a workaround exists and whether any data was damaged, rather than seniority.

## The defect lifecycle

### A state machine for a report

A defect report is an object with a lifecycle, and the lifecycle is a state machine in the notation you learned in Week 7B. The states record where the report stands, the events record who did what, and the guards record the rule that must hold for the move to be allowed.

{{svg: w14b-defect-lifecycle.svg | State machine for a defect report with states New, Open, Fixed, Closed, Rejected, Deferred and Duplicate, eleven numbered transitions, and a legend listing each transition's event, guard and effect | The defect lifecycle used in this course. The numbered list under the diagram gives the event, guard and effect for each transition.}}

Read the diagram as a story. A report starts **New**: filed, not yet reviewed. Triage decides one of three things. If the defect was reproduced, is in scope and is not a duplicate, it becomes **Open**, with an owner, a severity and a priority. If it matches an existing report it becomes **Duplicate** and links to the original. If the behavior is as specified, or cannot be reproduced even after the reporter has been asked for more detail, it becomes **Rejected**, with the reason recorded. The reporter can send a Rejected report back to Open by supplying new evidence.

From **Open**, the developer commits a fix and the report becomes **Fixed**. This is the state people misread. Fixed means a developer claims the defect is resolved in a named build. It does not mean the defect is gone. Only a retest in that build, performed by someone other than the developer, moves the report to **Closed**, and the retest runs related regression tests too. If the retest fails, the report returns to Open with fresh evidence. That return is called a bounce, and a report that bounces twice is a signal to pair the tester with the developer and re-read the report, because the cause is often a missing step or a misunderstood requirement.

The side branch is **Deferred**: the board decides to ship without fixing the defect now and records a target release. The guard on that transition is the interesting rule: severity must not be Critical. A Critical defect is fixed or escalated, never parked. When the target release arrives, the report returns to Open with a fresh owner.

### Rules that keep the machine honest

- **Guards must not overlap.** Triage checks for duplicates first, so a report cannot be both accepted and marked Duplicate. The same lesson applied to the Membership machine in Week 7B: overlapping guards make a model ambiguous, and in a tracker they make two people disagree about what happens next.
- **Roles belong to events.** Triage owns the accept, reject, duplicate and defer decisions. The developer owns fixCommitted. A tester owns retestPasses and retestFails. A report is only trustworthy if the wrong person cannot fire an event.
- **Illegal moves are rejected.** A defect cannot jump from New to Fixed, because nobody has accepted it. It cannot jump from Open to Closed, because nobody has retested it. Real trackers let administrators configure these rules, and the configured workflow should match this machine or a deliberately chosen variant.
- **Closed needs a policy.** If the same defect shows up again in a later build, either reopen the old report (this diagram's transition 11) or keep Closed final and file a new report that links to the old one. Both are defensible. What is not defensible is having no policy, because then every case becomes an argument. Reopening keeps the whole history and the bounce count in one report, but it makes the closed count unstable and can hide that a regression happened. Filing a new linked report keeps closed counts honest and records the regression with its own build, at the price of linking effort. Many teams use the new report for regressions and reopen only when a fix was reverted by mistake. The widget below has a switch for it.

{{widget: defect-lifecycle | Follow a Pulse Fitness defect through the lifecycle. Set the facts the guards read, fire events, and watch which transitions are enabled, which are blocked by a guard, and which the state does not handle at all. A guided run plays each idea one event at a time.}}

## Running a test cycle and the release decision

### Environment and data

A test environment is a copy of the production architecture, sized down, where defects can be provoked without harming anyone. For the PBMS that means the tiers from Lecture 13B: a tablet browser, a studio network that can be made slow or cut off, an application server, and a database. Two properties matter most. First, the environment must be controllable: the tester can set the clock, so boundary cases around class start and end do not require waiting until 6:00, and can break the network on purpose to exercise the offline queue. Second, the environment must be safe. Test data is synthetic: invented members in every membership status, a class seeded with 19 of 20 seats taken, and a gateway in its test mode. Real member records are never copied in, and the PBMS never handles real card numbers, which also matches the security target from Lecture 13B. Reset the data between runs, or one test's leftovers will fail the next.

### Cycles, smoke tests and regression

Testing happens in cycles, each against a numbered build. A cycle begins by checking entry criteria and running the smoke test. Then the planned cases run, results go into the **test log**, and defects go into the tracker. Failures lead to fixes, fixes lead to a new build, and the next cycle repeats the work. Every new build also re-runs the **regression** suite, because fixing one defect can break something that worked. Cycle one explores; later cycles converge. A schedule with a single test cycle at the end of construction assumes that nothing will fail, and no experienced team believes that. An illustrative plan inside months five to seven runs cycle one early in month six to explore, cycle two about three weeks later to verify fixes and widen coverage, and cycle three with acceptance testing in month seven. Acceptance deserves real front-desk associates and a studio manager, because they will notice a system that passes every case and still does not fit the Saturday morning rush.

### Metrics and what they can tell you

Four numbers tell most of the story.

- **Execution progress**: how many planned cases are executed, passed, failed and blocked. It says how much of the plan has been run.
- **Defects by severity and state**: how many are open, fixed awaiting retest, deferred and closed, split by severity. It says how risky the build is now.
- **Open versus closed trend**: if found defects keep outpacing closed ones, the build is not converging.
- **Defect removal efficiency (DRE)**: defects found before release divided by defects found before plus after release. If the team found 46 defects before release and users found 4 more in the first month, DRE is 46 divided by 50, or 92 percent. Those figures are illustrative. DRE can only be computed after the fact, which makes it a learning tool for the next project, not a gate for this one.

Metrics are signals, not targets. A team rewarded for a high pass rate will write easy tests, and a team rewarded for closing defects will close them too fast. Look at the numbers together and ask what they hide.

### The release decision

At the end of a cycle the test lead compares status with the exit criteria and writes a recommendation: go, go with named conditions, or no-go. The decision belongs to the sponsor, and the analyst's job is to put the facts in front of her. Shipping with known, understood and deferred defects is normal. The dangerous release is the one where the team does not know what it has not found. The list of open and deferred defects, with their severities and workarounds, is the residual risk the sponsor accepts, so it should be signed. This is also where testing connects forward: a pilot at one studio, which Lecture 15A covers as a conversion strategy, acts as a real-world check on top of the tests, and the defects it exposes enter the same lifecycle.

## Pulse Fitness worked example

It is early in month six of the Pulse Fitness project. The build is 0.9.4, the booking and check-in areas are ready for system test, and Renee Okafor wants to know whether the Riverside studio can pilot the system. You are the analyst supporting the test lead, and the test plan from this lecture is in force.

**Step 1: plan from risk.** The risk table puts waitlist and capacity logic first and check-in with the offline queue second. Cycle one therefore plans 24 cases, weighted toward those two areas: the five UC-06 cases, the Booking state table, the three capacity boundary cases and a concurrency case for the last seat.

**Step 2: run the cycle.** The entry check passes: the smoke test is green and the data is loaded. The testers execute 22 of the 24 cases. Two are Blocked by a check-in screen defect, and a Blocked status says exactly that. Of the 22 executed, 17 pass and 5 fail. The cycle produces ten defect reports, DEF-12 to DEF-21. The reports are also a map: if most of them sit in the offline queue area, the plan was right to rank that area second.

**Step 3: report the boundary failure.** TC-01-05 requests a seat in a class already holding 20 Confirmed bookings, and the system confirms it. The tester files DEF-14 with the strong report shown earlier. Severity is Major: the first 20 bookings behave and a manager can move a member by hand, but the symptom is the overfilling that the project exists to cure. Priority is High, because the pilot cannot start with it open. A front-desk associate in an early alpha session files the same symptom as DEF-15, and triage marks it **Duplicate** of DEF-14.

**Step 4: walk the lifecycle.** At triage DEF-14 is reproduced 3 of 3 times, so it moves New to Open on triageAccepts. The developer commits a fix and it moves to Fixed in build 0.9.5. The tester retests: the 21st request is now Waitlisted, but cancelling the 20th seat and rebooking leaves the count wrong. The retest fails, and the report **bounces** back to Open with the new steps attached. The second fix lands in build 0.9.6. A tester other than the developer repeats both scenarios, both pass, the regression suite is clean, and DEF-14 moves to Closed. DEF-18, the last-seat race, is Critical and gets the same path with no option to defer. DEF-21, a typo in an email footer, is Cosmetic and is deferred to release 1.1 by the board with a recorded target.

**Step 5: handle a rejection.** A front-desk associate reports that check-in refuses a member who arrives after class ended, DEF-17. Triage checks the Booking state machine: checkIn is allowed only on the class day and before class end. The behavior matches the specification, so DEF-17 is Rejected with that reason. The reporter is told, and the front-desk training notes gain a line. If the associates still believe the rule is wrong, that becomes a change request to the requirement, not a defect.

**Step 6: read the exit criteria.** The status at the end of cycle one, with illustrative thresholds, is below.

| Exit criterion | Status after cycle one | Met? |
|---|---|---|
| All high-risk cases executed | 22 of 24 executed; 2 Blocked by a check-in defect | No |
| No open Critical defect | DEF-18 Closed after an independent retest | Yes |
| No open Major without a signed workaround | DEF-13 (tablet check-in accepted for a member who cancelled while offline, then rejected at sync) is open | No |
| Deferred defects reviewed by the sponsor | DEF-21 deferred and listed | Yes |
| All cases for the top three risks pass | Two failed cases remain in the offline queue area | No |

The recommendation is no-go for the pilot yet, with a clear path: fix DEF-13, unblock and run the two Blocked cases, rerun regression, and hold cycle two before the pilot date. The sponsor can see the reasons and the trade, and she can decide how much of the schedule buffer to spend.

## Common mistakes

- **Writing expected results from the program's behavior.** If the expected result is copied from what the system did, the test cannot fail. Take it from the specification, the use case or the state machine.
- **Testing only the happy path.** Skipping boundary values, negative cases, illegal events and concurrent requests leaves out exactly the places where defects cluster.
- **Treating severity and priority as one number.** A cosmetic defect on the confirmation screen can be urgent, and a serious defect in a rare function can wait. Record both and let different people own them.
- **Closing a defect on the developer's word.** Fixed means a fix was committed. Closed means an independent retest passed in that build and regression is clean.
- **Judging readiness by pass rate alone.** A 95 percent pass rate can hide a single Critical defect, so exit criteria must name open defects by severity and the status of high-risk cases, not only a percentage.

## Check yourself

{{check
q: A class has capacity 20. Which trio of booking requests best probes the capacity boundary?
a: The 5th, 10th and 15th request
a: The 19th, 20th and 21st request | correct
a: The 1st, 50th and 100th request
why: Defects cluster at the edge between classes, so test one under the edge, the last valid value and the first invalid value. Here the edge falls between the 20th and 21st request.
}}

{{check
q: Days before launch, the booking confirmation screen shows the studio name misspelled. How should the defect be classified?
a: Low severity and high priority | correct
a: High severity and low priority
a: High severity and high priority
a: It is not a defect because the booking still works
why: The effect on the system is trivial, so severity is low, but every member will see it and the business wants it fixed first, so priority is high. Severity and priority are separate judgments.
}}

{{check
q: A developer commits a fix for DEF-14, runs the retest alone, and it passes. What should happen to the report?
a: Move to Closed immediately
a: Stay in Fixed until a tester other than the developer verifies it in the fix build | correct
a: Return to New so that triage can accept it again
why: The guard on retestPasses requires verification by someone other than the developer, because Fixed only means a fix was claimed. Closed means it was independently verified.
}}

{{check
q: A test case in the plan traces to no requirement and no use-case flow. What is the most likely meaning?
a: It is the strongest kind of test because it is independent of the requirements
a: Either a requirement is missing from the specification or the test has no purpose, so find out which | correct
a: Nothing, because trace links are optional for automated tests
why: Orphan tests are a signal. Either the specification has a gap that the test is quietly covering, or the test is wasted effort. The traceability matrix exists to surface both cases.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 3 to 4 students.

**Scenario.** The Pulse Cancel a Booking use case lets a member cancel a Confirmed booking before class start. When the cancelled seat is in a full class, the next member on the waitlist should be promoted, which in the Booking state machine is Waitlisted to Confirmed on spotOpened. Your team is the test group for this area in cycle two. Your tester then finds that a member who cancels at 5:59 for a 6:00 class is cancelled correctly, but the waitlisted member is not promoted until the next morning.

**Steps**

1. (0 to 3 minutes) Read the Booking state machine and the Cancel a Booking behavior in Week 7B and your Assignment 3 use cases. Agree on the guard on memberCancels and on spotOpened.
2. (3 to 13 minutes) Write six test cases in a table with ID, trace, setup, steps and expected result. Include boundary cases for the cancellation cutoff (one minute before start, at start, one minute after), a promotion case, a waitlist-empty case, and one illegal event, such as memberCancels on a CheckedIn booking.
3. (13 to 18 minutes) Add a trace column that links every case to a requirement or flow, and mark the two cases you would automate first and why.
4. (18 to 25 minutes) Write the defect report for the symptom above: title, build, environment, steps, expected, actual, frequency, severity, priority and trace. Propose severity and priority separately and justify each in one sentence.
5. (25 to 30 minutes) Walk the report through the lifecycle by naming each event and guard in order: triage, fix, a retest that fails once, a second fix, and the independent retest. Then say what the guard on deferDecision would do if someone proposed deferring it as Critical.

**Deliverable:** One page per team with the six-case table, the defect report and the ordered list of lifecycle events with guards, handed in at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Expected results come from the specification; boundary and illegal-event cases are present; the lifecycle path uses correct events and guards; severity and priority are separate and justified | 10 |
| Pulse Fitness fit | Uses the Booking state machine, the cancellation guard, the waitlist promotion rule and realistic Pulse data such as capacity 20 | 8 |
| Clarity | The report is reproducible by a stranger; each test traces to something; the page is readable in a single pass | 7 |

## Summary

A test plan answers what will be tested, how deeply, in what environment, by whom and when, and how the team will know it is finished. Risk, the product of likelihood and impact, decides where the effort goes, and entry and exit criteria turn "done" into a set of checks. Test cases trace to requirements and use-case flows, and their expected results come from the specification. Four black-box techniques choose inputs sensibly: equivalence classes, boundary values, state-transition coverage and decision tables, with exploratory and concurrency tests for what scripts miss. A defect report must be reproducible, and severity and priority are separate judgments made by different people. The defect lifecycle is a state machine in which Fixed is not Closed, a Critical defect cannot be deferred, and a failed retest bounces the report back to Open. A test cycle is read through its metrics against the exit criteria, and the release decision rests on open defects and risk, not a pass rate alone. In the next lecture, 15A, we move from a tested system to one that is switched on at all four studios.

## What's next

Lecture 15A, Installation and operation: conversion, change management and post-implementation, moves from a system that has been tested to a system that has to be switched on. You will compare direct and parallel conversion, pilot, phased and simultaneous rollout, and whole-system and modular conversion. A pilot at one studio is the real-world sequel to the test cycles in this lecture, and the defects it surfaces will flow through the same lifecycle. Bring your exit criteria table, because the conversion strategy you choose depends on how much risk is left after testing.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, the chapter on construction (Chapter 12 in the course reading plan): testing levels, test planning, test cases and recording defects.
- Myers, Sandler and Badgett, *The Art of Software Testing*, third edition (2011): the classic treatment of equivalence partitioning, boundary-value analysis and why testing aims to find defects.
- ISO/IEC/IEEE 29119-3, *Software and systems engineering, Software testing, Test documentation*: an outline for test plans, test cases and test reports; use it as a checklist, not a template to copy.
- Pulse Fitness case packet and the Week 7B Booking and Membership state machines (course materials): the company, the testing budget line, the schedule window and the canonical state machines used here. All thresholds, scores, counts and defect numbers in this lecture are illustrative exercise values, not case facts.
