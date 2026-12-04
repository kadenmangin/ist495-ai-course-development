# Week 08 · Lecture A script: Moving to design: verifying models, layers, coupling, cohesion and design strategies

STATUS: deck-based
WORDS: 8473
RUNTIME: 62:26

## SEGMENT 1 [cold-open]: One word, three broken things
### Scene 1  ·  00:00 to 01:12  ·  72 sec  ·  ~173 words
VISUAL: [slide] Title card "Moving to design", then a Pulse Fitness member screen where the badge Waitlisted is replaced by On the list, followed by three small red alerts: roster, report, notification.
MOTION: The title builds in on "moving to design"; the badge text swaps on "On the list"; three red alerts drop in one at a time on "three things are broken".
AVATAR: Full-screen presenter for the first two sentences, then picture-in-picture bottom-right. Warm, a little wry.
CAPTION NOTES: Spell "Pulse Fitness" exactly. Spell "Waitlisted" as one word with a capital W.
NARRATION: Here is a change request that sounds harmless. A Pulse Fitness product owner asks that members on a waitlist see the words On the list instead of Waitlisted. One phrase, on one screen. A developer changes the label and ships it on Friday afternoon. By Monday morning three things are broken. The front desk roster shows blank badges. The nightly report that counts waitlisted members says zero. And the message that tells a member they have moved up from the waitlist has stopped going out. How can one label break three unrelated things? Because the label was never just a label. A screen, a report and a messaging routine had all quietly agreed on the same status code, and nobody wrote that agreement down. Today is about the vocabulary that lets a designer see agreements like that before they bite. We move from analysis to design. We verify our models, sort our classes into layers, and learn three ways to judge a design. Then we ask a bigger question: who builds the thing?
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:12 to 02:12  ·  61 sec  ·  ~147 words
VISUAL: [slide] Five numbered objectives appear one at a time, with a small Lab 04 badge in the corner.
MOTION: Each objective builds in on its number; the Lab 04 badge slides in on "lab four".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Say "lab four". Spell "connascence" and "instability". Expand UML as Unified Modeling Language on first use.
NARRATION: By the end of this lecture you should be able to do five things. First, check a set of analysis models for fidelity and balance, and describe what you find as a missing, extra or inconsistent element. Second, apply factoring, abstraction, refinement and partitioning to a class model, and place its classes in the five layers of a Unified Modeling Language package diagram. Third, diagnose coupling, cohesion and connascence in a short design and propose a repair. Fourth, compute efferent coupling, afferent coupling and instability for a graph of modules, and a simple cohesion score for one class. Fifth, compare custom development, packaged software and outsourcing, and list the factors that favor each. Lab four, the coupling and cohesion analyzer, is assigned this week, and the fourth objective is exactly what it asks you to program. Next lecture we apply the fifth objective to Pulse in depth.
TRANSITION: Cut.

## SEGMENT 3 [content]: Verifying the analysis models
### Scene 3  ·  02:12 to 03:16  ·  63 sec  ·  ~153 words
VISUAL: [side-by-side] Left, a card headed "Analysis: what" with Book a Class and a class box. Right, a card headed "Design: how" with a screen, a database cylinder and a network cloud, greyed out until revealed.
MOTION: The left card appears on "what the system must do"; the right card fades in on "how we will build it"; the three technical icons light up one by one on "screens, storage and networks".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "analysis" and "design". No acronyms in this scene.
NARRATION: Everything so far was analysis. Analysis describes the business: what the system must do, what it must remember, and how objects behave when events happen. It deliberately says nothing about technology, because a screen layout should not distort your understanding of a booking. Design is where technology comes back in. Where will the data live? What will the screens look like, and which classes sit behind them to handle a button press? On what computers and networks will the software run? Which parts will we write ourselves? Design does not start from a blank page. It evolves the models you already built. Analysis classes become problem domain classes, then gain companions: a screen class, a storage class, a messaging class. And the use cases never stop mattering, because they remain the test of whether the design is complete. Before we evolve anything, though, we have to make sure the starting point is sound.
TRANSITION: Push.

### Scene 4  ·  03:16 to 04:08  ·  53 sec  ·  ~127 words
VISUAL: [slide] A single sentence builds on screen: "raise the odds of delivering the required functions, at a cost the organization can afford, in a form people can still change." Under it, three tags: required, affordable, changeable.
MOTION: The sentence builds in on "raise the odds"; the three tags appear one by one on "affordable" and "changeable".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None beyond spelling "maintainable".
NARRATION: Why draw design models at all? The honest answer is risk. A design model exists to raise the odds that the finished system does what the requirements say, at a price the organization can afford, and in a shape that people can still change two years from now. The third part is the one students forget. A system that works on launch day and cannot be modified is a failure that arrives later. The sponsor at Pulse Fitness does not just want bookings to work. She wants the fifth studio, Northside, to open without a rebuild. That is a maintainability requirement hiding inside a business plan, and coupling, cohesion and connascence are ways of measuring whether a design will bend or break when something like Northside arrives.
TRANSITION: Cut.

### Scene 5  ·  04:08 to 05:17  ·  69 sec  ·  ~167 words
VISUAL: [side-by-side] Four small model cards in a row, use case, activity, sequence and state machine, each showing the same sentence from the waitlist promotion in a slightly different wording: spot opened, spot freed, seat released, place available.
MOTION: The four cards appear left to right on "four models"; the differing words glow red on "four different words"; a single green word replaces them on "one name".
AVATAR: Picture-in-picture bottom-right, a little concerned.
CAPTION NOTES: Spell "fidelity". Spell "spotOpened" as one word with a capital O.
NARRATION: The first verification idea is fidelity. Fidelity asks whether your models tell the same story. Over the last three weeks you drew a use case model, a class model, an activity diagram, a sequence diagram and a state machine, at different times and sometimes by different people. Each is a different camera angle on the same requirements. Fidelity means taking one requirement and walking it through every model. Take the waitlist promotion. The use case says that when a seat opens, the first member in line is moved to Confirmed. Does the activity diagram show that? Does a sequence diagram show who notices the opening and who tells the booking? Does the Booking state machine have a Waitlisted to Confirmed transition fired by spotOpened? Does the class model have somewhere for the queue order to live? If one model says spot freed, another says seat released, and the state machine says spotOpened, nothing proves they mean the same event. Fidelity says: one name for one thing, everywhere.
TRANSITION: Dissolve.

### Scene 6  ·  05:17 to 06:22  ·  65 sec  ·  ~156 words
VISUAL: [slide] A five-row table builds: use case to activity or sequence, sequence to class, state machine to class, class to behavior, vocabulary. Each row has a question in the middle and a sample defect on the right.
MOTION: Rows appear one at a time on "five checks"; the sample defect on row two is highlighted on "a message with no operation"; a yellow tag reading "before design adds detail" slides in on "timing".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "balancing". Spell "holdSeat" as one word.
NARRATION: Balancing is the structured cousin of fidelity. Instead of following one requirement, you check that different kinds of model stay in step. Here are five practical checks. First, use case to activity or sequence: does every step the system performs show up as an action or a message? Second, sequence to class: does every message land on an operation of the receiving class, and is every lifeline an instance of a class you have drawn? A message called holdSeat sent to ClassSession is a defect if ClassSession has no such operation. Third, state machine to class: does each event that changes a state correspond to an operation or a message? Fourth, class to behavior: is every class and operation used by some behavior, and does every needed fact have a home? Fifth, vocabulary: are names identical everywhere? Do all of this before design adds detail, because every extra diagram multiplies the places an inconsistency can hide.
TRANSITION: Cut.

### Scene 7  ·  06:22 to 07:34  ·  72 sec  ·  ~174 words
VISUAL: [whiteboard] The Pulse Fitness whiteboard begins. A six-row audit table for Book a Class: use case step, activity, sequence, class model, finding. Four rows are marked consistent in green; two are marked gap in amber.
MOTION: Rows appear one by one on "row by row"; the membership row turns amber on "nobody can answer"; the notification row turns amber on "no class sends it".
AVATAR: Picture-in-picture bottom-right, concentrating.
CAPTION NOTES: Spell "isActive" with a capital A. Spell "requestBooking" and "checkCapacity" as one word each.
NARRATION: Let us run a small audit, and I will start the Pulse Fitness whiteboard. We take the Book a Class flow and lay the use case steps beside the draft activity diagram, the draft sequence diagram and the class model. Row one, the member selects a class. The sequence has requestBooking going to BookingService, and BookingService has that operation. Consistent. Row two, the system verifies the membership is active. The activity diagram has a verify action and a decision. The sequence has a message that BookingService sends to itself. But when we look at the class model, Membership can activate, freeze, cancel and renew, and it has no operation that answers the question, is this membership active? Nobody can answer. That is a gap. Rows three, four and five, creating the booking, checking capacity and waitlisting, match the Booking state machine, so they pass. Row six, the system sends a confirmation. The activity diagram has the action and the sequence has a notify message. But no class in the eleven class model sends it.
TRANSITION: Cut.

### Scene 8  ·  07:34 to 08:44  ·  70 sec  ·  ~170 words
VISUAL: [side-by-side] Left, the membership gap repaired: a Membership lifeline now receives isActive, drawn as a message from BookingService. Right, the notification gap: a dashed box labeled NotificationGateway placed outside the domain classes.
MOTION: The new message arrow draws in on "a message to a Membership lifeline"; the dashed box appears on "not a domain class"; a small label "technical service" attaches on "technical service".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Spell "NotificationGateway" and "Membership". Expand "isActive" as is active.
NARRATION: Two gaps, two different repairs. For the membership gap, add an operation, isActive, to Membership, and turn that self message into a message to a Membership lifeline. Notice a bonus. Two use cases need that check, Book a Class and Schedule a Personal Training Session, which is why it was an include relationship back in week five. Now it has a single home. The notification gap is subtler. Your first instinct might be to add a Notification class to the domain model. But think about what sending a confirmation really is. It is a technical service. Whether the message goes out by email or by push is a decision about the environment, not a fact about the gym business. So the repair is not a new domain class. It is a design class, a NotificationGateway, which will live in a later layer. The lesson is that a verification gap does not always mean the analysis was wrong. Sometimes it is the first sign that design is about to add something.
TRANSITION: Cut.

### Scene 9  ·  08:44 to 09:03  ·  19 sec  ·  ~45 words
VISUAL: [slide] Recap card: "Design evolves analysis. Fidelity: one story, one vocabulary. Balancing: messages to operations, events to transitions. Verify before adding detail."
MOTION: Four lines build in on "fidelity" and "balancing"; a check mark lands on "before adding detail".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Quick recap. Design evolves your analysis models; it does not replace them. Fidelity checks that the models tell one story with one vocabulary. Balancing checks that structure and behavior match, message by message and event by event. And you do it before design adds detail.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 4 [content]: Factoring, abstraction, refinement and partitions
### Scene 10  ·  09:03 to 10:11  ·  68 sec  ·  ~165 words
VISUAL: [side-by-side] Left, a use case card with two use cases both containing the same step "verify active membership". Right, the same step lifted out into its own box with arrows from both.
MOTION: The repeated step highlights in both cards on "the same step twice"; it lifts out and slides to the right on "factored out"; the two arrows draw in on "both use it".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "factoring". Spell "include" in lowercase when referring to the relationship.
NARRATION: Now we reshape the models, and the first move has a name, factoring. Factoring means taking part of a model and giving it a unit of its own. The part you lift out can be a class or a method. The trigger is repetition. You are reviewing a set of classes and notice that they carry the same attributes and the same operations. That repetition is a message from the model: the shared part wants a name and a home. Or you notice that three operations contain the same four steps, and those steps want to be a method. You have already done this once at the requirements level. In week five, Verify Active Membership appeared inside both Book a Class and Schedule a Personal Training Session, so you pulled it out and connected it with an include. That was factoring. In design the same instinct produces a single isActive operation that both callers use. One definition, one place to fix, one thing to test.
TRANSITION: Cut.

### Scene 11  ·  10:11 to 11:17  ·  66 sec  ·  ~159 words
VISUAL: [diagram-build] The diagram w08a-factoring.svg builds: left panel with Instructor and PersonalTrainer each repeating four attributes, then the right panel with StaffMember on top and two generalization arrows.
MOTION: The left classes appear on "the same four facts twice"; the four shared attributes lift to the right on "factored into"; the hollow-triangle arrows draw in on "StaffMember".
AVATAR: Picture-in-picture bottom-right, clear and unhurried.
CAPTION NOTES: Spell "StaffMember", "Instructor", "PersonalTrainer", "contactInfo" and "employmentType" exactly.
NARRATION: Here is factoring in the Pulse Fitness class model. On the left, Instructor and PersonalTrainer each carry the same four facts: a staff identifier, a name, contact information and an employment type. Each then adds one fact of its own, certifications for instructors, an hourly rate for trainers, and one operation of its own. On the right, the four shared attributes have been factored into a StaffMember class, and the two original classes point to it with hollow triangle arrows and keep only what is theirs. Why is this better? Imagine the owner decides contact information needs a second phone number. On the left you must remember to change two classes, and if you fix one and forget the other, they drift apart, and a report that works for trainers fails for instructors. On the right there is one change in one place. That is the practical payoff of factoring: fewer places for the same fact to be wrong.
TRANSITION: Cut.

### Scene 12  ·  11:17 to 12:25  ·  68 sec  ·  ~165 words
VISUAL: [slide] A vertical ladder: at the top a box "Employee", below it two boxes "Secretary" and "Accountant". An up arrow on the left labeled abstraction, a down arrow on the right labeled refinement.
MOTION: The two lower boxes appear first on "secretary and accountant"; the up arrow draws on "abstraction"; the down arrow draws on "refinement".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "abstraction" and "refinement".
NARRATION: Two ideas travel with factoring, and they are two directions of the same move. Abstraction goes up. You look at several specific things, notice they share a nature, and name the higher idea. The textbook example is an employee. Look at a secretary, an accountant, and a few other jobs, and you realize each is a kind of employee, so you abstract the general idea. Refinement goes down. You start with the general idea and ask what specific kinds exist. You hold the concept employee and refine it into secretary and accountant. Which direction you travel depends only on where you started. In the Pulse model, if you began with Instructor and PersonalTrainer and noticed the shared facts, you abstracted StaffMember. If you began with StaffMember and asked what kinds of staff the gym has, you refined it into the two. Same finished diagram, different route. Good analysts do both all the time, and it is one reason a class model improves with each pass.
TRANSITION: Cut.

### Scene 13  ·  12:25 to 13:33  ·  67 sec  ·  ~163 words
VISUAL: [side-by-side] Left, a green card "Real is-a": every PersonalTrainer can stand in anywhere a StaffMember is expected. Right, a red card "Only shares names": a MaintenanceRecord with a triangle to Equipment, crossed out.
MOTION: The green card builds on "substitute"; the red card builds on "shares a name"; a small stack of tiny boxes and arrows grows beside it on "layers of indirection".
AVATAR: Picture-in-picture bottom-right, a cautionary tone.
CAPTION NOTES: Spell "substitutability" if it appears on screen. Spell "MaintenanceRecord".
NARRATION: Two cautions before you factor everything in sight. First, the triangle is a claim. It says every instructor really is a staff member, and could be used anywhere a staff member is expected. That is the is-a and substitutability test from lecture six B. Two classes sharing attribute names is not enough. A MaintenanceRecord and an Equipment item might both have a name and a date, but a record is not a kind of treadmill, and no triangle can honestly join them. Second, factoring has a price. Every piece you extract adds a name for people to learn and a hop for them to follow when they read the code. A design with dozens of tiny classes and layers of indirection can be as hard to maintain as one with giant tangled classes. So the guidance is modest. Factor when the repetition is real and the extracted piece has a clear name. If you cannot name it, you have probably not found it.
TRANSITION: Cut.

### Scene 14  ·  13:33 to 14:43  ·  71 sec  ·  ~171 words
VISUAL: [diagram-build] A condensed sequence diagram for Book a Class with lifelines Member, BookingService, Membership, ClassSession and Booking. A dotted outline appears around all the lifelines and is labeled collaboration.
MOTION: The lifelines appear one by one on "who takes part"; the dotted outline draws around them on "collaboration"; a second smaller outline for Cancel a Booking overlaps it on "merge".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "collaboration" and "partition".
NARRATION: Now scale. A real system has dozens of classes, and no one holds them all in their head. Design divides them, and the dividing begins with a collaboration. A collaboration is the group of classes that work together to carry out one use case. You can read it straight off a sequence diagram: the lifelines are the participants. Book a Class has one: Member, BookingService, Membership, ClassSession and Booking. Cancel a Booking has another, which overlaps the first, because a Booking and a ClassSession take part in both. Now merge the collaborations of every use case, and the result is a tangle too big to understand or to hand to one team. That is when you split it into partitions. A partition is a group of classes that belong together. In object oriented design it plays the role a subsystem played in older methods, a part of a larger system that can be described, built and tested as a unit. The question partitioning answers is simple: which classes should stay together?
TRANSITION: Cut.

### Scene 15  ·  14:43 to 15:49  ·  65 sec  ·  ~158 words
VISUAL: [whiteboard] The Pulse whiteboard shows the eleven classes grouped into four labeled regions: Scheduling and booking, Membership, Staff and training, Equipment, each with a short list.
MOTION: The four regions appear in turn on "four partitions"; the classes drop into them on "belong together"; the Studio class gets a question mark on "shared".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Spell "ClassSession", "PersonalTrainingSession", "MaintenanceRecord".
NARRATION: Back to the whiteboard. Here is one reasonable partitioning of the eleven Pulse Fitness classes. Scheduling and booking holds ClassSession, Booking and Studio, because they collaborate in Book a Class, Cancel a Booking and the waitlist. Membership holds Member and Membership, the classes that answer who may book and on what terms. Staff and training holds StaffMember, Instructor, PersonalTrainer and PersonalTrainingSession, which together cover who teaches and who coaches one to one. Equipment holds Equipment and MaintenanceRecord, the classes behind logging an issue and the equipment reports. Is this the only right answer? No. Studio could reasonably sit on its own, since both classes and equipment refer to it. And that tells you something. When one class is wanted by two partitions, either put it in the partition that uses it most or give it a partition of its own, and write down the choice. Partitioning is a design decision, and design decisions deserve a sentence of reasoning.
TRANSITION: Cut.

### Scene 16  ·  15:49 to 16:50  ·  62 sec  ·  ~149 words
VISUAL: [chart] A simple tally graphic over the nine associations of the Pulse class model: five bars inside a partition in green, four crossing lines in amber, each crossing line labeled.
MOTION: The five green bars grow on "five stay inside"; the four amber bars grow on "four cross"; a warning label appears on a thicker amber bar on "many lines or many messages".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Member to Booking", "Instructor to ClassSession", "Studio to Equipment", "Member to PersonalTrainingSession".
NARRATION: How do you tell whether a boundary is good? Count the lines that cross it. The Pulse class model has nine associations. With the four partitions I just drew, five of them stay inside a partition: Member to Membership, ClassSession to Booking, Studio to ClassSession, Equipment to MaintenanceRecord, and PersonalTrainer to PersonalTrainingSession. Four cross a boundary: Member to Booking, Instructor to ClassSession, Studio to Equipment, and Member to PersonalTrainingSession. Those four crossing lines are not a flaw. Partitions have to talk, and each crossing line is an interface that deserves a name, a clear purpose and a short list of messages. They are where design effort goes next. The warning sign is different: a boundary crossed by many lines, or by many messages along a single line. That suggests the cut was in the wrong place, and two partitions are really one. Few, well named crossings is the target.
TRANSITION: Cut.

### Scene 17  ·  16:50 to 17:12  ·  22 sec  ·  ~53 words
VISUAL: [slide] Recap card: "Factoring: lift out shared parts. Abstraction up, refinement down. Triangle means is-a. Collaboration, then partition. Few crossing lines."
MOTION: Lines build in on "abstraction up" and "refinement down"; a count of crossing lines highlights on "few crossing lines".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. Factoring lifts shared parts into one place. Abstraction builds up to a general idea, refinement splits down into kinds, and the triangle is only honest for a true is-a. A collaboration is the set of classes behind a use case, and partitions group them, with few well named lines crossing between groups.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 5 [pause]: Pause and try: refine the staff classes
### Scene 18  ·  17:12 to 19:43  ·  151 sec  ·  ~75 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card with two lines to answer, a small StaffMember box, and a countdown ring.
MOTION: The question appears on "pause the video"; the countdown ring fills over the pause on "two minutes".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "FrontDeskAssociate" and "EquipmentCoordinator" as single words.
NARRATION: Pause the video and try this. Suppose Pulse Fitness wants to model two more kinds of staff, a FrontDeskAssociate and an EquipmentCoordinator, both with the same four staff facts, plus a shift pattern for one and an assigned studio for the other. These roles are hypothetical, just for this exercise. Where would you draw them, is that abstraction or refinement, and what one test would you run before drawing the triangle? You have two minutes.
PAUSE: 120
QUESTION: Pulse Fitness wants to model two more kinds of staff, a FrontDeskAssociate with a shift pattern and an EquipmentCoordinator with an assigned studio. Both also need the four staff facts already in StaffMember. These roles are hypothetical. Where do you draw them, is this abstraction or refinement, and what one test do you run before drawing the triangles?
REVEAL: Draw both as subclasses of the existing StaffMember with hollow-triangle arrows, each keeping only its own attribute. Because the general idea already exists and you are adding specific kinds beneath it, this is refinement. Before drawing each triangle, run the is-a and substitutability test: is every FrontDeskAssociate a StaffMember, and could one be used wherever a StaffMember is expected? If yes, the generalization is justified. Do not copy the four shared attributes into the new classes.
TRANSITION: Dissolve.

## SEGMENT 6 [content]: The five layers and the package diagram
### Scene 19  ·  19:43 to 20:50  ·  67 sec  ·  ~162 words
VISUAL: [side-by-side] Left, the pause answer: StaffMember with two new subclasses, each triangle labeled "is-a?" with a green check. Right, a blank architecture sketch with the heading "What analysis left out".
MOTION: The check marks appear on "is-a test"; the right sketch fades in on "left out"; four empty dashed boxes appear on "screens, storage, networks and services".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Spell "FrontDeskAssociate", "EquipmentCoordinator" and "refinement".
NARRATION: Here is the answer to the pause. Both new roles hang beneath the existing StaffMember with hollow triangles, each keeping only its own attribute, a shift pattern or an assigned studio. Because the general idea already existed and you were adding specific kinds under it, that is refinement. And the test you run before each triangle is is-a and substitutability. Is every front desk associate a staff member, usable wherever a staff member is expected? If so, the triangle is justified. If you copied the four shared attributes into the new classes, you undid the factoring. Now let us move to the second big design move, because there is something every analysis model leaves out. Analysis models describe the business. They never say where the data is stored, what the screens look like, or what machines the software runs on. To evolve an analysis model into a design, we have to add that environment. The standard way to add it is layering.
TRANSITION: Cut.

### Scene 20  ·  20:50 to 21:58  ·  68 sec  ·  ~164 words
VISUAL: [slide] A stack of five horizontal bands being built from the bottom: Foundation, then Problem domain, with the other three bands greyed out above. Each band has two or three Pulse class names.
MOTION: The Foundation band rises on "foundation"; the Problem domain band rises on "problem domain"; class chips slide into the domain band on "Member, Booking and ClassSession".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "foundation", "problem domain". Spell "DateTime" as one word.
NARRATION: A layer is one element of the architecture, holding the classes that deal with one concern. There are five. The first is the foundation layer. These are the classes any object oriented application needs just to exist: the basic types such as integers, strings and characters, the container classes such as lists, sets, stacks and queues, and common value classes such as dates, money and time. For Pulse Fitness, that is Date and DateTime for class start times, Money for tier prices, and a Queue to hold the waitlist order. You rarely design these, because the language and its libraries supply them. The second is the problem domain layer. This is where the business lives. It holds the classes that realize the functional requirements, carried over from analysis and refined during design: Member, Membership, Booking, ClassSession, Studio, Equipment and the rest. When a business rule changes, say the waitlist order becomes first come, first served with Elite priority, this is the layer that changes.
TRANSITION: Cut.

### Scene 21  ·  21:58 to 23:07  ·  68 sec  ·  ~165 words
VISUAL: [slide] The stack grows two more bands: Data management with three repository chips, and Human-computer interaction with three screen chips. A side column titled "changes when" lists a different trigger for each band.
MOTION: The data management band appears on "data management"; a small disk icon pulses on "survive after the program stops"; the human-computer interaction band appears on "windows, buttons and lists".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Expand HCI as human-computer interaction on first use. Spell "BookingRepository", "MemberApp", "FrontDeskConsole".
NARRATION: Third, the data management layer. Objects in memory vanish when the program stops, so some classes exist to store and retrieve them. At Pulse Fitness these might be BookingRepository, MemberRepository and EquipmentRepository. They know how to save a Booking and find all the bookings for a class session. Their trigger for change is a new storage approach, for example moving to a different database. Fourth, the human-computer interaction layer, written HCI. This holds the classes for how people use the system: windows, buttons, text fields, lists and menus. At Pulse Fitness, that is MemberApp, FrontDeskConsole and a manager dashboard. They change when users want to see or do something differently, and in a gym with part time front desk staff who turn over quickly, that will be often. Notice that each layer has a different reason to change. That is the whole point. If a redesign of the member app forces a change to how bookings are stored, your layers are not doing their job.
TRANSITION: Cut.

### Scene 22  ·  23:07 to 24:10  ·  63 sec  ·  ~153 words
VISUAL: [side-by-side] Left, a front desk tablet icon with a broken Wi-Fi symbol and a clock reading thirty seconds. Right, a small box LocalCache holding today's roster, with an arrow back to the tablet.
MOTION: The Wi-Fi symbol breaks on "cannot reach the server"; the LocalCache box appears on "hold today's roster"; the fifth band rises under the label on "physical architecture".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "NotificationGateway", "PaymentGatewayClient", "LocalCache".
NARRATION: Fifth, the physical architecture layer. This layer ties the software to real computers, operating systems and networks, including the links to outside services. For Pulse Fitness it holds a NotificationGateway that sends email and push messages, a PaymentGatewayClient that talks to the payment provider, and a LocalCache. Why a cache? The case packet says Wi-Fi exists in the studios but was not built for a business critical system. Picture a front desk tablet that cannot reach the server for thirty seconds while a line of members waits. If the tablet holds today's roster locally, check in can continue, and the cache catches up when the connection returns. That is a design answer to a physical constraint, and it belongs in this layer, not in the Booking class. Notice also that the notification gap from our audit lands here. The confirmation message was never a business fact. It is a service the environment provides.
TRANSITION: Cut.

### Scene 23  ·  24:10 to 25:15  ·  65 sec  ·  ~157 words
VISUAL: [diagram-build] The diagram w08a-pulse-layers.svg builds in order: Foundation at the bottom, Problem domain above it, then the three outer packages across the top, then the dashed dependency arrows.
MOTION: The folder tabs appear on "package"; the three outer packages slide in on "across the top"; the dashed arrows draw in on "depends on".
AVATAR: Picture-in-picture bottom-right, clear.
CAPTION NOTES: Say "package diagram". Spell all class names exactly as on screen.
NARRATION: To record layers we draw a package diagram. A package is drawn as a folder shape, a box with a small tab, and it groups model elements. The only relationship you really need is the dependency, a dashed arrow. An arrow from package A to package B means A depends on B. If B changes, A may have to change. On the figure you can see the five Pulse Fitness layers as packages, each listing a few classes. Along the top are the three layers that deal with technology: human computer interaction, physical architecture and data management. Below them, the problem domain package lists all eleven analysis classes. At the bottom, foundation. Each top package has a dashed arrow down to the problem domain. And the problem domain has an arrow down to the foundation. The diagram also says every layer depends on the foundation, and those arrows are left out only so the picture stays readable.
TRANSITION: Cut.

### Scene 24  ·  25:15 to 26:27  ·  72 sec  ·  ~174 words
VISUAL: [flow-animation] A red Booking class is shown containing a line of database query code; a Database change token flies in from the right and hits the Booking class, which cracks. Then the corrected picture: the token hits the Data management package and stops.
MOTION: The query line appears inside Booking on "database query code"; the change token flies in and the Booking cracks on "a new database"; the corrected picture slides in on "points toward the domain".
AVATAR: Picture-in-picture bottom-right, a cautionary tone.
CAPTION NOTES: Say "S Q L" if SQL appears on screen: expand as structured query language.
NARRATION: Now read the arrow directions, because they carry the central rule of layering. The problem domain is the heart of the system, and the technology layers point toward it. The domain does not point back out at them. Imagine the opposite. Suppose your Booking class contained database query code. Then when Pulse Fitness moves to a different database, the change reaches into the business rules, and a bug in the storage code can break the waitlist. Keep the arrows pointing at the domain, and a new database changes only the data management package, a new app changes only human computer interaction, and a new payment provider changes only physical architecture. The business rules, which change for business reasons, are protected from the parts that change for technical reasons. A fair warning: many textbooks draw layers as a top to bottom stack where the domain calls a data layer below it. Both pictures are used. What they share is that the number and direction of dependencies are decisions, and you review them on the diagram.
TRANSITION: Cut.

### Scene 25  ·  26:27 to 26:46  ·  19 sec  ·  ~45 words
VISUAL: [slide] Recap card: "Five layers: foundation, problem domain, data management, HCI, physical architecture. Package diagram: dashed arrow means depends on. Arrows point toward the domain."
MOTION: Five layer names build in on "five layers"; an arrow sweeps toward the domain on "toward the domain".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. Five layers, each with its own reason to change: foundation, problem domain, data management, human computer interaction and physical architecture. A package diagram shows them with dashed arrows that mean depends on. And the arrows point toward the problem domain, never out of it.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 7 [content]: Coupling and cohesion
### Scene 26  ·  26:46 to 27:48  ·  62 sec  ·  ~151 words
VISUAL: [side-by-side] Left, a graph of boxes with many tangled arrows labeled "high coupling". Right, a single box with neat compartments labeled "high cohesion". Between them a two-row table: coupling, between modules, low is the goal; cohesion, inside a module, high is the goal.
MOTION: The tangled graph appears on "between modules"; the tidy box appears on "inside one module"; the table rows build on "low" and "high".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "coupling" and "cohesion".
NARRATION: Layers tell you where classes go. Now we need ways to judge whether a design is good, and the two oldest measures are coupling and cohesion. They work as a pair. Coupling looks between modules. It is how strongly one module depends on others, so that a change in one forces a change in another. You want it low. Cohesion looks inside one module. It is how closely the parts of a method, class or hierarchy belong together and serve one purpose. You want it high. The symptoms are easy to remember. When coupling is wrong, a small change breaks code far away, which is exactly what happened in our Friday story. When cohesion is wrong, a class has many unrelated reasons to change, so every team that touches it collides with every other. The textbook breaks each one into kinds, and we will take them in turn, starting with coupling.
TRANSITION: Cut.

### Scene 27  ·  27:48 to 28:57  ·  69 sec  ·  ~167 words
VISUAL: [slide] A ladder from worst to best: content, common, control, stamp, data. The top two rungs are shown with Pulse examples: FrontDeskConsole editing Booking's status field, and a shared global current session.
MOTION: The ladder builds from the top on "tightest and worst"; the first example appears on "edits a Booking's status field"; the second appears on "one shared variable".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "interaction coupling". Spell "checkIn" with capital I. Say "content", "common", "control", "stamp" and "data".
NARRATION: The first kind is interaction coupling, which is about messages passing between objects and methods. A classic ranking runs from tightest and worst to loosest and best, and the exact names differ a little between sources, so check your edition of the textbook. At the very bottom of quality is content coupling. One module reaches into the internals of another. If the front desk console edits a Booking's status field directly instead of calling checkIn, that is content coupling, and the Booking can no longer protect its own rules. Next is common coupling. Several modules share a global data area, say one shared variable named current session that many routines read and write. Now any of them can change what the others see, and no one can tell who did it. Third is control coupling. The caller passes a flag that decides what the callee does, like bookClass with a text argument that says waitlist. The caller now needs to know how the callee is organized inside.
TRANSITION: Cut.

### Scene 28  ·  28:57 to 30:02  ·  65 sec  ·  ~157 words
VISUAL: [side-by-side] Left, two method calls: "sendReminder with a whole Member object" labeled stamp, and "sendReminder with an email address" labeled data. Right, a train of dots "member.getMembership().getTier().getPriceList()" with each dot circled.
MOTION: The stamp call is highlighted on "a whole Member"; the data call turns green on "only what is needed"; each dot in the chain lights up one by one on "every link in that chain".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "getMembership", "getTier", "getPriceList".
NARRATION: Fourth is stamp coupling. You pass a whole structure when the receiver needs only a piece. Handing an entire Member object to a routine that only needs the email address means that routine now depends on how Member is built. If Member is reorganized, the reminder code breaks for no good reason. Best is data coupling. Only the simple values required are passed. A call like bookClass with a member id and a session id is data coupling. It carries exactly what the receiver needs and nothing about how anyone is built inside. A related habit keeps interaction coupling low. Avoid long chains such as member dot get membership dot get tier dot get price list. Each link in the chain is something the caller now depends on, and a change anywhere along it breaks the caller. The rule of thumb is to ask the nearest object for what you need and let it do the walking.
TRANSITION: Cut.

### Scene 29  ·  30:02 to 31:08  ·  66 sec  ·  ~159 words
VISUAL: [diagram-build] A StaffMember class at the top with Instructor and PersonalTrainer below. A change token lands on StaffMember and both subclasses light up amber. Then a deep chain of five stacked subclasses with the token rippling all the way down.
MOTION: The token lands on "a change high in the hierarchy"; the two subclasses light up on "expected"; the deep chain appears and lights from the top on "deep hierarchies".
AVATAR: Picture-in-picture bottom-right, a cautionary tone.
CAPTION NOTES: Spell "inheritance coupling".
NARRATION: The second kind is inheritance coupling, about how tightly the classes in a hierarchy are bound to each other. A subclass depends on its superclass, so a change high in the hierarchy reaches everything below it. If you add a field to StaffMember, Instructor and PersonalTrainer both feel it. That is expected, because they really are staff members. Trouble appears in three places. First, deep hierarchies, where a change at the top ripples through many levels and nobody can say what the subclasses at the bottom still inherit. Second, subclasses that override inherited behavior to do something the superclass would never expect, which breaks substitutability. Third, inheritance used merely to reuse some code, when the new class is not a kind of the old one. When a class wants another class's code but is not a kind of it, use an association instead of inheritance. Keep hierarchies shallow, and let subclasses add to the parent rather than undo it.
TRANSITION: Cut.

### Scene 30  ·  31:08 to 32:19  ·  71 sec  ·  ~172 words
VISUAL: [side-by-side] Left, a method processBooking with four colored blocks inside: validate, charge, save, email. Right, four small methods each with one block, connected by a single coordinator.
MOTION: The four blocks light up one at a time on "four jobs"; the method splits into four on "one task"; a green check lands on each on "easy to name and test".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "processBooking". Spell "method cohesion".
NARRATION: Now cohesion, which the textbook describes at three levels. The first is method cohesion, which is about one operation. A good method does one job. It is easy to name, test and reuse. Look at a method called processBooking that validates the membership, charges the card, writes the record and sends the email. That is four jobs wearing one name. When the payment rules change, you open this method. When the email wording changes, you open the same method. And you cannot test the charge without also sending the email. The usual ladder for method cohesion runs from the best, where all the code serves one function, down through code grouped because it uses the same data or because the steps feed one another, to the worst, where code is grouped only because it runs at the same moment, falls in the same general category or has no reason at all. Aim for the top. If you cannot name a method with one verb and one noun, it probably does too much.
TRANSITION: Cut.

### Scene 31  ·  32:19 to 33:26  ·  67 sec  ·  ~161 words
VISUAL: [slide] Two class boxes. BookingManager with confirm, waitlist, emailReceipt, printReceipt, tagged "unrelated subject matter". Equipment with beltLength and cadenceSensor, both mostly blank, tagged "several kinds in one class".
MOTION: The BookingManager box appears on "also formats and prints receipts"; the Equipment box appears on "blank for everything else"; a hollow-triangle sketch splits Equipment into Treadmill and Bike on "wants subclasses".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "BookingManager", "beltLength" and "cadenceSensor".
NARRATION: The second level is class cohesion, which asks whether the attributes and operations of one class belong together. The textbook names three kinds of mixing: mixed role, mixed domain and mixed instance. In plain terms, a class can carry concerns that belong to other classes' roles, it can mix unrelated subject matter, or it can be several kinds of thing lumped into one. A BookingManager that confirms bookings and also formats and prints receipts is the second kind, two subjects in one box. An Equipment class with a belt length for treadmills and a cadence sensor for exercise bikes, left blank for everything else, is the third kind. It is really several kinds of equipment, and it wants subclasses. The symptom you will see is the same each time. The class has several unrelated reasons to change, and its attributes cluster into groups that never meet. Hold that picture, because in a few minutes we will put a number on it.
TRANSITION: Cut.

### Scene 32  ·  33:26 to 34:31  ·  65 sec  ·  ~158 words
VISUAL: [side-by-side] Left, three membership subclasses BasicMembership, PremiumMembership, EliteMembership, each differing only in a price, crossed out. Right, one Membership class with a tier attribute and a price lookup.
MOTION: The three subclasses appear and are crossed out on "a poor hierarchy"; the single Membership class appears on "does the same job with less machinery"; a table with two rows, coupling and cohesion, fades in on "neither is a goal on its own".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "generalization and specialization cohesion".
NARRATION: The third level is generalization and specialization cohesion, which asks whether a hierarchy makes sense. Every subclass should be a true kind of its superclass, and the levels should reflect real distinctions. Consider a hierarchy with BasicMembership, PremiumMembership and EliteMembership as three classes that differ only in a tier name and a price. That is a poor hierarchy, because a tier attribute on one Membership class does the same job with less machinery. Save inheritance for kinds that differ in behavior, like Instructor and PersonalTrainer. Now a note about how these ideas fit together. They reinforce each other. Splitting a mixed purpose class raises cohesion, and it usually lowers coupling too, because each new class needs fewer outside connections. But the two measures are not goals on their own. Merge everything into one giant class and the coupling between classes drops to zero, while cohesion collapses. You want low coupling between modules and high cohesion inside each, together.
TRANSITION: Cut.

### Scene 33  ·  34:31 to 34:51  ·  20 sec  ·  ~49 words
VISUAL: [slide] Recap card: "Coupling between modules: low. Interaction ladder: content, common, control, stamp, data. Inheritance coupling. Cohesion inside: method, class, hierarchy."
MOTION: The ladder appears on "content to data"; three cohesion labels build in on "method, class, hierarchy".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. Coupling is how strongly modules depend on each other, and you want it low. Interaction coupling runs from content down to data, and inheritance coupling follows the hierarchy. Cohesion is how well things belong together inside a method, a class or a hierarchy, and you want it high.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 8 [content]: Connascence and measuring a design
### Scene 34  ·  34:51 to 36:02  ·  71 sec  ·  ~171 words
VISUAL: [slide] The Friday story returns: three red alerts around a single status code, "3". Then the definition builds on screen: "Two components are connascent if a change to one requires a change to the other to preserve correctness." Below it three labels: strength, locality, degree.
MOTION: The status code 3 pulses on "agreed on the same code"; the definition builds in on "requires a change to the other"; the three labels slide in on "strength, locality and degree".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "connascence" with the stress on the second syllable if captions need a hint: con-NAY-sence. Say "Page-Jones".
NARRATION: Back to the Friday story. Three things broke because a screen, a report and a message routine had all agreed that a particular code means Waitlisted. There is a word for that kind of agreement, connascence. The textbook definition, which comes from Meilir Page-Jones, is this: two components are connascent if a change to one requires a change to the other in order to preserve the correctness of the system. It does not matter whether the components are two lines in one method or two services in two companies. What makes the idea useful is that it lets you compare dependencies, using three properties. Strength is how hard the dependency is to find and to change. Locality is how close together the connected components are. Degree is how many components are involved. The rule of thumb that falls out is simple: stronger forms stretched across larger distances are worse. A design gets healthier when you weaken a strong form, pull the connected parts closer, or shrink the number of parts involved.
TRANSITION: Cut.

### Scene 35  ·  36:02 to 37:13  ·  71 sec  ·  ~171 words
VISUAL: [slide] A table of the five static forms with a Pulse example in each row: name, type, meaning, position, algorithm. A small tag on the right reads "visible in the code".
MOTION: Rows appear one at a time on "name", "type" and "meaning"; the position row shows a six-argument call on "six arguments"; the algorithm row shows two boxes with the same formula on "same algorithm".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "cancelBooking", "bookClass", "ReportingService", "BookingService".
NARRATION: Connascence comes in forms, and the first group is static, meaning you can find it by reading the code. Connascence of name is the weakest. Components agree on what something is called. Everyone who calls cancelBooking breaks if you rename it, but a tool can find every caller and rename them all at once. Connascence of type is agreement on the type of something, such as member ids being text in one service and numbers in another. Connascence of meaning is agreement on what particular values mean. The status code three meaning Waitlisted is the classic example, and it is the one that bit us on Friday. Connascence of position is agreement on the order of values. A bookClass call that takes six arguments of similar types in a fixed order will happily accept them swapped. And connascence of algorithm means two components must use the same algorithm, for example ReportingService and BookingService both having to compute the waitlist order the same way, or the report will quietly disagree with reality.
TRANSITION: Cut.

### Scene 36  ·  37:13 to 38:19  ·  67 sec  ·  ~161 words
VISUAL: [flow-animation] A timeline with three Pulse flows: checkCapacity then confirm in a strict order; a payment charge racing a timeout clock; two modules each holding their own copy of a booking limit, one box turning red when only one copy is updated.
MOTION: The two calls snap into order on "in exactly that order"; the timeout clock sweeps on "before the session times out"; the second copy of the limit turns red on "two copies".
AVATAR: Picture-in-picture bottom-right, a little concerned.
CAPTION NOTES: Spell "checkCapacity" and "confirm". Spell "ClassSession".
NARRATION: The second group is dynamic. These forms show up only when the program runs, which makes them harder to spot and generally stronger. Connascence of execution order means operations must happen in a particular order. At Pulse, checkCapacity must run before confirm, in exactly that order, or you overfill a class. Connascence of timing means something depends on when it runs. A payment charge must finish before the payment gateway's session times out. Connascence of value means several values must change together. If two modules each keep their own copy of the monthly booking limit, someone updating one copy has silently broken the other. And connascence of identity means components must refer to the very same object. If two modules must hold the same ClassSession object, not two equal looking copies, then a copy is a bug. Notice the pattern. None of these is visible in a function signature, and each can sit quiet for months before a change finds it.
TRANSITION: Cut.

### Scene 37  ·  38:19 to 39:27  ·  68 sec  ·  ~164 words
VISUAL: [diagram-build] The diagram w08a-connascence-grid.svg builds: the nine cells appear row by row, weak, then middle, then strong, with the colors going from green toward red as the distance grows.
MOTION: The weak row fills green on "weak forms are fine"; the middle row shifts toward red on "across packages"; three arrows labeled with the repairs draw on "turn meaning into name".
AVATAR: Picture-in-picture bottom-right, clear.
CAPTION NOTES: Spell "enumeration". Say "connascence of meaning becomes connascence of name".
NARRATION: The grid on the screen puts strength against distance. Weak forms are fine at any distance, because a named, typed interface is exactly how modules ought to talk. Middle strength forms are acceptable inside one class and a warning across classes. Across packages or teams they are a problem. Strong forms deserve containment even inside a single class, and beyond it, you should refactor now. And look at what the repairs really are. Replace the bare code three with a named value called Waitlisted in a shared enumeration, and connascence of meaning becomes connascence of name. Replace six positional arguments with one request object whose fields have names, and position becomes name. Keep one copy of the booking limit in a single place and ask for it, and connascence of value disappears. None of these removes the dependency. Each makes it weaker, easier to find and cheaper to change. That is what good design usually means in practice: not no dependencies, but cheap ones.
TRANSITION: Cut.

### Scene 38  ·  39:27 to 40:33  ·  65 sec  ·  ~158 words
VISUAL: [slide] A three-step staircase labeled level zero, level one, level two, with a provisional tag and a bold amber note: "Verify against DWT".
MOTION: The staircase builds step by step on "level zero", "level one" and "level two"; the amber note pulses on "verify against the textbook".
AVATAR: Picture-in-picture bottom-right, candid and careful.
CAPTION NOTES: Spell "encapsulation". Show the on-screen note "Verify against DWT". Expand DWT as Dennis, Wixom and Tegarden.
NARRATION: Connascence also ties into encapsulation, hiding detail behind a boundary. The practical guidance, usually credited to Page-Jones, is to keep connascence low across boundaries and let it be high inside them. The textbook describes three levels of encapsulation, and I want to be careful here, because the wording of those levels circulates in garbled form. My reading is that level zero is what a single line of code gives you, since one statement hides the arithmetic it performs. Level one comes from gathering lines into callable routines such as methods. Level two comes from bundling methods and the attributes they use into a class. Treat that as provisional. Verify against the textbook, Dennis, Wixom and Tegarden, before you rely on the exact wording, and do the same for the ordering of the middle and strong forms in the table, which varies a little between authors. The definition of connascence, and strength, locality and degree, are on firm ground.
TRANSITION: Cut.

### Scene 39  ·  40:33 to 41:46  ·  73 sec  ·  ~176 words
VISUAL: [chart] The instability scale appears: a horizontal axis from zero to one with modules placed along it, MemberApp, FrontDeskConsole and ReportingService at one, BookingService at point six, MembershipService at point three three, BookingRepository, NotificationService and PaymentGateway at zero. Beneath it, the formula.
MOTION: The axis draws on "from zero to one"; the module boxes drop onto the axis on "efferent and afferent"; the formula builds on "divided by the sum".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "efferent" and "afferent". Say "C E" and "C A". Say "I equals C E divided by C A plus C E".
NARRATION: Connascence describes how each dependency behaves. A simpler measure just counts them, and Lab four asks you to program it. For one module, efferent coupling, written C E, counts the distinct modules it depends on, the outgoing arrows. Afferent coupling, written C A, counts the distinct modules that depend on it, the incoming arrows. Instability, I, equals C E divided by the sum of C A and C E, and runs from zero to one. At zero, the module depends on nothing and others depend on it, so it is stable: hard to change, because many modules would feel the change. At one, it depends on others and nothing depends on it, so it is unstable: easy to change, because nobody else is hurt. On the figure, BookingService has three arrows out and two in, so I equals three fifths, point six. MembershipService has one out and two in, so point three three. A module with no links at all has a zero denominator, so its instability is undefined, and your code must handle that case.
TRANSITION: Cut.

### Scene 40  ·  41:46 to 42:54  ·  68 sec  ·  ~165 words
VISUAL: [screen-recording] Screen recording of the coupling-ripple widget in its loose preset: BookingRepository selected, internal change, nothing red. Then interface change, two modules turn red. Then the tight preset, the same internal change, six modules turn red, with the table of Ce, Ca and instability visible below.
MOTION: The selection outlines BookingRepository on "pick a module"; two modules turn red on "change its interface"; six modules turn red on "tight preset".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Name the widget "coupling ripple". Spell "BookingRepository".
NARRATION: Let us watch the numbers matter, using the coupling ripple widget on the lecture page. It shows eight Pulse Fitness modules. You pick a module and a kind of change, and the modules that must change too turn red. I pick BookingRepository and make an internal change, only its implementation. Nothing turns red, because every dependent uses its public interface. Now I change its interface, a renamed operation, and its two dependents turn red. Next, the tight preset. Several modules now reach into the repository's internals. The screen reads the status column and interprets the codes itself. I make the same internal change as before, and this time six of the other seven modules light up. The graph hardly looks different. There are only a few more arrows. What changed is the strength of the connascence. Try the creep slider yourself, one shortcut at a time, and the button that puts an interface in front of a module. These are illustrative graphs, not measured data.
TRANSITION: Cut.

### Scene 41  ·  42:54 to 44:07  ·  73 sec  ·  ~176 words
VISUAL: [whiteboard] On the Pulse whiteboard, a BookingManager class with four methods and the attributes each uses. Lines join methods that share an attribute: two pairs joined, four pairs not. Beside it the arithmetic: Q two, P four, LCOM two.
MOTION: The two joined pairs light up on "share an attribute"; the four unjoined pairs fade on "share nothing"; the score appears on "lack of cohesion of methods".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Expand LCOM as lack of cohesion of methods. Spell "emailReceipt" and "printReceipt".
NARRATION: There is a matching measure for cohesion inside a class. One well known family is called lack of cohesion of methods, L C O M. The simple version we use in Lab four looks at every pair of methods and asks whether the two touch at least one attribute in common. Count the pairs that do, call that Q, and the pairs that share nothing, call that P. Then L C O M is P minus Q, floored at zero. Take our BookingManager. Confirm uses status and seats left. Waitlist uses status and waitlist position. Email receipt uses member email and receipt total. Print receipt uses receipt total and printer name. Of the six pairs, confirm and waitlist share status, and the two receipt methods share receipt total. The other four share nothing. So Q is two, P is four, and L C O M is two. The score points at the seam: split it, and each half scores zero. A score only flags a suspect. You still decide by asking what each class stands for.
TRANSITION: Cut.

### Scene 42  ·  44:07 to 44:36  ·  29 sec  ·  ~71 words
VISUAL: [slide] Recap card: "Connascence: change one, change the other. Strength, locality, degree. Static and dynamic forms. Instability: C E over C A plus C E. LCOM: pairs with no shared attribute minus pairs that share. Lab four."
MOTION: The three properties build in on "strength, locality and degree"; the formula appears on "instability"; a Lab 04 badge slides in on "lab four".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "lab four".
NARRATION: Recap. Connascence means a change to one component forces a change to another, judged by strength, locality and degree. Static forms are visible in code, dynamic forms appear at run time, and the fix is usually to weaken the form. Instability is C E over the sum of C A and C E. L C O M is pairs sharing nothing minus pairs that share. Lab four builds it in code.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 9 [pause]: Pause and try: compute the instability
### Scene 43  ·  44:36 to 47:00  ·  144 sec  ·  ~57 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A four-module graph: ClassBrowser to BookingService, ReportingService to BookingService and BookingRepository, BookingService to BookingRepository. A countdown ring.
MOTION: The four arrows draw one at a time on "four modules"; the countdown ring fills over the pause on "two minutes".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "ClassBrowser", "ReportingService", "BookingService", "BookingRepository". Say "C E" and "C A".
NARRATION: Pause the video and try this. Here are four Pulse Fitness modules. ClassBrowser depends on BookingService. ReportingService depends on BookingService and on BookingRepository. BookingService depends on BookingRepository. Compute C E, C A and instability for all four, then say whether any dependency points from a more stable module toward a less stable one. You have two minutes.
PAUSE: 120
QUESTION: ClassBrowser depends on BookingService. ReportingService depends on BookingService and BookingRepository. BookingService depends on BookingRepository. Compute Ce, Ca and instability I = Ce / (Ca + Ce) for all four modules. Does any dependency point from a more stable module toward a less stable one?
REVEAL: ClassBrowser: Ce 1, Ca 0, I 1.00. ReportingService: Ce 2, Ca 0, I 1.00. BookingService: Ce 1, Ca 2, I 0.33. BookingRepository: Ce 0, Ca 2, I 0.00. Every arrow points from higher instability to lower: ClassBrowser and ReportingService (1.00) to BookingService (0.33), BookingService (0.33) to BookingRepository (0.00), and ReportingService to BookingRepository. No dependency points toward a less stable module, so the direction is healthy.
TRANSITION: Dissolve.

## SEGMENT 10 [content]: Design strategies: custom, packaged and outsourced
### Scene 44  ·  47:00 to 48:09  ·  69 sec  ·  ~167 words
VISUAL: [whiteboard] The answer on the Pulse whiteboard: four modules with their C E, C A and I written beside each, and every arrow colored green. Then a new heading: "Where does the system come from?" with three boxes: build, buy, hire.
MOTION: The four values appear on "one, zero, one point zero"; the arrows turn green on "healthy"; the three boxes appear on "build, buy or hire".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Spell "custom in-house development". Say "point three three".
NARRATION: Here is the answer to the pause. ClassBrowser has one arrow out and none in, so instability one. ReportingService has two out and none in, also one. BookingService has one out and two in, so one third, point three three. BookingRepository has none out and two in, so zero. Every arrow runs from higher instability to lower, so the direction is healthy. Now to a different kind of dependency, one outside the code altogether. Before detailed design goes far, an organization decides where the system will come from. Build it, buy it, or hire someone to build it. The first is custom in house development: the organization writes the system from scratch with its own people. You get total control, a system that fits your processes exactly, and skills that grow inside the firm. You also take on all the risk, since it needs technical and business knowledge in house, long hours of effort and a capable project manager, and cost and schedule are hard to predict.
TRANSITION: Cut.

### Scene 45  ·  48:09 to 49:17  ·  68 sec  ·  ~164 words
VISUAL: [slide] A spectrum bar from "small tool" through "reusable component" to "enterprise system", with the label "packaged software". Below it two callouts: customization and workaround, each with a short Pulse example.
MOTION: The spectrum draws left to right on "small, single purpose tools"; the customization callout appears on "customization"; the workaround callout appears on "add-on".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Expand ERP as enterprise resource planning on first use. Spell "workaround".
NARRATION: The second answer is packaged software, written by a vendor for many customers and bought, licensed or subscribed to. Packages range from small single purpose tools and reusable components up to enterprise resource planning systems, called E R P, that cover a whole organization. Two ideas come with them. The first is customization. Most packages let you configure parts so that certain features behave your way. Changing settings the vendor provides is safe. Changing the vendor's own code is risky, because every later upgrade has to be reapplied around your changes, so the more you customize, the more of the package you now own. The second idea is the workaround. When the package cannot do something you need, a common answer is a small program you write yourself that plugs into the package through its interfaces. A workaround leaves the vendor's code alone, but you must keep it working as the package changes. Packaged software trades fit for speed and a lower starting cost.
TRANSITION: Cut.

### Scene 46  ·  49:17 to 50:17  ·  61 sec  ·  ~147 words
VISUAL: [side-by-side] Left, a new package box in the middle with three existing Pulse systems around it: ClassSpot, FitBill and the payment gateway, joined by dashed arrows. Right, a checklist: data conversion, interfaces, parallel running.
MOTION: The three existing systems appear on "ClassSpot, FitBill and the payment gateway"; the dashed arrows draw on "legacy integration"; the checklist builds on "data conversion".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "ClassSpot" and "FitBill".
NARRATION: The third idea with packages is legacy integration, and it is often the most underestimated part of buying software. A package rarely stands alone. It must exchange data with the systems you already have, which means converting old data and building interfaces. Pulse Fitness has three disconnected tools today: ClassSpot for booking, FitBill for membership billing, and paper for equipment, plus a payment gateway it must keep. Any packaged option has to be connected to all of that, and the existing bookings must survive the switch without a member losing a reservation. Notice how this looks through today's lens. Every interface you build is a dependency, and every shared meaning, like a status code or a member identifier, is connascence. So integration with a vendor's package is exactly the same design problem as inside your own code, with a longer distance and a counterpart you cannot edit.
TRANSITION: Cut.

### Scene 47  ·  50:17 to 51:28  ·  71 sec  ·  ~171 words
VISUAL: [side-by-side] Left, a fixed price card with a locked scope box and a price tag; right, a variable cost card with a growing meter. Under both, a line "vendor management: two-way communication".
MOTION: The fixed price tag appears on "defined scope up front"; the meter grows on "bends to changing needs"; the vendor management line appears on "two-way communication".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "outsourcing". Spell "fixed price" as two words.
NARRATION: The third answer is outsourcing. You engage an outside firm or individual to create the system, and sometimes to run it. It is an alternative to both of the other strategies, since the vendor might write custom software or configure a package for you. Because some decisions pass to the vendor, you need clear two way communication and active vendor management. Organizations outsource to cut costs, and some do it to reach skills they could not hire. When you compare offers, the money has two shapes. A fixed price contract sets the cost of a defined scope up front. You get predictability, but changes to scope are priced as extras, and the vendor builds risk into the price. A variable cost arrangement, such as time and materials or ongoing support charges, bends to changing needs, but the total is open ended. Most outsourced work has both. And the vendor's team sits at the greatest possible distance, so the agreement must be a weak form: a named, documented interface and a contract.
TRANSITION: Cut.

### Scene 48  ·  51:28 to 52:38  ·  70 sec  ·  ~170 words
VISUAL: [slide] The decision table: five factor rows, three strategy columns, with tendencies in each cell. Beside it, a short list of Pulse case facts: eight months, one-time ceiling, existing gateway, equipment tracking.
MOTION: Rows build one at a time on "how unusual the need is"; the Pulse facts slide in on "the case packet already tells us"; a pointer to the next lecture appears on "scores them properly".
AVATAR: Picture-in-picture bottom-right, measured.
CAPTION NOTES: Spell "Northside" if mentioned. Say "eight months".
NARRATION: How do you choose? No strategy wins in general. These are the factors that tilt a decision. How unusual is the need? A unique need, a source of advantage, tilts toward building. A common need that many organizations share tilts toward buying, and a need that is not central to the business tilts toward outsourcing. What skills exist inside? Strong business and technical skills favor building, business knowledge alone favors packages, and little of either favors outsourcing. How capable is project management? Building needs a proven manager and method, packages need someone who can coordinate a vendor, and outsourcing needs a senior manager who can govern a large contract. And the time frame. A short schedule favors a package or an outsourcer, a flexible one allows building. Real decisions land in more than one column, and hybrids are common. Already the case packet tells us a lot, an immovable eight month deadline, a one time budget ceiling, a payment gateway to integrate with. Lecture eight B scores those facts properly.
TRANSITION: Cut.

### Scene 49  ·  52:38 to 53:01  ·  22 sec  ·  ~54 words
VISUAL: [slide] Recap card: "Custom: control, risk. Packaged: speed, fit trade, customization, workarounds, legacy integration. Outsourcing: vendor management, fixed price versus variable cost. Choose by need, skills, project management, time."
MOTION: Three strategy names appear on "custom, packaged and outsourced"; four factor words appear on "need, skills, project management, time".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. Custom development gives control and takes on the risk. Packaged software trades fit for speed, with customization, workarounds and legacy integration as the costs. Outsourcing needs vendor management, and its money comes as fixed price and variable cost. You choose by how unusual the need is, the skills available, project management and time.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 11 [example]: Pulse Fitness worked example: one design pass over Book a Class
### Scene 50  ·  53:01 to 53:55  ·  54 sec  ·  ~130 words
VISUAL: [whiteboard] The six-row audit table from earlier returns on the Pulse whiteboard, with the two gap rows now repaired: Membership gets isActive, and a new NotificationGateway box appears outside the domain.
MOTION: The two amber rows turn green on "both gaps are closed"; isActive appears on the Membership box on "a query on Membership"; NotificationGateway slides in on "a design class".
AVATAR: Picture-in-picture bottom-right, focused.
CAPTION NOTES: Spell "isActive", "Membership", "NotificationGateway". Say "Book a Class".
NARRATION: Let us put the lecture to work on one slice of Pulse Fitness, Book a Class, in the order a real team would take it. Step one is the audit we already ran. We laid the use case steps beside the activity diagram, the sequence diagram and the class model, and found two gaps. Nobody could answer whether a membership was active, so Membership gets a query operation, isActive, and the sequence diagram sends a message to a Membership lifeline. And the confirmation had no sender, so we add a design class, NotificationGateway, rather than a new business class. Both gaps are closed, and every later step now builds on a model that has been checked. Skip this, and you are drawing layers around a model that disagrees with itself.
TRANSITION: Cut.

### Scene 51  ·  53:55 to 54:49  ·  54 sec  ·  ~131 words
VISUAL: [whiteboard] The whiteboard now shows the eleven classes in four partitions with the four crossing lines marked, and beside it the three outer layers filling with class names: three screens, three repositories, and three physical architecture classes.
MOTION: The four crossing lines highlight on "four crossing lines"; the screen and repository chips drop into their layers on "layer by layer"; a red cross bounces off a domain class on "no screens and no tables".
AVATAR: Picture-in-picture bottom-right, focused.
CAPTION NOTES: Spell "MemberApp", "FrontDeskConsole", "BookingRepository", "LocalCache".
NARRATION: Step two, factor and refine, is mostly done. StaffMember holds what Instructor and PersonalTrainer share, and isActive sits on Membership once for both use cases that need it. Step three, partition. The four partitions give four crossing lines, and Member to Booking is the busiest, because Book a Class crosses it on every request. We give it a short, named list of messages. Step four, assign layers. Booking, ClassSession, Member and Membership stay in the problem domain. MemberApp, FrontDeskConsole and the manager dashboard go to human computer interaction. The three repositories go to data management. NotificationGateway, the payment client and the local cache go to physical architecture. Then the check: does any domain class mention a screen, a table or a gateway? None does, so the arrows point the right way.
TRANSITION: Cut.

### Scene 52  ·  54:49 to 55:44  ·  55 sec  ·  ~133 words
VISUAL: [chart] The instability scale with the eight loose Pulse modules and their numbers, then arrows drawn between them, each pointing from right to left.
MOTION: The eight modules drop onto the scale on "eight modules"; the arrows draw right to left on "from higher instability to lower"; BookingService is circled on "three divided by five".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "C E" and "C A". Say "point six" and "point three three".
NARRATION: Step five, measure the coupling. This is the widget's graph, and the numbers are illustrative, made up for this lecture. BookingService has C E three and C A two, so instability is three divided by five, point six. MembershipService has C E one and C A two, so point three three. BookingRepository has C E zero and C A two, so zero. The screens and the reporting service sit at one, because nothing depends on them. Now check the direction. Every arrow points from higher instability to lower, from screens toward services toward repositories. That is healthy. A change to a screen touches nobody else, and the modules many others rely on have the fewest reasons to change. If one arrow ran the other way, that is where I would start asking questions.
TRANSITION: Cut.

### Scene 53  ·  55:44 to 56:45  ·  61 sec  ·  ~148 words
VISUAL: [side-by-side] Left, the draft: FrontDeskConsole with a dashed arrow straight to BookingRepository, reading a status column with code three highlighted. Right, the repair: a named value Waitlisted in a shared enumeration, and the console calling the repository through BookingService.
MOTION: The shortcut arrow appears on "reads the status column itself"; the code three turns red on "connascence of meaning"; the repaired path draws on "a named value".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "FrontDeskConsole", "BookingRepository", "Waitlisted".
NARRATION: Step six, audit the connascence. Suppose the draft front desk console, trying to draw its roster faster, reads the booking status column itself, and knows that code three means Waitlisted. Name the form: connascence of meaning. Judge it by the three properties. Strength is middle, a shared convention. Locality is poor, because the console is in the human computer interaction layer and the column lives in data management, two layers apart. Degree grows, because a report and a notifier do the same thing. A middle form at a long distance with a growing degree is a cell you refactor soon. The repair has two moves. Put a named value, Waitlisted, in a shared enumeration, so meaning becomes name. And have the console ask for Booking objects through the booking service, so it stops reaching across layers. That is the label change that would have been safe on Friday.
TRANSITION: Cut.

### Scene 54  ·  56:45 to 57:39  ·  54 sec  ·  ~131 words
VISUAL: [whiteboard] The BookingManager from the cohesion table is split on the whiteboard into BookingStatusHandler with confirm and waitlist, and ReceiptSender with emailReceipt and printReceipt. ReceiptSender then slides into the physical architecture package next to NotificationGateway.
MOTION: The class splits along a dashed line on "L C O M of two"; each new class shows a zero on "each scores zero"; ReceiptSender slides to the physical architecture package on "belongs with the gateway".
AVATAR: Picture-in-picture bottom-right, focused.
CAPTION NOTES: Spell "BookingStatusHandler" and "ReceiptSender". Say "L C O M".
NARRATION: Step seven, cohesion. The first draft class for bookings was BookingManager with confirm, waitlist, email receipt and print receipt, and we computed its L C O M as two. The team splits it into BookingStatusHandler, with confirm and waitlist, and ReceiptSender, with the two receipt methods. Each new class has one pair that shares an attribute, so each scores zero. And look what else the split bought. ReceiptSender is about getting a message to a person, which is a technical service, so it moves out of the business logic and into the physical architecture layer beside the notification gateway. BookingStatusHandler stays in the domain with no outside connections. That is the usual pattern. Fix cohesion, and coupling and layering tend to improve together, because a focused class needs fewer, simpler connections.
TRANSITION: Cut.

### Scene 55  ·  57:39 to 58:36  ·  56 sec  ·  ~136 words
VISUAL: [slide] A two-column slide: left, the case packet facts: eight months, one-time ceiling, existing payment gateway, ClassSpot and FitBill to convert from; right, the four partitions, each with a question mark: build, buy or hire?
MOTION: The case facts appear one by one on "eight months"; the four partitions appear on "separable units"; the question marks pulse on "different pieces from different sources".
AVATAR: Picture-in-picture bottom-right, measured.
CAPTION NOTES: Say "eight months" and "ten months". Spell "Northside".
NARRATION: Step eight is to collect the strategy facts without deciding. The deadline is eight months from project start, with booking live at all four studios. The one time budget ceiling is three hundred ten thousand dollars. The payment gateway stays, so any option must integrate with it. ClassSpot and FitBill hold data that must be converted. Northside opens in about ten months, so the architecture must take a fifth studio without a redesign. And the partitions give us separable units, booking, membership, staff and equipment, which raises a question the next lecture takes seriously: must the whole system come from one source, or could different pieces come from different sources? Each fact already tilts the decision. I am stopping here deliberately, because lecture eight B scores them with screens for hard constraints and a weighted comparison.
TRANSITION: Dissolve.

## SEGMENT 12 [mistakes]: Common mistakes
### Scene 56  ·  58:36 to 59:38  ·  63 sec  ·  ~152 words
VISUAL: [side-by-side] Three cards, each with a red cross and a corrected green version: "each model correct alone", "arrows point out of the domain", "coupling zero by merging everything".
MOTION: Each red card appears and is crossed out on "mistake one", "mistake two" and "mistake three"; its green version slides in beside it.
AVATAR: Picture-in-picture bottom-right, a little wry.
CAPTION NOTES: Spell "balancing".
NARRATION: Five mistakes show up every year. The first is checking each model only on its own. Models can each be correct and still contradict one another, and a sequence diagram can be perfectly drawn while sending a message the class model has never heard of. So walk every use case step across all of them. The second is naming layers without checking dependency directions. If the arrows on your package diagram run out of the problem domain toward screens or storage, the architecture is upside down, however neat the boxes look. The third is confusing coupling with cohesion, or driving coupling to zero by merging everything into one class. Merge everything and the dependencies between classes vanish while cohesion collapses. You want low coupling between modules and high cohesion inside each, and either extreme alone is a defect. When a student's design has one class that does everything, this is usually why.
TRANSITION: Cut.

### Scene 57  ·  59:38 to 60:38  ·  60 sec  ·  ~144 words
VISUAL: [side-by-side] Two cards. Left, an instability scale with a red arrow pointing to a more unstable module and a note "the problem is the direction". Right, a vendor contract with a wall of fine print and the note "an interface you cannot easily change".
MOTION: The red arrow appears on "points the wrong way"; the contract card appears on "no design work"; both cards get a green check on "factors, not enthusiasm".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "instability".
NARRATION: The fourth mistake is reading instability as a grade. A module at one is not bad, and a module at zero is not good. Screens and reports sit at one, and that is natural. The real problem is a dependency that points the wrong way, from a stable module toward an unstable one, or a strong connascence stretched across a long distance. Remember too that instability counts modules, not how strong each dependency is, so read it together with connascence. The fifth mistake is choosing a strategy from enthusiasm instead of factors, or believing that packaged means no design work. A packaged or outsourced system still needs integration design, workaround design and a clear vendor interface, and a vendor contract is an interface you cannot easily change. So choose by need, skills, project management and time, and then design for the choice you made.
TRANSITION: Cut.

## SEGMENT 13 [summary]: Summary and what comes next
### Scene 58  ·  60:38 to 61:34  ·  55 sec  ·  ~134 words
VISUAL: [timeline] A horizontal flow of the lecture in six stops: verify, factor, partition, layer, measure, choose a strategy, each with its key words under it.
MOTION: Each stop lights up in turn on "verify", "layer" and "measure"; a final marker lands on "choose a strategy".
AVATAR: Picture-in-picture bottom-right, summarizing.
CAPTION NOTES: Spell "connascence", "instability".
NARRATION: Here is the lecture in one pass. Design starts by verifying the analysis models. Fidelity checks that they tell one story, and balancing checks that messages and operations, events and transitions line up. Then you reshape. Factoring lifts shared parts out, abstraction and refinement move up and down a hierarchy, and partitions group the classes behind collaborating use cases. The five layers, foundation, problem domain, data management, human computer interaction and physical architecture, form the architecture on a package diagram whose arrows point toward the domain. Coupling and cohesion judge a design between and within modules. Connascence compares dependencies by strength, locality and degree. Instability, C E over the sum of C A and C E, says how exposed a module is to change. And a simple pair counting score flags classes to split.
TRANSITION: Cut.

### Scene 59  ·  61:34 to 62:26  ·  53 sec  ·  ~127 words
VISUAL: [slide] Two cards: "Lab 04: coupling and cohesion analyzer, assigned this week" and "Next: Lecture 8B, design strategy in depth and design-model review workshop". A small Pulse Fitness logo placeholder between them.
MOTION: The lab card appears on "lab four"; the next-lecture card slides in on "design strategy in depth"; the final line fades in on "see you in eight B".
AVATAR: Full-screen presenter, warm.
CAPTION NOTES: Say "lab four" and "eight B". Spell "Pulse Fitness".
NARRATION: Finally, the choice of build, buy or outsource turns on the need, the skills, project management and time. You have the factors. Lab four, the coupling and cohesion analyzer, is assigned this week. You will code the instability and cohesion calculations we did by hand, and the week overview gives the due date. In the next lecture, eight B, we apply the strategy factors to Pulse Fitness in depth. We separate the hard constraints from the preferences, compare custom, packaged, outsourced and hybrid options with their trade offs, and then run a design model review workshop on a model like the ones you checked today. Come with the case packet constraints in mind, especially the eight month deadline and the budget ceiling. See you in eight B.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Moving to design: verifying models, layers, coupling, cohesion and design strategies"
- Fidelity and balancing: the five-row check table (use case to activity or sequence, sequence to class, state machine to class, class to behavior, vocabulary)
- Abstraction (up) and refinement (down) ladder: Employee, Secretary, Accountant; StaffMember, Instructor, PersonalTrainer
- Four partitions: Scheduling and booking, Membership, Staff and training, Equipment, with four crossing lines named
- Five layers: foundation, problem domain, data management, human-computer interaction, physical architecture
- Interaction coupling ladder: content, common, control, stamp, data
- Connascence definition and its three properties: strength, locality, degree; static and dynamic forms
- Visible note: "Verify against DWT" next to the three levels of encapsulation and the ordering of connascence forms
- Formulas: I = Ce / (Ca + Ce); LCOM = max(0, P minus Q)
- Strategy decision table: need, skills, project management, time, with custom, packaged and outsourced columns
- Lab 04 badge: coupling and cohesion analyzer; next lecture card: 8B

## ASSETS NEEDED
- Export diagram w08a-factoring.svg from the site (factoring, abstraction and refinement scene)
- Export diagram w08a-pulse-layers.svg from the site (package diagram build)
- Export diagram w08a-connascence-grid.svg and w08a-instability-scale.svg from the site
- Screen recording of the coupling-ripple widget: loose preset, internal and interface change on BookingRepository, then the tight preset, with the Ce, Ca and instability table in view
- B-roll ideas: a front desk tablet with a weak Wi-Fi icon, a developer's screen with a one-word label change, a stack of vendor contracts, index cards sorted into four groups

## CHAPTER LIST
- 00:00 Cold open: One word, three broken things
- 01:12 What you will be able to do
- 02:12 Verifying the analysis models
- 09:03 Factoring, abstraction, refinement and partitions
- 17:12 Pause and try: refine the staff classes
- 19:43 The five layers and the package diagram
- 26:46 Coupling and cohesion
- 34:51 Connascence and measuring a design
- 44:36 Pause and try: compute the instability
- 47:00 Design strategies: custom, packaged and outsourced
- 53:01 Pulse Fitness worked example: one design pass over Book a Class
- 58:36 Common mistakes
- 60:38 Summary and what comes next

