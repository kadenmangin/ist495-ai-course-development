# Week 14 · Lecture A script: System construction: programming, documentation and testing

STATUS: deck-based
WORDS: 8344
RUNTIME: 61:33

## SEGMENT 1 [cold-open]: The build that passed every test
### Scene 1  ·  00:00 to 01:12  ·  72 sec  ·  ~174 words
VISUAL: [slide] Title card, then a photo placeholder of a front-desk tablet. A roster row for Priya stays on Confirmed while a green dashboard of passing unit tests sits beside it.
MOTION: Title builds in on "Pulse Fitness"; the green dashboard slides in on "wall of green"; the second check-in stamp appears on "second check-in".
AVATAR: Full-screen presenter for the first two sentences, then picture-in-picture bottom-right. Warm, a little rueful.
CAPTION NOTES: Spell "Pulse Fitness" exactly. Spell "CheckedIn" as one word, and show "Checked-In" with a hyphen on screen. Expand PBMS on first use.
NARRATION: Picture a Tuesday in month six of the Pulse Fitness project. The developers are pleased. Every unit test for the Booking and ClassSession classes passes, and the dashboard is a wall of green. Then the team runs its first dry run at the Riverside studio, and a front-desk associate taps Check in for a member named Priya. The confirmation appears. But Priya's row on the roster still says Confirmed, and when the associate taps again, the system records a second check-in. The cause is tiny. The booking service writes the status as CheckedIn, one word. The notification code writes it as Checked, hyphen, In. Each piece was perfectly consistent with itself, so each piece passed its own tests. Nobody had tested the two together. This lecture is about construction, the stage where a design becomes a working system, and about the tests that find problems like this one. We will cover programming, documentation, the four stages of testing, and security. By the end you will know exactly where that bug should have been caught.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:12 to 02:13  ·  61 sec  ·  ~147 words
VISUAL: [slide] Five objectives appear one at a time on a clean card, each with a small icon: a hammer, two document stacks, a four-step pyramid, a magnifier over code, and three locks.
MOTION: Each objective builds in on its number; the pyramid icon climbs on "four stages"; the three locks click shut on "administrative, technical and physical".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Say "unit, integration, system or acceptance". Say "black-box and white-box".
NARRATION: By the end of this lecture you should be able to do five things. One, describe what construction covers, what the analyst does during programming, how a language gets chosen, and how culture affects a distributed team. Two, tell system documentation from user documentation, and pick reference, procedure or tutorial for a given reader. Three, classify a testing situation by its stage, unit, integration, system or acceptance, and by its type, naming the model the test plan comes from. Four, plan unit tests for a class using black-box and white-box techniques, and explain why object-oriented systems are harder to test. Five, name the administrative, technical and physical controls a system needs, and the tests that show each one works. The in-class activity applies all five to a new Pulse Fitness feature, and the next lecture builds on the test plan template you will meet near the end.
TRANSITION: Cut.

## SEGMENT 3 [content]: Construction and the analyst's role
### Scene 3  ·  02:13 to 03:21  ·  68 sec  ·  ~164 words
VISUAL: [slide] Title "Construction" with three boxes that build in: Software, Documentation, New operating procedures. Beneath them, a tablet showing a failed check-in with a blank card labelled "procedure?".
MOTION: The three boxes build in on "all parts"; the blank procedure card pulses on "no written procedure"; a loop arrow draws on "a loop".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Expand PBMS as "Pulse Booking and Membership System". Say "check-in" as a noun and "Check in" for the button.
NARRATION: Let us begin with a word that is easy to say and easy to misunderstand. Construction is the work of building every part of the system. The software is one of them. The documentation is another. And the third is the new operating procedures, the way people will actually work with the system on Monday morning. Imagine the Pulse Booking and Membership System, or PBMS, with code that runs perfectly. If the front-desk associates have no written procedure for what to do when a check-in fails, the system has been programmed, but it has not been constructed. Programming and testing are the two heaviest activities inside construction, and they are tightly coupled. A program is not considered finished when its author stops typing. It is finished when its tests pass. So a plan that says programming in month five and testing in month six has described the wrong shape. The real shape is a loop: write a little, test it, fix it, test again.
TRANSITION: Dissolve.

### Scene 4  ·  03:21 to 04:29  ·  69 sec  ·  ~166 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard begins. A small loop labelled write, test, fix appears, and a version tag is stamped on each pass around it. A second box asks, which build did she test?
MOTION: The loop draws on "write a little"; version tags v1, v2 and v3 stamp onto it on "which version"; a question mark lands on the unlabelled build on "nobody can identify".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "configuration management" and "change management". Say "build" as a noun.
NARRATION: Running alongside that loop is a second one that people forget, called configuration management, together with its partner, change management. Together they record what state the growing system is in. Which version of the booking service is on the test server right now? Which tests were run against that version? Who approved the change to the cancellation rule on Thursday, and which documents changed with it? Suppose a tester reports that waitlist promotion works. Without configuration management you cannot say which build she tested, and a passing result for a build nobody can identify is worth very little. Now suppose a developer fixes a defect and, without telling anyone, also tidies a second method. If every change goes through a recorded request, the team can see what moved. If it does not, the next failing test has two suspects instead of one. On our running whiteboard we start with a small loop labeled write, test, fix, and a version tag stamped on every pass around it.
TRANSITION: Dissolve.

### Scene 5  ·  04:29 to 05:30  ·  61 sec  ·  ~147 words
VISUAL: [chart] A simple cost-to-fix chart with an illustrative rising line from month three, whiteboard, to month six, tested code. Two labelled points: "a few minutes" and "code written, reviewed and tested around the wrong idea".
MOTION: The line draws on "a few minutes"; the second point lands on "month six"; the analyst icon appears beside the line on "four responsibilities".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "systems analyst" once. Note on screen that the chart is illustrative, not data.
NARRATION: Programming is time-consuming and costly, yet for the analyst it is usually the most predictable part of the project. The hard uncertainty lived earlier, in deciding what to build and for whom. Once the models are sound, turning them into code is a well-understood craft. That has a consequence worth remembering: weak models are expensive in construction. A vague requirement costs a few minutes to repair on a whiteboard in month three. The same vagueness discovered in month six costs code that has been written, reviewed and tested around the wrong idea. Now, who does the programming? The usual answer is that programmers write programs and systems analysts do not. Treat that as a typical emphasis, not a law. On a small agile team an analyst may well write code. What matters is that somebody carries four responsibilities, and the analyst is the natural owner of them.
TRANSITION: Dissolve.

### Scene 6  ·  05:30 to 06:39  ·  69 sec  ·  ~167 words
VISUAL: [slide] A four-row table builds in: Assign programmers, Coordinate activities, Manage the schedule, Keep the models alive, each with a Pulse Fitness example in the next column.
MOTION: Row one appears on "assigning programmers"; row two on "coordinating activities"; row three on "managing the schedule"; row four on "keeping the models alive".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say the status values "Confirmed", "Waitlisted" and "CheckedIn" exactly. Say "ClassSpot sunset".
NARRATION: The first job is assigning programmers, which means matching work packages to people with the right skills. At Pulse, the booking logic goes to the developer who understands the Booking state machine, and the tablet console goes to the front-end developer. The second job is coordinating activities. When the member app and the booking service are built in parallel, they must agree on one written interface, including the exact spelling of status values such as Confirmed, Waitlisted and CheckedIn. The story you heard at the start was a coordination failure, not a coding failure. The third job is managing the schedule. The case packet puts construction and testing in months five to seven of an eight-month plan, and the ClassSpot sunset date cannot move, so every slipped week has to come from somewhere else. The fourth job is keeping the models alive. A developer asks whether a booking cancelled exactly at class start is allowed. The analyst checks the guard, before class start, and rules on it.
TRANSITION: Dissolve.

### Scene 7  ·  06:39 to 07:47  ·  68 sec  ·  ~164 words
VISUAL: [diagram-build] The figure w14a-test-sources builds from the left column to the right: sources on the left, thirteen test types on the right, coloured by stage.
MOTION: The left column builds on "sources of test plans"; arrows draw across on "become unit tests"; the right column colours in by stage on "thirteen kinds of test".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "lecture thirteen B". Say "use-case diagram" with a hyphen.
NARRATION: Construction is also where every earlier artifact gets used. Look at this figure, which we will return to several times. On the left are the sources of test plans, and on the right are the thirteen kinds of test they feed. The class diagram and the contracts become unit tests. The use cases become use case tests and acceptance scripts. The class and sequence diagrams become interaction tests. The use-case diagram, which shows outside systems, and the deployment diagram become system interface tests. The nonfunctional requirements you tied to architecture in lecture thirteen B become performance, security and recovery tests. Nothing is thrown away. And the chain gives you a quality check in both directions. A test with no ancestor in the models suggests that a model is incomplete. A model element with no test is a promise nobody has checked. You do not need to memorize the thirteen yet. We will meet them one at a time, and the figure is your map.
TRANSITION: Dissolve.

### Scene 8  ·  07:47 to 08:09  ·  22 sec  ·  ~52 words
VISUAL: [slide] Recap card with three lines: "Software, documents, procedures", "Analyst: assign, coordinate, schedule, models", "Every test descends from a model".
MOTION: Lines build on "software", "analyst" and "descends".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond standard terms.
ROLE: recap
NARRATION: To recap: construction builds software, documentation and procedures, and programming and testing form a tight loop. Configuration management says which version was tested. The analyst assigns work, coordinates parallel streams, manages the schedule and keeps the models true. And every test plan descends from a model, so good models make testing cheaper.
TRANSITION: Dissolve.

## SEGMENT 4 [content]: Choosing a language and working across cultures
### Scene 9  ·  08:09 to 09:23  ·  74 sec  ·  ~180 words
VISUAL: [slide] Title "Eight criteria". The first four build in as cards: Fit to platform, Team skills, Ecosystem, Performance, each with a one-line Pulse example.
MOTION: Card one appears on "fit to the platform"; card two on "skills of the team"; card three on "the ecosystem"; card four on "performance needs".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand SDK as "software development kit". Say "TypeScript" and "JavaScript".
NARRATION: Analysts are often asked to help choose the programming language, because the choice shapes cost, staffing and risk long after the analyst has moved on. The sound approach is to treat it as a decision with criteria rather than a contest of favorites. Here are the first four of eight. First, fit to the platform and domain. A page that runs in a browser must run JavaScript, directly or compiled from a language such as TypeScript, so the architecture choices from lecture thirteen A have already narrowed the field. Second, the skills of the team and the hiring pool. The best language on paper is a poor choice if nobody on the project can maintain it, and the Pulse staff roster lists no developers at all, so the language is partly decided by which development partner wins the work. Third, the ecosystem: libraries, frameworks, testing tools and an SDK, a software development kit, for the payment gateway. Fourth, performance needs. Pulse expects about one hundred eighty check-ins per studio on a weekday, so raw speed is not the deciding factor.
TRANSITION: Dissolve.

### Scene 10  ·  09:23 to 10:27  ·  64 sec  ·  ~155 words
VISUAL: [slide] The remaining four cards build in: Integration, Longevity, Security properties, Cost. A small clock icon sits on Cost with the words "learning time".
MOTION: Card five appears on "integration with what exists"; card six on "maintainability and longevity"; card seven on "security properties"; the clock spins up on "learning a new language".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand SQL as "Structured Query Language" on first use. Say "week eleven".
NARRATION: The remaining four criteria. Fifth, integration with what already exists. The relational database from week eleven is queried in Structured Query Language, or SQL, and the payment gateway is reached through its web interface, so the language must work comfortably with both. Sixth, maintainability and longevity. Will the language still be supported, patched and taught in five years? Pulse plans a fifth studio and perhaps a sixth, so this system will be maintained for a long time, and a niche language that only one contractor knows is a risk the sponsor should see in writing. Seventh, security properties. Some languages prevent whole families of memory errors by design, and others leave that to the programmer. That does not make one good and the other bad, but it changes how much testing and review the team must buy. Eighth, cost: licenses, tools, and the time a team spends learning a new language during an eight-month project.
TRANSITION: Dissolve.

### Scene 11  ·  10:27 to 11:38  ·  71 sec  ·  ~171 words
VISUAL: [side-by-side] Left: a domain-to-candidates table, Web, Mobile, Data, Cloud, Low-level. Right: the PBMS decision, three layers labelled Screens, Booking service, Data, each with its language reasoning.
MOTION: The domain rows appear on "a shortlist by domain"; the PBMS layers build on "member and front-desk screens", "booking service" and "data layer".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "C sharp" for C#, "C plus plus" for C++. Say "Go" as the language name.
NARRATION: A shortlist by domain can get you started, and it is only a start. Web front ends usually run JavaScript or TypeScript, with server code in Java, Python, C sharp or Ruby. Mobile apps use Swift on Apple devices and Kotlin on Android. Data science leans on Python, R and SQL. Cloud services are written in many languages, with Java, Python, JavaScript and Go common. Security tooling and low-level work often use C, C plus plus, Rust or assembly language. Treat these as typical candidates, not rules. Now apply the criteria to PBMS. The member and front-desk screens run in a browser, so they are written in TypeScript or JavaScript. The booking service is a server, and the shortlist is whatever the chosen partner already does well, with the payment gateway kit and the testing tools deciding between them. The data layer speaks SQL. Nobody decides on fashion. The analyst's contribution is to ask for the decision in writing, with criteria, so a later team can see why it was made.
TRANSITION: Dissolve.

### Scene 12  ·  11:38 to 12:39  ·  61 sec  ·  ~147 words
VISUAL: [slide] A world map placeholder with dotted lines between a Pulse studio and a development partner. A card lists the first three Hofstede dimensions as sliders: power distance, individualism, achievement versus care.
MOTION: The dotted lines draw on "across cities, vendors and continents"; the first slider moves on "power distance"; the second on "individualism"; the third on "overtime before a deadline".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Hofstede". Say "masculinity versus femininity" as Hofstede's own label.
NARRATION: Software today is built by teams spread across cities, vendors and continents, and different cultures hold different assumptions about authority, disagreement, deadlines and documentation. Geert Hofstede's cultural dimensions are a widely used lens for thinking about this. There are six contrasts. The first is power distance: how readily people accept that power is unequally shared. On a project, a junior programmer in a high power distance setting may not challenge a senior designer's decision, even when she can see the defect. The second is individualism versus collectivism: personal goals versus group loyalty. That changes how a defect report lands. In one setting it is a fact about the code. In another it feels like a verdict on a person. The third, which Hofstede calls masculinity versus femininity, contrasts competition and results with cooperation and quality of life. It shows up in attitudes toward overtime before a deadline.
TRANSITION: Dissolve.

### Scene 13  ·  12:39 to 13:48  ·  69 sec  ·  ~167 words
VISUAL: [slide] The other three sliders build in: uncertainty avoidance, long-term versus short-term orientation, indulgence versus restraint. Then a caution banner: "National averages, not individuals".
MOTION: Sliders appear on "uncertainty avoidance", "long-term" and "indulgence"; the caution banner drops in on "a caution, and it matters".
AVATAR: Picture-in-picture bottom-right, a little more serious.
CAPTION NOTES: Say "single multinational company". Say "agile" in lower case.
NARRATION: The fourth contrast is uncertainty avoidance, or comfort with ambiguity. One team may want a written specification for everything. Another is happy to start from a sketch and adapt, which affects how well an agile approach fits. The fifth is long-term versus short-term orientation: patience for future payoff versus a focus on present results. It decides whether a team will invest in tests and documentation that pay off after release. The sixth is indulgence versus restraint, which touches norms about humor, informality and how openly people express feelings in meetings. Now a caution, and it matters. These are national averages, and the original survey data came from employees of a single multinational company. An average describes a pattern across a large group. It does not describe the person in the next chair. So use the six dimensions as questions to ask when something goes wrong, not as predictions. Their practical value is to make you ask whether a misunderstanding might be cultural before you blame a person.
TRANSITION: Dissolve.

### Scene 14  ·  13:48 to 15:00  ·  72 sec  ·  ~174 words
VISUAL: [side-by-side] Left: a call transcript with the line "Any questions?" followed by a long silence bar. Right: a written-restatement request and a short reply, with four remedy chips beneath.
MOTION: The silence bar grows on "Silence"; the written request replaces it on "write down, in their own words"; the four remedy chips pop on "written specifications", "test cases early", "rotate meeting times" and "one glossary".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "six a.m." for the class time. Say "eight time zones".
NARRATION: Here is how that works in practice. Suppose Pulse's development partner works eight time zones away. You spend an hour on a call explaining the cancellation rule, and at the end you ask, any questions? Silence. It is tempting to treat that as agreement. In a setting with high power distance, silence may mean that the team does not wish to contradict the client. So change the question. Ask them to write down, in their own words, what happens when a member cancels a Confirmed booking at six a.m. for a six a.m. class. A written answer exposes a misunderstanding on day one, not in month six. The same pattern gives other remedies. Use written specifications with examples. Share the test cases early, so that the meaning of done is concrete. Rotate meeting times so one side does not always stay up late. And keep one glossary of names and status values. Culture matters inside Pulse too. Instructors are loyal to the brand but skeptical of corporate software, and front-desk staff turn over often.
TRANSITION: Dissolve.

### Scene 15  ·  15:00 to 15:21  ·  21 sec  ·  ~50 words
VISUAL: [slide] Recap card: "Eight criteria, written down", "Six dimensions are questions, not predictions", "Silence is ambiguous: ask for writing".
MOTION: Lines build on "criteria", "questions" and "silence".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond standard terms.
ROLE: recap
NARRATION: To recap: choose a language by criteria, namely platform fit, team skills, ecosystem, performance, integration, longevity, security and cost, and write the decision down. Hofstede's six dimensions are prompts for questions, not predictions about people. And when a distributed team goes quiet, ask for something written, because silence is ambiguous.
TRANSITION: Dissolve.

## SEGMENT 5 [content]: Documentation: system and user
### Scene 16  ·  15:21 to 16:26  ·  65 sec  ·  ~157 words
VISUAL: [slide] Title "Documentation" with a fork: System documentation for programmers and analysts, User documentation for people who operate the system. A small card quotes the Agile Manifesto line about valuing working software, with the words "more than" highlighted.
MOTION: The fork draws on "two fundamentally different kinds"; the manifesto card slides in on "Agile Manifesto"; the highlight lands on "the items on the right".
AVATAR: Full-screen presenter for the first two sentences, then picture-in-picture bottom-right.
CAPTION NOTES: Spell "Agile Manifesto". Do not quote the manifesto verbatim on screen beyond the words "working software" and "documentation".
NARRATION: Now to documentation. The first principle is that documentation is developed throughout the project, not in the last week. For many users, the documentation is the system, in a practical sense. The help page, the quick-reference card and the training video are all they will ever see of the design. You may know the Agile Manifesto, which values working software over comprehensive documentation. Read the manifesto closely and you find that its authors say there is value in the items on the right as well, and that they simply value the items on the left more. So the right reading is to document what someone will actually need, and to keep it true, not to skip it. There are two fundamentally different kinds. System documentation is for programmers and analysts. User documentation is for the people who operate the system. They have different readers, different moments of use and different lifetimes, so we take them in turn.
TRANSITION: Dissolve.

### Scene 17  ·  16:26 to 17:38  ·  73 sec  ·  ~176 words
VISUAL: [diagram-build] The left half of the figure w14a-documentation-map builds in: the System documentation box fills with use cases, class diagram, schema, deployment diagram, contracts, runbook. A Northside studio pin drops onto a map.
MOTION: List items build on "use cases", "state machine", "data schema" and "runbook"; the Northside pin drops on "Northside studio"; a stale diagram stamps WRONG on "wrong in month eight".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "runbook" as one word. Say "lecture thirteen B" for the decision log.
NARRATION: System documentation helps programmers and analysts understand the application and build or maintain it after installation. The encouraging news is that most of it is a by-product of analysis and design. It accumulates as the project unfolds. For PBMS it includes the use cases and their descriptions, the class diagram and the Booking state machine, the data schema, the deployment diagram and the architecture decision log from lecture thirteen B, the interface contracts between the app and the booking service, the build instructions, and a runbook that tells an operator what to do when the standby database must be promoted. The people who maintain the system will differ from the people who built it. The Northside studio will be added by someone who may never have met the original team. System documentation stored with the code, under configuration management, and updated in the same change as the code, is what lets that person work safely. A diagram that was correct in month four and wrong in month eight is worse than none, because it is trusted.
TRANSITION: Dissolve.

### Scene 18  ·  17:38 to 18:43  ·  65 sec  ·  ~156 words
VISUAL: [diagram-build] The right half of the figure builds in: User documentation splits into Reference, Procedures and Tutorials. The Reference box expands with "Change a member's tier" and a search box.
MOTION: The three boxes appear on "reference", "procedure" and "tutorial"; the search box lights on "change a member's tier"; the numbered steps appear on "numbered steps".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "reference document" and "procedure document". Say "six a.m.".
NARRATION: User documentation helps people operate the system. Most projects also provide training, but written or recorded material is still needed, because people forget, new staff arrive, and nobody wants to phone for help at six a.m. The trend is toward online help and video, and in that setting two properties matter more than the format. The material must be searchable, and it must be easy to skim. User documentation comes in three types, and each serves a different moment. A reference document is for looking up one function. The reader usually opens it after she has tried and failed. At Pulse that is the help entry for change a member's tier. A procedure document describes how to complete a business task that spans several functions. Close out the day at the front desk is a procedure. It is ordered by task, in numbered steps, and it matches the way work is described in a use case.
TRANSITION: Dissolve.

### Scene 19  ·  18:43 to 19:52  ·  69 sec  ·  ~166 words
VISUAL: [side-by-side] A three-column comparison table: Reference, Procedure, Tutorial, with rows for reader's question, organized by, length and Pulse example. A laminated procedure card photo placeholder sits at the desk.
MOTION: The tutorial column highlights on "the longest of the three"; a stopwatch shows thirty seconds on "thirty seconds between check-ins"; the card photo fades in on "one-page procedure card".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "first shift on the check-in console".
NARRATION: The third type is the tutorial. A tutorial teaches a person how to use a major component of the system, and it is the longest of the three, because it is meant to be read in order, with practice. At Pulse, your first shift on the check-in console is a tutorial. These three are not interchangeable. A long tutorial makes a poor reference, because the associate with thirty seconds between check-ins cannot dig through it. A bare reference entry makes a poor first-day introduction, because it assumes she already knows what she is looking for. The front-desk team, with its high turnover, needs all three. And often the most valuable single item is a one-page procedure card at the desk, which costs little and is read many times. Notice what the three types have in common. Each is organized around the reader's question, not around the structure of the software. A help page that mirrors the class diagram is easy to write and hard to use.
TRANSITION: Dissolve.

### Scene 20  ·  19:52 to 21:05  ·  73 sec  ·  ~176 words
VISUAL: [diagram-build] A documentation structure builds: a band of Topics above a band of Navigation controls. Three topic sources feed in: interface commands, use-case tasks, glossary terms. A help button appears next to the Join waitlist button on a wireframe.
MOTION: The two bands appear on "topics" and "navigation controls"; the three sources feed in on "commands and menus", "how to perform each set of tasks" and "definitions"; the help button appears on "help button on the screen itself".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "Waitlisted" as the status word and "on hold" as the wrong word, shown struck through.
NARRATION: Now, how do you structure a documentation set? It has two parts. The topics are the material the reader wants. The navigation controls are the ways the reader finds and reaches a topic: a contents page, an index, a search box, links between related topics, and a help button on the screen itself. Excellent content with poor navigation is useless. Build the structure from the same models as the system. Start with a realistic scenario for each reader, such as a new associate, a manager reviewing the week, or a coordinator with a broken treadmill. Then gather three kinds of topic material. The commands and menus of the interface, from the interface design. How to perform each set of tasks, from the use cases. And definitions of important terms, from the glossary. Use the same words as the interface. If the screen says Waitlisted, the help must not say on hold. Finally, test it. Documentation testing means someone follows every procedure exactly as written. A step that names a button renamed during construction is a defect.
TRANSITION: Dissolve.

### Scene 21  ·  21:05 to 21:24  ·  20 sec  ·  ~48 words
VISUAL: [slide] Recap card: "Documentation is built throughout", "System: for builders and maintainers", "User: reference, procedure, tutorial", "Topics plus navigation controls".
MOTION: Lines build on "built throughout", "maintainers", "reader's question" and "navigation".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond standard terms.
ROLE: recap
NARRATION: To recap: documentation is built throughout the project. System documentation serves programmers and analysts and must be kept current. User documentation comes as reference, procedure and tutorial, chosen by the reader's question. A documentation set needs topics and navigation controls, and it is tested like any other deliverable.
TRANSITION: Dissolve.

## SEGMENT 6 [pause]: Pause and try: which kind of documentation does each reader need?
### Scene 22  ·  21:24 to 23:56  ·  151 sec  ·  ~76 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card with three reader portraits: a part-time associate who failed twice to change a tier, a new hire on her first shift, a manager closing out the day. A countdown ring sits at the bottom.
MOTION: The three portraits appear on "three Pulse Fitness readers"; the ring fills across the pause on "one hundred twenty seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Say "user documentation".
NARRATION: Pause the video and try this. Three Pulse Fitness readers need help. One is a part-time associate who tried twice to change a member's tier and failed. One is a new hire on her first shift. One is a manager who must close out the day and wants every step in order. Name the type of user documentation for each, and one navigation control that would help her find it. You have one hundred twenty seconds.
PAUSE: 120
QUESTION: Three readers: (1) an associate who tried twice to change a member's tier and failed, (2) a new hire on her first shift, (3) a manager closing out the day who wants every step in order. For each, name the type of user documentation (reference, procedure or tutorial) and one navigation control that would help her find it.
REVEAL: (1) Reference entry for changing a tier; best control: a search box. (2) Tutorial, your first shift on the check-in console; best control: a contents page that shows the order. (3) Procedure, close out the day, numbered and ordered by task; best control: a help button on the end-of-day screen, or a task-oriented contents page. The reader's question decides: looking up, learning, or finishing a task.
TRANSITION: Dissolve.

### Scene 23  ·  23:56 to 25:04  ·  68 sec  ·  ~165 words
VISUAL: [side-by-side] The three portraits return, each now paired with a documentation type and a navigation control, with the reader's question printed beneath.
MOTION: Each pairing locks in on "reference document", "tutorial" and "procedure"; the search box, contents page and help button light on "search box", "contents page" and "help button".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "reference entry".
NARRATION: Here is the answer. The associate who tried and failed needs a reference document, a short entry on changing a tier. A search box is the best control for her, because she arrives with words in her head, change tier, and wants the entry at once. The new hire needs a tutorial, your first shift on the console, read in order and practiced on test data. Her best control is a contents page that shows the order and lets her see how far she has come. The manager closing out the day needs a procedure, numbered and ordered by task. The best control is a help button on the end-of-day screen that opens the procedure directly. If you matched them differently, check the reader's question again. Is she looking something up, learning, or finishing a task? That one question picks the type nearly every time. We will use the same style of reasoning on tests, where the question you ask picks the type of test.
TRANSITION: Dissolve.

## SEGMENT 7 [content]: Testing: purpose, levels and the test pyramid
### Scene 24  ·  25:04 to 26:12  ·  68 sec  ·  ~164 words
VISUAL: [slide] Title "What testing is for". A green dashboard reading 100 percent passed is crossed out. Beneath it a two-column strip: Expected result (written first) and Observed result.
MOTION: The green dashboard is crossed out on "all tests passed, so there are no bugs"; the strip builds on "expected result"; the word "observation" stamps on "an observation".
AVATAR: Full-screen presenter, serious and clear.
CAPTION NOTES: Say "test case" as two words.
NARRATION: Now we come to testing, and we start with what testing is for. Testing does not demonstrate that a system is free of errors. A finite number of tests cannot prove that a system with a nearly infinite range of inputs is flawless. A team that says, all tests passed, so there are no bugs, is claiming more than its evidence supports. Testing exists to expose gaps between how the system behaves and how it should behave. A good tester hunts for the case that breaks the system, not the case that flatters it. And where does should do come from? From specific places: the functional requirements and use cases, the nonfunctional requirements, the models and the contracts. A test case compares an expected result, written down before the test runs, with the observed result. A test with no predetermined expected result is not a test. It is an observation. Keep that in mind, because it comes back when we write the test plan.
TRANSITION: Dissolve.

### Scene 25  ·  26:12 to 27:22  ·  70 sec  ·  ~170 words
VISUAL: [side-by-side] Four panels, Inheritance, Encapsulation, Polymorphism, State, each with a small Pulse sketch: StaffMember with two subclasses, a sealed box, one message arriving at two classes, and a Booking with two statuses.
MOTION: Panels build on "inheritance", "encapsulation", "polymorphism" and "state"; the sealed box locks on "keeps its data private"; two different results appear on "different states".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "StaffMember", "Instructor" and "PersonalTrainer" as class names.
NARRATION: Testing is harder in object-oriented development than in older styles, because the features that make a design flexible also hide defects. Take four. Inheritance first. Instructor and PersonalTrainer inherit from StaffMember. A method that works for StaffMember may misbehave once a subclass overrides something nearby or adds a field, so inherited behavior must be retested in each subclass. Second, encapsulation. An object keeps its data private, so a tester cannot just look at an attribute to check a result. She must ask through the object's public operations, and a defect can hide in the private part. Third, polymorphism. The same message can run different code depending on the receiving object's actual class, chosen at run time, so one test per message name is not enough. Fourth, state. The same message to the same object gives different results in different states. Cancel on a Booking works when it is Confirmed before class start and must be rejected when it is Completed. So a test has to set up the state first.
TRANSITION: Dissolve.

### Scene 26  ·  27:22 to 28:33  ·  71 sec  ·  ~171 words
VISUAL: [diagram-build] The figure w14a-test-pyramid builds from the base: Unit, Integration, System, Acceptance. The right-hand panels appear beside each band. Two arrows show tests more numerous toward the base, costlier toward the top.
MOTION: The bands stack up on "the wide base", "fewer integration tests", "fewer system tests" and "a small number of acceptance tests"; the arrows draw on "fast, cheap and precise"; an upside-down copy flashes on "clicking through the whole system".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "test pyramid" as two words. Say "heuristic" slowly.
NARRATION: Testing runs in four stages, each with a different scope and a different source of expected results. Unit testing checks one class or method alone. Integration testing checks that the pieces work together. System testing checks the whole assembled system against the original requirements. Acceptance testing lets the users decide whether they accept the system. A common way to picture a healthy test suite is the test pyramid. The wide base is many unit tests, which are fast, cheap and precise about where a failure lives. Above them sit fewer integration tests, then fewer system tests, and at the top a small number of acceptance tests, which are slow, expensive and broad. Two cautions. The pyramid is a heuristic from practice, not a rule from the textbook. And it describes how many tests, not how important they are. The pyramid warns against one failure: a project that tests everything at the top, by clicking through the whole system, gets slow tests that say something is wrong and almost never say where.
TRANSITION: Dissolve.

### Scene 27  ·  28:33 to 29:42  ·  69 sec  ·  ~167 words
VISUAL: [flow-animation] Two Pulse classes, BookingService and NotificationService, exchange a status string. The first sends CheckedIn, the second reads Checked-In and rejects it. Unit-test boxes around each class stay green; an integration box turns red.
MOTION: The string travels between classes on "put the two together"; the unit boxes stay green on "consistent with itself"; the driver and stub icons appear on "a driver" and "a stub".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "driver" and "stub". Say "checkCapacity" as one word with capital C.
NARRATION: Why do we need all four levels? Because each one can see defects that the others cannot see cheaply. Return to the bug from the cold open. The booking service wrote CheckedIn and the notification code wrote Checked, hyphen, In. Each class was consistent with itself, so no unit test could fail. Only a test that put the two together could notice. Going the other way, a system test can show that something is wrong but cannot cheaply say where. So the useful question is never which level is best. It is which level can see this kind of defect most cheaply. To test a unit alone, you must surround it. A driver is a small piece of code that calls the unit with chosen inputs. A stub is a stand-in for something the unit calls. To test checkCapacity on ClassSession, a driver creates a session with capacity twenty and calls the operation, and a stub supplies a fake list of bookings, so no database is needed.
TRANSITION: Dissolve.

### Scene 28  ·  29:42 to 30:50  ·  67 sec  ·  ~163 words
VISUAL: [chart] A number line from zero to twenty-five with the capacity boundary at twenty. Test points at zero, nineteen, twenty and twenty-one are marked. A ten is shown greyed out with the note "passes for almost any code".
MOTION: Partitions shade on "fewer than twenty booked" and "exactly twenty"; the four test points drop on "zero, nineteen, twenty and twenty-one"; the grey ten appears on "a test at ten".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand CRC as "Class-Responsibility-Collaborator cards, called CRC cards". Say "black-box" with a hyphen.
NARRATION: Unit testing has two styles. Black-box testing treats the unit as a closed box with inputs and outputs. The tester knows only the specification: what the class promises, what it requires, and what it returns. The test plan comes from the Class-Responsibility-Collaborator cards, called CRC cards, the class diagram and the contracts. Two techniques make it systematic. Equivalence partitioning groups inputs that should behave alike and tests one from each group. Boundary-value analysis tests at the edges between groups, because defects cluster there. Work an example. ClassSession checkCapacity, with a capacity of twenty. The partitions are fewer than twenty booked, so a seat is available, and exactly twenty booked, so the class is full, with more than twenty as an invalid state. The boundaries are nineteen and twenty. A good black-box set therefore tests zero, nineteen, twenty and twenty-one bookings. A test at ten would pass for almost any implementation and teach you very little. Notice that the tester never opened the code.
TRANSITION: Dissolve.

### Scene 29  ·  30:50 to 32:04  ·  74 sec  ·  ~179 words
VISUAL: [screen-recording] A code listing of the cancel method in plain pseudocode, with four path markers lighting one at a time: Confirmed before start, Confirmed at or after start, Waitlisted, any other status.
MOTION: The first path lights on "Confirmed, then if the time"; the boundary comparison highlights on "at or after the class start"; the last branch lights on "five different statuses".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say the method as "cancel" and the symbol as "at or after". Do not read punctuation aloud.
NARRATION: White-box testing looks inside. The tester reads the code or the method specification and designs cases so that the internal structure is exercised. It is used when complexity is high. The usual goal is coverage: every statement run at least once, every decision taken in both directions. Take a cancel method. If the booking is Confirmed, then if the time is at or after the class start, reject; otherwise set the status to Cancelled and release the seat. Else if it is Waitlisted, set Cancelled. Else reject, saying you cannot cancel from this status. A black-box tester working from the state machine writes the two legal cancellations. A white-box tester notices three more things. The Confirmed branch has an inner decision, so both outcomes need a test. The comparison rejects a cancellation exactly at start time, which agrees with the guard before class start, but is worth confirming. And the last branch catches five different statuses with one line, so a later edit could change one of them alone. Together the two styles give a fuller picture than either.
TRANSITION: Dissolve.

### Scene 30  ·  32:04 to 32:26  ·  22 sec  ·  ~54 words
VISUAL: [slide] Recap card: "Testing finds differences", "Four stages, one pyramid", "Black box: spec. White box: code."
MOTION: Lines build on "differences", "pyramid" and "white box".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond standard terms.
ROLE: recap
NARRATION: To recap: testing exists to uncover differences between what the system does and what it should do. Object-oriented features make that harder. The four stages form a pyramid, and each stage sees defects the others cannot see cheaply. At the unit level, black-box tests come from the specification and white-box tests from the code.
TRANSITION: Dissolve.

## SEGMENT 8 [content]: Integration, system and acceptance testing
### Scene 31  ·  32:26 to 33:36  ·  70 sec  ·  ~168 words
VISUAL: [side-by-side] A four-row table builds: User interface test, Use case test, Interaction test, System interface test, with columns for what the tester does and where the plan comes from. The first two rows are highlighted.
MOTION: The first row highlights on "user interface test"; the console menu items Roster, Walk-in and Personal training sessions tick on "every menu item"; the second row highlights on "use case test".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Dennis, Wixom and Tegarden". Say "Check In at Front Desk" as the use case name.
NARRATION: Once classes pass their unit tests, integration testing checks that they work together. This is where interface mismatches appear: two classes that are each correct disagree about a status name, a time zone or the order of arguments. The textbook by Dennis, Wixom and Tegarden describes four kinds. The first is the user interface test. The tester moves through every menu item, screen and control, top-down or bottom-up, using the interface design as the plan. At Pulse, that means Roster, Walk-in and personal training sessions on the check-in console, and at each Booking state checking that the Check in button is enabled only on a Confirmed row. The second is the use case test. The tester walks each use case, the main flow and every alternate flow. For Check In at Front Desk, that includes the alternate flow in which the membership is frozen. A use case test is usually combined with the interface test, because an interface test alone does not cover every path through the system.
TRANSITION: Dissolve.

### Scene 32  ·  33:36 to 34:46  ·  71 sec  ·  ~171 words
VISUAL: [flow-animation] A stub chain of five boxes. Real classes replace stubs one at a time from the left, and a results checkmark lights after each swap. Below, a payment gateway node receives four messages: approved, declined, timeout, repeated.
MOTION: Stubs swap for real classes on "one real class at a time"; the checkmarks light on "known-good test data"; the four messages fire on "approved, declined, timeout and a repeated message".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "interaction test" and "system interface test". Say "N four" for requirement N4.
NARRATION: The third kind is the interaction test, drawn from the class and sequence diagrams. It is how you integrate systems that do a lot of data processing. The whole system begins as a set of stubs. You add one real class at a time, compare its results with known-good test data, and rerun every earlier test. When a class passes, you add the next. The reward is precision: when a test fails, the newest class is the prime suspect. The fourth kind is the system interface test, which checks the exchange of data with other systems, and it is the one teams underinvest in. Data exchanged with another system is often automated and unmonitored, so nobody notices when it breaks. PBMS depends on a payment gateway and a notification provider. Each exchange needs cases for approved, declined, timeout and a repeated message, using the gateway's test mode, so no real card is touched. And requirement N four from lecture thirteen B, no card numbers stored in PBMS, is verified here too.
TRANSITION: Dissolve.

### Scene 33  ·  34:46 to 35:56  ·  70 sec  ·  ~169 words
VISUAL: [slide] A five-row table builds: Requirements, Usability, Security, Performance, Documentation. The Requirements and Documentation rows are highlighted. A tester icon types a letter into a number field.
MOTION: The first row highlights on "requirements test"; the letter appears in the number field on "a letter where a number belongs"; the regression arrow loops on "regression testing".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "regression testing" as two words. Say "documentation test".
NARRATION: Integration passes. Now system testing checks the finished system against the business requirements, and it comes in five types. The first is the requirements test. Does each business requirement hold, and did the changes made after integration testing create new errors? Rerunning earlier tests after a change is called regression testing, and it is a discipline, not a one-off. Requirements testing has one habit worth copying: testers pretend to be uninformed users and do improper things, such as typing a letter where a number belongs, to confirm that the system rejects invalid actions. The fifth type, documentation testing, is the one that surprises students. A tester follows every procedure and every tutorial exactly as written and tries every example. It is the cheapest way to find that the help page still mentions a button that was renamed three weeks ago. The plan source is the documentation itself: the help system, the procedures and the tutorials. In between sit three types that are chosen when the situation calls for them.
TRANSITION: Dissolve.

### Scene 34  ·  35:56 to 37:00  ·  63 sec  ·  ~153 words
VISUAL: [chart] A timeline of one weekday at the Riverside studio with check-in counts rising sharply at six a.m. A target line reads ninety-five percent within two seconds. Beside it, three cards: Usability, Security, Performance.
MOTION: The three cards appear on "usability, security and performance"; the rush spike builds on "the six a.m. rush"; the target line draws on "ninety-five percent of check-ins".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "N seven" and "N one". Say "ninety-five percent" and "two seconds".
NARRATION: Those three are usability, security and performance. A usability test measures how convenient the system is to use. Pulse's requirement N seven, that a new associate checks in unaided after a fifteen-minute walkthrough, is a usability test waiting to be written. A security test examines disaster recovery and unauthorized access. It is a specialized skill, usually carried out by an infrastructure analyst, and for an important system, a professional firm. A performance test generates high volumes of transactions, usually with special-purpose tools, to see how the system behaves under load. Pulse should test beyond its average. A weekday brings about one hundred eighty check-ins per studio, but they are not spread evenly. The six a.m. rush squeezes many of them into a few minutes, and requirement N one, ninety-five percent of check-ins within two seconds, has to hold then. Performance and security tests are chosen when the load or the stakes are high.
TRANSITION: Dissolve.

### Scene 35  ·  37:00 to 38:07  ·  67 sec  ·  ~163 words
VISUAL: [side-by-side] Left: Alpha, internal users, test data, scripted Friday at Riverside. Right: Beta, real users, real data, one studio for a defined period, no formal plan. A sign-off checklist sits below with an example acceptance criterion.
MOTION: The left card builds on "alpha testing"; the right card on "beta testing"; the criterion line appears on "agree on acceptance criteria before testing begins".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "alpha" and "beta" lower case. Say "week fifteen" for the conversion preview.
NARRATION: The last stage is acceptance testing. This is the users' decision. The sponsor and the people who will use the system confirm that it solves the problem it was chartered to solve, usually by repeating earlier tests, now run by the users themselves. There are two forms. Alpha testing is performed by internal users on test data. At Pulse, that might be two front-desk associates and a studio manager working through a scripted Friday at Riverside. Beta testing is performed by real users on real data, who watch the system closely for errors and for useful improvements. At Pulse, that might be one studio running the new system for a defined period. Beta testing usually has no formal test plan, because its value lies in discovering what the plan did not foresee. One rule applies to both: agree on acceptance criteria before testing begins. The sponsor is happy cannot be audited. The front-desk team completes the Friday full-class script with no workaround can.
TRANSITION: Dissolve.

### Scene 36  ·  38:07 to 39:15  ·  68 sec  ·  ~164 words
VISUAL: [screen-recording] The test-type finder widget on the lecture page. First tab, Name that test: a scenario about Check In at Front Desk, the stage buttons, then the type buttons. Then the second tab, Cover a feature: waitlist promotion with the pyramid and the four-row table.
MOTION: The stage buttons light on "how much of the system is involved"; the use case test button is chosen on "the use case test"; the second tab opens on "Cover a feature"; the four-row table fills on "four tests, one per level".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Name the widget "test-type finder". Say "Name that test" and "Cover a feature" as the tab names.
NARRATION: Thirteen types is a lot to carry, so let us practice recognizing them. On screen is the test-type finder from the lecture page. The first tab, Name that test, shows a Pulse Fitness scenario. You pick the stage first, then the type within it. Watch how I think. A tester follows the main flow and the frozen-membership alternate flow of Check In at Front Desk. How much of the system is involved? A whole use case, several parts together. So that is integration. Who runs it? The project team. What is the plan drawn from? The use cases. So the type is the use case test. Those three questions, how much, who, and which model, settle most scenarios in seconds. Now the second tab, Cover a feature. I pick waitlist promotion, and the pyramid shows four tests, one per level, each with a defect that only that level finds cheaply. Try it with two features on your own. Notice that no level is redundant.
TRANSITION: Dissolve.

### Scene 37  ·  39:15 to 39:38  ·  23 sec  ·  ~56 words
VISUAL: [slide] Recap card: "Integration: interface, use case, interaction, system interface", "System: requirements, usability, security, performance, documentation", "Acceptance: alpha, beta".
MOTION: Lines build on "integration", "system" and "acceptance".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond standard terms.
ROLE: recap
NARRATION: To recap: integration testing has four types, system testing has five, and acceptance testing has two, alpha with internal users on test data and beta with real users on real data. Ask how much of the system is involved, who runs the test, and which model the plan comes from, and the type nearly picks itself.
TRANSITION: Dissolve.

## SEGMENT 9 [pause]: Pause and try: name the stage and the type
### Scene 38  ·  39:38 to 42:07  ·  149 sec  ·  ~71 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card with three Pulse Fitness situations, numbered one to three, and a countdown ring: the Saturday six a.m. rush, a notification message format change, a new associate confused by the label Waitlisted.
MOTION: The three situations appear on "three situations"; the ring fills across the pause on "one hundred twenty seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Say "Waitlisted" as the status word.
NARRATION: Pause the video and try this. Three situations at Pulse Fitness. One, the sponsor asks whether the system will survive the six a.m. Saturday rush. Two, the notification provider announces a change to its message format. Three, a new associate says the label Waitlisted confuses her. For each, name the stage, the type of test, and the model or source its plan would come from. You have one hundred twenty seconds.
PAUSE: 120
QUESTION: Name the stage, the test type and the plan source for each: (1) the sponsor asks whether PBMS will survive the Saturday 6 a.m. rush; (2) the notification provider announces a change to its message format; (3) a new associate says the label Waitlisted confuses her.
REVEAL: (1) Performance test, system stage; plan from the performance requirement (N1) and the system proposal. (2) System interface test, integration stage; plan from the use-case and deployment diagrams; rerun earlier tests as regression. (3) Usability finding, system stage; plan from the interface design and use cases; beta testing would also surface it; fix the wording in the interface and the help, then run a documentation test.
TRANSITION: Dissolve.

### Scene 39  ·  42:07 to 43:20  ·  72 sec  ·  ~175 words
VISUAL: [side-by-side] The three situations return in a table with three columns: stage, type, plan source. Under the third row, a strike-through of the words on hold and the word Waitlisted restored.
MOTION: Row one fills on "performance test"; row two on "system interface test"; row three on "usability finding"; the old label is struck through on "on hold".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "regression" and "documentation test".
NARRATION: Here is the answer. One, the rush. That is a performance test, at the system stage, planned from the performance requirement, N one, and the system proposal. You need a load tool, a realistic peak, and a target such as ninety-five percent within two seconds. Two, the format change. That is a system interface test, at the integration stage, planned from the use-case and deployment diagrams, the ones that show outside systems. And because something changed, rerun your earlier tests, which is regression. Three, the confusing label. That is a usability finding. It belongs at the system stage, planned from the interface design and use cases, and it is also exactly what beta testing exists to surface. The fix goes in the interface wording and the help text, the same way the status names do, and then the documentation test confirms that the help no longer says on hold. Notice how each answer began with a different question. How many users at once? What changed outside? Who is confused? That is the finder in action.
TRANSITION: Dissolve.

## SEGMENT 10 [content]: Security in testing and the test plan template
### Scene 40  ·  43:20 to 44:28  ·  68 sec  ·  ~165 words
VISUAL: [slide] Title "Secure by design". A timeline shows security as a thin coat added at the end, crossed out, versus a thread running through every stage. N five appears as a card: lost tablet, encrypted roster, one test attached.
MOTION: The thin coat is crossed out on "examining a finished system for holes"; the thread draws through the stages on "incorporate security"; the three family chips appear on "administrative", "technical" and "physical".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "N five". Say "secure by design" as three words.
NARRATION: Now security. The principle is secure by design: incorporate security into the design and development, rather than examining a finished system for holes. Late security is costlier and incomplete, because later changes can undo earlier protections. Requirement N five from lecture thirteen B says that a lost tablet exposes at most that day's roster, and that the roster is encrypted. That is a design decision with a test attached to it. Notice the habit this builds: if you could not test it, it was a wish. Every nonfunctional requirement should leave lecture thirteen B with a measure, and every measure should leave construction with a test. And to test security you need vocabulary for the controls themselves. Controls come in three families, and a complete plan uses all three. The first family is administrative: policies, procedures and training. The second is technical: software and hardware mechanisms. The third is physical: controls on places and devices. Let us give each a Pulse example and a test.
TRANSITION: Dissolve.

### Scene 41  ·  44:28 to 45:34  ·  66 sec  ·  ~159 words
VISUAL: [side-by-side] A three-row table builds: Administrative, Technical, Physical, each with a Pulse example and a test. A tablet in a locked dock photo placeholder sits beside the third row.
MOTION: Row one builds on "removing an associate's access"; row two on "role-based access, encryption"; row three on "locked docks after hours"; a chain link icon joins the rows on "different families, different tests, one plan".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "role-based access" and "remote wipe".
NARRATION: Administrative controls at Pulse include removing an associate's access on the day she leaves, and training staff to lock their tablets. A test is to compare the leaver list with the list of active accounts, and to run a short drill. Technical controls include role-based access, encryption of the cached roster, lockout after repeated wrong sign-ins, and remote wipe. Tests are to try every role against every use case, inspect the stored cache to confirm it is unreadable, and attempt repeated wrong passwords. Physical controls include tablets kept in locked docks after hours, and controlled access to any room where local equipment sits. A test is to walk the studio after closing and check the docks. Notice that the families depend on each other. A strong technical control is undone if a policy lets a departed employee keep a login. And a locked dock is wasted if the tablet's roster is stored unencrypted. Different families, different tests, one plan.
TRANSITION: Dissolve.

### Scene 42  ·  45:34 to 46:44  ·  70 sec  ·  ~170 words
VISUAL: [chart] A permission grid: roles down the side, Member, Front-Desk Associate, Instructor, Studio Manager, Equipment Coordinator; use cases across the top. Cells show Allowed or Forbidden, with two Forbidden cells highlighted and one empty cell flagged.
MOTION: The rows fill on "for each role"; two forbidden cells highlight on "open another member's bookings" and "cross-studio utilization report"; the empty cell is flagged on "a plan with gaps".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "negative tests". Say "Studio Manager" and "Equipment Coordinator" as role names.
NARRATION: Security testing does three kinds of work. The first is authorization and access control. For each role, Member, Front-Desk Associate, Instructor, Studio Manager and Equipment Coordinator, list what the role may do and what it may not, and test both halves. The forbidden half is where defects hide. A member must not be able to open another member's bookings by changing a number in a web address. A front-desk associate must not be able to generate the cross-studio utilization report. Tests of this kind are called negative tests. They are the security cousin of the tester who types a letter into a number field. A useful way to build them is a grid with the roles down the side and the use cases across the top, with allowed or forbidden in every cell. A grid with empty cells is a plan with gaps. And because the Booking state machine is also about what is not allowed, the same attitude applies there: try the illegal transition, and expect a clean refusal.
TRANSITION: Dissolve.

### Scene 43  ·  46:44 to 47:51  ·  67 sec  ·  ~161 words
VISUAL: [slide] Three cards: Authentication and data, Disaster recovery, Two cautions. The first lists lockout, encrypted channel, encrypted cache, clean logs; the second lists promote the standby, restore from backup, remote wipe a test tablet.
MOTION: The first card builds on "repeated wrong sign-ins"; the second on "promote the standby database"; the caution card flips in on "use synthetic data".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "synthetic data" and "at rest". Say "N four".
NARRATION: The second kind of work covers authentication and the protection of data. Verify that repeated wrong sign-ins lock the account. Verify that data in transit travels over an encrypted channel, that the cached roster on the tablet is encrypted at rest, and that nothing sensitive is written to logs. Search the database, the cache and the logs for card-number patterns, to confirm requirement N four. The third kind is disaster recovery. Promote the standby database, restore from a backup, and send the remote wipe to a test tablet. A backup that has never been restored is an unproven claim. Two cautions. First, use synthetic data in alpha testing, not copies of real member records, because test environments are usually less protected than production. Second, for an important system, hire expertise. A professional firm can attempt to break in, and a team that built the system is badly placed to do that, for the same reason you cannot proofread your own essay.
TRANSITION: Dissolve.

### Scene 44  ·  47:51 to 49:12  ·  81 sec  ·  ~195 words
VISUAL: [slide] The test plan template builds in two parts: a front part with seven lines, and a test case card with ten fields. The Traces to and Expected fields are highlighted. A bad example, works correctly, is crossed out beside a good one.
MOTION: The front part builds on "scope, the stages and types"; the case card builds on "an identifier, a title"; the two highlights land on "traces to" and "expected result"; the bad example is struck on "works correctly".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "lecture fourteen B". Say "traces to" and "expected result" as field names.
NARRATION: Last piece: the test plan template. A test plan records what will be tested, how, by whom and with what. The full workshop on writing and managing one belongs to lecture fourteen B, so here we look only at the shape. The front part states the scope, the stages and types in use, the environment and the test data, the roles and schedule, the entry and exit criteria, and the risks. Then comes a table of test cases, and each case has a fixed set of fields: an identifier, a title, what it traces to, the stage and type, preconditions, steps, the expected result, the actual result, and a pass or fail with the tester and date. Two fields carry most of the value. Traces to links the case to a requirement, a use case flow, a contract or a model element. A requirement with no test has not been checked, and a test with no requirement may not matter. Expected result must be written before the run, precisely enough that two testers agree on pass or fail. Works correctly is not an expected result. Status is Confirmed and seats left is one lower is.
TRANSITION: Dissolve.

### Scene 45  ·  49:12 to 49:37  ·  26 sec  ·  ~62 words
VISUAL: [slide] Recap card: "Design security in", "Administrative, technical, physical", "Test the forbidden", "Plan cases trace to models".
MOTION: Lines build on "design", "three families", "forbidden" and "trace".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond standard terms.
ROLE: recap
NARRATION: To recap: design security in and attach a test to each requirement. Use administrative, technical and physical controls, and test the forbidden actions as well as the permitted ones. Cover authorization, authentication and data protection, and disaster recovery, with synthetic data. And a test plan is a scope plus cases whose fields trace to the models and state an exact expected result.
TRANSITION: Dissolve.

## SEGMENT 11 [example]: Pulse Fitness worked example: test waitlist promotion at every level
### Scene 46  ·  49:37 to 50:44  ·  67 sec  ·  ~162 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard returns. A new column headed Waitlist promotion lists F R zero two and F R zero three, the Join Waitlist extend relationship, and three Booking transitions drawn as a small state strip.
MOTION: The requirement tags appear on "F R zero two"; the extend arrow draws on "extends Book a Class"; the three transitions light one at a time on "Requested to Waitlisted", "Waitlisted to Confirmed" and "Waitlisted to Cancelled".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "F R zero two" for FR-02. Say "capacity checked" and "spot opened" as the event names.
NARRATION: Let us put everything to work on one feature: waitlist promotion at Pulse Fitness. A member joins the waitlist for a full class, and when a confirmed member cancels, the next person is promoted. Pulse runs about forty classes a week per studio, with a typical capacity of twenty. Any counts of tests that I mention are illustrative assumptions for the exercise. Step one, trace the feature to the models. In the requirements it is F R zero two, waitlist when full, and F R zero three, automatic promotion. In the use-case model, Join Waitlist extends Book a Class at the extension point, class is full. In the Booking state machine, three transitions matter. Requested to Waitlisted on capacity checked, when the class is full. Waitlisted to Confirmed on spot opened, when the member is next in line. And Waitlisted to Cancelled when the member cancels. Every test we write will point at one of those. That is traceability doing real work.
TRANSITION: Dissolve.

### Scene 47  ·  50:44 to 51:50  ·  65 sec  ·  ~158 words
VISUAL: [slide] A five-row test table builds: TC-U1 to TC-U5 with setup, action and expected result. TC-U1 and TC-U2 are marked as the boundary pair; TC-U5 is marked as the illegal transition.
MOTION: Rows appear one by one on "test one" through "test five"; the boundary bracket joins the first two on "nineteen booked and twenty booked"; the red flag lands on "the illegal transition".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "T C U one" through "T C U five" if needed. Say "Completed" as a status word.
NARRATION: Step two, black-box unit tests, straight from the state machine and the Booking contract. Test one: a Requested booking, a session with one seat left, capacity checked, expected status Confirmed. Test two: a Requested booking, a session with no seats left, capacity checked, expected status Waitlisted. Those two are the boundary pair, nineteen booked and twenty booked in a twenty-seat class. Test three: a Waitlisted booking that is next in line, spot opened, expected Confirmed. Test four: a Waitlisted booking that is not next in line, spot opened, expected to stay Waitlisted, which checks the guard from the other side. Test five: a Completed booking receives member cancels, expected rejection with the status still Completed. That one is the illegal transition, and it is the test that catches the most dangerous bugs. Notice that every expected result is exact. Not works. Confirmed. Not handled. Rejected, and status unchanged. Five tests, and not one of them needed the code.
TRANSITION: Dissolve.

### Scene 48  ·  51:50 to 52:57  ·  67 sec  ·  ~162 words
VISUAL: [screen-recording] The cancel pseudocode returns with four path markers. A sticky note asks, at exactly the start time? An analyst card answers with the guard, before class start, and the word Rejected.
MOTION: The four paths light on "four paths"; the boundary case drops in on "exact start time"; the analyst card lands on "keeping the models alive".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "before class start" as the guard text. Say "fourth job".
NARRATION: Step three, white-box tests on the cancel method we read earlier. Reading the code gives four paths: Confirmed before the start, Confirmed at or after the start, Waitlisted, and any other status. The tester writes a case for each path, adds one at the exact start time to probe the boundary, and tries at least one of the other statuses, perhaps CheckedIn. Then comes a good moment for the analyst. The tester asks whether a cancellation exactly at the start time should be allowed. The analyst does not guess. She reads the guard in the state machine, before class start, and rules that it is not allowed. That ruling is a model fact, so it goes into the change record and into the unit test. This is the fourth job of the analyst in action: keeping the models alive during construction. A white-box test found a question that the black-box tests would never have asked, and the answer lived in a model.
TRANSITION: Dissolve.

### Scene 49  ·  52:57 to 54:00  ·  63 sec  ·  ~152 words
VISUAL: [flow-animation] The cancellation sequence animates: Booking cancel, ClassSession releaseSeat, waitlist offers next Booking, Booking confirm, notification sent. Stubs turn into real classes one by one. A notification failure is shown with the booking staying Confirmed.
MOTION: Messages travel on "the Booking cancels itself"; stubs swap on "swap in real classes"; the failure flag appears on "even if the message fails".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "ClassSession" and "releaseSeat". Say "test mode".
NARRATION: Step four, integration tests. First, an interaction test using the cancellation sequence. A Confirmed member cancels, the Booking cancels itself, the ClassSession releases the seat, the waitlist offers it to the next Booking, that Booking confirms, and the notification goes out. We begin with stubs for all of it and swap in real classes one at a time, rerunning after each swap. Second, a use case test: the main flow and alternate flows of Join Waitlist, from a full class to a Waitlisted booking. Third, a system interface test. We send the promotion message to the notification provider's test mode for sent, failed and timed-out replies, and we assert one rule: the booking stays Confirmed even if the message fails. Why that rule? Because the member's seat is a business fact, and the message is only a courtesy. A test that fails when a courtesy fails would be testing the wrong thing.
TRANSITION: Dissolve.

### Scene 50  ·  54:00 to 55:00  ·  61 sec  ·  ~147 words
VISUAL: [chart] A burst of sixty request arrows hits a twenty-seat class. Two outcomes are shown: a correct split of twenty Confirmed and forty Waitlisted, and a faulty split of twenty-one Confirmed. Four small lens icons labelled requirements, performance, security, documentation sit beside it.
MOTION: The sixty arrows fire on "sixty simultaneous requests"; the faulty split flashes on "overbook"; the four lens icons appear on "four types, each looking at the same feature".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "sixty" and "twenty-seat". Say "six a.m.".
NARRATION: Step five, system tests. A requirements test checks that F R zero two and F R zero three hold end to end, across all four studios. A performance test fires sixty simultaneous requests at a twenty-seat class at six a.m. Exactly twenty must be Confirmed, forty must be Waitlisted, and nobody may appear twice. This is the test that only exists at the system level. Two classes that each handle one request correctly can still overbook when two requests arrive in the same instant. No unit test would see it. A security test confirms that a member cannot promote herself, and cannot read another member's waitlist position. And a documentation test follows the help-page entry for joining a waitlist, step by step, on a real build. Four types, each looking at the same feature through a different lens, and each finding a defect the others would miss.
TRANSITION: Dissolve.

### Scene 51  ·  55:00 to 56:00  ·  60 sec  ·  ~144 words
VISUAL: [timeline] A short timeline: alpha at Riverside on test data, then beta at Riverside with real members, then the exit criteria sign-off. Below, a documents strip: sequence diagram and runbook note for system documentation; reference, procedure and tutorial lines for user documentation.
MOTION: Alpha and beta markers drop on "for alpha" and "for beta"; the documents strip builds on "step seven, the documents"; the sign-off stamp lands on "exit criteria agreed with the sponsor".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "scripted Friday cycling class". Say "runbook note".
NARRATION: Step six, acceptance. For alpha, two front-desk associates and a studio manager run a scripted Friday cycling class on test data at Riverside. The class is full, a member cancels, and someone is promoted. They judge the roster and the messages by how the desk actually talks to members. For beta, Riverside runs the feature with real members for a defined period, under close watch. Step seven, the documents. The system documentation gains the cancellation sequence diagram and a runbook note about retrying a failed notification. The user documentation gains a reference entry, join a waitlist, a procedure, a member says she was promoted but never heard, and a few lines in the first-shift tutorial. Each type answers a different reader. And the plan's front part records the environment, synthetic data in alpha, and the exit criteria agreed with the sponsor before testing began.
TRANSITION: Dissolve.

### Scene 52  ·  56:00 to 57:05  ·  65 sec  ·  ~157 words
VISUAL: [chart] Two bar charts side by side. Left, a pyramid plan: forty unit, twelve integration, six system, three acceptance. Right, an upside-down plan: three unit and forty screen-clicking tests. A budget tag reads twenty-five thousand dollars for testing and quality assurance.
MOTION: The pyramid bars rise on "forty unit tests"; the upside-down bars rise on "forty tests that click through screens"; the budget tag appears on "twenty-five thousand dollars".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Note on screen that the counts are illustrative assumptions. Say "quality assurance".
NARRATION: Finally, the balance. An illustrative count for this feature is forty unit tests, twelve integration tests, six system tests and three acceptance scripts. That is a pyramid. Now imagine the opposite plan: three unit tests and forty tests that click through screens. It would run slowly, fail mysteriously, and when it failed you would not know whether the fault was in the booking rule, the screen or the message. Costs matter too. The case packet budgets twenty-five thousand dollars for testing and quality assurance across the whole project, and a pyramid spends that money where defects are cheapest to find. Carry away the sequence: trace the feature to the models, derive the cheapest tests that can see each kind of defect, then add the documents and the controls that go with the code. On the lecture page you will find the full table, and the in-class activity asks you to repeat this sequence for the equipment module.
TRANSITION: Dissolve.

## SEGMENT 12 [mistakes]: Common mistakes
### Scene 53  ·  57:05 to 57:58  ·  53 sec  ·  ~127 words
VISUAL: [slide] Two mistake cards with red tags: "Passing run equals proof" and "Happy path only", each with a one-line fix.
MOTION: The first card drops on "proof of correctness"; the second on "happy path"; a permission grid with an empty forbidden cell appears on "empty forbidden cell".
AVATAR: Full-screen presenter, direct.
CAPTION NOTES: Say "negative tests".
NARRATION: Five common mistakes. The first is treating a passing test run as proof of correctness. A run that passes means the cases you chose did not find a difference. It says nothing about the cases you did not choose. So choose cases to break the system, include invalid inputs and illegal state changes, and never claim more than the evidence supports. The second is testing only the happy path. A suite that checks that legal Booking transitions succeed, but never tries to cancel a Completed booking, misses exactly the cases that corrupt data. Write the negative tests, and in security testing, test the forbidden actions as thoroughly as the permitted ones. Think back to the permission grid. An empty forbidden cell is a gap, not a pass.
TRANSITION: Cut.

### Scene 54  ·  57:58 to 58:49  ·  52 sec  ·  ~125 words
VISUAL: [slide] Two more mistake cards: "One level is enough" and "Documentation last, or the wrong type", each with a one-line fix. A discussion prompt banner appears at the bottom.
MOTION: The third card drops on "skipping a level"; the fourth on "documentation last"; the banner slides in on "discussion prompt".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "discussion prompt" and "this week".
NARRATION: The third mistake is skipping a level because another seems to cover it. Unit tests alone cannot see that two classes spell a status differently. System tests alone cannot say where a defect lives. Each level catches what the others cannot do cheaply, so keep the shape of the pyramid, and when a defect escapes, ask which level should have caught it. That is exactly this week's discussion prompt. The fourth mistake is writing documentation last, or writing the wrong type. Documentation produced in the final week is rushed and often wrong, and system documentation that is not kept current misleads the next maintainer. Match the type to the reader's question: reference for a lookup, a procedure for a task, a tutorial for a newcomer.
TRANSITION: Cut.

### Scene 55  ·  58:49 to 59:41  ·  52 sec  ·  ~125 words
VISUAL: [slide] The fifth mistake card: "Security as a finishing coat". Then all five cards slide together under a single line: "One activity is never enough".
MOTION: The fifth card drops on "finishing coat"; the five cards gather on "the thread that runs through all five"; the closing sentence fades in on "the difference between what the system does".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "synthetic data".
NARRATION: The fifth mistake is treating security as a finishing coat. Controls added after construction cost more and leave gaps, because later changes can undo earlier protections. Design controls in, assign a test to each, cover all three families, and use synthetic data while you test. There is a thread that runs through all five mistakes. Each one comes from believing that some single activity is enough: one test run, one happy path, one level, one document, one security review at the end. Construction is the opposite. It is many small checks, at many levels, tied to the models. If you remember one sentence from this section, make it this one: testing is there to find where the system's behavior departs from what it should be.
TRANSITION: Dissolve.

## SEGMENT 13 [summary]: Summary and what comes next
### Scene 56  ·  59:41 to 60:39  ·  58 sec  ·  ~141 words
VISUAL: [slide] A one-slide summary with five rows: Construction, Language and culture, Documentation, Testing, Security. Each row has a few words and the matching figure icon.
MOTION: Rows build on "construction", "documentation", "testing" and "security".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "unit, integration, system and acceptance".
NARRATION: Here is the lecture in one pass. Construction builds the software, the documentation and the new operating procedures, with programming and testing tightly coupled and managed under configuration control. The analyst rarely writes the bulk of the code, but assigns work, coordinates parallel streams, manages the schedule and keeps the models true. A language is chosen against criteria, and cultural differences shape how distributed teams communicate. System documentation supports programmers and analysts. User documentation comes as reference, procedure and tutorial, supported by navigation controls and tested like any other deliverable. Testing exists to uncover differences between what the system does and what it should do. It runs as unit, integration, system and acceptance testing, organized as a pyramid with many cheap tests at the base. Security is designed in, covered by administrative, technical and physical controls, and checked with negative tests.
TRANSITION: Cut.

### Scene 57  ·  60:39 to 61:33  ·  53 sec  ·  ~129 words
VISUAL: [slide] Preview card for lecture fourteen B, "Test planning and defect tracking workshop", with a test plan template icon, a defect report icon and a state diagram icon. A banner reads: bring your in-class test cases.
MOTION: The three icons build on "test plan", "defect" and "discovery to closure"; the banner appears on "bring the test cases".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Say "lecture fourteen B". Say "week overview".
NARRATION: Next time is lecture fourteen B, the test planning and defect tracking workshop. You will turn the template from today into a plan you write, and you will practice logging a defect so that someone else can reproduce it, then following it from discovery to closure. Bring the test cases from today's in-class activity, because they become the raw material. The discussion prompt for this week asks you to think of a bug you met as a user and say at which level of testing it should have been caught, and why it slipped through anyway. After this week, the course moves to installation, change management and social informatics. The week overview lists the due dates for any lab or assignment attached to this week. See you next time.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "System construction: programming, documentation and testing", Week 14 Lecture A
- Construction definition: software, documentation, new operating procedures; the write, test, fix loop with version tags
- The four analyst jobs: assign programmers, coordinate activities, manage the schedule, keep the models alive, each with its Pulse Fitness example
- Eight language criteria and the six Hofstede dimensions, with the caution "National averages, not individuals"
- Two kinds of documentation and three kinds of user documentation: reference, procedure, tutorial, with the reader's question for each; topics plus navigation controls
- The test pyramid with the four stages, and the thirteen test types with their plan sources
- The black-box boundary line for capacity twenty (tests at zero, nineteen, twenty and twenty-one) and the four paths of the cancel method
- Security: three control families (administrative, technical, physical) and the role-by-use-case permission grid
- Test plan template: the front part and the ten test case fields, with "Traces to" and "Expected" highlighted
- Worked example steps one to seven for waitlist promotion, and the illustrative counts: forty unit, twelve integration, six system, three acceptance
- Two pause cards: which kind of documentation each reader needs, and name the stage and the type

## ASSETS NEEDED
- Export the three diagrams from the site: w14a-test-sources.svg, w14a-documentation-map.svg and w14a-test-pyramid.svg
- Screen-record the test-type-finder widget: the Name that test tab answering the Check In at Front Desk use case scenario, then the Cover a feature tab with waitlist promotion and one other feature
- Build the running Pulse Fitness whiteboard: the write, test, fix loop with version tags, the waitlist promotion trace, the cancellation sequence and the sixty-request burst against a twenty-seat class
- Animated flows: stubs replaced by real classes one at a time, a status string failing between BookingService and NotificationService, and four messages reaching the payment gateway test mode
- B-roll or illustrations: a front-desk tablet during the six a.m. rush, a laminated procedure card at a desk, a locked tablet dock, a video call with a silent grid of faces

## CHAPTER LIST
- 00:00 Cold open: The build that passed every test
- 01:12 What you will be able to do
- 02:13 Construction and the analyst's role
- 08:09 Choosing a language and working across cultures
- 15:21 Documentation: system and user
- 21:24 Pause and try: which kind of documentation does each reader need?
- 25:04 Testing: purpose, levels and the test pyramid
- 32:26 Integration, system and acceptance testing
- 39:38 Pause and try: name the stage and the type
- 43:20 Security in testing and the test plan template
- 49:37 Pulse Fitness worked example: test waitlist promotion at every level
- 57:05 Common mistakes
- 59:41 Summary and what comes next

