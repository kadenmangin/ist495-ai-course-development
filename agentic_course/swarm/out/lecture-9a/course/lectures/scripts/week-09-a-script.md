# Week 09 · Lecture A script: Midterm review: Weeks 1 to 8

STATUS: gap-filled, review needed
WORDS: 8393
RUNTIME: 61:53

## SEGMENT 1 [cold-open]: One promise, five tools
### Scene 1  ·  00:00 to 01:14  ·  74 sec  ·  ~178 words
VISUAL: [slide] Title card "Midterm review", then an email from Renee Okafor with the subject line "Is Elite priority in the plan?" and three reply bubbles stacked beneath it.
MOTION: The title builds in on "Pulse Fitness"; the email slides in on "priority on the waitlist"; the three bubbles appear one at a time on "requirements table", "class diagram" and "state machine".
AVATAR: Full-screen presenter for the first two sentences, then picture-in-picture bottom-right. Warm and a little wry.
CAPTION NOTES: Spell "Pulse Fitness" and "Renee Okafor" exactly. Spell "Elite".
NARRATION: Imagine it is the week before the midterm, and you open a message from Renee Okafor, the owner of Pulse Fitness. She writes that Elite members pay extra for priority on the waitlist, and she wants to know whether that promise is actually in the plan. Three people reply within the hour. The first says it is a requirements question, so check the requirements table. The second says it is a class diagram question, because the member's tier has to live somewhere. The third says it is a state machine question, because the rule decides who moves from Waitlisted to Confirmed. Here is the surprise. All three are right, and none of them is complete. One promise touches the requirements, the use cases, the classes, the life of a booking and the layers of the design. This review is built around that skill. Not which definition you remember, but which question you were just asked, and which tool answers it. We will come back to Renee at the end and trace her promise through everything you have learned.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:14 to 02:11  ·  58 sec  ·  ~139 words
VISUAL: [slide] Five numbered objectives on a clean card, each with a small tool icon: a ruler, a clipboard, a diagram, a calculator and a scale.
MOTION: Each objective builds in on its number; the five icons pop in on "tool".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Expand "SDLC" as "systems development life cycle" on first mention. Spell "Pulse Fitness".
NARRATION: By the end of this lecture you should be able to do five things. First, choose the tool that answers a given Pulse Fitness question, whether it is a feasibility measure, a requirement technique or a diagram, and say why in one sentence. Second, classify requirements, pick a gathering technique and read a traceability matrix for gaps and orphans. Third, pick the right diagram for a scenario and read use case, class and state machine diagrams accurately, including multiplicity, include versus extend and guards. Fourth, calculate payback, return on investment, instability and a simple cohesion score from the numbers you are given. Fifth, apply hard constraint screens and a weighted matrix to a design strategy decision, and explain what the matrix cannot tell you. We take it in five passes, with two pauses where you try a problem yourself.
TRANSITION: Cut.

## SEGMENT 3 [content]: Weeks 1 to 3: systems, society, planning and the SDLC
### Scene 3  ·  02:11 to 03:17  ·  65 sec  ·  ~158 words
VISUAL: [diagram-build] The concept map from the site, built column by column: Weeks 1 to 3 context and planning, Weeks 4 and 5 requirements, Weeks 5 to 7 models, Week 8 bridge to design, with a traceability band and a Pulse Fitness band underneath.
MOTION: Each column drops in on "context", "requirements", "models" and "bridge to design"; the lower band draws on "traceability".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "Weeks one to three". Spell "traceability".
NARRATION: Start with the map, because every exam question lives in one box of it. Weeks one to three ask whether we should do this at all, and in what frame. Weeks four and five ask what the system must do. Weeks five to seven ask how we describe it precisely, with models. And week eight asks whether that description is sound enough to build from, and how the thing will get built. Under the last three columns runs a band for traceability, because every requirement should map to a model and every model should map back to a requirement. Under everything sits the Pulse Fitness case, which gives you one set of facts and one set of canonical models in every week. So when a question arrives, your first move is not to answer it. Your first move is to find its box on this map. Once you know the box, you know which tools are in play.
TRANSITION: Push.

### Scene 4  ·  03:17 to 04:20  ·  63 sec  ·  ~153 words
VISUAL: [diagram-build] A block diagram: a boundary around "PBMS" with member app, booking, membership and equipment inside, and a box outside labelled "Payment gateway" with two arrows across the boundary.
MOTION: The boundary draws on "boundary"; the gateway box appears on "outside"; the two arrows draw on "charge request" and "payment confirmation".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand PBMS as "Pulse Booking and Membership System" on first mention. Say "open system".
NARRATION: Week one gave you the vocabulary of systems. A system is interacting elements organized as a whole with a purpose. Its boundary separates it from its environment, and inputs and outputs are the flows that cross that line. The review habit is simple. For any element in a scenario, ask whether the system controls it. Take the payment gateway. The case packet says the Pulse Booking and Membership System integrates with the gateway and does not replace it. So the gateway sits in the environment. A charge request is an output that crosses the boundary, and a payment confirmation is an input that crosses back. Every real information system is an open system, because it exchanges flows with its environment. And watch for feedback. A rising no-show rate triggers reminder messages, the reminders lower no-shows, and the output has come back to influence the system's later behavior. That loop is a feedback loop.
TRANSITION: Dissolve.

### Scene 5  ·  04:20 to 05:22  ·  62 sec  ·  ~150 words
VISUAL: [side-by-side] Left: a TOE triangle with technology, organization and environment, each with a Pulse example. Right: the five hype cycle phases drawn as a curve, in order.
MOTION: The triangle corners light up on "technology", "organization" and "environment"; the curve draws left to right and the dip is highlighted on "Trough of Disillusionment".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Trough of Disillusionment", "Tornatzky and Fleischer", "Gartner". Say "T O E".
NARRATION: Weeks one and two covered technology and society. Adoption follows an S-curve, from innovators through laggards. For an organization, the framework to remember is T O E, from Tornatzky and Fleischer. It explains adoption through three contexts. Technology asks about fit and complexity. Organization asks about size, skills and the ability to absorb new knowledge. Environment asks about competitors, vendors and regulation. At Pulse, the ClassSpot sunset is an environment factor, the lack of developers at corporate is an organization factor, and the maturity of booking products is a technology factor. Then the hype cycle, in order. Innovation Trigger, Peak of Inflated Expectations, Trough of Disillusionment, Slope of Enlightenment and Plateau of Productivity. Spell it Trough, with a T, because it is a named phase and the exam will check. A common question asks where a technology sits when early results fall short of the promises. That is the Trough.
TRANSITION: Push.

### Scene 6  ·  05:22 to 06:31  ·  70 sec  ·  ~168 words
VISUAL: [slide] Two columns headed "Winners" and "Losers" for the Pulse booking system, with front desk and members on one side and instructors with regulars on the other, and a small "mitigation" tag on each loss.
MOTION: Rows build on "front desk", "members" and "instructors"; the mitigation tags slide in on "mitigation".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Say "social informatics" and "mutual shaping".
NARRATION: Week two also gave you social informatics, which says technology and society shape each other. That is mutual shaping. A system changes how work is done, and the people doing the work change the system by using it in ways nobody planned. Technology is not value neutral, because design choices embed values. Who wins and who loses when Pulse moves to one booking system? Front-desk staff win if the same member data stops being typed twice. Members win if the waitlist actually works. But instructors who built personal followings on the old app may lose flexibility they valued. Most groups gain on some things and lose on others. The analyst's job is not to pretend nobody loses. It is to name each group that bears a cost, and to plan a mitigation, such as keeping regulars able to see their own rosters early. If an exam asks what an analyst does with winners and losers, the answer is name the group, name the cost and plan the mitigation.
TRANSITION: Dissolve.

### Scene 7  ·  06:31 to 07:37  ·  65 sec  ·  ~158 words
VISUAL: [timeline] Four phases left to right, each with its guiding question and its deliverable: planning with "why", analysis with "who, what, where and when", design with "how", implementation with "build, deliver, support".
MOTION: Phases appear in turn on "planning", "analysis", "design" and "implementation"; deliverable chips drop under each on "deliverable".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "S D L C". Spell "system request", "system proposal", "system specification".
NARRATION: Now the S D L C, the systems development life cycle, and the trick is to attach one question to each phase. Planning asks why we should build this, and how to organize the project. Analysis asks who will use it, what it does, and where and when it is used. Design asks how it will work. Implementation builds the system, delivers it and keeps it running. Each phase takes the previous phase's decisions and makes them sharper, which is gradual refinement, and sometimes a later phase sends you back. Each phase also hands over a deliverable. The system request and project plan come from planning. The system proposal comes from analysis, a decision package that lets the sponsor continue, reshape or stop. The system specification comes from design, and working software plus a support plan come from implementation. If an exam names a deliverable and asks for its phase, work backward from the question the deliverable answers.
TRANSITION: Push.

### Scene 8  ·  07:37 to 08:41  ·  65 sec  ·  ~156 words
VISUAL: [side-by-side] Three feasibility lenses as cards: technical, economic, organizational, each with a Pulse question. Beneath them, two labelled chips: "Constraint: eight months, three hundred ten thousand dollars" and "Assumption: gateway API is usable".
MOTION: Cards build on "technical", "economic" and "organizational"; the two chips slide in on "constraint" and "assumption".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "three hundred ten thousand dollars". Say "return on investment" on first mention, then "R O I".
NARRATION: Planning leads to feasibility analysis, which has three lenses. Technical feasibility asks whether the system can be built or bought with the skills and technology available. Economic feasibility asks whether the benefits justify the costs, and it uses measures such as the payback period and return on investment. Organizational feasibility asks whether the people affected will accept the system and fold it into daily work. A strong answer usually touches all three, because a project can be cheap and buildable and still fail because the front desk will not use it. Keep two words apart. A constraint is a hard limit that holds unless it is formally changed. For Pulse, the eight month ClassSpot deadline and the three hundred ten thousand dollar one-time ceiling are constraints. An assumption is something you treat as true for planning that could be wrong, such as the payment gateway having a usable interface. Assumptions carry risk until somebody checks them.
TRANSITION: Dissolve.

### Scene 9  ·  08:41 to 09:50  ·  68 sec  ·  ~165 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard begins. A cost of thirty thousand dollars on the left, a stack of monthly savings of two thousand dollars growing right, and a marker where the stack reaches the cost at fifteen months.
MOTION: Savings blocks stack up on "two thousand dollars"; the break-even marker drops on "fifteen months"; a 140 percent label appears on "return on investment".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Say "thirty thousand dollars", "two thousand dollars" and "one hundred forty percent". Label the figures "illustrative assumption".
NARRATION: Here is a worked problem, with numbers that are an illustrative assumption made up for practice. A phone check-in add-on costs thirty thousand dollars once and saves two thousand dollars a month in front-desk time. The payback period is the cost divided by the monthly net benefit, so thirty thousand over two thousand is fifteen months. Return on investment needs a period, so take thirty-six months. The benefit over that time is thirty-six times two thousand, which is seventy-two thousand dollars. Subtract the thirty thousand cost and the net benefit is forty-two thousand. Divide by the cost and the return on investment is one hundred forty percent. Now the habit that earns points. The economic answer depends on the saving being believable, so say so. And then ask the organizational question, which is whether a front desk with high turnover will actually use it. A number invented for practice must be labeled as an assumption, and the verdict must name the assumption it rests on.
TRANSITION: Cut.

### Scene 10  ·  09:50 to 10:11  ·  22 sec  ·  ~52 words
ROLE: recap
VISUAL: [slide] Three-line recap card: "Boundary, TOE, hype cycle order. Phase questions and deliverables. Three lenses, constraint versus assumption, payback."
MOTION: Lines build on "boundary", "phase questions" and "payback".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling "Trough".
NARRATION: Quick recap. Find the boundary before you name inputs and outputs. Know the three TOE contexts and the five hype cycle phases in order. Attach one question and one deliverable to each SDLC phase. Judge feasibility through three lenses, keep constraints apart from assumptions, and label any practice number as an assumption.
TRANSITION: Dissolve.

## SEGMENT 4 [content]: Weeks 4 and 5: methodologies, requirements and traceability
### Scene 11  ·  10:11 to 11:12  ·  61 sec  ·  ~147 words
VISUAL: [diagram-build] A ladder from "plan-driven" at the top to "adaptive" at the bottom: waterfall, parallel development, phased development, prototyping, throwaway prototyping, Unified Process, Scrum and Extreme Programming, with DevOps as a side rail.
MOTION: Rungs fill in from the top on "waterfall", "phased" and "agile"; the side rail draws on "DevOps".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Extreme Programming" on first mention, then "X P". Spell "Scrum", "Unified Process".
NARRATION: Week four was methodologies. A methodology specifies the order of work, the deliverables, the techniques, the roles and the tools. Process centered methodologies build the system around what it does, data centered ones around what it stores, and the object oriented approach builds around objects that bundle both. Then comes a ladder from plan driven to adaptive. Waterfall finishes each phase and gets approval before the next one starts. Parallel and phased development split the system into parts. Prototyping puts something in front of users early, and a throwaway prototype is discarded once it has answered a question. The Agile Manifesto, from two thousand one, values working software, collaboration and responding to change, and it sits behind Scrum and Extreme Programming. The Unified Process is use case driven, centered on architecture and iterative. DevOps joins development and operations through automation, so changes reach production quickly and reliably.
TRANSITION: Push.

### Scene 12  ·  11:12 to 12:14  ·  62 sec  ·  ~150 words
VISUAL: [chart] A table of six situation factors as rows and four Pulse workstreams as columns, with a coloured dot for each. Beneath: the chosen method for each workstream.
MOTION: Rows build on "clarity", "risk" and "schedule pressure"; the chosen methods appear on "agile" and "specification".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Product Owner" and "Scrum Master". Spell "Scrum".
NARRATION: How do you choose? Compare the situation to the method. How clear are the requirements? How risky is the project? How tight is the schedule? How big is the team? Are users available every day? Are signed documents required? At Pulse, the member booking experience has fuzzy requirements, instructors nearby and a tight date, so an agile method fits. Billing and payment integration has understood rules, a fixed gateway contract and a need for documentation because money is involved, so a specification driven approach fits. The program as a whole is a hybrid, because different workstreams call for different methods. And know Scrum exactly. It is a lightweight framework with three accountabilities, the Product Owner, the Scrum Master and the developers, with fixed length sprints and self managing teams. Do not describe it as chaotic. That is an opinion, not a definition, and a definition is what the exam wants.
TRANSITION: Dissolve.

### Scene 13  ·  12:14 to 13:20  ·  66 sec  ·  ~160 words
VISUAL: [side-by-side] Left: three requirement levels, business, functional and non-functional, with one Pulse statement under each. Right: a vague statement "check-in is fast" crossed out and replaced by "check-in completes in under five seconds per member at peak".
MOTION: The three levels build on "business", "functional" and "non-functional"; the crossed-out statement is replaced on "something someone could check".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "functional requirement" and "non-functional requirement". Say "N F R zero one".
NARRATION: Week four's second lecture was requirements. A requirement states what the system must do or what quality it must have, and it is written so that it can be checked. A business requirement says why the organization needs something, in business terms. A functional requirement describes a process the system performs or information it holds. A non-functional requirement describes a quality such as performance, security, usability or reliability. Quality is the test of a good requirement. Check-in is fast cannot be tested. Front-desk check-in completes in under five seconds per member at peak hours is something someone could check, and it is N F R zero one in the Pulse model. Requirements should also be singular. A single row that bundles purchase, renew, freeze and cancel hides four behaviors, so split it and each one becomes traceable. Sorting practice follows. The system shall place a member on a waitlist when a class is full is functional, F R zero two.
TRANSITION: Push.

### Scene 14  ·  13:20 to 14:20  ·  60 sec  ·  ~145 words
VISUAL: [chart] A five-row table: technique, strength, specific risk. Interviews, JAD, questionnaires, document analysis, observation.
MOTION: Rows build on "interviews", "J A D" and "questionnaires"; the last two rows fill on "document analysis" and "observation".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand JAD as "Joint Application Development". Say "Hawthorne effect". Spell "questionnaires".
NARRATION: Gathering techniques come next, and there are five. Interviews give depth on one role, but they invite loudest voice bias if you only interview managers. Joint Application Development, or JAD, is a facilitated session that resolves conflicts between stakeholder groups live, and it falls apart without a neutral facilitator. Questionnaires reach many people cheaply, with self selection risk, because the most frustrated people answer first. Document analysis shows what the current tools capture without waiting for anyone's calendar, but it shows the designed workflow, not the actual one. Observation shows the gap between stated and actual work, but it is time limited, and the Hawthorne effect means people behave differently when they know they are watched. Notice the pattern in every row. A strength, and then a risk that is specific to that technique. A generic risk like it might not work well earns nothing.
TRANSITION: Dissolve.

### Scene 15  ·  14:20 to 15:23  ·  63 sec  ·  ~152 words
VISUAL: [flow-animation] Three Pulse questions on the left, each with an arrow that lands on a technique card on the right: "How widespread is waitlist frustration among about nine thousand members" to questionnaire, "Do instructors and the front desk agree on booking flexibility" to JAD, "What does the front desk really do when a booking does not appear" to observation.
MOTION: Each arrow draws on "questionnaire", "JAD" and "observation"; a small caution flag appears on "self selection".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "nine thousand members". Expand JAD again as "J A D".
NARRATION: Let us match techniques to questions, because that is exactly how they are tested. How widespread is waitlist frustration across about nine thousand members? That is a breadth question, so choose a questionnaire, and add a note about self selection. Do instructors and the front desk agree on how flexible booking should be? That is a conflict between groups, so choose a J A D session with a neutral facilitator. What does the front desk really do when a booking does not appear? Stated and actual work differ, so choose observation, and mention the Hawthorne effect. A sensible plan also puts the techniques in order. Document analysis goes first, because it costs nobody's time. Then interviews for depth, then a J A D session to settle conflicts, then a questionnaire for breadth, and observation last as ground truth. Cheap before expensive, depth before breadth, and observation to check what everyone told you.
TRANSITION: Push.

### Scene 16  ·  15:23 to 16:23  ·  60 sec  ·  ~144 words
VISUAL: [chart] A small traceability matrix with three requirement rows and three use case columns, marks in some cells, one empty row circled as a gap and one empty column circled as an orphan.
MOTION: Marks fill in on "Join Waitlist"; the empty row circles on "gap"; the empty column circles on "orphan".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "traceability matrix", "baseline", "gap" and "orphan".
NARRATION: Week five was follow through. The requirements definition document lists requirements with identifiers, priorities and sources. Once the sponsor approves it, it is a baseline, and from then on changes pass through a formal change request. Traceability links each requirement forward to the use cases, models and tests that satisfy it, and backward to the need that justifies it. A traceability matrix puts requirements in rows and use cases in columns. An empty row is a gap, because nothing delivers that requirement. An empty column is an orphan, a use case nobody asked for. An orphan is either a missing requirement or gold plating, and you decide which by checking the case. One more subtlety. A requirement that applies to the whole system, such as supporting a fifth studio without a redesign, may correctly have no use case, because it shapes the architecture instead.
TRANSITION: Dissolve.

### Scene 17  ·  16:23 to 17:23  ·  60 sec  ·  ~146 words
VISUAL: [side-by-side] Left: "As-is" with three disconnected tools and manual re-entry. Right: "To-be" with one data model. A bar between them lists gaps, each tagged with a requirement.
MOTION: The left side fades in on "as-is"; the right on "to-be"; gap rows build on "gap analysis".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "business process automation", "improvement" and "reengineering". Spell "FitBill" and "ClassSpot".
NARRATION: The last piece of week five is as-is versus to-be. The as-is system is the current way of working, with its tools and workarounds. At Pulse that means FitBill, ClassSpot and a paper binder. The to-be system is the future way of working, one integrated system. A gap analysis compares the two and lists what must change, with each gap tied to a requirement. Then the analysis strategy says how far to go. Business process automation computerizes the current process. Business process improvement makes it more efficient or more effective. Business process reengineering redesigns it from scratch. The more radical the strategy, the more benefit and the more organizational risk. Finally, the two bookends. The system request opens the project, and the system proposal closes analysis as a decision package. If a question asks which document sits where, request first, proposal at the end of analysis.
TRANSITION: Cut.

### Scene 18  ·  17:23 to 17:50  ·  27 sec  ·  ~65 words
ROLE: recap
VISUAL: [slide] Three-line recap card: "Match method to situation. Check every requirement, pick the technique, order the plan. Gap is a row, orphan is a column."
MOTION: Lines build on "match", "pick the technique" and "orphan".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Quick recap. Choose a methodology by comparing the situation to the method, and define Scrum exactly. Write requirements that someone could check, at the right level, one at a time. Match each technique to its strength and name its specific risk. In a traceability matrix an empty row is a gap and an empty column is an orphan, and gap analysis ties as-is to to-be.
TRANSITION: Dissolve.

## SEGMENT 5 [pause]: Pause and try: a matrix with a hole in it
### Scene 19  ·  17:50 to 20:14  ·  144 sec  ·  ~57 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A small matrix: rows "F R zero two waitlist", "F R zero five live instructor roster" and "N F R zero one check-in under five seconds"; columns "Join Waitlist", "Check In at Front Desk" and "Generate Utilization Report". Marks: F R zero two with Join Waitlist, N F R zero one with Check In at Front Desk. A countdown timer sits in the corner.
MOTION: The matrix appears on "pause the video"; the countdown starts on "one hundred twenty seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Say each identifier as letters then number: "F R zero two", "F R zero five", "N F R zero one".
NARRATION: Pause the video and try this. The matrix on screen has three requirements and three use cases, and only two cells are marked. Which requirement is a gap? Which use case is an orphan? Does the orphan mean you should delete it? Remember that the case packet puts reporting in scope. You have one hundred twenty seconds.
PAUSE: 120
QUESTION: The matrix links FR-02 (waitlist) to Join Waitlist and NFR-01 (check-in under 5 seconds) to Check In at Front Desk. FR-05 (live instructor roster 24 hours before class) has no mark. Generate Utilization Report has no mark in its column. (1) Which requirement is a gap? (2) Which use case is an orphan? (3) Should you delete the orphan? The case packet puts cross-studio reporting in scope.
REVEAL: (1) FR-05 is the gap: nothing in the matrix delivers the live roster. (2) Generate Utilization Report is the orphan in this excerpt. (3) No. Reporting is in scope, so the likelier repair is a missing requirement row for the utilization report, not deleting the use case. NFR-01 mapped to check-in is fine.
TRANSITION: Dissolve.

## SEGMENT 6 [content]: Weeks 5 and 6: choosing the diagram, use cases and class models
### Scene 20  ·  20:14 to 21:19  ·  65 sec  ·  ~157 words
VISUAL: [side-by-side] Left: the matrix from the pause with the answers marked: the roster row circled as a gap, the report column circled as an orphan. Right: a new row appearing for the utilization report requirement.
MOTION: The circles draw on "gap" and "orphan"; the new row slides in on "missing requirement".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "F R zero five". Spell "utilization".
NARRATION: Here is the answer. Functional requirement zero five, the live instructor roster, has no mark anywhere, so it is the gap. Nothing in the model delivers it. Either a use case such as viewing the class roster is missing, or it exists and was never linked. Generate Utilization Report has a column but no requirement behind it, so it is the orphan. Now the tempting mistake is to delete it as gold plating. But the case packet lists cross-studio reporting inside the project scope, so the more likely repair is a missing requirement row. That is how you handle an orphan. Check the case before you cut. Last, non-functional requirement zero one is mapped to check-in, and that is fine. A quality requirement attaches to the use case whose behavior it measures. With that settled, we move from what the system must do to how we draw it, and the question that decides everything is which diagram.
TRANSITION: Push.

### Scene 21  ·  21:19 to 22:25  ·  66 sec  ·  ~160 words
VISUAL: [diagram-build] The "which diagram" decision chart from the site builds one row at a time: question, arrow, diagram name, cue words.
MOTION: Rows draw on "who", "what things", "in what order", "which messages", "one object" and "which layer".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "U M L" on first mention and expand as "Unified Modeling Language". Spell "package diagram".
NARRATION: The Unified Modeling Language, U M L, gives you a family of diagrams, and each one answers a different kind of question. Learn the questions, not just the names. Who uses the system, and for what goal? That is a use case diagram. What things must the system know about, and how are they linked? A class diagram. In what order does the work happen, with decisions and parallel steps? An activity diagram. Which messages pass between which parties in one scenario? A sequence diagram. Which conditions does one object pass through in its life? A state machine diagram. And which groups of classes sit in which layer, and who depends on whom? A package diagram. Cue words help. Actor and goal point to use cases. Has and how many point to classes. Then and if point to activities. Asks and replies point to sequences. Status and only when point to state machines. But cue words are hints, not proof.
TRANSITION: Dissolve.

### Scene 22  ·  22:25 to 23:31  ·  66 sec  ·  ~159 words
VISUAL: [screen-recording] The which-diagram widget: a scenario about the front-desk check-in messages, the option buttons, the cue button, and the explanation panel after a wrong pick.
MOTION: The scenario types in on "scenario"; the wrong button turns red on "not that one"; the explanation panel opens on "tempting".
AVATAR: Voice-only over the screen recording.
CAPTION NOTES: Name the widget "which-diagram". Say "activity versus sequence".
NARRATION: Here is the which-diagram widget from this lecture page. It shows a Pulse Fitness question, and you press the diagram that answers it. A wrong pick tells you what that diagram actually does answer, which is how you learn the boundary between two similar choices. Two pairs cause most of the damage. Activity versus sequence. An activity diagram follows the work, including who does each step. A sequence diagram follows the messages between named participants in one scenario. If the question says who does each step, think activity with swimlanes. If it says who calls whom, think sequence. And class versus state machine. A class can hold a status attribute, but only a state machine says which status can follow which, and what event causes it. If the question asks whether a cancelled booking can ever become checked in, no class diagram will answer it. Use the tricky filter on the page, and read why each wrong diagram fails.
TRANSITION: Push.

### Scene 23  ·  23:31 to 24:38  ·  68 sec  ·  ~164 words
VISUAL: [diagram-build] A use case diagram of Pulse Fitness: actors Member, Front-Desk Associate and Payment Gateway, a system boundary box, and use cases Book a Class, Verify Active Membership, Join Waitlist, Check In at Front Desk.
MOTION: The boundary box draws on "boundary"; actors fall in on "actor"; the dashed arrows draw on "include" and "extend".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Verify Active Membership". Say "extension point".
NARRATION: Use case diagrams. An actor is a role outside the system, played by a person or another system. A use case is a goal an actor can achieve, ending in a result of value. The system boundary box holds the use cases and leaves the actors outside. There are four relationships. Association joins an actor to a use case, and generalization works between actors or between use cases. Then the two the exam loves. Include is mandatory, reusable behavior of the base use case. Extend is optional or conditional behavior added at an extension point. Book a Class includes Verify Active Membership, because every booking needs it, and so does Schedule a Personal Training Session. Join Waitlist extends Book a Class at the extension point class is full, because it happens only then. The test is one question. Can the base use case reach its goal without the other one? If not, include. If yes, and the other runs only under a condition, extend.
TRANSITION: Dissolve.

### Scene 24  ·  24:38 to 25:43  ·  65 sec  ·  ~156 words
VISUAL: [side-by-side] Left: a wrong diagram with an extend arrow from Check In at Front Desk to Book a Class, with a red cross. Right: two separate use cases linked through a Booking record, with a Monday and Thursday date strip.
MOTION: The red cross lands on "wrong twice"; the date strip appears on "Monday" and "Thursday".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "happens after".
NARRATION: A worked problem. A student draws Check In at Front Desk as an extension of Book a Class, because it comes next. What is wrong? Two things. First, sequence in time is not an extend relationship, and neither include nor extend means happens after. A member who books on Monday and checks in on Thursday has done two separate use cases, linked by the Booking record, and that link shows up in the booking's life cycle, not as an arrow between use cases. Second, Book a Class reaches its goal without any check-in, so the dependency the student drew points the wrong way and for the wrong reason. A related error is using these arrows to chop a big use case into steps. A step that gives no value to an actor belongs in the flow of the use case, not on the diagram. Keep use cases as goals, and keep time in the behavior models.
TRANSITION: Push.

### Scene 25  ·  25:43 to 26:43  ·  60 sec  ·  ~144 words
VISUAL: [whiteboard] The Pulse Fitness whiteboard grows: a ClassSession box with an attribute "instructor : String" crossed out and replaced by an Instructor class with a line to ClassSession.
MOTION: The old attribute is crossed out on "String"; the Instructor class appears on "certifications"; the line draws on "teaches".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "C R C". Expand as "class, responsibility, collaborator". Say "eleven classes" and "nine associations".
NARRATION: Class models. An object is one particular thing, such as Tuesday's six o'clock cycling session at Riverside. A class is the description shared by all objects of one kind. An attribute is a named, typed fact. The key judgment is attribute or class. If a thing has its own attributes or relationships, it is a class. An instructor stored as a text string on ClassSession hides someone with certifications who teaches many sessions, so Instructor is a class. You find classes by textual analysis, where nouns in use case descriptions suggest classes and attributes, and verbs suggest operations. C R C cards, which list a class, its responsibilities and its collaborators, test your classes by role play. The canonical Pulse model has eleven classes and nine associations. Member, Membership, Studio, ClassSession, Booking, Equipment, MaintenanceRecord, PersonalTrainingSession, and StaffMember with its two subclasses, Instructor and PersonalTrainer.
TRANSITION: Dissolve.

### Scene 26  ·  26:43 to 27:41  ·  58 sec  ·  ~141 words
VISUAL: [diagram-build] Two classes ClassSession and Booking joined by a line. The right multiplicities one and zero to many appear, then a wrong version with one to many at the Booking end that is circled.
MOTION: The correct numbers appear on "zero to many"; the wrong version fades in on "brand new session"; the red circle draws on "never be created".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "zero to many" for 0..* and "one to many" for 1..*.
NARRATION: Reading multiplicity is the skill that costs the most points. Multiplicity counts the objects at the end where it is written, for one object at the other end. Between ClassSession and Booking, one beside ClassSession and zero to many beside Booking says one class session goes with zero or more bookings, and each booking belongs to exactly one class session. Now suppose a student writes one to many beside Booking. The diagram now claims every class session must already have a booking, so a brand new session could never be created. The fix is zero to many. The habit is to read each end aloud from both directions before you commit. And remember Assignment 4 penalizes a pair of contradictory multiplicities by a flat five points, because a diagram that disagrees with itself cannot be trusted by anyone who reads it.
TRANSITION: Push.

### Scene 27  ·  27:41 to 28:47  ·  66 sec  ·  ~159 words
VISUAL: [side-by-side] Three mini-diagrams: Studio with a hollow diamond to Equipment, a filled diamond example, and a generalization triangle from Instructor and PersonalTrainer to StaffMember. A red cross on a triangle from MaintenanceRecord to Equipment.
MOTION: The hollow diamond draws on "aggregation"; the filled diamond on "composition"; the triangle on "is-a test"; the red cross on "not a kind of".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "aggregation", "composition", "generalization" and "derived attribute".
NARRATION: Choosing the symbol. Use the lifetime test. In aggregation, a hollow diamond at the whole, the part can exist without the whole. In composition, a filled diamond, it cannot. The Assignment 4 key models Studio to Equipment as aggregation, because equipment could be reassigned or sold while the studio record remains. For generalization, use the is-a test. Is every instance of the subclass, in every way that matters, an instance of the superclass? An Instructor is a StaffMember. A MaintenanceRecord is not a kind of Equipment, so a triangle there is wrong, and the real relationship is that equipment has maintenance records. Also watch derived attributes. A booked count can be computed from the confirmed bookings, so it should not be a stored attribute in the analysis model. If you show it, write a leading slash. Seven defects explain most errors, and the last check is coverage, which compares the class diagram with the use cases in both directions.
TRANSITION: Dissolve.

### Scene 28  ·  28:47 to 29:13  ·  26 sec  ·  ~64 words
ROLE: recap
VISUAL: [slide] Three-line recap card: "Name the question, then the diagram. Include is mandatory, extend is conditional. Read multiplicity from both ends."
MOTION: Lines build on "name the question", "extend" and "both ends".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Quick recap. Name the question before you name the diagram, and use the cue words as hints only. Include is mandatory shared behavior, extend is conditional behavior, and neither means happens after. If a thing has its own data or links, it is a class. Read multiplicity from both ends, put the diamond on the whole, and use the is-a test before any triangle.
TRANSITION: Dissolve.

## SEGMENT 7 [content]: Week 7: reading behavior with activity, sequence and state machine diagrams
### Scene 29  ·  29:13 to 30:21  ·  67 sec  ·  ~163 words
VISUAL: [flow-animation] An activity diagram builds: Select class, Check capacity, a decision diamond with two guarded flows "seats available" and "class full", Confirm booking, Waitlist booking, a merge diamond, and a final node. A token moves along the path.
MOTION: The token moves on "select class"; the guards appear on "seats available" and "class full"; the merge diamond draws on "merge".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "decision", "merge", "guard". Spell "swimlane".
NARRATION: Behavior over time. The activity diagram shows a process as a graph of actions connected by flows. An action is one step of work. A decision is a diamond with one flow in and several guarded flows out, and exactly one of them is taken. A merge is a diamond with several flows in and one out, and it does not wait for anything. Look at the booking path on screen. After checking capacity, the decision sends the token down seats available or class full. Those guards must be exclusive, so that only one can be true, and together they must cover every case, so that the token never gets stuck. Then a merge brings the two paths back together before the final node. Exam questions love to ask what is wrong with a decision. Usually the answer is that two guards overlap, or that one case has no guard at all, or that a merge was drawn where a join was needed.
TRANSITION: Push.

### Scene 30  ·  30:21 to 31:25  ·  64 sec  ·  ~155 words
VISUAL: [diagram-build] A swimlane activity diagram for class end: lanes "Front desk" and "System". A fork bar splits into "Close roster" and "Flag no-shows", a join bar waits for both, then "Run utilization report".
MOTION: The fork bar draws on "at the same time"; both branches fill on "close roster" and "flag no-shows"; the join bar draws on "wait for both".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "fork" and "join". Spell "swimlane".
NARRATION: Now parallel work. A fork starts several flows at once. A join waits until every incoming flow has arrived, and only then continues with one. This is the difference from a merge, which waits for nothing. Picture what happens when a Pulse class ends. The roster is closed and no-shows are flagged at the same time, and both must finish before the utilization report runs. That is a fork, two parallel actions and a join. If you drew a merge instead, the report could run after only one of them, which is a real bug in the process. Swimlanes then answer who. A swimlane is a column or row that groups the actions performed by one actor, department or system. So when a question says show who does each step, an activity diagram with swimlanes is the answer. When it says show the messages, that is a sequence diagram, and we turn to that next.
TRANSITION: Dissolve.

### Scene 31  ·  31:25 to 32:29  ·  64 sec  ·  ~154 words
VISUAL: [diagram-build] A sequence diagram with lifelines Member App, BookingService, ClassSession and Booking. Messages are drawn top to bottom: requestBooking, checkCapacity, a dashed reply hasSpace, then an alt fragment around two paths.
MOTION: Lifelines drop on "lifeline"; the messages draw one at a time on "requestBooking" and "checkCapacity"; the alt box draws on "alt fragment".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "lifeline", "activation bar" and "alt fragment". Spell "requestBooking" and "checkCapacity".
NARRATION: A sequence diagram shows the messages passed between participants in time order, from top to bottom, for one scenario. Each participant has a box and a dashed lifeline beneath it. A message is an arrow between lifelines. A call has a filled head, and a reply is dashed. A thin activation bar shows when a participant is executing. Combined fragments such as alt, opt and loop mark messages that happen conditionally or repeatedly. In the Book a Class scenario, the app asks the booking service to request a booking, the booking service asks ClassSession to check capacity, and ClassSession replies with whether there is space. An alt fragment then covers seats available versus class full. Here is the balancing check the exam likes. Every message should correspond to an operation on the receiving class. If checkCapacity appears on the diagram but ClassSession has no such operation, the sequence diagram and the class diagram disagree.
TRANSITION: Push.

### Scene 32  ·  32:29 to 33:35  ·  66 sec  ·  ~160 words
VISUAL: [side-by-side] Three panels labelled "Use case description", "Activity diagram" and "Sequence diagram", each showing the same step "system checks capacity" highlighted.
MOTION: The highlight moves across the panels on "the same step"; a red mismatch tag appears on "one changes".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "three artifacts".
NARRATION: Here is the idea that ties week seven together. One use case produces three artifacts. The description tells the story in words. The activity diagram shows the order and the branches. The sequence diagram shows who sends what to whom. They must tell the same story. If the description says the system checks capacity, there should be a check capacity action in the activity diagram and a check capacity message in the sequence diagram, aimed at a class that has the matching operation. And when a requirement changes, every artifact that mentions it changes together. If only the description is updated, the three have drifted apart, and the first person to build from the activity diagram will build the wrong thing. So when an exam question gives you three artifacts and asks what is inconsistent, compare them step by step, one use case step at a time, and look for the step that appears in two but not the third.
TRANSITION: Dissolve.

### Scene 33  ·  33:35 to 34:45  ·  70 sec  ·  ~170 words
VISUAL: [diagram-build] A single state, Waitlisted, with a label on an outgoing arrow built piece by piece: "spotOpened", then "[next in line]", then "/ notify member". Internal activities entry, do and exit are listed inside a second state.
MOTION: The label builds on "event", "guard" and "effect"; the internal list appears on "entry", "do" and "exit".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "spotOpened". Say "internal transition" and "deferred event".
NARRATION: The state machine diagram describes the life of one object. A state is a condition during which a rule holds, work is done or the object waits. A transition moves the object from one state to another, and its label reads event, then the guard in square brackets, then a slash and the effect. The event says what happened, the guard says whether the transition may fire, and the effect says what happens as it fires. Inside a state you can write entry, do and exit activities, which run on arrival, during the stay and on leaving. A deferred event is held in the event pool until the object reaches a state that can handle it, so a frozen membership can keep a tier change request and handle it after unfreezing. An internal transition runs an effect without leaving the state, so no exit or entry runs. And the rule that matters most is exclusivity. Two transitions from one state on one event need guards that cannot both be true.
TRANSITION: Push.

### Scene 34  ·  34:45 to 35:38  ·  53 sec  ·  ~129 words
VISUAL: [slide] The canonical Booking transition table, eight rows, built one row at a time, with the Booking state machine thumbnail beside it.
MOTION: Rows build on "Requested", "Waitlisted", "Confirmed" and "CheckedIn".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell all state names: "Requested", "Confirmed", "Waitlisted", "CheckedIn", "Completed", "Cancelled", "NoShow". Spell "capacityChecked", "spotOpened", "memberCancels", "checkIn", "classEnds".
NARRATION: Now the machine you must know cold, the canonical Booking machine. Seven states. Requested is initial. Then Confirmed, Waitlisted, CheckedIn, Completed, Cancelled and NoShow. Eight transitions. From Requested, on capacityChecked, go to Confirmed if seats are available, or to Waitlisted if the class is full. From Waitlisted, on spotOpened, go to Confirmed if next in line, and on memberCancels go to Cancelled. From Confirmed, on memberCancels before class start, go to Cancelled. On checkIn on class day, before class end, go to CheckedIn. And on classEnds, if never checked in, go to NoShow. From CheckedIn, on classEnds, go to Completed. Notice the two arrows leaving Requested share an event and have exclusive guards. Notice too that classEnds appears twice, but on arrows leaving different states, so they cannot collide.
TRANSITION: Dissolve.

### Scene 35  ·  35:38 to 36:38  ·  60 sec  ·  ~144 words
VISUAL: [chart] The booking grid from the site: seven state rows by five event columns, filled cells labelled T1 to T8, empty cells blank. Counters at the bottom show thirty-five, seven and twenty-eight.
MOTION: The grid draws on "seven states" and "five events"; filled cells light up on "seven pairs"; the counters appear on "twenty-eight".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "thirty-five", "twenty-eight". Say "state and event pairs".
NARRATION: Here is a favorite exam calculation. Seven states and five events give thirty-five state and event pairs. Look at the filled cells. Seven pairs have a transition, because Requested on capacityChecked holds two, with exclusive guards, so eight transitions sit in seven cells. That leaves thirty-five minus seven, which is twenty-eight pairs with no transition. What does an empty pair mean? The event is discarded, and the state is unchanged. That is why a member who tries to cancel after class start changes nothing, because the guard before class start is false. Notice the three bottom rows, Completed, Cancelled and NoShow. They have no outgoing transitions at all, which is correct for ending states. Most empty pairs are simply meaningless, such as a checkIn event for a booking that is already Completed. But a few deserve a question, and that is the next scene.
TRANSITION: Push.

### Scene 36  ·  36:38 to 37:43  ·  65 sec  ·  ~157 words
VISUAL: [side-by-side] Left: the grid with two empty cells highlighted, "Waitlisted on classEnds" and "Requested on memberCancels", each with a question mark. Right: a three-row table of use case flows, showing which produce a Booking transition and which do not.
MOTION: The two question marks pulse on "deserve a question"; the table rows build on "refused" and "blocked".
AVATAR: Picture-in-picture bottom-right, careful and exact.
CAPTION NOTES: Say "Waitlisted". Say "sponsor".
NARRATION: Two empty pairs deserve a question for the sponsor, not a guess. First, a Waitlisted booking when the class ends. Nothing in the canonical machine moves it out of Waitlisted. Second, a member cancelling while the booking is still Requested. The case materials do not say what should happen, and the right move is to raise the gap, not to invent a rule. Also watch for the redundant guard, never checked in, on the NoShow arrow. It only restates what being Confirmed already means. Redundant is a smell, not a defect. Overlap is the defect. One more skill. A use case alternate flow becomes a transition only if it changes the state of an object that has a machine. A booking refused because the membership is not active never creates a Booking, so no Booking transition results. A check-in blocked for a frozen membership leaves the booking Confirmed. Refusals are real behavior, but they are not transitions.
TRANSITION: Dissolve.

### Scene 37  ·  37:43 to 38:08  ·  25 sec  ·  ~61 words
ROLE: recap
VISUAL: [slide] Three-line recap card: "Decision is exclusive, join waits. Every message needs an operation. Thirty-five pairs, seven filled, twenty-eight empty."
MOTION: Lines build on "decision", "message" and "twenty-eight".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Quick recap. A decision takes one guarded flow, a merge waits for nothing and a join waits for all. Every sequence message should match a class operation, and the three artifacts of a use case must tell one story. The Booking machine has seven states, eight transitions and twenty-eight empty pairs, and an uncovered case is a question for the sponsor.
TRANSITION: Dissolve.

## SEGMENT 8 [pause]: Pause and try: three questions about the Booking machine
### Scene 38  ·  38:08 to 40:34  ·  145 sec  ·  ~61 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] Three questions on a card with the grid as a faint background: a Cancelled booking receives checkIn; a Waitlisted booking reaches classEnds; why must two guards be exclusive. A countdown timer sits in the corner.
MOTION: The three questions appear one at a time on "Cancelled", "Waitlisted" and "exclusive"; the countdown starts on "one hundred twenty seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "checkIn" and "classEnds".
NARRATION: Pause the video and try this. One. A booking is Cancelled and the front desk fires checkIn. What does the canonical machine do? Two. A booking is Waitlisted and the class ends, and the member never cancelled. What does the machine say? Three. Why must the guards seats available and class full be mutually exclusive? You have one hundred twenty seconds.
PAUSE: 120
QUESTION: (1) A Booking is Cancelled and checkIn arrives. What does the canonical machine do? (2) A Booking is Waitlisted when classEnds arrives and the member never cancelled. What does the machine say? (3) Why must [seats available] and [class full] be mutually exclusive?
REVEAL: (1) Nothing: Cancelled has no outgoing transition, so the event is discarded and the state is unchanged. (2) The canonical machine defines no transition for Waitlisted on classEnds. That is a gap: raise it with the sponsor and do not invent a rule. (3) If both guards could be true, two transitions would be enabled and the machine would be ambiguous; exactly one must fire.
TRANSITION: Dissolve.

## SEGMENT 9 [content]: Week 8: verification, layers, coupling, cohesion and strategy
### Scene 39  ·  40:34 to 41:38  ·  65 sec  ·  ~156 words
VISUAL: [side-by-side] Left: the grid with the two answers from the pause marked. Right: a fidelity table comparing use case, activity, sequence and class for one step, with one cell flagged "no operation".
MOTION: The answers tick in on "discarded" and "gap"; the fidelity table builds on "fidelity"; the flagged cell pulses on "balancing".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "fidelity" and "balancing".
NARRATION: Here are the answers. One. The Cancelled booking has no outgoing transitions, so checkIn is discarded and the state does not change. Two. The canonical machine defines nothing for a Waitlisted booking when the class ends, so that is a gap to raise with the sponsor. Three. If both guards could be true at once, two transitions would be enabled and the machine would not know which to take. Exactly one must fire. Now week eight begins with verification. Before design starts, check the models against each other. Fidelity means the use case, activity, sequence and class models describe the same requirements without contradiction. Balancing means they stay in step, for example every message in a sequence diagram having a matching operation on a class. In the Pulse audit, the membership check had no operation to answer is the member active, so isActive was added to Membership. Verification finds those holes while they are still cheap.
TRANSITION: Push.

### Scene 40  ·  41:38 to 42:39  ·  61 sec  ·  ~147 words
VISUAL: [diagram-build] The five-layer package diagram: human-computer interaction, physical architecture and data management on top, the problem domain in the middle, foundation at the bottom, with dashed dependency arrows pointing toward the domain.
MOTION: Packages drop in on "problem domain", "data management" and "physical architecture"; the arrows draw on "depends"; a red arrow from Booking to a screen appears on "wrong direction".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "human-computer interaction". Spell "NotificationGateway".
NARRATION: Next, factoring and layers. Factoring lifts shared structure into one place, as StaffMember holds what Instructor and PersonalTrainer share. A partition groups closely related classes into a unit. Then layers, which separate concerns. The five layers are foundation, problem domain, data management, human-computer interaction and physical architecture. The dependency rule is the exam favorite. The problem domain does not depend on screens, storage or gateways. They depend on it. So Booking and Member stay in the problem domain. Repositories go to data management. The member app and front-desk console go to human-computer interaction. And NotificationGateway, which sends email or push messages, goes to physical architecture. If an arrow runs from Booking to a screen, the architecture is upside down. When a question gives you a class and asks for its layer, ask what concern it deals with, and then ask who is allowed to depend on it.
TRANSITION: Dissolve.

### Scene 41  ·  42:39 to 43:41  ·  62 sec  ·  ~150 words
VISUAL: [chart] A ladder from tight to loose coupling: content, common, control, stamp, data, each with a one-line Pulse example. A second small ladder shows inheritance coupling.
MOTION: Rungs fill from the top on "content", "control" and "data"; the inheritance note appears on "StaffMember".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "interaction coupling". Spell "stamp".
NARRATION: Coupling is how strongly one module depends on others. Interaction coupling runs from the tightest to the loosest. Content coupling is reaching into another module's internals, as when the front-desk console edits a booking's status field directly instead of calling checkIn. Common coupling shares a global data area. Control coupling passes a flag that steers what the callee does. Stamp coupling passes a whole structure when only part is needed, like handing over an entire Member to get an email address. Data coupling passes only the values required, which is the best. Inheritance coupling is about how tightly a subclass is bound to its superclass, so a change to StaffMember reaches Instructor and PersonalTrainer. Now a warning. The exact list of kinds and their names differ between sources, so verify against D W T, the course textbook by Dennis, Wixom and Tegarden, if an exam asks for a specific list.
TRANSITION: Push.

### Scene 42  ·  43:41 to 44:48  ·  67 sec  ·  ~162 words
VISUAL: [side-by-side] Left: a cohesion card with method, class and generalization levels and a mixed class example, BookingManager, with booking and receipt methods. Right: the connascence card: definition, strength, locality, degree, and a before and after of a status code turning into a named value.
MOTION: The left card builds on "method", "class" and "generalization"; the right card builds on "strength", "locality" and "degree"; the code becomes a name on "Waitlisted".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "connascence" as "kuh-NAY-sence". Say "locality".
NARRATION: Cohesion is how closely the parts of one module belong together, at three levels. Method cohesion asks whether a method does one job. Class cohesion asks whether a class's attributes and operations belong together. Generalization cohesion asks whether a hierarchy makes sense. The goal is low coupling between modules and high cohesion inside each. Connascence generalizes both. Two components are connascent if a change to one requires a change to the other to preserve correctness. It is described by strength, how hard the dependency is to find and change, by locality, how close the components are, and by degree, how many are involved. The rule of thumb is that stronger forms across larger distances are worse. You improve a design by weakening the form, shrinking the distance or reducing the number of components. Replace status code three with a named value Waitlisted, and connascence of meaning becomes connascence of name. Verify against D W T for how sources order the middle forms.
TRANSITION: Dissolve.

### Scene 43  ·  44:48 to 45:55  ·  67 sec  ·  ~163 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard: a small module graph with WaitlistService in the middle, two arrows out and three arrows in, and the formula I equals Ce over Ca plus Ce written beside it.
MOTION: The outgoing arrows count on "two"; the incoming arrows count on "three"; the result appears on "zero point four".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "efferent" as "EFF-er-ent" and "afferent" as "AFF-er-ent", or say "outgoing" and "incoming". Say "zero point four zero".
NARRATION: Now the calculations. Instability is Ce divided by the sum of Ca and Ce. Ce counts the modules this one depends on, the outgoing arrows. Ca counts the modules that depend on it, the incoming arrows. Suppose a WaitlistService depends on two modules, and three modules depend on it. Then Ce is two and Ca is three, so instability is two divided by five, which is zero point four zero. A module with Ce of zero has instability zero. It is stable, because many modules would feel a change to it. A module with Ca of zero has instability one. It is unstable in the sense of easy to change, because nobody else is affected. Do not read the number as a grade. Screens and reports naturally sit at one point zero. The warning sign is a dependency that points from a stable module toward an unstable one, because then the thing many modules rely on is the thing most likely to change.
TRANSITION: Push.

### Scene 44  ·  45:55 to 47:00  ·  65 sec  ·  ~156 words
VISUAL: [whiteboard] A table of three methods with the attributes they use: confirm uses status and seatsLeft, waitlist uses status and waitlistPosition, printReceipt uses printerName. Pairs are drawn as lines and counted.
MOTION: The shared attribute highlights on "status"; the pair counts update on "one pair shares" and "two pairs share nothing"; the result shows on "L C O M equals one".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "L C O M" and expand as "lack of cohesion of methods". Spell "printReceipt".
NARRATION: A matching measure exists for cohesion, called lack of cohesion of methods, or L C O M. Look at every pair of methods in a class. Count the pairs that share at least one attribute and call that Q. Count the pairs that share none and call that P. Then L C O M is the larger of zero and P minus Q. Try it. A hypothetical class has confirm, which uses status and seats left, waitlist, which uses status and waitlist position, and printReceipt, which uses the printer name. There are three pairs. Confirm and waitlist share status, so Q is one. The other two pairs share nothing, so P is two. L C O M is two minus one, which is one. The score flags a suspect. Printing a receipt does not belong with booking status. But a score only raises a flag, and you still decide by asking what each class stands for.
TRANSITION: Dissolve.

### Scene 45  ·  47:00 to 47:58  ·  58 sec  ·  ~141 words
VISUAL: [slide] Four option cards, custom, packaged, outsourced and hybrid, then a funnel labelled "screens" over a second funnel labelled "scores".
MOTION: Cards build on "custom", "packaged" and "outsourced"; the dashed hybrid card appears on "mix them"; the screens funnel drops on "screens before scores".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "total cost of ownership", "lock-in" and "fit-gap".
NARRATION: Design strategy. There are three pure options. Custom development, where Pulse designs and builds. Packaged software, where Pulse licenses a product and configures it. Outsourcing, where a firm builds to Pulse's specification. And a hybrid mixes them, for example buying the booking platform and building equipment tracking. Compare them on control and fit, time to value, total cost of ownership, integration with the three disconnected tools, risk, in-house skills and lock-in. Every option moves risk rather than removing it. Then comes the sound order, which is screens before scores. Apply the hard constraints first, the ClassSpot deadline, the one-time ceiling and the scope, because failing one removes an option however well it scores. Score only the survivors in a weighted matrix, test whether the ranking survives changed weights, and write down what no matrix holds, such as relationships and vendor trust.
TRANSITION: Push.

### Scene 46  ·  47:58 to 49:00  ·  61 sec  ·  ~148 words
VISUAL: [chart] The Lecture 8B matrix as two bars: packaged at one hundred thirty-five over thirty-nine and hybrid at one hundred thirty over thirty-nine. A "fails scope" stamp falls on the packaged bar, and a second stamp "fails deadline and budget" falls on custom and outsourced.
MOTION: The bars grow on "one hundred thirty-five" and "one hundred thirty"; the stamps fall on "fails the scope screen" and "deadline".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "three point four six" and "three point three three". Label as "illustrative".
NARRATION: A worked problem from Lecture eight B. Its illustrative weighted matrix sums to one hundred thirty-five for the packaged option and one hundred thirty for the hybrid, out of a total weight of thirty-nine. Divide, and the package scores three point four six while the hybrid scores three point three three. On scores alone, the package wins. But look at the screens. The package has no equipment tracking, and equipment tracking is in scope, so it fails the scope screen. Custom and outsourced fail the deadline and the budget. Only the hybrid passes all three, so the hybrid goes forward. A weighted sum cannot offset a missing in-scope capability, and no weight on speed can pay for a feature the system lacks. The matrix summarizes judgment. It does not replace the screens. And the hybrid is feasible but not safe, so the recommendation must state its tight margins.
TRANSITION: Dissolve.

### Scene 47  ·  49:00 to 49:22  ·  23 sec  ·  ~55 words
ROLE: recap
VISUAL: [slide] Three-line recap card: "Verify, factor, layer. Instability and L C O M by formula. Screens before scores."
MOTION: Lines build on "verify", "formula" and "screens".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Quick recap. Verify that the models agree before design starts, and put every class in a layer with dependencies pointing toward the domain. Low coupling and high cohesion go together, and connascence compares dependencies by strength, locality and degree. Compute instability and L C O M from the formulas. Apply hard constraints before scoring options.
TRANSITION: Dissolve.

## SEGMENT 10 [example]: Pulse Fitness worked example: tracing Renee's promise
### Scene 48  ·  49:22 to 50:28  ·  65 sec  ·  ~158 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard: Renee's email at the top, and below it a vertical list of tools, case packet, requirements, traceability, use case, class, state machine, sequence, layers and strategy, each waiting to be ticked.
MOTION: The email pins on "Elite members pay for priority"; the tool list builds on "nine tools"; a tick appears beside each tool as we reach it on "tick".
AVATAR: Picture-in-picture bottom-right, focused.
CAPTION NOTES: Spell "Elite" and "Renee Okafor". Say "case packet".
NARRATION: Back to Renee Okafor, the owner of Pulse Fitness. Her message said Elite members pay for priority on the waitlist, and she wants to see it in the plan. Notice what a weak answer looks like. It opens one document, finds a word that looks right and replies yes. A strong answer follows the promise through the tools, and each tool asks a different question. We will tick them off in order. The case packet asks whether the promise is real. The requirements ask which one carries it. The traceability matrix asks whether the chain is complete. The use case model asks where it happens. The class model asks where its data lives. The state machine asks how it fires. The sequence diagram asks who decides. The layers ask which part of the design owns the rule. And the strategy asks whether a package could do it. Each of those answers uses a different week of this course.
TRANSITION: Push.

### Scene 49  ·  50:28 to 51:30  ·  62 sec  ·  ~151 words
VISUAL: [side-by-side] Left: an excerpt of the case packet's membership tiers with the Elite row highlighted: any class, priority waitlist and a larger personal training discount. Right: the requirements table excerpt with FR-02 and FR-03 highlighted and a question mark beside the word priority.
MOTION: The Elite row highlights on "priority waitlist"; the two requirement rows highlight on "waitlist" and "auto promotes"; the question mark pulses on "neither mentions priority".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "F R zero two" and "F R zero three". Spell "Elite".
NARRATION: Step one, the case packet. Under illustrative membership tiers it lists Basic, Premium and Elite, and Elite means any class, plus priority waitlist, plus a larger personal training discount. So the promise is real. It is part of what Pulse sells. Step two, the requirements. Functional requirement zero two says the system shall place a member on a waitlist when a class is full. Functional requirement zero three says the system shall automatically promote the next waitlisted member when a spot opens. Read them again. Neither mentions priority. Next waitlisted member could mean first come first served, and nothing in either statement says an Elite member jumps the queue. This is the first finding. The promise exists in the business, but the requirement that should carry it does not say it. In the traceability matrix, that shows up as a requirement whose wording does not cover the need it came from.
TRANSITION: Dissolve.

### Scene 50  ·  51:30 to 52:32  ·  62 sec  ·  ~150 words
VISUAL: [diagram-build] A chain: business need, requirements F R zero two and zero three, use case Join Waitlist, then an extend arrow to Book a Class at the extension point "class is full". A broken link is drawn between the business need and the requirements.
MOTION: The chain draws left to right on "business need"; the extend arrow draws on "extension point"; the broken link flashes on "no requirement states".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Join Waitlist", "Book a Class" and "extension point".
NARRATION: Step three, the chain. Business need, then requirement, then use case, then model. The waitlist requirements trace to the use case Join Waitlist, and the chain looks complete. But follow the need backward. No requirement states the priority rule, so the link between the business need and the requirements is broken. A matrix that shows marks in every row can still hide this, because the row exists and is marked, while the need behind it is only half captured. Step four, the use case. Join Waitlist extends Book a Class at the extension point class is full. That is the right relationship, because joining a waitlist happens only when the class is full, and booking can reach its goal without it. The priority rule does not change that structure. It changes what the system does when a spot opens, which is behavior of the waitlist, not a new use case.
TRANSITION: Push.

### Scene 51  ·  52:32 to 53:38  ·  66 sec  ·  ~159 words
VISUAL: [diagram-build] A class diagram excerpt: Member 1 to zero to many Membership with an attribute "tier"; Booking with an attribute "status"; ClassSession 1 to zero to many Booking. A note says "tier is an attribute, not a state".
MOTION: The Membership class draws on "tier"; the Booking class on "status"; the note appears on "not a state".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "attribute" and "multiplicity". Spell "Membership".
NARRATION: Step five, the class model. Where does the data for priority live? The member's tier lives on Membership, as an attribute. It is not a state, because a membership in the Elite tier can still be Pending, Active, Frozen or Cancelled, and changing tier does not move the object through its life. This also tells you what you do not need. You do not need a new class to hold priority, and the eleven classes and nine associations stay as they are. The booking's status lives on Booking, and a booking belongs to exactly one class session, with a class session holding zero or more bookings. Reading those multiplicities now helps with the next question. The next in line rule must decide among the waitlisted bookings of one class session. That means the rule needs to see each waiting booking's member, and through the member, the membership tier. All of those links exist, which is good news for feasibility.
TRANSITION: Dissolve.

### Scene 52  ·  53:38 to 54:43  ·  65 sec  ·  ~156 words
VISUAL: [diagram-build] The Booking machine thumbnail with the Waitlisted to Confirmed arrow enlarged: "spotOpened [next in line]". Beside it a short sequence diagram: BookingService asks ClassSession for the waitlist, then asks Booking to promote.
MOTION: The arrow enlarges on "next in line"; the sequence messages draw on "ask for the waitlist" and "promote"; a question mark appears on "which operation orders the queue".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "spotOpened". Say "guard".
NARRATION: Step six, the state machine. The transition from Waitlisted to Confirmed fires on spotOpened with the guard next in line. That guard is the only place in the canonical models where the priority rule can live, and the guard text does not define it. Here is a crucial observation. The Booking machine keeps its seven states and eight transitions, because priority changes who is next in line, not which states exist. So the machine needs a clearer guard, and nothing else. Step seven, the sequence diagram and the balancing check. When a spot opens, something must ask the class session for its waiting bookings, pick the right one and tell it to promote itself. Which class has an operation that orders the queue by tier? The current model does not say. That is a balancing finding. The message exists in the story, but the operation that makes it possible does not yet exist on any class.
TRANSITION: Push.

### Scene 53  ·  54:43 to 55:46  ·  64 sec  ·  ~154 words
VISUAL: [side-by-side] Left: the five-layer package diagram with a red outline around the problem domain package and the label "priority rule lives here". Right: a vendor demonstration checklist with one line "Elite goes first when a spot opens".
MOTION: The outline draws on "problem domain"; the checklist line types in on "demonstration".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "fit-gap" and "scripted demonstration". Say "problem domain".
NARRATION: Step eight, layers. Which layer owns the priority rule? The problem domain. It is a business rule about bookings and memberships, so it belongs with those classes and not in a screen, which would repeat it in every app, and not in a database query, which would hide it where nobody looks. Screens ask for the result, and repositories only store the data. Step nine, strategy. If Pulse buys a booking platform, this rule becomes a fit-gap question for every vendor. Does the product support priority by membership tier out of the box, by configuration, only through a workaround, or not at all? The way to find out is a scripted demonstration. Give each vendor the same Pulse scenario, an Elite member and a Basic member both waiting for one spot, and watch who gets it. A vendor saying yes in a slide deck proves nothing. A demonstration with Pulse's own scenario is evidence.
TRANSITION: Dissolve.

### Scene 54  ·  55:46 to 56:53  ·  67 sec  ·  ~161 words
VISUAL: [slide] A reply email to Renee with three short paragraphs: "Yes, it is feasible", "Not yet specified: one question for you", "What changes when you answer". Below, a small list of the artifacts that will change.
MOTION: The three paragraphs build on "feasible", "not yet specified" and "what changes"; the artifact list appears on "artifacts".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Say "sponsor". Spell "Renee Okafor".
NARRATION: Now write the reply. The honest answer has two parts. First, the promise is feasible, because the model has a place for it. The tier attribute exists, and the next in line guard is where it fires. Second, the written requirement is missing and the rule is undefined. How does a Premium member who joined the waitlist early rank against an Elite member who joined later? Neither the case packet nor the requirements table says. An analyst does not invent that answer. The gap goes to the sponsor as one clear question. When Renee answers, it becomes a new requirement, a clearer guard on the transition, an operation on a class, a message in the sequence diagram and a test. Notice what you just did. You used the requirements, the matrix, the use case model, the class model, the state machine, the sequence diagram, the layers and the strategy facts on one problem. That is what the midterm asks of you.
TRANSITION: Cut.

## SEGMENT 11 [mistakes]: Common mistakes
### Scene 55  ·  56:53 to 57:50  ·  58 sec  ·  ~139 words
VISUAL: [side-by-side] Left: a student flashcard stack labelled "definitions" with a green tick. Right: a Pulse scenario with a red question mark labelled "which tool?". An arrow between them reads "practice the second one".
MOTION: The flashcards flip on "definitions"; the red question mark appears on "which tool"; the arrow draws on "practice".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: Say "include" and "extend".
NARRATION: Five mistakes to avoid on the exam. The first is reviewing by memorizing definitions without practicing the choice of tool. The exam gives you a situation, not a vocabulary quiz. Practice naming the question first and the diagram or measure second. The which-diagram widget is built for exactly this. The second is using include or extend to mean happens after, or treating every alternate flow as a state transition. Both need the exact test. For include and extend, ask whether the behavior is shared and mandatory, or conditional. For a transition, ask whether the flow changes the state of an object that has a machine. A refused booking creates no Booking, so no Booking transition results. Students who skip these tests lose points on questions they otherwise understand, because the symbol feels right even when the logic is wrong.
TRANSITION: Dissolve.

### Scene 56  ·  57:50 to 58:49  ·  58 sec  ·  ~141 words
VISUAL: [side-by-side] Left: a class diagram with a filled diamond at the part and backwards multiplicity, with red marks. Right: an instability scale with a module at one point zero highlighted and a green label "not a defect".
MOTION: The red marks appear on "diamond at the part" and "backwards"; the green label appears on "not a grade".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "instability" and "L C O M".
NARRATION: The third mistake is reading multiplicity backwards or putting the diamond at the part. Say the line aloud from each end before you commit, and put the diamond at the whole. The fourth is treating a metric as a grade. Instability of one point zero is not bad, because screens and reports naturally sit there, and a low L C O M does not prove a class is well named. Look for dependencies pointing the wrong way, from a stable module toward an unstable one, and for strong connascence stretched over long distances. The score raises a flag. Judgment decides. And when you calculate, show the formula and the numbers you substituted, because a correct answer with no working earns less than a wrong answer with clear working, and a wrong answer with clear working often earns most of the credit.
TRANSITION: Push.

### Scene 57  ·  58:49 to 59:50  ·  61 sec  ·  ~148 words
VISUAL: [chart] A weighted matrix with the top-scoring row highlighted and a gate labelled "hard constraints" placed in front of it. A sticky note reads "assumption" attached to a practice number.
MOTION: The gate slams on "hard constraints"; the sticky note appears on "assumption"; a question mark appears on "invent a rule".
AVATAR: Picture-in-picture bottom-right, serious but calm.
CAPTION NOTES: Say "hard constraint" and "assumption".
NARRATION: The fifth mistake is picking the highest matrix score without applying the hard constraints first, or presenting a practice number as if it were a fact. Screens come before scores, and a number you invented must be labeled as an assumption. There is a sixth mistake worth adding, because it is a professional one. When the case materials are silent, students invent a rule to fill the hole. A Waitlisted booking when the class ends is a real example. Nothing in the canonical machine says what happens. The right answer is to name the gap and say you would ask the sponsor, and that answer earns full credit where an invented rule does not. One last piece of exam craft. Read the whole question before you decide, name the one thing it asks you to show, and answer that. Most lost points come from answering a nearby question.
TRANSITION: Dissolve.

## SEGMENT 12 [summary]: Summary and what's next
### Scene 58  ·  59:50 to 60:51  ·  61 sec  ·  ~147 words
VISUAL: [slide] The concept map returns with four columns highlighted one after another, and a final line across the bottom reads "Name the question. Pick the tool. Check it. Say why."
MOTION: Columns highlight on "context", "requirements", "models" and "design"; the bottom line builds on "name the question".
AVATAR: Picture-in-picture bottom-right, warm.
CAPTION NOTES: Spell "traceability".
NARRATION: Let us pull it together. The first eight weeks make one chain. Decide whether the project is worth doing, using systems thinking, the S D L C and three feasibility lenses. Find out what the system must do, with requirement types, gathering techniques and a traceability matrix. Describe it with the right diagram, using the question you were asked to choose it. Verify the description, with fidelity, layers, coupling and cohesion. And choose how to get it built, with screens before scores. Along the way, the details that decide marks are small and exact. Include is mandatory and extend is conditional. Multiplicity is read from both ends. A decision takes one guarded flow and a join waits for all. The Booking machine has seven states, eight transitions and twenty-eight empty pairs. And when the case is silent, you raise the gap and do not invent a rule.
TRANSITION: Dissolve.

### Scene 59  ·  60:51 to 61:53  ·  62 sec  ·  ~150 words
VISUAL: [slide] A card for the next lecture: "Lecture 9B: Midterm exam session. Exam information page: format, allowed materials and the link to the exam. No lecture video." A smaller card beside it reads "After the exam: class and method design".
MOTION: The main card builds on "midterm exam session"; the small card appears on "after the exam".
AVATAR: Full-screen presenter, encouraging.
CAPTION NOTES: Say "Lecture nine B" and "Lecture ten A".
NARRATION: Next up is Lecture nine B, the midterm exam session. It has no lecture video. It is an exam information page that gives the format of the exam, the materials you are allowed to use and the link to the exam itself. Read it before you start, so nothing about the rules surprises you. For your last review, use the which-diagram widget on the tricky setting, redo the worked problems from this lecture without looking at the answers, and take your team's exam style question from the activity and answer it again from memory. Calculate instability and L C O M until the arithmetic is automatic, and recite the Booking machine in order. After the exam, Lecture ten A moves into class and method design, where the models you have practiced become specifications that someone can code from. Good luck, and trust the method. Name the question, pick the tool.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Midterm review: Weeks 1 to 8" with the Pulse Fitness name and "IST 420".
- Renee Okafor's email subject line: "Is Elite priority in the plan?" and the three reply bubbles.
- The concept map labels: Weeks 1 to 3 context and planning, Weeks 4 and 5 requirements, Weeks 5 to 7 models, Week 8 bridge to design, traceability and fidelity band, Pulse Fitness case band.
- The payback problem: cost 30,000 dollars, saving 2,000 dollars a month, payback 15 months, ROI 140 percent, labeled "illustrative assumption".
- The six questions and six diagrams of the which-diagram chart with cue words.
- The canonical Booking transition table with eight rows, and the grid counters 35, 7 and 28.
- The formulas: I = Ce / (Ca + Ce) and LCOM = max(0, P - Q), with the WaitlistService and printReceipt worked numbers.
- The matrix totals 135 and 130 out of total weight 39, with the three screen stamps.
- The two pause cards with their questions and reveals.
- The closing line "Name the question. Pick the tool. Check it. Say why." and the Lecture 9B card.

## ASSETS NEEDED
- Export diagrams w09a-concept-map.svg, w09a-which-diagram.svg and w09a-booking-grid.svg from the site, light and dark versions.
- Screen-record the which-diagram widget: one clear-cut scenario answered correctly, then a tricky scenario answered wrongly first so the explanation panel is visible, and the filter set to tricky.
- Build the running Pulse Fitness whiteboard assets: the payback stack, the WaitlistService module graph, the three-method cohesion table and the Elite priority trace list.
- Redraw the traceability matrix excerpt for the first pause with the gap row and the orphan column circled for the reveal.
- Pull the Lecture 8B matrix and the screens-before-scores figure for the strategy worked problem, and the Booking machine thumbnail from Lecture 7B.
- B-roll ideas: a front desk at peak check-in, a waitlist notification on a phone, a studio manager reading a weekly report, a student marking a printed practice sheet.

## CHAPTER LIST
- 00:00 Cold open: One promise, five tools
- 01:14 What you will be able to do
- 02:11 Weeks 1 to 3: systems, society, planning and the SDLC
- 10:11 Weeks 4 and 5: methodologies, requirements and traceability
- 17:50 Pause and try: a matrix with a hole in it
- 20:14 Weeks 5 and 6: choosing the diagram, use cases and class models
- 29:13 Week 7: reading behavior with activity, sequence and state machine diagrams
- 38:08 Pause and try: three questions about the Booking machine
- 40:34 Week 8: verification, layers, coupling, cohesion and strategy
- 49:22 Pulse Fitness worked example: tracing Renee's promise
- 56:53 Common mistakes
- 59:50 Summary and what's next

