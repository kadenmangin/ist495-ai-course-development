# Week 04 · Lecture A script: Systems development methodologies

STATUS: deck-based
WORDS: 8127
RUNTIME: 60:03

## SEGMENT 1 [cold-open]: How are we going to build this?
### Scene 1  ·  00:00 to 01:10  ·  70 sec  ·  ~170 words
VISUAL: [slide] Title card "Systems development methodologies", then a split frame: on the left a thick stack of signed documents, on the right a phone showing a rough booking screen. A date badge reads "ClassSpot ends in eight months".
MOTION: Title builds in on "Pulse Fitness"; the document stack slides in on "write everything down first"; the phone slides in on "something I can click"; the date badge pulses on "eight months".
AVATAR: Picture-in-picture bottom-right, warm and direct, leaning in as if telling a story.
CAPTION NOTES: Spell "Pulse Fitness", "ClassSpot" and "Renee Okafor" exactly. Expand SDLC on first use.
NARRATION: It is the second week of the Pulse Fitness project, and Renee Okafor, the owner, asks the new systems analyst a simple question. How exactly are we going to build this? Two people answer at once. The operations lead says write everything down first, get it signed off, and only then start building. The Riverside studio manager says give me something I can click next month, and I will tell you what is wrong with it. Here is the uncomfortable part. Both of them are right, about something. The first is protecting the budget and the date. The second is protecting against building the wrong thing. ClassSpot ends in eight months, and that date does not move. So the method you choose decides what gives way, and when you find out. Today you learn the main systems development methodologies, the family each belongs to, what each one is good at, and a way of reasoning to your own answer. By the end, you can answer Renee with reasons, not slogans.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:10 to 02:07  ·  57 sec  ·  ~138 words
VISUAL: [slide] Five objectives appear one at a time with the course objective tag CO-1 in the corner.
MOTION: Each bullet slides in on its keyword: "classify", "describe", "explain", "justify".
AVATAR: Full-screen presenter, calm and organized, gesturing to each item.
CAPTION NOTES: Expand SDLC, RAD, XP and UP on first use in captions if shown.
NARRATION: By the end of this lecture you will be able to do five things. First, classify a methodology two ways: by how it breaks a problem apart, as process-centered, data-centered or object-oriented, and by how it paces the work, as plan-driven or adaptive. Second, describe waterfall, parallel development and the rapid application development family, including their real strengths and their real costs. Third, explain the four values and twelve principles of the Agile Manifesto, the four values of Extreme Programming, and the roles, events and artifacts of Scrum. Fourth, describe DevOps, custom methodologies, and the phases and workflows of the Unified Process. Fifth, and most important, justify a methodology for a described project, using clarity of requirements, risk, schedule pressure, team size and user availability, and name the trade-off you are accepting. This lecture supports course objective one.
TRANSITION: Cut.

## SEGMENT 3 [content]: Why methodologies exist, and three ways to break a problem apart
### Scene 3  ·  02:07 to 03:24  ·  77 sec  ·  ~185 words
VISUAL: [slide] Left: the four SDLC phases from the previous lecture as a simple row. Right: a stacked label that reads "SDLC says what" over "Methodology says how, in what order, with which techniques".
MOTION: The SDLC row appears on "plan, analyze, design, implement"; the second label drops in on "how".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Expand SDLC as "systems development life cycle" on first use.
NARRATION: Last lecture you met the systems development life cycle, the SDLC. Plan, analyze, design, implement. That tells you what has to happen on any project. It does not tell you how to sequence those activities, how long to spend in each, what to write down, who signs what, or how often users see anything. That is the job of a methodology. A methodology is an agreed way of working through the life cycle. It fixes the order of the work, the deliverables, the techniques, the roles and the tools. Why have one at all? Because the alternative is improvising. Without a shared method, every project invents its own habits, deliverables are inconsistent, and what the team learned walks out the door when people leave. A methodology is a repeatable pattern that a new analyst can learn in a week. Now, inside any methodology there are really two separate questions, and keeping them apart will save you a lot of confusion. The first is what we break the problem into. The second is how we order and pace the work. Let us take the first one.
TRANSITION: Dissolve.

### Scene 4  ·  03:24 to 04:31  ·  67 sec  ·  ~163 words
VISUAL: [diagram-build] The decomposition diagram, built left to right. First the process-centered panel with three rounded steps and arrows, labeled Check capacity, Record booking, Send confirmation.
MOTION: Panel one builds on "check capacity"; arrows draw on "in what order"; the panel highlights on "scattered".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "process-centered" with the hyphen. Show the diagram w04a-decomposition.svg.
NARRATION: The first tradition is process-centered. Here the core of your thinking is the process model, which captures what the system does, step by step. Picture the Pulse Fitness booking problem as a chain. Check capacity. Record the booking. Send a confirmation. Each step takes data in and puts data out, and you draw those flows in a data flow diagram. This view is natural, and it is easy to explain to a sponsor, because it reads like a procedure. Its weakness shows up later. The same piece of data, say a member's booking status, gets touched by many different processes. The check-in step reads it, the cancellation step changes it, the reporting step counts it. When the rule about that data changes, you hunt through every process that touches it. The data is scattered across the steps. Process-centered methodologies were the mainstream of structured design for a long time, and plenty of legacy systems you will meet in industry were designed this way.
TRANSITION: Push.

### Scene 5  ·  04:31 to 05:43  ·  72 sec  ·  ~173 words
VISUAL: [diagram-build] Continue the decomposition diagram: the data-centered panel appears with Member, Booking and ClassSession boxes and one-to-many lines; then the object-oriented panel with the Booking class box showing attributes and operations.
MOTION: Entities appear on "what we store"; the lines draw on "one to many"; the class box expands on "data and behavior travel together".
AVATAR: Voice-only over visuals, then picture-in-picture for the last two sentences.
CAPTION NOTES: Spell "ClassSession" and "Booking" as class names, one word each.
NARRATION: The second tradition is data-centered. Now the data model is the foundation. You ask what the system must store and how the records relate. Members, bookings and class sessions, with one member having many bookings and one class session having many bookings. The data stays stable even when the processes around it change, which is a real strength. The weakness is the mirror image of the first one. Behavior, the rules about what can happen to the data, tends to live somewhere else and can get hidden. The third tradition is object-oriented. An object bundles data and the behavior that acts on that data together. A Booking object holds its own status and knows how to confirm itself, cancel itself and check in. You break the problem into things that exist in the business, and each thing owns its data and its rules. That is why this course uses UML, the Unified Modeling Language, which is the standard notation for object-oriented models. Process, data, object. Three ways to carve up the same problem.
TRANSITION: Dissolve.

### Scene 6  ·  05:43 to 06:50  ·  67 sec  ·  ~162 words
VISUAL: [side-by-side] Two axes on one slide. Vertical axis: "What do we break the problem into?" with three labels. Horizontal axis: "How do we order and pace the work?" from "Plan-driven" to "Adaptive", with waterfall at the left, RAD and agile toward the right, and the Unified Process in the middle.
MOTION: The horizontal axis draws on "second question"; the method labels land on "plan-driven" and "adaptive"; a caution tag appears on "data-centric".
AVATAR: Picture-in-picture bottom-right, with a note of caution.
CAPTION NOTES: Spell "plan-driven" and "adaptive" with the hyphen where shown.
NARRATION: The second question is about pacing. A plan-driven method, also called predictive, finishes analysis and design before building, and treats change as an exception to be controlled. An adaptive method builds in short cycles, expects requirements to move, and re-plans often. Waterfall and parallel development sit at the plan-driven end. Rapid application development and the agile methods sit toward the adaptive end. The Unified Process lives in the middle, iterative but with real structure. Now a note of caution about terminology. Some course summaries describe rapid application development as data-centric, because the early tool sets were built around data models and code generators. That is a historical association. It is more useful to treat rapid application development as an answer to the pacing question, getting working pieces to users sooner. It can be paired with any way of carving up the problem. Keep the two questions separate. Decomposition tells you what your models look like. Pacing tells you when users see something.
TRANSITION: Dissolve.

### Scene 7  ·  06:50 to 07:12  ·  22 sec  ·  ~53 words
VISUAL: [slide] Recap card with two bullets: "Process, data or object: how you decompose" and "Plan-driven or adaptive: how you pace".
MOTION: Bullets appear on "decompose" and "pace".
AVATAR: Full-screen presenter, brisk.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. A methodology fixes the order, the deliverables, the techniques and the roles. It answers two questions. How do we break the problem apart, by process, by data or by object? And how do we pace the work, plan-driven or adaptive? Keep those apart and the rest of the lecture gets much easier.
TRANSITION: Cut.

## SEGMENT 4 [content]: Structured design: waterfall and parallel development
### Scene 8  ·  07:12 to 08:19  ·  67 sec  ·  ~162 words
VISUAL: [flow-animation] A classic waterfall staircase: Plan, Analyze, Design, Implement, with a thick document icon passing down each step and a sponsor's signature stamp at each handoff.
MOTION: Steps cascade on "one phase after another"; a document icon lands on each step on "approved"; a faint upward arrow draws on "going back".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "waterfall" in lower case unless starting a sentence.
NARRATION: Let us start with the oldest structured method, waterfall. The idea is beautifully simple. You finish planning, then you finish analysis, then you finish design, then you build. Each phase produces a deliverable, and that deliverable is reviewed and approved by the project sponsor before the next phase is allowed to start. Think of water going over a series of ledges. It falls from one level to the next, and it does not flow back uphill. In the early days of computing this was a huge improvement on improvising. Everybody could see the stages, the paperwork told you where you were, and nobody started programming before somebody had decided what to program. For Pulse Fitness, a waterfall plan would look very much like the timeline in the case packet. Planning and feasibility in the first two months, requirements next, then analysis, design, construction and testing, and finally installation at the studios. It looks orderly, and for the right project it genuinely is.
TRANSITION: Dissolve.

### Scene 9  ·  08:19 to 09:29  ·  70 sec  ·  ~169 words
VISUAL: [slide] A tall stack of deliverables labeled "Requirements specification", "Design document", "Test plan", beside a sponsor figure with a pen and a clock.
MOTION: Documents stack up on "very long"; the clock ticks forward on "weeks of review"; a lock icon closes on "approved".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Notice what drives the rhythm: the deliverables. Each phase ends in a document, and in a real waterfall project those documents are long. A requirements specification can run to hundreds of pages. The sponsor is asked to read it, understand it and approve it, and the approval is the gate that lets the next phase begin. Two consequences follow. The first is that the approval carries weight. Once a requirement is signed, changing it means reopening documents that other documents depend on, so changes are slowed down on purpose. That is a feature if you are worried about scope creep, and a problem if the world is moving. The second is that going back is hard. If design reveals that analysis missed something, the team has to climb back up the waterfall, and everything built on the old assumption has to be reconsidered. That difficulty is not an accident. It is the price of the structure, and it is the first thing you should weigh when someone proposes waterfall.
TRANSITION: Dissolve.

### Scene 10  ·  09:29 to 10:37  ·  68 sec  ·  ~164 words
VISUAL: [side-by-side] Two columns titled "Real advantages" and "Real disadvantages" with matching rows. Advantages: requirements known before coding, minimized changes, audit trail, clear handoffs. Disadvantages: no working software until the end, heavy documents, hard to go back, long gap before delivery.
MOTION: Left column rows appear on "audit trail"; right column rows appear on "wrong assumptions"; a balance icon centers on "depends on the project".
AVATAR: Picture-in-picture bottom-right, even-handed.
CAPTION NOTES: None.
NARRATION: Waterfall deserves a fair hearing, because it is the right answer more often than fashion admits. Its first advantage is that requirements are identified long before programming begins, so everyone knows what is being built. Its second is that changes to those requirements are kept to a minimum, which makes a budget or a fixed-price contract far easier to write and to defend. Add an audit trail, because the approved documents show who decided what, and clean handoffs between specialist teams, which matters in big organizations and outsourced work. Now the costs. Users see no working software until the very end, so a wrong assumption is discovered at the moment it is most expensive to fix. The long documents are tiring, and a sponsor can approve a page they have not fully understood. And there is a long gap between analysis and delivery, during which the business can change. Which side wins depends on the project, and that is the whole theme of today.
TRANSITION: Dissolve.

### Scene 11  ·  10:37 to 11:38  ·  61 sec  ·  ~147 words
VISUAL: [whiteboard] Whiteboard titled "Pulse Fitness: waterfall, month by month". A horizontal bar for eight months with phases; a red marker at month eight labeled "first time instructors touch it".
MOTION: Bars draw on "month by month"; the red marker drops on "first time"; a speech bubble appears on "hold spots for my regulars".
AVATAR: Picture-in-picture bottom-right, a little rueful.
CAPTION NOTES: This starts the running whiteboard. Spell "Pulse Fitness".
NARRATION: Let us put a Pulse Fitness story on that cost. Imagine the team runs pure waterfall. Requirements are gathered in months two and three and signed off. Design finishes in month six. Instructors, who are attached to ClassSpot and worried about losing their regulars, are interviewed once and never see a screen. In month eight, during testing, an instructor sits down at the finished booking screen and says, I cannot hold a spot for my regulars. Nobody wrote that down, because nobody could picture the screen. The requirement is real, and it touches requirements, design and code, all of them signed. The date, though, has not moved. ClassSpot ends this month. Notice the lesson. The problem was not that the analysts were careless. The problem was when the evidence arrived. Waterfall postpones the only evidence that settles this kind of question: real people using the real thing.
TRANSITION: Dissolve.

### Scene 12  ·  11:38 to 12:40  ·  62 sec  ·  ~151 words
VISUAL: [diagram-build] A general design box at the top splitting into four parallel tracks: Booking, Front-desk console, Equipment tracking, Reporting, converging into an Integration step at the bottom. A shared database icon under all four.
MOTION: The general design splits on "one general design"; four tracks run on "at the same time"; the shared database highlights on "all four read the same".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Front-desk console".
NARRATION: Now the second structured method, parallel development. It targets one of waterfall's biggest problems, the long wait between analysis and delivery. The team does one general design for the whole system. Then it divides the project into subprojects, and separate sub-teams design and build their subprojects at the same time. At the end, the pieces are integrated. The advantages are easy to see. Calendar time shrinks, because several things happen at once, and the business has less time to change its mind while the project runs. At Pulse Fitness you could imagine four tracks after one general design. Booking, the front-desk check-in console, equipment tracking and reporting. Four sub-teams, four tracks, running side by side. It looks efficient. But all four tracks read the same member and booking records, and if the general design is vague about what a booking is, each team will quietly build its own idea of one.
TRANSITION: Dissolve.

### Scene 13  ·  12:40 to 13:01  ·  21 sec  ·  ~51 words
VISUAL: [slide] Recap: "Waterfall: stable, documented, contract-friendly; late feedback." "Parallel: shorter calendar; works only if the pieces are truly independent."
MOTION: Lines appear on "waterfall" and "parallel".
AVATAR: Full-screen presenter, brisk.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Waterfall runs phases in strict sequence with approved deliverables. It is strong when requirements are stable and weak on late feedback. Parallel development builds independent subprojects at the same time to shorten the calendar, but it only works when the pieces really are independent and the shared design is solid.
TRANSITION: Cut.

## SEGMENT 5 [content]: Rapid application development: phased, prototyping, throwaway
### Scene 14  ·  13:01 to 14:07  ·  66 sec  ·  ~160 words
VISUAL: [slide] A heading "RAD: get something into users' hands sooner" with three ingredient icons: CASE tools, JAD session (people around a table), prototype (a rough screen).
MOTION: Ingredient icons appear on "tools", "joint sessions" and "prototypes" in turn; a warning triangle appears on "expectations".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand CASE as "computer-aided software engineering" and JAD as "joint application design" on first use; RAD as "rapid application development".
NARRATION: Rapid application development, or RAD, is a family of methodologies that grew up as a reaction to long, document-heavy projects. The shared aim is simple. Get working software in front of users sooner, and let their reactions steer what comes next. Most RAD approaches lean on three ingredients. First, computer-aided software engineering tools, called CASE tools, which help draw models and generate parts of the system. Second, joint application design, or JAD, which are structured sessions where users and analysts make decisions together in the same room. We will cover JAD properly in the next lecture. Third, prototypes, which are working or semi-working models that users can touch. RAD comes with a characteristic pitfall, and it is not technical. It is managing user expectations. A prototype that looks polished convinces everyone the system is nearly finished, so a user who has seen a good screen assumes the real thing is a week away. Remember that, because it will come back.
TRANSITION: Dissolve.

### Scene 15  ·  14:07 to 15:15  ·  68 sec  ·  ~164 words
VISUAL: [timeline] A timeline of version 1, version 2, version 3 as growing blocks. Version 1 contains "Booking and waitlist", version 2 adds "Check-in console", version 3 adds "Equipment and reporting". A small label shows "Riverside first".
MOTION: Version 1 appears on "most important functions"; version 2 and 3 stack on in turn; a caution note appears on "incomplete system".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "phased development".
NARRATION: There are three RAD variants, and the differences matter. The first is phased development. The analysis phase looks at the whole system, then the team divides it into versions. Version one delivers the most important functions. Once it is in use, work begins on version two, which adds more, and so on until the system is complete. The advantage is speed to something useful. Users start learning on real software early, and the business gets some value before the project ends. The cost is that people are working with a system that is not finished while later versions are being built, and you must plan the split into versions carefully, because a bad split leaves users with a half-system that does not actually help. For Pulse Fitness, a natural phasing is booking and the waitlist first, because that is where most of the complaints come from, then the check-in console, then equipment tracking and reporting. And you could release studio by studio, Riverside first.
TRANSITION: Dissolve.

### Scene 16  ·  15:15 to 16:20  ·  65 sec  ·  ~156 words
VISUAL: [flow-animation] A looping cycle: analysis, design, implementation shown as overlapping rings that grow into a final system; a rough "prototype 1" label becomes "product".
MOTION: The cycle rotates on "concurrently"; a quick-and-dirty label flashes on "quick and dirty"; the prototype grows into the product on "becomes the system".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "evolutionary prototyping" and show the alternate name "prototyping".
NARRATION: The second variant is prototyping, which some books call evolutionary prototyping. Here analysis, design and implementation are not separate phases at all. They happen together, in a cycle, repeated again and again. The team builds a first prototype quickly, with only the most important features. Users try it, say what is wrong, and the team refines it. The prototype never gets thrown away. It grows, round after round, until it becomes the system. The big advantage is how fast users get something real to react to. The disadvantage is the pace itself. When every round is a rush, there is little room for careful analysis or careful design, and a quick-and-dirty first version can quietly harden into the production system. Everyone agrees to clean it up later, and later does not arrive. This variant suits a small, well-understood tool with eager users. At Pulse Fitness, equipment tracking is the candidate, grown with the four facilities coordinators.
TRANSITION: Dissolve.

### Scene 17  ·  16:20 to 17:27  ·  67 sec  ·  ~162 words
VISUAL: [side-by-side] Left: "Evolutionary prototype: first version of the product" with a house under construction. Right: "Throwaway prototype: a question-answering device" with a cardboard mock-up being binned and a lightbulb kept.
MOTION: The mock-up slides into the bin on "discarded"; the lightbulb stays on "what you learned"; a pair of arrows swaps on "purpose".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "throwaway".
NARRATION: The third variant looks similar and has a completely different purpose. In throwaway prototyping, the team still does a thorough analysis and design. But inside those phases, it builds small, disposable prototypes to settle specific questions about requirements or design. Does this waitlist screen make sense to instructors? Can the front desk understand this check-in flow in ten seconds? Once the question is answered, the prototype is discarded. You keep what you learned and throw away what you built. The balance is attractive. You get careful analysis, and you still get to test your ideas with real people before you commit. The cost is extra time, and a standing temptation to keep the throwaway code because it already works. Here is the distinction to hold on to. An evolutionary prototype is a first version of the product. A throwaway prototype is a way to ask a question. Teams that blur the two end up shipping code that was never meant to survive.
TRANSITION: Dissolve.

### Scene 18  ·  17:27 to 17:43  ·  16 sec  ·  ~38 words
VISUAL: [slide] Recap table with three rows: Phased, Prototyping, Throwaway, each with a one-line purpose.
MOTION: Rows appear on "phased", "prototyping" and "throwaway".
AVATAR: Full-screen presenter, brisk.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. RAD aims for working software sooner. Phased development delivers the system in versions. Prototyping grows a first version into the product. Throwaway prototyping builds disposable models to answer questions, then keeps the learning and discards the code.
TRANSITION: Cut.

## SEGMENT 6 [pause]: Pause and try: the waitlist argument
### Scene 19  ·  17:43 to 20:06  ·  144 sec  ·  ~57 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A question card with the Pulse Fitness logo placeholder and a countdown ring.
MOTION: The countdown ring runs on "two minutes"; the question text fades in on "which variant".
AVATAR: Voice-only over visuals, then silent during the countdown.
CAPTION NOTES: Spell "waitlist" as one word.
PAUSE: 120
QUESTION: Instructors disagree about how a waitlist should let regulars hold a spot, and the operations lead wants a written specification first. Which RAD variant would you use to settle the disagreement, what do you do with the artifact afterwards, and what expectation risk must you manage?
REVEAL: Throwaway prototyping. Build disposable mock-ups of the waitlist and hold-a-spot screens and test them with instructors. Keep what you learned, record the agreed rule in the requirements, and discard the mock-ups. Manage expectations by saying clearly that a mock-up is not a release date.
NARRATION: Pause the video and try this. Instructors cannot agree on how a waitlist should let regulars hold a spot, and the operations lead wants a full written specification first. Which rapid application development variant would you use, what do you do with the artifact afterwards, and what expectation risk do you need to manage? Take two minutes.
TRANSITION: Cut.

### Scene 20  ·  20:06 to 21:13  ·  67 sec  ·  ~162 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard. A hand-drawn mock-up of a waitlist screen is crossed out and replaced by a sticky note reading "Rule: regulars may hold a spot until twelve hours before class".
MOTION: The mock-up is crossed out on "discard"; the sticky note appears on "keep the learning"; a speech bubble from an instructor appears on "when can I see it".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: The twelve-hour rule is only an illustration for the exercise, not a case fact.
NARRATION: The best answer is throwaway prototyping. The disagreement is about what instructors need, and it is cheaper to test that with a mock-up than to argue about it on paper. You build two or three disposable waitlist screens, put them in front of a handful of instructors, and watch what they do. Then comes the part people skip. You write the agreed rule into the requirements, in plain words, and you discard the mock-ups. For illustration, imagine the rule that emerges is that a regular may hold a spot until some set time before class. That sentence is the real product of the exercise. The expectation risk is the one we flagged. A convincing mock-up makes instructors ask when they can use it. So you say, before the first session, that this is a question-answering device and not a release. If your answer was evolutionary prototyping, notice the risk. The mock-up would harden into the system before anyone had decided the rule.
TRANSITION: Dissolve.

## SEGMENT 7 [content]: Object-oriented analysis and design, and the Agile Manifesto
### Scene 21  ·  21:13 to 22:21  ·  68 sec  ·  ~164 words
VISUAL: [diagram-build] A Booking object drawn as a class box with its attributes and operations, beside a use-case oval labeled "Book a Class" and a stick figure labeled Member.
MOTION: The use-case oval and actor appear on "use-case driven"; the Booking class draws on "objects"; a trace line links the oval to the class on "trace".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand OOAD as "object-oriented analysis and design" on first use.
NARRATION: Back to decomposition for one more look. Object-oriented analysis and design, often shortened to OOAD, is the third family, and it is defined by three principles. The first is that it is use-case driven. A use case describes how a user interacts with the system to get something done. Book a Class. Check In at Front Desk. Use cases are the primary tool for stating what the system must do, and they are written so that stakeholders and programmers can both read them. Later, tests, designs and estimates trace back to a use case, which gives you a thread from the original need all the way to the code. Notice this is different from a long requirements document. A use case is small, concrete and about one goal. In Week five you will model use cases for Pulse Fitness yourself, with the Member and the Front-Desk Associate as actors, and you will see how a short list of them can organize the entire project.
TRANSITION: Dissolve.

### Scene 22  ·  22:21 to 23:24  ·  63 sec  ·  ~152 words
VISUAL: [diagram-build] Three stacked views drawn as translucent layers over the Pulse Fitness system: Functional view (use cases), Structural view (class diagram), Behavioral view (state machine of Booking).
MOTION: Layers peel in on "functional", "structural" and "behavioral"; the Booking state machine pulses on "changes state".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "architecture-centric".
NARRATION: The second principle is that OOAD is architecture-centric. The architecture of the evolving system drives how it is specified, built and documented, and you examine that architecture through three complementary views. The functional view takes the user's side of the glass. It shows what the system offers, and use case diagrams live here. The structural view looks inside. It shows classes, their attributes and operations, and the relationships between them. That is the class diagram you will build in Week six. The behavioral view shows the system in motion, with messages passed between objects and objects changing state over time. The Booking object moving from Requested to Confirmed to Checked In is a behavioral model, and you will draw it in Week seven. No single view is the architecture. You need all three, in the same way you need a floor plan, a wiring plan and a plumbing plan for a building.
TRANSITION: Dissolve.

### Scene 23  ·  23:24 to 24:32  ·  68 sec  ·  ~164 words
VISUAL: [slide] Three-point slide: "Iterative and incremental", with a small spiral of repeating passes, and below it a list of benefits: manageable modules, matches the real world, easier to discuss, reusable. A caution banner reads "OOAD models; it does not schedule".
MOTION: The spiral turns on "repeated passes"; benefits appear on "reusable"; the caution banner slides in on "it does not schedule".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: The third principle is that OOAD is iterative and incremental. The system is built in repeated passes. Each pass refines the models, and the system grows by increments, with testing and refinement going on all the way through rather than being saved for the end. The benefits are practical. Big problems break into modules small enough to understand. The objects correspond to things that exist in the business, so the models are easy to discuss with a studio manager. And well-designed classes can be reused in later systems. Now the honest caution. OOAD is mainly a way to model. By itself it does not tell you how long to plan, when to release, or how to run meetings. That is why it is nearly always combined with an iterative process, either the Unified Process, which we will reach shortly, or agile practices, which we turn to now. Think of OOAD as the vocabulary and the others as the grammar of how a project proceeds.
TRANSITION: Dissolve.

### Scene 24  ·  24:32 to 25:44  ·  72 sec  ·  ~175 words
VISUAL: [slide] Title "The Agile Manifesto, 2001" with four value pairs displayed as left-weighted scales: individuals and interactions over processes and tools; working software over comprehensive documentation; customer collaboration over contract negotiation; responding to change over following a plan.
MOTION: Each scale tips left on its own keyword: "individuals", "working software", "collaboration", "change".
AVATAR: Full-screen presenter, then picture-in-picture.
CAPTION NOTES: Show the four value statements exactly as the manifesto words them.
NARRATION: In 2001, a group of software practitioners who had each found their own way around heavyweight processes met and published the Agile Manifesto. It has four value statements, each shaped as we prefer this to that, and twelve supporting principles. The first value prefers individuals and interactions over processes and tools. A team that talks well beats a team with a perfect tool chain, because people adapt and procedures do not. The second prefers working software over comprehensive documentation. Progress is shown by something that runs, and documents are kept lean and useful. The third prefers customer collaboration over contract negotiation. The customer is a partner during the work, not an opponent to be argued with at the end. The fourth prefers responding to change over following a plan. A plan is the current best guess, and learning something that breaks it is a reason to steer, not to hide. One detail that matters. The manifesto says the items on the right still have value. It prefers the left, it does not abolish the right.
TRANSITION: Dissolve.

### Scene 25  ·  25:44 to 26:54  ·  70 sec  ·  ~169 words
VISUAL: [chart] A four-quadrant chart grouping the twelve principles into four themes: deliver value early and often; stay close to the business and welcome change; respect people and pace; build well and keep learning. Each quadrant lists short paraphrases.
MOTION: Quadrants light up in turn on "value early", "close to the business", "people and pace" and "build well"; a red strike appears over "no planning" on "myth".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: These are paraphrased principles; do not show the manifesto wording.
NARRATION: The twelve principles fall into four themes. First, deliver value early and often. Satisfy the customer with useful software, released in short cycles of weeks, and treat working software as the main measure of progress. Second, stay close to the business and welcome change. Treat a late requirement as information, not an insult. Put business people and developers together every day, and prefer face-to-face conversation to long memos. Third, respect the people and the pace. Build around motivated people, trust them, and keep a pace that everyone could sustain indefinitely. Fourth, build well and keep learning. Attend to technical excellence, practice simplicity, which means maximizing the work you do not have to do, let architectures and requirements emerge from self-organizing teams, and stop at regular intervals to tune how you work. Notice what is missing. Nothing here says no planning, no documentation or no contracts. Agile teams plan constantly, over shorter horizons. And agile is a family of values, not a single method. Sprints, for example, belong to Scrum.
TRANSITION: Dissolve.

### Scene 26  ·  26:54 to 27:08  ·  14 sec  ·  ~34 words
VISUAL: [slide] Recap: "OOAD: use-case driven, architecture-centric, iterative and incremental." "Agile: four values, twelve principles, a family not a recipe."
MOTION: Lines appear on "OOAD" and "agile".
AVATAR: Full-screen presenter, brisk.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Object-oriented analysis and design is use-case driven, architecture-centric and iterative. The Agile Manifesto offers four values and twelve principles, and it is a family of ideas, not a single recipe. Preferences, not prohibitions.
TRANSITION: Cut.

## SEGMENT 8 [content]: Extreme Programming and Scrum
### Scene 27  ·  27:08 to 28:19  ·  71 sec  ·  ~171 words
VISUAL: [slide] Four large words in a row: Communication, Simplicity, Feedback, Courage, each with a small icon.
MOTION: The words appear one at a time on "communication", "simplicity", "feedback" and "courage".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand XP as "Extreme Programming" on first use. Spell "Extreme Programming".
NARRATION: Extreme Programming, called XP, is an agile approach concentrated on engineering practice. It rests on four values. Communication means that everyone sees the same picture of the system, which is why XP teams pair up to program, keep a customer representative close, and share ownership of the code. Simplicity means building only what today's need requires. Keep it simple, and resist the urge to build for a future that may never come. Feedback means learning quickly whether you are right, through automated tests, frequent integration, small releases and short planning cycles. And courage means changing code when it needs changing, discarding work that does not hold up, and telling the truth about progress and estimates. Notice how the last two depend on each other. You can only be courageous about rewriting a risky part of the system if automated tests will tell you within minutes whether you broke something. Without that feedback, courage is just recklessness. XP fits small teams of motivated people working on systems whose requirements will keep shifting.
TRANSITION: Dissolve.

### Scene 28  ·  28:19 to 29:24  ·  65 sec  ·  ~158 words
VISUAL: [screen-recording] A developer-style terminal view, schematic, with one failing test labeled "a booking requested for a full class ends in Waitlisted" turning from red to green after a short code fragment.
MOTION: The failing test appears on "write the test first"; the bar turns green on "simplest code that passes"; a refactor arrow loops on "refactor".
AVATAR: Voice-only over visuals.
CAPTION NOTES: This is a schematic illustration, not real code. Spell "Waitlisted" as the state name.
NARRATION: Here is what that looks like at Pulse Fitness. Suppose the team is building the rule that decides what happens when a member requests a spot in a class that is already full. From the Booking state machine, we know the request should end in the Waitlisted state. An XP developer starts by writing a test that says exactly that. A booking requested for a full class ends in Waitlisted. The test fails, because the code does not exist. Then she writes the simplest code that makes the test pass, nothing more. Then she runs all the tests together, and every earlier test still passing tells her she has broken nothing. Then she cleans up the code, which XP calls refactoring, and runs the tests again. That small loop, test, simplest code, refactor, repeated hundreds of times, is why XP teams can accept changing requirements without fear. The tests are the safety net that makes the changes affordable.
TRANSITION: Dissolve.

### Scene 29  ·  29:24 to 30:29  ·  64 sec  ·  ~155 words
VISUAL: [diagram-build] A Scrum team diagram: Product Owner at the left with a backlog list, Scrum Master in the center with a small shield icon, Developers as a group on the right, all inside one rounded boundary labeled "Scrum team".
MOTION: The owner and backlog appear on "Product Owner"; the shield appears on "removes obstacles"; the group boundary draws on "self-managing".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Scrum Master" and "Product Owner" with capitals.
NARRATION: Now Scrum. Scrum is a lightweight framework for developing complex products in short cycles. It is defined by a small number of roles, events and artifacts, not by engineering practices. There are three roles. The Product Owner is one person, accountable for maximizing the value of the product. The Product Owner owns the product backlog, orders it, and speaks for the stakeholders. The Scrum Master is accountable for the team's effectiveness in using Scrum. That means coaching, removing obstacles and protecting the team's focus. It is a servant leader, not a project manager who assigns tasks. The developers are the people who build each increment. They are cross-functional and self-managing, which means they decide how to turn backlog items into working software. Now a correction. Some materials call Scrum the most chaotic methodology and say it has no leader. Neither is accurate. Scrum is quite structured. What it lacks is a manager handing out tasks.
TRANSITION: Dissolve.

### Scene 30  ·  30:29 to 31:38  ·  70 sec  ·  ~169 words
VISUAL: [flow-animation] A sprint cycle: Product Backlog on the left feeds Sprint Planning, then a sprint ring with a Daily Scrum tick every day, ending in Sprint Review and Sprint Retrospective, and an Increment emerging at the bottom.
MOTION: The backlog feeds planning on "sprint planning"; the ring spins on "fixed length"; the increment drops out on "usable".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell the five events exactly: Sprint, Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective.
NARRATION: The work happens in sprints. A sprint is a fixed-length cycle, one month or less, that ends with a usable increment of the product. Inside the sprint, there are four recurring events. In Sprint Planning, the team chooses what it will build and how. The Daily Scrum is a short daily check-in among the developers to coordinate the next day. At the Sprint Review, the team shows the increment to stakeholders and gathers feedback. At the Sprint Retrospective, the team inspects its own way of working and decides what to change. Three artifacts carry the work. The Product Backlog is the ordered list of everything that might be built. The Sprint Backlog is the items chosen for this sprint with a plan to deliver them. The Increment is the usable result. For Pulse Fitness, a sprint goal might be that a member can join the waitlist for a full class. Instructors react at the Sprint Review, and the retrospective asks whether the front desk can learn the screens quickly.
TRANSITION: Dissolve.

### Scene 31  ·  31:38 to 32:41  ·  63 sec  ·  ~152 words
VISUAL: [side-by-side] Two columns. Scrum: manages the work, cadence, backlog, roles. XP: engineering discipline, tests, pairing, integration. A plus sign joins them; a warning label under Scrum alone reads "fast at first, slower later".
MOTION: Columns appear on "manages the work" and "engineering discipline"; the plus sign joins them on "complement"; the warning fades in on "slower later".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Scrum and XP are not rivals. They answer different questions. Scrum manages the work. It gives you cadence, a backlog and a small set of roles. XP supplies engineering discipline. It tells you how to write code that stays changeable. Many teams combine them, running Scrum's rhythm with XP's tests and integration. A team that runs Scrum without engineering discipline can look fast for a few sprints, then slow down as defects pile up and every change becomes risky. Scrum has genuine challenges worth knowing. It works best with one team of about ten people or fewer, so larger efforts need several teams and a scaling approach. It needs a Product Owner who is truly available, because a backlog nobody can order starves the team. And it asks the organization to let the team manage itself, which some managers find harder than any technique. These are practical limits, not signs of chaos.
TRANSITION: Dissolve.

### Scene 32  ·  32:41 to 33:00  ·  18 sec  ·  ~44 words
VISUAL: [slide] Recap: "XP: communication, simplicity, feedback, courage." "Scrum: Product Owner, Scrum Master, developers, fixed sprints, self-managing."
MOTION: Lines appear on "XP" and "Scrum".
AVATAR: Full-screen presenter, brisk.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Extreme Programming builds on communication, simplicity, feedback and courage, with tests as the safety net. Scrum is a lightweight framework with a Product Owner, a Scrum Master and developers, fixed-length sprints and self-managing teams. It is structured, not chaotic. The two combine well.
TRANSITION: Cut.

## SEGMENT 9 [content]: DevOps, custom methodologies and the Unified Process
### Scene 33  ·  33:00 to 34:05  ·  65 sec  ·  ~158 words
VISUAL: [diagram-build] Two groups, Developers and Operations, drawn on opposite sides of a wall with a package passing over it. Then the wall dissolves and the two groups merge into one team around a loop.
MOTION: The package is thrown on "hand it over"; the wall fades on "share responsibility"; a loop draws around the merged team on "continuous".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand DevOps as "development and operations" on first use.
NARRATION: Next, DevOps. Traditionally, development teams build software and hand it over to operations staff, who run it. The handoff is where releases become slow and risky. Developers say it worked on my machine. Operations says it breaks in production. DevOps joins development and operations into one effort, so operations people are part of the team, and everybody shares responsibility for the system once it is live. It draws on agile ideas and on lean manufacturing, which pursues a steady flow of small batches and the removal of waste. The goal is to shorten the distance between a change that someone wrote and a change that is safely running for real users. Notice that this is not a way to discover requirements. DevOps is a cross-cutting set of practices. It pairs with almost any development approach, which is why it is often better described as a cultural and technical practice than as a methodology on a par with waterfall.
TRANSITION: Dissolve.

### Scene 34  ·  34:05 to 35:15  ·  70 sec  ·  ~170 words
VISUAL: [flow-animation] A pipeline: commit, automatic build, automatic tests, release candidate, deployment to Riverside, monitoring dashboard, with a feedback arrow returning to developers.
MOTION: The pipeline lights up on "every merge"; the deployment arrow lands on "studio by studio"; the feedback arrow returns on "before members notice".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Expand CI as "continuous integration" and IaC as "infrastructure as code".
NARRATION: The core practices are easy to name. Continuous integration means developers merge small changes into a shared code base often, and every merge triggers an automatic build and test run. Continuous delivery means the software is always kept in a releasable state. Continuous deployment goes a step further, so every change that passes the automated checks goes to production without a manual release ceremony. Monitoring and logging mean the running system reports its own health, so the team finds problems before users do. And infrastructure as code means servers and environments are described in version-controlled files, so they can be rebuilt reliably. Another correction. Some summaries list Disciplined Agile Delivery and the Scaled Agile Framework as the two main approaches of DevOps. They are better described as frameworks for scaling agile across larger organizations, and either may include DevOps practices. For Pulse Fitness, the payoff is the rule that go-live must not disrupt active bookings. Small, tested releases, rolled out studio by studio, are far safer than one big switch.
TRANSITION: Dissolve.

### Scene 35  ·  35:15 to 36:19  ·  64 sec  ·  ~155 words
VISUAL: [slide] A mixing board with sliders labeled "Modeling: use cases and classes", "Delivery: short iterations", "Governance: phase gates", "Engineering: tests". A note reads "Keep the purpose of each practice".
MOTION: Sliders move into place on "high-level framework"; the note appears on "keep the purpose"; one slider drops to zero with a red flag on "dropping the tests".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Very few organizations follow a textbook method to the letter. A custom methodology starts from a high-level framework and adapts it to the context, the system and the team. A common pattern combines two ideas from this lecture. Object-oriented modeling supplies structure, with use cases and a class model, and agile delivery supplies the rhythm, with short iterations that produce working software. Customizing is legitimate, but it takes discipline. Keep the purpose of every practice you adopt, so you know why the daily meeting exists. Write down what you chose and why, so the next team does not have to guess. And revisit the choice at regular retrospectives. The classic failure is cherry-picking. A team adopts the comfortable practices, such as short daily meetings and a task board, while dropping the ones that keep quality up, such as automated tests. Six months later it is moving fast in a direction that nobody can safely change.
TRANSITION: Dissolve.

### Scene 36  ·  36:19 to 37:19  ·  60 sec  ·  ~145 words
VISUAL: [diagram-build] The Unified Process grid being built: four phase columns across the top, workflow rows down the side. First only the phase headers and the iteration boxes appear.
MOTION: Phase headers appear on "four phases"; iteration boxes fill under each on "iterations"; the grid's vertical axis labels appear on "workflows".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand UP as "Unified Process" and UML as "Unified Modeling Language". Spell names: Grady Booch, Ivar Jacobson, James Rumbaugh.
NARRATION: The Unified Process, or UP, was developed by Grady Booch, Ivar Jacobson and James Rumbaugh, the same people who shaped the Unified Modeling Language. It maps out when and how to use UML techniques in an object-oriented project. The key idea is that it is two-dimensional. Time runs across phases, and the kind of work runs down workflows. There are four phases. Inception decides whether the project is worth doing. The team makes the business case, assesses technical, economic and organizational feasibility, and sets a rough scope. At Pulse Fitness, the feasibility analysis and project charter you already wrote are inception work. Elaboration comes next. It establishes the vision and the architecture, captures most of the requirements, plans the project in detail, and, crucially, goes after the biggest risks first. In elaboration, you prove the hard parts work before you commit to building everything else.
TRANSITION: Dissolve.

### Scene 37  ·  37:19 to 38:19  ·  60 sec  ·  ~145 words
VISUAL: [diagram-build] Continue the UP grid: construction and transition columns fill, then the ten workflows appear as rows, grouped under "Engineering" and "Supporting", with bars showing stylized emphasis.
MOTION: Construction bars grow on "build the remaining system"; transition bars grow on "deploy"; the two groups label on "supporting".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell the workflows: business modeling, requirements, analysis, design, implementation, testing, deployment, project management, configuration and change management, environment.
NARRATION: Construction is where most of the programming happens. The team builds the remaining system in iterations, with configuration and change management keeping the growing pile of work under control. Transition is about getting the system into users' hands. That means testing with real users, fixing defects, training, and deployment. Now the other dimension. The workflows come in two groups. The engineering workflows are business modeling, requirements, analysis, design, implementation, testing and deployment. The supporting workflows are project management, configuration and change management, and environment, which means the tools and process infrastructure the team works in. Every iteration passes through several of these workflows, in different amounts. Requirements work peaks in elaboration, but it never fully stops. Implementation peaks in construction, but some of it continues into transition. The bars on the grid show that shape, as a stylized picture of emphasis rather than measured effort.
TRANSITION: Dissolve.

### Scene 38  ·  38:19 to 39:18  ·  59 sec  ·  ~142 words
VISUAL: [side-by-side] Left: a wrong picture, four phases as consecutive waterfall steps labeled "Requirements, Design, Code, Test". Right: the correct grid. A red cross over the left, green tick over the right.
MOTION: The red cross lands on "waterfall with UML"; the tick lands on "phases are time"; a Pulse Fitness note appears on "payment gateway".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Mention that enhanced versions of UP add more; direct students to verify in DWT.
NARRATION: Two warnings about UP. First, phases are not workflows. Elaboration is a stretch of time. Requirements is a kind of activity that appears in several phases. That is why the common claim that UP is just waterfall with UML diagrams is wrong. In UP, you can discover a requirement in construction, and you do the requirements work then. Second, UP exists in enhanced forms that extend it beyond delivery, with a production phase and extra enterprise workflows. If you need the exact list, verify it against the course text. For Pulse Fitness, elaboration is where you test the riskiest assumptions early. Can the booking system really integrate with the existing payment gateway? Does the Booking state machine handle the waitlist, the cancellations and the no-shows? You want those answers in the first months, while there is still time to change the design.
TRANSITION: Dissolve.

### Scene 39  ·  39:18 to 39:36  ·  18 sec  ·  ~44 words
VISUAL: [slide] Recap: "DevOps: dev and ops as one team, continuous integration and delivery." "Custom: adapt a framework, keep each practice's purpose." "UP: four phases, ten workflows."
MOTION: Lines appear on "DevOps", "custom" and "UP".
AVATAR: Full-screen presenter, brisk.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. DevOps unites development and operations with continuous integration, delivery and monitoring. A custom methodology adapts a framework to context but keeps each practice's purpose. The Unified Process has four phases and ten workflows, and phases are time while workflows are kinds of work.
TRANSITION: Cut.

## SEGMENT 10 [pause]: Pause and try: the equipment tracker
### Scene 40  ·  39:36 to 42:00  ·  144 sec  ·  ~57 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A question card showing five factor sliders for the Pulse equipment tracker already set: clarity four, risk one, schedule pressure two, team size one, user availability five.
MOTION: The sliders slide to their values on "five factors"; the countdown ring starts on "two minutes".
AVATAR: Voice-only over visuals, then silent during the countdown.
CAPTION NOTES: None.
PAUSE: 120
QUESTION: The equipment-tracking tool replaces a paper binder. Requirements are fairly clear, risk is low, schedule pressure is mild, the team is tiny, and the four facilities coordinators are eager and available. Which methodology would you pick, and which two factors drive your choice?
REVEAL: Evolutionary prototyping, a RAD variant, with agile a close second. The two strongest drivers are user availability, which lets users steer a rough first version, and the combination of small team and low risk, which makes a quick first version safe to grow.
NARRATION: Pause the video and try this before I show you the rules. The equipment tracker replaces a paper binder. Requirements are fairly clear, risk is low, schedule pressure is mild, the team is tiny, and four facilities coordinators are eager and available. Which methodology would you pick, and which two factors drive that choice? Take two minutes.
TRANSITION: Cut.

### Scene 41  ·  42:00 to 43:02  ·  62 sec  ·  ~151 words
VISUAL: [whiteboard] The running whiteboard: the equipment-tracking row appears with the five ratings and a circled "Evolutionary prototyping" beside an arrow to "Agile" as runner-up.
MOTION: The row writes in on "equipment tracking"; the circle draws on "evolutionary prototyping"; two factors underline on "availability".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "facilities coordinators".
NARRATION: A strong answer is evolutionary prototyping, with agile close behind. Here is the reasoning. The users are eager and nearby, so they can steer a rough first version, and that is the single biggest driver. The second is that the team is tiny and the risk is low. A quick first version is safe to grow, because a mistake in it is cheap and visible. Requirements are fairly clear, so you are not guessing what an equipment record is. You are mostly discovering which fields the coordinators really use and how fast they want to log a broken treadmill. Notice what is not driving the choice. There is no heavy documentation duty, no huge team to coordinate, and no big technical unknown. That is a different profile from billing, and it should give a different answer. Hold on to that thought, because the next section turns this intuition into explicit rules.
TRANSITION: Dissolve.

## SEGMENT 11 [content]: Choosing a methodology
### Scene 42  ·  43:02 to 44:03  ·  61 sec  ·  ~147 words
VISUAL: [slide] A long horizontal spectrum from "Plan-driven" to "Adaptive" with the methods placed along it, and below it the five factors as icons: clarity, risk, schedule, team size, users.
MOTION: Methods land on the spectrum on "plan-driven" and "adaptive"; factor icons appear on "five factors"; the word "bet" pulses on "which bet".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: No methodology is best in general. Each is a bet about what will be hardest on your project, and the useful question is which bet fits this one. Five factors do most of the work, and each has a reasoning rule. Factor one is requirements clarity. If requirements are stable and well understood, planning up front pays off, and waterfall or parallel development make sense. If they are fuzzy, you need a way to learn quickly, and prototypes and short agile cycles provide it. Factor two is risk and novelty. When the technical or business risk is high, favor methods that confront the riskiest parts early. The Unified Process does this in elaboration, throwaway prototypes do it for interface questions, and agile short loops do it by showing real software often. If the work is routine and low risk, you can plan the whole thing in advance.
TRANSITION: Dissolve.

### Scene 43  ·  44:03 to 45:07  ·  64 sec  ·  ~155 words
VISUAL: [chart] A horizontal bar chart for three factors, schedule pressure, team size and user availability, showing which methods each one favors, with short labels.
MOTION: Bars grow on "schedule pressure"; the team-size bars grow on "ten people"; the user-availability bars grow on "every few days".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Scrum team" and "Product Owner".
NARRATION: Factor three is schedule pressure. If the business needs value early, or the date is firm, favor incremental delivery, such as phased development or agile, because something usable exists before the end. If the work is stable and splits into independent modules, parallel development can shorten the calendar. Factor four is team size. More people means more coordination, so large efforts need shared structure, which favors the Unified Process or parallel development with a strong general design. Very small teams suit Extreme Programming and prototyping. A single Scrum team is about ten people or fewer, and larger efforts need several teams and a scaling approach. Factor five is user availability. Prototyping and agile methods assume that users, or at least a Product Owner who speaks for them, can engage every few days. If users are rarely available, the more realistic way to involve them is documents reviewed at approval gates, which is the waterfall style.
TRANSITION: Dissolve.

### Scene 44  ·  45:07 to 46:14  ·  66 sec  ·  ~160 words
VISUAL: [slide] A sixth rule, "Documents", with a contract icon and a regulator icon, then a small formula card: "fit equals one hundred minus weighted distance from the sweet spot".
MOTION: The contract icon appears on "fixed-price contract"; the formula builds on "weighted distance"; a flag appears on "close call".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: There is a sixth consideration, documentation obligations. If a fixed-price contract or a regulator requires signed documents at each stage, that favors plan-driven methods. Adaptive methods can still work, but you must produce the required documents alongside the increments, and you should expect friction. The methodology picker, which is our interactive tool for this lecture, applies exactly these rules. Each of seven methods has a sweet spot, an ideal value for each factor, and a weight saying how much that factor matters to the method. Waterfall weights clarity heavily. Throwaway prototyping weights clarity and user availability heavily. The Unified Process weights risk heavily. The picker measures the weighted distance between your slider settings and each method's sweet spot, turns it into a fit score from zero to one hundred, and ranks the methods. If the top two scores are close, it flags a close call. That is a signal to split the work and use each approach where it fits.
TRANSITION: Dissolve.

### Scene 45  ·  46:14 to 47:18  ·  65 sec  ·  ~156 words
VISUAL: [screen-recording] Screen recording of the methodology-picker widget on the lecture page. The cursor loads the "Member booking experience" preset, moves the clarity slider down, ticks the signed-documents box, then opens "Show the scoring rules".
MOTION: The preset loads on "member booking experience"; the ranking bars reorder on "move the slider"; the rules table opens on "scoring rules".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Widget name: methodology-picker. Spell "Show the scoring rules".
NARRATION: Let us use it. I load the member booking experience preset. Clarity is two, because nobody is sure which flow reduces complaints. Risk is three, schedule pressure is four, the team is small, and users are right down the hall, so availability is five. The ranking puts agile first, evolutionary prototyping second, throwaway prototyping third. Read the reasons underneath. They name the factors that match, and any factor where the winner is stretched. Now I drag clarity up to five. Watch the bars move. Waterfall and parallel development climb, and agile falls. Then I tick the box for signed documents, and the plan-driven methods get a bonus while the adaptive ones lose a few points. Open the scoring rules and you can see every sweet spot and weight. They are my illustrative choices, so argue with them. If you would weight a factor differently, say why. That argument is exactly the reasoning I want from you.
TRANSITION: Dissolve.

### Scene 46  ·  47:18 to 48:21  ·  62 sec  ·  ~151 words
VISUAL: [timeline] The waterfall versus agile timeline from the diagram w04a-waterfall-vs-agile, animating: the "now" line sweeps across thirty-two weeks, with the agile lane showing an increment each sprint and a diamond at week four, and the waterfall lane showing the red rework bar after the sunset line.
MOTION: The now line sweeps on "thirty-two weeks"; the diamond lights on "second sprint review"; the red bar grows on "six weeks past".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Widget name: methodology-picker, timeline section. State that the rework length is an illustrative assumption.
NARRATION: Below the picker is the second visual, the timeline. Same project, same eight months, same fixed sunset date for ClassSpot. In the waterfall lane, phases run in sequence and nobody outside the team sees working software until testing, at week thirty-two. In the agile lane, with two-week sprints, working booking screens exist by the second sprint review in week four. In both lanes, instructors have the same unwritten need, to hold spots for their regulars. In the agile lane it surfaces in week four, goes on the backlog, and is built in the next sprint, with a lower priority item moved out to keep the date. In the waterfall lane it surfaces in week thirty-two and the fix runs six weeks past the sunset. That six is an assumption I chose for illustration, not measured data. The lesson is about when information arrives, not about change being cheaper in one method.
TRANSITION: Dissolve.

### Scene 47  ·  48:21 to 49:18  ·  57 sec  ·  ~138 words
VISUAL: [whiteboard] The running whiteboard now shows PBMS split into three lanes, booking, billing, equipment, each labeled with a different method, joined at the bottom by a bar labeled "shared Member and Booking data".
MOTION: Three lanes draw on "workstream"; each method label appears on its own lane name; the shared bar draws on "seams".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: One last idea before the worked example. Methodology choice can be made per workstream. Most real programs are hybrids. A regulated, well-understood billing integration may run plan-driven, while a fast-changing member experience runs agile, and a small internal tool is grown by prototyping. A hybrid is not a compromise that pleases nobody. It is each part of the project using the bet that suits it. But hybrids have a failure mode, and it is at the seams. The workstreams meet at shared things, such as the member record and the booking record. If those are agreed late or vaguely, each method will produce a part that does not fit its neighbor, and you pay for the mismatch at integration. So when you propose a hybrid, name the seams, and agree the shared design early, before the workstreams diverge.
TRANSITION: Dissolve.

### Scene 48  ·  49:18 to 49:33  ·  15 sec  ·  ~36 words
VISUAL: [slide] Recap: "Five factors plus documents. Score fit to a method's sweet spot. Close call means hybrid. Name the seams."
MOTION: Lines appear on "five factors", "close call" and "seams".
AVATAR: Full-screen presenter, brisk.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Weigh clarity, risk, schedule pressure, team size and user availability, plus documentation duties. Match the project to each method's sweet spot. A close call means a hybrid, and every hybrid needs its seams named early.
TRANSITION: Cut.

## SEGMENT 12 [example]: Pulse Fitness worked example: one project, several methodologies
### Scene 49  ·  49:33 to 50:42  ·  69 sec  ·  ~167 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard, now wide. A table with four rows, Member booking experience, Billing and payment integration, Equipment tracking, Whole PBMS program, and five rating columns plus a signed-documents column, initially empty.
MOTION: The table draws on "four rows"; the constraints strip writes in on "fixed date"; the rating columns appear on "one to five".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand PBMS as "Pulse Booking and Membership System" on first use. Say the budget as three hundred ten thousand dollars.
NARRATION: Time to use all of this on the Pulse Booking and Membership System, PBMS for short. Start with the constraints from the case packet. ClassSpot ends in eight months, and that date does not move. The one-time budget ceiling is three hundred ten thousand dollars. Existing bookings must not be disrupted at go-live, so conversion has to be phased or run in parallel. Because the date and the budget are fixed, the only things that can flex are scope and method. Now I will score four pieces of the project. The member booking experience, billing and payment integration, equipment tracking, and the program as a whole. I rate each one from one to five on clarity, risk, schedule pressure, team size and user availability, and I note whether signed documents are required. These ratings are my judgments for this exercise. Yours may differ, and the interesting part is defending them. Then I let the picker rank the methods and I read the reasons, not just the winner.
TRANSITION: Dissolve.

### Scene 50  ·  50:42 to 51:45  ·  63 sec  ·  ~152 words
VISUAL: [side-by-side] Left: the booking row with ratings two, three, four, two, five. Right: the ranking bars, agile at one hundred, evolutionary prototyping eighty-eight, throwaway prototyping eighty-three.
MOTION: Ratings write in on "two, three, four"; the bars grow on "agile first"; a mock-up screen appears on "waitlist screen".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "evolutionary prototyping" and "throwaway prototyping".
NARRATION: Start with the member booking experience. Clarity is two. Nobody knows which flow cuts the roughly one hundred fifty booking complaints each month. Risk is three. Schedule pressure is four. The team is small. And users are close at hand, so availability is five. The picker ranks agile first at one hundred, evolutionary prototyping second at eighty-eight, and throwaway prototyping third at eighty-three. Read the reasons. Fuzzy requirements, ready users and real pressure all point to short feedback loops. So a Scrum team with Extreme Programming practices fits. But look at the third place finisher too. Before the first sprint, a throwaway prototype of the waitlist screen is a sensible extra step, because it settles the biggest unknown cheaply. Notice also that the Elite tier gets priority on the waitlist in the case packet, so the rules are not trivial. Short cycles let the team discover, with instructors, which rules actually matter.
TRANSITION: Dissolve.

### Scene 51  ·  51:45 to 52:53  ·  68 sec  ·  ~164 words
VISUAL: [side-by-side] Left: billing row with ratings five, three, three, two, two and signed documents ticked. Right: ranking bars, waterfall ninety-four, parallel seventy-nine, phased seventy-five, agile fifty-three.
MOTION: The documents box ticks on "signed documents"; waterfall bar leads on "ninety-four"; an arrow to the gateway icon appears on "technical check".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "payment gateway". Spell "FitBill" if shown.
NARRATION: Now billing and payment integration, which is a completely different profile. The billing rules are well understood, so clarity is five. The payment gateway's contract is fixed. Risk is moderate, three, because integrations can surprise you. Schedule pressure is moderate, three. The team is small. Finance and operations people are busy and can only engage occasionally, so availability is two. And money is involved, so signed-off documentation matters. With the documents box ticked, waterfall scores ninety-four and parallel development seventy-nine. Agile scores only fifty-three. That is not because agile is bad. It is because this workstream does not have the conditions agile feeds on, which are fuzzy requirements and constant user access. So you specify carefully, build to the specification, and keep the documents. But do not skip the one real risk. Run an early technical check against the gateway's interface in the first weeks, the same move the Unified Process puts in elaboration. You borrow its risk discipline without adopting the whole process.
TRANSITION: Dissolve.

### Scene 52  ·  52:53 to 54:00  ·  67 sec  ·  ~162 words
VISUAL: [chart] Two small bar charts side by side. Left: equipment tracking, evolutionary prototyping eighty-five leading, agile seventy. Right: whole program, phased eighty-one, Unified Process seventy-eight, with a bracket labeled "close call".
MOTION: Left chart grows on "equipment tracking"; right chart grows on "whole program"; the bracket appears on "within three points".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Riverside". Say studio names exactly: Riverside, Uptown, Harbor, Eastgate.
NARRATION: Equipment tracking scores evolutionary prototyping at eighty-five, with agile at seventy. This is the profile we discussed in the pause. Clear enough requirements, low risk, a tiny team, and four eager coordinators. Build a first version with them in a few weeks and refine it. Now the whole program. Clarity is three, risk is four, schedule pressure is five, team size is three, and availability is three. The picker returns phased development at eighty-one and the Unified Process at seventy-eight. They are within three points, so it flags a close call, which is the cue for a hybrid. Here is one sensible reading. Use the Unified Process's phase gates for governance. A go decision after inception, an architecture baseline after elaboration. Then use phased delivery for releases. Version one delivers booking and the waitlist at Riverside first, then Uptown, Harbor and Eastgate, while equipment tracking and reporting follow. A studio-by-studio rollout also satisfies the rule that conversion must not disrupt active bookings.
TRANSITION: Dissolve.

### Scene 53  ·  54:00 to 55:05  ·  66 sec  ·  ~159 words
VISUAL: [diagram-build] The three-lane whiteboard from before, now with named seams drawn as vertical connectors: Member record, Booking record, Membership tier, each marked with an owner and a decision date.
MOTION: Connectors draw on "name the seams"; owner tags appear on "who owns it"; a date stamp lands on "early".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Membership tier" and the tiers Basic, Premium and Elite if shown.
NARRATION: Now the price of the hybrid. It lives at the seams. The booking workstream, the billing workstream and equipment tracking do not share every record, but Member, Booking and Membership tier are touched by at least two of them. If the booking team is sprinting on a flexible idea of a membership tier while the billing team has frozen a specification of Basic, Premium and Elite, the two will collide at integration, in the last weeks, with the date fixed. So the plan names each seam, assigns an owner, and sets an early decision date. The shared data model is agreed in the first weeks, even while the booking screens stay deliberately open. That is the trade-off you accept in a hybrid. You spend some up-front effort on the shared design, and you buy the freedom to run each workstream the way its conditions demand. When Renee asks how we will build this, you can now answer with reasons.
TRANSITION: Dissolve.

## SEGMENT 13 [mistakes]: Common mistakes
### Scene 54  ·  55:05 to 56:08  ·  63 sec  ·  ~152 words
VISUAL: [slide] Title "Mistakes to avoid" with two items: "Agile equals Scrum" and "Agile means no documents or planning", each stamped with a red cross and a corrected version below.
MOTION: Crosses land on "synonyms" and "no planning"; corrections slide in on "one framework".
AVATAR: Picture-in-picture bottom-right, a little emphatic.
CAPTION NOTES: None.
NARRATION: Let us finish with the mistakes I see most often. The first is treating agile and Scrum as synonyms. Scrum is one agile framework. Sprints, backlogs and Scrum Masters are Scrum's vocabulary. Extreme Programming and Kanban are other agile approaches, and agile itself is a set of values. The second mistake is reading the manifesto as no documentation, no planning and no contracts. It prefers the items on the left but still values the ones on the right. Agile teams plan constantly, over shorter horizons, and they still write down what they need to. When you hear someone say we are agile so we do not write anything down, ask them how a new team member will learn the system. And here is a related mistake, calling Scrum chaotic. It has defined roles, fixed sprints and clear events. What it lacks is a manager assigning tasks, and that is a different thing.
TRANSITION: Dissolve.

### Scene 55  ·  56:08 to 57:06  ·  58 sec  ·  ~139 words
VISUAL: [side-by-side] Left: "Waterfall is obsolete" and "Agile is better", crossed out. Right: a project profile card with the five factors and the sentence "It depends on which factor drives the choice."
MOTION: The crossed phrases appear on "obsolete" and "better"; the profile card slides in on "which factor".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: The third mistake is declaring one method superior without looking at the project. Waterfall is not obsolete. It fits stable, regulated or contract-driven work, and our billing integration is a good example. Agile is not automatically better. It fits uncertain work with accessible users, and our booking screens are a good example. Whenever you recommend a method, name the factor that drives your choice, and name the trade-off you accept. The fourth mistake is choosing a single methodology for a whole program. Most large programs are hybrids. If you do mix methods, you must name the seams where the workstreams meet. A recommendation that says use Scrum for everything, or use waterfall for everything, has almost certainly not looked at the individual workstreams. Reasoned hybrids earn better marks than one tidy label, and they work better in practice, too.
TRANSITION: Dissolve.

### Scene 56  ·  57:06 to 58:02  ·  57 sec  ·  ~137 words
VISUAL: [slide] Two small corrections: a throwaway sticker on a cardboard mock-up versus a house frame labeled "evolutionary"; then the UP grid with the caption "phases are time, workflows are kinds of work".
MOTION: The sticker is stamped on "never ship it"; the grid appears on "phases are time".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: The fifth mistake has two parts, and both are about vocabulary. First, confusing the two prototypes. A throwaway prototype answers a question and is discarded. An evolutionary prototype is the first version of the product. If you ship the throwaway, you have made a design decision by accident, usually one you will regret when the first change request arrives. Second, mixing up the Unified Process's phases and workflows. Inception, elaboration, construction and transition are periods of time. Requirements, design, implementation and testing are kinds of work that recur across them. If you describe requirements as a phase that ends before design begins, you have described waterfall and attached the UP label to it. Check every claim you make in an assignment against those two distinctions, and you will avoid most of the marks lost on this topic.
TRANSITION: Dissolve.

## SEGMENT 14 [summary]: Summary and what comes next
### Scene 57  ·  58:02 to 59:07  ·  65 sec  ·  ~157 words
VISUAL: [slide] Summary map: two questions at the top, decomposition and pacing; below them the methodologies placed along the spectrum with the three object-oriented principles and the four Unified Process phases.
MOTION: The two questions appear on "two questions"; methods land on the spectrum on "plan-driven to adaptive"; the factors list appears on "five factors".
AVATAR: Full-screen presenter, warm.
CAPTION NOTES: None.
NARRATION: Here is the lecture in one breath. A methodology is an agreed way through the life cycle, and it answers two questions. How do we break the problem apart, by process, by data or by object? And how do we pace the work, plan-driven or adaptive? Waterfall and parallel development are structured and plan-driven, strong when requirements are stable and costly when they move. Rapid application development gets working pieces to users sooner, through phased delivery, evolutionary prototyping and throwaway prototypes. Object-oriented analysis and design is use-case driven, architecture-centric and iterative. Agile rests on four values and twelve principles. Extreme Programming adds engineering discipline, and Scrum is a lightweight framework with a Product Owner, a Scrum Master, developers and self-managing teams. DevOps unites development and operations, a custom methodology adapts all this to context, and the Unified Process organizes work into four phases and ten workflows. To choose, weigh five factors plus documents, and name the trade-off.
TRANSITION: Dissolve.

### Scene 58  ·  59:07 to 60:03  ·  55 sec  ·  ~134 words
VISUAL: [slide] Preview card: "Next: Lecture 4B, Requirements determination", with five technique icons: interview, joint application design, questionnaire, document analysis, observation.
MOTION: The preview card slides in on "Lecture four B"; the five icons appear one at a time on "five gathering techniques".
AVATAR: Picture-in-picture bottom-right, looking ahead.
CAPTION NOTES: Spell "Requirements determination"; expand JAD as "joint application design".
NARRATION: Next time, in Lecture four B, we move from how to organize a project to what it must do. Requirements determination. You will separate functional requirements from non-functional ones, learn what makes a requirement good, and compare the five main techniques for gathering them. Interviews, joint application design, questionnaires, document analysis and observation. Which one you choose will depend on exactly the factors you just practiced, such as who is available and how clear the need is. Methodology matters there too. A plan-driven project gathers its requirements once and in depth. An agile project keeps gathering them in every sprint. Before then, try the picker yourself on a project you know, and do the in-class activity, which asks you to recommend methods for three more Pulse Fitness workstreams. See you in the next lecture.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Systems development methodologies" with the course tag IST 420 and the Pulse Fitness name.
- Date badge: "ClassSpot ends in eight months".
- Two-question frame: "How do we break the problem apart? How do we pace the work?"
- Decomposition labels: "Process-centered", "Data-centered", "Object-oriented".
- Waterfall advantages and disadvantages columns, worded as on the lecture page.
- RAD table: phased development, prototyping, throwaway prototyping, each with its purpose.
- The four Agile Manifesto value pairs, worded as the manifesto words them, and the four principle themes.
- XP values: communication, simplicity, feedback, courage.
- Scrum roles, events and artifacts: Product Owner, Scrum Master, developers; Sprint, Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective; Product Backlog, Sprint Backlog, Increment.
- Unified Process phases and the ten workflows.
- The five factors plus documents, and the picker's formula card.
- Worked-example table of four workstreams with ratings, winners and scores.
- Preview card: "Next: Lecture 4B, Requirements determination".

## ASSETS NEEDED
- Export diagram w04a-decomposition.svg from the site and build it panel by panel for scenes 4 and 5.
- Export diagram w04a-waterfall-vs-agile.svg for the timeline scenes and the animated version recorded from the widget.
- Export diagram w04a-unified-process.svg and build it in two steps for scenes 36 and 37.
- Screen-record the methodology-picker widget: load each Pulse Fitness preset, move the clarity slider, tick the documents box, open the scoring rules, then press Play on the timeline.
- Illustrations: waterfall staircase with signed documents, a cardboard mock-up in a bin, a Scrum sprint ring, a CI/CD pipeline strip.
- B-roll ideas: a front desk with a check-in tablet, an instructor looking at a phone screen, a paper equipment binder, a whiteboard filling up across the lecture.

## CHAPTER LIST
- 00:00 Cold open: How are we going to build this?
- 01:10 What you will be able to do
- 02:07 Why methodologies exist, and three ways to break a problem apart
- 07:12 Structured design: waterfall and parallel development
- 13:01 Rapid application development: phased, prototyping, throwaway
- 17:43 Pause and try: the waitlist argument
- 21:13 Object-oriented analysis and design, and the Agile Manifesto
- 27:08 Extreme Programming and Scrum
- 33:00 DevOps, custom methodologies and the Unified Process
- 39:36 Pause and try: the equipment tracker
- 43:02 Choosing a methodology
- 49:33 Pulse Fitness worked example: one project, several methodologies
- 55:05 Common mistakes
- 58:02 Summary and what comes next

