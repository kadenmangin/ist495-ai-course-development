# Week 14 · Lecture B script: Test planning and defect tracking workshop

STATUS: gap-filled, review needed
WORDS: 7946
RUNTIME: 58:48

## SEGMENT 1 [cold-open]: Broken, says the front desk
### Scene 1  ·  00:00 to 01:09  ·  69 sec  ·  ~167 words
VISUAL: [slide] Title card, then a ticket reading "Booking is broken" appears beside a chat bubble reading "Works on my machine". A sponsor's question mark floats above both.
MOTION: Title builds in on "Pulse Fitness"; the ticket slides in on "Booking is broken"; the chat bubble replies on "Works on my machine".
AVATAR: Full-screen presenter for the first two sentences, then picture-in-picture bottom-right. Warm, a little wry.
CAPTION NOTES: Spell "Pulse Fitness" exactly. Say "lecture fourteen B". Expand "Pulse Booking and Membership System" on first use if the abbreviation appears.
NARRATION: It is month six of the Pulse Fitness project. Build zero point nine point four has just gone to the test environment, and a front-desk associate at the Riverside studio sends the team a message. Three words. Booking is broken. The developer reads it and answers with four words of her own. Works on my machine. Two days later the sponsor, Renee Okafor, asks how testing is going, and nobody can tell her. Nobody knows what was tested, what failed, or whether this broken thing is the same broken thing from last week. That is not a technology problem. It is a planning problem and a communication problem, and today we fix both. We will write a test plan that says what to test and how we will know we are done. We will design test cases that trace back to requirements. We will write defect reports that a stranger can reproduce. And we will watch a defect travel from New to Closed as a state machine.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:09 to 02:05  ·  55 sec  ·  ~134 words
VISUAL: [slide] Five objectives appear one at a time on a clean card, each with a small icon: a clipboard, a chain link, a ruler on a number line, a bug report form, a state machine.
MOTION: Each objective builds in on its number; the chain link closes on "trace"; the ruler snaps to an edge on "boundary".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Say "lecture fourteen A" once. Expand "state machine" is not needed.
NARRATION: By the end of this lecture you should be able to do five things. One, draft a test plan outline for a Pulse Fitness release, with scope, risk-based priorities, environment, roles, and entry and exit criteria. Two, derive test cases from a use-case flow and from a state machine, and record the trace from each case to a requirement. Three, choose test inputs with equivalence classes, boundary values, state-transition coverage and a decision table. Four, write a reproducible defect report, and set severity and priority as two separate judgments. Five, trace a defect through the lifecycle state machine, naming the event and the guard behind every move, and judge a test cycle against its exit criteria. Lecture fourteen A gave you the vocabulary of testing. This lecture is the workshop where you use it.
TRANSITION: Cut.

## SEGMENT 3 [content]: Test planning: scope, risk and exit criteria
### Scene 3  ·  02:05 to 03:07  ·  62 sec  ·  ~151 words
VISUAL: [slide] A sheet of paper labeled "Test plan" with six question marks down the margin: what, how deep, where, who, when, done?
MOTION: The six questions appear one by one on "what", "who" and "done"; a red line strikes through the words "prove no errors" on "cannot prove".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Dennis, Wixom and Tegarden". Say "quality assurance" in full once.
NARRATION: Start with what testing is for. The textbook by Dennis, Wixom and Tegarden says it plainly. Testing exists to expose differences between what the system does and what it should do. It does not exist to prove that no errors remain, because no finite set of tests can prove that. A test plan is the contract for that effort, and it answers six questions in writing. What is in scope? How deeply will each part be tested? In what environment, and with what data? Who does the work? On what schedule? And what does done mean? Standards bodies publish outlines for this document, and the international standard for test documentation is one of them. The outline matters less than the discipline. If you cannot answer those six questions before testing starts, then testing will answer them for you, in the worst possible order, during the last two weeks of the project.
TRANSITION: Dissolve.

### Scene 4  ·  03:07 to 04:12  ·  65 sec  ·  ~157 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard begins. A page titled "PBMS test plan" gets six boxes: scope, levels and approach, environment and data, roles, schedule, criteria and deliverables.
MOTION: Boxes write in on "scope", "environment", "roles" and "schedule"; a thin boundary line draws around the gateway on "not the gateway".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "Pulse Booking and Membership System" on first use, then "the PBMS". Say "twenty-five thousand dollars" and "three hundred ten thousand".
NARRATION: Here is the plan for the Pulse Booking and Membership System, one box at a time. Scope and out of scope. The case packet already says what the PBMS will not do, such as rebuilding payment processing, so the plan inherits that boundary. We test the integration with the payment gateway, not the gateway itself. Levels and approach. Which of unit, integration, system and acceptance testing apply, which cases are manual, which are automated, and which techniques we use. Environment and data. Roles, meaning who writes cases, who runs them, who triages defects, who fixes them, and who signs off. Schedule, placed inside the construction and testing window of months five to seven. And criteria and deliverables. The case packet even gives testing and quality assurance its own budget line, about twenty-five thousand dollars of the three hundred ten thousand dollar one-time budget. Testing is planned and funded. It is not squeezed into whatever time is left.
TRANSITION: Dissolve.

### Scene 5  ·  04:12 to 05:08  ·  56 sec  ·  ~136 words
VISUAL: [side-by-side] Left, a stack labeled "likelihood" with four small icons: complex logic, new technology, many integrations, frequent change. Right, a stack labeled "impact": money, members, legal, deadline. A multiplication sign sits between them.
MOTION: Left icons appear on "likelihood"; right icons on "impact"; the multiplication sign pulses on "times".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "likelihood times impact".
NARRATION: You cannot test everything equally, so the plan ranks what to test. A simple, useful rule is that risk equals likelihood times impact. Likelihood asks how probable defects are in an area. Complex logic raises it. So does new technology, many integrations, and frequent change. Impact asks what a defect in that area would cost. Money, members, legal exposure, or a missed deadline. Score each from one to five and multiply. Now an honest caution. These scores are judgments, and I am giving you illustrative values for the exercise, not measurements from a real company. In a real project the test lead proposes the scores and the sponsor and the studio managers argue them, and that argument is valuable, because it forces the team to say out loud where it believes the system is most dangerous.
TRANSITION: Dissolve.

### Scene 6  ·  05:08 to 06:14  ·  66 sec  ·  ~160 words
VISUAL: [chart] A horizontal bar chart of six PBMS areas with risk scores: waitlist and capacity twenty, offline check-in sixteen, payment renewals fifteen, freeze and cancel twelve, utilization report nine, equipment log six. A dotted cut line sits below the report.
MOTION: Bars grow in order on "waitlist", "check-in" and "payment"; the cut line slides up from the bottom on "cut".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "sixteen" and "twenty". Mention "Lecture thirteen B" for the offline queue.
NARRATION: Walk the ranking. Waitlist and capacity logic scores twenty, four for likelihood and five for impact. It is stateful, it must survive two members asking for the last seat at once, and overfilled classes are one of the core complaints behind this project. Check-in with the offline roster queue scores sixteen. That is the caching design from lecture thirteen B, and a stale copy of a roster is a real way to be wrong. Payment gateway renewals score fifteen, because an outside system is involved and money and trust are on the line. Freeze and cancel effects come next at twelve, then the utilization report at nine, and the equipment issue log at six. What do the scores buy you? The top rows get every kind of test, including boundary, state and concurrency cases and an automated regression suite. The bottom rows get a lighter touch. When the schedule slips, you cut from the bottom, and everyone can see why.
TRANSITION: Dissolve.

### Scene 7  ·  06:14 to 07:28  ·  74 sec  ·  ~178 words
VISUAL: [slide] A gate graphic with two signs. The left sign, "Entry", lists: deployed by the normal process, smoke test passes, data loaded, nothing blocking. A small checklist icon marks each line.
MOTION: Entry items tick on "deployed", "smoke test" and "data"; the gate swings open on "can start".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "smoke test" clearly.
NARRATION: Next, entry criteria. They protect testers from wasting a whole cycle on a build that cannot be tested. A good set for a system test cycle has four checks. The build was deployed to the test environment by the normal deployment process, not by someone copying files by hand. The smoke test passes. A smoke test is a short set of cases that proves the build starts and the main paths respond, the same idea as switching on a new appliance and checking that nothing smokes. The test data is loaded. And no open defect blocks the planned cases. Each of those can be answered yes or no by a person standing at a screen, and that is the standard for every criterion. If you tried to enforce an entry criterion like the build is stable enough, two reasonable people would disagree, and the cycle would start late and angry. Entry criteria also tell the developers what they owe. A build that cannot be deployed by the normal process goes back before anyone spends an hour testing it.
TRANSITION: Dissolve.

### Scene 8  ·  07:28 to 08:29  ·  60 sec  ·  ~146 words
VISUAL: [slide] The gate graphic returns with the right sign, "Exit to the pilot studio", listing: all high-risk cases executed, no open Critical, no open Major without a signed workaround, deferred defects reviewed, top three risks pass. A pass-rate gauge reading ninety-five percent has a red hairline crack.
MOTION: Exit items tick on "high-risk", "Critical" and "workaround"; the gauge cracks on "pass rate".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "illustrative thresholds". Say "ninety-five percent".
NARRATION: Exit criteria protect the sponsor from a release that is not ready. For the pilot at one studio, an illustrative set looks like this. All high-risk cases have been executed. There is no open Critical defect. There is no open Major defect unless the sponsor has signed a workaround. Every deferred defect has been reviewed by the sponsor. And every case tied to the top three risks passes. Notice what is not on the list by itself, a pass percentage. A ninety-five percent pass rate sounds comfortable and can hide a single Critical defect in the one place that matters. So exit criteria talk about open defects by severity and about the status of high-risk cases. And an exit criterion that cannot be checked, like quality is good enough, is not a criterion. The sponsor confirms these thresholds. The analyst proposes them and defends the reasoning.
TRANSITION: Dissolve.

### Scene 9  ·  08:29 to 08:48  ·  20 sec  ·  ~48 words
ROLE: recap
VISUAL: [slide] Recap card: "Six questions. Risk equals likelihood times impact. Entry gate. Exit gate."
MOTION: The four lines write in on "six questions", "risk", "entry" and "exit".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Quick recap. A test plan answers six questions in writing: scope, depth, environment, people, schedule and done. Risk, likelihood times impact, decides where effort goes. Entry criteria protect testers, exit criteria protect the sponsor, and both must be checkable by a person with a yes or a no.
TRANSITION: Dissolve.

## SEGMENT 4 [content]: Test cases that trace to requirements
### Scene 10  ·  08:48 to 09:50  ·  61 sec  ·  ~148 words
VISUAL: [diagram-build] A blank test case card gains fields one at a time: ID, title, trace, preconditions and data, steps, expected result highlighted, then greyed run-time fields: actual, status, build, tester, date.
MOTION: Fields drop in on "trace", "steps" and "expected result"; the expected-result field glows on "specification".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "expected result" precisely.
NARRATION: A test case is a small, complete experiment. It has an identifier and a title. It has a trace link to whatever it verifies. It has preconditions and data, numbered steps, and an expected result. When it runs, the tester fills in the actual result, the status, the build number, their name and the date. The most important field is the expected result, and it is the one most often written badly. It must be specific and observable. Booking status shows CheckedIn and the confirmation banner appears is a good one. Check-in works is not. And it must come from the specification, the use case or the state machine, not from watching what the program happens to do. I have seen a tester copy the actual behavior into the expected column to save time. That test can never fail. It is not a test. It is a photograph.
TRANSITION: Dissolve.

### Scene 11  ·  09:50 to 10:49  ·  59 sec  ·  ~143 words
VISUAL: [slide] Four status chips: Not run, Pass, Fail, Blocked. The Blocked chip is highlighted, with a login-screen icon with a crack standing in front of a queue of cases.
MOTION: Chips appear on "Not run", "Pass" and "Fail"; the cracked login icon slides in front of the queue on "Blocked".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: A case ends in one of four statuses. Not run. Pass. Fail. Or Blocked. Blocked deserves a story. Suppose a login defect stops every case behind it in the queue. Those cases did not pass, because nobody saw the expected result happen. They did not fail either, because nobody saw a wrong result. They simply could not run. A plan that lumps blocked cases in with passes hides risk, and one that lumps them in with failures exaggerates it. Report blocked as its own number, with the reason. All of these results go into the test log, which records for each execution the case, the build, the result, the tester and the date. Weeks later, when someone asks whether the cancellation cutoff was ever tested against build zero point nine point five, the log answers in ten seconds. Memory answers in an argument.
TRANSITION: Dissolve.

### Scene 12  ·  10:49 to 11:50  ·  62 sec  ·  ~149 words
VISUAL: [diagram-build] The traceability diagram builds left to right: requirement FR-04 on the left, then the UC-06 group with main flow and two alternates, then the Booking state machine group below, and finally five test cases on the right with dashed arrows.
MOTION: FR-04 appears on "requirement"; the use-case group draws on "use case"; the state machine group draws on "state machine"; dashed arrows draw on "traces".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "F R four" and "U C six". Say "Check In at Front Desk".
NARRATION: Traceability is the habit of linking each requirement to the models that realize it and the tests that verify it. Follow the chain for check-in. Functional requirement F R four says the front desk gets a real-time, authoritative booking list. Use case U C six, Check In at Front Desk, realizes it. Below that, the Booking state machine from week seven B supplies the rules that make check-in legal or illegal. Now each flow in the use case deserves at least one test. The main flow. Alternate flow two A, where the member has no booking today. Alternate flow two B, where the membership is frozen or cancelled. A flow with no test is an unverified promise. Everyone has seen the project where a requirement quietly had no test at all, and the first person to test it was a member at the front desk on a Saturday morning.
TRANSITION: Dissolve.

### Scene 13  ·  11:50 to 12:52  ·  62 sec  ·  ~149 words
VISUAL: [side-by-side] Left, the three U C six flows as short text cards. Right, the three matching test cases: member with a Confirmed booking, member with no booking, member with a Frozen membership, each with its expected result.
MOTION: Left cards slide in on "main flow", "no booking" and "frozen"; the right cards slide in pairing with each; expected results highlight on "expected".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "Confirmed", "CheckedIn" and "Frozen" as written.
NARRATION: Let me write the first three test cases. Case one, the main flow. The member has a Confirmed booking for today's six o'clock class, and it is ten minutes to six. The associate selects the member and taps Check in. Expected, the booking status becomes CheckedIn and the associate sees a confirmation. Case two, alternate two A. The member has no booking today, and the class has seats. Same steps. Expected, the system offers the walk-in booking flow, and no CheckedIn record is created. That last clause matters. Testing what should not happen is as important as testing what should. Case three, alternate two B. The membership is Frozen, and the booking is Confirmed. Expected, check-in is blocked with a renewal prompt, and the booking stays Confirmed. Three flows, three cases, each with a specific expected result, each taken from the use case description and not from the screen.
TRANSITION: Dissolve.

### Scene 14  ·  12:52 to 13:58  ·  65 sec  ·  ~158 words
VISUAL: [diagram-build] The traceability diagram's lower half highlights: the checkIn rule "Confirmed to CheckedIn, on class day, before class end" and the second rule "no other state accepts checkIn", with test cases four and five.
MOTION: The guard highlights on "before class end"; the Cancelled and Waitlisted boxes tint on "not accepted"; an orphan test card with no arrow drifts in on "orphan".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Waitlisted" and "Cancelled".
NARRATION: Two more cases come from the state machine. Case four tests the guard on checkIn, which is on the class day and before class end. Set the clock to one minute before the end and check in, and expect CheckedIn. Set it to one minute after and try again, and expect a refusal, because the end of the class has already moved the booking to NoShow. Case five tests that no other state accepts checkIn. Try it on a Cancelled booking and on a Waitlisted booking, and expect a refusal with the status unchanged. Now read the matrix two ways. By requirement, every requirement should have at least one test, or the matrix has found a gap. By test, a case that traces to nothing means either a requirement is missing from the specification or the test has no purpose, and you should find out which. An orphan test is a signal worth following, not a harmless extra.
TRANSITION: Dissolve.

### Scene 15  ·  13:58 to 14:55  ·  58 sec  ·  ~139 words
VISUAL: [side-by-side] Left, three cases marked "negative" with stop icons. Right, a split: "automate" with a repeat arrow, "explore by hand" with a person and a bright window glare over a tablet.
MOTION: Negative cases flip on "negative"; the repeat arrow spins once on "third or fourth cycle"; the glare appears on "morning glare".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "negative tests".
NARRATION: Two last distinctions before we leave test cases. Positive tests confirm that valid input produces the right result. Negative tests confirm that invalid or out-of-order input is handled safely, with a clear message and no damage. Cases two, three and five here are negative tests, and they are at least as valuable as the happy path, because real members and real networks produce invalid input all day. Mix them on purpose. Then, manual or automated. Cases that will run again and again, especially regression checks on high-risk areas, are worth automating. The script costs effort once and repays it by the third or fourth cycle. Cases that need human judgment, like whether the tablet screen is readable in morning glare at the front desk, stay manual. Automate the stable and the repeated, and spend human attention on the unknown.
TRANSITION: Dissolve.

### Scene 16  ·  14:55 to 15:15  ·  20 sec  ·  ~49 words
ROLE: recap
VISUAL: [slide] Recap card: "Specific expected result. Trace every case. Read the matrix both ways. Negative tests count."
MOTION: Lines write in on "expected result", "trace", "both ways" and "negative".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. A test case has an expected result taken from the specification, never from the program. Every flow and rule has a test, and every test points at something. Read the matrix by requirement and by test. Use negative tests as seriously as positive ones, and automate what repeats.
TRANSITION: Dissolve.

## SEGMENT 5 [content]: Choosing test inputs: partitions, boundaries, states and decisions
### Scene 17  ·  15:15 to 16:19  ·  64 sec  ·  ~155 words
VISUAL: [chart] A tower of combinations: capacity twenty seat counts times five membership statuses times seven booking states times a clock, growing past the top of the frame, then collapsing into a short list of representative tests.
MOTION: The tower grows on "combinations"; it collapses to a short list on "representative"; a seats class box and a membership class box appear on "equivalence class".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "equivalence class".
NARRATION: Exhaustive testing is impossible. Take one booking request. The class has twenty seats, and the member could have any of five membership statuses. The booking could be in any of seven states, and the clock could be anywhere relative to the start and the end of class. Multiply it out and no team can run every combination. Black-box techniques are principled ways to trim that space, and they derive tests from the specification without reading the code. The first is equivalence classes. Group inputs the system should treat the same way, and test one representative from each group. For seats, there are two classes. At least one seat left, and none left. For membership, Active is one class, where booking is allowed. Pending, Frozen, PastDue and Cancelled are non-Active, where booking is refused. The refusals may carry different messages, so each status earns one test. But you do not test Frozen with ten different members.
TRANSITION: Dissolve.

### Scene 18  ·  16:19 to 17:29  ·  70 sec  ·  ~169 words
VISUAL: [diagram-build] The boundary-values diagram top half builds: a bar of requests one to twenty in green, twenty-first onward in amber, with test points at one, nineteen, twenty and twenty-one.
MOTION: The green bar draws on "Confirmed"; the amber bar on "Waitlisted"; the test points drop in on "nineteenth", "twentieth" and "twenty-first".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "off by one". Say "twenty-first".
NARRATION: Defects cluster at the edges of those classes, because programmers write less than where they meant less than or equal to. The mistake is called an off-by-one error, and testing at the boundary is how you catch it. For a class with capacity twenty, the interesting requests are the nineteenth, one under the edge, the twentieth, which takes the last seat, and the twenty-first, the first one over. The twenty-first request must be Waitlisted, not Confirmed. If the program confirms it, the roster reads twenty-one of twenty, a class has silently overfilled, and that is exactly the complaint that motivated this whole project. One cheap test finds it. Notice that the fifth, tenth and fifteenth requests would tell you almost nothing, because they sit comfortably inside the Confirmed class. Test at the edge, and test on both sides of it. Once you have the cases, write them as one parameterized test with a row per value, so adding a new edge later costs one line, not one new script.
TRANSITION: Dissolve.

### Scene 19  ·  17:29 to 18:31  ·  61 sec  ·  ~148 words
VISUAL: [diagram-build] The boundary-values diagram bottom half builds: a time line with class start and class end, a green band for memberCancels allowed and a blue band for checkIn allowed, with test dots one minute before, at, and one minute after each cutoff.
MOTION: Bands draw on "cancel" and "check in"; dots appear on "one minute before", "at the cutoff" and "one minute after".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "memberCancels" and "checkIn".
NARRATION: Time has boundaries too. The Booking state machine lets a member cancel before class start, and check in on the class day before class end. So test cancelling one minute before the start, exactly at the start, and one minute after. Test checking in one minute before the end, at the end, and one minute after. The at the cutoff test is the one that finds the bug, because the specification says before, and a programmer's comparison might say before or at. Here is a practical consequence for the plan. To run these cases, the tester needs a way to set the clock in the test environment. Nobody wants to schedule a test for exactly six o'clock tomorrow morning and wait. That is one reason the test plan has an environment section, and why a clock control belongs in the environment requirements, long before the first case runs.
TRANSITION: Dissolve.

### Scene 20  ·  18:31 to 19:34  ·  63 sec  ·  ~153 words
VISUAL: [diagram-build] The Booking state machine in miniature, then a grid of seven states by five events appears over it. Seven cells light green, twenty-eight cells stay grey.
MOTION: The grid draws on "seven states by five events"; seven cells light on "legal"; the twenty-eight grey cells pulse on "rejected".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "state-transition coverage". Numbers: "thirty-five", "twenty-eight".
NARRATION: The Booking state machine is a ready-made test design. It has seven states, Requested, Confirmed, Waitlisted, CheckedIn, Completed, Cancelled and NoShow, and eight transitions. So the first layer of tests is at least one test per transition, and for each guarded transition, a test where the guard is true and one where it is false. The second layer is illegal events. There are five events and seven states, so thirty-five pairs of state and event. Only seven of those pairs have any transition at all. In the other twenty-eight, the event must be rejected, the state must not change, and an error must be reported. You do not write twenty-eight hand-made cases. You write one table-driven test with a row for each pair, with state, event and expected outcome, and let the machine run it. It is cheap, and it catches the stale tablet that tries to push a Cancelled booking to CheckedIn.
TRANSITION: Dissolve.

### Scene 21  ·  19:34 to 20:43  ·  69 sec  ·  ~167 words
VISUAL: [slide] The decision table on screen: three conditions, four rule columns, with "any" cells shaded. Four action rows: refuse for membership, refuse as duplicate, confirm, waitlist.
MOTION: The rule columns appear on "rule one", "rule two", "rule three" and "rule four"; the shaded any cells fade in on "any".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "decision table". Say "any" as the word, not a symbol.
NARRATION: When a result depends on a combination of conditions, a decision table keeps the combinations honest. Take the booking request, with one assumed business rule for this exercise, that a member may not hold two bookings in the same class session. There are three conditions. Is the membership Active? Does the member already hold a booking in this session? Is a seat available? Three conditions make eight combinations, but many of them do not matter. If the membership is not Active, the answer is refuse, whatever the others are. If the member already holds a booking, the answer is refuse as a duplicate, whatever the seat count is. That collapses eight combinations into four rules, and four tests cover the table. Rule three confirms, and rule four waitlists. Writing the table also exposes questions that the prose skipped. Does a waitlisted member count as already holding a booking? Does an Elite member's priority change which rule fires? A decision table is a requirements review tool in disguise.
TRANSITION: Dissolve.

### Scene 22  ·  20:43 to 21:54  ·  71 sec  ·  ~172 words
VISUAL: [flow-animation] Two request arrows, from two phones, race toward one seat marked "last seat". In the correct version, one arrow turns green and the other amber. In the defect version, both turn green and the roster counter reads twenty-one of twenty.
MOTION: The two arrows launch on "same second"; the correct version resolves on "exactly one"; the defect version flashes on "both succeed".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "exploratory testing" and "charter".
NARRATION: Scripts cover what you thought of. Exploratory testing covers what you did not, and it works best with a short written charter. For example, explore the Saturday rush, with two associates checking in the same member. Concurrency deserves its own cases. When two members request the last seat in the same second, exactly one must end up Confirmed and the other Waitlisted. A scripted case that sends one request at a time can never find the defect where both succeed, because both requests are never in flight together. Finding it takes a test that sends them together on purpose. That is the pattern to take away. Partitions, boundaries, state tables and decision tables give you disciplined coverage of the specification. Exploratory and concurrency tests give you a chance at the surprises. A good plan has both, and it says which risks each is aimed at. Keep the exploratory sessions short, say sixty minutes, and have the tester write down what was covered, so the sponsor can see that the time bought something.
TRANSITION: Dissolve.

### Scene 23  ·  21:54 to 22:13  ·  19 sec  ·  ~46 words
ROLE: recap
VISUAL: [slide] Recap card: "Classes. Edges. States. Decisions. Surprises."
MOTION: Five words write in on "classes", "edges", "states", "decisions" and "surprises".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. Equivalence classes give one test per group. Boundary values test both sides of every edge, in seats and in time. State tables cover every legal transition and reject every illegal event. Decision tables test combinations of conditions. Exploratory and concurrency tests hunt what scripts miss.
TRANSITION: Dissolve.

## SEGMENT 6 [pause]: Pause and try: the freeze guard
### Scene 24  ·  22:13 to 24:41  ·  148 sec  ·  ~68 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] Question card with a countdown clock. A Membership state machine fragment shows Active, Frozen, and an internal transition labeled "freezeRequested [bookings ahead] / refuse".
MOTION: The Membership fragment draws on "freeze guard"; the clock starts on "one hundred twenty seconds".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "freezeRequested". Say "one hundred twenty seconds".
NARRATION: Pause the video and try this. In the Membership machine, an Active membership moves to Frozen on freezeRequested only when the member has no bookings ahead. If bookings are ahead, the request is refused and the membership stays Active. Write the tests you would run for this rule, using what you just learned. Name the cases, the inputs, and the expected results. You have one hundred twenty seconds.
PAUSE: 120
QUESTION: The Membership state machine: Active to Frozen on freezeRequested [no bookings ahead]; with bookings ahead, an internal transition refuses the request and the membership stays Active. Which tests would you write? Think boundary values, equivalence classes and illegal events.
REVEAL: At least four cases. Zero bookings ahead: the membership becomes Frozen and billing pauses. Exactly one booking ahead, the boundary just past zero: the request is refused, the booking list is shown, and the membership stays Active. Several bookings ahead, if the requirement treats them differently. A booking ahead that was already Cancelled: does it count? That is a requirement question to ask the sponsor, not a guess. Then illegal events: freezeRequested while Pending, Frozen, PastDue or Cancelled is not handled and must be rejected with the state unchanged.
TRANSITION: Dissolve.

## SEGMENT 7 [content]: Defect reports that get fixed
### Scene 25  ·  24:41 to 25:48  ·  67 sec  ·  ~161 words
VISUAL: [side-by-side] Left, the Membership fragment with four test cases listed beneath it. Right, a small column of results: two Pass ticks, one question mark labeled "ask the sponsor", and one red Fail with a bug icon.
MOTION: The four cases write in on "zero bookings", "one booking" and "cancelled"; the question mark pops in on "ask the sponsor"; the red Fail appears on "if one fails".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "freezeRequested".
NARRATION: Here is the answer to the pause. You needed at least four cases. First, zero bookings ahead. The membership becomes Frozen and billing pauses. Second, exactly one booking ahead, the boundary just past zero. The request is refused, the bookings are listed, and the membership stays Active. Third, a booking ahead that was already Cancelled. Does it count as ahead? The state machine does not say, so the right move is a question to the sponsor, not a guess. A tester who guesses has just invented a requirement, and a developer will build to it. Fourth, the illegal events. freezeRequested while Pending, Frozen, PastDue or Cancelled is not handled, and each must be rejected with the state unchanged. Now suppose one of those cases fails when you run it. Say the refusal never happens, and the freeze goes through with bookings ahead. You have found a defect. The next question is how to tell someone so that it actually gets fixed.
TRANSITION: Dissolve.

### Scene 26  ·  25:48 to 26:56  ·  68 sec  ·  ~164 words
VISUAL: [slide] A defect report form fills in one row at a time: ID and title, environment and build, trace, steps, expected, actual, frequency, evidence, severity, priority, workaround.
MOTION: Rows appear on "title", "build", "steps" and "frequency"; severity and priority rows are tinted different colors on "two fields".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "defect report" and "trace".
NARRATION: A defect is a difference between what the system does and what it should do. A defect report is the message that lets someone else see that difference, fix it, and prove it fixed. Write it for a developer who was not there. So the report has an identifier and a title that names the symptom and the place. It names the environment and the build number, the device and the browser. It names the test case that exposed it, so the failing case can be rerun after the fix. It has numbered steps to reproduce, starting from a known state. It has the expected result, with the source in the specification, and the actual result, stated as observed fact. It says how often it happens, every time or three attempts out of five. It carries evidence, a screenshot or a log excerpt. It has a severity, a priority and, where one exists, a workaround. Everything the developer needs must be on the page.
TRANSITION: Dissolve.

### Scene 27  ·  26:56 to 27:57  ·  61 sec  ·  ~148 words
VISUAL: [side-by-side] Left, a weak report: "Booking is broken for full classes." with a red question mark per missing field. Right, the strong report for DEF-14, with each field labeled in the margin.
MOTION: Red question marks pop on "no build", "no steps" and "no evidence"; the strong report fields light one by one on "build zero point nine point four", "twenty", and "three of three".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "defect fourteen". Say "member M ten forty-two" or skip the ID.
NARRATION: Compare two reports of the same problem. The weak one reads, booking is broken for full classes. No build, no steps, no expected result, no evidence. A developer will spend a morning guessing, and that is exactly the cold open of this lecture. The strong one reads like this. Build zero point nine point four, test environment. A Riverside six o'clock yoga session has capacity twenty and twenty Confirmed bookings. A member with an Active membership requests a booking. Expected, status Waitlisted with a waitlist position shown, as functional requirement F R two says. Actual, status Confirmed, and the roster shows twenty-one of twenty. Reproduced three times out of three. Trace, the capacity boundary case. A developer can reproduce that in two minutes, and a tester can rerun the same case to confirm the fix. We will call it defect fourteen, and we will follow it again later.
TRANSITION: Dissolve.

### Scene 28  ·  27:57 to 28:58  ·  60 sec  ·  ~146 words
VISUAL: [slide] Four habit cards: "One defect per report", "Facts before theories", "Search before filing", "Neutral tone". Each has a small Pulse example sketch.
MOTION: Cards flip in on "one defect", "facts", "search" and "neutral".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Four habits make reports work. One defect per report. If you combine a capacity bug and a typo in one report, the typo may be deferred while the capacity bug is fixed, and the report can never be closed cleanly. Each defect needs its own life. Two, facts before theories. Write what you saw. If you suspect that the roster cache is stale, put that in a separate comment, labeled as a guess. A wrong theory in the title sends a developer down the wrong path for hours. Three, search before filing. A duplicate costs the triage meeting time, and it splits the evidence across two reports. Four, neutral tone. Describe the product, never the person who wrote the code. The report is read by people who have to work together tomorrow, and a defect report that sounds like an accusation gets defended instead of fixed.
TRANSITION: Dissolve.

### Scene 29  ·  28:58 to 30:04  ·  67 sec  ·  ~161 words
VISUAL: [diagram-build] The severity and priority grid builds: axes first, then four cells with the Pulse examples: last seat granted twice, report export crash, studio name misspelled, help text misaligned.
MOTION: Axes draw on "severity" and "priority"; cells fill on "last seat", "misspelled" and "report export".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "severity" and "priority" distinctly.
NARRATION: Now the pair of words people mix up. Severity measures the effect of the defect. Data corruption, a security breach, an outage, or a failed core function is high severity. A rarely used function failing, with a workaround, is middling. A cosmetic flaw is low. Priority measures timing. It is a business decision, made at triage with the schedule in front of everyone. Merging the two into one how-bad number throws away information. Look at the grid. The last seat granted to two members at once is high on both, so fix it now. A crash in a report export for a three-year custom range that nobody has asked for is high severity and low priority, so plan it and offer a workaround. A misspelled studio name on the booking confirmation, days before launch, is trivial in effect and urgent in practice, because every member will see it. And help text slightly misaligned on the manager dashboard is low on both.
TRANSITION: Dissolve.

### Scene 30  ·  30:04 to 31:21  ·  77 sec  ·  ~186 words
VISUAL: [slide] A four-level severity scale: Critical, Major, Minor, Cosmetic, each with a one-line Pulse definition. Below, a small flow: tester proposes severity, triage board sets priority.
MOTION: Levels stack in on "Critical", "Major", "Minor" and "Cosmetic"; the flow arrows draw on "proposes" and "sets".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "Critical", "Major", "Minor", "Cosmetic".
NARRATION: Teams often use four severity levels, Critical, Major, Minor and Cosmetic. The labels matter less than the written definitions, because two testers must rate the same defect the same way. A Pulse team might say Critical means data corruption, a security hole, an outage, or a core booking function with no workaround. Major means a main function fails but a workaround exists. Minor means a secondary function fails, or a small flaw with an easy workaround. Cosmetic means appearance or wording that does not change behavior. Then divide the ownership. The tester proposes severity, because severity comes from the observed effect. The business sets priority at triage, because priority depends on the schedule, the studios, and the sponsor's appetite for risk. When they disagree, which they will, that is the system working. Two fields exist precisely so that two different judgments can be recorded. And when two testers rate the same defect differently, say a cut-off confirmation message on a small tablet, resolve it with the written definitions. Ask whether a workaround exists, and whether any data was damaged. The definition settles the argument, not seniority.
TRANSITION: Dissolve.

### Scene 31  ·  31:21 to 31:42  ·  21 sec  ·  ~50 words
ROLE: recap
VISUAL: [slide] Recap card: "Reproducible report. Four habits. Severity is effect. Priority is timing."
MOTION: Lines write in on "reproducible", "four habits", "effect" and "timing".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. A defect report is written for someone who was not there, with steps, expected, actual, build and evidence. One defect per report, facts before theories, search first, and a neutral tone. Severity is the effect, proposed by the tester. Priority is the timing, decided by the business at triage.
TRANSITION: Dissolve.

## SEGMENT 8 [content]: The defect lifecycle
### Scene 32  ·  31:42 to 32:48  ·  67 sec  ·  ~161 words
VISUAL: [diagram-build] The lifecycle diagram's spine builds on a clean canvas: the initial dot, then New, Open, Fixed and Closed boxes joined by arrows labeled triageAccepts, fixCommitted and retestPasses.
MOTION: The initial dot appears on "starts"; the three spine boxes appear on "New", "Open" and "Fixed"; Closed appears on "Closed".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "state machine", "event", "guard". Reference "week seven B".
NARRATION: A defect report is an object with a lifecycle, and the lifecycle is a state machine in the notation you learned in week seven B. The states record where the report stands. The events record who did what. The guards record the rule that must hold for the move to be allowed. A report starts as New, which means filed and not yet reviewed. On the happy path, triage accepts it and it becomes Open, with an owner, a severity and a priority. The developer commits a fix and it becomes Fixed. A retest passes and it becomes Closed. That is the spine. Four boxes, three arrows. Everything else in the diagram exists because real life is messier than the spine, and each extra state or arrow answers a specific mess. We will add them one at a time. Watch for where the guards sit, because the guards are where a tracker either protects the team or lets it fool itself.
TRANSITION: Dissolve.

### Scene 33  ·  32:48 to 33:59  ·  70 sec  ·  ~170 words
VISUAL: [diagram-build] The diagram adds Rejected and Duplicate boxes with arrows from New, plus the newEvidence arrow back to Open and the notADefect arrow from Open. Guard text appears beside each.
MOTION: Duplicate appears on "duplicate"; Rejected appears on "rejected"; the return arrow draws on "new evidence".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "triageAccepts", "triageRejects", "triageDuplicate".
NARRATION: Triage has three outcomes from New. If the defect was reproduced, is in scope, and is not a duplicate, it becomes Open. If it matches an existing report, it becomes Duplicate, linked to the original, with its evidence merged. If the behavior is as specified, or cannot be reproduced even after the reporter was asked for more detail, it becomes Rejected, with the reason recorded. Notice the phrase not a duplicate inside the first guard. Triage checks for duplicates first, so a report can never be both accepted and marked Duplicate. The guards do not overlap. That is the same lesson as the Membership machine in week seven B. Overlapping guards make a model ambiguous, and in a tracker they make two people disagree about what happens next. Rejected is not a dead end. If the reporter shows that the behavior breaks the specification, a newEvidence event sends it back to Open. A developer can also reach Rejected from Open, if the board agrees that the behavior matches the specification.
TRANSITION: Dissolve.

### Scene 34  ·  33:59 to 35:01  ·  62 sec  ·  ~151 words
VISUAL: [flow-animation] A defect token moves Open to Fixed to a retest gate. Version one: the developer's own hand at the gate, token bounces with a red "not independent". Version two: a tester's hand, token reaches Closed. A third pass fails the retest, and the token curves back to Open with a counter reading one.
MOTION: The token moves on "commits a fix"; the red label appears on "own fix"; the token loops back on "bounce"; the counter increments on "twice".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "retestPasses" and "retestFails". Say "bounce".
NARRATION: This is the part people misread. Fixed does not mean the defect is gone. Fixed means a developer claims it is resolved in a named build. Only a retest in that build, run by someone other than the developer, moves the report to Closed, and the retest runs the related regression tests too. That is the guard on retestPasses. The developer who wrote the fix knows what the fix was meant to do, which is exactly why the developer is the wrong person to verify it. If the retest fails, retestFails returns the report to Open with fresh evidence attached. That return is called a bounce. One bounce is normal. A report that bounces twice is a signal. Pair the tester with the developer, and re-read the report together, because the cause is often a missing step in the report or a misunderstanding of the requirement, not stubbornness on either side.
TRANSITION: Dissolve.

### Scene 35  ·  35:01 to 36:05  ·  64 sec  ·  ~154 words
VISUAL: [diagram-build] Deferred box appears below Open with two arrows, deferDecision and releaseScheduled. A Critical severity tag attempts to travel along deferDecision and bounces off a guard gate reading "severity is not Critical".
MOTION: The Deferred box appears on "deferred"; the tag bounces off the gate on "Critical"; the release arrow draws on "target release".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "deferDecision" and "releaseScheduled".
NARRATION: The side branch is Deferred. Real projects ship with known defects, and the honest way to do that is to decide it deliberately. The triage board approves a deferDecision, and the report records a target release. It sits in Deferred, visible and owned, not forgotten. When the target release arrives, releaseScheduled returns it to Open with a fresh owner. The interesting rule is the guard on deferDecision. Severity must not be Critical. A Critical defect is fixed or escalated. It is never parked. That single guard encodes a policy that otherwise gets renegotiated every Friday afternoon under deadline pressure, and it is far easier to hold when the tracker itself refuses the move. Notice also that Deferred is a decision, not a drawer. A deferred defect that nobody reviews is just a lost defect with a nicer name, which is why the exit criteria in this lecture said the sponsor reviews every deferred defect.
TRANSITION: Dissolve.

### Scene 36  ·  36:05 to 37:14  ·  70 sec  ·  ~168 words
VISUAL: [slide] Four rule cards: "Guards must not overlap", "Roles belong to events", "Illegal moves are rejected", "Closed needs a policy". The last card splits into policy A reopen and policy B new linked report.
MOTION: Cards slide in on "overlap", "roles", "illegal" and "policy"; the last card splits on "two defensible choices".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Closed means closed".
NARRATION: Four rules keep the machine honest. Guards must not overlap, which we have seen. Roles belong to events. Triage owns accept, reject, duplicate and defer. The developer owns fixCommitted. A tester owns retestPasses and retestFails. A report is only trustworthy if the wrong person cannot fire an event. Illegal moves are rejected. A defect cannot jump from New to Fixed, because nobody has accepted it, and it cannot jump from Open to Closed, because nobody has retested it. Real trackers let administrators configure these rules, and the configured workflow should match this machine or a deliberately chosen variant. And Closed needs a policy. If the same defect shows up again in a later build, either reopen the old report, or keep Closed final and file a new report that links to the old one. Both are defensible. What is not defensible is having no policy, because then every returning defect becomes an argument, and the closed count that the sponsor reads means something different from week to week.
TRANSITION: Dissolve.

### Scene 37  ·  37:14 to 38:17  ·  63 sec  ·  ~152 words
VISUAL: [screen-recording] The defect-lifecycle widget: pick DEF-14, run "A fix that bounces" with Next step, then switch to the Critical defect and fire deferDecision, then toggle "Policy: closed means closed".
MOTION: The widget loads on "defect lifecycle widget"; the bounce plays on "bounces"; the blocked event flashes amber on "guard false"; the policy switch flips on "closed means closed".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "defect-lifecycle widget". Say "guard false" and "not handled".
NARRATION: Now try it yourself in the defect lifecycle widget on the lecture page. Pick a defect, set the facts that the guards read, and fire events. Every event button shows whether its transition is enabled from the current state. Green means it will fire. Amber means guard false. A dashed red border means not handled. Press Next step on the guided run called a fix that bounces and watch defect fourteen go to Open, Fixed, back to Open on a failed retest, then Fixed again, and finally Closed. Switch to the Critical defect and try deferDecision, and the guard refuses. Uncheck the box that says a tester, not the developer, runs the retest, and see Closed refuse to happen. Then flip the policy switch to closed means closed, close a defect, and fire defectReturns. The discoveries list tracks which ideas you have found, and the log explains each rejection in a sentence.
TRANSITION: Dissolve.

### Scene 38  ·  38:17 to 38:41  ·  24 sec  ·  ~57 words
ROLE: recap
VISUAL: [slide] Recap card: "Fixed is not Closed. Critical is never deferred. Guards do not overlap. Closed needs a policy."
MOTION: Lines write in on "Fixed", "Critical", "overlap" and "policy".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. A defect report is a state machine. Triage accepts, rejects or links a duplicate. Fixed means a fix was claimed, and Closed means an independent retest passed. A failed retest bounces the report to Open. Critical defects are never deferred. Guards must not overlap, roles belong to events, and a returning defect needs a written policy.
TRANSITION: Dissolve.

## SEGMENT 9 [pause]: Pause and try: a defect comes back
### Scene 39  ·  38:41 to 41:10  ·  149 sec  ·  ~71 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] Question card with a countdown clock. A Closed defect box with a calendar showing two builds later, and the same symptom reappearing.
MOTION: The calendar flips on "two builds later"; the clock starts on "one hundred twenty seconds".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "one hundred twenty seconds".
NARRATION: Pause the video and try this. Defect fourteen was Closed in build zero point nine point six. Two builds later, a tester sees the same capacity symptom again. Compare two policies. Policy A reopens the old report. Policy B keeps Closed final and files a new report linked to the old one. What does each policy do to your records, and which would you pick? You have one hundred twenty seconds.
PAUSE: 120
QUESTION: DEF-14 was Closed in build 0.9.6. Two builds later the same capacity symptom returns. Policy A reopens the old report (Closed to Open on defectReturns). Policy B keeps Closed final and files a new report linked to the old one. What does each policy do to your records, and which would you choose?
REVEAL: Both can work if written down. Policy A keeps the whole history in one report and shows the bounce count, but it makes a closed count look unstable and can hide that a regression occurred. Policy B keeps closed counts honest, records the regression as its own event with its own build, and makes it easy to measure how often fixes do not hold, at the price of linking effort. Many teams pick B for regressions and A only when the original fix was reverted by mistake. The real failure is having no written policy.
TRANSITION: Dissolve.

## SEGMENT 10 [content]: Running a test cycle and the release decision
### Scene 40  ·  41:10 to 42:12  ·  62 sec  ·  ~150 words
VISUAL: [side-by-side] Left, two small tables: Policy A "reopen, one record" and Policy B "new linked record, honest counts". Right, a cycle wheel labeled build, test, report, fix, rebuild that begins to turn.
MOTION: Policy tables slide in on "policy A" and "policy B"; the wheel turns once on "cycle".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "regression".
NARRATION: Here is the answer to the pause. Policy A keeps the whole history in one report, and you can see the bounce count. But reopening makes the closed count look unstable, and it can hide the fact that a regression happened, since the report just says reopened. Policy B keeps the closed count honest, and records the regression as its own event with its own build. That makes it easy to measure how often fixes fail to hold, which is a very useful number. The price is the effort of linking. Many teams choose B for regressions, and use A only when the original fix was reverted by mistake. Either is acceptable if it is written down. With the lifecycle in hand, we can put the whole thing in motion. A test cycle is where plans, cases and defect reports meet a real build, and it deserves its own conditions.
TRANSITION: Dissolve.

### Scene 41  ·  42:12 to 43:22  ·  69 sec  ·  ~167 words
VISUAL: [diagram-build] A reduced PBMS deployment sketch from lecture thirteen B: tablet, studio network, application server, database. A clock dial and a network-cut switch are attached to the test environment. A synthetic-members spreadsheet sits beside it, with a gateway labeled "test mode".
MOTION: The tiers appear on "tablet", "network" and "database"; the clock dial draws on "set the clock"; the switch flips on "cut the network".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "synthetic data". Reference "lecture thirteen B".
NARRATION: A test environment is a scaled-down copy of the production architecture, where defects can be provoked without hurting anyone. For the PBMS that means the tiers from lecture thirteen B. A tablet browser, a studio network, an application server and a database. Two properties matter most. First, the environment must be controllable. The tester can set the clock, so the boundary cases around class start and class end do not need a real six o'clock. And the tester can cut the network on purpose, to exercise the offline queue. Second, the environment must be safe. The test data is synthetic. Invented members in every membership status. A class seeded with nineteen of twenty seats taken. The payment gateway in its test mode. Real member records are never copied in, and the PBMS never handles real card numbers, which matches the security target from the architecture lecture. And reset the data between runs, because one test's leftovers will fail the next test for no reason anyone can explain.
TRANSITION: Dissolve.

### Scene 42  ·  43:22 to 44:37  ·  76 sec  ·  ~183 words
VISUAL: [timeline] A horizontal timeline for months five to seven with three cycle markers: cycle one early in month six, cycle two three weeks later, cycle three plus acceptance in month seven. Each cycle shows smoke test, planned cases, defects, fix, regression.
MOTION: Cycle markers appear on "cycle one", "cycle two" and "cycle three"; the regression bar runs under all three on "regression".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "illustrative schedule".
NARRATION: Testing happens in cycles, each against a numbered build. A cycle begins by checking the entry criteria and running the smoke test. Then the planned cases run, results go into the test log, and defects go into the tracker. Failures lead to fixes, fixes lead to a new build, and the next cycle repeats the work. Every new build also re-runs the regression suite, because fixing one defect can break something that worked. Here is an illustrative schedule inside months five to seven. Cycle one early in month six explores. Cycle two, about three weeks later, verifies the fixes and widens coverage. Cycle three, together with acceptance testing in month seven, confirms that the system is ready. A schedule with a single test cycle at the end of construction quietly assumes that nothing will fail. No experienced team believes that, and the sponsor should not be asked to. Acceptance testing in month seven deserves real front-desk associates and a studio manager. They are the ones who will notice a system that passes every case and still does not fit the Saturday morning rush.
TRANSITION: Dissolve.

### Scene 43  ·  44:37 to 45:42  ·  65 sec  ·  ~157 words
VISUAL: [chart] A dashboard with four tiles: execution progress bars, defects by severity and state, a converging open versus closed trend line, and a defect removal efficiency calculation reading forty-six over fifty equals ninety-two percent.
MOTION: Tiles appear on "execution progress", "severity", "trend" and "removal efficiency"; the fraction resolves on "ninety-two".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "defect removal efficiency" in full first. Say "illustrative numbers".
NARRATION: Four numbers tell most of the story. Execution progress says how many planned cases have been executed, passed, failed and blocked. Defects by severity and state says how many are open, fixed awaiting retest, deferred and closed, split by severity. That is how risky the build is right now. The open versus closed trend says whether the build is converging. If found defects keep outrunning closed ones, it is not. And defect removal efficiency says how good the whole effort was. It is the number of defects found before release, divided by the number found before release plus the number found after. If the team found forty-six before release and users found four more in the first month, the efficiency is forty-six over fifty, or ninety-two percent. Those numbers are illustrative. Notice that efficiency can only be computed after the fact, so it is a learning tool for the next project, not a gate for this one.
TRANSITION: Dissolve.

### Scene 44  ·  45:42 to 46:49  ·  67 sec  ·  ~162 words
VISUAL: [slide] A traffic-light release card with three options: go, go with named conditions, no-go. Beside it, a signed residual-risk list. A small arrow leads to a studio building labeled "pilot, lecture fifteen A".
MOTION: The three lights appear on "go", "conditions" and "no-go"; the signature stamps on "signed"; the arrow draws on "pilot".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "residual risk". Say "lecture fifteen A".
NARRATION: Metrics are signals, not targets. A team rewarded for a high pass rate will write easy tests. A team rewarded for closing defects will close them too fast. Look at the numbers together, and ask what they hide. At the end of a cycle the test lead compares status with the exit criteria and writes a recommendation. Go. Go with named conditions. Or no-go. The decision belongs to the sponsor, and the analyst's job is to put the facts in front of her. Shipping with known, understood, deferred defects is normal. The dangerous release is the one where nobody knows what has not been found. The list of open and deferred defects, with severities and workarounds, is the residual risk the sponsor accepts, so it should be signed. And testing connects forward. A pilot at one studio, which lecture fifteen A covers as a conversion strategy, is a real-world check on top of your tests, and its defects enter the same lifecycle.
TRANSITION: Dissolve.

### Scene 45  ·  46:49 to 47:09  ·  20 sec  ·  ~48 words
ROLE: recap
VISUAL: [slide] Recap card: "Controllable and safe environment. Cycles and regression. Four numbers. Sponsor decides."
MOTION: Lines write in on "controllable", "cycles", "four numbers" and "sponsor".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. The test environment is controllable and safe, with synthetic data. Testing runs in cycles with regression on every build. Four numbers describe progress, risk, convergence and efficiency, and none of them is a target. The test lead recommends, the sponsor decides, and the residual risk is signed.
TRANSITION: Dissolve.

## SEGMENT 11 [example]: Pulse Fitness worked example: one test cycle, from risk to a release recommendation
### Scene 46  ·  47:09 to 48:16  ·  67 sec  ·  ~162 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard returns with the PBMS test plan. A risk list is written down the side, with the top two areas circled. Twenty-four small case cards are dealt out into piles by area.
MOTION: The top two risks circle on "waitlist" and "offline queue"; the case cards deal out on "twenty-four"; the piles are labeled on "boundary", "state table" and "concurrency".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Pulse Fitness". Say "build zero point nine point four".
NARRATION: Let us run one test cycle from risk to a release recommendation. It is early in month six of the Pulse Fitness project. Build zero point nine point four is ready for system test in the booking and check-in areas, and Renee Okafor wants to know whether the Riverside studio can pilot the system. You are the analyst supporting the test lead, and the plan from this lecture is in force. Step one is to plan from risk. The ranking puts waitlist and capacity logic first and check-in with the offline queue second. So cycle one plans twenty-four cases, weighted toward those two areas. They include the five check-in cases from use case six, the Booking state table, the three capacity boundary cases, and a concurrency case for the last seat. The rest cover freeze and cancel, payments and the lower-risk areas more lightly. Notice that the plan was written before any build existed. The cases did not wait for the code.
TRANSITION: Dissolve.

### Scene 47  ·  48:16 to 49:27  ·  71 sec  ·  ~172 words
VISUAL: [chart] A cycle-one progress bar of twenty-four cases split into seventeen green, five red and two grey. A smoke-test tick and a data-loaded tick sit above it. A column of ten defect cards labeled twelve to twenty-one fans out beside it.
MOTION: Entry ticks appear on "smoke test" and "data"; the bar fills on "seventeen", "five" and "two"; the ten cards fan out on "ten defect reports".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "Blocked" with a capital B, as a status.
NARRATION: Step two, run the cycle. The entry check passes. The smoke test is green and the synthetic data is loaded, with a Riverside class seeded at nineteen of twenty seats. The testers execute twenty-two of the twenty-four cases. Two cases are Blocked by a defect on the check-in screen, and Blocked says exactly that, not pass and not fail. Of the twenty-two that ran, seventeen pass and five fail. The cycle produces ten defect reports, numbered twelve to twenty-one. Look at how much that already tells the sponsor. Not that testing is going badly, but that testing is working. A first cycle that finds nothing in a system this size would be the worrying result, because it would mean the tests were too gentle. Ten reports, with severities and owners, is a project that can see itself. The reports are also a map. If seven of the ten sit in the offline queue area, the plan was right to rank it second. Now let us follow four of the ten in detail.
TRANSITION: Dissolve.

### Scene 48  ·  49:27 to 50:28  ·  61 sec  ·  ~147 words
VISUAL: [side-by-side] Left, the strong report for defect fourteen with the capacity boundary test as its trace. Right, the severity and priority grid with a marker placed at high priority and Major severity, and a small duplicate card from a front-desk associate sliding in.
MOTION: The report fields highlight on "twenty-first request"; the grid marker lands on "Major" and "High"; the duplicate card slides in on "alpha session".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "defect fourteen" and "defect fifteen".
NARRATION: Step three, report the boundary failure. The capacity boundary case requests a seat in a class that already holds twenty Confirmed bookings, and the system confirms it. The tester files defect fourteen with the strong report you saw earlier. Now the classification, in two separate judgments. Severity is Major. The first twenty bookings behave, and a manager could move a member by hand, so there is a workaround. But the symptom is exactly the overfilling that the project exists to cure, which keeps it from being merely Minor. Priority is High, because the pilot cannot start with this open. Those are two reasoned judgments with two different owners. Then a front-desk associate, in an early alpha session, files the same symptom in her own words. Triage sees that it matches defect fourteen and marks it Duplicate, linked, with her screenshot merged into the original as extra evidence.
TRANSITION: Dissolve.

### Scene 49  ·  50:28 to 51:34  ·  66 sec  ·  ~160 words
VISUAL: [diagram-build] The lifecycle diagram with a glowing token that travels for defect fourteen: New, Open, Fixed, back to Open, Fixed, Closed. Then a second token for the Critical race defect which bounces off the deferral gate, and a third token for the typo, which enters Deferred.
MOTION: The first token moves on "reproduced three times"; the bounce arrow lights on "cancel and rebook"; the second token is blocked on "Critical"; the third token enters Deferred on "release one point one".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "release one point one". Say "defect eighteen" and "defect twenty-one".
NARRATION: Step four, walk the lifecycle. At triage, defect fourteen is reproduced three times out of three, so it moves from New to Open on triageAccepts. The developer commits a fix, and it becomes Fixed in build zero point nine point five. The tester retests. The twenty-first request is now Waitlisted, but cancelling the twentieth seat and then rebooking leaves the count wrong. The retest fails, and the report bounces back to Open with the new steps attached. The second fix lands in build zero point nine point six. A tester other than the developer repeats both scenarios, both pass, the regression suite is clean, and the report moves to Closed. Defect eighteen is the last-seat race. It is Critical, so it follows the same path, and the board has no option to defer it. Defect twenty-one is a typo in an email footer. It is Cosmetic, and the board defers it to release one point one with a recorded target.
TRANSITION: Dissolve.

### Scene 50  ·  51:34 to 52:36  ·  62 sec  ·  ~150 words
VISUAL: [side-by-side] Left, a front-desk message: "Check-in refused for a member who arrived after class ended". Right, the Booking state machine fragment with the checkIn guard "on class day, before class end" highlighted.
MOTION: The message slides in on "refused"; the guard highlights on "before class end"; a Rejected stamp lands on "as specified".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "defect seventeen". Say "change request".
NARRATION: Step five, handle a rejection. A front-desk associate reports that check-in refuses a member who arrived after the class ended. That is defect seventeen. Triage checks the Booking state machine. checkIn is allowed only on the class day and before the class end, and a booking whose class has ended has already moved to NoShow. The system is behaving as specified, so the report is Rejected, with that reason recorded and the reporter told. Then the process does something useful. The front-desk training notes gain a line, because if one associate expected that behavior, others will. And if the associates still believe the rule is wrong, that is a change request to the requirement, which the sponsor decides. It is not a defect, and filing it as one would hide a real requirements discussion inside the bug queue, where it would be fixed or ignored without anyone owning the decision.
TRANSITION: Dissolve.

### Scene 51  ·  52:36 to 53:40  ·  64 sec  ·  ~154 words
VISUAL: [slide] The exit criteria table with five rows and a Met column: no, yes, no, yes, no. The defect twelve to twenty-one status counts sit beside it: one Critical closed, one Major closed, one Major open, three Minor open, one Minor closed, one Cosmetic deferred, one Duplicate, one Rejected.
MOTION: The rows fill in on "executed", "Critical", "workaround", "deferred" and "top three"; the recommendation banner drops in on "no-go for now".
AVATAR: Full-screen presenter for the recommendation, then voice-only.
CAPTION NOTES: Say "defect thirteen". Say "illustrative thresholds".
NARRATION: Step six, read the exit criteria. All high-risk cases executed? Twenty-two of twenty-four, so no. No open Critical defect? Defect eighteen was closed after an independent retest, so yes. No open Major without a signed workaround? Defect thirteen is open. A tablet check-in is accepted for a member who cancelled while the tablet was offline, and then rejected at sync, which is the stale roster risk from the architecture lecture. So no. Deferred defects reviewed by the sponsor? Defect twenty-one is listed, so yes. All cases for the top three risks pass? Two failures remain in the offline queue area, so no. The recommendation is no-go for the pilot yet, with a clear path. Fix defect thirteen, unblock and run the two Blocked cases, rerun regression, and hold cycle two before the pilot date. The sponsor can see the reasons and the trade, and she decides how much of the schedule buffer to spend.
TRANSITION: Dissolve.

## SEGMENT 12 [mistakes]: Common mistakes
### Scene 52  ·  53:40 to 54:37  ·  57 sec  ·  ~137 words
VISUAL: [slide] Five mistake cards appear in turn, the first two highlighted: "Expected result copied from the program" and "Happy path only".
MOTION: Cards flip in on "copied" and "happy path"; a checklist of four edges appears on "boundary", "negative", "illegal" and "concurrent".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Five mistakes to avoid. First, writing expected results from the program's behavior. If the expected result was copied from what the system did, the test cannot fail. Take it from the specification, the use case, or the state machine, and when those are silent, ask the sponsor. Second, testing only the happy path. If your suite has no boundary values, no negative cases, no illegal events and no concurrent requests, it skips exactly the places where defects cluster. A suite made only of happy paths is a rehearsal, and it will pass right up to the moment the Saturday rush arrives. The cure is a habit rather than a tool. For every positive case you write, ask what the nearest edge is, what the nearest invalid input is, and what happens if the same request arrives twice.
TRANSITION: Dissolve.

### Scene 53  ·  54:37 to 55:41  ·  64 sec  ·  ~154 words
VISUAL: [side-by-side] Left, severity and priority merged into one dial reading "bad", with a crossed-out label. Right, the Fixed box with a developer's hand stamping Closed, crossed out, and a tester's hand stamping instead.
MOTION: The merged dial splits into two on "separate"; the developer's stamp is crossed on "developer's word".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Third, treating severity and priority as one number. A cosmetic defect on the confirmation screen can be urgent, and a serious defect in a rare function can wait. Record both, and let different people own them, with the tester proposing severity and the business setting priority. Fourth, closing a defect on the developer's word. Fixed means a fix was committed in a named build. Closed means that someone else retested in that build, the original steps passed, and the regression suite is clean. Teams that skip that step discover their closed count is inflated the hard way, when a member hits the same bug again in front of the entire Saturday class. There is a human side too. Independent verification is not an insult to the developer. It is the same reason a writer needs an editor, because the person who made the change is the person least able to see what it missed.
TRANSITION: Dissolve.

### Scene 54  ·  55:41 to 56:42  ·  61 sec  ·  ~148 words
VISUAL: [chart] A gauge reading ninety-five percent pass rate with a tiny red Critical flag hidden behind the needle. Beside it, an exit criteria card naming open defects by severity and risk status.
MOTION: The flag is revealed on "hides"; the exit criteria card replaces the gauge on "names".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "ninety-five percent".
NARRATION: Fifth, judging readiness by pass rate alone. A ninety-five percent pass rate sounds comfortable and can hide a single Critical defect in the one place that matters, such as the last-seat race. It can also be inflated by a pile of easy cases, or deflated by a pile of trivial cosmetic failures. So exit criteria must name open defects by severity, the status of the high-risk cases, and the sponsor's review of anything deferred. Notice that every mistake in this list has the same shape. Someone replaced a judgment that needs a specification, a rule or a second pair of eyes with a number or a habit that feels reassuring. Testing is the part of the project whose job is to resist reassurance. Sources of reassurance that have not been checked by someone who is trying to break the system are exactly what you are paid to doubt.
TRANSITION: Dissolve.

## SEGMENT 13 [summary]: Summary and what comes next
### Scene 55  ·  56:42 to 57:46  ·  64 sec  ·  ~154 words
VISUAL: [slide] A summary card with six lines that build in order: plan and risk, traced cases, test inputs, defect reports, lifecycle, cycle and release decision.
MOTION: Lines write in on "plan", "traced", "inputs", "reports", "lifecycle" and "release".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Here is the lecture in one minute. A test plan answers what will be tested, how deeply, where, by whom, when, and how we will know we are done. Risk, likelihood times impact, decides where the effort goes, and entry and exit criteria turn done into checks. Test cases trace to requirements and use-case flows, and their expected results come from the specification. Equivalence classes, boundary values, state-transition coverage and decision tables choose inputs sensibly, with exploratory and concurrency tests for the surprises. A defect report is reproducible, and severity and priority are separate judgments. The defect lifecycle is a state machine where Fixed is not Closed, a Critical defect cannot be deferred, and a failed retest bounces a report back to Open. And a test cycle is read through its metrics against the exit criteria, so the sponsor can make a release decision based on open defects and risk, not a pass rate.
TRANSITION: Dissolve.

### Scene 56  ·  57:46 to 58:48  ·  62 sec  ·  ~151 words
VISUAL: [timeline] A horizontal timeline from week fourteen to the next lecture. A box for 15A reads "Installation and operation: conversion, change management and post-implementation". A studio icon for the pilot sits on it, with an arrow back to the exit criteria table.
MOTION: The timeline draws on "next lecture"; the 15A box slides in on "installation"; the arrow draws on "exit criteria".
AVATAR: Full-screen presenter, warm and encouraging.
CAPTION NOTES: Say "lecture fifteen A". Spell "Installation and operation: conversion, change management and post-implementation".
NARRATION: Next time, in lecture fifteen A, we move from a tested system to one that has to be switched on. The topic is installation and operation: conversion, change management and post-implementation. You will compare direct and parallel conversion, then pilot, phased and simultaneous rollout, and whole-system against modular conversion. You will also look at change management, and at what support and assessment look like after go-live. The pilot at one studio is the real-world sequel to the test cycles you just saw, and the defects it surfaces will flow through the same lifecycle. Bring your exit criteria table, because the conversion strategy you choose depends on how much risk is left after testing. The less certain you are about what testing found, the more you will want a strategy that lets you step back. Before then, finish the in-class activity, and try the defect lifecycle widget until the guards feel obvious.
TRANSITION: Fade out.

## ON-SCREEN TEXT INVENTORY
- Title card: "Test planning and defect tracking workshop"
- The six test plan questions: what, how deep, where, who, when, done
- Risk equals likelihood times impact, with the six PBMS risk scores: waitlist and capacity 20, offline check-in 16, payment renewals 15, freeze and cancel 12, utilization report 9, equipment log 6
- Entry criteria and illustrative exit criteria for the pilot studio
- Test case fields, with the expected result highlighted, and the four statuses Not run, Pass, Fail, Blocked
- The traceability chain: FR-04, UC-06 flows, Booking state machine rules, five test cases
- Boundary values: capacity 20 with requests 19, 20, 21; time cutoffs at class start and class end
- The seven by five state and event grid: 35 pairs, 7 legal, 28 rejected
- The booking decision table: three conditions, four rules
- Defect report fields, a weak report next to a strong report for DEF-14
- Severity versus priority grid with four Pulse examples
- The defect lifecycle states New, Open, Fixed, Closed, Rejected, Deferred, Duplicate and its eleven transitions
- Defect removal efficiency: 46 found before release and 4 after gives 92 percent (illustrative)
- Worked example numbers: 24 cases planned, 22 executed, 17 passed, 5 failed, 2 Blocked, defects DEF-12 to DEF-21

## ASSETS NEEDED
- Export diagrams w14b-test-traceability.svg, w14b-boundary-values.svg, w14b-severity-priority.svg and w14b-defect-lifecycle.svg from the site; build the lifecycle diagram in stages for scenes 32 to 36
- Screen-record the defect-lifecycle widget: run "A fix that bounces" with Next step, try deferDecision on the Critical defect, untick the independent-retest box, then switch the policy to closed means closed
- Sibling visuals to reuse: the Booking state machine diagram from week seven B, the Membership fragment for the freeze guard, and the PBMS deployment sketch from lecture thirteen B
- Animated flow of two requests racing for the last seat, in a correct version and a defect version
- Chart builds: risk bar chart, cycle-one progress bar, the four-tile metrics dashboard, and the exit criteria table with the Met column
- B-roll ideas: a front-desk tablet at the Riverside studio, a whiteboard with sticky-note test cases, a developer and a tester pairing at one screen, a calendar flipping two builds ahead

## CHAPTER LIST
- 00:00 Cold open: Broken, says the front desk
- 01:09 What you will be able to do
- 02:05 Test planning: scope, risk and exit criteria
- 08:48 Test cases that trace to requirements
- 15:15 Choosing test inputs: partitions, boundaries, states and decisions
- 22:13 Pause and try: the freeze guard
- 24:41 Defect reports that get fixed
- 31:42 The defect lifecycle
- 38:41 Pause and try: a defect comes back
- 41:10 Running a test cycle and the release decision
- 47:09 Pulse Fitness worked example: one test cycle, from risk to a release recommendation
- 53:40 Common mistakes
- 56:42 Summary and what comes next

