# Week 05 · Lecture A script: Requirements follow-through: definition document, traceability and as-is vs to-be

STATUS: gap-filled, review needed
WORDS: 7850
RUNTIME: 58:08

## SEGMENT 1 [cold-open]: A favor in the corridor
### Scene 1  ·  00:00 to 01:15  ·  75 sec  ·  ~181 words
VISUAL: [slide] Title card "Requirements follow-through", then an illustration of the Eastgate studio corridor with a speech bubble that reads "just one small thing".
MOTION: Title builds in on "Pulse Fitness"; the speech bubble pops in on "just one small thing"; a price tag reading the budget ceiling slides in on "three hundred ten thousand dollars".
AVATAR: Full-screen presenter for the first sentences, then picture-in-picture bottom-right. Warm, a little wry.
CAPTION NOTES: Spell "Pulse Fitness", "Eastgate" and "Renee Okafor" exactly. Expand PBMS as "Pulse Booking and Membership System" on first use.
NARRATION: It is month five of the Pulse Booking and Membership System project at Pulse Fitness, and the Eastgate studio manager stops you in the corridor. She has a favor to ask, just one small thing. Could the system also text members a reminder the night before a class? It sounds harmless. But you remember what the sponsor, Renee Okafor, made clear. The one time budget is three hundred ten thousand dollars, and the plan already adds up to about that. So you ask yourself three questions. Did anyone already ask for this? What would it touch if we added it? And what would we give up to pay for it? If your honest answer is, I think someone mentioned it once, you are about to lose an afternoon, and perhaps a month. If your answer is, give me ten minutes, you have done the work of this lecture. Today we follow requirements past the interviews. We organize them, place them between two important documents, compare the old system with the new one, and learn to trace every requirement in both directions.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:15 to 02:13  ·  58 sec  ·  ~140 words
VISUAL: [slide] Five numbered objectives appear one at a time on a clean card, with an Assignment 3 badge in the corner.
MOTION: Each objective builds in on its number; the badge slides in on "Assignment three".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Spell "Assignment 3" as written on the page. Say "as is" and "to be" as two words each.
NARRATION: By the end of this lecture you should be able to do five things. First, organize what you gathered in Lecture four B into a requirements definition document where every requirement has an identifier, a priority, a source and a status. Second, explain what a system request and a system proposal contain, and how each connects to the requirements work. Third, compare the as is system with the to be system and turn the differences into requirements, without copying the old system's limits. Fourth, build and read a traceability matrix, and spot gaps, orphans and crowded rows. Assignment three asks you to trace use cases back to requirements, so this is directly useful. Fifth, explain how a baseline, a change request and an impact analysis handle a change. Keep your Assignment two requirement identifiers nearby, because we use them throughout.
TRANSITION: Cut.

## SEGMENT 3 [content]: Turning statements into a requirements definition document
### Scene 3  ·  02:13 to 03:12  ·  59 sec  ·  ~143 words
VISUAL: [slide] A pile of sticky notes on the left labeled with the five technique names; an arrow leads to a tidy outline document on the right.
MOTION: Notes tumble in on "a pile of statements"; they snap into an outline on "organized"; the document title appears on "requirements definition document".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "requirements definition document" in full on first use. Expand JAD as "Joint Application Development".
NARRATION: Start where Lecture four B stopped. You have interview notes, a Joint Application Development session record, questionnaire results, document findings and observation notes. That is a pile of statements, and a pile is not a specification. Nobody can build from it, and nobody can tell what is missing. The requirements definition document is where the pile becomes organized. It lists the functional and the non-functional requirements in outline form, grouped by area and ranked by priority. Think of it as the place where the project writes down what it has decided to build. The outline matters more than it sounds. When a studio manager asks whether equipment reporting is covered, you want to open one section and see the answer, not search through forty pages of interview notes. A good document makes questions cheap. A poor one makes every question a small investigation.
TRANSITION: Push.

### Scene 4  ·  03:12 to 04:20  ·  68 sec  ·  ~164 words
VISUAL: [diagram-build] Five reader icons surround the document: sponsor, stakeholders, analysts, designers and testers, each with a one-line question.
MOTION: Each reader icon lights up in turn on "the sponsor", "stakeholders", "designers" and "testers"; a scope border draws around the document on "scope".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "stakeholders" and "systems analyst" exactly.
NARRATION: What is the document for? Its stated purpose is to take the broad business needs written in the system request and refine them into detail that models, code and interfaces can be built from. It also fixes scope. If something is not in the document, or on the future enhancements list, nobody has promised it. And several different people read it for different reasons. The sponsor asks, is this what I asked for? The stakeholders ask, did you actually hear me? The analysts use it to draw models, which starts next lecture. Designers use it to decide how to build. Testers use it as the standard to check against. If Pulse Fitness later compares a custom build with a packaged product, the same document becomes the list that each product is scored against. One document, five audiences. That is why it must be clear before it is clever, and why every requirement needs to be findable by someone who was not in the room.
TRANSITION: Dissolve.

### Scene 5  ·  04:20 to 05:23  ·  63 sec  ·  ~152 words
VISUAL: [slide] A table with ten rows listing the sections of the document, with a Pulse Fitness example beside each. Rows are revealed one at a time.
MOTION: Rows build in on "purpose and scope", "constraints and assumptions" and "glossary"; a highlight sweeps the last two rows on "open issues" and "revision history".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Northside" and "ClassSpot" exactly.
NARRATION: What goes in it? There is no single mandatory outline, and the course textbook gives its own, but a practical structure for the Pulse project has ten sections. Purpose and scope says what the system is for and where it stops. Stakeholders and sources says who you talked to and how. Then the business requirements, the functional requirements grouped by area, and the non-functional requirements, each with a number and a condition. After that, constraints and assumptions, such as the deadline when ClassSpot ends its small business tier. Then out of scope and future enhancements, where the loyalty points idea lives. Then a glossary, open issues and a revision history. Notice that the last three are not requirements at all. The glossary stops two people meaning different things by Booking. Open issues keep the team honest about questions nobody has answered yet. The revision history proves which version a design came from.
TRANSITION: Cut.

### Scene 6  ·  05:23 to 06:28  ·  65 sec  ·  ~157 words
VISUAL: [slide] A requirements table with columns ID, statement, type, priority, source and status, showing three rows: FR-04, FR-05 and NFR-01. Column headers are highlighted in turn.
MOTION: Columns highlight on "identifier", "priority", "source" and "status"; the NFR-01 row pulses on "a number and a condition".
AVATAR: Picture-in-picture bottom-right, precise.
CAPTION NOTES: Write FR-04, FR-05 and NFR-01 as on screen. Say "F R zero four", "F R zero five" and "N F R zero one" in speech.
NARRATION: Now the rows themselves. Every requirement carries the same attributes, so anyone can sort and review the list. Take the front desk need from Assignment two. F R zero four says the system shall show the front desk a real time, authoritative booking list. Its type is functional, its priority is high, its source is quote one, from a front desk associate, and its status is approved. Next to it, F R zero five gives instructors a live class roster at least twenty four hours before class. Priority moderate, source quote two, status proposed. And N F R zero one says check in completes in under five seconds per member at peak hours. Those priority and status values are illustrative choices for this exercise, not facts from the case packet. What matters is that each row answers four questions at a glance. Which one is it? How important is it? Who said so? And is it settled?
TRANSITION: Push.

### Scene 7  ·  06:28 to 07:32  ·  64 sec  ·  ~155 words
VISUAL: [side-by-side] Left, a requirements list where a dropped item has been deleted and the numbers closed up, with broken arrows. Right, the same list where the dropped item stays marked Dropped and a new item takes the next free number.
MOTION: Broken arrows appear on the left on "renumbered"; the right-hand Dropped tag slides in on "never reuse the number"; a legend builds on "must have" and "could have".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "must have, should have, could have" as three phrases. Write "Dropped" capitalized as a status.
NARRATION: Three habits matter more than the exact columns. First, identifiers are permanent. Suppose F R zero five is dropped. Mark it dropped and keep the number retired. Never hand that number to a new requirement, and never close the gap by renumbering, because quotes, use cases and tests elsewhere point at F R zero five. New requirements take the next unused number, even if they logically belong in the middle. Second, priority needs a definition. Say once what high, moderate and low mean on this project. Some teams use must have, should have and could have instead. Either is fine if the team agrees what it means. Third, status shows where each requirement stands, for example proposed, approved, changed or dropped, so a reader can tell a settled requirement from a suggestion. Add one more habit, which is to pick a single verb for obligation, usually shall, and keep commentary out of the requirement rows.
TRANSITION: Dissolve.

### Scene 8  ·  07:32 to 08:41  ·  69 sec  ·  ~167 words
VISUAL: [side-by-side] Left, a weak statement "The system handles waitlists". Right, a strong version with three check marks labeled singular, verifiable and free of design.
MOTION: The weak statement fades on "handles"; the strong version builds on "moves the first Waitlisted booking"; three ticks land on "singular", "verifiable" and "free of design".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "Waitlisted" and "Confirmed" with capitals, as the booking states.
NARRATION: A last word on writing the rows. Everything from Lecture four B still applies, and the document is where it gets tested. Compare two statements. The system handles waitlists. And, when a Confirmed booking is cancelled and the class has Waitlisted bookings, the system moves the first Waitlisted booking to Confirmed and notifies the member. The first one fails every check. Handles is too broad to test. What would a tester do, and what result would count as a pass? The second names a trigger, an action and a result, so a tester can write the check in a minute. It is singular, it is verifiable, and it says what the system does, not how a screen looks. Notice also that the second one quietly asks a question. What does first mean? Earliest to join, or Elite before others? Good writing exposes open issues. That is a feature. Put the question in the open issues section, with an owner, rather than burying a guess in the wording.
TRANSITION: Dissolve.

### Scene 9  ·  08:41 to 08:59  ·  18 sec  ·  ~44 words
ROLE: recap
VISUAL: [slide] A recap card: "Organize. Ten sections. Four attributes. Permanent IDs."
MOTION: Lines build on "organize", "ten sections" and "permanent".
AVATAR: Voice-only over visuals.
CAPTION NOTES: No new terms.
NARRATION: To recap. The requirements definition document organizes the pile. It has several sections, including some that are not requirements. Each requirement carries an identifier, a priority, a source and a status, and the identifier is permanent. Next, where this document sits between two others.
TRANSITION: Cut.

## SEGMENT 4 [content]: System request and system proposal
### Scene 10  ·  08:59 to 09:59  ·  60 sec  ·  ~145 words
VISUAL: [slide] A table headed "System request" with five rows: sponsor, business need, business requirements, business value, special issues. The Pulse Fitness column is blank at first.
MOTION: Rows build in on "sponsor", "business need" and "special issues"; the Pulse column fills on "Renee Okafor".
AVATAR: Picture-in-picture bottom-right, clear.
CAPTION NOTES: Spell "system request" as two words. Spell "Renee Okafor" exactly.
NARRATION: Every project that reaches you started as a system request. You met it in Lecture three A. It is a page or two, deliberately short, that a sponsor brings to an approval committee. It has five elements. The project sponsor, the business person asking and accountable for the value. The business need, the problem or opportunity. The business requirements, in business terms. The business value, tangible and intangible. And special issues or constraints. Here is the PBMS request. The sponsor is Renee Okafor. The need is that ClassSpot ends its small business tier in eight months, while booking problems produce about one hundred fifty complaints a month and a no show rate near twelve percent. The special issues are a deadline that does not move, a budget ceiling of three hundred ten thousand dollars, and no disruption to active bookings when the system goes live.
TRANSITION: Push.

### Scene 11  ·  09:59 to 11:04  ·  65 sec  ·  ~156 words
VISUAL: [diagram-build] One business requirement, "Class booking with real waitlists", on the left; four requirement boxes grow out of it on the right: FR-01, FR-02, FR-03 and FR-07.
MOTION: The four boxes grow on "book an available class", "join a waitlist", "promoted" and "Confirmed or Waitlisted"; a thin bracket labelled "refines" appears on "refine".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "F R zero one, F R zero two, F R zero three and F R zero seven". Spell "Waitlisted" as on screen.
NARRATION: Look closely at the third row of that request, the business requirements. They are coarse on purpose. Class booking with real waitlists is a capability, not a statement you can test. This is exactly the gap that the requirements definition document fills. It takes that one line and refines it into several statements that can be tested. A member can book an available class session. A member is placed on a waitlist when the class is full. The next waitlisted member is promoted when a spot opens. And a member can always see whether a booking is Confirmed or Waitlisted. In the model table those are F R zero one, zero two, zero three and zero seven. The relationship runs in one direction. Every detailed requirement should be able to point back to a business requirement it refines. And a business requirement with no detailed requirements beneath it is a promise nobody is planning to keep.
TRANSITION: Dissolve.

### Scene 12  ·  11:04 to 12:09  ·  65 sec  ·  ~158 words
VISUAL: [slide] A two-column card: tangible and intangible business value for PBMS, with Pulse Fitness examples under each.
MOTION: Tangible items appear on "complaints" and "no shows"; intangible items appear on "goodwill" and "Northside".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Northside". Label the numbers as targets from the case packet.
NARRATION: Let's look at one row of the request more carefully, the business value, because it ties to the requirements later. Tangible value can be counted. The case packet targets fewer than forty booking complaints a month, down from about one hundred fifty, and a no show rate of about six to eight percent, down from about twelve. Those are targets taken from the case packet, not forecasts anyone has proved. Intangible value is real but harder to count. Staff and member goodwill, instructors who trust the new system, and the ability to open the Northside studio without a patchwork of tools. Why does this matter for requirements? Because value is the test of whether a requirement earns its place. If no one can say which value a requirement serves, it is a candidate for the future enhancements list. A requirement should be able to point up, to a business need, as well as down, to a use case.
TRANSITION: Dissolve.

### Scene 13  ·  12:09 to 13:09  ·  60 sec  ·  ~145 words
VISUAL: [slide] A cover page of a "System proposal" with a list of contents building line by line: summary, system request, requirements definition, models, revised feasibility, work plan.
MOTION: Contents lines build on "summary", "models" and "revised feasibility"; a stamp reading "go, revise or stop" lands on "go or no go".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "go or no go" as three words. Spell "system proposal" as two words.
NARRATION: At the other end of analysis sits the system proposal. The analysis phase has three steps. First the team plans its analysis strategy, which includes comparing the as is and to be systems. Then it gathers requirements and builds models. Then it packages everything into the proposal and takes it to the sponsor and the other people with authority, who decide whether the project goes on. That is a go or no go moment. A typical proposal carries a summary, the original system request, the requirements definition, the models built so far, a revised feasibility view and an updated work plan. The course textbook gives the exact outline it prescribes, so treat this list as a reasonable shape, not a rule. The key point is the purpose. The requirements document describes the system. The proposal asks a question about it, which is whether to continue.
TRANSITION: Cut.

### Scene 14  ·  13:09 to 14:14  ·  65 sec  ·  ~157 words
VISUAL: [chart] A horizontal bar showing the case packet's indicative one-time costs stacking up to the budget ceiling line; each cost category is a segment.
MOTION: Segments stack in on "analysis and design", "core build or license" and "data migration"; the ceiling line flashes on "three hundred ten thousand"; a new segment labelled "new request" pushes past the line on "something has to give".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Say the money as "three hundred ten thousand dollars". Label the new segment as illustrative.
NARRATION: The part of the proposal that earns its place is the revised feasibility view. When the system request was written, nobody knew the detail. Now you do, and the numbers may have moved. For Pulse Fitness, the case packet gives an indicative breakdown of one time costs. Analysis and design, the core build or license, data migration, front desk hardware, testing, training and change management, and project management with contingency. Those add up to about three hundred ten thousand dollars, which is also the ceiling. That has a consequence for every requirement you add during analysis. There is no slack. Each addition must be paid for by deferring or removing something else, or the sponsor must knowingly accept a higher budget. The proposal is where that trade is shown in plain sight. And notice the proposal may say continue with a smaller scope, or stop. A proposal that can only say yes is not a decision document.
TRANSITION: Dissolve.

### Scene 15  ·  14:14 to 15:13  ·  59 sec  ·  ~143 words
VISUAL: [flow-animation] The diagram w05a-document-flow.svg: a token moves from business need through the system request, screening and approval, then down into the analysis row, ending at the system proposal; a dashed loop returns to requirements gathering.
MOTION: The token travels on "business need", "requirements definition" and "system proposal"; the dashed loop draws on "gaps found".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "requirements gathering" as two words. No new acronyms.
NARRATION: Here is the whole path in one picture. The planning row begins with a business need, which becomes a system request. The request is screened and checked for feasibility, and if it is approved the project moves into analysis. In the analysis row the team plans how to compare the as is and to be systems, gathers requirements, writes the requirements definition, builds models and reviews them, and then prepares the system proposal. Read it as three questions answered in order. The system request answers why this project deserves attention. The requirements definition answers what the system must do and how well. The system proposal answers whether to go on, now that the detail is known. And look at the dashed arrow. If the review of the proposal finds gaps, the project goes back to gathering. It does not press on and hope.
TRANSITION: Push.

### Scene 16  ·  15:13 to 15:31  ·  18 sec  ·  ~43 words
ROLE: recap
VISUAL: [slide] A recap card with three words: Why, What, Whether.
MOTION: Words build on "why", "what" and "whether".
AVATAR: Voice-only over visuals.
CAPTION NOTES: No new terms.
NARRATION: To recap. The system request says why. The requirements definition says what, in detail. The system proposal says whether to continue, with a revised feasibility view. With the budget fully used, every new requirement is a trade. Time for you to try something.
TRANSITION: Cut.

## SEGMENT 5 [pause]: Pause and try: which document does this line belong in
### Scene 17  ·  15:31 to 18:02  ·  151 sec  ·  ~76 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card listing four statements and three document names, with a countdown ring.
MOTION: Countdown ring fills over the pause on "two minutes".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "system request", "requirements definition" and "system proposal".
NARRATION: Pause the video and try this. For each of four statements, decide whether it belongs mainly in the system request, the requirements definition or the system proposal. One, check in shall complete in under five seconds at peak hours. Two, the project must go live before ClassSpot's tier ends. Three, we recommend continuing with the waitlist and equipment areas in scope. Four, the expected value is fewer than forty complaints a month. You have two minutes.
PAUSE: 120
QUESTION: Which document does each statement belong in mainly: system request, requirements definition or system proposal? 1) Check-in shall complete in under 5 seconds at peak hours. 2) The project must go live before ClassSpot's small-business tier ends. 3) We recommend continuing, with the waitlist and equipment areas in scope. 4) The expected value is fewer than 40 booking complaints a month.
REVEAL: 1 is a non-functional requirement, so the requirements definition (NFR-01). 2 is a special issue, so the system request, and the proposal restates it in its revised feasibility view. 3 is a recommendation, so the system proposal. 4 is business value, so the system request, which the proposal revisits with better evidence.
TRANSITION: Dissolve.

### Scene 18  ·  18:02 to 19:03  ·  61 sec  ·  ~147 words
VISUAL: [side-by-side] The four statements on the left; on the right, each is dropped into one of three labeled bins. Statements two and four also leave a faint copy in the proposal bin.
MOTION: Statements drop into bins on "requirements definition", "system request" and "system proposal"; faint copies appear on "restates it" and "revisits it".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Say "N F R zero one". Spell "ClassSpot".
NARRATION: Here is how that sorts. Statement one has a measure, a condition and a quality, how fast, at peak. That is a non-functional requirement, and it belongs in the requirements definition as N F R zero one. Statement two is a constraint on the whole project. It is a special issue, so it lives in the system request. But the proposal restates it, because feasibility depends on it. Statement three is a recommendation. Only the system proposal makes recommendations, because only the proposal asks the sponsor to decide. Statement four is expected business value, which belongs in the system request, and the proposal revisits it with better evidence. Notice the pattern. Documents overlap, and that is fine, as long as each fact has one home where it is maintained and the others point to it. Two homes for one fact means two versions, and eventually two answers.
TRANSITION: Cut.

## SEGMENT 6 [content]: As-is and to-be analysis
### Scene 19  ·  19:03 to 20:12  ·  69 sec  ·  ~167 words
VISUAL: [slide] Two cards, labeled "As-is" and "To-be", with four reasons listed under the first card and two warning icons beneath.
MOTION: Reasons build on "needs that work today", "evidence", "vocabulary and data" and "unlearn"; the warning icons appear on "analysis paralysis" and "copying".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "as-is" and "to-be" with hyphens in captions; say "as is" and "to be" in speech.
NARRATION: Now to the comparison between the current system, the as is, and the system we plan to deliver, the to be. It is tempting to skip the old system, since the old system is the problem. Analysts study it anyway, for four reasons. It holds needs that work today and must survive the change. It shows where the pain is, and gives you evidence you can measure improvement against, such as a complaint count. It shows the vocabulary and the data the new system will inherit. And it tells you what the people who use it will have to unlearn. There are two ways to get this wrong. The first is analysis paralysis, drawing every detail of a system that is about to be retired. The second is the reverse, copying the old system into the requirements because it is the only picture anybody has. The aim is to learn what the old system does and why, and then to decide what the new one must do.
TRANSITION: Push.

### Scene 20  ·  20:12 to 21:14  ·  62 sec  ·  ~149 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard begins. On the left, three boxes for ClassSpot, FitBill and the paper binder, with a dashed line between the first two and nothing connecting the binder.
MOTION: The boxes appear on "ClassSpot", "FitBill" and "paper binder"; the dashed line draws on "twice"; the word "evidence" is written beside each box on "where you saw it".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "ClassSpot", "FitBill" and "Riverside". Expand no acronyms in this scene.
NARRATION: How do you gather the as is picture? With the techniques from Lecture four B. Document analysis is the cheapest, because forms, exports and the paper binder show what the current tools capture and what they miss. Observation shows what people actually do, including workarounds. Interviews explain why. For Pulse Fitness the as is picture is three disconnected tools. ClassSpot handles booking, but it has no real waitlist and no view across studios, so members double book and popular classes overfill. FitBill handles membership billing. And equipment lives in a paper binder plus a spreadsheet that is updated now and then, so corporate cannot see what is broken or under warranty. Front desk staff enter the same member information into two systems, twice. Capture all that as short statements with evidence. Associates re enter member data into two systems is useful if you can say where you saw it.
TRANSITION: Dissolve.

### Scene 21  ·  21:14 to 22:12  ·  58 sec  ·  ~140 words
VISUAL: [whiteboard] The whiteboard grows a right half labeled "To-be: one PBMS", with five module boxes and the payment gateway drawn outside the boundary.
MOTION: Module boxes appear on "membership", "booking", "check in", "equipment" and "reporting"; the gateway slides outside the boundary on "stays outside".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "check in" as two words when it is a noun phrase in a list.
NARRATION: Now the to be system. It is described by requirements and models, not by screens. For the Pulse project, the case packet fixes its shape. A single integrated system covering membership management, class booking with real waitlists, front desk check in, equipment tracking and reporting across studios. The existing payment gateway stays outside the boundary, because Pulse does not want to rebuild payment processing. But a to be description must also respect what works today. Instructors who built a following on ClassSpot worry that a new system will disrupt their regulars. Front desk staff turn over often and need software they can learn fast. Those are not decoration. A system that meets every functional requirement and ignores them can still fail, because people will not use it. Part of the to be picture is who must change what they do.
TRANSITION: Cut.

### Scene 22  ·  22:12 to 23:19  ·  67 sec  ·  ~162 words
VISUAL: [slide] Three stacked cards: Automation, Improvement, Reengineering, each with a small gauge from "little change" to "radical change" and a Pulse Fitness example tag.
MOTION: Gauges fill on "automation", "improvement" and "reengineering"; example tags attach on "paper binder", "waitlist" and "cross studio view".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "business process automation", "business process improvement" and "business process reengineering" on first use.
NARRATION: How far should the new system depart from the old one? The course textbook names three strategies. Business process automation computerizes the existing process with little change to the process itself. Business process improvement changes the process modestly, to gain efficiency or quality. Business process reengineering redesigns the process radically. Pulse uses all three in different places. Replacing the paper equipment binder is mostly automation, because the job is the same job, done on a screen. A real waitlist with automatic promotion is an improvement, because it changes how cancellations and no shows are handled, aimed at that twelve percent no show rate. A single view of equipment status across all four studios is closer to a new capability, because the old process never had one. The strategy matters because it tells you how much change management a requirement will need. The textbook lists techniques that support each strategy, such as root cause analysis. See the course textbook for the full list.
TRANSITION: Dissolve.

### Scene 23  ·  23:19 to 24:27  ·  68 sec  ·  ~165 words
VISUAL: [slide] A table with columns Area, As-is, To-be and Requirements and seven rows; the Requirements column is highlighted last.
MOTION: Rows build on "class booking", "waitlist" and "check in"; the last column highlights on "points into the requirements document".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say requirement identifiers as letters and numbers, for example "F R zero one". Spell "Northside".
NARRATION: The comparison becomes useful when it is written as a table whose last column points into the requirements document. Class booking. As is, no view across studios, members double book. To be, one booking experience across all four studios with capacity enforced. That points to F R zero one and F R zero seven. Waitlist. As is, none. To be, a waitlist with automatic promotion. F R zero two and F R zero three. Front desk check in. As is, staff reconcile members' phone bookings against ClassSpot. To be, a real time authoritative list, fast at peak. F R zero four and N F R zero one. Equipment, F R zero six and F R zero eight. Membership, F R zero nine. Reporting across studios, F R ten. And growth. The patchwork cannot support a fifth studio, but the new system must add Northside without redesign. That is N F R zero two. Every row is a difference, and every difference points to a requirement.
TRANSITION: Push.

### Scene 24  ·  24:27 to 25:25  ·  58 sec  ·  ~140 words
VISUAL: [side-by-side] Left, a ClassSpot notes field full of typed phone numbers. Right, two candidate requirements: a crossed-out one that copies the notes field, and an accepted one that stores a phone number as its own field.
MOTION: The phone numbers fill the notes field on "typed phone numbers"; the left requirement is struck through on "copy"; a tick lands on the right requirement on "its own field".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "ClassSpot". Say "free text notes field".
NARRATION: One trap deserves its own minute. Remember the example from Lecture four B. Front desk associates had typed members' phone numbers into a free text notes field in ClassSpot, because the tool had no phone field. What is the to be requirement? It is not keep a notes field. It is store a member's phone number as its own field. The workaround is evidence of a need, not a design to copy. This pattern repeats everywhere. A sticky note on a monitor, a shouted head count in the lobby, a spreadsheet column nobody documented. Each one is the as is system telling you what it lacks. Your job is to translate the workaround back into the need behind it, and then write the need as a requirement. If you copy the workaround, you rebuild the old problem on new hardware.
TRANSITION: Dissolve.

### Scene 25  ·  25:25 to 26:34  ·  69 sec  ·  ~166 words
VISUAL: [chart] Two paired bars: as-is measures on the left, about one hundred fifty complaints a month and about twelve percent no-shows; case packet targets on the right, under forty and six to eight percent.
MOTION: The left bars rise on "one hundred fifty complaints"; the right bars rise on "under forty" and "six to eight percent"; a label "measure before go live" appears on "record how it was measured".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "no show" as two words. Label the right-hand bars as targets, not results.
NARRATION: There is one more use for the as is system, and it is easy to forget. It gives you a yardstick. The case packet says Pulse Fitness gets about one hundred fifty booking complaints a month, and a no show rate near twelve percent. It also gives targets for after the new system. Fewer than forty complaints a month, and a no show rate of six to eight percent, which the packet describes as typical for a studio with a working waitlist and reminders. Those pairs are the business value of the project in numbers, and they are the reason the sponsor keeps funding it. But a before number only helps if you record how it was measured. Which source counted the complaints, and over which months? If nobody writes that down now, you cannot honestly claim an improvement after go live. So as is analysis is not only a list of problems. It is the starting line for every claim the project will make later.
TRANSITION: Cut.

### Scene 26  ·  26:34 to 26:56  ·  22 sec  ·  ~53 words
ROLE: recap
VISUAL: [slide] A recap card: "Learn the old system. Describe the new one. Differences become requirements. Read workarounds as needs."
MOTION: Lines build on "learn", "describe" and "workarounds".
AVATAR: Voice-only over visuals.
CAPTION NOTES: No new terms.
NARRATION: To recap. Study the as is system for needs, evidence, vocabulary and what people must unlearn. Describe the to be system through requirements. Write the differences as a table that points to requirement identifiers. And read every workaround as a need, not as a design. Now to the signature tool of this lecture.
TRANSITION: Cut.

## SEGMENT 7 [content]: Requirements traceability
### Scene 27  ·  26:56 to 27:55  ·  59 sec  ·  ~142 words
VISUAL: [slide] The word "Traceability" with two arrows beneath it, one pointing forward and one backward, and a row of dots between a quote and a test.
MOTION: The forward arrow draws on "forward"; the backward arrow draws on "backward"; the row of dots lights up left to right on "from a quote to a test".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "traceability" and "backward".
NARRATION: Traceability is the ability to follow a requirement in both directions. Forward tracing starts at a need or a requirement and follows it toward whatever satisfies it. The use case that realizes it, later the design elements and code, and finally the tests. Backward tracing starts at any item and asks, why does this exist? It ends at a requirement, and then at the source of that requirement, a stakeholder quote or a line in the case packet. Why bother? Because a real project is a long chain of people and documents, and the chain breaks quietly. A requirement that nobody built. A feature that nobody asked for. A test that checks something no requirement mentions. You cannot see any of those by reading one document. You see them by following links across documents. That is what a traceability matrix makes cheap.
TRANSITION: Push.

### Scene 28  ·  27:55 to 29:00  ·  65 sec  ·  ~158 words
VISUAL: [diagram-build] The diagram w05a-trace-chain.svg builds left to right: source, requirement, use case, design and code, test cases. Solid forward arrows, then dashed backward arrows.
MOTION: Boxes appear on "Q one", "F R zero four" and "Check In at Front Desk"; forward arrows draw on "forward"; dashed arrows draw on "backward".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Check In at Front Desk" as on screen. Say "Q one" for quote one.
NARRATION: Here is a chain for Pulse Fitness. It starts with quote one, a front desk associate saying that half of her day goes to explaining why a class booked on a phone does not show at check in. That quote is the source. It produced F R zero four, a real time, authoritative booking list at the front desk. F R zero four is realized by the use case Check In at Front Desk. Later in the course, the use case leads to classes, behavior, code and then test cases. Follow the solid arrows and you trace forward. Follow the dashed arrows from a test and you trace backward to the quote. The chain is only as strong as its identifiers. F R zero four can be traced because it has an identifier, a source column that says quote one, and a use case that names it. Take away any one of those three and the chain breaks.
TRANSITION: Dissolve.

### Scene 29  ·  29:00 to 30:03  ·  63 sec  ·  ~153 words
VISUAL: [slide] The five-row fragment of the matrix: FR-01 to FR-05 against Book a Class, Join Waitlist, Cancel a Booking and Check In at Front Desk. Marks appear one row at a time.
MOTION: Marks appear on "F R zero one", "F R zero two" and "F R zero three"; the empty row flashes on "F R zero five".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Cancel a Booking" and "Join Waitlist" as written. Say requirement identifiers as letters and numbers.
NARRATION: A traceability matrix puts one set of items in rows and another in columns, and marks each link. This week the rows are requirements and the columns are use cases. Later, more columns can hold design elements and test cases. Here is a fragment for Pulse. F R zero one, book an available class, is marked on Book a Class. F R zero two, the waitlist when a class is full, is marked on Book a Class and on Join Waitlist, because the waitlist is offered during booking. F R zero three, promote the next waitlisted member, is marked on Join Waitlist and on Cancel a Booking, because a cancellation is what opens the spot. F R zero four is marked on Check In at Front Desk. And F R zero five, the instructor roster, has no marks at all. Links are many to many. That is normal. The point is the pattern.
TRANSITION: Push.

### Scene 30  ·  30:03 to 31:07  ·  64 sec  ·  ~155 words
VISUAL: [side-by-side] Four small matrix thumbnails: an empty row, an empty column, a crowded row and a cross-cutting requirement, each with a label.
MOTION: Thumbnails build on "gap", "orphan" and "crowded"; the cross-cutting thumbnail slides in on "cross-cutting".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "gold plating". Say "N F R zero two".
NARRATION: Read a matrix rows first, then columns. A row with no marks is a gap. It is a requirement that no use case realizes, so nothing would be built or tested for it. In the fragment, F R zero five is a gap. A column with no marks is an orphan. It is a use case that no requirement justifies. An orphan means one of two things. Either it is gold plating, a feature nobody asked for, or a requirement was never written down. A row with many marks is a third warning. It often means one sentence hides several requirements, so split it before you try to trace or test it. And a few requirements are legitimately cross cutting. N F R zero two, adding a fifth studio without redesign, does not belong to one use case. It constrains the architecture, so it traces to design and to test, not to a single oval.
TRANSITION: Dissolve.

### Scene 31  ·  31:07 to 32:05  ·  58 sec  ·  ~139 words
VISUAL: [slide] A tick mark in a matrix cell with a speech bubble: "A claim, not a proof". Beside it, five icons: completeness, scope, impact, tests, accountability.
MOTION: The bubble appears on "a claim"; the five icons light up on "completeness", "scope", "impact", "test coverage" and "accountability".
AVATAR: Picture-in-picture bottom-right, careful.
CAPTION NOTES: Spell "accountability" and "completeness".
NARRATION: One caution before we use the tool. A matrix shows that a link exists, not that the link is right. A tick between a requirement and a use case is a claim. Someone must read the use case and confirm that it really realizes the requirement. Now why is the effort worth it? Five reasons. Completeness, because every requirement lands somewhere. Scope control, because orphans are visible and gold plating is hard to hide. Impact analysis, because you can see what a change touches. Test coverage, because later every requirement should connect to at least one test. And accountability. If the source column of a requirement says the analyst thought it would be nice, then nobody needs to defend it and nobody needs to pay for it. Every row with a real source is a row with an owner.
TRANSITION: Cut.

### Scene 32  ·  32:05 to 33:14  ·  70 sec  ·  ~168 words
VISUAL: [slide] A spreadsheet with a requirements sheet and a matrix sheet side by side; ghost columns titled Design and Tests are drawn in on the right.
MOTION: The two sheets appear on "one place"; ghost columns fade in on "design elements" and "test cases"; an owner badge lands on "one owner".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "traceability matrix". No new acronyms.
NARRATION: How do teams keep a matrix in practice? Less cleverly than you might think. For a project the size of the Pulse system, a spreadsheet or a table in the requirements document is enough. Rows are requirement identifiers, columns are use cases, and a mark means the use case realizes the requirement. Larger projects use requirements tools that store the links and generate the matrix, but the logic is the same. Three rules keep it useful. One owner, so it does not become everybody's job and nobody's. One place, so there are no competing copies. And update it in the same sitting as any change to a requirement or a use case. Over the project the matrix grows to the right. This week the columns are use cases. Later they gain design elements, and then test cases, and the test columns let you ask whether every requirement has at least one check. The matrix you start now is the one you will still be using when testing begins.
TRANSITION: Dissolve.

### Scene 33  ·  33:14 to 34:25  ·  70 sec  ·  ~170 words
VISUAL: [screen-recording] The traceability-matrix widget on the lecture page. The presenter clicks FR-04, then the Check In use case column, then presses Find gaps.
MOTION: The FR-04 row highlights on "click F R zero four"; the Check In column highlights on "backward"; the gap list opens on "Find gaps".
AVATAR: Picture-in-picture bottom-right, narrating the demo.
CAPTION NOTES: Name the widget "traceability matrix" in captions. Say "Find gaps" as written on the button.
NARRATION: Let's use the interactive matrix on the lecture page. It holds the Pulse requirements from the Assignment two model table and eleven use cases from the Assignment three model list. Click F R zero four. The row highlights, and the result line reads forward trace, realized by Check In at Front Desk, with the source, quote one. Now click the column heading Check In. That traces backward, and it lists F R zero four and N F R zero one as the requirements that justify the use case. Now press Find gaps. The tool reports coverage and finds exactly two problems. A gap, F R zero five, the instructor roster, which has no use case. And an orphan, Renew Membership, which has no requirement. It also notes that N F R zero two is cross cutting, so it is not counted as a gap. The tool is not clever. It is counting empty rows and empty columns, which is exactly what you can do by eye on a small matrix.
TRANSITION: Dissolve.

### Scene 34  ·  34:25 to 35:36  ·  71 sec  ·  ~171 words
VISUAL: [screen-recording] The same widget. The presenter presses Add use case View Class Roster, then Add requirement FR-11, then selects FR-02 in the change request menu.
MOTION: A new column appears on "View Class Roster"; a new row appears on "F R eleven"; the ripple highlights on "share those use cases".
AVATAR: Picture-in-picture bottom-right, narrating the demo.
CAPTION NOTES: Spell "View Class Roster" and "Renew Membership". Note that both are proposals made in this lecture.
NARRATION: Now the repairs. The gap list offers a fix for each problem. Press Add use case View Class Roster. A new column appears, with the Instructor as its actor, and it is linked to F R zero five. The gap is closed. This works because the Assignment three model lists Instructor as an actor but gives that actor no use case, so the matrix found a real hole. Then press Add requirement F R eleven. The case packet's scope names renewal billing, so a requirement was missing, not the use case. The new row links to Renew Membership, with the case packet scope as its source. Both are proposals made in this lecture, not facts from the packet. Finally, choose F R zero two from the change request menu. The widget highlights Book a Class and Join Waitlist, and lists F R zero one, F R zero three and F R zero seven as requirements that share those use cases. That is a ripple, and it is what impact analysis finds.
TRANSITION: Dissolve.

### Scene 35  ·  35:36 to 36:37  ·  61 sec  ·  ~148 words
VISUAL: [whiteboard] On the running whiteboard, an "Elite priority" sticky note lands on F R zero three; lines extend to Cancel a Booking, Join Waitlist, F R zero two and F R zero seven; a question mark appears over the state machine guard.
MOTION: The sticky note lands on "Elite members"; ripple lines extend on "Cancel a Booking" and "Join Waitlist"; a question mark pops on "next in line".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Spell "Elite" and "Waitlisted to Confirmed". Say "state machine" without a hyphen.
NARRATION: Back to the sponsor's possible request. Suppose Renee asks that Elite members, who the case packet says get a priority waitlist, are promoted ahead of other members when a spot opens. The matrix answers the first questions in seconds. The change touches F R zero three. F R zero three links to Cancel a Booking and Join Waitlist. Join Waitlist is also linked to F R zero two and F R zero seven, so their wording must be checked too. Later in the course, the booking state machine has a transition from Waitlisted to Confirmed, with the guard, next in line. That guard needs a definition. The case packet says Elite has priority, but it does not say how priority orders the line. That is a gap in the specification. The analyst should raise it as an open issue for the sponsor, and not quietly invent a rule.
TRANSITION: Push.

### Scene 36  ·  36:37 to 36:56  ·  19 sec  ·  ~47 words
ROLE: recap
VISUAL: [slide] A recap card: "Forward and backward. Gap, orphan, crowded. Ticks are claims. Ripples show impact."
MOTION: Lines build on "forward and backward", "gap" and "ripples".
AVATAR: Voice-only over visuals.
CAPTION NOTES: No new terms.
NARRATION: To recap. Traceability follows a requirement back to its source and forward to what satisfies it. A matrix shows gaps, orphans and crowded rows, and a tick is a claim that someone must check. Shared use cases show the ripple of a change. Your turn to practice.
TRANSITION: Cut.

## SEGMENT 8 [pause]: Pause and try: read this matrix for defects
### Scene 37  ·  36:56 to 39:23  ·  146 sec  ·  ~64 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card describing four marks in a Pulse Fitness matrix, with a countdown ring.
MOTION: Countdown ring fills over the pause on "two minutes".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "Schedule a Personal Training Session" and "Log an Equipment Issue".
NARRATION: Pause the video and try this. In a team's matrix, F R ten has no marks. The use case Schedule a Personal Training Session has no marks. F R zero eight is marked only on Log an Equipment Issue. F R zero two is marked on eight of eleven use cases. Name each feature, and say what you would do. You have two minutes.
PAUSE: 120
QUESTION: A team's matrix has four features. 1) FR-10, the cross-studio utilization report, has no marks. 2) The use case Schedule a Personal Training Session has no marks. 3) FR-08, log an issue in under 2 minutes, is marked only on Log an Equipment Issue. 4) FR-02, the waitlist when a class is full, is marked on 8 of the 11 use cases. Name each feature and say what you would do.
REVEAL: 1 is a gap: add or link a use case, for example Generate Utilization Report. 2 is an orphan: the case packet says trainers need session scheduling, so probably a requirement is missing; write it with a source. 3 is healthy: one requirement, one use case. 4 is a crowded row: either the sentence hides several requirements or the ticks are loose, so split it or remove ticks that do not realize it.
TRANSITION: Dissolve.

### Scene 38  ·  39:23 to 40:27  ·  64 sec  ·  ~155 words
VISUAL: [side-by-side] The four features on the left, each with a verdict label on the right: gap, orphan, healthy, crowded.
MOTION: Verdict labels slide in on "gap", "orphan", "healthy" and "crowded"; a link from the orphan to the case packet draws on "case packet".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Spell "case packet". Say requirement identifiers as letters and numbers.
NARRATION: Let's read them. Feature one, F R ten with no marks, is a gap. The report requirement exists, but no use case produces the report. The fix is to link it to Generate Utilization Report, or add that use case if it is missing. Feature two, a use case with no marks, is an orphan. Here the case packet gives you the next move. Personal trainers want session scheduling that does not clash with class bookings, so a requirement is probably missing. Write it, give it an identifier and a source, and link it. Feature three is healthy. One requirement, one use case, and the statement has a measurable condition. Feature four, F R zero two on eight use cases, is a crowded row. The statement says place a member on a waitlist when a class is full. That is one thing. So most of those ticks are probably loose, and the row needs review.
TRANSITION: Cut.

## SEGMENT 9 [content]: Validating, baselining and changing requirements
### Scene 39  ·  40:27 to 41:21  ·  54 sec  ·  ~131 words
VISUAL: [slide] A checklist card titled "Walkthrough" with four boxes: complete, consistent, well formed, traceable. Two stakeholder icons, instructor and front desk, sit with a scale between them.
MOTION: Checkboxes tick on "complete", "consistent", "well formed" and "traceable"; the scale tips and a decision stamp lands on "records who decided".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "well formed" without a hyphen. Spell "front desk" as two words.
NARRATION: Before anyone relies on a requirements document, the people who supplied the information review it. That is validation. A walkthrough with each stakeholder group checks four things. Is it complete enough to design from? Is it consistent, with no requirement contradicting another? Is each statement well formed, singular, verifiable and free of design? And does each trace to a source? Prototypes and storyboards help here, because people react better to something concrete than to a paragraph. Conflicts need explicit decisions. If instructors want flexible bookings and the front desk wants simple ones, you cannot leave both requirements in place and hope. The document should record which way the decision went, and who made it. Otherwise, the next person to read it will find a contradiction and assume it was an accident.
TRANSITION: Push.

### Scene 40  ·  41:21 to 42:21  ·  60 sec  ·  ~145 words
VISUAL: [timeline] A horizontal timeline: draft one, review, sign-off marked as "Baseline version one", then a branch of change requests arriving afterward.
MOTION: Timeline markers appear on "draft", "review" and "baseline"; the change requests arrive on "after the baseline"; a small backlog card appears on "backlog".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "baseline" and "backlog".
NARRATION: When the sponsor and the key stakeholders agree, the document is baselined. That version is saved, labeled and placed under change control. Baselining does not mean frozen forever. It means that changes become visible and deliberate. Before the baseline you edit freely. After it, every change is recorded and has an owner. What about teams that use adaptive methods, as in Week four? They keep a backlog that changes every iteration, and the discipline still applies in a lighter form. Each backlog item has an owner, a priority, a source and acceptance checks, and changes are recorded rather than made silently. The ceremony is smaller and the habits are the same. A team that changes its requirements without noticing has no way to explain why the schedule slipped or why the budget moved. A team that records changes can show exactly which decision cost what.
TRANSITION: Dissolve.

### Scene 41  ·  42:21 to 43:22  ·  61 sec  ·  ~147 words
VISUAL: [flow-animation] A four-step flow: log the change request, run the impact analysis, decide, update and notify. A token moves through the boxes.
MOTION: The token moves on "log", "impact analysis", "decide" and "update and tell everyone"; three decision arrows fan out on "approve", "defer" and "reject".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "change request" and "future enhancements list".
NARRATION: Here is the path every change follows after a baseline. Step one, log a change request. Give it an identifier, record who asked, and say why. Step two, run impact analysis. Use the matrix to list the requirements, use cases and later design elements and tests that the change touches, then estimate the effect on cost and schedule. Step three, a decision maker chooses. The change can be approved, deferred to the future enhancements list, or rejected, and the reason is written down. Step four, update the document, raise its version number, set statuses, and tell everyone affected. Notice that the order matters. The impact analysis comes before the decision. A change decided without knowing what it touches is a guess with paperwork around it. And a deferred idea is not a lost idea. It sits on the list, dated and visible, until the next planning point.
TRANSITION: Cut.

### Scene 42  ·  43:22 to 44:29  ·  67 sec  ·  ~163 words
VISUAL: [chart] A priority stack with three bands, high, moderate and low, and a budget bar that is already full; a new item enters from the right.
MOTION: Bands appear on "high", "moderate" and "low"; the new item bumps a low item out on "makes room"; a caution icon appears on "everything is high".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: Say "future enhancements list". No acronyms.
NARRATION: What do you do when the budget has no slack and a good idea arrives? This is where the priority column pays off. Suppose F R zero four, the real time booking list at the front desk, is high, because without it check in fails, and F R zero five, the instructor roster, is moderate. If an approved item needs room, you look at the low and moderate rows first. You can defer something to the future enhancements list, trim its scope, or ask the sponsor to accept more risk, in writing. What you cannot do is pretend the item is free. There is a classic failure here, which is marking everything high. If every row is high, the column carries no information, and the first time you need to cut, you are choosing blindly. Define the priority scale, review it with the sponsor, and use it. A priority that is never used to say no is not a priority. It is decoration.
TRANSITION: Push.

### Scene 43  ·  44:29 to 45:33  ·  64 sec  ·  ~154 words
VISUAL: [whiteboard] On the running whiteboard, a sticky note reads "Text reminder the night before". The analyst's questions appear beside it with answers filled in.
MOTION: The three questions appear on "did anyone ask", "what does it touch" and "what do we give up"; the note slides to the future enhancements list on "defer".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "Eastgate". Label the reminder request as illustrative.
NARRATION: Let's answer the Eastgate manager from the start of the lecture. First, did anyone ask for this? Search the requirements. There is no reminder requirement, and no use case for sending messages. The case packet mentions reminders only inside an industry target for no shows. So the request is new. Second, what would it touch? With no row in the matrix, there is nothing to ripple through, which tells you it is a new requirement, probably linked to bookings and to the member's contact details. Third, what would we give up? The budget has no slack and the deadline does not move. So you log a change request, write down who asked and why, and bring it to the sponsor with the trade. She might approve it, defer it to the future enhancements list, or reject it. The manager gets an answer in ten minutes, with reasons. That is the payoff of the record.
TRANSITION: Dissolve.

### Scene 44  ·  45:33 to 46:31  ·  58 sec  ·  ~140 words
VISUAL: [diagram-build] A column of requirement verbs on the left, book, join, check in, log, generate, grouped into goal bubbles on the right that become draft use case ovals.
MOTION: Verbs fly across on "book", "check in" and "log"; goal bubbles become ovals on "a goal an actor can achieve"; an Assignment 3 badge appears on "three of your use cases".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Assignment 3" and "Lab 01" as on the page. Say "use case" without a hyphen.
NARRATION: Why is this the last lecture before the use case model? Because requirements are the raw material for it. A use case is a goal an actor can achieve with the system, so the verbs in your requirements, book, join, check in, log, generate, are the first draft of the use case list. Next lecture you learn to draw the diagram properly. Then Assignment three, the use case model, includes a part on traceability. You will trace three of your use cases to requirement identifiers from Assignment two, which is exactly the matrix you practiced here. And Lab one checks use case models automatically, including whether a use case has a requirement behind it. That is the orphan check, built into code. Keep your Assignment two identifiers stable, and you will find that every later artifact becomes easier to defend.
TRANSITION: Push.

### Scene 45  ·  46:31 to 46:49  ·  18 sec  ·  ~43 words
ROLE: recap
VISUAL: [slide] A recap card: "Validate. Baseline. Log, assess, decide, update."
MOTION: Lines build on "validate", "baseline" and "decide".
AVATAR: Voice-only over visuals.
CAPTION NOTES: No new terms.
NARRATION: To recap. Validate the document with the people who gave you the information. Baseline it, so changes are visible. After that, every change is logged, assessed against the matrix, decided on, and then recorded. Now let's put it all together on Pulse Fitness.
TRANSITION: Cut.

## SEGMENT 10 [example]: Pulse Fitness worked example: two repairs and one change
### Scene 46  ·  46:49 to 47:48  ·  59 sec  ·  ~143 words
VISUAL: [whiteboard] The running whiteboard is cleared to a three-column layout: Quote, Requirement, Use case. A quote from an instructor appears in the first column.
MOTION: The quote appears on "I never know who is actually coming"; a source tag "Q two" attaches on "quote two"; the requirement box builds on "F R zero five".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Pulse Fitness" and "Assignment 3". Say "F R zero five".
NARRATION: Let's run the whole lecture on Pulse Fitness, in five steps. We start from the model requirement table, F R zero one to ten, plus the two non-functional requirements, and from the use case list in the Assignment three model answer. Step one, write the requirement. During interviews an instructor says, I never know who is actually coming until they walk in. Record it as quote two. From that, write F R zero five. Instructors see a live class roster at least twenty four hours before class start. Give it a priority, moderate, a source, quote two, and a status, proposed. Priority and status are illustrative choices here. What you must not do is skip the source column. Without it, the requirement is an opinion. With it, anyone can go back to the instructor and ask whether the statement captured what they meant.
TRANSITION: Push.

### Scene 47  ·  47:48 to 48:50  ·  62 sec  ·  ~149 words
VISUAL: [slide] The matrix fragment again, with F R zero five's row added and every cell empty. A magnifier moves across the row.
MOTION: The magnifier sweeps the row on "check each use case"; the row turns red on "gap"; Check In at Front Desk and Book a Class are crossed off on "the member".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Instructor" as an actor name.
NARRATION: Step two, add it to the matrix and look for the gap. Cross F R zero five with the use case list. Book a Class belongs to the member. Check In at Front Desk belongs to the front desk associate. Log an Equipment Issue and the others belong to coordinators and managers. No use case lets an instructor see a roster, so the row is empty. This is a gap. And it is a real one. The Assignment three model answer names the Instructor as an actor, but it gives that actor no use case, so nothing in the model would deliver what the instructor asked for. If the team had skipped the matrix, the first time anyone would notice is when an instructor asked where the roster feature went. A gap found on paper costs a conversation. Found after release, it costs a change request and an apology.
TRANSITION: Dissolve.

### Scene 48  ·  48:50 to 49:45  ·  55 sec  ·  ~133 words
VISUAL: [diagram-build] A new oval, View Class Roster, is drawn with an Instructor stick figure; a line links it to the F R zero five row in the matrix.
MOTION: The oval draws on "View Class Roster"; the actor appears on "primary actor"; the matrix cell ticks on "the row now has a mark".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "View Class Roster". Note it is a proposal made in this lecture.
NARRATION: Step three, repair. The analyst proposes a new use case, View Class Roster, with the Instructor as the primary actor, and links it to F R zero five. The row now has a mark. Notice what the analyst did not do. She did not add a screen design, and she did not invent details about how the roster looks. She added a goal an actor can achieve. The details belong in the use case description and the later design. Also notice that this is a proposal. The use case is new, so it goes back to the instructors and the sponsor for confirmation before it counts as part of the model. A repaired matrix is a draft until the people who asked for the requirement agree that the repair says what they meant.
TRANSITION: Cut.

### Scene 49  ·  49:45 to 50:43  ·  58 sec  ·  ~141 words
VISUAL: [side-by-side] Left, the Renew Membership column with no marks. Right, a page from the case packet scope with the words "renewal billing" highlighted.
MOTION: The empty column flashes on "orphan"; the highlight appears on "renewal billing"; a new row, F R eleven, builds on "next unused number".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Renew Membership" and "case packet". Say "F R eleven".
NARRATION: Step four, read the columns. Renew Membership has no marks, so it is an orphan. Is it gold plating? Check the source. The case packet's scope for membership management lists signup, tier changes, freezes, cancellations and renewal billing. So the use case is justified, and a requirement was never written down. F R nine, as written in the model table, covers signup, tier changes, freezes and cancellations. It simply does not mention renewal. So the analyst writes a new requirement. A membership renews, and the renewal is billed through the payment gateway. It takes the next unused number, F R eleven, with the case packet scope as its source. It does not squeeze into the middle, and it does not reuse a retired number. Then it is linked to Renew Membership. The orphan is closed, with a source you can name.
TRANSITION: Dissolve.

### Scene 50  ·  50:43 to 51:41  ·  58 sec  ·  ~141 words
VISUAL: [slide] The result table: FR-05, FR-11 and FR-03 with columns for statement, source, priority, status and realized by.
MOTION: Rows build on "F R zero five", "F R eleven" and "F R zero three"; the status cell for F R zero three highlights on "open issue".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "open issue" as two words.
NARRATION: Here is the table after the repairs. F R zero five, source quote two, moderate, proposed, realized by View Class Roster. F R eleven, source the case packet scope, moderate, proposed, realized by Renew Membership. And F R zero three, the promotion rule, high, with its status marked as open issue, realized by Cancel a Booking and Join Waitlist. Why is that last one flagged? Because step five is coming. Look at what the table gives you. Every row has a source you can name, every row has a use case, and the one uncertain row says so in its status. A reviewer opening this table can see in a minute what is settled, what is proposed and what is waiting for a decision. That is what the attributes are for. They turn a list into something a person can check.
TRANSITION: Push.

### Scene 51  ·  51:41 to 52:42  ·  61 sec  ·  ~147 words
VISUAL: [whiteboard] The whiteboard shows a change request card: "CR-1: Elite members promoted first". Ripple lines run to FR-03, then to FR-02 and FR-07 through Join Waitlist. A budget bar sits at the bottom.
MOTION: The card is stamped on "change request"; ripple lines draw on "Join Waitlist"; the budget bar nudges on "the ceiling".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Label "CR-1" as an illustrative identifier for a change request.
NARRATION: Step five, handle a change. The sponsor asks that Elite members be promoted first. Log it as a change request, with an identifier, the requester and the reason. Now run the impact analysis from the matrix. The change touches F R zero three. F R zero three links to Cancel a Booking and Join Waitlist. Join Waitlist also carries F R zero two and F R zero seven, so those two statements must be checked for consistency. Then ask the question the case packet leaves open. How does priority order the line? Do Elite members always go first, and among Elite members, who goes first? The analyst records that as an open issue for the sponsor. Finally, the cost question. The plan has no slack. So the recommendation might be approve and defer something else, or approve with a documented risk. That recommendation goes to the sponsor.
TRANSITION: Dissolve.

### Scene 52  ·  52:42 to 53:37  ·  55 sec  ·  ~133 words
VISUAL: [chart] A simple timeline of the five steps with a label under each: write, find the gap, repair, close the orphan, assess the change.
MOTION: Timeline points appear on "a quote became a requirement", "gap", "orphan" and "assessed from the record".
AVATAR: Voice-only over visuals.
CAPTION NOTES: No new terms.
NARRATION: Step back and notice what happened. A stakeholder's sentence became a requirement with a source. The matrix revealed a gap and an orphan that nobody had spotted by reading the documents one at a time. Each was repaired with a named source, and each repair is a proposal that goes back to the people it affects. And a later change was assessed from the record, in minutes, with its ripple, its open question and its cost in view. None of this required special tools. It required identifiers that never change, a source on every row, and the habit of crossing two lists and looking at the empty cells. If you carry only one habit from this lecture into Assignment three, make it that one. Cross the two lists and read the empty cells.
TRANSITION: Cut.

## SEGMENT 11 [mistakes]: Common mistakes
### Scene 53  ·  53:37 to 54:30  ·  53 sec  ·  ~127 words
VISUAL: [side-by-side] Left, a document stamped "Final" with sticky notes piling on it. Right, a copied as-is flowchart pasted into a to-be document.
MOTION: Sticky notes pile on "finished"; the pasted flowchart is outlined on "copy".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: Spell "baseline" and "as-is".
NARRATION: Five common mistakes. First, treating the requirements document as finished once it is written. Without a baseline and change control, requirements drift. A month later nobody can say which version a design came from, and every disagreement becomes a memory contest. Baseline it, and route changes through change requests. Second, copying the as is system into the to be requirements, or skipping the as is system altogether. Copying turns workarounds into features, so the new system inherits the old one's problems. Skipping loses the needs that work today and the evidence you need to show that things improved. The fix for both is the same table. Write as is, to be, and the requirement that connects them, and read each workaround as a need, not a design.
TRANSITION: Dissolve.

### Scene 54  ·  54:30 to 55:26  ·  56 sec  ·  ~136 words
VISUAL: [slide] Two cards. The first shows FR-05 retired and a new item taking its number, with broken arrows. The second shows a dusty matrix with an old date and a tick that points to the wrong use case.
MOTION: Arrows break on "reusing"; the date fades on "never updating"; a question mark appears on the tick on "only a claim".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "F R zero five".
NARRATION: Third, reusing or renumbering identifiers. If F R zero five is dropped and its number goes to a new requirement, every quote, use case and test that pointed at F R zero five now points at the wrong thing, and nothing warns you. Retire numbers. Never recycle them. Fourth, building the matrix once and never updating it, or trusting the ticks. A stale matrix is worse than none, because it gives false confidence. Update it with every change, and check that each tick means the use case truly realizes the requirement. A tick is only a claim. A good habit is to review the matrix at the same moment you review the requirements, so the two never drift apart. A matrix kept in a separate file that nobody opens is a matrix that is already wrong.
TRANSITION: Cut.

### Scene 55  ·  55:26 to 56:25  ·  59 sec  ·  ~143 words
VISUAL: [slide] Three document icons, system request, requirements definition and system proposal, each with an arrow to a short label: why, what, whether. A red cross sits over crossed labels.
MOTION: Labels attach on "why", "what" and "whether"; a cross appears on "copy of the requirements list".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell all three document names.
NARRATION: Fifth, mixing up the documents. A system request holds high level business requirements. It does not hold detailed ones, and it should not specify screens or tables. A system proposal is a decision document for the sponsor. It is not a copy of the requirements list, and it is not a progress report. It summarizes, recommends and asks. And a requirements definition is not a diary of every conversation either. If you remember why, what and whether, you will put each fact in the right home. Here is a quick self check for all five mistakes. Is there a baseline and a change log? Does every as is workaround map to a need? Are identifiers permanent? Was the matrix updated today? And can each document answer only its own question? If you can say yes five times, your requirements are in good shape.
TRANSITION: Dissolve.

## SEGMENT 12 [summary]: Summary and what comes next
### Scene 56  ·  56:25 to 57:18  ·  53 sec  ·  ~128 words
VISUAL: [slide] A summary card with five lines, one for each part of the lecture, building from top to bottom.
MOTION: Lines build on "organized", "system request", "as is", "traceability" and "baseline".
AVATAR: Picture-in-picture bottom-right, warm.
CAPTION NOTES: Spell "requirements definition document" in full.
NARRATION: Let's pull it together. The requirements definition document turns collected statements into an organized, prioritized list in which every requirement has a permanent identifier, a source, a priority and a status. It refines the high level business requirements of the system request, and it is the core of the system proposal that asks the sponsor to continue or stop. As is and to be analysis shows what to keep, what to fix and what to add, and its differences become candidate requirements, as long as workarounds are read as needs. Traceability links each requirement back to its source and forward to use cases, and a matrix exposes gaps, orphans and crowded rows. Once a baseline is agreed, every change goes through a change request and an impact analysis.
TRANSITION: Dissolve.

### Scene 57  ·  57:18 to 58:08  ·  50 sec  ·  ~121 words
VISUAL: [slide] Preview card for Lecture 5B: a stick figure, an oval and a box, with the title "Business modelling and UML". Badges for Assignment 3 and Lab 01 sit in the corner.
MOTION: The stick figure, oval and box draw on "an actor, a use case and a boundary"; the badges slide in on "Assignment three".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Spell "Lecture 5B", "Assignment 3" and "Lab 01". Expand UML as "Unified Modeling Language".
NARRATION: Next time, in Lecture five B, we take these requirements into the first formal model. You will learn why analysts model, how the Unified Modeling Language organizes its diagrams, and four object oriented ideas that sit under most of them. Then you will draw a use case diagram with actors, a system boundary, and the association, include, extend and generalization relationships, including the include versus extend distinction that trips up many students. Assignment three, the use case model, and Lab one begin this week. Assignment two is due at the start of the week, so check that your requirement identifiers are final. Bring them with you, because the first thing your use case model will do is point back at them.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Requirements follow-through: definition document, traceability and as-is vs to-be"
- Five learning objectives, with an Assignment 3 badge
- Ten-section outline of a requirements definition document, with a Pulse Fitness example per section
- Requirement attribute table: ID, statement, type, priority, source and status, with FR-04, FR-05 and NFR-01
- System request table with five elements filled in for PBMS, and the three-word recap: why, what, whether
- As-is, to-be and requirement table with seven areas and requirement identifiers
- Traceability matrix fragment for FR-01 to FR-05 against four use cases
- Four matrix patterns: gap, orphan, crowded row and cross-cutting requirement
- Four-step change request flow: log, assess, decide, update
- Result table after repair: FR-05, FR-11 and FR-03 with source, priority, status and realized by

## ASSETS NEEDED
- Export the three diagrams from the site: w05a-document-flow.svg, w05a-as-is-to-be.svg and w05a-trace-chain.svg
- Screen-record the traceability-matrix widget: click FR-04, click the Check In column, press Find gaps, press Add use case View Class Roster, press Add requirement FR-11, then choose FR-02 from the change request menu
- Build the running Pulse Fitness whiteboard that grows across the lecture: three as-is tools, the PBMS boundary, the Elite priority change and the Eastgate reminder request
- A stacked bar of the case packet's indicative one-time costs against the budget ceiling line, with a clearly labeled illustrative extra segment
- B-roll or illustrations: the Eastgate studio corridor, a pile of sticky notes becoming an outline, a ClassSpot notes field full of phone numbers
- Two pause-card layouts with countdown rings for the two silent pauses

## CHAPTER LIST
- 00:00 Cold open: A favor in the corridor
- 01:15 What you will be able to do
- 02:13 Turning statements into a requirements definition document
- 08:59 System request and system proposal
- 15:31 Pause and try: which document does this line belong in
- 19:03 As-is and to-be analysis
- 26:56 Requirements traceability
- 36:56 Pause and try: read this matrix for defects
- 40:27 Validating, baselining and changing requirements
- 46:49 Pulse Fitness worked example: two repairs and one change
- 53:37 Common mistakes
- 56:25 Summary and what comes next

