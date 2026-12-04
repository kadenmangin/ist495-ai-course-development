---
week: 14
lecture: b
title: Test planning and defect tracking workshop
status: gap-filled
minutes: 60
objectives: CO-10, CO-6
---

## Overview

Lecture 14A named the kinds of testing. This workshop turns those names into work you can schedule, run and report. You will build a test plan for the Pulse Booking and Membership System (PBMS), write test cases that trace back to the models you drew, and learn how a test cycle is run and summarized. Then you will turn to the other half of testing, which is what happens when a test fails: how to write a defect report that a stranger can reproduce, how to separate severity from priority, and how a defect moves through a lifecycle that is itself a state machine. The lecture ends with the decision all this work supports, which is whether the system is ready to release. Status: gap-filled, review needed, because this lecture has no instructor deck and was drafted from the course notes and the textbook topics.

## Why it matters

Testing money is spent on paper before it is spent in practice. The case packet budgets $25,000 for testing and quality assurance (QA) inside an 8-month project with a deadline that does not move, so someone has to decide what is tested first, who runs it, when testing may stop and what counts as good enough. That someone is very often the systems analyst, because the analyst owns the requirements and the models that tests are derived from. A plan answers those questions before the pressure arrives. A defect process answers the next set: when a tester finds a problem on a Thursday evening, who decides whether it blocks the release, who fixes it, and who confirms the fix? Teams without a process argue about these questions every time. Teams with one argue about the facts instead, which is far cheaper.

## Learning objectives

- Write a test plan that states scope, approach by stage, environment and data, roles, schedule, entry and exit criteria and risks for a Pulse Fitness release. (CO-10)
- Derive test cases from a requirement, a use case flow and a state machine, and record each one with a trace, preconditions, steps and a predetermined expected result. (CO-10)
- Write a defect report that someone else can reproduce, and assign a severity and a priority with a reason for each. (CO-10)
- Read and apply a defect lifecycle state machine, naming the event, guard and effect for each transition and the role that owns it. (CO-6)
- Evaluate exit criteria against a test cycle summary and give a release recommendation that states the remaining risk. (CO-10)

## Key terms

- **Test strategy**: the organization-wide or project-wide approach to testing, such as which stages and techniques to use and how much to automate.
- **Test plan**: the document that applies the strategy to one release, stating what will be tested, how, by whom, where, when and with what stopping rules.
- **Test case**: one comparison of an expected result with an observed result, with the setup and the exact steps needed to perform it.
- **Traceability matrix**: a table that links each requirement to the test cases that check it, so that gaps in either direction are visible.
- **Entry criteria**: the conditions that must be true before a test cycle may begin, such as an identified build in the test environment.
- **Exit criteria**: the conditions that must be true before testing may stop and a release may be considered.
- **Test cycle**: one planned pass through the test cases against a specific build, followed by fixes and another pass.
- **Defect**: a difference between what the system does and what it should do, recorded in a report so that it can be tracked to closure.
- **Severity**: the impact of a defect if it occurs, judged without regard to schedule. It is usually proposed by the tester.
- **Priority**: how soon the business wants a defect fixed, set at triage by the people who own the schedule.
- **Triage**: the review of new defect reports to decide whether each is valid, how severe and urgent it is, and who owns it.
- **Regression testing**: rerunning earlier tests after a change to confirm that nothing that used to work has broken.

## From test strategy to test plan

### Strategy and plan are different documents

A **test strategy** is the general approach: we test at four stages, we automate the unit tests, we use the payment gateway's test mode and never real cards. It changes slowly and can be shared by many projects. A **test plan** applies that approach to one release. It names the build, the dates, the people and the stopping rules. Lecture 14A gave you the template; this section teaches you how to fill it in with decisions rather than placeholders.

A plan has seven parts, and each answers a question that otherwise gets answered by accident.

| Part | The question it answers | Pulse Fitness example |
|---|---|---|
| Scope | What is in, and what is explicitly out? | In: booking, waitlist, check-in, membership changes. Out: payment card processing, which belongs to the gateway provider |
| Approach by stage | Which stages and types, and why? | Unit tests for every Booking transition, interaction tests for cancel-and-promote, a system performance test for the 6:00 a.m. rush |
| Environment and data | Where does testing run, and with what data? | A test environment that mirrors production, the gateway in test mode, synthetic members only |
| Roles | Who writes, who runs, who fixes, who decides? | Analyst as test lead, two testers, the development partner fixes, the sponsor decides on known issues |
| Schedule | When does each cycle run, and when does it end? | Cycles inside months 5 to 7 so that conversion can begin on time |
| Entry and exit criteria | When may we start, and when may we stop? | See below |
| Risks | What could stop or distort testing? | A late build, a shared test environment, a tester pulled back to the front desk |

### Scope is a decision about risk

You cannot test everything, so the plan has to say what gets the attention. The practical method is **risk-based testing**: rank features by how likely they are to fail and how much a failure would cost, and spend effort in that order. For Pulse the ranking is not hard to justify. The waitlist and cancellation flow sits at the heart of the problem the sponsor hired you to solve, since the current app has no real waitlist and the front desk fields an estimated 150 or more booking complaints a month. A defect there is expensive. The equipment note screen is less central, so its test effort is smaller. Write the ranking and the reason into the plan, because the sponsor will want to see why one area got more hours than another.

State what is out of scope with the same care. "Payment card processing is not tested by us; the gateway provider's test mode is used only to confirm that PBMS sends and receives the right messages" prevents a surprise at acceptance. It also supports requirement NFR-08, which Lecture 13B states as encrypted traffic and no card numbers stored, so here it is the card-data rule: no card numbers are stored in or pass through PBMS. (NFR stands for nonfunctional requirement, as in Lecture 13B; FR stands for functional requirement.)

### Entry and exit criteria

**Entry criteria** protect the testers from wasting a cycle. Before Cycle 1 begins, the build must carry a version number, it must be deployed to the test environment, a short smoke test must pass (can a member log in, can a booking be made at all), and the synthetic data must be loaded. If any of those fail, testing waits. Starting anyway produces a pile of failures that say nothing about the system.

**Exit criteria** protect the project from stopping too early or never stopping. They must be measurable, agreed in advance and tied to the severity scheme introduced later. Illustrative criteria for the Pulse release candidate are listed here as assumptions for the exercise:

1. Every planned test case has been run on the final build, or its omission has been agreed in writing.
2. No Critical or Major defect is New, Open or awaiting retest.
3. Every Minor and Cosmetic defect is either fixed or deferred with the sponsor's knowledge.
4. The regression suite passes on the final build.
5. The alpha acceptance script is signed off by the front-desk team.

Criteria are agreed before the first test runs for a human reason. After a bad cycle, the pressure to relax the criteria is intense, and a team that wrote them down in calm can point to the page.

### A plan has a budget and a clock

The case packet places construction and testing in months 5 to 7 and conversion in months 7 and 8, with the ClassSpot sunset fixed at month 8. A plan that needs a full month for each of three cycles will not fit, so the schedule has to be built backward from the date that cannot move. The sensible reading is that testing is organized as short cycles, with the last one reserved for regression, and that any slippage is paid for by cutting low-risk scope, never by shortening the exit criteria silently. Ask early what happens when a cycle finds more than expected. The honest answer belongs in the risk list: the date is fixed, so the options are fewer features, more testers or a documented known issue.

## Designing test cases from the models

### Every test traces to something

A test case with no ancestor in the models is a guess about what matters, and a requirement with no test is a promise nobody has checked. The **traceability matrix** is the simplest tool for keeping both honest. Rows are requirements, columns are test cases, and a mark shows which cases check which requirement. Read the rows to find untested requirements and the columns to find tests that serve no requirement.

| Requirement | Statement (short) | Test cases |
|---|---|---|
| FR-02 | Waitlist a member when a class is full | TC-U02, TC-I01 |
| FR-03 | Promote the next waitlisted member when a spot opens | TC-U03, TC-U04, TC-I02, TC-S01 |
| FR-04 | Real-time booking list at the front desk | TC-I03 |
| FR-07 | Clearly display Confirmed or Waitlisted status | TC-U01, TC-S02 |
| NFR-08 | Encrypted traffic, no card numbers stored (the card-data rule) | TC-S03 |

A row with no entries is a gap. Use cases are a second rich source of cases. The Check In at Front Desk use case traces to FR-04 in the Assignment 3 key. Its main flow is one integration case, and each alternate flow is another: a member with no booking today, which leads to the walk-in flow, and a member whose membership is frozen, which blocks the check-in. A use case that lists only the happy path leaves testers to invent the other cases, so well-written alternate flows mean most of the cases are already written.

### A good expected result

The single most useful habit in test design is to write the expected result before the test is run, specifically enough that two testers would always agree on pass or fail. Compare two versions of the same case.

- Weak: "Cancel a booking and check that it works."
- Strong: "Precondition: Member A has a Confirmed booking in a 20-seat class that starts tomorrow, and Member B is Waitlisted for it. Steps: Member A cancels. Expected: A's booking is Cancelled, B's booking is Confirmed, and the class shows 20 of 20 seats booked."

The strong version states the starting state, because state-dependent behavior cannot be tested without one. It gives a number to compare. And it implies a trace: FR-03.

### State-based test design with the Booking machine

The Booking state machine is the best test-design asset in the case, because it is small enough to cover completely. The machine has seven states (Requested, Confirmed, Waitlisted, CheckedIn, Completed, Cancelled and NoShow) and five events (capacityChecked, spotOpened, memberCancels, checkIn and classEnds). Lay them out as a grid and there are 35 state and event pairs. Seven of those pairs have a transition, and one of the seven, Requested with capacityChecked, carries two guarded transitions, which is why the machine has 8 transitions. The other 28 pairs have none.

{{svg: w14b-booking-test-grid.svg | A grid of seven Booking states against five events. Seven cells are shaded because they have a transition, one of them holding two guarded transitions, numbered one to eight. Twenty-eight grey cells are marked reject. A key lists the eight transitions with their guards. | The Booking grid for test design: seven shaded pairs with a transition (eight transitions in all) and twenty-eight grey pairs with none. Each shaded transition gets a positive test and each grey pair gets a negative test.}}

That grid produces a complete test design in three layers.

1. **One positive test per transition: 8 cases.** Each starts in the source state, fires the event with the guard true, and expects the target state.
2. **One guard-false test for each way a guard can fail: 4 cases from three guards.** Waitlisted with spotOpened when the member is not next in line must leave the booking Waitlisted (guard one, 1 test). Confirmed with memberCancels at or after the class start must be refused (guard two, 1 test). The check-in guard on a Confirmed booking gets two tests, because it can fail in two ways: checkIn on a different day, and checkIn after the class has ended, must both be refused (guard three, 2 tests). So 1 + 1 + 2 = 4.
3. **One negative test for each of the 28 pairs with no transition.** Cancelling a Completed booking, checking in a Cancelled one, and spotOpened arriving at a NoShow booking are all included. Each expects the state to stay unchanged and the event to be refused.

That is 8 + 4 + 28 = 40 cases from one diagram, and the 28 can run as a single table-driven test with 28 rows, so they cost little. The negative layer is the one teams skip, and it is where corrupted data comes from.

Two cautions from this exercise, both worth putting in your report to the analyst. First, the Booking machine says that a guard-false event has no effect, but it does not say what the user sees: a silent refusal, an error message or a log entry. Until the specification says so, the expected result for those tests is only "state unchanged, no side effects". Second, the guard on Confirmed to NoShow, [never checked in], can never be false, because a booking that was checked in is already in CheckedIn, so it cannot be tested false. Ask whether the guard records intent or hides another condition. A guard that cannot be false is a small specification smell, and finding it is part of what testing is for.

### Boundary and data choices

Combine the grid with the black-box techniques of Lecture 14A. For Requested with capacityChecked in a 20-seat class, test 19 booked, 20 booked, and the invalid 21. For the cancellation guard, test one minute before the class starts, exactly at the start, and one minute after. The specification says "before class start", so the exact start is a refusal, and a test makes that interpretation explicit.

## Running a test cycle

### Environments and data

The **test environment** should resemble production closely enough that a pass means something, and it should be isolated enough that testing cannot harm real members. For PBMS that means a copy of the production architecture, the payment gateway in its test mode, and synthetic data. Never load real member records, because test environments are usually protected less carefully than production, and a leak from testing is still a leak. Name the synthetic members in a way that makes them recognizable (Test Member A, Test Member B) so that a stray test record is never mistaken for a person.

The build under test must be identifiable. Lecture 14A introduced configuration management; this is where it pays off. Every test run records the build number, so that a result can be tied to the code that produced it and so that a fix can be retested on the right build.

### Executing and recording

Each run of each case ends in one of four outcomes.

| Result | Meaning | What happens next |
|---|---|---|
| Pass | Actual result matched the expected result | Nothing, but record the build and tester |
| Fail | Actual result differed | Write a defect report (next section) and link it to the case |
| Blocked | The case cannot run because something earlier is broken | Link it to the blocking defect and rerun after the fix |
| Not run | The case was skipped or has not been reached | Record the reason; it counts against the exit criteria |

Run a short **smoke test** first on every new build. If a member cannot even log in, there is no point running 60 cases. Run the high-risk cases next, so that a late slip leaves the most important areas checked. Keep a log of what was run, by whom, on which build and when. A result without that record cannot be audited and cannot be repeated.

**Regression testing** deserves its own line in the schedule. A fix changes code, and changed code can break things that used to work, so each cycle reruns an agreed set of earlier cases in addition to the new ones. The Booking grid is a good regression suite: it is small, it runs quickly and it covers the behavior the rest of the system depends on.

### The test summary report

At the end of each cycle the test lead writes a short summary for the sponsor and the project manager. It should answer four questions with numbers: what was planned, what was run, what passed and what failed or was blocked, and what defects are open by severity. It should then give a recommendation and name the risk that remains. A pass rate alone is a poor summary. "80% passed" can describe a healthy cycle or a disastrous one, depending on which 20% failed. A cycle whose only failures are cosmetic is in better shape than one whose single failure corrupts bookings.

Be careful with metrics that reward the wrong behavior. If testers are judged by how many defects they find and developers by how few they receive, the two groups will argue over every report, and the argument will be about credit rather than about the system. The cultural issues from Lecture 14A apply here. In a setting with high respect for authority, a junior tester may hesitate to report a defect in a senior developer's work, and a report written as an accusation will be received badly almost anywhere. The remedy is the same in both cases: describe what the system did, never who did it.

## Writing a defect report

### Anatomy of a report someone else can reproduce

A **defect** report has one job: to let a person who was not there make the problem happen again. If the developer cannot reproduce the failure, the defect cannot be fixed, and a failing test that cannot be fixed has been wasted. A good report has these fields.

| Field | What goes in it |
|---|---|
| ID and title | A unique ID and a title that states the symptom and the condition, not "Booking broken" |
| Build and environment | Build number, environment, device and browser, and which studio configuration |
| Traces to | The test case and the requirement or model element it checks |
| Steps to reproduce | Numbered, minimal, starting from a stated state, using named synthetic data |
| Expected result | What should happen, and why (cite the requirement or guard) |
| Actual result | What did happen, precisely, with any message text |
| Frequency | Every time, or how many of how many attempts (see below) |
| Evidence | A screenshot or log excerpt, with no real member data and no card numbers |
| Severity | The tester's proposed impact rating |
| Priority, owner, status | Filled in at triage |

Compare a weak report with one that works. The weak one reads: "Waitlist is broken. Doesn't work when people cancel. Please fix ASAP." The developer does not know which build, which class, what was expected or what happened, and the capital letters supply emotion but no facts. The strong one reads: "DEF-07: Waitlisted member stays Waitlisted after a Confirmed member cancels. Build 0.9.3, test environment, Riverside. Preconditions: a 20-seat class tomorrow with 20 Confirmed bookings and one Waitlisted booking (Test Member B). Steps: 1. As Test Member A (Confirmed), cancel the booking. 2. Open Test Member B's bookings. Expected: B is Confirmed (FR-03, Waitlisted to Confirmed on spotOpened). Actual: B is still Waitlisted and the class shows 19 of 20 seats booked. Frequency: 3 of 3 attempts. Traces to TC-I02."

Frequency deserves a note. A failure that happens three times in three attempts is repeatable, so the steps reliably cause it. A failure that happens once in five attempts is intermittent, which points to timing, data that differs between attempts, a leftover test record or a race between two requests, such as two members cancelling at the same moment. Record what differed between the passing and failing attempts, and never retry until it passes and then forget the failure. Three habits make reports better. Report one defect per report, because a report that bundles two problems cannot be closed when only one is fixed. Reduce the steps to the shortest path that still fails, because a developer's time is the scarcest resource. And write the expected result with its source, because it turns "I think this is wrong" into "this contradicts the guard in the model".

### Severity and priority are different questions

**Severity** asks how bad it is if this happens. **Priority** asks how soon the business wants it fixed. They are related but not the same, and mixing them up is the most common error in defect handling. The tester, who has seen the failure, proposes the severity. The people who own the schedule and the budget set the priority at triage, because only they know what else is competing for the developers' time. An illustrative four-level severity scheme for Pulse follows. Teams define their own, so treat the wording as a worked example, not a standard.

| Level | Meaning | Pulse Fitness example |
|---|---|---|
| S1 Critical | Core function unusable, data lost or exposed, or a security rule broken, with no workaround | A card number is written to the application log (breaks NFR-08, the card-data rule) |
| S2 Major | An important function fails or gives wrong results; a workaround exists but is costly | A waitlisted member is not promoted, so the front desk must promote by hand |
| S3 Minor | A function works with a small deviation | The waitlist position on the confirmation screen is off by one |
| S4 Cosmetic | No effect on function | An email subject spells Waitlisted with a hyphen |

{{svg: w14b-severity-priority.svg | A two by two grid of severity against priority. High severity with high priority is a waitlist promotion failure, to fix now. High severity with low priority is a report crash for a studio with no classes yet, to schedule. Low severity with high priority is a misspelled studio name in the confirmation email before launch, to fix before launch. Low severity with low priority is an email subject wording difference, to defer. | Severity and priority vary independently. A high-impact defect can wait, and a trivial defect can block a launch.}}

The grid shows why you need both. A crash in the utilization report for a studio with no classes yet is a Major defect on severity, but it affects nobody until Northside opens, so its priority is low. A misspelled studio name in the confirmation email is Cosmetic on severity, but members will see it on every email the week of launch, so its priority is high. If you collapse the two into a single "importance" number, one of those decisions will be wrong.

## The defect lifecycle

### A defect is an object with states

A defect is a long-lived thing with a status that changes under rules, which means it has a state machine, and you can model it with the same notation you used for the Booking in Week 7. The diagram below is an illustrative workflow of seven states. Real trackers let a team configure their own, but nearly all of them contain these ideas.

{{svg: w14b-defect-lifecycle.svg | A UML state machine with an initial dot into New. New goes to Open on triage when reproduced and valid, to Rejected on triage when it works as designed, and to Duplicate on triage when it matches an existing defect. Open goes to Fixed on fixDelivered and to Deferred on deferDecision when severity is not Critical. Fixed goes to Closed on retest when the build passes and back to Open on retest when the build still fails. Deferred returns to Open on reschedule. Rejected returns to Open on dispute when there is new evidence. Closed and Duplicate are final. | The defect lifecycle as a state machine. Every transition is written as event [guard] / effect, and every transition has an owner.}}

Walk the machine in order. A report starts **New**: nobody has judged it. At **triage** the board rules in one of three ways. If the failure reproduces and contradicts a requirement or model, the defect becomes **Open**, with a severity, a priority and an owner recorded as the effect. If the behavior is what the specification says, or the failure cannot be reproduced, the report is **Rejected**, with the reason recorded. If it matches a defect already on file, it becomes a **Duplicate**, linked to the original, so that the fix happens once and the second reporter is told where to follow it.

An Open defect moves to **Fixed** when a developer delivers a fix in a new build. Note the name of that state: Fixed means "a fix has been delivered", not "the problem is gone". The only exit is the **retest**, which is the tester's job. If the failing case now passes on the new build, the defect is **Closed**. If it still fails, the defect returns to Open with its reopen count raised by one and the failing step noted, so the developer does not repeat the same attempt.

Two more states handle the real world. A defect may be **Deferred** when the board agrees that a workaround exists and the fix can wait for a later release. The guard is the interesting part: in this workflow a Critical defect cannot be deferred, so the machine blocks the one decision most likely to be made under pressure. A deferred defect comes back through a reschedule. And a rejected report can be disputed: if the reporter attaches new evidence, the report returns to Open, so rejection is a judgment that can be challenged, not a wall.

Notice what is missing. No transition goes from Open straight to Closed. That absence is the point. A defect cannot be closed on someone's word that it was fixed, because the guard on closure is a passing retest. Closed and Duplicate are final. If a closed defect appears again in a later build, the new failure is a new defect that links to the old one, because the old report described a different build.

Each transition has an owner. The reporter or tester creates the report and performs the retest. The triage board decides triage, deferral and rescheduling. The developer delivers fixes. Writing the owner next to the transition removes a whole class of arguments about who was supposed to move the report along.

### Try it: the defect log

The widget lets you play triage board, developer and tester on seven reports from the test effort. It refuses illegal moves, shows guards, and counts reopens. Aim for a passing release gate using legal moves only.

{{widget: defect-lifecycle | Fire lifecycle events on seven Pulse Fitness defect reports. Try deferring the Critical defect, closing a defect without a retest, and triaging a duplicate, then read the release gate to see which reports still block the release.}}

Try three things on purpose. Try to defer the card-number defect and read why the guard blocks it. Try to close a defect without retesting it. And triage the alpha tester's report as valid when the evidence says it duplicates DEF-07, then read the message the widget gives you about the evidence.

## Triage, metrics and the release decision

### The triage meeting

Triage is a short, regular meeting, often daily during a test cycle, where the analyst, the test lead, a developer and a business representative go through every New report. For each one they answer four questions: is it real, is it new, how bad is it, and how soon does the business want it fixed? They record severity and priority, name an owner and move the report to its next state. Keep it short by requiring that every report arrive complete. A report that cannot be reproduced goes back to its author with a request for steps, not onto a long discussion.

A second job of triage is to **classify the cause**. For each valid defect, note where it came from: a requirement that was wrong or unclear, a design decision, a coding slip, the test data, or the environment. This is where the analyst earns the seat. A pattern of requirement-caused defects points upstream to elicitation and modeling, and fixing the code will not stop it. It also answers the discussion question for the week: at which level of testing should this defect have been caught? A defect that only appeared in alpha testing but could have been seen by a unit test on the Booking grid is evidence that the lower levels need more cases.

### Reading trends, not just totals

Track three simple things across cycles. First, defects found and fixed per cycle: in a healthy project the number found falls cycle after cycle, and a cycle that finds more than the last is a signal to ask why before celebrating the testers. Second, the age of open defects: a Major defect that has sat in Open for a week is a schedule problem hiding in a list. Third, the reopen count: a defect reopened more than once suggests that the fix is not understood, and a conversation will help more than a third attempt. Numbers like these inform judgment. They do not replace it, and a team that treats a target number as the goal will find ways to meet the number.

### The release decision

At the end of the last cycle the test lead compares the results to the exit criteria and writes a recommendation. The recommendation is one of three: release, release with known issues, or do not release. Releasing with known issues is normal, and it is honest only when every known issue is listed, rated, and accepted by the sponsor in writing. The report states the **residual risk**: what has not been tested, what is deferred, and what the front desk should watch for in the first week. The decision itself belongs to the sponsor, and the analyst's job is to make it an informed one.

## Pulse Fitness worked example

**Situation.** The Pulse Fitness team is part-way through the PBMS test effort and has just finished Cycle 1 on the waitlist feature. A test plan for the same system might count about 40 unit, 12 integration, 6 system and 3 acceptance cases (illustrative) for this feature, 61 in all. All counts, builds and ratings below are illustrative assumptions for the exercise.

**Step 1: Cycle 1 summary.** Of the 61 planned cases, 57 were run and 4 were blocked. Of those run, 49 passed and 8 failed. The 4 blocked cases are integration cases that need a promotion to happen, so they wait for the first defect below.

| Planned | Run | Passed | Failed | Blocked | Not run |
|---|---|---|---|---|---|
| 61 | 57 | 49 | 8 | 4 | 0 |

Forty-nine of 61 is about 80%, but the number alone tells the sponsor little. The failures are what matter.

**Step 2: Eight failures, five defects.** Several failing cases share a cause. Three cases fail because of DEF-07, two because of DEF-08, and one each because of DEF-09, DEF-10 and DEF-11.

| ID | Title | Severity | Priority | Cause |
|---|---|---|---|---|
| DEF-07 | Waitlisted member not promoted after a cancellation | S2 Major | P1 | Code |
| DEF-08 | Check-in accepted after the class has ended | S2 Major | P1 | Code (guard missing) |
| DEF-09 | Email says Wait-listed, screens say Waitlisted | S4 Cosmetic | P3 | Text |
| DEF-10 | A CheckedIn booking can be cancelled | S2 Major | P1 | Code |
| DEF-11 | Waitlist position off by one on the confirmation screen | S3 Minor | P2 | Code |

DEF-08 and DEF-10 both came from the negative layer of the Booking grid. Check-in after the class end and memberCancels on a CheckedIn booking are exactly the pairs a happy-path suite never tries.

**Step 3: Follow DEF-07 through the lifecycle.** It is New on Monday. At triage it is reproduced, contradicts FR-03 and the Waitlisted to Confirmed transition, and becomes Open, rated Major and P1 because promotion is the core of the project, with the development partner as owner. The partner delivers a fix in build 0.9.4 and the defect becomes Fixed. The tester reruns the failing case and also a nearby case with two waitlisted members. The first passes and the second fails, because the fix promoted the newest member instead of the oldest. The retest guard [build still fails] is true, so DEF-07 returns to Open with its reopen count at one, and the report notes the failing step. Build 0.9.5 fixes the order, the retest passes, and DEF-07 is Closed. The four blocked cases can now be run.

**Step 4: Two edge reports.** During alpha testing a front-desk associate reports "nobody was promoted after a cancel". Triage sees the same steps and the same result as DEF-07, so the report becomes a Duplicate linked to DEF-07, and the associate is told where to follow progress. Another associate reports that she cannot cancel a booking after class. The booking is Completed, the Booking machine has no memberCancels transition out of Completed, and the report is Rejected with the reason "works as designed", which a front-desk procedure card should explain.

**Step 5: The recommendation.** Against the exit criteria, the summary says: do not release yet. Two Major defects are still Open, regression has not been run on a final build, and the 4 formerly blocked cases have not been rerun. The plan for Cycle 2 retests DEF-07, DEF-08 and DEF-10, runs the 28-row negative table again and runs regression. The residual-risk line says the Booking grid is fully covered but the notification retry has had only the sent case tested.

The reasoning to carry away: every failure leads to a defect with a trace, every defect leads to a state, and every state feeds the release decision.

## Common mistakes

- **Writing the plan after the testing has started.** A plan written afterward only describes what happened and protects nobody. Write scope, criteria and roles first, and record changes to them as decisions.
- **Vague expected results and missing preconditions.** "It works" cannot fail, and a case that does not state the starting state cannot be repeated. Name the state, the data and the exact result.
- **Reporting symptoms with no steps.** A report that cannot be reproduced cannot be fixed. Include build, environment, numbered steps, expected and actual results, and the case it traces to.
- **Confusing severity with priority.** One is impact and the other is urgency. Let the tester propose the first and the business set the second, and record a reason for each.
- **Closing a defect because the developer said it was fixed.** Fixed means a fix was delivered. Only a passing retest on the identified build justifies Closed, and a failed retest reopens the defect.

## Check yourself

{{check
q: At the end of Cycle 1, 49 of 61 planned test cases passed. What should the test summary report say about this number?
a: That the system is 80% ready for release
a: That the number alone is not enough, and the open defects by severity decide the recommendation | correct
a: That the failed cases can be ignored if the pass rate is above 75%
why: A pass rate hides which cases failed. Eight failures that include a corrupted booking are far worse than eight cosmetic ones, so the summary must report open defects by severity and then recommend.
}}

{{check
q: The Booking machine has 35 state and event pairs, 7 of which have a transition. How many pairs need a negative test expecting the event to be refused?
a: 7
a: 8
a: 28 | correct
a: 35
why: Thirty-five minus 7 leaves 28 pairs with no transition. The eight transitions also need positive tests, and some guarded transitions need guard-false tests on top of the 28.
}}

{{check
q: A tester finds that the studio name is misspelled in the confirmation email the week before launch. Which rating fits best?
a: Severity S4 Cosmetic, priority high | correct
a: Severity S1 Critical, priority high
a: Severity S4 Cosmetic, priority low
a: Severity S2 Major, priority low
why: The failure has no effect on function, so its severity is Cosmetic. Every member will see it on launch week emails, so the business wants it fixed first, which makes the priority high. Severity and priority are independent.
}}

{{check
q: In the defect lifecycle, DEF-12 is Fixed and the retest still fails. What happens?
a: It moves to Closed, because a fix was delivered
a: It moves to Rejected, because the fix was not accepted
a: It moves back to Open, the reopen count goes up and the failing step is noted | correct
a: It stays Fixed until the developer tries again
why: Fixed leaves only through retest. A retest with the guard [build still fails] sends the defect back to Open with the reopen count raised, and the note helps the developer avoid repeating the same attempt.
}}

{{check
q: Why does the lifecycle in this lecture forbid deferring a Critical defect?
a: Because deferral takes too long to record
a: Because the guard blocks the decision most likely to be made under schedule pressure | correct
a: Because Critical defects are always rejected at triage
why: The deferDecision transition has the guard [severity is not Critical]. A Critical defect has no workaround and breaks a core rule, so the process stops it from being postponed.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 3 to 4 students.

**Scenario.** Pulse Fitness is adding the equipment module from Lecture 14A: a coordinator logs an equipment issue (the Log an Equipment Issue use case), the equipment status becomes NeedsMaintenance, and a MaintenanceRecord is appended. The requirement FR-08 says an issue can be logged in under 2 minutes, and FR-06 says corporate must see equipment status across all four studios. Each studio has about 35 major equipment items. Use the test cases you wrote in Lecture 14A as raw material, and use the defect-lifecycle widget to check your reasoning about states.

**Steps**

1. (0 to 8 minutes) Write a one-page test plan for the module with scope (in and out), the stages and types you will use, the environment and data, roles, and at least three entry or exit criteria that are measurable.
2. (8 to 15 minutes) Write four test cases that trace to FR-08 or FR-06, each with preconditions, steps and a specific expected result. Include one negative test for an illegal Equipment status change.
3. (15 to 22 minutes) A tester finds that logging an issue takes 4 minutes on the tablet, and that the status stays In Service afterward. Write one defect report for the second problem with all fields, and propose a severity.
4. (22 to 27 minutes) As the triage board, set the priority for both problems, name the owner and the lifecycle state each report moves to, and say which event and guard moved it.
5. (27 to 30 minutes) Swap with another team. Each team checks the other's expected results and exit criteria for measurability and writes one improvement.

**Deliverable:** One page or file per team with the plan, the four test cases, the defect report, the triage decisions and the swap improvement, submitted at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Criteria are measurable, expected results are specific, the defect report is reproducible, and severity, priority and lifecycle moves are used correctly | 10 |
| Pulse Fitness fit | Uses the equipment use case, the 2-minute and four-studio requirements, and the fixed month 8 deadline | 8 |
| Clarity | Complete fields, readable tables, one-sentence reasons for each rating and a swap improvement that could be applied directly | 7 |

## Summary

A test strategy sets the general approach, and a test plan applies it to one release by stating scope, approach by stage, environment and data, roles, schedule, entry and exit criteria and risks. Scope is a risk decision, and exit criteria must be measurable and agreed before testing starts. Test cases trace to requirements, use cases and models, and each carries preconditions and a predetermined expected result. The Booking state machine yields a complete suite: one positive test per transition, guard-false tests where guards can fail, and a negative test for each of the 28 pairs with no transition. A test cycle runs on an identified build in a safe environment with synthetic data, records pass, fail, blocked and not run, and ends with a summary that reports open defects by severity, not just a pass rate. A defect report must let a stranger reproduce the problem. Severity is impact and priority is urgency. The defect lifecycle is a state machine in which Fixed is not Closed, a failed retest reopens a defect, Critical defects cannot be deferred, and duplicates and rejections are recorded outcomes. Triage classifies causes as well as ratings, and the release decision compares the results to the exit criteria and states the residual risk.

## What's next

Lecture 15A, Installation and operation: conversion, change management and post-implementation, moves from a system that has been proven to one that people actually use. You will compare direct, parallel, pilot and phased conversion, see how a change management plan prepares the organization, and learn what happens after go-live. The known issues and residual risks from today's release recommendation become inputs to the conversion plan, because a deferred defect is something the front desk needs to be warned about. The week overview lists the due dates for any lab or assignment attached to this week.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, Chapter 12: the test plan, test cases and the stages of testing, which this workshop extends with plan structure and defect tracking.
- Pulse Fitness Case Packet v1.0, the Assignment 2, 3 and 4 solution guides, and the Week 7 Booking state machine: the source of the requirements, use cases, the Booking transitions and the budget and schedule figures used here.
- Lecture 14A, System construction: programming, documentation and testing: the test stages, test types and the test plan template that this workshop completes.
- Hofstede's cultural dimensions, as introduced in Lecture 14A: a lens for noticing how norms about authority and disagreement affect how defects are reported and received.
