# Week 14 · Lecture B script: Test planning and defect tracking workshop

STATUS: gap-filled, review needed
WORDS: 7931
RUNTIME: 58:42

## SEGMENT 1 [cold-open]: Thursday night, one failed test
### Scene 1  ·  00:00 to 01:03  ·  63 sec  ·  ~152 words
VISUAL: [slide] Title card, then a photo placeholder of a laptop on a studio front desk late in the evening showing a red failed test, then a chat bubble reading "Is that a bug? How bad?"
MOTION: Title builds in on "Pulse Fitness"; the red result fades in on "one failed test"; the chat bubble pops in on "How bad".
AVATAR: Full-screen presenter for the first two sentences, then picture-in-picture bottom-right. Warm and direct.
CAPTION NOTES: Spell "Pulse Fitness" exactly. Say "lecture fourteen B". Expand PBMS as Pulse Booking and Membership System on first use.
NARRATION: It is Thursday evening at Pulse Fitness. The team is testing the Pulse Booking and Membership System, which everyone calls PBMS, and a tester named Priya has just seen one test fail. A member was waitlisted for a full class, another member cancelled, and nobody was promoted. She sends one message to the group chat. It says, the waitlist is broken. Within a minute three people have asked three different questions. Which build was it? Is it a real bug or a misunderstanding? And does this stop the release? Nobody can answer, because the message has no build, no steps and no rating, and the team has no agreed way to decide. Last lecture you learned the kinds of testing. Today is the workshop on running it. You will plan the testing, write cases and reports that people can act on, and follow a defect from its first report to its closure.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:03 to 02:00  ·  58 sec  ·  ~139 words
VISUAL: [slide] Five objectives appear one at a time on a clean card, each with a small icon: a clipboard, a traceability grid, a magnifying glass over a report, a state diagram, and a green light.
MOTION: Each objective builds in on its number; the grid icon draws on "trace"; the green light turns on at "release recommendation".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Say "state machine" as two words. Say "severity" and "priority" slowly.
NARRATION: By the end of this lecture you should be able to do five things. One, write a test plan that states scope, approach, environment, roles, schedule, entry and exit criteria, and risks. Two, derive test cases from a requirement, a use case and a state machine, each with a trace, preconditions and a specific expected result. Three, write a defect report that a stranger can reproduce, and give it a severity and a priority with a reason for each. Four, read the defect lifecycle as a state machine, naming the event, the guard and the effect on every transition. Five, compare a test cycle to the exit criteria and give a release recommendation that names the remaining risk. The in-class activity today uses all five on the equipment module, so treat the lecture as the toolkit for that work.
TRANSITION: Cut.

## SEGMENT 3 [content]: From test strategy to test plan
### Scene 3  ·  02:00 to 03:02  ·  62 sec  ·  ~149 words
VISUAL: [side-by-side] Left card "Test strategy: how we test, in general". Right card "Test plan: how we test this release, with dates and names". An arrow labeled "applied to" joins them.
MOTION: The left card slides in on "strategy"; the right card slides in on "plan"; the arrow draws on "applied to".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "test strategy" and "test plan" clearly. Spell "PBMS".
NARRATION: Start with a distinction that people blur. A test strategy is the general approach. We test in four stages. We automate the fast unit tests. We use the payment gateway's test mode and never real cards. A strategy changes slowly, and many projects can share one. A test plan is different. It applies the strategy to one release of one system. It names the build, the dates, the people, and the rules for starting and stopping. Last lecture gave you a template with these headings. Today the headings become decisions. Why does that matter? Because a heading with nothing under it protects nobody. If the plan says roles and the box is empty, then on Thursday night nobody knows who is allowed to say that a failed test blocks the release. A plan is a set of answers written down before the pressure arrives, when everybody is still calm.
TRANSITION: Dissolve.

### Scene 4  ·  03:02 to 04:04  ·  62 sec  ·  ~149 words
VISUAL: [diagram-build] A seven-row table builds in, one row per plan part: scope, approach, environment and data, roles, schedule, entry and exit criteria, risks. A question appears beside each row.
MOTION: Rows build in on "scope", "approach", "roles" and "risks"; each question fades in with its row.
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "entry and exit criteria". Expand QA as quality assurance.
NARRATION: A plan has seven parts, and each answers a question that would otherwise be answered by accident. Scope asks what is in and what is explicitly out. Approach asks which stages and types of testing, and why. Environment and data ask where testing runs and with what records. Roles ask who writes the cases, who runs them, who fixes, and who decides. Schedule asks when each cycle runs and when testing ends. Entry and exit criteria ask when we may start and when we may stop. Risks ask what could stop or distort the testing. For Pulse the roles are easy to name. The analyst is the test lead, two testers run the cases, the development partner fixes defects, and the sponsor, Renee Okafor, decides about known issues. Notice that the sponsor appears in the plan. She owns the budget of twenty-five thousand dollars for testing and quality assurance.
TRANSITION: Dissolve.

### Scene 5  ·  04:04 to 05:06  ·  62 sec  ·  ~151 words
VISUAL: [chart] A horizontal bar chart of illustrative test effort per Pulse feature area. Booking and waitlist is the longest bar, then check-in, then membership changes, then equipment notes. Each bar has a small label for likelihood and cost of failure.
MOTION: Bars grow left to right on "booking and waitlist", "check-in" and "equipment notes"; the label "illustrative" stays pinned in the corner.
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "risk-based testing". Mention that the bar lengths are illustrative, not measured.
NARRATION: Scope is a decision about risk. You cannot test everything, so you rank features by how likely they are to fail and how much a failure would cost, and you spend effort in that order. This is called risk-based testing. For Pulse the ranking is not hard to defend. The sponsor hired you because the current app has no real waitlist, and the front desk fields an estimated one hundred fifty or more booking complaints every month. A bug in the waitlist or the cancellation flow is therefore expensive, so it gets the longest bar. Check-in is next, since the front desk uses it constantly. The equipment notes screen matters, but a failure there costs less. The bar lengths on screen are illustrative, not measured. What matters is that the ranking and its reason go into the plan, so the sponsor can see why one area received more hours than another.
TRANSITION: Dissolve.

### Scene 6  ·  05:06 to 06:15  ·  69 sec  ·  ~166 words
VISUAL: [slide] Two columns. In scope: booking, waitlist, check-in, membership changes. Out of scope: card processing, with a note reading "gateway test mode only confirms the messages". A highlighted line reads NFR-08.
MOTION: The in-scope list builds on "in scope"; the out-of-scope card appears on "card processing"; the NFR line highlights on "no card numbers".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand NFR as nonfunctional requirement. Say "N F R zero eight".
NARRATION: State what is out of scope with the same care as what is in. Pulse keeps its payment gateway, so PBMS does not process card payments. A careless plan says nothing about it, and at acceptance somebody asks, did you test payments? A careful plan says, card processing is not tested by us. The gateway's test mode is used only to confirm that PBMS sends and receives the right messages. That sentence also connects to a nonfunctional requirement, which the course writes as NFR zero eight. Lecture 13B states it as encrypted traffic and no card numbers stored, so here we use its card-data rule. It says no card numbers are stored in, or pass through, PBMS. Notice what the test for it looks like. You do not try to process cards. You make a test payment in test mode and then search the logs, the cache and the database for anything that looks like a card number. Out of scope never means out of mind.
TRANSITION: Dissolve.

### Scene 7  ·  06:15 to 07:14  ·  59 sec  ·  ~143 words
VISUAL: [timeline] A timeline of the eight-month project with construction and testing across months five to seven and conversion across months seven and eight. Entry gates sit before each cycle and an exit gate sits at the end of testing. The month-eight deadline is a fixed red line.
MOTION: The timeline draws on "month five"; entry gates drop in on "entry criteria"; the exit gate appears on "exit criteria"; the red line pulses on "does not move".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "entry criteria" and "exit criteria". The criteria shown are illustrative assumptions.
NARRATION: Now the gates. Entry criteria protect testers from wasting a cycle. Before Cycle one starts, the build must carry a version number, be deployed to the test environment, pass a short smoke test, and have its synthetic data loaded. If any of that is missing, testing waits, because starting anyway produces failures that say nothing about the system. Exit criteria protect the project from stopping too early or never stopping. They must be measurable and agreed in advance. For example, every planned case has been run on the final build, no Critical or Major defect is still open, and the regression suite passes. Why write them in advance? After a bad cycle, pressure to relax them is intense. A team that wrote them down in calm can point at the page, and the page is much harder to argue with than a memory.
TRANSITION: Dissolve.

### Scene 8  ·  07:14 to 08:20  ·  66 sec  ·  ~159 words
VISUAL: [slide] A short risk register with four rows: late build, shared test environment, tester pulled back to the front desk, more defects than expected. Each row has an owner and a response. A red banner reads "month eight does not move".
MOTION: Rows appear on "late build", "shared environment" and "front desk"; the banner pulses on "does not move".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "risk register". Mention that the rows are illustrative.
NARRATION: The last two parts of the plan are the ones people write in a hurry, the schedule and the risks. Look at the schedule first. The case packet puts construction and testing in months five to seven and conversion in months seven and eight, and the sunset of the old booking app is fixed at month eight. So you build the schedule backward from the date that cannot move. Short cycles work better than one long one, with the last cycle reserved for regression. Then the risks. A late build. A test environment that another team is also using. A tester pulled back to the front desk on a busy Saturday. And the most important one, a cycle that finds more than you expected. Because the date is fixed, the honest answers are fewer features, more testers, or a documented known issue. They are never shorter exit criteria, quietly. Put that answer in the plan before anyone needs it.
TRANSITION: Dissolve.

### Scene 9  ·  08:20 to 08:39  ·  19 sec  ·  ~47 words
VISUAL: [slide] Recap card with three lines: strategy versus plan, seven parts, gates written first.
MOTION: Lines build in on "strategy", "seven parts" and "gates".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: To recap. A strategy is the general approach and a plan applies it to one release. The plan has seven parts, and scope is a risk decision. Entry and exit criteria are measurable and written before the first test runs. Next, the cases that fill the plan.
TRANSITION: Dissolve.

## SEGMENT 4 [content]: Designing test cases from the models
### Scene 10  ·  08:39 to 09:46  ·  66 sec  ·  ~160 words
VISUAL: [diagram-build] A traceability matrix builds in. Rows are FR-02, FR-03, FR-04, FR-07 and NFR-08. Columns are test case IDs. Marks appear, then one row is left empty and highlighted.
MOTION: Rows build in on "requirements"; marks appear on "test cases"; the empty row highlights on "gap".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "traceability matrix". Expand FR as functional requirement.
NARRATION: Every test case should trace to something. A case with no ancestor in the models is a guess about what matters, and a requirement with no case is a promise nobody has checked. The simplest tool that keeps both honest is the traceability matrix. Rows are requirements, columns are test cases, and a mark says that this case checks that requirement. Read the rows, and an empty row is an untested requirement. Read the columns, and an empty column is a test that serves no requirement. Pulse has useful rows. Functional requirement two is the waitlist. Functional requirement three is promotion of the next waitlisted member. Functional requirement four is the real-time list at the front desk. Functional requirement seven is clear Confirmed or Waitlisted labels. Nonfunctional requirement eight includes the card-data rule, no card numbers stored. If one of those rows is empty on the day you review the plan, you have found a gap for almost no cost.
TRANSITION: Dissolve.

### Scene 11  ·  09:46 to 10:48  ·  62 sec  ·  ~151 words
VISUAL: [whiteboard] A use case card for Check In at Front Desk with its main flow and two alternate flows. Arrows turn each flow into a test case card: main flow, no booking for today, membership frozen.
MOTION: The main flow card appears on "main flow"; alternate cards appear on "no booking" and "frozen"; arrows draw on "each flow becomes a case".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "the Check In at Front Desk use case".
NARRATION: Requirements are one source of test cases. Use cases are another, and they are generous. Take the Check In at Front Desk use case, which traces to functional requirement four. Its main flow has the associate select the member, the system verify a Confirmed booking, mark it CheckedIn, and show a confirmation. That is one case. But each alternate flow is a case of its own. The member has no booking today, so the system offers a walk-in booking. The membership is frozen, so check-in is blocked. Each flow becomes a case with its own starting state and its own specific expected result. This is why alternate flows matter in analysis. A use case that lists only the happy path leaves testers to invent the other cases, and they will invent different ones from the developers. When the analyst writes the alternate flows well, the test cases are mostly already written.
TRANSITION: Dissolve.

### Scene 12  ·  10:48 to 11:48  ·  60 sec  ·  ~146 words
VISUAL: [side-by-side] Left card "Weak": "Cancel a booking and check that it works." Right card "Strong": a full case with preconditions, steps and a numeric expected result. Pass and fail stamps appear.
MOTION: The weak card appears on "weak"; it gets a question mark on "cannot fail"; the strong card slides in on "strong"; the expected result highlights on "twenty of twenty".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "expected result". Spell "Waitlisted" and "Confirmed" exactly.
NARRATION: The most useful habit in test design is to write the expected result before the test runs, in terms exact enough that two testers always agree on pass or fail. Compare two versions of one case. The weak one says, cancel a booking and check that it works. Nothing in that sentence can fail. The strong one says, Member A has a Confirmed booking in a twenty-seat class that starts tomorrow, and Member B is Waitlisted for it. Member A cancels. Expected, A is Cancelled, B is Confirmed, and the class shows twenty of twenty seats booked. The strong version states the starting state, and that matters, because behavior that depends on state cannot be tested without one. It gives a number to compare. And it quietly traces to functional requirement three. Strong cases are not longer by accident. They are longer because they contain decisions.
TRANSITION: Dissolve.

### Scene 13  ·  11:48 to 12:45  ·  56 sec  ·  ~136 words
VISUAL: [diagram-build] The site diagram w14b-booking-test-grid builds in. First the row and column headers, then the thirty-five cells as plain grey, then seven cells shade in.
MOTION: Headers draw on "seven states" and "five events"; cells fill on "thirty-five pairs"; seven cells shade on "have a transition".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "capacityChecked", "spotOpened", "memberCancels", "checkIn" and "classEnds" as written, in camel case. Say "Booking state machine".
NARRATION: The Booking state machine is the best test design asset in the case, because it is small enough to cover completely. It has seven states, Requested, Confirmed, Waitlisted, CheckedIn, Completed, Cancelled and NoShow. It has five events, capacityChecked, spotOpened, memberCancels, checkIn and classEnds. Put states down the side and events across the top, and you get a grid of thirty-five state and event pairs. Now shade the pairs where the diagram draws a transition. Seven pairs have one. One of those, Requested with capacityChecked, carries two guarded transitions, seats available and class full, which is why the machine has eight transitions across seven pairs. Everything else on the grid is white space on the diagram. White space is where a tester should look hardest, because the diagram says nothing there, and silence is where defects live.
TRANSITION: Dissolve.

### Scene 14  ·  12:45 to 13:45  ·  60 sec  ·  ~146 words
VISUAL: [whiteboard] A growing Pulse whiteboard titled "Booking test design". Layer one is written: one positive test per transition. Layer two: guard-false tests. Layer three: negative tests for the pairs with no transition. A blank counter sits beside layers one to three.
MOTION: Layer one appears on "positive test"; layer two on "guard is false"; layer three on "no transition"; the counters stay blank on "count them yourself".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "guard-false". Do not reveal the counts yet.
NARRATION: Use the grid to build the test suite in three layers. Layer one is a positive test for every transition. Start in the source state, fire the event with the guard true, and expect the target state. Layer two covers the guards. Any guard that can be false needs its own test where it is false. If a waitlisted member is not next in line when a spot opens, the booking must stay Waitlisted. If a member cancels at or after the class start, the cancellation must be refused. Layer three is the one teams skip. For every pair with no transition, fire the event and expect two things, the state does not change and the event is refused. Cancelling a Completed booking is the classic example. I am not going to give you the counts yet. At the next pause you will work them out.
TRANSITION: Dissolve.

### Scene 15  ·  13:45 to 14:41  ·  55 sec  ·  ~134 words
VISUAL: [slide] Boundary example for a twenty-seat class. A number line shows nineteen booked, twenty booked and twenty-one booked, then a clock line shows one minute before, exactly at, and one minute after class start.
MOTION: The number line draws on "nineteen"; the clock line draws on "exactly at the start"; a refused stamp lands on "refusal".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "boundary value". Mention the guard text "before class start".
NARRATION: Combine the grid with the boundary technique from last lecture. For Requested with capacityChecked in a twenty-seat class, test nineteen booked, twenty booked, and the invalid twenty-one. The edges are where mistakes in comparisons hide. For the cancellation guard, test one minute before the class starts, exactly at the start, and one minute after. The specification says before class start, so the exact moment of the start is a refusal. Does everyone agree with that reading? A test forces the question. If the analyst, the developer and the sponsor each picture a different answer, you want to find out in a conference room, not at the front desk. Writing the test with a stated expected result turns a private assumption into a public decision, and that is half of what test design is for.
TRANSITION: Dissolve.

### Scene 16  ·  14:41 to 15:00  ·  19 sec  ·  ~47 words
VISUAL: [slide] Recap card with three lines: trace every case, expected result first, the grid gives layers.
MOTION: Lines build in on "trace", "expected result" and "grid".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
ROLE: recap
NARRATION: To recap. Every case traces to a requirement or a model element. The expected result is written first, with a stated starting state. The Booking grid gives three layers of cases, positive, guard-false and negative, and boundaries sharpen all three. Now pause and work out the counts.
TRANSITION: Cut.

## SEGMENT 5 [pause]: Pause and try: count the Booking tests
### Scene 17  ·  15:00 to 17:25  ·  145 sec  ·  ~60 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] The Booking grid with the question beside it and a silent countdown timer in the corner.
MOTION: The timer starts on "pause the video"; the grid stays on screen throughout.
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "thirty-five pairs" and "seven pairs".
PAUSE: 120
QUESTION: The Booking machine has 35 state and event pairs, and 7 of them have a transition. How many negative tests does layer three need? Which guards can be false, so that layer two needs a case? What is the total number of cases?
REVEAL: Layer three needs 28 cases, one for each pair with no transition. Layer one needs 8 positive cases, one per transition. Layer two needs 4: waitlisted with spotOpened when not next in line, memberCancels at or after the class start, checkIn on the wrong day, and checkIn after the class ends. Total: 8 plus 4 plus 28 equals 40. The guard never checked in on Confirmed to NoShow can never be false, so it adds no case.
NARRATION: Pause the video and try this. Look at the grid. Seven of the thirty-five pairs have a transition. Work out how many negative tests layer three needs. Then decide which of the guards can actually be false, and add a case for each. Finally, total all three layers. Take your time, and write your numbers down before you press play.
TRANSITION: Cut.

## SEGMENT 6 [content]: Running a test cycle
### Scene 18  ·  17:25 to 18:41  ·  77 sec  ·  ~185 words
VISUAL: [whiteboard] The Pulse whiteboard from earlier returns. Beside the three layers the counts are written in: eight, four and twenty-eight, then a total of forty. A small red note reads "guard never false".
MOTION: The counts write in on "eight positive", "four guard-false" and "twenty-eight negative"; the total circles on "forty"; the red note appears on "can never be false".
AVATAR: Picture-in-picture bottom-right, with a small nod as the answer lands.
CAPTION NOTES: Say "forty cases". Say "NoShow" as no show.
NARRATION: Here is the answer to the pause. Thirty-five pairs minus the seven that have a transition leaves twenty-eight pairs with none, so layer three needs twenty-eight negative tests. Layer one has one positive test for each of the eight transitions. Layer two has four cases from three guards. The waitlist guard gives one, a waitlisted member who is not next in line. The cancellation guard gives one, a cancellation at or after the start. The check-in guard on a Confirmed booking gives two, because it can fail in two ways: a check-in on the wrong day, and a check-in after the class ends. One plus one plus two is four. Eight plus four plus twenty-eight is forty cases from one diagram, and the twenty-eight can run as one table-driven test with twenty-eight rows, so they cost very little. One more observation. The guard on Confirmed to NoShow says never checked in. But a member who checked in is already CheckedIn, so that guard can never be false. Ask the analyst whether it records an intention or hides another condition. Finding that is part of testing.
TRANSITION: Dissolve.

### Scene 19  ·  18:41 to 19:43  ·  62 sec  ·  ~149 words
VISUAL: [flow-animation] A request flows from a tester's laptop to a test environment box that mirrors the production layout, with the payment gateway in test mode off to the side. A wall separates it from a production box holding real member records.
MOTION: The request arrow moves on "test environment"; the gateway badge appears on "test mode"; the wall draws on "real member records".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "synthetic data". Spell "Test Member A".
NARRATION: Now run the cycle. The test environment has to resemble production closely enough that a pass means something, and it has to be isolated enough that testing cannot harm real people. For PBMS that means the same architecture as production, the payment gateway in test mode, and synthetic data only. Never load real member records into a test environment. Test systems are usually protected less carefully than production, so a leak from testing is still a leak, and the members never agreed to be test subjects. Name your synthetic people so they cannot be mistaken for real ones. Test Member A and Test Member B are boring on purpose. A stray record called Test Member A in the production database is easy to spot and delete. A stray record that looks like a real member is a problem that someone finds three months later, in front of a customer.
TRANSITION: Dissolve.

### Scene 20  ·  19:43 to 20:46  ·  63 sec  ·  ~152 words
VISUAL: [timeline] A cycle timeline. First a new build tagged with a version, then a smoke test, then high-risk cases, then remaining cases, then a regression block, then a summary.
MOTION: The build tag appears on "version number"; the smoke test gate opens on "smoke test"; the blocks fill on "high-risk" and "regression".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "configuration management". Say "smoke test".
NARRATION: Every cycle starts with an identified build. Remember configuration management from last lecture. Each test run records the build number, so a result can be tied to the code that produced it, and a fix can be retested on the right build. Then run a short smoke test first. Can a member log in, can a booking be made at all? If the answer is no, there is no point running sixty cases, and you tell the developers straight away. After the smoke test, run the high-risk cases next. That ordering is deliberate. If time runs out or a build breaks halfway, the areas you have already checked are the ones that mattered most. Run the remaining cases after that, and finish with the regression block. Keep a log of what ran, who ran it, on which build and when. A result without that record cannot be audited and cannot be repeated.
TRANSITION: Dissolve.

### Scene 21  ·  20:46 to 21:49  ·  63 sec  ·  ~152 words
VISUAL: [side-by-side] A four-row table of outcomes. Pass, Fail, Blocked, Not run, each with its meaning and the next action. Blocked has an arrow to a defect card.
MOTION: Rows build in on "pass", "fail", "blocked" and "not run"; the arrow draws on "blocking defect".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "blocked" clearly. Distinguish it from "not run".
NARRATION: Each case ends in one of four outcomes, and the difference between them matters. Pass means the actual result matched the expected result. Record the build and the tester, and move on. Fail means it differed, and a failure is not finished until it has a defect report linked to the case. Blocked means the case could not run because something earlier is broken. If promotion never happens, then every integration case that needs a promotion is blocked. Link each blocked case to the blocking defect, and rerun them after the fix. Not run means the case was skipped or has not been reached, and that counts against the exit criteria. Why keep blocked apart from fail? Because a blocked case tells you nothing about the code it was meant to test. Counting it as a failure overstates the damage, and counting it as a pass hides the fact that nobody looked.
TRANSITION: Dissolve.

### Scene 22  ·  21:49 to 22:53  ·  64 sec  ·  ~155 words
VISUAL: [chart] Two stacked bars for two imaginary cycles with the same pass rate. In one the failures are cosmetic. In the other one failure corrupts bookings. A caption reads "same number, different story".
MOTION: The first bar fills on "cosmetic"; the second bar fills on "corrupts bookings"; the caption fades in on "different story".
AVATAR: Picture-in-picture bottom-right, serious.
CAPTION NOTES: Say "regression testing" and "test summary report".
NARRATION: Two more habits finish the cycle. First, regression. A fix changes code, and changed code can break behavior that used to work, so each cycle reruns an agreed set of earlier cases along with the new ones. The Booking grid makes a fine regression suite. It is small, it runs fast, and it covers what everything else depends on. Second, the test summary report. At the end of a cycle you tell the sponsor what was planned, what was run, what passed, what failed or was blocked, and which defects are open by severity. Then you recommend and name the risk that remains. A pass rate on its own is a poor summary. Eighty percent can describe a healthy cycle or a disaster, depending on which twenty percent failed. A cycle whose only failures are cosmetic is far better than one with a single failure that corrupts bookings. Report the failures, not just the fraction.
TRANSITION: Dissolve.

### Scene 23  ·  22:53 to 23:53  ·  60 sec  ·  ~146 words
VISUAL: [side-by-side] Left: a scoreboard titled "defects found" beside a tester icon and "defects received" beside a developer icon, with a tug-of-war rope between them. Right: a shared dashboard titled "open defects by severity".
MOTION: The rope tightens on "contest"; the scoreboard fades on "counts"; the shared dashboard appears on "shared problem".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Say "Hofstede" as Hof-stede.
NARRATION: One warning before we leave the cycle. Be careful with metrics that reward the wrong behavior. If testers are judged by how many defects they find, and developers by how few they receive, the two groups will argue over every report, and the argument will be about credit and not about the system. Reports get disputed, severities get negotiated down, and the one thing nobody discusses is whether the member will be served well. The cultural issues from last lecture apply here too. In a setting where people are slow to challenge authority, a junior tester may hesitate to report a defect in a senior developer's work. And a report written as an accusation will be received badly almost anywhere. A shared view of open defects by severity turns it into one team looking at one list, and that framing makes the facts easier to hear.
TRANSITION: Dissolve.

### Scene 24  ·  23:53 to 24:10  ·  17 sec  ·  ~41 words
VISUAL: [slide] Recap card with three lines: identified build and safe data, four outcomes, report severity not just a rate.
MOTION: Lines build in on "identified build", "four outcomes" and "severity".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
ROLE: recap
NARRATION: To recap. Run on an identified build, in an isolated environment, with synthetic data. Smoke test first, then the high-risk cases, then regression. Record pass, fail, blocked or not run. Summarize with open defects by severity, not just a pass rate.
TRANSITION: Dissolve.

## SEGMENT 7 [content]: Writing a defect report
### Scene 25  ·  24:10 to 25:10  ·  59 sec  ·  ~143 words
VISUAL: [side-by-side] Left: Priya's chat message "the waitlist is broken". Right: an empty report form with fields highlighted one by one: ID and title, build, environment, traces to, steps, expected, actual, frequency, evidence, severity.
MOTION: The chat message shakes on "broken"; fields highlight on "build", "steps" and "expected"; a check mark lands on "stranger".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "defect report". Spell "Priya".
NARRATION: Back to Priya on Thursday night. A defect report has one job. It lets a person who was not there make the problem happen again. If the developer cannot reproduce the failure, the failure cannot be fixed, and the test that found it was wasted. Her chat message failed that job, and a good report does it with ten fields. An identifier and a title that states the symptom and the condition. The build and the environment. The test case and requirement it traces to. Numbered steps to reproduce. The expected result. The actual result. How often it happens. Evidence. A proposed severity. And, filled in later, a priority, an owner and a status. None of this is bureaucracy. Each field removes a question that the developer would otherwise have to ask you, usually the next morning, when you have forgotten the answer.
TRANSITION: Dissolve.

### Scene 26  ·  25:10 to 26:05  ·  56 sec  ·  ~135 words
VISUAL: [screen-recording] A tracker-style form being filled in for defect seven. Title, build zero point nine point three, preconditions, two steps, expected and actual results, three of three attempts.
MOTION: The title types on "stays Waitlisted"; the steps appear on "cancel the booking"; expected and actual highlight on "still Waitlisted"; the frequency field fills on "three of three".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Say "defect seven". Say "build zero point nine point three".
NARRATION: Here is the strong version of her report, which the team files as defect seven. Title, waitlisted member stays Waitlisted after a Confirmed member cancels. Build zero point nine point three, test environment, Riverside studio. Preconditions, a twenty-seat class tomorrow with twenty Confirmed bookings and one Waitlisted booking, belonging to Test Member B. Step one, as Test Member A, cancel the booking. Step two, open Test Member B's bookings. Expected, B is Confirmed, because functional requirement three says the next waitlisted member is promoted. Actual, B is still Waitlisted, and the class shows nineteen of twenty seats booked. Frequency, three of three attempts. Traces to an integration case. Read it again and notice that you could now reproduce it without asking anyone a question. That is the standard. Anything less is a note to self.
TRANSITION: Dissolve.

### Scene 27  ·  26:05 to 27:04  ·  59 sec  ·  ~142 words
VISUAL: [slide] Three habit cards stacked. One defect per report. Shortest steps that still fail. Expected result with its source.
MOTION: Cards slide in on "one defect", "shortest path" and "source".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "one defect per report".
NARRATION: Three habits make reports better. First, report one defect per report. A report that bundles two problems cannot be closed when only one is fixed, and the second problem gets lost in the history. Second, cut the steps down to the shortest path that still fails. A developer's time is the scarcest resource on the project, and a ten-step report that fails at step three wastes seven steps of it. Cutting steps also helps you, because the act of shrinking the path often reveals the real cause. Third, write the expected result with its source. Saying, I think this is wrong, starts an argument. Saying, this contradicts the guard on Waitlisted to Confirmed in the Booking state machine, starts a fix. The model you built in Week seven is now your evidence, and the better the model, the faster the argument ends.
TRANSITION: Dissolve.

### Scene 28  ·  27:04 to 28:07  ·  62 sec  ·  ~151 words
VISUAL: [chart] Two small dot rows. Row one shows five of five attempts failing. Row two shows one of five failing, with a note "timing? data? build?". A label reads "frequency".
MOTION: Dots fill red on "five of five"; the second row fills on "one of five"; the question note appears on "what differs".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "intermittent".
NARRATION: One field deserves a closer look, frequency. It seems minor, but it changes how the developer starts. A defect that fails three of three attempts is deterministic, which means something in the steps reliably causes it, and the developer can step through the code. A defect that fails one attempt in five is intermittent, and that points elsewhere. Timing, data that differs between attempts, a leftover record from an earlier test, or a race between two requests. The booking flow is a good place for the last one, since two members can cancel at the same moment. When you see an intermittent failure, write down what differed between the passing and failing attempts, even if you are not sure it matters. And never retry until it passes and then forget the failure. A failure that you cannot repeat is still a failure that happened, and the report should say so honestly.
TRANSITION: Dissolve.

### Scene 29  ·  28:07 to 29:07  ·  60 sec  ·  ~146 words
VISUAL: [side-by-side] Left: a screenshot placeholder with a real-looking member name crossed out. Right: the same screenshot with Test Member B. Below, a speech bubble contrasting "Developer X broke the waitlist" with "The waitlist did not promote Test Member B".
MOTION: The real name crosses out on "no real member data"; the synthetic name appears on "Test Member B"; the second bubble highlights on "describe what the system did".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "synthetic". Mention Hofstede briefly, spelled Hof-stede.
NARRATION: Two cautions about evidence and tone. Evidence helps, a screenshot or a log excerpt, but it must never contain real member data or a card number. A screenshot that shows a real name in a shared tracker is a privacy problem, and a log excerpt with a card number breaks nonfunctional requirement eight, the card-data rule, on its own. Use synthetic data so the evidence is safe to share. Then tone. Describe what the system did, never who did it. A report that says, the developer broke the waitlist, is received badly almost anywhere. And remember the cultural point from last lecture. In some settings a junior tester hesitates to report a defect in a senior colleague's work at all. A neutral, factual report is easier to write and easier to receive, and a team that makes reporting safe finds more defects before the members do.
TRANSITION: Dissolve.

### Scene 30  ·  29:07 to 30:10  ·  63 sec  ·  ~152 words
VISUAL: [diagram-build] The severity table builds in, four rows. S1 Critical with the card-number example, S2 Major with the promotion example, S3 Minor with the off-by-one example, S4 Cosmetic with the hyphen example.
MOTION: Rows appear on "critical", "major", "minor" and "cosmetic"; the labels "illustrative scheme" pin to the corner on "teams define their own".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "severity one" through "severity four" for S1 to S4. Say "illustrative scheme".
NARRATION: Now the two ratings, and the first is severity. Severity asks how bad the failure is if it happens, judged without looking at the calendar. The tester proposes it, because the tester saw the failure. Here is an illustrative four-level scheme for Pulse. Teams define their own, so treat the wording as a worked example. Severity one, Critical, means a core function is unusable, data is lost or exposed, or a security rule is broken, with no workaround. A card number written to the log is one. Severity two, Major, means an important function fails and the workaround is costly. A waitlisted member who is not promoted is one, since the front desk can promote by hand but slowly. Severity three, Minor, is a small deviation, such as a waitlist position that is off by one. Severity four, Cosmetic, has no effect on function, such as a hyphen in an email subject.
TRANSITION: Dissolve.

### Scene 31  ·  30:10 to 31:13  ·  63 sec  ·  ~153 words
VISUAL: [diagram-build] The site diagram w14b-severity-priority builds in, one quadrant at a time, starting with fix now, then schedule it, then fix before launch, then defer.
MOTION: Quadrants fill on "fix now", "schedule it", "fix before launch" and "defer"; axis labels draw on "impact" and "urgency".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Northside" as north-side. Say "priority" slowly.
NARRATION: Priority is a different question. It asks how soon the business wants the defect fixed, and the people who own the schedule set it at triage, because only they know what else is competing for the developers. The two ratings move independently, and the grid shows how. A promotion failure is high severity and high priority, so fix it now. The utilization report crashes for a studio with no classes yet, which today means only Northside. That is Major on severity, but nobody is affected until Northside opens, so its priority is low, and you schedule it. The studio name misspelled in the confirmation email is Cosmetic on severity, but members see it on every email in launch week, so it is high priority. If you collapse the two ratings into a single importance score, one of those three decisions will come out wrong. Keep them apart, and write a reason for each.
TRANSITION: Dissolve.

### Scene 32  ·  31:13 to 31:32  ·  19 sec  ·  ~46 words
VISUAL: [slide] Recap card with three lines: reproducible report, one defect per report, severity is impact and priority is urgency.
MOTION: Lines build in on "reproducible", "one defect" and "urgency".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
ROLE: recap
NARRATION: To recap. A defect report lets a stranger reproduce the problem, with build, steps, expected and actual results and a trace. One defect per report, shortest steps, no real data, no blame. Severity is impact and priority is urgency, and they are set by different people.
TRANSITION: Dissolve.

## SEGMENT 8 [content]: The defect lifecycle
### Scene 33  ·  31:32 to 32:34  ·  62 sec  ·  ~150 words
VISUAL: [side-by-side] Left: the Booking state machine thumbnail labeled "a Booking has a lifecycle". Right: a blank state machine canvas labeled "a defect has one too", with a single initial dot and the state New.
MOTION: The left thumbnail slides in on "Booking"; the right canvas appears on "defect"; the initial dot and New draw on "starts New".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "state machine". Say "illustrative workflow".
NARRATION: A defect is a long-lived thing. It is born when someone reports it, it changes status under rules, and eventually it ends. Anything with that shape has a state machine, and you already know the notation from the Booking in Week seven. Each transition is written as an event, a guard in square brackets, and an effect after a slash. Defect trackers differ in their details, and many let a team configure its own workflow, so what you will see is an illustrative one with seven states. But nearly every workflow contains the same ideas, and learning them on a small machine means you can read any tracker later. A defect starts in a state called New. Nobody has judged it. It has a report, an author and a build number, and nothing more. Everything that happens next is somebody deciding something, and the machine records who may decide what.
TRANSITION: Dissolve.

### Scene 34  ·  32:34 to 33:41  ·  67 sec  ·  ~161 words
VISUAL: [diagram-build] The site diagram w14b-defect-lifecycle builds in. First New, then the three triage transitions to Open, Rejected and Duplicate, with their guards and effects.
MOTION: New appears on "New"; three arrows draw on "reproduced and valid", "works as designed" and "matches an existing defect"; effects fade in on "set severity".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "triage", "Rejected" and "Duplicate".
NARRATION: The first event is triage, and from New it has three possible outcomes, each with its own guard. If the failure reproduces and contradicts a requirement or a model, the defect becomes Open, and the effect is that severity, priority and an owner are recorded. If the behavior is what the specification says, or the failure cannot be reproduced after a fair attempt, the report becomes Rejected and the reason is written down. If it matches a defect already on file, it becomes a Duplicate, linked to the original, so the fix happens once and the second reporter learns where to follow it. Notice that the three guards cannot overlap. A report is exactly one of valid, not a defect, or duplicate. Overlapping guards would make the machine ambiguous, which is a modeling flaw you met in Week seven. A rejection with a recorded reason is also useful, because it tells the front desk what the system is designed to do.
TRANSITION: Dissolve.

### Scene 35  ·  33:41 to 34:48  ·  67 sec  ·  ~162 words
VISUAL: [flow-animation] A token labeled "DEF-07" travels from Open to Fixed, then to a retest gate. The token bounces back to Open with a counter going from zero to one, then travels again to Fixed and through the gate to Closed.
MOTION: The token moves on "fix delivered"; it bounces on "still fails"; the counter increments on "reopen count"; it passes the gate on "build passes".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "defect seven". Say "retest" and "reopen count".
NARRATION: Now the heart of the machine. An Open defect moves to Fixed when a developer delivers a fix in a new build. Look at the name of that state. Fixed means a fix has been delivered. It does not mean the problem is gone. The only way out of Fixed is the retest, and that belongs to the tester. If the failing case now passes on the new build, the defect is Closed, and the effect is that the build and the tester are recorded. If it still fails, the defect goes back to Open, the reopen count rises by one, and the failing step is noted so the developer does not repeat the same attempt. Defect seven did exactly this. The first fix promoted a waitlisted member, but the newest one instead of the oldest. A single retest on the original case would have passed. A nearby case with two waiting members caught it, which is why good retests include neighbors.
TRANSITION: Dissolve.

### Scene 36  ·  34:48 to 35:55  ·  67 sec  ·  ~162 words
VISUAL: [diagram-build] The remaining parts of the lifecycle diagram build in: Deferred with its guard, the reschedule arrow, the dispute arrow from Rejected to Open, and the two final states. A dashed red arrow from Open to Closed is drawn then crossed out.
MOTION: Deferred appears on "Deferred"; the guard highlights on "not Critical"; the dashed red arrow draws on "straight to Closed" and is crossed out on "no such transition".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "deferDecision", "reschedule" and "dispute".
NARRATION: Three more pieces complete the machine. A defect can be Deferred when the board agrees that a workaround exists and the fix can wait for a later release. The guard is the interesting part. In this workflow a Critical defect cannot be deferred, so the machine blocks the one decision most likely to be made under schedule pressure. A deferred defect comes back through a reschedule. A rejected report can be disputed, and if the reporter attaches new evidence, it returns to Open, so rejection is a judgment that can be challenged and not a wall. Now notice what is absent. There is no transition from Open straight to Closed. That gap is deliberate, because a defect should not be closed on someone's word that it is fixed. The guard on closure is a passing retest. Closed and Duplicate are final. If a closed defect shows up again in a later build, that is a new defect, linked to the old one.
TRANSITION: Dissolve.

### Scene 37  ·  35:55 to 36:54  ·  59 sec  ·  ~143 words
VISUAL: [side-by-side] A table with three columns: transition, owner, evidence recorded. Rows show triage by the board, fixDelivered by the developer, retest by the tester, deferDecision by the board with sponsor, and dispute by the reporter.
MOTION: Rows build in on "board", "developer" and "tester"; the evidence column highlights on "evidence recorded".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "triage board".
NARRATION: Each transition also has an owner, and writing the owner next to the transition removes a whole class of arguments. The reporter or tester creates the report and performs the retest. The triage board, which usually includes the analyst, the test lead, a developer and a business voice, decides triage, deferral and rescheduling. The developer delivers fixes. The reporter may dispute a rejection. Why does ownership matter? Think about the reverse. If a developer can mark a defect Closed, then a defect fixed on a Friday afternoon gets closed on that Friday afternoon, and nobody checks. If a tester can reject reports alone, a hard-to-reproduce failure disappears without discussion. Splitting the transitions among roles creates checks without writing a single rule about trust. It simply puts the decision next to the person with the right information, and the machine records that it happened.
TRANSITION: Dissolve.

### Scene 38  ·  36:54 to 37:52  ·  58 sec  ·  ~139 words
VISUAL: [screen-recording] The defect-lifecycle widget. The seven defect cards sit above the state diagram. The presenter triages one defect, fires fixDelivered, runs retest, then tries deferDecision on the card-number defect and closeWithoutRetest.
MOTION: The diagram highlights the current state on "triage"; the guard-false tag appears on "cannot be deferred"; the refused message appears on "closeWithoutRetest"; the release gate panel updates on "release gate".
AVATAR: Voice-only over the screen recording.
CAPTION NOTES: Say "defect lifecycle widget". Say "release gate".
NARRATION: Try this on the page. The defect lifecycle widget lets you play board, developer and tester on seven reports. Pick the waitlist defect, choose the ruling that the evidence supports, and fire triage. It moves to Open. Fire fixDelivered, then retest, and watch the first retest fail and send it back with a reopen count of one. Now pick the card-number defect, triage it as valid, and try deferDecision. The button already says guard false, and the message says that a Critical defect cannot be deferred. Then try the shortcut button, close without retest. The widget refuses it, because no state has that transition. Finally watch the release gate panel. It reads the states of all seven reports, so triage and retest decide whether your exit criteria are met. Your goal is a passing gate with legal moves only.
TRANSITION: Dissolve.

### Scene 39  ·  37:52 to 38:10  ·  19 sec  ·  ~45 words
VISUAL: [slide] Recap card with three lines: Fixed is not Closed, guards stop risky shortcuts, every transition has an owner.
MOTION: Lines build in on "Fixed", "guards" and "owner".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
ROLE: recap
NARRATION: To recap. A defect is an object with states and rules. Fixed is not Closed, and a passing retest is the guard on closure. Guards block risky shortcuts, such as deferring a Critical defect. Every transition has an owner. Now pause and apply the machine.
TRANSITION: Cut.

## SEGMENT 9 [pause]: Pause and try: a failed retest
### Scene 40  ·  38:10 to 40:39  ·  149 sec  ·  ~69 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A mini state machine fragment showing Open, Fixed and Closed, with a defect token labeled DEF-21 sitting on Fixed and a red cross over the retest result. A silent countdown runs in the corner.
MOTION: The timer starts on "pause the video"; the red cross stays on screen throughout.
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "defect twenty-one".
PAUSE: 120
QUESTION: Defect 21 is Fixed. The tester reruns the failing case on the new build and it still fails. Which transition fires, with what event and guard? What state does the defect end up in? What two things happen as the effect, and who performs the retest?
REVEAL: The transition is Fixed to Open on the event retest, with the guard [build still fails]. The defect ends up Open. The effects are that the reopen count goes up by one and the failing step is noted, so the developer does not repeat the same fix. The tester performs the retest. The defect is not Closed, because closure needs a passing retest.
NARRATION: Pause the video and try this. Defect twenty-one is in the Fixed state. The tester reruns the failing case on the new build, and it fails again. Name the transition, with its event and its guard. Say which state the defect ends in. Then name the two effects, and say who performs the retest. Use the diagram if you need it, and write down your answer before you resume.
TRANSITION: Cut.

## SEGMENT 10 [content]: Triage, metrics and the release decision
### Scene 41  ·  40:39 to 41:47  ·  68 sec  ·  ~165 words
VISUAL: [side-by-side] Left: the pause answer written as event, guard, effect. Right: a triage meeting scene with four chairs labeled analyst, test lead, developer and business voice, and a list of four questions.
MOTION: The answer builds on "retest"; the chairs appear on "triage board"; the four questions fade in on "is it real".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "triage meeting". Say "reopen count".
NARRATION: The answer to the pause is that the retest fires from Fixed to Open, with the guard, build still fails. The reopen count rises by one, the failing step is noted, and the tester owns the retest. The defect is not Closed. If you also said that the developer should be told which step failed, you were thinking like a tester. Now zoom out to the meeting that runs this machine, the triage meeting. During a test cycle it is short and often daily. The analyst, the test lead, a developer and a business representative go through every New report and ask four questions. Is it real? Is it new? How bad is it? How soon does the business want it? They record severity and priority, name an owner and move the report to its next state. Keep it short by insisting that every report arrives complete. An incomplete report goes back to its author with a request for steps, not onto a twenty-minute debate.
TRANSITION: Dissolve.

### Scene 42  ·  41:47 to 42:51  ·  64 sec  ·  ~154 words
VISUAL: [chart] A bar chart of valid defects from one cycle grouped by cause: requirement, design, code, test data, environment. Illustrative values. A callout points at the requirement bar reading "fix upstream".
MOTION: Bars grow on "requirement", "code" and "environment"; the callout appears on "upstream".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "root cause". Mention that the chart is illustrative.
NARRATION: Triage has a second job that the analyst is especially suited to, which is classifying the cause. For each valid defect, note where it came from. Was a requirement wrong or unclear? Was it a design decision, a coding slip, bad test data, or the environment? The classification matters because the right response depends on the cause. If most defects come from code, the fix is better unit tests and reviews. If many come from requirements, no amount of code repair will stop them, and the work goes back to elicitation and modeling, which is your territory. The chart on screen is illustrative. This is also the answer to the discussion question for the week. At which level of testing should a defect have been caught? A defect that surfaced only in alpha testing, but that a unit test on the Booking grid could have found, shows that the lower levels need more cases.
TRANSITION: Dissolve.

### Scene 43  ·  42:51 to 43:52  ·  61 sec  ·  ~148 words
VISUAL: [chart] A line chart across three cycles with two lines, defects found falling and defects fixed rising then leveling, plus a small table of open defect ages and reopen counts.
MOTION: The found line draws on "defects found"; the fixed line draws on "defects fixed"; the table appears on "age" and "reopen count".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "trend". Mention that the lines are illustrative.
NARRATION: Track three simple things across cycles. First, defects found and fixed per cycle. In a healthy project the number found falls from cycle to cycle, and a cycle that finds more than the last deserves a question before anybody celebrates the testers. Maybe new code arrived, maybe the tests got sharper. Second, the age of open defects. A Major defect that has sat in Open for a week is a schedule problem hiding in a list. Third, the reopen count. A defect reopened more than once suggests that nobody understands the cause, and a conversation will help more than a third attempt. These numbers inform judgment, but they do not replace it. A team that treats a target number as the goal finds ways to hit the number. Remember the culture point. Rewarding testers for counts and punishing developers for counts turns a shared problem into a contest.
TRANSITION: Dissolve.

### Scene 44  ·  43:52 to 44:53  ·  61 sec  ·  ~147 words
VISUAL: [side-by-side] Three cards: Release, Release with known issues, Do not release. The middle card expands to show a known-issues list with severity, workaround and sponsor sign-off.
MOTION: Cards appear on "release", "known issues" and "do not release"; the sign-off column highlights on "in writing".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "residual risk". Spell "Okafor".
NARRATION: Now the decision all this work supports. At the end of the last cycle, the test lead compares the results to the exit criteria and writes a recommendation. There are three choices. Release, release with known issues, or do not release. Releasing with known issues is normal, and it is honest only when every issue is listed, rated, given a workaround, and accepted by the sponsor in writing. The report also states the residual risk, which means what has not been tested, what has been deferred, and what the front desk should watch for in the first week. Notice who decides. The recommendation is the analyst's, but the decision belongs to the sponsor, Renee Okafor, who carries the business consequences. Your job is to make that decision an informed one. If she is surprised by a defect in week one, the report failed, whatever the numbers said.
TRANSITION: Dissolve.

### Scene 45  ·  44:53 to 45:51  ·  58 sec  ·  ~140 words
VISUAL: [whiteboard] The Pulse whiteboard grows a release gate table. Rows for each exit criterion with status marks, and a bottom line "recommendation" still blank.
MOTION: Rows write in on "every case run", "no Critical or Major open" and "regression"; the bottom line stays blank on "wait for the example".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "exit criteria".
NARRATION: Let me connect the pieces on the whiteboard before the worked example. Each exit criterion becomes a row. Every planned case run on the final build. No Critical or Major defect open, fixed but not retested, or still New. Minor and Cosmetic defects fixed or deferred with the sponsor's knowledge. Regression passing on the final build. Alpha acceptance signed. Each row gets a status, met or not met, and the bottom line, the recommendation, follows from the rows rather than from anyone's mood. Notice how many rows depend on the lifecycle. The second row is simply a question about defect states, and the widget's release gate panel was computing exactly that. That is why a clean defect process is not paperwork. It is the instrument that the release decision is read from, and a messy one makes the reading unreliable.
TRANSITION: Dissolve.

### Scene 46  ·  45:51 to 46:08  ·  17 sec  ·  ~42 words
VISUAL: [slide] Recap card with three lines: triage classifies causes, trends inform judgment, the sponsor decides with a stated residual risk.
MOTION: Lines build in on "causes", "trends" and "sponsor".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
ROLE: recap
NARRATION: To recap. Triage rates each report and classifies its cause. Trends in found, fixed, age and reopens inform judgment. The recommendation compares results to exit criteria and names residual risk, and the sponsor decides. Now we put it all together on Pulse.
TRANSITION: Dissolve.

## SEGMENT 11 [example]: Pulse Fitness worked example: Cycle one on the waitlist
### Scene 47  ·  46:08 to 47:13  ·  65 sec  ·  ~156 words
VISUAL: [chart] A single stacked bar for sixty-one planned cases split into forty-nine passed, eight failed and four blocked, with a table of the same numbers beneath and a label "illustrative numbers".
MOTION: The bar builds on "sixty-one planned"; segments color in on "forty-nine passed", "eight failed" and "four blocked"; the label pins on "illustrative".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Cycle one". Mention that all counts, builds and ratings in the example are illustrative assumptions.
NARRATION: Now we put the lecture together on Pulse Fitness. The team has finished Cycle one on the waitlist feature. A test plan for the same system might count about forty unit cases, twelve integration cases, six system cases and three acceptance cases for this feature, sixty-one in all. All the counts, builds and ratings in this example are illustrative assumptions for the exercise. Here is the summary. Of the sixty-one planned cases, fifty-seven were run and four were blocked. Of the fifty-seven that ran, forty-nine passed and eight failed. Nothing was left unrun. The four blocked cases are integration cases that need a promotion to happen, so they are waiting on the first defect we are about to meet. Forty-nine of sixty-one is about eighty percent, but you now know how little that number says on its own. The failures are what the sponsor needs to understand, so let us look at them one by one.
TRANSITION: Dissolve.

### Scene 48  ·  47:13 to 48:16  ·  63 sec  ·  ~153 words
VISUAL: [side-by-side] Left: eight failing case cards. Right: five defect cards. Lines connect cards to defects, three to defect seven, two to defect eight, one each to defects nine, ten and eleven.
MOTION: Case cards appear on "eight failures"; lines draw on "share a cause"; the defect cards fill with severity chips on "severity" and "priority".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "defect seven" through "defect eleven". Say "severity two Major".
NARRATION: Eight failures do not mean eight defects. Several failing cases often share one cause. Three cases fail because of defect seven, the promotion problem. Two fail because of defect eight, check-in accepted after the class has ended. Defects nine, ten and eleven account for one failure each. Defect nine is the email that says Wait-listed while the screens say Waitlisted, and it is Cosmetic, priority low. Defect ten is that a checked-in booking can still be cancelled. Defect eleven is a waitlist position that is off by one on the confirmation screen, Minor with medium priority. Defects seven, eight and ten are all severity two, Major, and all priority one, because each touches the booking flow that the project exists to fix. Linking failing cases to defects does two jobs. It shrinks the work from eight problems to five, and it tells the developer which single repair will turn several red cases green.
TRANSITION: Dissolve.

### Scene 49  ·  48:16 to 49:21  ·  65 sec  ·  ~157 words
VISUAL: [diagram-build] The Booking grid appears again. Two grey cells flash: Confirmed with checkIn after class end, and CheckedIn with memberCancels. Cards for defect eight and defect ten appear beside them.
MOTION: Grey cells flash on "negative layer"; the defect cards slide in on "defect eight" and "defect ten"; a check mark lands on "happy path".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "negative layer". Say "CheckedIn" as checked in.
NARRATION: Where did defects eight and ten come from? Both came from the negative layer of the Booking grid, and that is the best argument for building the grid in the first place. Defect eight is the guard on checkIn. The diagram allows it on the class day, before the class ends, but the code never checked the end time, so a member checked in an hour after class. Defect ten is the grey cell where a CheckedIn booking receives memberCancels. The grid says there is no transition there, so the system must refuse. It did not. It cheerfully cancelled a booking for a member who was standing in the room, and the utilization report would then undercount attendance. A suite that only tried the happy path would have passed both. Neither of these failures is exotic. They are the kind of defect that corrupts data quietly, which is exactly why they were rated Major and not Minor.
TRANSITION: Dissolve.

### Scene 50  ·  49:21 to 50:25  ·  64 sec  ·  ~154 words
VISUAL: [timeline] A day-by-day timeline for defect seven. Monday New. Tuesday Open with severity two, priority one, owner the development partner. Wednesday Fixed in build zero point nine point four. Thursday retest fails, back to Open, reopen count one. Friday Fixed in build zero point nine point five, then Closed.
MOTION: Markers drop in on "Monday", "Tuesday" and "Wednesday"; the return arrow draws on "retest fails"; the final marker turns green on "Closed".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "build zero point nine point four" and "build zero point nine point five".
NARRATION: Now follow defect seven through the lifecycle. On Monday it is New. At Tuesday's triage it reproduces, it contradicts functional requirement three and the Waitlisted to Confirmed transition, so it becomes Open. The board rates it severity two and priority one, and names the development partner as owner. On Wednesday a fix arrives in build zero point nine point four, and the defect becomes Fixed. On Thursday the tester reruns the failing case, and also a nearby case with two waitlisted members. The first passes and the second fails, because the fix promoted the newest member and not the oldest. The retest guard, build still fails, is true, so the defect goes back to Open with a reopen count of one and a note about the failing step. Build zero point nine point five corrects the order. The retest passes, and on Friday defect seven is Closed. The four blocked cases can finally run.
TRANSITION: Dissolve.

### Scene 51  ·  50:25 to 51:28  ·  63 sec  ·  ~153 words
VISUAL: [side-by-side] Left: an alpha-test report card reading "nobody was promoted after a cancel", with an arrow to the defect seven card and the label Duplicate. Right: an alpha report reading "cannot cancel after class", with an arrow to the Booking grid cell Completed and memberCancels and the label Rejected.
MOTION: The left arrow draws on "same steps"; the Duplicate stamp lands on "linked to defect seven"; the right arrow draws on "no transition"; the Rejected stamp lands on "works as designed".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Duplicate" and "Rejected".
NARRATION: Two reports from alpha testing show the other outcomes of triage. A front-desk associate writes, nobody was promoted after a cancel. Triage reads the steps and sees the same steps and the same result as defect seven. The report becomes a Duplicate linked to defect seven, and the associate is told where to follow progress. She is not ignored. She is pointed at the one place where the fix will happen. Another associate reports that she cannot cancel a booking after the class has finished. The booking is Completed, and the Booking machine has no memberCancels transition out of Completed, so refusing is exactly what the specification says. The report is Rejected with the reason, works as designed. Rejection is not rudeness. It tells the front desk what the system should do, and it suggests an item for the procedure card at the desk, so the next associate does not need to ask.
TRANSITION: Dissolve.

### Scene 52  ·  51:28 to 52:30  ·  62 sec  ·  ~149 words
VISUAL: [whiteboard] The release gate table from before, now filled in. Row one, not met: four blocked cases not yet rerun. Row two, not met: defects eight and ten still Open. Row three, met. Row four, not met: regression not run on a final build. Row five, not yet run. Bottom line: do not release yet.
MOTION: Rows fill on "every planned case", "no Critical or Major", "regression" and "alpha"; the bottom line writes on "do not release yet".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "exit criteria" and "do not release yet".
NARRATION: Now the gate. Take the exit criteria one row at a time. Every planned case run on the final build. Not met, because the four blocked cases have not been rerun and the build is not final. No Critical or Major defect open. Not met, because defects eight and ten are still Open. Minor and Cosmetic defects fixed or deferred with the sponsor's knowledge. Met, because defects nine and eleven are logged, rated and visible. Regression passing on the final build. Not met, because it has not been run. Alpha acceptance signed. Not yet, because alpha is still under way. The recommendation follows from the rows. Do not release yet. Notice that it did not need an opinion about anyone's effort. The report says which rows are red and what would turn them green, and that is far easier for a sponsor to read than a paragraph of reassurance.
TRANSITION: Dissolve.

### Scene 53  ·  52:30 to 53:34  ·  64 sec  ·  ~155 words
VISUAL: [flow-animation] A chain of linked cards flows left to right: requirement FR-03, state machine transition, test case, failed run, defect seven, retest, closure, release gate. The chain pulses once end to end.
MOTION: The chain draws on "requirement"; the pulse runs on "end to end"; the last card highlights on "release gate".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Cycle two". Say "residual risk".
NARRATION: Cycle two is planned from the gate. Retest defects seven, eight and ten with neighboring cases. Run the twenty-eight-row negative table again. Run the regression suite on the final build. Finish the alpha script. The residual risk line is honest about what is thin. The Booking grid is fully covered, but the notification retry has had only the sent case tested, so the report says that the failed and timed-out messages are untested and asks the front desk to watch for members who say they were promoted but never heard. Step back and look at the chain. A requirement led to a model element, then to a case, then to a failed run, then to a report, then to a lifecycle, then to a gate. Every link was written down, which means anyone can walk it in either direction. That is what traceability buys you, and it is why this chain is worth the paperwork.
TRANSITION: Dissolve.

## SEGMENT 12 [mistakes]: Common mistakes
### Scene 54  ·  53:34 to 54:36  ·  62 sec  ·  ~151 words
VISUAL: [slide] Two mistake cards. Card one: "Plan written after testing started". Card two: "It works as an expected result". Each has a short fix underneath.
MOTION: Card one slides in on "after the testing"; card two slides in on "it works"; the fixes fade in on "write it first".
AVATAR: Picture-in-picture bottom-right, plain-spoken.
CAPTION NOTES: Say "expected result".
NARRATION: Five mistakes cause most of the damage, and the first two sit upstream. The first is writing the plan after testing has started. A plan written afterward only describes what happened, and it protects nobody, because the criteria drift to fit the results. Write scope, criteria and roles first, and record any later change as a decision with a name on it. The second is vague expected results and missing preconditions. The phrase, it works, can never fail, and a case that does not state its starting state cannot be repeated, particularly for something like the Booking, where behavior depends on state. Name the state, name the data, and state the exact result. If two testers could disagree about whether a case passed, the case is not finished. Both mistakes come from the same instinct, which is to leave the hard decision for later. Later is when it costs the most.
TRANSITION: Dissolve.

### Scene 55  ·  54:36 to 55:41  ·  64 sec  ·  ~155 words
VISUAL: [side-by-side] Left: a one-line report "waitlist broken, fix ASAP" with a red cross. Right: the severity and priority grid with a single confused dot labeled "importance" crossing both axes.
MOTION: The left report fades on "no steps"; the grid appears on "severity"; the confused dot splits into two dots on "keep them apart".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "severity" and "priority".
NARRATION: The next two come from reporting and rating. The third mistake is reporting a symptom with no steps. A report that cannot be reproduced cannot be fixed, so include the build, the environment, numbered steps, the expected result with its source, the actual result and the case it traces to. Capital letters and the word urgent are not evidence. The fourth is confusing severity with priority. Severity is impact if the failure happens. Priority is how soon the business wants it fixed. A crash in a report nobody can reach yet is Major and low priority. A misspelled studio name on launch week is Cosmetic and high priority. Let the tester propose the first, let the people who own the schedule set the second, and write a short reason for each. When the two collapse into one score, the loudest voice decides, and the loudest voice is not always the one who saw the failure.
TRANSITION: Dissolve.

### Scene 56  ·  55:41 to 56:44  ·  64 sec  ·  ~154 words
VISUAL: [diagram-build] The lifecycle diagram with a red arrow from Open to Closed labeled "developer says fixed", crossed out, and the correct route Open to Fixed to Closed highlighted.
MOTION: The red arrow draws on "the developer said"; it is crossed out on "no such transition"; the correct route highlights on "passing retest".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "retest".
NARRATION: The fifth mistake is closing a defect because the developer said it was fixed. Fixed is a claim. Closed is a verified fact, and the only thing that turns one into the other is a passing retest on the identified build. A team that closes on the developer's word will see the same defect return in alpha, or worse, in front of members, with nobody able to say which build contained the fix. A failed retest is not an insult. It sends the defect back to Open with a note, and the process works the way it was designed to. There is a related habit worth adopting. When you retest, run the original case and a neighbor or two. Defect seven passed the original case and failed the neighbor, and the neighbor is where the real defect was hiding. The tester who stops at the original case closes a defect that is still alive.
TRANSITION: Dissolve.

## SEGMENT 13 [summary]: Summary and what comes next
### Scene 57  ·  56:44 to 57:46  ·  61 sec  ·  ~148 words
VISUAL: [slide] A one-slide map of the lecture: plan, cases, cycle, report, lifecycle, release. Each box highlights in turn as it is mentioned.
MOTION: Boxes highlight on "plan", "cases", "cycle", "report", "lifecycle" and "release".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "residual risk". Expand NFR as nonfunctional requirement if used.
NARRATION: Here is the whole lecture in one pass. A test strategy sets the general approach, and a test plan applies it to one release with scope, approach, environment, roles, schedule, entry and exit criteria, and risks. Test cases trace to requirements and models, and each has a stated starting state and a specific expected result. The Booking grid gave forty cases from one diagram. A cycle runs on an identified build with synthetic data and ends in a summary that reports open defects by severity. A defect report lets a stranger reproduce the problem. Severity is impact, priority is urgency, and different people set them. The lifecycle is a state machine in which Fixed is not Closed, a failed retest reopens a defect, and a Critical defect cannot be deferred. Triage classifies causes, and the release decision compares results to the exit criteria and states the residual risk.
TRANSITION: Dissolve.

### Scene 58  ·  57:46 to 58:42  ·  56 sec  ·  ~136 words
VISUAL: [timeline] A short timeline for the next lecture: conversion strategies, change management, post-implementation. A card labeled "known issues" travels from this lecture onto the timeline.
MOTION: The timeline draws on "lecture fifteen A"; the known-issues card slides across on "known issues"; the three topics appear on "direct, parallel, pilot and phased".
AVATAR: Picture-in-picture bottom-right, warm.
CAPTION NOTES: Say "lecture fifteen A". Spell "Installation and operation: conversion, change management and post-implementation".
NARRATION: Next time is lecture fifteen A, Installation and operation, covering conversion, change management and post-implementation. A system that has passed its tests is proven, but it is not yet used. You will compare direct, parallel, pilot and phased conversion, build a change management plan that prepares people for the move, and see what happens after go-live. Today's work feeds that lecture directly. The known issues and the residual risk from your release recommendation become inputs to the conversion plan, because a deferred defect is something the front desk needs to be warned about, and a pilot studio is a sensible place to watch it. Before you go, bring your test cases from the in-class activity, since the equipment module in that activity is the practice ground for everything you learned today. Thanks for working through it.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: Test planning and defect tracking workshop, Week 14 Lecture B, with the gap-filled review badge.
- Five objectives card for the lecture.
- Strategy versus plan side-by-side card, with the seven-part plan table.
- Risk-based test effort chart, marked illustrative.
- Out-of-scope card: card processing, gateway test mode only, NFR-08.
- Entry and exit criteria gates on the project timeline, marked illustrative.
- Traceability matrix with requirements FR-02, FR-03, FR-04, FR-07 and NFR-08.
- Weak versus strong test case card.
- Booking grid: seven states, five events, thirty-five pairs, seven with a transition, twenty-eight without.
- Pause cards with the two questions and their reveals.
- Four outcome table: pass, fail, blocked, not run.
- Defect report form for defect seven.
- Severity table S1 to S4 and the severity and priority grid.
- Defect lifecycle diagram with event, guard and effect labels.
- Release gate table and the three release options.
- Cycle one summary: sixty-one planned, fifty-seven run, forty-nine passed, eight failed, four blocked.

## ASSETS NEEDED
- Export diagrams w14b-booking-test-grid.svg, w14b-defect-lifecycle.svg and w14b-severity-priority.svg from the site.
- Screen-record the defect-lifecycle widget: triage a defect, run a failed and a passing retest, try deferring the card-number defect and the close-without-retest shortcut, and show the release gate panel.
- Build a growing Pulse whiteboard slide: three Booking test layers with counts, then the release gate table.
- Photo placeholder or B-roll: a laptop on a studio front desk in the evening showing a failed test; a short triage meeting around a table.
- Mock tracker form for defect seven, with synthetic data only, for the screen recording.
- Illustrative charts: test effort by feature area, defects by cause, defects found and fixed across three cycles. Mark each as illustrative.

## CHAPTER LIST
- 00:00 Cold open: Thursday night, one failed test
- 01:03 What you will be able to do
- 02:00 From test strategy to test plan
- 08:39 Designing test cases from the models
- 15:00 Pause and try: count the Booking tests
- 17:25 Running a test cycle
- 24:10 Writing a defect report
- 31:32 The defect lifecycle
- 38:10 Pause and try: a failed retest
- 40:39 Triage, metrics and the release decision
- 46:08 Pulse Fitness worked example: Cycle one on the waitlist
- 53:34 Common mistakes
- 56:44 Summary and what comes next

