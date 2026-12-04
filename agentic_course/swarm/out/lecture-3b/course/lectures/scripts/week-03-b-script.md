# Week 03 · Lecture B script: Introduction to systems analysis and design: the SDLC and analyst roles

STATUS: deck-based
WORDS: 7961
RUNTIME: 58:54

## SEGMENT 1 [cold-open]: A map for the first Monday

### Scene 1  ·  00:00 to 01:10  ·  70 sec  ·  ~168 words
VISUAL: [slide] Title card "The SDLC and the analyst's job", then a desk photo placeholder holding a calendar with one date circled, a budget sheet and a question mark card.
MOTION: Title builds in on "Pulse Fitness"; the circled date appears on "eight months"; the budget figure fades in on "three hundred ten thousand dollars"; the question mark pulses on "what happens".
AVATAR: Full-screen presenter at the start, warm and direct, then picture-in-picture bottom-right once the desk photo appears.
CAPTION NOTES: Spell "Pulse Fitness", "ClassSpot" and "Renee Okafor" exactly. Expand "systems development life cycle" on first use.
NARRATION: It is the first Monday of the Pulse Fitness project. Renee Okafor, the owner, has put three things on the table. The first is a calendar with one date circled, eight months from now, the day ClassSpot ends its small-business tier. The second is a budget ceiling of three hundred ten thousand dollars. The third is a question. She turns to you, the systems analyst, and asks what happens between now and that date. Not what the system will look like. What happens. Who does what, in what order, and when will she be asked to say yes or no? Notice that nobody has asked for a diagram, a database or a screen. She wants a map of the journey and a sense of who is travelling on it. That map has a name, the systems development life cycle. The travellers have names too, the analyst roles. Today you learn both, and you learn the goal underneath them that quietly decides whether the whole journey was worth taking.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do

### Scene 2  ·  01:10 to 02:09  ·  59 sec  ·  ~143 words
VISUAL: [slide] Four numbered objectives appear one at a time beside a small Assignment One badge.
MOTION: Each objective builds in on its first verb: "Name", "Explain", "Tell" and "Apply"; the badge pulses on "Assignment One".
AVATAR: Picture-in-picture bottom-right, calm and encouraging.
CAPTION NOTES: Write "Assignment One" as "Assignment 1" in captions. Expand "SDLC" as "systems development life cycle" on first use in captions.
NARRATION: By the end of this lecture you should be able to do four things. First, name the four phases of the systems development life cycle, and for each one say the question it answers, the steps inside it and the deliverable it produces. Second, explain what gradual refinement means by tracing one Pulse requirement, the waitlist, through all four phases, and say why the phases overlap and repeat in real projects. Third, tell the five analyst roles apart by their focus and their core skills, and hand a Pulse task to the role that task really needs. Fourth, apply a short value test to a feature request, and explain why the analyst's goal is value for the organization, not a wonderful system. Lecture three A gave you the planning detail that Assignment One needs. Today gives you the frame that detail hangs on.
TRANSITION: Cut.

## SEGMENT 3 [content]: The SDLC and the analyst's real goal

### Scene 3  ·  02:09 to 03:10  ·  61 sec  ·  ~148 words
VISUAL: [slide] The words "Systems development life cycle" with a ladder of four rungs labeled phase, step, technique and deliverable.
MOTION: The ladder builds from the bottom on "phase", "step", "technique" and "deliverable"; a highlight sweeps the ladder on "one rung at a time".
AVATAR: Picture-in-picture bottom-right, explaining with open gestures.
CAPTION NOTES: Expand "SDLC" as "systems development life cycle" and "IS" as "information system" on first use. Spell "deliverable".
NARRATION: Let's begin with a plain definition. The systems development life cycle, or SDLC, is the process of working out how an information system, or IS, can serve a business's needs, and then designing that system, building it and delivering it to the people who will use it. It has four phases: planning, analysis, design and implementation. Here is the part many students skip. A phase is not one big task. Each phase is made of steps. Each step uses techniques, such as interviews, models or tests. And those techniques produce deliverables, which are real things you can hand to someone, who can read them, question them and approve them or stop. Phase, step, technique, deliverable. Keep that ladder in your head, because every phase we visit today follows it, and the deliverable at the top of each ladder is what lets decision makers see progress without reading code.
TRANSITION: Cut.

### Scene 4  ·  03:10 to 04:19  ·  70 sec  ·  ~168 words
VISUAL: [diagram-build] Build the SDLC phases diagram w03b-sdlc-phases.svg column by column: the four phase headers with their questions, then the steps boxes, then the green deliverable boxes.
MOTION: Each header appears on "planning", "analysis", "design" and "implementation"; the green deliverable boxes light up on "deliverable"; the refinement band draws on "more specific".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Terms: system request, feasibility analysis, project plan, system proposal, system specification. Spell "implementation".
NARRATION: Here is the whole cycle on one page. Four columns, one per phase, and each column has a question at the top, steps in the middle and a green deliverable at the bottom. Planning asks why we should build this and how we will go about it, and it hands on a feasibility analysis and a project plan. Analysis asks who the users are, which tasks the system must handle, and in which places and at which times people will use it. Its deliverable is the system proposal. Design asks how the system will actually operate, and its deliverable is the system specification, which programmers build from. Implementation builds the system, installs it and plans its support, and it delivers the working system. Look at the band underneath. It says each deliverable is more specific than the one before it, from a need to a requirement, then a specification, then working software. We will come back to that band, because it is the secret of the whole cycle.
TRANSITION: Push.

### Scene 5  ·  04:19 to 05:23  ·  63 sec  ·  ~153 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard begins: a box labeled "Analyst" between "Owner and studio managers" on the left and "Technology and vendors" on the right, with a small calendar and the budget figure above it.
MOTION: The analyst box draws in on "analyst"; the left arrow labels on "business"; the right arrow labels on "technology"; the calendar and budget stick on "eight months".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Keep "systems analyst" consistent. The whiteboard is the running Pulse Fitness board used through the lecture.
NARRATION: Who stands in the middle of all this? The systems analyst, in the broad sense of the word. This is a person who studies a business situation, spots opportunities for improvement, and designs an information system to capture them. Notice the order of that sentence. The analyst starts from the business, not from the technology. When Renee learns that ClassSpot will stop serving small businesses, she does not ask for a database. She asks what the company should do. The analyst's first job is to turn that pressure into a decision she can make. On our whiteboard the analyst sits between the owner and the studio managers on one side and the technology and the vendors on the other. Each side speaks its own language, and the analyst has to translate in both directions. Later today you will see that this translating work is split among five different roles on a large project.
TRANSITION: Cut.

### Scene 6  ·  05:23 to 06:26  ·  63 sec  ·  ~153 words
VISUAL: [side-by-side] Left card, a polished heart-rate dashboard that nobody opens, labeled "Wonderful, unused". Right card, a plain booking screen with a falling complaint count, labeled "Modest, valuable".
MOTION: The left card dims on "nobody opens it"; the right card's complaint count ticks down on "one hundred fifty complaints"; a value badge lands on the right card on "value".
AVATAR: Picture-in-picture bottom-right, serious and clear.
CAPTION NOTES: Numbers: one hundred fifty, twelve percent. Spell "Northside".
NARRATION: Now the most important idea in the lecture. The analyst's goal is to create value for the organization. It is not to deliver a wonderful system. For most companies, value means more profit, which comes from more revenue, lower costs, or both. Government agencies and not-for-profit organizations measure value in other ways, such as services delivered or mission outcomes, but the principle is the same. Compare two systems. One is technically beautiful, with a dashboard that nobody opens. It created no value, however good it looks. The other is plain. It removes about one hundred fifty booking complaints a month, helps cut a no-show rate of roughly twelve percent, and lets Pulse open its Northside studio without a patchwork of tools. That plain system created a great deal of value. The analyst is not paid to admire systems. The analyst is paid to improve the organization, and a system is only the means.
TRANSITION: Cut.

### Scene 7  ·  06:26 to 07:31  ·  65 sec  ·  ~158 words
VISUAL: [slide] An email card from an instructor reading "Can we add wearable heart-rate sync?" beside the five case problems listed as a column, with a question "Which one does it answer?".
MOTION: The email slides in on "instructor"; the five problems appear one by one on "deadline", "booking", "equipment", "tools" and "growth"; a cross marks the email on "none of them".
AVATAR: Picture-in-picture bottom-right, calm.
CAPTION NOTES: The five problems: ClassSpot deadline, booking chaos, equipment visibility, disconnected tools, growth to Northside.
NARRATION: Why does this need saying? Because analysts and developers are drawn to impressive things. Imagine an instructor emails you and asks for wearable heart-rate sync, so members can see their data after class. It would be a pleasant feature, and it might make the system more wonderful. But look at the problems that justify the project. The ClassSpot deadline. Booking chaos. No view of equipment condition. Three tools that do not talk. Growth to Northside blocked. Wearable sync answers none of them, and it would draw on the same budget and the same eight months. So the value question is not whether the idea is good. It is which problem the idea answers, and how we will know. There is one more reason for a life cycle, too. It creates checkpoints. At the end of each phase a deliverable exists, and decision makers can stop the project there, cheaply, instead of discovering a problem after everything is built.
TRANSITION: Cut.

### Scene 8  ·  07:31 to 08:40  ·  69 sec  ·  ~166 words
VISUAL: [chart] Two before-and-after bar pairs: booking complaints per month, about one hundred fifty now against a target under forty; no-show rate, about twelve percent now against six to eight percent.
MOTION: The first pair of bars draws on "one hundred fifty" and "forty"; the second pair draws on "twelve percent" and "six to eight percent"; a tag lands on the bars on "measured".
AVATAR: Picture-in-picture bottom-right, steady.
CAPTION NOTES: Numbers: one hundred fifty, forty, twelve percent, six to eight percent. Terms: tangible value, intangible value.
NARRATION: How would Pulse know the system created value? Value shows up in two forms. Tangible value can be measured, usually in money or in counts that stand in for money. The case gives two clear examples. Booking complaints run at about one hundred fifty a month, and the target after the new system is under forty. The no-show rate is about twelve percent, and with a working waitlist and reminders the typical target is six to eight percent. Every empty seat that a waitlisted member fills is revenue that was walking out the door. Intangible value is real but harder to price. Goodwill among members, confidence among instructors, and the ability to open Northside without a patchwork of tools. A good analyst records both kinds, and never lets the intangibles excuse a lack of measures. Notice something about these numbers. They are set in planning, before a single requirement exists. That is deliberate. The target is the yardstick, and everything built later is judged against it.
TRANSITION: Cut.

### Scene 9  ·  08:40 to 09:05  ·  25 sec  ·  ~60 words
ROLE: recap
VISUAL: [slide] Three-line recap card: Phase, step, technique, deliverable; Start from the business; Value, not wonderful.
MOTION: Lines appear on "ladder", "business" and "value".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None beyond standard terms.
NARRATION: To recap. The SDLC has four phases, and each phase is made of steps that use techniques and produce deliverables. The systems analyst starts from the business, not the technology, and translates between the two. And the goal is value for the organization. A feature that answers no problem the organization actually has is not value, however wonderful it looks.
TRANSITION: Dissolve.

## SEGMENT 4 [content]: Planning and analysis: the why, the who and the what

### Scene 10  ·  09:05 to 10:08  ·  63 sec  ·  ~153 words
VISUAL: [slide] The planning column enlarged: two questions, "Why build it?" and "How will we go about it?", and two step boxes, "Project initiation" and "Project management", with their deliverables beneath.
MOTION: The two questions fade in on "why" and "how"; the step boxes light on "project initiation" and "project management"; the deliverables stamp on "feasibility analysis" and "project plan".
AVATAR: Picture-in-picture bottom-right, brisk.
CAPTION NOTES: Terms: project initiation, project management, feasibility analysis, project plan.
NARRATION: Now we take the phases one at a time, starting with planning. Planning answers two linked questions. Why should the organization build a system at all? And if it should, how will the team go about building it? Those two questions map onto two steps. The first step is project initiation. Someone identifies the business value, a feasibility analysis is requested, and the project is approved or it is not. The second step, project management, begins only after approval. The project manager builds a workplan, staffs the project and puts the supporting tools in place. So planning gives you two deliverables. First a system request with its feasibility analysis, which supports the go or no-go decision. Then the project plan, which says who will do what by when. Notice that both questions are about the project itself. Nobody is yet deciding how the system works. Planning decides whether the journey starts, and how.
TRANSITION: Cut.

### Scene 11  ·  10:08 to 11:10  ·  62 sec  ·  ~149 words
VISUAL: [timeline] A short timeline for Months one and two with three markers: system request, feasibility analysis and project plan, with two fixed pins labeled "Month eight deadline" and "Three hundred ten thousand dollar ceiling".
MOTION: Markers drop in order on "request", "feasibility" and "plan"; the two pins stamp on "do not move".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "Pulse Booking and Membership System" on first use and then "PBMS". Say "Months one and two".
NARRATION: Here is planning at Pulse, in the first two months of the case timeline. It produces a system request that names Renee as sponsor. It produces a feasibility analysis that compares doing nothing, a stopgap, and the full Pulse Booking and Membership System, or PBMS. And it produces a project plan built around two facts that do not move. The first is the eight-month ClassSpot deadline. The second is the three hundred ten thousand dollar one-time budget ceiling. Lecture three A walked through initiation, feasibility and the business case in detail, so I will not repeat it. What matters today is the shape. Planning ends at a gate. The approval committee, which at Pulse is the owner and the four studio managers, can approve, defer or decline. A no at this gate is an acceptable outcome, and it is a cheap one, which is exactly why the gate exists.
TRANSITION: Cut.

### Scene 12  ·  11:10 to 12:17  ·  67 sec  ·  ~161 words
VISUAL: [slide] The analysis column enlarged: the three questions who, what, where and when, and three step boxes, "Analysis strategy", "Requirements gathering" and "System proposal".
MOTION: The question words appear on "who", "what", and "where and when"; the three steps build on "strategy", "gathering" and "proposal".
AVATAR: Picture-in-picture bottom-right, explaining step by step.
CAPTION NOTES: Terms: as-is, to-be, system proposal. Expand "as-is" in captions as "the current system".
NARRATION: Analysis is the second phase, and it asks different questions. Who are the users? Which tasks must the system handle? And in which places and at which times will people use it? Analysis does not yet ask how the system will be built. Analysis has three steps. The first is analysis strategy, where the team decides how to study the problem. A key move is to describe the current process, called the as-is system, and the wanted process, called the to-be system, and to decide how much attention each deserves. The second step is requirements gathering. The team elicits what is needed, develops a concept for the new system, and builds business models that show how the work will run if the system exists. Lecture four B covers the gathering techniques, and later lectures cover the models. The third step is the system proposal, which goes to the sponsor and other senior stakeholders, who rule on whether the project goes forward.
TRANSITION: Cut.

### Scene 13  ·  12:17 to 13:15  ·  58 sec  ·  ~141 words
VISUAL: [side-by-side] Left, an "As-is" panel with ClassSpot, FitBill and a paper binder as three separate boxes. Right, a "To-be" panel with one box labeled PBMS. Below both, a strip of four user groups.
MOTION: The three as-is boxes appear on "ClassSpot", "FitBill" and "paper binder"; they merge into one box on "one integrated system"; the user strip fills on "front desk".
AVATAR: Picture-in-picture bottom-right, concrete.
CAPTION NOTES: Numbers: one hundred eighty check-ins weekdays, two hundred fifty weekends. Spell "FitBill" and "ClassSpot".
NARRATION: Let's answer the three analysis questions for Pulse. Who? Members, front-desk associates, instructors, personal trainers, equipment coordinators, studio managers and the corporate operations lead. What? Book a class with a real waitlist, check a member in quickly, log an equipment problem, and see utilization across all four studios. Where and when? Four studios, with a front desk that handles about one hundred eighty check-ins on a weekday and about two hundred fifty on a weekend day. Now the as-is and to-be views. As-is is three tools that do not talk to each other, ClassSpot for booking, FitBill for billing and a paper binder for equipment. To-be is one integrated system. The gap between those two pictures is the work. And the deliverable that captures it, the system proposal, is written for a sponsor deciding whether to continue, not for a programmer.
TRANSITION: Cut.

### Scene 14  ·  13:15 to 14:19  ·  64 sec  ·  ~154 words
VISUAL: [side-by-side] Two sentence cards. Left, labeled "What": "The system promotes the first waitlisted member when a spot opens." Right, labeled "How": "A database trigger updates a table when a booking is cancelled."
MOTION: The left card is stamped "analysis" on "what"; the right card is stamped "design" on "how"; an arrow marks the right card "too early" on "too early".
AVATAR: Picture-in-picture bottom-right, a slight smile.
CAPTION NOTES: Terms: what versus how, requirement. Spell "waitlisted".
NARRATION: A habit worth building right now is keeping analysis at the level of what, not how. Compare two sentences. The first says the system promotes the first waitlisted member when a spot opens. That is an analysis statement. It says what the system does. The second says a database trigger updates a table when a booking is cancelled. That is a design decision. It says how one possible implementation works. Why does the difference matter? Because a requirement written as a technology choice closes off options before anyone has compared them. And because the sponsor can judge the first sentence, since she knows whether she wants waitlisted members promoted. She cannot judge the second. When you are tempted to name a technology in a requirement, stop and ask what the technology is for. Write that. The how belongs to the next phase, where the people with the right skills can compare the choices properly.
TRANSITION: Cut.

### Scene 15  ·  14:19 to 15:31  ·  72 sec  ·  ~174 words
VISUAL: [side-by-side] Three document cards in a row: "System request", "System proposal" and "System specification", each with a reader and the decision it supports.
MOTION: The cards slide in on "request", "proposal" and "specification"; the reader tags stamp on "committee", "sponsor" and "programmers".
AVATAR: Picture-in-picture bottom-right, clear.
CAPTION NOTES: Terms: system request, system proposal, system specification, approval committee.
NARRATION: Three documents with similar names cause endless confusion, so let me separate them. The system request comes out of planning. It is short, and the business sponsor writes it to ask for a decision. Its reader is the approval committee, and the decision is whether to spend effort on a feasibility analysis. The system proposal comes out of analysis. It is longer, and it holds the requirements and the business models. Its readers are the sponsor and other senior stakeholders, and the decision is whether the project continues. The system specification comes out of design. It is the longest and the most technical. Its readers are the programmers or the vendor, and the decision it supports is how to build or configure the system. So the same two questions work on any document. Who reads it, and what will they decide? Ask for a study, ask for a go, hand over a blueprint. If you can match each document to its reader and its decision, you understand where the deliverables sit in the cycle.
TRANSITION: Cut.

### Scene 16  ·  15:31 to 15:53  ·  22 sec  ·  ~53 words
ROLE: recap
VISUAL: [slide] Recap card: Planning, why and how; Analysis, who, what, where, when; What, not how.
MOTION: Lines appear on "planning", "analysis" and "what, not how".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None beyond standard terms.
NARRATION: To recap. Planning asks why and how, and delivers a feasibility analysis and a project plan after an approval gate. Analysis asks who, what, where and when, through an analysis strategy, requirements gathering and a system proposal. And analysis stays at the level of what the system does, leaving the how to design.
TRANSITION: Dissolve.

## SEGMENT 5 [content]: Design and implementation: the how and the build

### Scene 17  ·  15:53 to 16:53  ·  61 sec  ·  ~147 words
VISUAL: [slide] The design column enlarged with the question "How will the system operate?" and the five pieces of design work listed as a stack, ending in a green box "System specification".
MOTION: The stack builds on "strategy", "architecture", "interface", "database" and "program"; the green box lights on "system specification".
AVATAR: Picture-in-picture bottom-right, brisk.
CAPTION NOTES: Terms: design strategy, architecture design, interface design, database and file specification, program design, system specification.
NARRATION: Now to design. The question changes again. Design asks how the system will operate. That means the hardware, software and network it runs on, the user interface, the forms and reports, and the databases and files it needs. The deliverable is the system specification, a collection of design documents handed to the programmers, or to the vendor and the configuration team if the system is purchased. The design work comes in pieces, typically in this order. Design strategy, which decides whether to build in-house, outsource, or buy a packaged product. Architecture design, which settles the hardware, software and network. Interface design, which covers screens, forms and reports. Database and file specification, which says what data is stored and how. And program design, which says what each program or class must do. Textbooks group these slightly differently, so check the course textbook for its exact list of steps.
TRANSITION: Cut.

### Scene 18  ·  16:53 to 17:55  ·  62 sec  ·  ~149 words
VISUAL: [flow-animation] A three-way fork from "Design strategy" into "Build in-house", "Outsource" and "Buy a package", with a Pulse tag "Decision around Month four" on the fork.
MOTION: The fork splits on "build", "outsource" and "buy"; the Pulse tag stamps on "Month four"; the three branches rejoin into one specification box on "specification".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "build, buy or outsource". Spell "packaged".
NARRATION: Of these pieces, design strategy is the one that surprises students, so let's slow down. It is a decision, not a drawing. The team compares three routes. Build the system in-house, hand the work to another company, or buy an existing packaged product and configure it. Each route changes everything after it. If Pulse buys a packaged booking platform, the specification becomes a set of configuration choices and integration points rather than a set of program designs. If Pulse builds, the specification must be detailed enough for programmers to code from. The Pulse case deliberately leaves this decision open, and its timeline places the design-strategy decision around Month four. So the sentence the analyst keeps in mind is simple. Until that choice is made, design work after it cannot be sized, which is why a late decision can squeeze everything behind it against a deadline that does not move.
TRANSITION: Cut.

### Scene 19  ·  17:55 to 18:55  ·  60 sec  ·  ~145 words
VISUAL: [side-by-side] Three constraint cards for Pulse design: "Wi-Fi not built for business-critical use", "A fifth studio without a redesign", "Front-desk staff turn over often", each paired with the design area it affects.
MOTION: Cards appear on "Wi-Fi", "fifth studio" and "turn over"; each card links to its design area on "architecture", "data" and "interface".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "Northside". Terms: architecture, data model, interface.
NARRATION: Pulse gives design some sharp constraints, and they show how the pieces connect. First, Wi-Fi exists at every studio but was never built for a business-critical system. So the architecture cannot assume enterprise-grade connectivity. A check-in console that works only when the network is perfect is a design failure. Second, the data model must be able to add a fifth studio, and later a sixth, without being redesigned. That is why Northside is a design requirement as well as a business event. Third, front-desk staff are mostly part-time students and turnover is high, so the interface must be fast to learn. Notice that none of these constraints came from a programmer. They came out of the case, through planning and analysis, and design is where they become decisions. This is also why the infrastructure analyst and the change management analyst should hear about them early.
TRANSITION: Cut.

### Scene 20  ·  18:55 to 19:57  ·  62 sec  ·  ~150 words
VISUAL: [slide] The implementation column enlarged: three steps "Construction", "Installation" and "Support plan", with a green box "Working system and support plan".
MOTION: The three steps appear on "construction", "installation" and "support plan"; the green box lights on "working system".
AVATAR: Picture-in-picture bottom-right, steady.
CAPTION NOTES: Terms: construction, installation, conversion plan, support plan.
NARRATION: Implementation is where the system is actually built, or bought, and put to work. It has three steps. Construction builds the system and tests that it performs as designed. Installation switches the old system off and the new one on. This step includes a conversion plan, which says how the organization moves from the old system to the new one, along with training and a change management plan. And the support plan says how the system will be supported and maintained once it is live. The deliverable is the working system together with that plan. Implementation usually draws the most attention, because it is often the largest share of the effort and the money. But read that fact carefully. It is a reason to protect the earlier phases, not to hurry them. A requirement misunderstood in analysis becomes code that is written, tested and taught to users before anyone notices.
TRANSITION: Cut.

### Scene 21  ·  19:57 to 20:55  ·  58 sec  ·  ~140 words
VISUAL: [timeline] A phased-conversion timeline across four studio lanes, Riverside, Uptown, Harbor and Eastgate, with training sessions and a support hotline marker.
MOTION: Studio lanes go live one after another on "Riverside", "Uptown", "Harbor" and "Eastgate"; training markers drop on "train"; a support marker lights on "who do we call".
AVATAR: Picture-in-picture bottom-right, concrete.
CAPTION NOTES: Spell the four studios: Riverside, Uptown, Harbor, Eastgate. Numbers: twenty associates, thirty-five instructors.
NARRATION: Pulse shows why installation is a real step and not an afterthought. The case forbids disruption to active bookings during go-live. So the conversion must be phased, one studio at a time, or run in parallel, never flipped overnight. About twenty front-desk associates and about thirty-five instructors must learn the new tools, and the front desk turns over often, so the training has to be easy to repeat for each new hire. Each group needs different training. Associates need speed at the console. Instructors need to know what their members will see. And somebody has to own a very practical question. Who do we call when the check-in console fails on a busy morning? That is the support plan, and it is a deliverable, not an assumption. Teams that skip it usually discover its absence on the worst possible day.
TRANSITION: Cut.

### Scene 22  ·  20:55 to 21:19  ·  24 sec  ·  ~58 words
ROLE: recap
VISUAL: [slide] Recap card: Design, how it operates; Implementation, build, install, support; Specification and working system.
MOTION: Lines appear on "design", "implementation" and "support".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None beyond standard terms.
NARRATION: To recap. Design asks how the system will operate and delivers the system specification, starting with the build, buy or outsource strategy. Implementation constructs and tests the system, installs it with conversion, training and change management, and plans its support. At Pulse, the Wi-Fi, the fifth studio and front-desk turnover shape design, and the no-disruption rule shapes installation.
TRANSITION: Dissolve.

## SEGMENT 6 [pause]: Pause and try: which phase made it

### Scene 23  ·  21:19 to 23:44  ·  145 sec  ·  ~61 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A countdown card with the question text and a Pulse Fitness logo placeholder.
MOTION: The countdown ring drains over the pause; the question text holds still on "Pause the video".
AVATAR: Voice-only over visuals, friendly.
CAPTION NOTES: Spell "conversion plan" and "interface design".
PAUSE: 120
QUESTION: Six Pulse artifacts. For each one, name the SDLC phase that produces it and the deliverable it belongs to. One: the recommendation to build, buy or outsource. Two: a description of how check-in works at the front desk today. Three: the plan for switching studios over without losing bookings. Four: the business case. Five: a screen layout for the check-in console. Six: a requirement that check-in must be fast at peak.
REVEAL: One: design, in the system specification, because design strategy is a design step. Two: analysis, the as-is view that feeds the system proposal. Three: implementation, the conversion plan within installation. Four: planning, the feasibility analysis behind the system request. Five: design, interface design in the system specification. Six: analysis, a requirement in the system proposal; how to achieve the speed is design.
NARRATION: Pause the video and try this. Six Pulse artifacts are on the screen. For each one, say which SDLC phase produces it and which deliverable it belongs to. The last one is a requirement about check-in speed. Take your time, write your answers down, and notice any artifact where you hesitate between two phases. The hesitation is where the learning is.
TRANSITION: Cut.

### Scene 24  ·  23:44 to 24:46  ·  61 sec  ·  ~148 words
VISUAL: [slide] The question card returns with each artifact stamped with its phase and deliverable.
MOTION: Stamps land on "design", "analysis", "implementation" and "planning" as each is named.
AVATAR: Picture-in-picture bottom-right, nodding.
CAPTION NOTES: Terms: as-is, conversion plan, interface design.
NARRATION: Here is the reasoning. The build, buy or outsource recommendation is design. Many students say planning, because the business case also compares options. But the business case compares whether and how to respond at all, while the design strategy chooses the route to build, and it changes the specification. The description of check-in today is analysis, the as-is view. The plan for switching studios over is implementation, inside installation, as the conversion plan. The business case is planning. The screen layout is interface design, so it belongs to the system specification. And the fast check-in requirement is analysis. Here is the subtle point. The number, say a few seconds at peak, is a requirement, because it states what the system must do. How the network, the hardware and the screens achieve it is design. If you hesitated on that one, you found the boundary between what and how.
TRANSITION: Cut.

## SEGMENT 7 [content]: Gradual refinement: one idea through four phases

### Scene 25  ·  24:46 to 25:47  ·  61 sec  ·  ~148 words
VISUAL: [side-by-side] A napkin sketch, a floor plan, a set of working drawings and a finished building, in a row, labeled with the four phases. Beneath, the Pulse sentence "ClassSpot has no real waitlist."
MOTION: The four images appear on "sketch", "floor plan", "drawings" and "building"; the Pulse sentence slides under the first image on "one sentence".
AVATAR: Picture-in-picture bottom-right, explaining with open gestures.
CAPTION NOTES: Term: gradual refinement. Spell "waitlist".
NARRATION: Two points about the SDLC are easy to miss. First, it describes in general how information-system projects move from start to finish. It is a map, not a rigid script. Second, it is a process of gradual refinement. Every phase takes what the previous phase produced and makes it more specific, and later phases revisit and sharpen what earlier phases decided. Think of a building. First a napkin sketch, then a floor plan, then detailed working drawings, then the building itself. Same idea, four levels of detail. Let's follow one Pulse idea the same way, the waitlist. In planning it appears in the system request as one sentence. ClassSpot has no real waitlist, so classes silently overfill and members complain. That is a business need. It is true, and it matters, and nobody could build anything from it yet. Not a screen, not a table, not a test.
TRANSITION: Cut.

### Scene 26  ·  25:47 to 26:47  ·  60 sec  ·  ~145 words
VISUAL: [diagram-build] Build the top two rows of w03b-waitlist-thread.svg: the planning row, then the analysis row with the requirement text and the three-state excerpt of the Booking state machine.
MOTION: The analysis row builds on "requirement"; the three states appear on "Requested", "Waitlisted" and "Confirmed"; the labels draw on "class full" and "next in line".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Write the identifier as FR-03 on screen. Terms: functional requirement, guard, state machine. Expand "FR" as "functional requirement".
NARRATION: In analysis, the need becomes a requirement. This one is numbered functional requirement three, written FR-03. The system promotes the first waitlisted member when a spot opens, and notifies them. Now it is testable. Two analysts could read it and agree on whether a system meets it. A model sharpens it further. On the diagram, a booking starts in the Requested state. If the class is full, the event capacityChecked sends it to Waitlisted. Later, when a spot opens and the member is next in line, the event spotOpened sends it to Confirmed. The words in square brackets are guards, conditions that must be true for the transition to happen. You will model all of this properly in a later lecture. For now, notice what changed. We went from a sentence to a requirement and a model, and every step made the idea more precise.
TRANSITION: Cut.

### Scene 27  ·  26:47 to 27:46  ·  59 sec  ·  ~142 words
VISUAL: [diagram-build] Build the bottom two rows of w03b-waitlist-thread.svg: the design row and the implementation row, with the arrows between rows drawing down.
MOTION: The design row builds on "ordered by tier"; the promoteNext label lights on "promoteNext"; the implementation row appears on "cancel one booking" and "train desk staff".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "promoteNext" as one word. Label the design decision "illustrative".
NARRATION: In design, the requirement becomes a specification. As an illustration, suppose each class keeps its waitlist ordered by membership tier, then by the time the member joined. A step called promoteNext runs when a booking is cancelled. The booking screen tells a waiting member their place in line. Notice these are design decisions. Someone chose them, someone can challenge them, and a programmer can now write code from them. In implementation, the specification becomes software, and a test. Fill a class, cancel one booking, and check that the first member in line becomes Confirmed and receives a notification. Training then tells the desk what a waitlisted member sees, and the rollout happens one studio at a time. Four phases, four levels of detail, one idea. And at every level, the output of the previous phase is what made the next one possible.
TRANSITION: Cut.

### Scene 28  ·  27:46 to 28:47  ·  61 sec  ·  ~148 words
VISUAL: [slide] Highlight on the analysis row: the phrase "next in line" circled, with a question mark and two competing rules, "First come, first served" and "Tier first, then time".
MOTION: The circle draws on "next in line"; the two rules slide in on "first come" and "tier first"; a note "Ask the sponsor" lands on "sponsor".
AVATAR: Picture-in-picture bottom-right, a thoughtful look.
CAPTION NOTES: Terms: Elite tier, priority waitlist, open requirement. Spell "Elite".
NARRATION: Did you spot the problem in that design example? I wrote that the waitlist is ordered by tier, then time. I called it an illustration, and here is why. The case packet says the Elite tier gets a priority waitlist, and the Booking model says a spot goes to the member who is next in line. But nothing in the case says how that order is set. Is it purely first come, first served? Does tier always win? That is a gap in the materials. An analyst cannot silently invent the rule and move on. The gap has to be raised with the sponsor and recorded as an open requirement, and it has to be closed before design, because the design row needs the answer. This is gradual refinement doing its job. A vague phrase in an early phase turns into a question the next phase cannot avoid.
TRANSITION: Cut.

### Scene 29  ·  28:47 to 29:50  ·  64 sec  ·  ~154 words
VISUAL: [flow-animation] A thread labeled "FR-03" runs through four boxes in turn: the model, the design step, the test and the training note, lighting each one as it passes.
MOTION: The thread draws on "FR-03"; the four boxes light on "model", "design", "test" and "training"; a question mark appears on "which test checks this".
AVATAR: Picture-in-picture bottom-right, explaining.
CAPTION NOTES: Term: traceability. Write the identifier as FR-03 on screen.
NARRATION: There is a practical reason the requirement got a number. As an idea is refined, it changes form. It is a sentence in the request, then a requirement and a model in analysis, a specification in design, and a test in implementation. If those four things are not connected, then six months from now nobody can answer a simple question. Which test checks this requirement? Or, if the sponsor changes this requirement, which parts of the design and the test plan must change? A stable identifier such as FR-03 is the thread. Wherever the requirement appears, its number travels with it. The instructors' request that we will meet in the worked example shows the payoff, because the analyst finds every place the change lands by following the number. Lecture five A calls this practice traceability. For now, hold the idea. Refinement without a thread loses the original intent, and the number is the thread.
TRANSITION: Cut.

### Scene 30  ·  29:50 to 30:50  ·  60 sec  ·  ~144 words
VISUAL: [timeline] The case's indicative timeline as four overlapping bars for the four phases across Months one to eight: planning one to two, analysis two to four, design four to six, implementation five to eight.
MOTION: The bars draw on "planning", "analysis", "design" and "implementation"; the overlap regions highlight on "overlap".
AVATAR: Picture-in-picture bottom-right, brisk.
CAPTION NOTES: Say "Months one to two", "two to four", "four to six" and "five to eight". The bars come from the case packet timeline.
NARRATION: Drawn on a slide, the phases look like four boxes in a row. In a real project they overlap, and the case timeline shows it. Planning runs roughly Months one and two. Requirements work starts in Month two, while planning is still finishing. Analysis models run to about Month four, which is when the design-strategy decision lands. Architecture, data and interface design run Months four to six, and construction starts in Month five while design is still going. Installation by studio runs to Month eight. These overlaps are deliberate, not sloppy. Waiting for a perfect finish to every phase would cost months Pulse does not have. But the overlap has a price. Work in the later phase may rest on a decision from the earlier one that is not fully settled, so the open questions, like next in line, must be tracked and closed.
TRANSITION: Cut.

### Scene 31  ·  30:50 to 31:53  ·  63 sec  ·  ~153 words
VISUAL: [flow-animation] The four-box loop from the widget's first tab with the token travelling around it and a dashed return arrow labeled "next release or new need".
MOTION: The token travels on "Planning", "Analysis", "Design" and "Implementation"; the dashed arrow draws on "next release"; a Northside tag appears on "Northside".
AVATAR: Picture-in-picture bottom-right, explaining.
CAPTION NOTES: Name the widget: sdlc-cycle. Spell "Northside".
NARRATION: The cycle also repeats. When Pulse goes live, members will want changes, instructors will have requests, and the Northside studio will bring a new round of requirements. Each of those starts another pass through the phases, with the live system as the starting point. That is why this lecture's interactive element draws the phases as a loop, with a dashed arrow back to planning. The textbook draws them as a sequence, and both pictures are true. How much the phases overlap, and how often they repeat, is exactly what separates one development methodology from another. A methodology is an organization's formalized way of carrying out the SDLC. All of them pass through planning, analysis, design and implementation in some form. They differ in the order and emphasis they give the phases. Lecture four A surveys the families, so hold on to the cycle, because every methodology is a different way of running it.
TRANSITION: Cut.

### Scene 32  ·  31:53 to 32:18  ·  24 sec  ·  ~59 words
ROLE: recap
VISUAL: [slide] Recap card: Same idea, four levels; Gaps must be closed; Phases overlap and repeat.
MOTION: Lines appear on "four levels", "gaps" and "repeat".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None beyond standard terms.
NARRATION: To recap. The SDLC is a process of gradual refinement. The waitlist moved from a business need to a requirement and model, then a specification, then a tested feature. A vague phrase in one phase becomes a question the next must answer. And in real projects the phases overlap, as the Pulse timeline shows, and they repeat after go-live.
TRANSITION: Dissolve.

## SEGMENT 8 [content]: The five analyst roles

### Scene 33  ·  32:18 to 33:19  ·  61 sec  ·  ~147 words
VISUAL: [slide] The five role names on cards in a row, with a hat icon above each: Business analyst, Systems analyst, Infrastructure analyst, Change management analyst, Project manager.
MOTION: The five cards deal in on "business", "systems", "infrastructure", "change management" and "project manager"; the hats pop on "hats".
AVATAR: Picture-in-picture bottom-right, warm.
CAPTION NOTES: Spell the five roles exactly. Keep "systems analyst" consistent.
NARRATION: So far I have said the analyst did this and the analyst did that. On a large project that work is split among specialists, and the textbook describes five roles. The business analyst. The systems analyst, in the narrower sense of the word. The infrastructure analyst. The change management analyst. And the project manager. On a small team, one person often wears several of these hats, and at Pulse that person is you. But the hats still matter. Each role asks a different question, and the quickest way to understand a role is to ask what question it brings to the table. Notice that I said a hat and not a person. A five-person team might have six hats. A one-person team has all five. For each role we will look at its focus, its core skills and a task from the Pulse case that needs it.
TRANSITION: Cut.

### Scene 34  ·  33:19 to 34:22  ·  63 sec  ·  ~152 words
VISUAL: [side-by-side] Two role cards. Left, "Business analyst: What value will it create?" with the skills. Right, "Systems analyst: How will the information system work?" with the skills.
MOTION: Left card builds on "value"; right card builds on "information system"; a shared handoff arrow draws between them on "hand off".
AVATAR: Picture-in-picture bottom-right, clear.
CAPTION NOTES: Terms: IS standards. Expand "IS" as "information systems" on first use in captions.
NARRATION: The business analyst focuses on the business issues around the system. What value will it create, and how could the processes it touches be improved? Core skills are business knowledge, process thinking, interviewing and building a business case. A Pulse task is estimating what a working waitlist is worth in kept members and refilled seats. The systems analyst focuses on the information-system issues. How can information systems improve the business, how will the new system work, and does it respect the organization's information-system standards? The systems analyst designs the new processes with help from the business analyst, and designs the new system. Core skills are modeling, requirements, design and knowledge of those standards. A Pulse task is deciding how one member record flows between booking and billing, so staff stop retyping the same details into two tools. One owns the value. The other owns the shape of the system that delivers it.
TRANSITION: Cut.

### Scene 35  ·  34:22 to 35:21  ·  59 sec  ·  ~143 words
VISUAL: [side-by-side] Two role cards. Left, "Infrastructure analyst: Will it fit our technology?" Right, "Change management analyst: Will people adopt it?" Each with skills and a Pulse task.
MOTION: Left card builds on "hardware, software, networks and databases"; right card builds on "training"; a Harbor tablet icon appears on "Harbor".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "Harbor". Terms: infrastructure, resistance to change.
NARRATION: The infrastructure analyst focuses on how the system will fit into the organization's technical surroundings, meaning hardware, software, networks and databases. Core skills are networking, databases, knowledge of hardware and software products, and performance. A Pulse task is checking that the tablets at the Harbor studio can reach the booking database over a Wi-Fi network that was never built for business-critical use. The change management analyst focuses on the people issues around installation. Is there enough documentation and support? Are users trained? What will overcome resistance to change? Core skills are communication, training, documentation and facilitation. A Pulse task is working out how to reassure instructors who fear that a new system will cost them their regulars. Notice that these two roles are the ones most often forgotten until late. They are also the ones whose problems are most expensive to discover late.
TRANSITION: Cut.

### Scene 36  ·  35:21 to 36:21  ·  60 sec  ·  ~145 words
VISUAL: [slide] The project manager card with a triangle of "On time", "On budget" and "Benefits delivered", and the Pulse fixed points "Month eight" and "three hundred ten thousand dollars".
MOTION: The three corners light on "on time", "on budget" and "benefits"; the Pulse pins drop on "does not move".
AVATAR: Picture-in-picture bottom-right, steady.
CAPTION NOTES: Numbers: three hundred ten thousand dollars, Month eight. Spell "sponsor".
NARRATION: The project manager is responsible for making sure the project finishes on time and on budget, and that the system delivers the benefits the sponsor wanted. That last part is easy to forget. A project can finish on time, on budget and still fail, if the benefits never arrive. The role includes developing the project plans, assigning resources, managing and developing the team, and being the main point of contact for people outside the team. Core skills are planning, scheduling, leading a team, budget and risk control, and reporting. A Pulse task is telling Renee whether the Month eight date still holds when analysis runs two weeks late, and what to cut or add if it does not. At Pulse the date and the budget do not move, so the project manager's real work is managing what can move, which is scope, order and effort.
TRANSITION: Cut.

### Scene 37  ·  36:21 to 37:20  ·  59 sec  ·  ~143 words
VISUAL: [whiteboard] The running Pulse board gains five small hats under the analyst box, then a single stick figure wearing all five, labeled "You".
MOTION: Five hats appear on "five hats"; they stack onto one figure on "one person"; a caption lands on "read the focus, not the title".
AVATAR: Picture-in-picture bottom-right, a wry smile.
CAPTION NOTES: Keep "systems analyst" for the broad sense and "systems analyst role" for the narrow one when needed.
NARRATION: Two cautions before we move on. First, a role is a hat, not a person and not a rank. At a large company each hat may have a team behind it. At Pulse, with a small corporate staff, you will wear most of them, and the discipline is knowing which hat you have on. When you estimate the value of a feature you are the business analyst. When you check the network you are the infrastructure analyst. When you plan the training you are the change management analyst. Second, the word analyst is used both for the whole family and for the systems analyst specifically, and employers use their own titles. So read the focus, not the title. When a job advertisement says analyst, ask which of these five questions the person is expected to answer. That is what the job really is.
TRANSITION: Cut.

### Scene 38  ·  37:20 to 37:40  ·  20 sec  ·  ~49 words
ROLE: recap
VISUAL: [slide] Recap card with the five roles and a one-word question each: Value, System, Fit, People, Delivery.
MOTION: Words appear on "value", "system", "fit", "people" and "delivery".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None beyond standard terms.
NARRATION: To recap. The business analyst owns value, the systems analyst owns the shape of the information system, the infrastructure analyst owns the fit with technology, the change management analyst owns people and adoption, and the project manager owns delivery. They are hats, not people, and small teams combine them.
TRANSITION: Dissolve.

## SEGMENT 9 [pause]: Pause and try: who do you call

### Scene 39  ·  37:40 to 40:07  ·  147 sec  ·  ~65 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A countdown card with the question text and the five role icons.
MOTION: The countdown ring drains over the pause; the role icons stay still on "Pause the video".
AVATAR: Voice-only over visuals, friendly.
CAPTION NOTES: Spell the five roles exactly.
PAUSE: 120
QUESTION: Three tasks at Pulse. One: tablets at the front desk must reach the booking database during a Saturday rush of about two hundred fifty check-ins. Two: decide whether a cheap stopgap booking app would keep as many members as the full system. Three: write the training that explains the new waitlist rule to instructors. For each task, name the role that leads and one other role that must be consulted.
REVEAL: One: the infrastructure analyst leads and consults the systems analyst about the design. Two: the business analyst leads and consults the project manager on cost and schedule. Three: the change management analyst leads and consults the systems analyst, who knows exactly how the rule works.
NARRATION: Pause the video and try this. Three tasks are on the screen. For each one, name the role that should lead it, and one other role that must be consulted. Think about the focus of each role, not its job title. And remember that at Pulse you are all of them, so the point is which hat you put on, and whose input you need.
TRANSITION: Cut.

### Scene 40  ·  40:07 to 41:07  ·  60 sec  ·  ~144 words
VISUAL: [slide] The question card returns with each task matched to a lead role and a consulted role by arrows.
MOTION: Arrows draw on "infrastructure analyst", "business analyst" and "change management analyst" as each is named.
AVATAR: Picture-in-picture bottom-right, nodding.
CAPTION NOTES: Terms: lead role, consulted role.
NARRATION: Here is the reasoning. Task one is about how the system meets the technical environment, tablets, a network and a database, under a heavy load. That is the infrastructure analyst's focus. The systems analyst must be consulted, because the design of the system decides what traffic the network has to carry. Task two is about value. Would a stopgap keep as many members as the full system? That is a business case question, so the business analyst leads, and the project manager supplies the cost and schedule figures. Task three is about helping people adopt a change, so the change management analyst leads. But look at what the training must explain. The exact rule for promoting someone from the waitlist. Only the systems analyst can say precisely how that rule works. Every task needed two roles. That is the point of the next segment.
TRANSITION: Cut.

## SEGMENT 10 [content]: Roles working together and the value test

### Scene 41  ·  41:07 to 42:03  ·  57 sec  ·  ~137 words
VISUAL: [diagram-build] Build the role matrix w03b-role-matrix.svg row by row: business analyst, systems analyst, infrastructure analyst, change management analyst, then the project manager bar spanning all four phases.
MOTION: Rows fill on "business analyst", "systems analyst", "infrastructure analyst" and "change management analyst"; the wide bar draws on "every phase"; a caption "teaching guide" appears on "not a rule".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Terms: leads, supports, consulted, manages. Say the matrix is a teaching guide.
NARRATION: Now put the roles and the phases on one grid. This matrix is a teaching guide to where each role usually carries the most weight. It is not a rule from the textbook, and real teams vary. The business analyst leads in planning and analysis, where value and business needs are being settled. The systems analyst leads in analysis and design, where the shape of the system is decided. The infrastructure analyst leads in design and implementation, where architecture is chosen and the system is installed. The change management analyst leads in implementation, when people have to start using the system. And the project manager manages the whole project in every phase. Notice that no role is confined to one phase. Each rises and falls. That means there are hand-offs, and hand-offs are where projects go wrong.
TRANSITION: Cut.

### Scene 42  ·  42:03 to 43:04  ·  61 sec  ·  ~147 words
VISUAL: [flow-animation] A work item "Install the check-in console" travelling through five role lanes, picking up a small note in each: tablets and network, member record, training, acceptance criteria, schedule.
MOTION: The item moves lane to lane on "infrastructure", "systems", "change management", "business" and "project manager"; notes stick on "note".
AVATAR: Picture-in-picture bottom-right, explaining.
CAPTION NOTES: Terms: hand-off, acceptance criteria. Spell "check-in console".
NARRATION: Take one work item and watch it cross the roles. Install the check-in console at a studio. The infrastructure analyst sorts out the tablets, the network and how they reach the booking database. The systems analyst makes sure the console reads the single member record and follows the standards. The change management analyst plans the training and the quick reference guide for associates who turn over often. The business analyst states what good looks like, for example that check-in should be fast enough to avoid a queue at peak, so everyone can tell whether it works. And the project manager makes sure all of it lands before the studio's go-live date. If any one of those hand-offs is dropped, the console can be installed and still fail. The analyst's skill is not only doing one role well. It is making sure the notes travel with the work.
TRANSITION: Cut.

### Scene 43  ·  43:04 to 44:05  ·  60 sec  ·  ~146 words
VISUAL: [slide] Five reasons teams struggle, each paired with its remedy: no shared goal, different vocabularies, dropped hand-offs, late specialists, nobody accountable.
MOTION: Problems appear on "goal", "vocabulary", "hand-offs", "late" and "accountable"; each remedy slides in beside its problem on "shared value", "numbered requirements", "named deliverables", "early", and "sponsor and manager".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: Spell "FR-03" as in the earlier scenes.
NARRATION: So what makes five roles work together? You can reason your way to the answer from what goes wrong. Teams struggle when they do not share a goal, so the first success factor is a goal stated as business value, in words the sponsor would recognize. Teams struggle when words mean different things to different people, so the second is a common vocabulary. Shared models and numbered requirements, such as FR-03, give everyone the same thing to point at. Teams struggle at hand-offs, so the third is named deliverables. Each role knows what it receives and what it passes on. Teams struggle when the awkward specialists join late, so the fourth is early involvement of the infrastructure and change management roles. And teams struggle when nobody is accountable, so the fifth is a project manager who owns the schedule and a sponsor who owns the value.
TRANSITION: Cut.

### Scene 44  ·  44:05 to 45:06  ·  61 sec  ·  ~148 words
VISUAL: [slide] The value test as three numbered questions: "Which problem does it answer?", "How will we know?", "What does it cost?".
MOTION: Questions appear on "which problem", "how will we know" and "what does it cost"; a ruler icon lands on "measure".
AVATAR: Picture-in-picture bottom-right, clear.
CAPTION NOTES: Term: value test. Numbers: three hundred ten thousand dollars, eight months.
NARRATION: Now return to the goal. If the point is value, a feature request should pass three questions before it earns a place in the plan. One. Which problem does it answer? Point to a stated problem in the case or the business case. If you cannot, the request may be a nice idea, but it is not yet justified. Two. How will we know? Name a measure, a complaint count, a no-show rate, hours saved, a studio opened. A benefit that nobody can check is only a hope. Three. What does it cost? Every feature competes for the same budget, the same calendar and the same attention. At Pulse that means three hundred ten thousand dollars and eight months. The test is short on purpose. You can run it in a meeting, out loud, in a minute, and it usually settles whether a request deserves a closer look.
TRANSITION: Cut.

### Scene 45  ·  45:06 to 46:06  ·  60 sec  ·  ~146 words
VISUAL: [side-by-side] Left, "Loyalty points program" scored against the three questions with three crosses. Right, "Fast check-in for a new associate" scored with three ticks and a note "Cuts training cost".
MOTION: Crosses stamp on the left card on "no problem", "no measure" and "no budget"; ticks stamp on the right card on "training cost"; a caption lands on "quality that creates value".
AVATAR: Picture-in-picture bottom-right, balanced.
CAPTION NOTES: Terms: out of scope, usability. Spell "loyalty".
NARRATION: Apply the test to a loyalty points program, the kind of idea someone will suggest. It answers none of the five case problems, so it fails the first question. It has no measure tied to the project, and the case lists it as out of scope. It is not a terrible idea. It is just not a value-creating part of this project. But be careful about what the test does not say. It does not say that quality, usability or polish are worthless. An interface that a new front-desk associate can learn in an afternoon directly reduces training cost, and with high turnover, that is real money every term. That quality creates value. What the test rejects is quality, or features, pursued for their own sake. A wonderful system is fine when its wonder is aimed at a problem. The mistake is making wonder the goal.
TRANSITION: Cut.

### Scene 46  ·  46:06 to 47:05  ·  59 sec  ·  ~142 words
VISUAL: [screen-recording] The sdlc-cycle widget. First the Walk the cycle tab on the waitlist view, then the Who do you call tab answering one situation, then the Value check tab ticking the problem-driven set and then everything.
MOTION: The token advances on "Next phase"; the matrix row highlights on "the right role"; the problem list lights on "problem-driven set"; unanswered extras flag on "answers no problem".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Name the widget: sdlc-cycle. Name its three tabs: Walk the cycle, Who do you call, Value check.
NARRATION: The interactive element at the bottom of the lecture page has three tabs, and each one rehearses something from this lecture. On Walk the cycle, step through the four phases and switch to the waitlist view to watch the same idea become more specific each time. On Who do you call, read a Pulse situation and choose the role it needs. The matrix below the question shows each role's focus, its skills and where it usually leads, and it highlights the answer. On Value check, tick the features you would build and watch which of the five case problems light up. Try the problem-driven set first. Then tick everything. You will find that some features light nothing up. Those are the ones that answer no listed problem, and they would spend the same budget and the same eight months for no value.
TRANSITION: Cut.

### Scene 47  ·  47:05 to 47:27  ·  22 sec  ·  ~54 words
ROLE: recap
VISUAL: [slide] Recap card: Roles rise and fall; Hand-offs carry the work; Value test, three questions.
MOTION: Lines appear on "rise and fall", "hand-offs" and "three questions".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None beyond standard terms.
NARRATION: To recap. Every role touches more than one phase, so the work depends on hand-offs. Teams succeed with a shared value goal, a common vocabulary, named deliverables, early specialists and clear accountability. And any feature request faces the value test. Which problem does it answer, how will we know, and what does it cost?
TRANSITION: Dissolve.

## SEGMENT 11 [example]: Pulse Fitness worked example: a request that crosses four phases

### Scene 48  ·  47:27 to 48:24  ·  57 sec  ·  ~137 words
VISUAL: [slide] The first two rows of the worked-example table: Planning and Analysis, each with its Pulse question, deliverable, lead roles and window.
MOTION: Rows build on "planning" and "analysis"; the lead roles highlight on "business analyst" and "systems analyst"; the windows light on "Months one to two".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Numbers: Months one to two, two to four. Spell "PBMS" and expand on first use in the lecture.
NARRATION: Let's put everything together on a single Pulse example. First the whole project, then one request. For planning, the Pulse question is whether replacing ClassSpot is worth it, and what the plan is. The deliverables are the system request, the feasibility analysis, the business case and the project plan. The business analyst and the project manager lead, in Months one and two. For analysis, the question is whom the Pulse Booking and Membership System must serve and what it must do. The deliverable is the system proposal, with requirements such as FR-03, the as-is and to-be views and the models. The business analyst and the systems analyst lead, from Month two to Month four. Notice the overlap in Month two, where planning is finishing and requirements work has already begun. That overlap is built into the case.
TRANSITION: Cut.

### Scene 49  ·  48:24 to 49:22  ·  58 sec  ·  ~140 words
VISUAL: [slide] The last two rows of the worked-example table: Design and Implementation, with their Pulse questions, deliverables, lead roles and windows.
MOTION: Rows build on "design" and "implementation"; the lead roles highlight on "infrastructure analyst" and "change management analyst"; the windows light on "Months five to eight".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Numbers: Months four to six, five to eight. Terms: system specification, conversion plan, support plan.
NARRATION: Design asks whether Pulse builds, buys or outsources, and how the architecture, the screens and the data work. Its deliverable is the system specification. The systems analyst and the infrastructure analyst lead, from Month four to Month six. Implementation asks whether the system is built, tested, installed studio by studio and supported. The deliverables are the working system, the conversion and training plans, and the support plan. The infrastructure analyst, the change management analyst and the project manager lead, from Month five to Month eight. Look at the overlap again. Construction starts in Month five, while design is still going. So any open question in the design, like how the waitlist is ordered, can still hurt the build. Keep that in mind, because we are about to drop a real request into this timeline, and watch how far it travels.
TRANSITION: Cut.

### Scene 50  ·  49:22 to 50:20  ·  58 sec  ·  ~140 words
VISUAL: [whiteboard] On the running Pulse board, a speech bubble from an instructor: "Our regulars should get first claim on spots freed from a full class." Pinned at Month three on the timeline.
MOTION: The bubble appears on "instructors"; the pin drops on "Month three"; a link line is drawn to the FR-03 note on "FR-03".
AVATAR: Picture-in-picture bottom-right, a thoughtful look.
CAPTION NOTES: Spell "regulars". Write the requirement as FR-03.
NARRATION: It is Month three. The instructors come to you with a request. Their regular students should get first claim on spots that open up in a full class. It sounds small. It sounds friendly. And it comes from a group that is attached to ClassSpot and worried about losing the followings they have built. What do you do? You do not say yes, and you do not say no. You do what an analyst does, which is to find where it lands. This request touches the waitlist, and the waitlist is functional requirement three. So it is not a tweak to a screen. It is a possible change to a requirement that already sits in the middle of the booking model. Before anything else, run the value test, because the value test tells you whether the request deserves the time.
TRANSITION: Cut.

### Scene 51  ·  50:20 to 51:23  ·  63 sec  ·  ~153 words
VISUAL: [slide] The value test applied: Question one "Which problem?", with "adoption by instructors" and a tension note "Elite priority waitlist"; Question two "How will we know?"; Question three "What does it cost?".
MOTION: Answers appear on "adoption", "retention" and "complexity"; a warning marker lands on "Elite".
AVATAR: Picture-in-picture bottom-right, careful.
CAPTION NOTES: Terms: Elite tier, priority waitlist, instructor retention. Spell "Elite".
NARRATION: Question one. Which problem does it answer? Honestly, it touches adoption, because instructors who feel looked after are more likely to welcome the new system. That is a real concern in the case. But it also pulls against the Elite tier, which already has a priority waitlist, and against fairness to members who are not anyone's regular. Question two. How will we know it helps? Pulse could watch instructor retention and member complaints, though the case gives no numbers for either, so any target would be an assumption we must label. Question three. What does it cost? It complicates the ordering rule behind functional requirement three, and that rule is already an open gap, because the case does not say how next in line is decided. So this is not a yes or a no. It is a request with real value and real cost, and it belongs in front of the sponsor.
TRANSITION: Cut.

### Scene 52  ·  51:23 to 52:24  ·  61 sec  ·  ~147 words
VISUAL: [diagram-build] A four-row table drawn on the whiteboard: Planning, Analysis, Design, Implementation, each with what changes and the role most involved, built row by row.
MOTION: Rows draw on "planning", "analysis", "design" and "implementation"; a ripple line runs down the table on "travels".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Terms: change request, impact. Spell "promoteNext".
NARRATION: Now see where the change would land. In planning, the sponsor must decide whether this is in scope, and it may shift the schedule or the budget, so the project manager brings it to Renee. In analysis, functional requirement three and the guard, next in line, must be redefined, and the new rule written down. The business analyst and the systems analyst do that together. In design, the ordering of the waitlist and the promoteNext step must change, and that is the systems analyst's work. In implementation, there are new tests, and training for the desk staff, who will have to explain the rule to members who ask why they were passed over. That is the change management analyst's concern. One request travelled through four phases and touched four roles. The ripple is the real cost, and nobody could see it by looking at the request alone.
TRANSITION: Cut.

### Scene 53  ·  52:24 to 53:24  ·  60 sec  ·  ~144 words
VISUAL: [side-by-side] Three candidate rules as cards: "Tier first, then time", "First come, first served", "Limited regulars rule", each with a pro and a con for instructors, Elite members and other members.
MOTION: The three cards deal in on "tier first", "first come" and "regulars rule"; pro and con tags flip on "instructors", "Elite" and "other members".
AVATAR: Picture-in-picture bottom-right, balanced.
CAPTION NOTES: Terms: stakeholder groups. Spell "Elite".
NARRATION: The analyst's job here is not to pick a favorite. It is to lay out the choices so the sponsor can decide knowingly. Option one is tier first, then time joined. It honors the priority waitlist that Elite members were promised, but regulars on lower tiers get nothing special. Option two is strictly first come, first served. It is simple and the easiest to explain at the desk, but it quietly breaks the Elite promise. Option three is a limited regulars rule, where an instructor's regulars get a short head start. It helps the instructors, but it adds a new rule that desk staff must explain and that other members may resent. For each option, state the effect on each stakeholder group, instructors, Elite members and other members, and say what you do not know. That last part matters as much as the rest.
TRANSITION: Cut.

### Scene 54  ·  53:24 to 54:19  ·  55 sec  ·  ~134 words
VISUAL: [slide] A one-page change request summary with four lines: Request, Impact, Options, Recommendation and decision owner.
MOTION: Lines fill on "request", "impact", "options" and "decision owner"; a stamp "Open requirement" lands on "open".
AVATAR: Picture-in-picture bottom-right, calm and conclusive.
CAPTION NOTES: Terms: open requirement, decision owner. Spell "Renee Okafor".
NARRATION: So what does the analyst actually hand over? A one-page summary. The request, in the instructors' words. The impact across the four phases and the roles involved. The options with their effects on each group. And a recommendation, with the assumption it depends on. The decision belongs to Renee, because the rule shifts value between instructors and different groups of members. Until she decides, the open question stays visible in the requirements, marked as open, and does not get buried in code where nobody can find it. Step back and look at what just happened. A sentence about regulars started in a conversation, travelled through planning, analysis, design and implementation, and touched four roles. That is the whole lecture in one example, and it shows why the map matters when real requests start arriving.
TRANSITION: Dissolve.

## SEGMENT 12 [mistakes]: Common mistakes

### Scene 55  ·  54:19 to 55:14  ·  55 sec  ·  ~133 words
VISUAL: [side-by-side] Left, four sealed boxes labeled as walls. Right, four overlapping bars with a return arrow. Below, a card "Implementation is not just code".
MOTION: The walls dissolve on "sealed walls"; the overlapping bars slide in on "overlap"; the card builds on "installation" and "support plan".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: Terms: conversion, support plan.
NARRATION: Five mistakes show up again and again. The first is treating the phases as sealed walls. Students draw four boxes and assume each must be completely finished before the next begins. Real projects overlap, as the Pulse timeline does, and later phases routinely send questions back to earlier ones. If you design as if the walls were real, you will either wait for a perfection that never arrives or ignore the open questions that remain. The second is treating implementation as writing the code. Construction is only one of three steps. Installation, with its conversion and training, and the support plan are part of the same phase, and at Pulse they carry the most organizational risk. A system that is built beautifully and installed badly is a system that does not get used.
TRANSITION: Cut.

### Scene 56  ·  55:14 to 56:10  ·  56 sec  ·  ~136 words
VISUAL: [side-by-side] Left, a requirement card with "stored in a relational table" struck through. Right, a features list with "Wearable sync" and "Loyalty points" tagged "answers no problem".
MOTION: The strikethrough draws on "too early"; the tags stamp on "answers no problem"; a caption lands on "value".
AVATAR: Picture-in-picture bottom-right, a wry smile.
CAPTION NOTES: Terms: analysis versus design, value.
NARRATION: The third mistake is mixing up analysis and design. Analysis says what the system must do and whom it serves. Design says how. Writing stored in a relational table into a requirement is a design decision made too early, and it quietly removes choices the design phase should compare. The fourth mistake is measuring success by how impressive the system is. The goal is value. A feature that answers no problem, such as the loyalty points or the wearable sync, spends the budget without creating value, however good it looks in a demonstration. Ask which problem it answers, how you will know and what it costs. If you cannot answer, the right response is not no forever. It is not yet. Park the idea, and give it its own business case later, if it deserves one.
TRANSITION: Cut.

### Scene 57  ·  56:10 to 57:00  ·  50 sec  ·  ~121 words
VISUAL: [slide] A single card: "One role equals one person" crossed out, and beneath it "Infrastructure and change management join late" with a cost arrow pointing up.
MOTION: The first claim is struck on "one role, one person"; the cost arrow rises on "rework".
AVATAR: Picture-in-picture bottom-right, steady.
CAPTION NOTES: Terms: rework, adoption.
NARRATION: The fifth mistake is assuming that one role means one person, or that only the systems analyst matters. Roles are hats, and a project can have more hats than people or fewer. The infrastructure and change management roles are the ones forgotten until late, and forgetting them is a common cause of rework and rejected systems. Imagine the network limits are discovered after the design is approved, or the instructors hear about the new waitlist rule on go-live day. Both problems were visible earlier, to the right hat. So when you plan your own project, ask early which of the five questions nobody is currently asking. Whoever is not in the room is usually the role you will regret leaving out.
TRANSITION: Cut.

## SEGMENT 13 [summary]: Summary and what comes next

### Scene 58  ·  57:00 to 57:54  ·  54 sec  ·  ~130 words
VISUAL: [slide] A summary card showing the four phases with their questions and deliverables on top, the five roles in the middle and the value test at the bottom.
MOTION: The phases light in order on "planning", "analysis", "design" and "implementation"; the roles appear on "five roles"; the value test lands on "value".
AVATAR: Picture-in-picture bottom-right, warm.
CAPTION NOTES: Terms: system request, system proposal, system specification, value test.
NARRATION: Let's pull it together. The SDLC is the shared map of an information-system project. Planning asks why and how, and delivers a feasibility analysis and a project plan. Analysis asks who, what, where and when, and delivers the system proposal. Design asks how the system will operate and delivers the system specification. Implementation builds, installs and supports the system, and delivers the working system and its support plan. The phases refine one idea gradually, as the waitlist showed, and in practice they overlap and repeat. Five roles share the work. The business analyst on value, the systems analyst on the information system, the infrastructure analyst on technical fit, the change management analyst on people, and the project manager on delivery. Underneath it all sits one goal, value for the organization.
TRANSITION: Cut.

### Scene 59  ·  57:54 to 58:54  ·  60 sec  ·  ~145 words
VISUAL: [slide] Preview card for Lecture four A, Systems development methodologies, beside the loop diagram with the phases drawn in several different shapes.
MOTION: The preview title builds in on "Systems development methodologies"; the loop morphs into a straight line, then a spiral, on "sequential" and "adaptive".
AVATAR: Full-screen presenter, warm and direct.
CAPTION NOTES: Spell "Systems development methodologies". Terms: sequential, adaptive.
NARRATION: Next time, in Lecture four A, we take the cycle you now know and ask how organizations actually run it. A methodology is a formalized way of carrying out the SDLC. They all pass through the same four phases in some form, but they differ in the order they give them, how much they overlap, and how often they repeat. You will meet the families, from sequential approaches to rapid and adaptive ones, and learn how to justify a choice for a given project. Before then, finish the reading for this week, and bring your questions about Assignment One. And try the three tabs on the interactive element. Pay attention to the features that light up nothing. Whenever you catch yourself admiring an idea, ask the three questions. Which problem, how will we know, and what does it cost. See you in the next lecture.
TRANSITION: Fade out.

## ON-SCREEN TEXT INVENTORY
- Title card: "The SDLC and the analyst's job" with the Pulse Fitness name.
- Calendar and budget card: "Eight months" and "$310,000".
- Objective list: four objectives and an Assignment 1 badge.
- The phase, step, technique, deliverable ladder.
- The SDLC phases diagram with each phase question, steps and deliverable.
- Five case problems: ClassSpot deadline, booking chaos, equipment visibility, disconnected tools, growth to Northside.
- As-is and to-be panels: ClassSpot, FitBill and paper binder versus PBMS.
- What versus how sentence pair for waitlist promotion.
- Pause cards for the six-artifact question and the three-task role question, each with a countdown.
- The waitlist thread: need, FR-03 with the Booking state excerpt, ordering rule, test.
- Case timeline bars with overlaps for Months one to eight.
- Five role cards with focus, core skills and a Pulse task.
- Role matrix: Leads, Supports, Consulted, Manages.
- The value test: three questions.
- Change request summary: request, impact, options, recommendation and decision owner.
- Closing card: Lecture 4A preview and "Assignment 1 due at the start of the next week".

## ASSETS NEEDED
- Export diagrams from the site: w03b-sdlc-phases.svg, w03b-waitlist-thread.svg and w03b-role-matrix.svg.
- Screen-record the sdlc-cycle widget: the Walk the cycle tab with the waitlist view and the Play button, the Who do you call tab answering one situation, and the Value check tab with the problem-driven set and then everything ticked.
- A running Pulse Fitness whiteboard graphic that grows across scenes 5, 37, 50 and 52.
- Illustrations: a desk with a calendar and budget sheet, a napkin sketch, floor plan, working drawings and finished building series, a paper equipment binder, a tablet at a front desk.
- A timeline graphic of the case-packet phases showing the overlaps across Months one to eight.
- A countdown ring animation for the two pause cards.

## CHAPTER LIST
- 00:00 Cold open: A map for the first Monday
- 01:10 What you will be able to do
- 02:09 The SDLC and the analyst's real goal
- 09:05 Planning and analysis: the why, the who and the what
- 15:53 Design and implementation: the how and the build
- 21:19 Pause and try: which phase made it
- 24:46 Gradual refinement: one idea through four phases
- 32:18 The five analyst roles
- 37:40 Pause and try: who do you call
- 41:07 Roles working together and the value test
- 47:27 Pulse Fitness worked example: a request that crosses four phases
- 54:19 Common mistakes
- 57:00 Summary and what comes next

