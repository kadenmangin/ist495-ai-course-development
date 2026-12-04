# Week 14 · Lecture A script: System construction: programming, documentation and testing

STATUS: deck-based
WORDS: 7846
RUNTIME: 57:37

## SEGMENT 1 [cold-open]: A tablet, a cancelled booking and a Saturday morning
### Scene 1  ·  00:00 to 01:06  ·  66 sec  ·  ~159 words
VISUAL: [slide] Title card, then a photo placeholder of a front-desk tablet at a studio entrance, then a speech bubble reading "It let me check in a cancelled class".
MOTION: Title builds in on "Pulse Fitness"; the speech bubble pops in on "cancelled class"; a month five to seven bar appears on "construction".
AVATAR: Full-screen presenter for the first two sentences, then picture-in-picture bottom-right. Warm and direct.
CAPTION NOTES: Spell "Pulse Fitness" exactly. Say "lecture fourteen A". Expand PBMS as Pulse Booking and Membership System on first use.
NARRATION: Imagine a Saturday morning in the middle of the project, and a front-desk associate holding a tablet. A member walks up and says she cancelled her nine o'clock class last night, but she wants to take the ten o'clock one instead. The associate taps her name, and the tablet checks her in to the class she cancelled. Nothing blocks it. Nothing warns anyone. That is a hypothetical, but it is the kind of problem that this lecture exists to prevent. The Pulse Booking and Membership System, which everyone calls PBMS, has a state machine that says a cancelled booking can never be checked in. The case packet puts construction and testing in months five to seven, so this is the stretch of the project where models turn into code and somebody has to prove the code obeys them. Today is about how that happens. Who programs, who writes the manuals, and how we test. This is lecture fourteen A.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:06 to 02:05  ·  59 sec  ·  ~143 words
VISUAL: [slide] Five objectives appear one at a time on a clean card, each with a small icon: a clipboard, a manual, a four-level pyramid, a grid of squares, a padlock.
MOTION: Each objective builds in on its number; the pyramid pops in on "levels"; the padlock appears on "security".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Say "CO ten" as course objective ten. Say "Booking state machine" plainly.
NARRATION: By the end of this lecture you should be able to do five things. One, describe what a systems analyst does while programmers write code, and name the criteria for choosing a programming language. Two, tell system documentation from user documentation, and classify a user document as reference, procedures or tutorial. Three, place any described test on its level, unit, integration, system or acceptance, and say what type it is and which model its plan comes from. Four, explain how the Booking state machine produces tests, including the many pairs of state and event that the system must reject. And five, plan security into construction and testing by naming controls and the tests that check them. Next lecture is a workshop on test plans and defect tracking, so today gives you the vocabulary and the map, and the workshop gives you the practice.
TRANSITION: Cut.

## SEGMENT 3 [content]: Construction, and the analyst's job while others program
### Scene 3  ·  02:05 to 03:11  ·  66 sec  ·  ~159 words
VISUAL: [whiteboard] The running Pulse Fitness board begins. Three lanes labeled build, document and test run across a month five to seven bar. A small ClassSpot sunset flag stands at month eight.
MOTION: The three lanes draw on "build", "document" and "test"; the sunset flag drops in on "month eight"; a link appears between build and test on "tightly coupled".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "ClassSpot" exactly. Say "month five to seven".
NARRATION: Start with what construction actually is, because it is wider than writing code. Construction is the part of the project that builds every deliverable. The software, yes. But also the documentation that explains and operates the software, and the new operating procedures the business will follow once the system exists. Think of it as three lanes on a board. Build, document and test. The case packet puts all three in months five to seven, which leaves months seven and eight for installation and conversion, and the ClassSpot sunset sits at month eight and does not move. Of the three lanes, programming and testing are the heaviest, and they are tightly coupled. A program is not finished when it compiles. A program is finished when its tests pass. That sentence will come back several times today, because it changes how you read every status report. A piece of code with no passing tests is not done. It is just typed.
TRANSITION: Dissolve.

### Scene 4  ·  03:11 to 04:14  ·  63 sec  ·  ~152 words
VISUAL: [flow-animation] Two programmers each pull the same file, each fix the same bug in a different way, and a tester's report points to an old build with a question mark.
MOTION: Two arrows pull the file on "same file"; two different fixes appear on "different ways"; the question mark pulses on "which version".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "version control" as two words. Say "build identifier".
NARRATION: Running underneath those three lanes is a quieter workflow called configuration and change management. Its job is to know, at any moment, what the evolving system looks like. Here is the problem it solves. Two programmers notice that waitlist promotion sometimes skips a member. Each fixes it, in a different way, in their own copy of the file. A tester then reports that the bug is still there. Which version did she test? Nobody can say. With version control, every change is recorded, the two fixes collide where everyone can see them, and the team chooses one. With a build identifier stamped on every test run, the tester's report says which build she examined. Add one more habit. Changes to something already agreed, like a requirement or a model, go through one visible list. Then a late request from a studio manager becomes a decision someone makes, not a surprise someone discovers.
TRANSITION: Dissolve.

### Scene 5  ·  04:14 to 05:15  ·  61 sec  ·  ~148 words
VISUAL: [side-by-side] Left: "Analyst" with three icons for people, calendar and meetings. Right: "Programmer" with a code window. A banner reads "Someone must do both jobs."
MOTION: The three analyst icons appear on "assigning", "coordinating" and "managing"; the code window slides in on "write the code".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "systems analyst". Spell "assigning", "coordinating" and "managing".
NARRATION: Now the analyst. On most projects, programmers write the programs, and the textbook describes the analyst's work around them as management. Three activities. Assigning programmers, coordinating activities, and managing the schedule. Start with assigning. You match people to pieces of the design, by skill and by dependency. The Booking classes and the check-in console change together, so giving them to the same person or to two people who sit together is sensible. Handing two people overlapping parts of the same class is how merge conflicts begin, and how two good programmers end up resenting each other. Notice what the analyst brings to this job that nobody else on the team has. You know the models. You know that Booking depends on ClassSession, that a membership status affects booking, that the check-in console leans on the state machine. That knowledge turns a list of programmers into a sensible plan.
TRANSITION: Dissolve.

### Scene 6  ·  05:15 to 06:17  ·  62 sec  ·  ~150 words
VISUAL: [timeline] A four-week strip shows small checkable pieces, one use case each, with a red bar for a slipped piece eating into a test window.
MOTION: Pieces drop onto the strip on "one use case"; the red bar grows on "slips"; the test window shrinks on "comes out of testing".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "coordinating" and "schedule". Mention "sponsor".
NARRATION: Second, coordinating. A team of programmers needs a few plain things. Short regular meetings. One shared place where decisions live. Coding standards that everybody follows. And a rule that when a programmer finds a gap in a specification, the answer goes to the whole team, not into one private conversation. Third, the schedule. Programming is time-consuming and costly, and early estimates are optimistic. So break the work into small, checkable pieces, such as one use case at a time. Then slippage shows up in days, not months. Here is the Pulse danger. The ClassSpot date does not move. If programming slips by a month, where does the month come from? Unless somebody decides otherwise, it comes out of testing. A team that quietly shortens testing to protect a date is choosing a risk and not telling the sponsor. Your job is to say it out loud, early, with the numbers.
TRANSITION: Dissolve.

### Scene 7  ·  06:17 to 07:24  ·  67 sec  ·  ~161 words
VISUAL: [slide] A card with three lines: "Analysts may code", "Models stay current", "Generated code is still code". A small sticky note reads "Review and test everything".
MOTION: Lines build in on "may code", "stay current" and "still code"; the sticky note appears on "review and test".
AVATAR: Picture-in-picture bottom-right, candid.
CAPTION NOTES: Say "class diagram". Say "code generation tools".
NARRATION: Three clarifications before we leave this section. First, some analysts do write code, especially on small teams, and it is a useful skill. This section is about the role, not a ban. Whoever types the code, someone still has to assign, coordinate and schedule. Second, keep the models alive. Most system documentation falls out of the analysis and design work, so your class diagram and state machines are working documents during construction. When a programmer discovers that a model was wrong, fix the model the same day. A diagram that no longer matches the code is worse than no diagram, because people trust it. Third, many teams now use code generation tools to speed up the typing. That changes who types, not what is required. Generated code still needs review, still needs tests, and still needs a person who can say why it does what it does. A tool that writes code quickly just gives you more code to test, sooner.
TRANSITION: Dissolve.

### Scene 8  ·  07:24 to 07:45  ·  21 sec  ·  ~51 words
VISUAL: [slide] Recap card: "Construction: software, documentation, procedures. Programs finish when tests pass. Configuration and change management. Analyst: assign, coordinate, schedule."
MOTION: Lines build on "software", "tests pass" and "assign".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Construction builds software, documentation and procedures. A program is finished when its tests pass, so programming and testing are coupled. Configuration and change management records the state of the evolving system. While programmers code, the analyst assigns them, coordinates their work and manages the schedule, and keeps the models current.
TRANSITION: Dissolve.

## SEGMENT 4 [content]: Choosing a language, and culture on the team
### Scene 9  ·  07:45 to 08:44  ·  60 sec  ·  ~144 words
VISUAL: [chart] A simple two-column table with application areas on the left and example languages on the right, then a red stamp reading "starting list, not a decision".
MOTION: Rows appear on "web", "mobile" and "data"; the stamp lands on "not a decision".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "TypeScript" and "Kotlin" plainly. Say "JavaScript" as one word.
NARRATION: Which programming language should we use? Students expect a one-word answer, and the honest answer is that language is chosen by constraints, not by taste. You will see tables that pair application areas with languages. Web development with JavaScript or TypeScript. Mobile apps with Kotlin or Swift. Data analysis with Python or R. Those tables are useful as a starting list, and only that, because several languages serve each area, and the best one for your team depends on facts about your team. This matters for an analyst because you will not usually pick the language alone, but you will often be the person who makes sure the choice is made deliberately, with reasons that somebody wrote down. A choice with no recorded reason cannot be revisited sensibly when the project changes. So let me give you the questions that turn taste into criteria.
TRANSITION: Dissolve.

### Scene 10  ·  08:44 to 09:53  ·  69 sec  ·  ~166 words
VISUAL: [side-by-side] A criteria table on the left with four rows: platform, team skills, libraries, maintainability. On the right, the Pulse reading for each in short phrases.
MOTION: Each criterion row and its Pulse reading appear together on "platform", "skills", "libraries" and "maintainability".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "mobile-responsive web". Say "payment gateway".
NARRATION: First criterion, fit with the platform. Does the language run where the system has to run? The case packet asks for a member-facing app or a mobile-responsive web experience, a front-desk console and a manager view. A web-first stack covers most of that. Second, team skills and hiring. Can the people who will build and, later, maintain this system use the language today? The packet names no in-house developers, so the answer depends on the vendor or partner Pulse chooses. That is not a detail. A system written in a language nobody at the partner or at Pulse can maintain is a system with a short life. Third, libraries and ecosystem. The payment gateway integration, scheduling, and good testing tools should all exist as mature, maintained libraries. And fourth, maintainability and tooling. The packet requires a fifth studio without a redesign, so the next team must be able to read, test and change this code. Clear structure beats cleverness, and well supported tools beat clever ones.
TRANSITION: Dissolve.

### Scene 11  ·  09:53 to 11:04  ·  71 sec  ·  ~171 words
VISUAL: [chart] Three bars labeled "classes per week", "weekday check-ins per studio" and "weekend check-ins per studio", with the case numbers, all small against a long axis labeled "load that would stress a language".
MOTION: Bars grow on "one hundred sixty", "one hundred eighty" and "two hundred fifty"; the long axis slides in on "would stress a language".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "one hundred sixty classes". Say "Week eight" as week eight.
NARRATION: Next, performance needs. Ask whether the workload actually stresses the language. The case packet says about one hundred sixty classes a week across all studios, and about one hundred eighty check-ins per studio on a weekday and two hundred fifty on a weekend. For a modern server those are small numbers. Raw language speed is very unlikely to decide anything here, which is a useful thing to know before an enthusiastic developer argues about it. Then three more criteria. Integration with existing assets, because PBMS must work with the current payment gateway. Cost and licensing over the life of the system. And longevity, because the system should outlive the first expansion. Now the twist. The case packet leaves one big decision open. Corporate has not decided between building custom software, buying a package or outsourcing, and that is the week eight decision. If Pulse buys a package, there may be little programming at all. If it outsources, the vendor's skills largely decide. Only a custom build leaves the language genuinely open.
TRANSITION: Dissolve.

### Scene 12  ·  11:04 to 12:00  ·  57 sec  ·  ~137 words
VISUAL: [diagram-build] A six-spoke wheel builds around the word "culture": power distance, individualism, masculinity, uncertainty avoidance, long-term orientation, indulgence.
MOTION: Spokes appear one by one on "power distance", "individualism", "uncertainty avoidance" and "indulgence"; a label "national averages" fades in on "not individuals".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Hofstede". Say each dimension slowly.
NARRATION: The textbook also raises cultural issues, because software is built by teams that span cities, countries and organizations. A Pulse analyst, a vendor's developers in another time zone, studio staff who will use the result. Different cultures hold different views about work, and ignoring that produces slow, quiet failures. A common vocabulary for noticing the differences comes from Hofstede's work on cultural dimensions. Six axes. Power distance, which is how comfortable people are with unequal authority. Individualism versus collectivism. Masculinity versus femininity, which is a label for a contrast between achievement and nurturing values. Uncertainty avoidance, which is how uncomfortable people are with ambiguity. Long-term versus short-term orientation. And indulgence versus restraint. One caution up front. These describe averages of national survey data. They are prompts for questions, not predictions about the person sitting next to you.
TRANSITION: Dissolve.

### Scene 13  ·  12:00 to 13:11  ·  70 sec  ·  ~170 words
VISUAL: [side-by-side] Two speech bubbles at a status meeting: left, "On schedule", right, a small hidden note reading "two weeks behind". Below, a document with a date written two ways.
MOTION: The hidden note fades in on "bad news arrives late"; the date flips between two formats on "dates, names and currencies".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Say "uncertainty avoidance". Say "organizational culture".
NARRATION: Here is how the dimensions show up in a build. In a high power distance setting, a junior programmer may not tell a manager that the schedule is unrealistic, so the bad news arrives late, when it is expensive. A team with high uncertainty avoidance may want detailed specifications before it starts. Another team is comfortable starting from a rough sketch. Each can read the other as either rigid or careless. Code review comments that sound direct and efficient in one culture can sound harsh in another. And culture shows up in the product. Dates, names, currencies, languages and reading direction are cultural, so the documentation must be written for the people who actually read it, in the words and formats they use every day. Culture is also not only national. Pulse's own instructors are loyal to the brand but skeptical of corporate software, and the front desk turns over often. Those local cultures shape what documentation and testing have to do just as strongly as a time zone does.
TRANSITION: Dissolve.

### Scene 14  ·  13:11 to 13:34  ·  23 sec  ·  ~55 words
VISUAL: [slide] Recap card: "Language is chosen by criteria. Record the reason. The build, buy or outsource decision comes first. Culture shapes teams and documents."
MOTION: Lines build on "criteria", "record the reason" and "culture".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Choose a language by criteria such as platform, team skills, libraries and maintainability, and write the reasons down. At Pulse the build, buy or outsource decision may make the question moot. Hofstede's dimensions give us a vocabulary for cultural differences on distributed teams, as prompts for questions and never as predictions about a person.
TRANSITION: Dissolve.

## SEGMENT 5 [pause]: Pause and try: question the language proposal
### Scene 15  ·  13:34 to 15:25  ·  112 sec  ·  ~53 words  ·  includes 90 sec silent pause
VISUAL: [pause-card] A card with a vendor proposal quote on top, two blank answer lines below, and a countdown ring.
MOTION: The quote appears on "rewrite everything"; the ring fills across the pause on "ninety seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Read the scenario slowly.
NARRATION: Pause the video and try this. A candidate development partner proposes writing PBMS in a language that its lead developer loves but that is rare in the job market. Name three questions you would ask before accepting, each tied to a Pulse fact, and one question about team culture. You have ninety seconds.
PAUSE: 90
QUESTION: A candidate partner proposes writing PBMS in a rare language because its lead developer loves it. Name three questions you would ask before accepting, each tied to a Pulse Fitness fact from the case packet, and one question about team culture.
REVEAL: Likely questions: who can maintain it after handover, since the packet names no in-house developers; are there mature libraries for the existing payment gateway and for testing; will it support a fifth studio without a redesign, so can the next team read and change it. Culture: will the team raise schedule problems early, and how do they take direct review comments. Whatever is chosen, record the reasons.
TRANSITION: Dissolve.

## SEGMENT 6 [content]: Documentation: system and user
### Scene 16  ·  15:25 to 16:29  ·  63 sec  ·  ~153 words
VISUAL: [side-by-side] Left: the pause card's question with the four answers checking off one by one. Right: the whiteboard's document lane highlighting.
MOTION: The four answers tick on "who can maintain it", "libraries", "fifth studio" and "culture"; the document lane lights on "documentation".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "handover". Say "documentation" slowly.
NARRATION: Here are the answers. Question one, who can maintain this after handover? The packet names no in-house developers, so a rare language is a long-term cost that Pulse would carry alone. Question two, are there mature libraries for the existing payment gateway and for testing? Without them, the team writes plumbing instead of features. Question three, can the next team read and change it, because the fifth studio must arrive without a redesign? And the culture question. Will this team tell us early when the schedule is in trouble, and how do they take direct review comments? Whatever is decided, the reasons get written down. And that brings us to the second lane of our board, documentation. For many users, the documentation is the system. It is the part they read when they are stuck, and a system that works but cannot be learned in a shift will lose to the old binder.
TRANSITION: Dissolve.

### Scene 17  ·  16:29 to 17:30  ·  62 sec  ·  ~149 words
VISUAL: [diagram-build] The documentation-map diagram builds: a top box splits into system documentation and user documentation, then the system examples list appears.
MOTION: The split draws on "two fundamentally different kinds"; the system list builds on "class diagram", "use cases" and "test plan".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "system documentation" and "user documentation" distinctly.
NARRATION: Documentation is built throughout development, not at the end, and the textbook splits it into two fundamentally different kinds. System documentation is for programmers and analysts. It helps them understand the software well enough to build it now and to maintain it after installation. Here is the good news. Most of it already exists, produced along the way during analysis and design. The use-case descriptions, the class diagram and state machines, the sequence diagrams, the deployment diagram, the data dictionary, the method specifications and the test plan. Your task is less to write it than to keep it current and findable. Put it in one place, with a version, so a new developer joining in month six can read the models and understand what PBMS is supposed to do. A new programmer who can read the use cases is productive in days. One who cannot is productive in weeks.
TRANSITION: Dissolve.

### Scene 18  ·  17:30 to 18:37  ·  66 sec  ·  ~160 words
VISUAL: [side-by-side] Left: a thick printed binder labeled "equipment binder". Right: a phone showing a search box and a ten-second video thumbnail. An arrow between them reads "forgotten, turned over".
MOTION: The binder fades on "binder"; the phone slides in on "search and short videos"; the arrow draws on "turn over".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "user documentation". Spell "Pulse Fitness".
NARRATION: User documentation is for the people who operate the system. Someone will say, we train them, so why write it down? Because people forget, staff turn over, and nobody can be trained for every case. The case packet says Pulse has about twenty front-desk associates, mostly part-time college students, and that they turn over often. A training session in September does not help the associate hired in February. So the documentation has to be there, and it should be where the work happens. Delivery has been moving toward online help, search and short videos, and that raises the importance of format and search. A fifty-page manual that cannot be searched is a binder with a different cover. A short topic that appears when someone searches for the word they are stuck on is documentation that actually gets used. Instructors, who are attached to the old booking app, will judge the new system partly by how fast they find an answer.
TRANSITION: Dissolve.

### Scene 19  ·  18:37 to 19:42  ·  65 sec  ·  ~157 words
VISUAL: [slide] A three-row table: Reference, Procedures, Tutorials, each with the question it answers and a Pulse example card.
MOTION: Rows appear on "reference", "procedures" and "tutorials"; the first row's example highlights on "what does Freeze do".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Freeze" as the membership action. Say "walk-in".
NARRATION: User documentation comes in three kinds, and each answers a different question. Reference documents explain how one function works. Someone tried to do something, it did not work, and now they look it up. A Pulse example is an entry that explains what the Freeze action does to a membership and which dates it affects. Procedures documents explain how to carry out a business task, and a task usually needs several functions in a row. A card titled handle a walk-in at the front desk, which guides the associate through searching for the member, booking a seat and checking in, is a procedure. Tutorials teach the main parts of a system to someone new. A short guided tour for an instructor's first login, find your classes, open a roster, mark a late arrival, is a tutorial. Three kinds, three questions. How does this work, how do I do this job, and how do I learn this system?
TRANSITION: Dissolve.

### Scene 20  ·  19:42 to 20:47  ·  65 sec  ·  ~158 words
VISUAL: [side-by-side] Left: a bloated document labeled "one manual for everyone" with three colors tangled together. Right: three separate clean documents, one for each kind.
MOTION: The tangled document untangles on "mixing the three"; the three clean documents settle on "pick the kind first".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "front-desk associates".
NARRATION: What goes wrong when you mix them? A tutorial that tries to be a reference gets too long to finish. A reference entry that tries to teach drowns the answer the reader came for. A procedure that explains the philosophy of waitlists loses an associate who has four people behind the desk. So pick the audience and the kind first. Then decide what Pulse actually needs. The front desk needs a procedures set, because those associates do a handful of tasks hundreds of times a week. Walk-ins, check-ins, a frozen membership, a full class. Instructors need a short tutorial, and they need to see early that their regulars are safe, which speaks to a worry in the case packet. Members need reference help inside the app, a sentence at the point of confusion, like what Waitlisted means. Managers need reference material for the reports. Each group gets the kind of document that answers the question it is asking.
TRANSITION: Dissolve.

### Scene 21  ·  20:47 to 21:56  ·  69 sec  ·  ~166 words
VISUAL: [diagram-build] A two-part layout: topics on the left as small cards, navigation controls on the right as a table of contents, search box, index and links, with lines joining them. Three entry doors are labeled commands, tasks and terms.
MOTION: Topic cards appear on "topics"; the navigation tools appear on "navigation controls"; the three doors open on "commands and menus", "tasks" and "important terms".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "navigation controls". Say "Waitlisted" as the booking state.
NARRATION: Designing the structure of documentation means designing two things separately. The topics are the material readers want. The navigation controls are how they find it. A table of contents, an index, a search box, links between related topics. A topic that cannot be found does not exist for the reader. The textbook suggests building the structure from user scenarios, with three kinds of way in. The commands and menus in the interface, the tasks the user performs, and definitions of the important terms. Picture an associate stuck on the word Waitlisted. She should be able to arrive from the screen she is on, from the job she is trying to do, or from the word itself, and land on the same correct answer. Keep topics short enough to read in under a minute, put the steps first, and try each topic on someone who has never seen the system. That last step has a name, documentation testing, and we will meet it in a few minutes.
TRANSITION: Dissolve.

### Scene 22  ·  21:56 to 22:16  ·  20 sec  ·  ~48 words
VISUAL: [slide] Recap card: "System documentation for builders. User documentation for operators. Reference, procedures, tutorials. Topics plus navigation."
MOTION: Lines build on "builders", "operators" and "navigation".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. System documentation serves programmers and analysts and mostly falls out of analysis and design work. User documentation serves operators and comes as reference, procedures and tutorials. Design its topics and its navigation controls separately, and give readers three ways in, by command, by task and by term.
TRANSITION: Dissolve.

## SEGMENT 7 [content]: Testing: purpose, four levels and unit tests
### Scene 23  ·  22:16 to 23:15  ·  60 sec  ·  ~144 words
VISUAL: [whiteboard] The test lane of the Pulse board expands. A large question reads "How will we know it works?" Two testers sit side by side: one ticking boxes marked "works", one drawing a bug on a card.
MOTION: The question appears on "how will we know"; the first tester's ticks fade on "shows that nothing was found"; the bug card is highlighted on "finding differences".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "tester". Spell "Pulse".
NARRATION: Now the third lane, testing, which is the answer to a question an analyst owns. How will we know it works? Start with what testing is for. Testing exists to expose gaps between the behavior a system shows and the behavior it was specified to show. It does not certify that no errors remain, and it cannot. A system that passes every test has only shown that those tests found nothing. That distinction changes behavior. Two testers, side by side. One is trying to show that everything works, and picks friendly inputs. The other is trying to find where the system disagrees with its specification, and picks hostile ones. The second tester finds more, and finds it earlier. Testing also checks both kinds of requirement, the functions the system must perform, and how well it must perform them. We will use both kinds today.
TRANSITION: Dissolve.

### Scene 24  ·  23:15 to 24:17  ·  62 sec  ·  ~149 words
VISUAL: [diagram-build] A small class diagram from the Pulse model: StaffMember at the top with Instructor and PersonalTrainer below. A single method box moves from the superclass into each subclass in turn.
MOTION: The method box moves down on "inherited"; a lock icon closes on "encapsulation"; two arrows split on "polymorphism".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "StaffMember", "Instructor" and "PersonalTrainer" as class names.
NARRATION: Why does the textbook say that testing is harder for object-oriented systems? Three features of the approach we have used all semester. Inheritance. In the Pulse model, StaffMember is a superclass, and Instructor and PersonalTrainer inherit from it. A method written once in StaffMember runs in two different contexts, so a method that works for an Instructor may misbehave for a PersonalTrainer and must be exercised for each. Encapsulation. An object hides its data behind its operations, so a tester cannot simply peek inside. Tests must work through the public operations and lean on the contracts you wrote in earlier weeks. And polymorphism. The same message can run different code depending on which object receives it, so one test on the superclass does not cover the subclasses. None of this makes testing impossible. It is a strong reason to test at several levels instead of waiting for the end.
TRANSITION: Dissolve.

### Scene 25  ·  24:17 to 25:24  ·  67 sec  ·  ~162 words
VISUAL: [diagram-build] The test pyramid builds from the bottom: unit, integration, system, acceptance, each with a short label of how many, how fast, how costly.
MOTION: Bands stack on "unit", "integration", "system" and "acceptance"; the width label appears on "many cheap tests at the base".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "test pyramid". Say "practitioner's heuristic".
NARRATION: The textbook organizes testing into four levels, run in this order. Unit, integration, system, acceptance. A unit test checks one class or method on its own. Integration tests check that parts work together. System tests run the whole system against the business requirements. Acceptance tests ask the people who will live with the system whether they accept it. Each level has several types, each type draws its plan from a different model you already built, and each has a situation where it earns its cost. A good way to remember the proportions is the test pyramid. It is a practitioner's heuristic, not a textbook rule. Many fast, cheap tests at the base, fewer and broader tests above, and a few expensive tests with real users at the top. The shape explains a common failure. A team that writes few unit tests and relies on slow, manual system tests finds its defects late, when they are hard to locate and expensive to fix.
TRANSITION: Dissolve.

### Scene 26  ·  25:24 to 26:39  ·  75 sec  ·  ~182 words
VISUAL: [screen-recording] The test-type-finder widget in Finder mode. The learner picks "One class or method on its own" and the question about specification, and the card for black-box testing appears with its plan source.
MOTION: The first select opens on "what is under test"; the card appears on "plan comes from"; the Pulse example line highlights on "nineteen, twenty and twenty-one".
AVATAR: Voice-only over the recording.
CAPTION NOTES: Name the widget "test type finder". Say "black-box" with a short pause.
NARRATION: Let's start at the base. Here is the test type finder, an interactive element on this lecture's page. In finder mode you answer two questions. What is under test? And what question are you asking about it? Choose one class or method on its own, and ask whether the class does what its specification promises, judged only from outside. The finder names the test. Black-box testing. It tells you where the plan comes from. The CRC cards, the class diagram and the contracts. And it tells you when to use it. Normal unit testing. Now apply it to Pulse. The Booking logic decides Confirmed or Waitlisted. Take a class with capacity twenty. Call the operation with nineteen, twenty and twenty-one existing bookings. The first two requests must be Confirmed and the third must be Waitlisted. The tester never reads the code. Only the specification and the contract matter. That is also why the test can be written before the code exists, by someone who has only read the contract, which makes it a fair check on the programmer's reading of the design.
TRANSITION: Dissolve.

### Scene 27  ·  26:39 to 27:49  ·  70 sec  ·  ~169 words
VISUAL: [side-by-side] Left: a closed box labeled "black-box" with arrows in and out. Right: a transparent box showing a nested set of branches labeled "white-box", with one branch highlighted in red.
MOTION: The left box closes on "from outside"; the right box opens on "look inside"; the red branch lights on "assumption nobody tested".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "white-box" and "method specification".
NARRATION: The second type is white-box testing, which looks inside the program at its major elements. Its plan comes from method specifications, and you reach for it when the method is complex. Take waitlist promotion. When a spot opens, the system should promote the next member in line, but the real rule has layers. Is the member still active? Has the class already started? Does an Elite member go before a Premium member who joined the list earlier? The method has nested conditions. A tester who reads the code can write tests so that each branch runs at least once, and sometimes finds a branch the author assumed could never happen. Treating the class as a black box would not have suggested that test, because nothing in the contract mentions the order of the checks. Unit tests are written by the programmers or alongside them, run in seconds, and are repeated after every change. That makes them the cheapest tests to rerun, and that is why they form the base.
TRANSITION: Dissolve.

### Scene 28  ·  27:49 to 28:13  ·  24 sec  ·  ~57 words
VISUAL: [slide] Recap card: "Testing finds differences, it cannot prove none. Four levels in order. Unit: black-box from outside, white-box from inside. Object-oriented features make testing harder."
MOTION: Lines build on "differences", "four levels" and "white-box".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Testing exposes gaps between actual and specified behavior and cannot prove that no errors remain. Object-oriented features such as inheritance, encapsulation and polymorphism make testing harder. The four levels run unit, integration, system and acceptance. Unit tests are black-box, judged from outside against the contract, or white-box, written by reading the code of a complex method.
TRANSITION: Dissolve.

## SEGMENT 8 [content]: Integration and system testing
### Scene 29  ·  28:13 to 29:16  ·  63 sec  ·  ~152 words
VISUAL: [slide] A four-row table for integration testing: user interface, use case, interaction, system interface, each with its plan source.
MOTION: Rows appear on "user interface", "use case", "interaction" and "system interface".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "integration testing". Say "interface design".
NARRATION: Unit tests can pass for classes that then fail when combined, because each class is right about itself and wrong about its neighbors. Integration testing checks the combination, and the textbook names four types. User interface testing moves through every menu item and control, top-down or bottom-up, and its plan comes from the interface design. Use case testing runs each use case through its main and alternate flows, and its plan comes from the use cases. It is usually paired with interface testing, because a use case does not touch every control. Interaction testing checks processes step by step, using the class and sequence diagrams. And system interface testing checks the exchange of data with other systems. For the check-in console, the interface test is someone clicking through every screen. The use case tests come from Check In at Front Desk, one for the main flow and one for each alternate flow.
TRANSITION: Dissolve.

### Scene 30  ·  29:16 to 30:18  ·  62 sec  ·  ~151 words
VISUAL: [flow-animation] The Book a Class sequence runs as stubs. A gray stub box labeled "capacity check" is replaced by the real ClassSession, then the real Booking, and after each swap a green tick or red cross appears.
MOTION: The stub is swapped on "replace the stub"; a green tick appears on "rerun"; a red cross lights on "which addition broke it".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "stub" and "ClassSession". Say "Booking".
NARRATION: Interaction testing deserves a slow look, because it is where integration problems are found cheaply. The idea is incremental. The system starts as a set of stubs, short stand-ins that return a fixed answer. Take the Book a Class sequence diagram. First, the capacity check is a stub that always says seats are available. Add the real ClassSession class in its place and rerun the test. Compare the result with the correct result from your test data. When it passes, add the real Booking class and rerun. Then add the next package. Each step answers one question. When something breaks, which addition broke it? That is the point. If you assemble everything and then press go, a failure could be anywhere. If you add one real piece at a time, a failure is almost always in the piece you just added. It costs more steps, and it saves days of searching.
TRANSITION: Dissolve.

### Scene 31  ·  30:18 to 31:19  ·  61 sec  ·  ~147 words
VISUAL: [flow-animation] PBMS sends a renewal charge to a payment gateway box. A reply arrives and PBMS shows a receipt. A second run shows no reply and a timeout banner.
MOTION: The request travels on "renewal charge"; the reply returns on "the reply"; the timeout banner appears on "no reply comes back".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "payment gateway" and "system interface testing".
NARRATION: The fourth type is the least visible and often the most important. System interface testing checks the exchange of data with other systems. Why is it so important? Because data passing between systems is usually automated, and nobody watches it happen. When a human clicks a button and it fails, a human notices. When a nightly transfer fails, the first notice is a complaint three days later. Pulse has exactly one major external system, the payment gateway, and the case packet says PBMS integrates with it instead of replacing it. A good interface test sends a renewal charge to the gateway's test service, checks the request and the reply, and then does the part people forget. It makes the gateway not answer. What does PBMS show? Does the member get charged twice when the associate retries? Test the failure, because failure is where interfaces earn their reputation.
TRANSITION: Dissolve.

### Scene 32  ·  31:19 to 32:14  ·  55 sec  ·  ~133 words
VISUAL: [diagram-build] The booking test grid builds: seven rows for states, five columns for events, thirty-five cells. Seven cells turn green, and the other twenty-eight read "reject".
MOTION: The grid draws on "seven states and five events"; seven cells turn green on "seven pairs"; the rest fill with "reject" on "twenty-eight".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "capacityChecked", "spotOpened", "memberCancels", "checkIn" and "classEnds" as written.
NARRATION: Now system testing, which runs the whole system against the business requirements. The textbook lists five types, and the first is requirements testing. It checks that the requirements are met and that changes made after integration testing did not break anything. It also includes a habit worth adopting. Testers play uninformed users and try improper actions, to confirm the system refuses them. This is where the Booking state machine becomes a test design tool. It has seven states, Requested, Waitlisted, Confirmed, CheckedIn, Completed, Cancelled and NoShow, and five events, capacityChecked, spotOpened, memberCancels, checkIn and classEnds. That makes thirty-five pairs. Only seven pairs have a transition, which together cover the eight transitions, because Requested on capacityChecked splits two ways, depending on whether seats remain. For the other twenty-eight pairs, the right behavior is rejection.
TRANSITION: Dissolve.

### Scene 33  ·  32:14 to 33:23  ·  70 sec  ·  ~168 words
VISUAL: [side-by-side] Left: a table with rows of state, event and expected outcome, driven by a script. Right: a tablet showing a Cancelled booking with a red banner reading "Check-in refused".
MOTION: Rows run one after another on "a row per pair"; the red banner appears on "state unchanged"; a question mark pulses on "Waitlisted".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Waitlisted" and "classEnds". Say "sponsor".
NARRATION: What does rejection mean? The state must not change, and an error must be reported. You can drive all twenty-eight from a table, one row per pair. State, event, expected outcome. That is cheap to write and cheap to rerun, and it is how you catch the tablet from our opening story. A Cancelled booking should never be checkable. Now the best part of this exercise. The grid also exposes gaps in the specification. Look at the Waitlisted row. There is no transition on classEnds. So the case materials do not say what becomes of a booking that is still waitlisted when its class finishes. Does it expire? Does it become Cancelled? A tester must not invent the rule. A tester raises it as a question for the sponsor and the analyst. A defect found in a specification before it is coded is the cheapest defect there is. Fixing it costs one conversation, and fixing it after release costs a patch, a retest and an apology to members.
TRANSITION: Dissolve.

### Scene 34  ·  33:23 to 34:29  ·  65 sec  ·  ~158 words
VISUAL: [chart] A bar chart of weekend check-in volume per studio with the label "250 per day", and a dotted spike labeled "illustrative surge before a popular class, an assumption".
MOTION: The base bar appears on "two hundred fifty"; the dotted spike rises on "an assumption"; a stopwatch appears on "a new associate".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "usability testing" and "performance testing". Say "two hundred fifty".
NARRATION: The next two system tests are about experience. Usability testing asks how convenient the system is to use, and it is often done by an analyst who understands how users think. For Pulse, the best subject is a new part-time associate who has never seen the console. Time her first check-in with no coaching and note every hesitation. Performance testing asks how the system behaves under heavy load. A test needs numbers. The case packet gives us two hundred fifty check-ins per studio on a busy weekend day, but it does not give a peak rate. The team must choose its own, such as a surge in the ten minutes before a popular class, and label it clearly as an assumption. Special-purpose software generates the load. And documentation testing, the fifth type, means following every step of every procedure against the real system. A card that says tap Walk-in is wrong if the button was renamed last week.
TRANSITION: Dissolve.

### Scene 35  ·  34:29 to 34:47  ·  19 sec  ·  ~45 words
VISUAL: [slide] Recap card: "Integration: interface, use case, interaction, system interface. System: requirements, usability, security, performance, documentation. Thirty-five pairs, twenty-eight rejects."
MOTION: Lines build on "integration", "system" and "twenty-eight".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Integration testing covers interface, use case, interaction and system interface tests. System testing covers requirements, usability, security, performance and documentation. The Booking machine gives thirty-five pairs, seven with transitions and twenty-eight that must be rejected, and the grid can expose gaps in the specification.
TRANSITION: Dissolve.

## SEGMENT 9 [pause]: Pause and try: classify the test
### Scene 36  ·  34:47 to 37:13  ·  146 sec  ·  ~63 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card listing four numbered situations, with two blank columns for level and type, and a countdown ring.
MOTION: The four situations appear one at a time on "four situations"; the ring fills on "one hundred twenty seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Read each situation slowly.
NARRATION: Pause the video and try this. Four situations. One, a developer reads a method and tests every branch. Two, front-desk staff repeat system tests on a copy of the data. Three, someone follows the printed walk-in card against the real console. Four, a team floods the system with a Saturday surge. For each, name the level and the type. You have two minutes.
PAUSE: 120
QUESTION: Name the level and the type of test for each. (1) A developer reads the waitlist-promotion method and writes tests so every branch runs. (2) Front-desk associates repeat the system tests on a copy of Pulse data. (3) An analyst follows the printed walk-in card step by step against the real console. (4) Test software floods the system with a Saturday-morning surge of bookings and check-ins.
REVEAL: (1) Unit level, white-box testing. (2) Acceptance level, alpha testing. (3) System level, documentation testing. (4) System level, performance testing.
TRANSITION: Dissolve.

## SEGMENT 10 [content]: Acceptance testing, security and the test plan
### Scene 37  ·  37:13 to 38:22  ·  69 sec  ·  ~166 words
VISUAL: [side-by-side] Left: the pause card's four answers checking off. Right: the pyramid with its top band highlighted and a front-desk associate icon beside it.
MOTION: The answers tick on "white-box", "alpha", "documentation" and "performance"; the top band lights on "acceptance".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "alpha testing". Spell "Riverside".
NARRATION: The answers. One, a developer reading a method and testing every branch is white-box testing at the unit level. Two, front-desk staff repeating system tests on a copy of the data is alpha testing at the acceptance level. Three, following the printed walk-in card against the real console is documentation testing at the system level. Four, flooding the system with a Saturday surge is performance testing, also at the system level. If you hesitated on two, here is the top of the pyramid. Acceptance testing asks the people who will accept the system whether they do. It comes in two forms. In alpha testing, internal users work on test data, and the tests are often the system tests again, run by users themselves so that they see the results first-hand. At Pulse, that could be a group of front-desk associates at the Riverside studio. They repeat the system tests on a copy of Pulse data, and they either accept the console or list what blocks them.
TRANSITION: Dissolve.

### Scene 38  ·  38:22 to 39:30  ·  67 sec  ·  ~163 words
VISUAL: [timeline] A timeline with two tracks: ClassSpot as system of record and PBMS pilot. A bracket labeled "no disruption to active bookings" spans both. A question mark sits at the first phase of conversion.
MOTION: The ClassSpot track draws on "system of record"; the PBMS pilot appears on "limited group"; the question mark pulses on "first phase".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "ClassSpot" and "beta testing". Say "go-live".
NARRATION: Beta testing is different. Real users work with real data, and there is no scripted test plan from earlier stages. Users watch closely for errors and for useful improvements. A beta is a powerful test, because real people do things that testers never imagine. It is also where the case packet bites. One of the hard constraints says there must be no disruption to active bookings during go-live, and members must not lose existing reservations. A beta that moves live bookings into a system that has not finished testing risks exactly that. So the plan has to say how the beta runs. One way is to keep ClassSpot as the system of record while a limited group uses PBMS alongside it. And here is a gap. The case packet does not say whether a beta counts as the first phase of the phased conversion. That is a decision for the sponsor and the studio managers, and next week's lecture returns to conversion strategy.
TRANSITION: Dissolve.

### Scene 39  ·  39:30 to 40:31  ·  61 sec  ·  ~148 words
VISUAL: [slide] A security card with four words: authentication, authorization, access control, encryption, each with a one-line Pulse example and a small icon.
MOTION: Terms appear on "authentication", "authorization", "access control" and "encryption"; the phrase "secure by design" stamps on "from the start".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "authentication" and "authorization" slowly.
NARRATION: Now security, and the key idea is that it is designed in, not added when the system is working. The phrase is secure by design. Security requirements sit next to the functional ones from the first week of design, and testing then checks them at each level, instead of in one rushed review the week before go-live. Four ideas belong together. Authentication proves who a user is. A member signs in. Authorization decides what that user may do. A member may see her own bookings but not another member's. Access control is the mechanism that enforces those decisions, commonly by role. A front-desk associate, an instructor and a studio manager each get a different set of permissions. And encryption protects data while it travels and while it is stored. Keep authentication and authorization apart in your head. Passing the first does not grant everything the second might forbid.
TRANSITION: Dissolve.

### Scene 40  ·  40:31 to 41:32  ·  61 sec  ·  ~147 words
VISUAL: [chart] A three-column table of control kinds, administrative, technical and physical, each with two Pulse examples and a test beneath it.
MOTION: Columns appear on "administrative", "technical" and "physical"; a test chip drops beneath each on "each control suggests a test".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "administrative controls" and "technical controls".
NARRATION: Security controls come in three kinds. Administrative controls are policies, training and procedures. At Pulse, associates sign a data-handling policy, and a manager reviews who holds which role each quarter. Technical controls are software and hardware mechanisms. Role-based access, encrypted connections, logging of failed sign-ins, and timeouts on shared front-desk tablets, which are touched by many hands in a day. Physical controls protect equipment and places. A locked back room for any studio server, and tablets that cannot leave the front desk. Notice how the three work together. A technical timeout is weak if a tablet walks out of the building. A locked door is weak if everyone knows the shared password. And each control suggests a test. If you cannot say how you would test a control, you do not yet know what it is supposed to do. Writing the test is how you find out.
TRANSITION: Dissolve.

### Scene 41  ·  41:32 to 42:38  ·  66 sec  ·  ~160 words
VISUAL: [side-by-side] Left: a role matrix with member, associate, instructor and manager across the top and "allowed" or "refused" marks below. Right: a database restore progress bar and a row of invented member names.
MOTION: The matrix fills on "each role"; the restore bar completes on "backup comes back"; the invented names fade in on "not real member records".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "role matrix" and "payment gateway". Say "SQL" as sequel.
NARRATION: So what do the security tests look like? Authorization tests sign in as each role and try both what the role may do and what it may not. The member who edits a booking number in a web address to see someone else's booking should be refused, every time. Input tests send malformed data, to see whether the data access logic can be tricked into running something it should not. Recovery tests restore a backup into a fresh environment and confirm that the bookings really come back. Those are the disaster half of security testing. Then a point that students often miss. Test data is a security question. Use invented or masked data in test environments, not real member records. The case packet says PBMS integrates with the payment gateway rather than replacing it, which suggests PBMS should avoid handling raw card numbers at all. Treat that as an assumption to confirm with the gateway provider, not as a fact.
TRANSITION: Dissolve.

### Scene 42  ·  42:38 to 43:42  ·  64 sec  ·  ~154 words
VISUAL: [slide] A one-page test plan template, with eight rows: scope, levels and types, environment and data, responsibilities, entry and exit criteria, schedule and budget, security tests, risks and reporting. The Pulse starting entries appear beside the first rows.
MOTION: Rows build on "scope", "levels and types" and "environment and data"; the Pulse entries slide in on "first release".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "test plan" and "exit criteria". Expand QA as quality assurance.
NARRATION: Now to put these pieces on a page. A test plan says what will be tested, at which levels, on what, by whom, and how the team will know it is done. Next lecture is the workshop where you write one thoroughly. Today I want you to know the outline. Scope and objectives. What is in and out of this release. For Pulse, the first release covers booking, waitlist and check-in, with reporting later. Levels and types. Which test types at which levels, and the model each draws on. Use case tests from the use cases, interaction tests from the sequence diagrams. Environment and data. A test environment with invented members and a payment gateway test service. Responsibilities. Developers own unit tests, the analyst coordinates system tests, and the studio managers sign off acceptance. Notice that every row answers a question a sponsor would otherwise ask you in a meeting, with no good answer.
TRANSITION: Dissolve.

### Scene 43  ·  43:42 to 44:48  ·  66 sec  ·  ~160 words
VISUAL: [whiteboard] The Pulse board's test lane fills with the remaining template rows: exit criteria, schedule and budget, security tests, risks. A bar shows months five to seven and a label reads twenty-five thousand dollars.
MOTION: Rows fill on "exit criteria", "schedule" and "security tests"; the dollar label appears on "twenty-five thousand dollars".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "twenty-five thousand dollars". Say "testing and quality assurance".
NARRATION: The rest of the template. Entry and exit criteria say when a test cycle may start and when testing may stop. A sensible exit is not, we ran out of days. It is, no open critical defects, and every high-risk requirement has a passing test. The thresholds are for the sponsor to set, with your advice. Schedule and budget. The case packet puts testing and quality assurance at about twenty-five thousand dollars of the three hundred ten thousand dollar one-time ceiling, and construction and testing in months five to seven. That is a real budget line, which means testing is planned and paid for, and it also means the team cannot test everything. So the plan must say which tests are mandatory and which are reserved for high-risk rules. Security tests get their own row, so that the role matrix and the backup restore are not forgotten. And risks. Late builds, and tester time shared with a busy front desk.
TRANSITION: Dissolve.

### Scene 44  ·  44:48 to 45:12  ·  24 sec  ·  ~58 words
VISUAL: [slide] Recap card: "Alpha: internal users, test data. Beta: real users, real data. Secure by design. Three control kinds. Test plan outline with eight rows."
MOTION: Lines build on "alpha", "beta" and "secure by design".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Alpha testing is internal users on test data and beta testing is real users on real data, so a beta needs a safeguard for live bookings. Security is secure by design, with administrative, technical and physical controls, each paired with a test. A test plan states scope, levels, environment, roles, exit criteria, budget, security tests and risks.
TRANSITION: Dissolve.

## SEGMENT 11 [example]: Pulse Fitness worked example: one rule through every level
### Scene 45  ·  45:12 to 46:14  ·  62 sec  ·  ~150 words
VISUAL: [whiteboard] The Pulse board shows one rule in a banner: Confirmed to CheckedIn on checkIn, guard on class day before class end, supporting FR-04. Eight rows labeled by level and type wait below it.
MOTION: The banner builds on "one rule"; the eight rows appear on "every level"; a link to FR-04 draws on "front desk".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "F R zero four". Say "CheckedIn" as one word.
NARRATION: Let's pull the lecture together with one rule, followed through every level. The rule comes from the Booking state machine. A Confirmed booking becomes CheckedIn when the associate checks the member in, on the class day and before the class ends. It supports functional requirement F R zero four, a real-time, authoritative booking list at the front desk. Here is the question for the next ten minutes. If this one rule is wrong, which tests catch it, and what kind of mistake does each test catch? We will go level by level. At each stop I will name the type, the model its plan comes from, the test itself and the expected result. You should end up with a table of eight rows. And notice as we go that every test is written against something we already built, not invented on the spot. That is what makes the plan traceable.
TRANSITION: Dissolve.

### Scene 46  ·  46:14 to 47:18  ·  64 sec  ·  ~155 words
VISUAL: [chart] A time axis with class start and class end marked, and test points one minute before end and one minute after, plus a separate Cancelled booking marker.
MOTION: Test points appear on "one minute before", "one minute after" and "Cancelled"; green and red results appear on "expected result".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "black-box" and "contract". Say "boundary".
NARRATION: Level one, unit, black-box. The plan comes from the class diagram and the contract for the check-in operation. The tests treat the Booking class as a closed box. Call check-in on a Confirmed booking one minute before the class ends. Expected result, CheckedIn. Call it one minute after the class ends. Expected result, refused, because by then the booking would be NoShow. Call it on a Cancelled booking. Expected result, refused and state unchanged. Notice that two of these three tests sit right at the edge of the rule, the end of the class. Defects like to live at edges, because programmers write less-than where they meant less-than-or-equal. The tests also need a way to set the clock in the test environment, which is one reason the test plan describes the environment. Lecture fourteen B returns to boundary values properly. For today, notice that the expected results come straight from the guard on the transition.
TRANSITION: Dissolve.

### Scene 47  ·  47:18 to 48:20  ·  62 sec  ·  ~149 words
VISUAL: [diagram-build] The check-in method drawn as a flow of three conditions, class day, before end, status is Confirmed. Each branch gets a numbered test marker, and one branch is highlighted: "status is not Confirmed".
MOTION: Conditions appear on "class day", "before end" and "status"; markers drop in on "each branch once"; the highlighted branch glows on "assumed all bookings were Confirmed".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "white-box" and "branch". Say "method specification".
NARRATION: Level one again, but now white-box. The plan comes from the method specification, and we use it because the method has three conditions to combine. Read the code. Is it the class day? Is it before the class end? Is the status Confirmed? Write tests so that every branch runs at least once. Suppose the author wrote the method on the assumption that only Confirmed bookings ever reach it. In a black-box test with friendly inputs, nothing would reveal that. Reading the code shows that no branch handles any other status. So a test sends a Waitlisted booking, and the method checks the status too late, or not at all. That is a real kind of error, an assumption that nobody wrote down. It is why white-box testing is worth its cost when a method is complex. For a one-line getter it would be a waste of an afternoon.
TRANSITION: Dissolve.

### Scene 48  ·  48:20 to 49:18  ·  58 sec  ·  ~141 words
VISUAL: [flow-animation] A front-desk console screen walks through the Check In at Front Desk main flow and two alternates. A second strip shows stubs replaced by the real Booking and Membership classes, with a tick after each swap.
MOTION: The main flow runs on "main flow"; two alternate flows branch on "no booking today" and "frozen membership"; ticks appear on "after each swap".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Check In at Front Desk". Say "Frozen" as the membership status.
NARRATION: Level two, integration. Two types. First, use case testing, with the plan taken from the Check In at Front Desk use case. Three tests. The main flow, where a member with a Confirmed booking is checked in and the status becomes CheckedIn. The alternate flow where the member has no booking for today. The system should offer the walk-in booking flow and create no CheckedIn record. And the alternate flow where the membership is Frozen. Check-in is blocked and the booking stays Confirmed. Second, interaction testing, with the plan from the class and sequence diagrams. Start with a stub for Booking, then add the real Booking class and rerun the check-in sequence, then add the real Membership class and rerun. If the Frozen test breaks after the last swap, the culprit is the Membership class, and you know that within minutes.
TRANSITION: Dissolve.

### Scene 49  ·  49:18 to 50:20  ·  62 sec  ·  ~150 words
VISUAL: [side-by-side] Left: the thirty-five-pair grid with one row highlighted. Right: a stopwatch over a console under heavy load, and a printed card labeled "Check in a member" with a pencil ticking each step.
MOTION: The grid row highlights on "every state"; the stopwatch starts on "surge"; the pencil ticks on "every step matches a real screen".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "requirements testing", "performance testing" and "documentation testing".
NARRATION: Level three, system. Requirements testing, with the plan from the system design and the earlier tests. An uninformed tester tries check-in in every state, driven from the table of thirty-five pairs. Seven act. The other twenty-eight are rejected with the state unchanged. This is the test that would have caught the tablet in our opening story. Performance testing, with the plan from the system proposal and the case's check-in volumes. Run a surge of check-ins against the console, using a labeled assumption for the surge size, and compare response times with the target. Documentation testing, with the plan from the front-desk procedure itself. Follow the card, check in a member, one step at a time against the real console. Every step must match a real screen and produce the result the card promises. If the card says tap Check in, and the button says Arrive, the card is the defect.
TRANSITION: Dissolve.

### Scene 50  ·  50:20 to 51:23  ·  63 sec  ·  ~152 words
VISUAL: [slide] A final row appended to the table: acceptance, alpha. Beside it, a role matrix with a refused mark for "member views another member's booking".
MOTION: The alpha row appears on "front-desk associates"; the matrix fills on "each role"; the refused mark lights on "another member's booking".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "alpha". Say "Riverside".
NARRATION: Level four, acceptance. Alpha testing, with the plan from the system tests. The front-desk associates at one studio repeat the check-in tests on a copy of Pulse data, and either accept the console or tell us what blocks them. They are the people who will use this a hundred times a week, and their acceptance is worth more than the analyst's confidence. Beta comes later, with the safeguard for live bookings we discussed. And running through the whole table, security. For this rule, an authorization test signs in as a member and tries to check herself in, or to read another member's booking, and expects a refusal. Suppose, as an assumption, that only the associate and manager roles may check a member in. The case packet does not define roles and permissions in detail, so the exact matrix is a design decision for the team. Ask the studio managers to confirm it.
TRANSITION: Dissolve.

### Scene 51  ·  51:23 to 52:26  ·  63 sec  ·  ~152 words
VISUAL: [chart] The completed eight-row table with a summary bar: each row marked with the kind of mistake it catches. A pulsing question box labeled "Waitlisted at class end" sits beside it. A budget line reads about twenty-five thousand dollars, months five to seven.
MOTION: Each row's "catches" label appears on "wrong comparison", "missing alternate flow", "unhandled event" and "wrong instruction"; the question box pulses on "open question".
AVATAR: Picture-in-picture bottom-right, candid.
CAPTION NOTES: Say "Waitlisted". Say "sponsor".
NARRATION: Three observations. First, the same rule appears eight times, and each appearance catches a different kind of mistake. A wrong comparison at unit level. A missing alternate flow at use case level. An unhandled event at system level. A wrong instruction at documentation level. No level substitutes for another. Second, cheap tests run on every change mean the expensive tests find fewer simple defects, which is the logic of the pyramid. Third, the work raised an open question instead of answering it. What should happen to a Waitlisted booking when its class ends? The case materials are silent, and a tester files that as a question to the sponsor. Last, remember the budget. About twenty-five thousand dollars and months five to seven apply to this whole table. So the team must decide in advance which rows are mandatory for every rule and which are used only for high-risk rules like this one.
TRANSITION: Dissolve.

## SEGMENT 12 [mistakes]: Common mistakes
### Scene 52  ·  52:26 to 53:27  ·  61 sec  ·  ~148 words
VISUAL: [slide] Two cards. Card one: a green tick over "all tests passed" with a red strike on "no errors". Card two: one thick manual with three tangled colors.
MOTION: The strike appears on "proof"; the tangled manual untangles on "mixing reference, procedures and tutorials".
AVATAR: Full-screen presenter, steady.
CAPTION NOTES: Say "reference, procedures and tutorials".
NARRATION: Five common mistakes. First, treating a passing test run as proof. Tests show the presence of the defects they find, not the absence of the ones they do not. Design tests to break the system, and report your coverage honestly, because a claim that the system is error-free is a claim nobody can support. Second, writing one manual for everyone. When reference, procedures and tutorials are mixed together, or a single document tries to serve both programmers and front-desk staff, nobody can use it. Pick the audience and the kind first. A part-time associate in the middle of a queue needs a short procedure with the steps first, not a chapter on how waitlists work. If the person cannot find the answer in under a minute, they will ask a colleague or guess, and then your documentation has failed at exactly the moment it was supposed to help.
TRANSITION: Dissolve.

### Scene 53  ·  53:27 to 54:33  ·  66 sec  ·  ~159 words
VISUAL: [side-by-side] Left: an upside-down pyramid with a single huge manual-testing block on top. Right: the correct pyramid. A line connects both to a late defect found at the end.
MOTION: The upside-down pyramid wobbles on "testing only at the end"; the correct pyramid settles on "cheap, fast tests at the base".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "test pyramid".
NARRATION: Third, testing only at the end, or only at one level. A team that skips unit tests and depends on slow manual system tests finds its defects late and cannot tell which change caused them. It looks like the project is testing, and it is, but it is testing too expensively and too late. Keep the cheap, fast tests at the base, run them on every change, and let the higher levels catch what the lower ones cannot. The upside-down pyramid has one more cost. Because the system tests take days, the team runs them rarely, so a defect introduced in week one is found in week four, after three other changes have piled on top of it. Fourth, confusing alpha and beta. Alpha is internal users working on test data, often repeating earlier tests. Beta is real users on real data with no scripted plan. A beta on live bookings without a safeguard can break the no-disruption constraint.
TRANSITION: Dissolve.

### Scene 54  ·  54:33 to 55:35  ·  62 sec  ·  ~151 words
VISUAL: [slide] A calendar with security and documentation tasks shoved into the last week, and a padlock bolted on at the end of a finished diagram. A second picture shows real member names in a test spreadsheet with a red warning.
MOTION: The padlock snaps on on "bolted on"; the red warning appears on "real member data".
AVATAR: Picture-in-picture bottom-right, serious.
CAPTION NOTES: Say "secure by design".
NARRATION: Fifth, adding security and documentation last. Security added after construction misses design-level flaws, such as a role that should never have been able to see a screen. Documentation written after the system is stable misses the questions users ask while it is being built, which are often the best clues about where the design is confusing. Plan both from the start. And keep real member data out of test environments. A spreadsheet of real names and bookings copied into a test system, to make the tests more realistic, becomes a copy of personal data with weaker protection than the live one. Use invented or masked data. One habit ties all five mistakes together. For every test, every document and every control, be able to say which requirement or risk put it there. If you cannot say, ask whether it belongs. If you can, you have a plan, and it is traceable.
TRANSITION: Dissolve.

## SEGMENT 13 [summary]: Summary and what comes next
### Scene 55  ·  55:35 to 56:38  ·  63 sec  ·  ~152 words
VISUAL: [slide] A summary card with six lines: construction and the analyst's role, language and culture, documentation, the four test levels, security, the test plan outline.
MOTION: Lines build one at a time on "construction", "documentation", "four levels", "security" and "test plan".
AVATAR: Full-screen presenter, steady and encouraging.
CAPTION NOTES: Say "Hofstede". Say "alpha" and "beta".
NARRATION: Let's pull it together. Construction builds the software, the documentation and the new procedures, and programming and testing are tightly coupled. While programmers code, the analyst assigns them, coordinates the work and manages the schedule, with configuration and change management keeping track of the evolving system. A language is chosen by criteria, and cultural differences described by Hofstede's dimensions affect distributed teams. System documentation serves programmers and is mostly produced during analysis and design. User documentation comes as reference, procedures and tutorials, with topics and navigation designed separately. Testing finds differences between actual and specified behavior and cannot prove there are none. Unit tests are black-box or white-box. Integration tests cover interface, use case, interaction and system interface. System tests cover requirements, usability, security, performance and documentation. Acceptance tests are alpha or beta. The Booking machine gives eight transitions to test and twenty-eight pairs that must be rejected. Security is designed in.
TRANSITION: Dissolve.

### Scene 56  ·  56:38 to 57:37  ·  58 sec  ·  ~141 words
VISUAL: [slide] Preview card for lecture fourteen B, "Test planning and defect tracking workshop", with a half-filled test plan and a defect moving through states.
MOTION: The half-filled plan builds on "test plan"; the defect card moves on "defect tracking".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Say "lecture fourteen B". Say "boundary values".
NARRATION: Next time is lecture fourteen B, a workshop. You will write a complete test plan for a PBMS release, derive test cases that trace back to requirements, and choose test inputs with partitions, boundary values, state transitions and decision tables. Then you will learn what a good defect report contains, why severity and priority are separate judgments, and how a defect moves through a lifecycle that is itself a state machine. Bring the one-page plan from today's activity, because you will extend it, not start again. Before then, open the test type finder on the lecture page and work through the practice situations until you stop missing any. And read the week overview for the discussion prompt, which asks about a bug you hit as a user and the level at which it should have been caught. See you next time.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "System construction: programming, documentation and testing", Week 14 Lecture A
- Construction board: three lanes, build, document and test, across months five to seven, with the ClassSpot sunset flag at month eight
- The analyst's three jobs during programming: assigning programmers, coordinating activities, managing the schedule
- Language criteria table: platform, team skills, libraries, maintainability, performance needs, integration, cost, longevity, with the Pulse reading
- Hofstede's six dimensions: power distance, individualism, masculinity, uncertainty avoidance, long-term orientation, indulgence, with the caution "national averages, not individuals"
- Documentation map: system documentation, and user documentation as reference, procedures and tutorials, with the Pulse examples
- Topics plus navigation controls, and the three ways in: commands and menus, tasks, important terms
- The test pyramid with the four levels and the test types at each level
- Unit, integration, system and acceptance tables with the plan source and when to use each type
- The thirty-five-pair Booking grid: seven with a transition, twenty-eight rejected, and the open question for Waitlisted on classEnds
- Security card: authentication, authorization, access control, encryption, and the three control kinds
- One-page test plan template with eight rows, and the worked example table of eight tests for the check-in rule
- Pause cards: question the language proposal, and classify the test

## ASSETS NEEDED
- Export the three diagrams from the site: w14a-test-pyramid.svg, w14a-documentation-map.svg and w14a-booking-test-grid.svg
- Screen-record the test-type-finder widget: Finder mode with the black-box and alpha cards, then Practice mode with one correct and one wrong answer and the score line
- Build the running Pulse Fitness board: the three lanes, the criteria table, the test plan template rows and the eight-row worked example table
- Animated flows: two programmers colliding on one file, stubs swapped for real classes with ticks, the payment gateway reply and timeout, the thirty-five-pair grid filling
- B-roll or illustrations: a front-desk tablet at a studio entrance, a printed procedure card beside a console, a locked studio back room, a role matrix, a stopwatch beside a console

## CHAPTER LIST
- 00:00 Cold open: A tablet, a cancelled booking and a Saturday morning
- 01:06 What you will be able to do
- 02:05 Construction, and the analyst's job while others program
- 07:45 Choosing a language, and culture on the team
- 13:34 Pause and try: question the language proposal
- 15:25 Documentation: system and user
- 22:16 Testing: purpose, four levels and unit tests
- 28:13 Integration and system testing
- 34:47 Pause and try: classify the test
- 37:13 Acceptance testing, security and the test plan
- 45:12 Pulse Fitness worked example: one rule through every level
- 52:26 Common mistakes
- 55:35 Summary and what comes next

