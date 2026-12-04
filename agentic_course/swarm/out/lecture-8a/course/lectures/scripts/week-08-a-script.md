# Week 08 · Lecture A script: Moving to design: verifying models, layers, coupling, cohesion and design strategies

STATUS: deck-based
WORDS: 8236
RUNTIME: 60:48

## SEGMENT 1 [cold-open]: A fifth studio and a question nobody can answer
### Scene 1  ·  00:00 to 01:12  ·  72 sec  ·  ~173 words
VISUAL: [slide] Title card, then a map of four studio pins with a fifth pin, Northside, dropping in and a large question mark over the PBMS box.
MOTION: Title builds in on "Pulse Fitness"; the fifth pin drops on "Northside"; the question mark pulses on "what will that touch".
AVATAR: Full-screen presenter, relaxed and direct, leaning toward the camera on the sponsor's question.
CAPTION NOTES: Spell "Pulse Fitness", "Northside", "Renee Okafor" and "PBMS" exactly. Expand PBMS on first use.
NARRATION: Picture the Pulse Fitness steering meeting in Month four. The sponsor, Renee Okafor, leans in and asks a simple question. Northside is planned to open about ten months after kickoff. If we add a fifth studio to the Pulse Booking and Membership System, the PBMS, what will that touch? Nobody answers right away. The analyst opens the models and finds that the use cases, the class diagram and the Booking state machine were drawn by different people in different weeks. Some rules appear in two diagrams, worded two ways. Nothing says which classes depend on which. The honest answer is, we do not know yet, and that is exactly the problem design exists to solve. Today is the hinge between analysis and design. We check that the models agree. We sort the classes into layers so a change stays where it starts. We learn three yardsticks, coupling, cohesion and connascence. And we look at the three ways to get a system at all: build it, buy it, or hire someone to build it.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:12 to 02:10  ·  59 sec  ·  ~142 words
VISUAL: [slide] Five objective cards slide in one at a time, each with a small icon: checklist, class boxes, layered stack, ripple, decision table.
MOTION: Cards appear on "First", "Second", "Third", "Fourth" and "Fifth" in turn.
AVATAR: Picture-in-picture bottom-right, calm and encouraging.
CAPTION NOTES: Spell "efferent", "afferent", "connascence". Expand HCI is not needed here.
NARRATION: By the end of this lecture you should be able to do five things. First, check a set of analysis models for fidelity and balance, and say what a mismatch looks like. Second, reshape a class model with factoring, abstraction, refinement and partitions. Third, sort classes into the five design layers and read a package diagram. Fourth, judge a design with coupling, cohesion and connascence, count efferent and afferent coupling, and predict how far a change will ripple. Fifth, compare custom development, packaged software and outsourcing, and say what a selection table cannot decide for you. Two notes before we start. Keep the lecture page open, because we will use the coupling ripple widget in the middle of the lecture. And Lecture eight B takes the full build, buy or outsource decision for Pulse Fitness, so today we stop at the factors.
TRANSITION: Cut.

## SEGMENT 3 [content]: From analysis to design: verifying the models
### Scene 3  ·  02:10 to 03:25  ·  75 sec  ·  ~181 words
VISUAL: [side-by-side] Two columns: Analysis asks what must the system do, Design asks how will it be built. Beneath them a ribbon lists screens, storage, machines and networks, hardware and software decisions.
MOTION: The Analysis column slides in on "what must the system do"; the Design column on "how will it be built"; the ribbon items tick in on "screens, the data storage".
AVATAR: Picture-in-picture bottom-right, explanatory, one open-hand gesture on the contrast.
CAPTION NOTES: Spell "validate" and "verify" and show them in bold when each is defined.
NARRATION: Analysis answered one question: what must the system do? Design answers the next one: how will it be built? The big surprise for many students is that design is not a fresh start. The main work is evolving the analysis models into design models, and then adding what analysis left out on purpose. That means the screens, the data storage, the computers and networks, and the hardware and software decisions. The goal is a blueprint that a team could actually build from, and the test of a good blueprint is simple. Does it raise the odds that we deliver the functional requirements in a way that is affordable and easy to maintain? Before we build on the analysis models, we check them, and two words matter here. To validate is to ask whether the models describe what stakeholders actually need. Did we draw the right thing? To verify is to ask whether the models are consistent and complete. Did we draw the thing right? Today is about verifying, because an analyst can do that alone, with the diagrams on the desk.
TRANSITION: Push.

### Scene 4  ·  03:25 to 04:40  ·  74 sec  ·  ~180 words
VISUAL: [diagram-build] Three small boxes appear for the Check In at Front Desk use case flow, an activity path and a sequence of messages, joined by a bracket labelled same story.
MOTION: The three boxes build in on "main flow"; a red cross appears on the sequence box on "goes straight from the associate's request"; the bracket closes on "same steps in the same order".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "fidelity". Spell the use case name "Check In at Front Desk" exactly.
NARRATION: The first verification idea is fidelity. Fidelity asks whether the models tell the same story. Pulse Fitness has use cases, activity diagrams, sequence diagrams, a class model with eleven classes, and the Booking state machine. Start with the three functional views of one scenario. Take the use case Check In at Front Desk. Its main flow has the associate select the member, the system verify the booking, mark it checked in and show a confirmation. It also has alternate flows, such as a member who has no booking today. Fidelity says each flow should be a path through the activity diagram, with the same steps in the same order. And each flow should show up as an interaction in a sequence diagram, again with the same steps. Suppose the use case says the system verifies the booking before check in, but the sequence diagram goes straight from the associate's request to a message that changes the status. One of those two drawings is wrong, and nobody will notice until a developer has to choose between them on a Saturday morning.
TRANSITION: Dissolve.

### Scene 5  ·  04:40 to 05:50  ·  71 sec  ·  ~171 words
VISUAL: [slide] Three labelled groups: Functional with use cases and activity diagrams, Structural with the class model, Behavioral with sequence diagrams and state machines. Two arrows beneath labelled Necessary and Sufficient.
MOTION: The three groups appear on "Functional models", "Structural models" and "Behavioral models"; the Necessary arrow draws on "Does each element exist because something needs it"; the Sufficient arrow draws on "Does every need have a home".
AVATAR: Picture-in-picture bottom-right, steady.
CAPTION NOTES: Spell "balancing". Expand DWT as Dennis, Wixom and Tegarden on first use. Show "Necessary" and "Sufficient" as on-screen labels.
NARRATION: Fidelity stays among views of one functional story. Balancing carries the same idea across different kinds of model. The textbook, by Dennis, Wixom and Tegarden, which we call DWT, groups models three ways. Functional models are the use cases and activity diagrams. Structural models are the class model. Behavioral models are the sequence diagrams and the state machines. Balancing asks that all three agree about the same facts, and it runs in two directions, because each direction catches a different mistake. The first direction is necessary. Does each element exist because something needs it? A class, an attribute or an operation that no step, message or transition ever uses is either gold plating or a sign that a requirement was never written down. The second direction is sufficient. Does every need have a home? A message with no matching operation on the receiving class is a gap. A state with no status value is a gap. Necessary catches the extras. Sufficient catches the holes. A good review runs both, every time.
TRANSITION: Cut.

### Scene 6  ·  05:50 to 07:06  ·  76 sec  ·  ~183 words
VISUAL: [slide] A five-row table of balancing checks builds line by line: use case to class model, sequence to class model, state machine to class model, use cases to state machine, sequence to activity, each with its Pulse Fitness example.
MOTION: Each row slides in on "One", "Two", "Three", "Four" and "Five" in turn, and the Booking guard cell highlights on "before class end".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "ClassSession" and "Booking" as class names. Operation names are check in and cancel.
NARRATION: Here are five balancing checks you can run with a pen. One, use case to class model. Does the flow have the classes and data it needs? Check In needs a Booking with a status, and a ClassSession with a start time. Two, sequence to class model. Every participant should be a class, and the receiving class needs an operation for every message. If the sequence sends check in to Booking, then Booking needs a check in operation. Three, state machine to class model. The class must carry the state attribute, the data its guards test, and a way to receive each event. The Booking machine has a guard that says before class end, so the session needs an end time. Four, use cases to state machine. Every flow that changes a state needs a transition, and every transition needs a flow that triggers it. Cancel a Booking should match the Confirmed to Cancelled transition. Five, sequence to activity. Two diagrams of one flow must show the same steps in the same order. Check the membership before capacity in both, or in neither.
TRANSITION: Push.

### Scene 7  ·  07:06 to 08:19  ·  73 sec  ·  ~177 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard begins: a Booking class box with four operations on the left and the seven-state Booking machine on the right, with three transitions circled in red.
MOTION: Booking operations are written on "confirm, waitlist, cancel and check in"; three red circles appear on "spot opened" and "class ends"; a question mark is added to the Booking box on "Who tells Booking".
AVATAR: Picture-in-picture bottom-right, thoughtful, pointing at the circled transitions.
CAPTION NOTES: Spell the events spotOpened and classEnds as spoken: spot opened, class ends. Spell "NoShow" as no show.
NARRATION: Let's run the check for real, and see why a finding is not the same as a defect. The Assignment four key gives Booking four operations: confirm, waitlist, cancel and check in. Now look at the Booking state machine. It has seven states and eight transitions. Confirm and waitlist are the two outcomes of the capacity check. Cancel matches the member cancels event. Check in matches check in. So far we balance. But three transitions are driven by events with no obvious operation behind them. When a spot opens, a waitlisted booking becomes confirmed. And when the class ends, a confirmed booking that never checked in becomes a no show, while a checked in booking becomes completed. Who tells Booking that the class ended? The key lists only key operations, so this is not a defect in the key. It is a question for the team. Either Booking needs operations to receive those events, or another class, probably ClassSession, which knows when it ends, will send them. Write the question down and settle it before design hardens.
TRANSITION: Dissolve.

### Scene 8  ·  08:19 to 08:43  ·  23 sec  ·  ~56 words
ROLE: recap
VISUAL: [slide] Recap card with three lines: Verify first, Fidelity and balancing, A finding is a question.
MOTION: Lines build in on "Fidelity", "Balancing" and "question for the team".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None beyond the terms on screen.
NARRATION: Recap. Design evolves the analysis models into a blueprint, so verify first. Fidelity keeps the functional views telling one story. Balancing keeps functional, structural and behavioral models in step, checked in two directions: is every element necessary, and does every need have a home. A finding is a question for the team, not always a defect.
TRANSITION: Cut.

## SEGMENT 4 [content]: Factoring, abstraction, refinement and partitions
### Scene 9  ·  08:43 to 09:53  ·  71 sec  ·  ~171 words
VISUAL: [side-by-side] Left: Book a Class and Schedule a Personal Training Session flows each with a duplicate step Verify membership is active. Right: the same two flows calling one operation, isActive on Membership.
MOTION: The duplicate steps flash on "both begin by confirming"; they merge into one box on "one operation"; a tag reads design addition on "does not appear in the Assignment four key".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "factoring". The operation is spoken as is active.
NARRATION: Now we reshape the models. The first tool is factoring. Factoring means pulling shared content out of a model into one stand-alone piece. The piece can be a new class or a new method. Whenever two classes carry similar attributes, or two methods repeat the same steps, ask whether the similarity is real, and if it is, write it once. Here is a method example from Pulse. Book a Class and Schedule a Personal Training Session both begin by confirming that the member's membership is active. In Assignment three the use case model already shows that as a shared included step, Verify Active Membership. In design, the same idea becomes one operation, is active, on Membership, called by both flows. Notice what we gained. The rule for what counts as active now lives in exactly one place. If Pulse later changes it, we change one operation, not two flows. And notice what we did not claim. That operation is a design addition. It does not appear in the Assignment four key.
TRANSITION: Push.

### Scene 10  ·  09:53 to 11:01  ·  67 sec  ·  ~163 words
VISUAL: [diagram-build] Diagram w08a-factoring.svg builds: the early draft with Instructor and PersonalTrainer repeating four attributes, then the StaffMember superclass appears with generalization arrows.
MOTION: Repeated attributes highlight on "each repeat four attributes"; an upward arrow draws on "Up we go"; a downward arrow draws on "Down we go".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "StaffMember", "Instructor", "PersonalTrainer". Show "Abstraction" and "Refinement" labels.
NARRATION: Two related moves run in opposite directions. Abstraction builds a higher-level idea from a group of ideas. Look at the early draft on screen. Instructor and PersonalTrainer each repeat four attributes: staff identifier, name, contact information and employment type. We notice the repetition and name the common idea StaffMember. Up we go. Refinement runs the other way. Start from StaffMember and ask which specific kinds add something of their own. An Instructor adds certifications and teaches classes. A PersonalTrainer adds an hourly rate and books sessions. Down we go. The result is the diagram on the right. The shared attributes live once in StaffMember. The subclasses are joined to it by hollow triangle arrows, the generalization notation from Lecture six B, and each keeps only what makes it different. Factoring is the umbrella move. Abstraction and refinement are the two directions you can travel, and the same diagram can be read either way, depending on whether you are working up or working down.
TRANSITION: Dissolve.

### Scene 11  ·  11:01 to 12:12  ·  71 sec  ·  ~171 words
VISUAL: [side-by-side] Left: Instructor under StaffMember with a green tick labelled is-a. Right: Member and StaffMember under a superclass Person with an amber question mark labelled role, not kind.
MOTION: The green tick appears on "Is every Instructor really a kind of StaffMember"; the amber mark appears on "that is a role, not a kind"; the Person box fades on "leave two classes separate".
AVATAR: Picture-in-picture bottom-right, a cautionary tone.
CAPTION NOTES: Spell "is-a test". Spell "Member" and "StaffMember".
NARRATION: Abstraction needs a test, or it turns into forcing unrelated classes under one name. The test is the same one from Lecture six B. Is every Instructor really a kind of StaffMember, in every situation the system cares about? Sharing an attribute name is not enough. A Member also has a name, and it would be easy to say that Member and StaffMember share a name and contact details, so make a superclass called Person. Be careful. Does the system ever treat a member as a staff member, or the reverse? If a front desk associate can also be a member, that is a role, not a kind, and inheritance is the wrong tool. A wrong abstraction is worse than none, because every subclass inherits things it does not want, and every later change to the superclass reaches classes that never needed it. When in doubt, leave two classes separate and note the similarity. You can always factor later. You cannot easily undo a hierarchy that many methods already depend on.
TRANSITION: Cut.

### Scene 12  ·  12:12 to 13:25  ·  74 sec  ·  ~178 words
VISUAL: [diagram-build] Five coloured partition boxes appear on the Pulse whiteboard: Booking, Membership, Staff, Equipment and a shared Studio, each listing its classes.
MOTION: A line traces the Book a Class collaboration on "A collaboration"; each partition box fades in on "Booking partition", "Membership partition" and "Staff partition"; Studio slides out to one side on "sits apart".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "partition", "collaboration", "PersonalTrainingSession", "MaintenanceRecord".
NARRATION: Even a modest system has dozens of classes, and nobody can hold them all in mind. So we divide the model. A partition is the object-oriented counterpart of a subsystem. It is a group of classes with one clear purpose, where most of the connections stay inside the group. How do you find the partitions? Use collaborations. A collaboration is a set of classes that work together to carry out one use case, or part of one. Trace the classes that each use case touches, using the sequence diagrams. Classes that collaborate in many use cases belong together. Classes that only rarely meet belong apart. Apply that to Pulse Fitness. Booking a class involves ClassSession and Booking, and personal training sessions behave the same way, so those three classes form a Booking partition. Member and Membership, which carry the tier, freeze and renew rules, form a Membership partition. StaffMember, Instructor and PersonalTrainer form a Staff partition. Equipment and MaintenanceRecord form an Equipment partition. And Studio, which sessions and equipment both refer to, sits apart as a shared partition.
TRANSITION: Push.

### Scene 13  ·  13:25 to 14:34  ·  68 sec  ·  ~165 words
VISUAL: [diagram-build] The same partition boxes with arrows added across the boundaries: Booking to Membership, Booking to Staff, Booking to Studio, Equipment to Studio. A counter reads four crossings.
MOTION: Each arrow draws on "reaches into Membership", "reaches into Staff" and "reaches only into Studio"; the counter lights up on "Count those crossings".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "coupling" as the word that appears on screen at the end.
NARRATION: The interesting part of any partitioning is the links that cross the lines. Look at the Pulse partitions again. The Booking partition reaches into Membership, because every booking belongs to a Member and needs an active membership. It also reaches into Staff, because an Instructor teaches a ClassSession, and into Studio, because a ClassSession is held at a Studio. The Equipment partition reaches only into Studio. Count those crossings and judge them. A few narrow crossings mean each partition can be understood, built and tested on its own. Many crossings, or crossings that carry a lot of detail, mean the partitions are partitions in name only. Notice also what we are not doing yet. We are not drawing strict package diagrams. That comes next, with layers. But this is the first time we ask the question that runs through the rest of the lecture. How much does one part of the design depend on another? In a few minutes that question gets a name, coupling.
TRANSITION: Dissolve.

### Scene 14  ·  14:34 to 14:55  ·  21 sec  ·  ~51 words
ROLE: recap
VISUAL: [slide] Recap card: Factor once, Up and down, Partitions by collaboration.
MOTION: Lines build in on "Factoring", "Abstraction" and "Partitions".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None beyond the terms on screen.
NARRATION: Recap. Factoring writes shared content once, as a class or a method. Abstraction moves up to a common idea, refinement moves down to specific kinds, and the is-a test guards both. Partitions group classes that collaborate, and the links that cross partition lines are the ones to count and keep narrow.
TRANSITION: Cut.

## SEGMENT 5 [content]: Layers and the package diagram
### Scene 15  ·  14:55 to 16:05  ·  70 sec  ·  ~170 words
VISUAL: [side-by-side] Left: a Booking class that also builds a screen message and writes database commands, with three red arrows labelled screen, database, email. Right: a Booking class alone with only business rules.
MOTION: Red arrows draw in on "builds its own confirmation message"; the right-hand Booking appears on "the rules sit in one layer"; a lock icon closes on "do not disturb the others".
AVATAR: Picture-in-picture bottom-right, calm.
CAPTION NOTES: Spell "layers", "problem domain".
NARRATION: Analysis models contain problem-domain classes only: Member, Booking, ClassSession and the rest. They describe the business and say nothing about screens, databases or networks. To become a design, the model must also describe the environment it will run in. We do that with layers. A layer is one element of the system architecture, and there is a layer for each kind of environment concern. The point of layering is to keep concerns apart, so a change in one does not disturb the others. Think about what happens without it. If a Booking class builds its own confirmation message, formats its own screen text and writes its own database commands, then changing the screen, the database or the email service means opening the Booking class, the very place where the business rules live. Each of those changes is a chance to break a rule. With layers, the rules sit in one layer and everything else sits around it. The textbook describes five layers. Let's walk through them with Pulse Fitness classes.
TRANSITION: Push.

### Scene 16  ·  16:05 to 17:09  ·  64 sec  ·  ~155 words
VISUAL: [slide] Two layer cards build: Foundation with Date, DateTime, String, Integer, Decimal, List; Problem domain with the eleven Pulse classes and a small label no screens, no databases, no networks.
MOTION: The Foundation card slides in on "The first layer is the foundation"; the Problem domain card on "The second layer is the problem domain"; the no-screens label stamps on "must not know".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Foundation", "DateTime", "Decimal".
NARRATION: The first layer is the foundation. It holds the classes that any object-oriented program needs, whatever it does. Basic types such as integers, real numbers, characters and strings. Containers such as lists, sets, stacks and queues. And handy classes such as date and time. In Pulse, that is Date, DateTime, String, Integer, Decimal and List. You rarely design these. You use them. The second layer is the problem domain, which is where almost everything from analysis lives. These are the classes that carry the functional requirements. Member, Membership, Studio, ClassSession, Booking, StaffMember with Instructor and PersonalTrainer, PersonalTrainingSession, Equipment and MaintenanceRecord. All eleven classes of the Pulse class model belong here. Design may add a few more problem-domain classes, as we will see in a moment. But the main rule for this layer is a negative one. The problem domain must not know that screens, databases or networks exist. It holds business meaning, and nothing else.
TRANSITION: Dissolve.

### Scene 17  ·  17:09 to 18:25  ·  76 sec  ·  ~183 words
VISUAL: [slide] Three more layer cards: Data management with BookingStore, MemberStore, EquipmentStore; HCI with BookingScreen, CheckInConsole, RosterView; Physical architecture with NotifyGateway, PaymentGatewayAdapter, NetworkLink. A small tag lists the later lectures that design each layer.
MOTION: Cards slide in on "data management layer", "human-computer interaction layer" and "physical architecture layer"; the later-lecture tags appear on "design each of these layers properly".
AVATAR: Picture-in-picture bottom-right, brisk.
CAPTION NOTES: Expand HCI as human-computer interaction on first use. Spell "NotifyGateway", "PaymentGatewayAdapter", "NetworkLink".
NARRATION: The other three layers are the environment. The data management layer is about persistence. Objects must be stored and restored, so this layer holds the classes that save and load them. In Pulse, think of BookingStore, MemberStore and EquipmentStore. The human-computer interaction layer, or HCI, holds the classes for how people use the system: buttons, windows, text fields, lists and other controls. In Pulse, that is BookingScreen for the member app, CheckInConsole for the front desk, and RosterView for the instructor's list. The physical architecture layer ties the software to specific computers, the operating system and the network. In Pulse, that is NotifyGateway, which sends messages out, PaymentGatewayAdapter, which hides how the payment provider is called, and NetworkLink. These names are illustrative. Later lectures design each of these layers properly. The data layer arrives in Lectures eleven A and eleven B, the HCI layer in twelve A and twelve B, and the physical architecture layer in thirteen A and thirteen B. Today we only need to know that they exist, that they are separate, and that they all sit around the problem domain.
TRANSITION: Push.

### Scene 18  ·  18:25 to 19:36  ·  71 sec  ·  ~171 words
VISUAL: [flow-animation] Two screens, the member app and the front desk console, each send one message, book class, to a BookingService box that fans out to Membership, ClassSession and Booking in order.
MOTION: Two message arrows fly to BookingService on "one operation, book class"; the fan-out arrows draw on "checks the membership, checks capacity"; a red cross hits a screen icon inside BookingService on "screen layout or database commands".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "BookingService". The operation is spoken as book class.
NARRATION: There is one class we add during design that deserves a word, because you will meet it again. BookingService. When a member books a class, the system checks the membership, checks capacity, creates the booking, and then confirms it or puts it on the waitlist. If every screen repeated that sequence, we would have the same logic in the member app and the front desk console, and the two copies would drift apart. So design adds one class with one operation, book class, taking a member and a session, that runs the whole sequence. The screens call one operation. Where does BookingService live? In the problem domain, because it carries business rules. Textbooks sometimes place coordinating classes a little differently, so do not memorize a position. Memorize the test. Does the class contain screen layout or database commands? If it does, it is in the wrong layer. BookingService contains neither. It holds the rules and calls the other layers through narrow doors. Lecture ten A will give this pattern a name.
TRANSITION: Dissolve.

### Scene 19  ·  19:36 to 20:45  ·  70 sec  ·  ~168 words
VISUAL: [diagram-build] Diagram w08a-layered-architecture.svg builds: Foundation and Problem Domain first, then the HCI, Data Management and Physical Architecture packages, then the dashed dependency arrows one by one.
MOTION: Package tabs draw on "folder with a tab"; each dashed arrow draws on "human-computer interaction package depends", "data management package depends" and "physical architecture package depends"; a faded arrow pointing upward is crossed out on "no arrow from the problem domain".
AVATAR: Picture-in-picture bottom-right, pointing to arrow directions.
CAPTION NOTES: Expand UML as Unified Modeling Language on first use. Spell "dependency".
NARRATION: Now we draw it. A package diagram, in the Unified Modeling Language, shows packages and the dependencies between them. A package is a named group of classes, drawn as a folder with a tab. A dependency is a dashed arrow with an open head, and it runs from the package that depends to the package it depends on. If package A uses something from package B, the arrow points from A to B, and a change to B may force a change to A. On screen is the Pulse Fitness layered architecture. Look at the direction of the arrows. The human-computer interaction package depends on the problem domain. The data management package depends on the problem domain. The physical architecture package depends on the problem domain. And the problem domain depends only on the foundation. There is no arrow from the problem domain up to a screen, a store or a gateway. That absence is the whole point. The business rules know nothing about the layers around them.
TRANSITION: Cut.

### Scene 20  ·  20:45 to 21:47  ·  62 sec  ·  ~149 words
VISUAL: [side-by-side] Left: the layered diagram with three small change tags, new phone app, new database, new payment provider, each landing on an outer package. Right: two boxes, layers as groups of classes versus tiers as physical computers, with an equals sign crossed out.
MOTION: Change tags drop onto outer packages on "A new phone app", "A different database" and "A new payment provider"; the crossed-out equals sign appears on "not machines".
AVATAR: Picture-in-picture bottom-right, a cautionary tone for the two cautions.
CAPTION NOTES: Spell "Northside". The later lecture is thirteen A.
NARRATION: Why is that direction worth so much? Go back to the steering meeting. A new phone app is a new package in the HCI layer. A different database is a new data management package. A new payment provider changes the adapter in the physical architecture layer. And the Northside studio is more data, not a redesign of the booking rules. In every case the problem domain stays put, because nothing in it points outward. An arrow from the problem domain up to a screen is the architecture upside down. Two cautions. First, textbooks and teams draw layered diagrams in different arrangements, so check the arrows before you trust the layout. Second, layers are groups of classes, not machines. When we reach server-based, client-based and client-server architecture in Lecture thirteen A, the tiers are physical computers, and one machine can run several layers. Do not mix those two ideas up.
TRANSITION: Dissolve.

### Scene 21  ·  21:47 to 22:09  ·  22 sec  ·  ~54 words
ROLE: recap
VISUAL: [slide] Recap card: Five layers, Arrows run toward the problem domain, Layers are not machines.
MOTION: Lines build in on "Layers add", "dependency arrows" and "depend on the problem domain".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None beyond the terms on screen.
NARRATION: Recap. Layers add the environment around the problem domain: foundation, problem domain, data management, human-computer interaction and physical architecture. On a package diagram, dependency arrows run from the dependent package to the one it depends on. Screens, stores and gateways depend on the problem domain, and the problem domain depends only on the foundation.
TRANSITION: Cut.

## SEGMENT 6 [pause]: Pause and try: layers
### Scene 22  ·  22:09 to 24:31  ·  142 sec  ·  ~52 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A Booking class box listing three jobs: checks the member's tier, builds the confirmation email text, writes its own database insert. A countdown clock sits beside it.
MOTION: The three jobs appear one by one on "checks the member's tier", "builds the confirmation email text" and "writes its own database insert"; the clock starts on "two minutes".
AVATAR: Picture-in-picture bottom-right, inviting.
CAPTION NOTES: Keep the three jobs on screen for the whole countdown.
PAUSE: 120
QUESTION: A Booking class checks the member's tier, builds the confirmation email text and writes its own database insert. Which layer does each of the three jobs belong to, what should Booking keep, and which way should the package arrows run?
REVEAL: Tier check: a business rule, so the problem domain, owned by Membership and reached through a call. Email wording: the HCI layer, with delivery through NotifyGateway in physical architecture. Database insert: data management, in BookingStore. Booking keeps its attributes and state rules only. Arrows: HCI, data management and physical architecture all point to the problem domain.
NARRATION: Pause the video and try this. A Booking class checks the member's tier, builds the confirmation email text, and writes its own database insert. Decide which layer each of those three jobs belongs to, say what Booking should keep, and say which way the package arrows should run. You have two minutes.
TRANSITION: Cut.

## SEGMENT 7 [content]: Coupling and cohesion
### Scene 23  ·  24:31 to 25:39  ·  69 sec  ·  ~166 words
VISUAL: [slide] The pause answer appears as three arrows leaving a Booking box toward Membership, HCI and BookingStore, with the REVEAL text beside them; then the word Coupling fades in below.
MOTION: Arrows draw on "The tier check is a business rule", "The email wording is output" and "The database insert belongs to data management"; the word Coupling fades in on "How heavy is the question that coupling answers".
AVATAR: Picture-in-picture bottom-right, a nod of approval.
CAPTION NOTES: Spell "BookingStore", "NotifyGateway", "coupling".
NARRATION: Here is the answer. The tier check is a business rule, so it stays in the problem domain, but it belongs to Membership, and Booking reaches it through a call, not by reading the tier field itself. The email wording is output, so it belongs in the HCI layer, and actually sending it belongs to the physical architecture layer, through NotifyGateway. The database insert belongs to data management, in BookingStore. Booking keeps its attributes and its state rules, and nothing else. The arrows run from HCI, data management and physical architecture toward the problem domain. If you got that, you have just used an idea we have not named yet. Every arrow on that diagram is a dependency, and some dependencies are heavier than others. How heavy is the question that coupling answers. Coupling is how strongly the modules of a design depend on each other. The stronger the dependence, the more likely it is that a change in one place forces a change in another.
TRANSITION: Dissolve.

### Scene 24  ·  25:39 to 26:44  ·  65 sec  ·  ~157 words
VISUAL: [side-by-side] Left: a diner, a waiter and a menu, with a kitchen behind a door. Right: the same shape in Pulse terms, a screen, an operation called cancel, and a Booking behind a boundary.
MOTION: The diner talks to the waiter on "through the menu"; a red arrow tries to enter the kitchen on "walk into the kitchen"; the Pulse version fades in on "a few clear operations".
AVATAR: Picture-in-picture bottom-right, light and conversational.
CAPTION NOTES: Spell "interaction coupling" and "inheritance coupling".
NARRATION: The textbook describes two kinds of coupling. Interaction coupling is about messages between methods and objects. It ranges from none at all, through passing a simple value, passing a whole object, passing a flag that controls the other method, sharing a global, all the way to reaching into another class's private data. Inheritance coupling is about how tightly a subclass depends on its superclass. A change to the superclass reaches every subclass, so keep hierarchies shallow and superclasses stable. Here is the thing students get wrong. Coupling is not a sin to eliminate. A system whose modules never talked to each other would not be a system. The goal is low and visible coupling. Modules talk through a few clear operations, so a change stays on its own side of the line. Think of a restaurant. The diner talks to the waiter through the menu. The diner does not walk into the kitchen and rearrange the stoves.
TRANSITION: Push.

### Scene 25  ·  26:44 to 27:58  ·  74 sec  ·  ~179 words
VISUAL: [diagram-build] The left ladder of w08a-coupling-cohesion-ladders.svg builds rung by rung, from no direct coupling at the top in green to content coupling at the bottom in red.
MOTION: Rungs appear on "no direct coupling", "data coupling", "stamp coupling", "control coupling", "common coupling" and "content coupling" in turn.
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "stamp", "control", "common", "content". Show the Pulse example for each rung.
NARRATION: Let's climb down the coupling ladder with Pulse examples. At the top, no direct coupling. Instructor and MaintenanceRecord never call each other. Next, data coupling. Cancel takes a booking identifier, a simple value. Then stamp coupling. Cancel takes a whole Booking object but uses one field. Then control coupling. A call such as book session, true, where a flag decides which path the method runs. Then common coupling, where many classes read one shared global, such as the system clock. And at the bottom, content coupling, where one class edits another class's private data. Green at the top is good, red at the bottom is bad. The names of the middle rungs matter less than the ends, and the course textbook has its own exact list, so check it. What you must be able to do is look at a design and say which end of the ladder a dependency is on, and how to move it up one rung. Pass a value, not the whole object. Replace the flag with two operations. Replace the global with a parameter.
TRANSITION: Cut.

### Scene 26  ·  27:58 to 29:15  ·  77 sec  ·  ~185 words
VISUAL: [chart] A four-row table of Pulse modules with columns Ce, Ca and I builds beside a small arrow graph: MemberApp and CheckInConsole to BookingService to BookingStore.
MOTION: Counts fill in on "MemberApp has Ce of one", "BookingService has Ce of one and Ca of two" and "BookingStore has Ce of zero"; a green tick runs down the arrows on "the healthy direction".
AVATAR: Picture-in-picture bottom-right, precise.
CAPTION NOTES: Spell "efferent" and "afferent". Expand Ce as efferent coupling and Ca as afferent coupling on first use.
NARRATION: Sometimes you want a number. One simple way to count is by direction. For a module, efferent coupling, written Ce, is the number of modules it depends on. Afferent coupling, written Ca, is the number of modules that depend on it. Instability is Ce divided by the sum of Ca and Ce. Take a small Pulse example. MemberApp and CheckInConsole each depend on BookingService, and BookingService depends on BookingStore. MemberApp has Ce of one and Ca of zero, so instability is one. Same for the console. BookingService has Ce of one and Ca of two, so instability is one third. BookingStore has Ce of zero, so instability is zero. A stable module is one many things rely on, and a change there is felt widely. An unstable module is one nothing relies on, and that is fine, because nothing breaks when it changes. Every arrow here runs from a less stable module to a more stable one, the healthy direction. This measure comes from Robert C. Martin's writing on package design, not from the textbook, and it counts modules, not how strong each link is.
TRANSITION: Dissolve.

### Scene 27  ·  29:15 to 30:23  ·  68 sec  ·  ~165 words
VISUAL: [diagram-build] The right ladder of w08a-coupling-cohesion-ladders.svg builds from functional at the top to coincidental at the bottom, with three small callouts for method, class and generalization cohesion.
MOTION: The ladder rungs appear on "functional at the top" and "coincidental at the bottom"; the ClassSession callout shows on "two reasons to change"; the Instructor under StaffMember tick shows on "passes the is-a test".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "cohesion". Spell "generalization and specialization cohesion".
NARRATION: Now the other yardstick. Cohesion is how single-minded a module is. The textbook describes three kinds. Method cohesion asks whether a method does one thing. Confirm booking does. A method that rounds a fee, sends an email and prints a report does not, and the ladder on screen shows the scale from functional at the top to coincidental at the bottom. Class cohesion asks whether the attributes and operations of a class belong together. A ClassSession that also formats confirmation emails has two reasons to change, so it will be changed twice as often. Generalization and specialization cohesion asks whether the inheritance hierarchy makes sense. Instructor under StaffMember passes the is-a test. Equipment under StaffMember would not, and a subclass that ignores most of what it inherits is a sign of a forced hierarchy. Here is a handy test for any module. Describe what it does in one sentence without using the word and. If you need the word and, you probably have two modules.
TRANSITION: Push.

### Scene 28  ·  30:23 to 31:35  ·  72 sec  ·  ~174 words
VISUAL: [screen-recording] Screen recording of the coupling-ripple widget on the lecture page. The change menu is set to the confirmation email wording, cohesion is high, and only the Notifier lights up. Then cohesion is dragged to low and coupling to high, and the map lights up around Booking.
MOTION: The Notifier highlights on "Only the Notifier is touched"; the cohesion slider drags down on "I lower Booking's cohesion"; the map floods amber on "the check-in console and the member screen must be reviewed".
AVATAR: Picture-in-picture bottom-right, narrating over the recording.
CAPTION NOTES: Name the widget on screen: coupling ripple. Spell "Notifier" and "cohesion".
NARRATION: Coupling and cohesion pull against each other, and that is the trap. Put everything into one giant class and the coupling between classes drops to zero, while cohesion is ruined. Split everything into tiny classes and cohesion is perfect, while coupling climbs. The skill is balance. Let's see it in the coupling ripple widget on the lecture page. The map shows eight Pulse modules. A dashed arrow means a module calls an operation. A solid arrow means it reaches into the data inside another module. I choose the change, the confirmation email wording changes, with Booking cohesion high. Only the Notifier is touched, one module out of eight, at any coupling setting. Now I lower Booking's cohesion so Booking formats the email itself, and raise coupling. The same change now reaches Booking and every module tightly bound to it. The email wording had nothing to do with bookings, yet the check-in console and the member screen must be reviewed. That is what low cohesion costs, and tight coupling is how the cost is delivered.
TRANSITION: Cut.

### Scene 29  ·  31:35 to 32:43  ·  68 sec  ·  ~165 words
VISUAL: [screen-recording] The coupling-ripple widget again. The change is set to cancel now requires a reason, the coupling slider is dragged to zero, and the Booking screen and check-in console stay amber. Then the Tangled design and Clean design buttons are pressed in turn.
MOTION: The coupling slider drags to zero on "Drag the coupling slider all the way down"; the two screens stay amber on "still marked for review"; the readout panel scrolls into view on "Read the panel at the bottom".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Name the widget on screen: coupling ripple. Spell "cancel".
NARRATION: Now a different kind of change. I choose, cancel now requires a reason. This is a change to an operation, not to the inside of a class. Drag the coupling slider all the way down. Notice that the Booking screen and the check-in console are still marked for review. Loose coupling did not save them, because they call cancel. This is the lesson inside the lesson. Loose coupling limits a change to the callers of an operation. It cannot hide a change to the operation itself. That is why interfaces should be small and stable, and why the number of modules that depend on a module matters, which is exactly what afferent coupling counts. One more thing to try. Press the button called Clean design, then Tangled design, and watch the same internal change go from touching one module to touching most of the map. Read the panel at the bottom of the widget. It lists each link that carried the ripple, and says why.
TRANSITION: Dissolve.

### Scene 30  ·  32:43 to 33:07  ·  23 sec  ·  ~56 words
ROLE: recap
VISUAL: [slide] Recap card: Coupling is dependence, Cohesion is one job, Balance both.
MOTION: Lines build in on "Coupling", "cohesion" and "interface change".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None beyond the terms on screen.
NARRATION: Recap. Coupling is how strongly modules depend on each other, and cohesion is how single-minded a module is. Aim for low, visible coupling and high cohesion, and balance the two. Count efferent and afferent coupling to see which way dependencies run. Loose links limit an internal change, but they cannot hide a change to an interface.
TRANSITION: Cut.

## SEGMENT 8 [content]: Connascence
### Scene 31  ·  33:07 to 34:15  ·  68 sec  ·  ~165 words
VISUAL: [side-by-side] Left: a Booking record with status 3. Right: three module boxes, booking screen, check-in console and report, each with a thought bubble saying 3 means Waitlisted. A red crack runs through all three when the number changes.
MOTION: The three thought bubbles pop on "know that three means Waitlisted"; the crack runs on "Change the meaning of three"; the word connascence fades in on "That hidden agreement".
AVATAR: Picture-in-picture bottom-right, a little amused at the hidden agreement.
CAPTION NOTES: Spell "connascence" and show its phonetic hint, con-NAY-sense, once on screen.
NARRATION: Coupling and cohesion are useful, but they are blunt. Two designs can have the same coupling score and very different maintenance costs. Connascence is a sharper idea that generalizes both. Two components are connascent if a change to one requires a change to the other to keep the system correct. Notice the phrase, to keep the system correct. It is not about whether they call each other. It is about whether they have agreed on something that both must keep honoring. A classic Pulse example is a status code. Suppose the booking status is stored as a number, and the booking screen, the check-in console and the report all know that three means Waitlisted. Nothing in the code says so. The agreement lives in the heads of the people who wrote it. Change the meaning of three, and three modules break, none of them with an error message. That hidden agreement is connascence, and the more of it there is, the more fragile the system.
TRANSITION: Push.

### Scene 32  ·  34:15 to 35:25  ·  70 sec  ·  ~169 words
VISUAL: [diagram-build] Three dials labelled strength, locality and degree build on screen, then a small grid places a strong form inside one method versus across two systems, with a nightly file to the billing tool.
MOTION: Dials appear on "Strength", "Locality" and "Degree"; the nightly file arrow draws on "a nightly file that PBMS sends"; the locality dial swings to far on "stretched across two systems".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Expand PBMS on screen as Pulse Booking and Membership System. Spell "locality".
NARRATION: DWT describes connascence with three properties. Strength is how hard the dependency is to see and to fix. Stronger forms are worse. Locality is how close the connascent components are. The same method is close. Two classes in one package are further. Two separate systems are furthest. Degree is how many components are involved. Two is better than twenty. Put the three together and you get a working rule. Stronger forms across larger distances are worse. A strong agreement inside one small method is tolerable, because one person can see all of it at once. The very same agreement between two packages, or between PBMS and another system, is a maintenance trap. Imagine a nightly file that PBMS sends to the billing tool, where the receiver reads each field by its column number. That is a strong form, position, stretched across two systems, and any change to the file layout breaks billing. The strength is the same as in a single method. The locality is what makes it dangerous.
TRANSITION: Dissolve.

### Scene 33  ·  35:25 to 36:31  ·  67 sec  ·  ~161 words
VISUAL: [slide] A staircase table of static forms from weaker to stronger: name, type, meaning, position, algorithm, each with a Pulse example, and a bracket marked checked by compiler at the bottom steps and checked by nobody at the top.
MOTION: Steps appear on "name", "Type comes next", "Then meaning", "Then position" and "Then algorithm" in turn; the bracket slides in on "Each step up is harder to see".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "name, type, meaning, position, algorithm". Add the on-screen note: verify against DWT.
NARRATION: Connascence comes in forms. Static forms are visible by reading the code. From weaker to stronger, the usual list begins with name. Callers and a class agree on the name cancel. Rename it and every caller must change. Type comes next. Caller and callee agree that a booking date is a date and time, not text. Then meaning, our status code. Then position. A method called book takes three strings: member, session and studio. Swap two of them and the program compiles and books the wrong thing. Then algorithm. The screen and the server each count the seats left with their own copy of the formula, and the two copies must always agree. Notice that each step up is harder to see. A name is checked by the compiler. A meaning is checked by nobody. An algorithm duplicated in two places is checked only when someone remembers. The connascence of position will come back in the class and method design lectures.
TRANSITION: Push.

### Scene 34  ·  36:31 to 37:41  ·  70 sec  ·  ~169 words
VISUAL: [slide] A second staircase of dynamic forms: execution, timing, value, identity, each with a Pulse example, with a banner reading verify against DWT.
MOTION: Steps appear on "Execution means the order matters", "Timing means the clock matters", "Value means two values must change together" and "Identity means two modules"; the banner slides in on "verify against DWT".
AVATAR: Picture-in-picture bottom-right, serious but kind.
CAPTION NOTES: Spell "execution, timing, value, identity". Show the banner text exactly: verify against DWT.
NARRATION: Dynamic forms are only visible when the program runs, and they are the nastiest. Execution means the order matters. Confirm must run before check in, and the order is a hidden rule. Timing means the clock matters. The check-in window and the reminder email must agree about when class day starts. Value means two values must change together. A class's capacity and the booking limit that the screen enforces must always be updated as a pair. Identity means two modules must refer to the same object, not to two copies of it. If the screen and the server each hold their own copy of one Booking, an update to one is invisible to the other. A note of care. The textbook may list fewer forms than this, or order them differently. I have marked that on the lecture page with the words verify against DWT. The split between static and dynamic, and the idea that stronger is worse, are what matter. If the textbook's list differs, follow the textbook.
TRANSITION: Dissolve.

### Scene 35  ·  37:41 to 38:53  ·  72 sec  ·  ~174 words
VISUAL: [side-by-side] Three before and after pairs: status 3 becomes Waitlisted; three positional strings become a request with named fields; two copies of the seat formula become one operation. Beneath, three nested boxes labelled line, method, class.
MOTION: Each pair converts on "Replace the meaning-bearing code", "Replace a row of positional strings" and "Move the duplicated seat formula"; the nested boxes build on "level zero is a single line of code".
AVATAR: Picture-in-picture bottom-right, practical, then careful on the flag.
CAPTION NOTES: Spell "encapsulation". Show on screen: verify against DWT before quoting the three levels.
NARRATION: The repair is almost always the same. Turn a strong form into a weaker one. Replace the meaning-bearing code three with a named value, Waitlisted, and meaning becomes name. Replace a row of positional strings with named parameters or a small object, and position becomes name. Move the duplicated seat formula into one operation, and algorithm becomes name. Then keep strong connascence inside a module, where it is close and cheap, and keep whatever crosses a module boundary weak. That ties to encapsulation, the hiding of detail behind a boundary. The textbook describes three levels of encapsulation. As I read them, level zero is a single line of code, level one is a method, which wraps lines behind one name, and level two is a class, which wraps methods and attributes together. Careful. Some class notes word these levels differently, so I have flagged it on the page. Verify against DWT before you quote a definition in an exam. Either way the rule holds. Allow connascence inside a boundary and minimize it across one.
TRANSITION: Cut.

### Scene 36  ·  38:53 to 39:18  ·  25 sec  ·  ~60 words
ROLE: recap
VISUAL: [slide] Recap card: Change together, Strength locality degree, Strong to weak.
MOTION: Lines build in on "Connascence", "Static forms" and "stronger forms across larger distances".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None beyond the terms on screen.
NARRATION: Recap. Connascence means two components must change together to stay correct. Judge it by strength, locality and degree. Static forms run from name through type, meaning, position and algorithm, and dynamic forms include execution, timing, value and identity. Stronger forms across larger distances are worse, so turn strong forms into weaker ones and keep the strong ones inside a boundary.
TRANSITION: Cut.

## SEGMENT 9 [pause]: Pause and try: connascence
### Scene 37  ·  39:18 to 41:40  ·  142 sec  ·  ~53 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] Two code-like lines on screen: book, with three strings for member, session and studio; and a status test, if status equals two. A countdown clock sits beside them.
MOTION: The two lines appear on "three strings, member, session and studio" and "stored value equals two"; the clock starts on "Two minutes".
AVATAR: Picture-in-picture bottom-right, inviting.
CAPTION NOTES: Keep both lines on screen for the whole countdown.
PAUSE: 120
QUESTION: A front-desk screen calls book with three strings, member, session and studio, and it checks a booking's status by testing whether the stored value equals two. Name the form of connascence in each case, say which is stronger, and give one repair for each.
REVEAL: Three strings in fixed order: connascence of position; repair with named parameters or a small request object. Status equals two: connascence of meaning; repair with a named value Confirmed or an operation isConfirmed on Booking. In the usual ordering, position is the stronger of the two.
NARRATION: Pause the video and try this. A front desk screen calls book with three strings, member, session and studio, and it checks a booking's status by testing whether the stored value equals two. Name the form of connascence in each case, say which is stronger, and give one repair for each. Two minutes.
TRANSITION: Cut.

## SEGMENT 10 [content]: Design strategies: custom, packaged and outsourced
### Scene 38  ·  41:40 to 42:43  ·  63 sec  ·  ~153 words
VISUAL: [slide] The pause answer on screen as two before and after rows, then a toolkit strip: Verify, Layer, Coupling, Cohesion, Connascence. Beneath it a new question, Who builds this system, and from what?
MOTION: Row one converts on "Three strings in a fixed order"; row two converts on "Nobody states what two means"; the new question fades in on "Who is going to build this system".
AVATAR: Picture-in-picture bottom-right, then full-screen presenter for the turn to strategy.
CAPTION NOTES: Spell "connascence of position" and "connascence of meaning".
NARRATION: The answers. Three strings in a fixed order is connascence of position. Swap two of them and the program still compiles and books the wrong studio. The repair is named parameters, or a small request object whose fields have names, which turns position into name. Testing whether status equals two is connascence of meaning. Nobody states what two means, so the repair is a named value, Confirmed, or an operation such as is confirmed on Booking. In the usual ordering, position is the stronger of the two. Good. That finishes our design-quality toolkit. Verify the models, layer the classes, judge coupling, cohesion and connascence. Now we step back to a much bigger design question, one that comes before the first line of code. Who is going to build this system, and from what? That is the design strategy. There are three pure answers, and a fourth that mixes them. Let's meet the three.
TRANSITION: Dissolve.

### Scene 39  ·  42:43 to 43:53  ·  70 sec  ·  ~168 words
VISUAL: [side-by-side] Two cards: Custom development with a pencil and blueprint, Packaged software with a boxed product and a small add-on labelled workaround. Under each, a pros and cons pair.
MOTION: The custom card builds on "Custom development means building"; the packaged card on "Packaged software means buying"; the workaround add-on snaps on on "a custom add-on that connects to the package".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Expand ERP as enterprise resource planning on first use. Spell "workaround".
NARRATION: Custom development means building the system from scratch inside the organization. The upside is total control and flexibility. You get exactly the fit you specified. The cost is that you need both technical skill and functional knowledge in house, you need dedicated people working long hours, and starting from nothing carries high risk. Packaged software means buying something already written. Packages range from reusable components and small single-function tools to enormous all-in-one systems, called enterprise resource planning, or ERP. Most packages can be configured, which means adjusting settings, and some can be customized with new code. When a package cannot cover a need, teams build a workaround, a custom add-on that connects to the package to cover the gap. And connecting a package to the systems you already run, say a billing tool, is a critical step in its own right, not an afterthought. Packages are quick to start, but the vendor owns the roadmap, and the fit is the fit the vendor designed for the whole market.
TRANSITION: Push.

### Scene 40  ·  43:53 to 45:04  ·  71 sec  ·  ~172 words
VISUAL: [timeline] A short timeline for ClassSpot: today, then the end of the small-business tier at month eight, with a question mark over what Pulse does after. Beside it a card for Outsourcing with a contract icon and the words fixed fee plus ongoing charges.
MOTION: The outsourcing card builds on "Outsourcing means paying an outside firm"; the fee split shows on "ongoing variable charges follow"; the timeline marker slides to month eight on "ending its small-business tier".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "ClassSpot" and "outsourcing".
NARRATION: Outsourcing means paying an outside firm, whether a vendor, a developer or a service provider, to produce the system. Many decisions about how it is built pass to the supplier, so you need two-way communication and active vendor management. Outsourcing can be an alternative to custom development and to packages. Some organizations outsource to cut costs, and others to add value they could not create alone. Price needs care. An initial fixed fee is not the whole cost, because ongoing variable charges follow. Pulse Fitness already has a live lesson about the risk of depending on someone else's product. ClassSpot, the consumer package Pulse uses for booking, is ending its small-business tier on a date Pulse does not control. That is a risk of packaged software, and it does not disappear by buying a different package. A new vendor can sunset a product, raise a price or be bought. The contract and the exit plan matter as much as the features. Lecture eight B returns to this with total cost of ownership.
TRANSITION: Dissolve.

### Scene 41  ·  45:04 to 46:11  ·  67 sec  ·  ~161 words
VISUAL: [slide] The strategy decision table appears with three columns, Custom, Packaged, Outsourcing, and the first three rows filled: Business need, In-house experience, Project skills.
MOTION: Rows slide in on "Business need", "In-house experience" and "Project skills"; the column headers highlight in turn on "Custom fits when", "A package fits when" and "Outsourcing fits when".
AVATAR: Picture-in-picture bottom-right, steady.
CAPTION NOTES: Show each cell of the table in full on screen. Spell "strategic".
NARRATION: How do you choose? The textbook offers a table of five factors, and each factor says when a strategy tends to fit. Business need. Custom fits when the need is unique to the organization. A package fits when the need is common to many organizations. Outsourcing fits when the need is not central to the business. In-house experience. Custom fits when both business and technical expertise exist in house. A package fits when business expertise exists in house and the product supplies the technical side. Outsourcing fits when neither exists in house. Project skills. Custom fits when building skills in house is itself a goal. A package fits when the skills are not strategic, so there is no reason to develop them. Outsourcing fits when handing the work to someone else is a deliberate strategic choice. Read each row as a tendency, never a rule. A need that is common leans toward a package, but a lean is not a verdict.
TRANSITION: Push.

### Scene 42  ·  46:11 to 47:20  ·  70 sec  ·  ~168 words
VISUAL: [slide] The same table with the last two rows added, Project management and Time frame, then a stamp across the whole table reading tendencies, not scores.
MOTION: Rows slide in on "Project management" and "Time frame"; the stamp lands on "It gives tendencies, not scores"; a red strike through a sum row appears on "add up the cells".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Show the stamp text exactly: tendencies, not scores.
NARRATION: Project management. Custom fits when a skilled project manager and a proven method are in place, because nobody else will catch the mistakes. A package fits when a project manager can coordinate the vendor's work. Outsourcing fits when a senior manager, matching the scale of the deal, can manage the contract. Time frame. Custom fits when the schedule is flexible, because starting from nothing takes time. A package fits when the schedule is short, because the product already runs. Outsourcing fits when the schedule is short or flexible, depending on the firm. Now a warning about the table itself. It gives tendencies, not scores. You cannot add up the cells and declare a winner. The table narrows the field and tells you which questions to ask. It cannot tell you that the deadline is hard, that the budget is capped, or that one particular vendor has a product that does not fit your waitlist rules. Those are facts, and facts come from the case, not from a table.
TRANSITION: Dissolve.

### Scene 43  ·  47:20 to 48:26  ·  66 sec  ·  ~159 words
VISUAL: [slide] A numbered list of five habits builds: hard constraints first, treat each part on its own, honest about skills, full cost, write the decision down.
MOTION: Habits appear on "One", "Two", "Three", "Four" and "Five" in turn; the word hybrid highlights on "That mix is called a hybrid".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "hybrid". Show each habit as a short phrase.
NARRATION: So how do you use the table well? Five habits. One, start with the hard constraints, a date, a budget ceiling, a required scope, and drop any strategy that cannot meet them. No amount of fit buys back a missed deadline. Two, treat each part of the system on its own. Common needs lean toward a package and unusual needs toward custom work, so one system can use more than one strategy. That mix is called a hybrid, and it is the subject of Lecture eight B. Three, be honest about skills. A strategy that needs people you do not have is a hiring plan, not a strategy. Four, count the full cost, including what each option leaves undone and the running costs, not just the first price. Five, write down the decision and the assumptions behind it, so someone can review it later. If your assumptions turn out wrong, you will want to know which decision to revisit.
TRANSITION: Push.

### Scene 44  ·  48:26 to 49:31  ·  65 sec  ·  ~156 words
VISUAL: [whiteboard] The Pulse whiteboard gains a strategy panel: booking, waitlists and check-in on one side, equipment condition history on the other, with factor chips for need, skills, time and management and a question mark on project management.
MOTION: Chips attach on "Booking, waitlists and check-in are needs shared"; the staff table chip appears on "lists no developers"; the project management chip turns to a question mark on "is unanswered".
AVATAR: Picture-in-picture bottom-right, careful and even-handed.
CAPTION NOTES: Spell "Pulse Fitness". Show the line: tendencies only, decision in Lecture 8B.
NARRATION: Let's read the Pulse Fitness case packet against the table, and be careful to stay at the level of tendencies. Booking, waitlists and check-in are needs shared by many studio businesses. That leans toward a package. Equipment condition history across four studios is smaller and may be more particular to Pulse. The staff table lists no developers, only a small corporate team, which makes a pure custom build mean hiring first. The deadline is eight months from kickoff, with the strategy decision due in Month four, which is short. And the packet says nothing about how experienced Pulse's project management is, so that factor is unanswered. Do not fill the gap by guessing. Say it is unanswered and ask the sponsor. The packet itself leaves custom, packaged and outsourced open on purpose. So today we stop at the factors. In Lecture eight B we add costs, screens and a decision matrix, and we make the call.
TRANSITION: Dissolve.

### Scene 45  ·  49:31 to 49:52  ·  22 sec  ·  ~52 words
ROLE: recap
VISUAL: [slide] Recap card: Three strategies, Five factors, Constraints first.
MOTION: Lines build in on "Custom development", "Five factors" and "hard constraints come first".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None beyond the terms on screen.
NARRATION: Recap. Custom development gives control and demands skills. Packaged software is quick to start but ties you to a vendor's roadmap, and workarounds fill its gaps. Outsourcing moves decisions to a supplier and needs vendor management. Five factors favor each strategy. They are tendencies and not scores, and hard constraints come first.
TRANSITION: Cut.

## SEGMENT 11 [example]: Pulse Fitness worked example: Booking through the design transition
### Scene 46  ·  49:52 to 51:01  ·  69 sec  ·  ~166 words
VISUAL: [whiteboard] The running Pulse whiteboard shows four artifacts around a Booking box: the Check In at Front Desk use case, its sequence, the class model and the Booking state machine, with a two-column checklist headed Sufficient and Necessary.
MOTION: The four artifacts pin on "We gather four artifacts"; the session box gains a start time and a missing end time on "no end time"; a tick lands on the Necessary column on "status is how an object remembers".
AVATAR: Picture-in-picture bottom-right, focused.
CAPTION NOTES: Spell "ClassSession". Show the guard text: on class day, before class end.
NARRATION: Let's put one class, Booking, through the whole transition, using the six steps on the lecture page. Every layer and partition assignment I make is a design choice for illustration, not a canonical answer, so treat it as one reasonable answer among several. Step one, balance the models around Booking. We gather four artifacts: the Check In at Front Desk use case, the sequence for that flow, the class model and the Booking state machine. Now the two-direction check. Sufficient first. The state machine's check-in guard says on class day, before class end. So the session needs a start time and an end time. The Assignment four key gives ClassSession a start time and a capacity, but no end time. That is a gap. Add an end time, or a duration, and trace it to the guard. Necessary next. Booking has a status attribute. Is it justified? Yes. The state machine has seven states, and status is how an object remembers which one it is in.
TRANSITION: Push.

### Scene 47  ·  51:01 to 51:57  ·  56 sec  ·  ~135 words
VISUAL: [slide] A three-row review log appears: end time missing, spot opened has no receiver, class ends has no receiver, each with an owner column. Beside it, the isActive factoring from the earlier segment.
MOTION: Log rows write in on "spot opened and class ends", "an owner" and "is active on Membership"; the factored box merges on "the rule has one home".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "review log".
NARRATION: Two more findings. The events spot opened and class ends have no obvious operation on Booking. The team asks who sends them, and records the question. That gives us a short review log with three entries, each with an owner, written before design continues. Step two, factor. Both Book a Class and Schedule a Personal Training Session verify an active membership. We pull that into one operation, is active, on Membership, so the rule has one home. Notice the habit. We did not start by drawing boxes. We started by checking and writing down questions. In real projects, that log is the artifact that proves the analysis was reviewed. It is also what a new team member can read to understand why the model looks the way it does. Now step three, layers and partitions.
TRANSITION: Dissolve.

### Scene 48  ·  51:57 to 52:55  ·  59 sec  ·  ~142 words
VISUAL: [chart] A table of Pulse classes with columns Layer and Partition fills row by row, then the package diagram w08a-layered-architecture.svg appears beside it.
MOTION: Rows fill on "Member and Membership go in the problem domain", "StaffMember, Instructor and PersonalTrainer" and "BookingScreen and CheckInConsole go in the HCI layer"; a red arrow pointing out of the problem domain flashes and disappears on "Move the arrow, not the rule".
AVATAR: Picture-in-picture bottom-right, brisk.
CAPTION NOTES: Spell all class names as they appear on the lecture page table.
NARRATION: Step three, assign every class a layer and, in the problem domain, a partition. Member and Membership go in the problem domain, in a Membership partition. ClassSession, Booking and PersonalTrainingSession go in the problem domain, in a Booking partition, and so does the new BookingService. StaffMember, Instructor and PersonalTrainer go in the Staff partition. Equipment and MaintenanceRecord go in the Equipment partition. Studio is shared. Then the classes that analysis never had. BookingScreen and CheckInConsole go in the HCI layer. BookingStore goes in data management. NotifyGateway and PaymentGatewayAdapter go in physical architecture. And Date, DateTime and Decimal belong to the foundation, used by every package. Check your table against the rule. Does any arrow leave the problem domain toward a screen, a store or a gateway? If it does, you have drawn the architecture upside down. Move the arrow, not the rule.
TRANSITION: Push.

### Scene 49  ·  52:55 to 53:55  ·  60 sec  ·  ~144 words
VISUAL: [side-by-side] Left: CheckInConsole reading booking status and testing equals two, in red. Right: the repaired design where the console calls BookingService, which calls Booking is confirmed, in green.
MOTION: The red test line appears on "testing whether it equals two"; it is replaced on "a named value, Confirmed"; the console arrow redraws to BookingService on "no longer reaches into the data at all".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "isConfirmed" as is confirmed. Spell "connascence of meaning".
NARRATION: Step four, judge the design. A first draft has the CheckInConsole reading the booking's status field and testing whether it equals two. That reaches into Booking's data, the tight end of the coupling ladder, and it is connascence of meaning, because the console must know that two means Confirmed. If Pulse later splits Confirmed into two states, the console breaks silently. The repair has two moves. First, a named value, Confirmed, which turns meaning into name. Second, an operation on Booking, is confirmed, so the console no longer reaches into the data at all. Now the console talks to BookingService, BookingService talks to Booking, and on the package diagram every arrow runs toward the problem domain. This is also a cohesion win. Booking is the only class that has to know what its status values mean, and that is exactly one reason to change.
TRANSITION: Dissolve.

### Scene 50  ·  53:55 to 55:01  ·  66 sec  ·  ~160 words
VISUAL: [chart] A seven-row table of Ce, Ca and instability for BookingScreen, CheckInConsole, BookingStore, BookingService, Booking, Membership and ClassSession fills in, beside a bar chart of the instability values from one down to zero.
MOTION: Bars grow on "instability is one", "three over five, which is zero point six" and "one third, about zero point three three"; arrows turn green on "Every arrow runs from higher instability to lower".
AVATAR: Picture-in-picture bottom-right, precise.
CAPTION NOTES: Show the formula on screen: I equals Ce divided by Ca plus Ce. Spell "efferent" and "afferent".
NARRATION: Step five, count. Take the draft after the repair. BookingScreen and CheckInConsole depend on BookingService. BookingService depends on Booking, Membership and ClassSession. Booking depends on ClassSession. And BookingStore depends on Booking. Now compute. BookingScreen, CheckInConsole and BookingStore each have Ce of one and Ca of zero, so instability is one. BookingService has Ce of three and Ca of two, so instability is three over five, which is zero point six. Booking has Ce of one and Ca of two, one third, about zero point three three. Membership has Ce of zero and Ca of one, so instability zero. ClassSession has Ce of zero and Ca of two, also zero. Now read the table, not just the arithmetic. Every arrow runs from higher instability to lower. The modules most likely to change, the screens and the store, are the ones nothing else depends on. And the modules everything leans on, ClassSession and Membership, depend on nothing. That is a healthy shape.
TRANSITION: Push.

### Scene 51  ·  55:01 to 55:57  ·  55 sec  ·  ~134 words
VISUAL: [whiteboard] The finished Pulse whiteboard: review log, partitions, layered packages and the repaired console, with a final panel reading Strategy: booking and equipment are different needs.
MOTION: Whiteboard zooms out on "We verified before we drew"; the strategy panel appears on "Booking and waitlists are common needs"; a tick runs down the five steps on "We counted, instead of arguing".
AVATAR: Picture-in-picture bottom-right, satisfied and wrapping up.
CAPTION NOTES: Spell "Lecture 8B" as Lecture eight B on first spoken use.
NARRATION: Step six, strategy, in one line. Booking and waitlists are common needs. Equipment tracking is a different kind of need. So do not assume that one strategy must fit both. Hold that thought for Lecture eight B. Now look at what the worked example did. We verified before we drew. We factored a shared rule into one place. We gave every class a layer and kept the arrows pointing at the problem domain. We replaced a hidden agreement with a name. And we counted, instead of arguing. None of those steps needed code. Every one was a change to a diagram or a sentence. That is why design review is cheap, and why a defect found here costs minutes, where the same defect found after go-live costs a Saturday morning at the front desk.
TRANSITION: Dissolve.

## SEGMENT 12 [mistakes]: Common mistakes
### Scene 52  ·  55:57 to 56:50  ·  53 sec  ·  ~129 words
VISUAL: [slide] Two mistake cards: Verification as a one-time sign-off, and Abstracting by looks, each with a red cross and a green fix underneath.
MOTION: Cards appear on "The first is treating verification" and "The second is abstracting by looks"; the green fixes slide in on "Rerun the necessary and sufficient checks".
AVATAR: Picture-in-picture bottom-right, brisk but friendly.
CAPTION NOTES: Spell "is-a".
NARRATION: Five common mistakes, and we will go through them quickly. The first is treating verification as a one-time sign-off. Models change all through analysis and design. A new waitlist rule alters the use case, the sequence, the state machine and the class model, usually on different days. Rerun the necessary and sufficient checks after every significant change, not once at the end. The second is abstracting by looks. Pulling two classes under one superclass because they share an attribute name creates a hierarchy that fails the is-a test. The subclasses inherit things they do not want, and every later change to the superclass reaches classes that never needed it. Ask whether every Instructor really is a kind of StaffMember, and keep two classes separate when the answer is no.
TRANSITION: Cut.

### Scene 53  ·  56:50 to 57:43  ·  53 sec  ·  ~128 words
VISUAL: [slide] Two more mistake cards: Screens or database commands inside problem-domain classes, and Low coupling as the only goal, each with a red cross and a green fix.
MOTION: Cards appear on "The third mistake" and "The fourth"; a restaurant icon with no waiters appears on "Remove the waiters".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "human-computer interaction".
NARRATION: The third mistake is putting screens or database commands into problem-domain classes. A Booking that builds a confirmation message, or writes its own database statements, has taken on human-computer interaction and data management work. Then every change to a screen or a table means opening the class that holds the business rules. The fourth is treating low coupling as the only goal. Merge everything into one class and the coupling between classes is zero, but the class becomes a junk drawer. Aim for modules that each do one thing and talk through few, clear operations. Remember the restaurant. The menu is a narrow interface, and the kitchen is cohesive. Remove the waiters and let the diners cook, and coupling is zero, but you no longer have a restaurant.
TRANSITION: Cut.

### Scene 54  ·  57:43 to 58:39  ·  56 sec  ·  ~136 words
VISUAL: [slide] A fifth mistake card: Choosing a strategy by habit or by price alone, beside a small checklist of three questions: what is decided, what facts bound it, who lives with it.
MOTION: The card appears on "The fifth mistake"; the three questions tick in on "what is being decided", "what facts bound the decision" and "who will live with it".
AVATAR: Picture-in-picture bottom-right, sincere.
CAPTION NOTES: None beyond the terms on screen.
NARRATION: The fifth mistake is choosing a strategy by habit or by price alone. Some teams always build because they like to build. Some always buy because a package looked cheap. Neither is analysis. The selection factors are a checklist to reason with, and a hard constraint, a date or a budget ceiling, overrides any strategy's fit. A strategy that wins on every factor but arrives after the deadline is not a candidate. And watch for the opposite trap, believing that a package means no work. It means a different kind of work, configuration, integration, workarounds and vendor management, and Pulse will still have to do it. If you carry one habit out of this lecture, make it this one. Ask what is being decided, what facts bound the decision, and who will live with it afterward.
TRANSITION: Dissolve.

## SEGMENT 13 [summary]: Summary and what comes next
### Scene 55  ·  58:39 to 59:44  ·  65 sec  ·  ~156 words
VISUAL: [slide] A one-slide map of the lecture: Verify, Reshape, Layer, Judge, Acquire, with the Pulse whiteboard thumbnail behind it.
MOTION: Each stage lights up on "starts by checking", "Factoring, abstraction and refinement", "Layers add the environment", "Coupling, cohesion and connascence" and "three strategies" in turn.
AVATAR: Full-screen presenter, warm and summarizing.
CAPTION NOTES: Spell "efferent" and "afferent".
NARRATION: Let's pull it together. Design turns the analysis models into a blueprint, and it starts by checking that those models agree. Fidelity asks whether the models tell one story. Balancing asks whether functional, structural and behavioral models support each other, in both the necessary and the sufficient direction. Factoring, abstraction and refinement reshape the class model without changing what it says, and partitions group the classes that collaborate. Layers add the environment: foundation, problem domain, data management, human-computer interaction and physical architecture. On a package diagram, screens, stores and gateways depend on the problem domain, and the problem domain depends only on the foundation. Coupling, cohesion and connascence judge the result. Aim for modules that do one thing, and for dependencies that are few, weak and close. Count efferent and afferent coupling to see which way the arrows run. And three strategies, custom, packaged and outsourced, each fit particular conditions of need, skills, management and time.
TRANSITION: Dissolve.

### Scene 56  ·  59:44 to 60:48  ·  64 sec  ·  ~155 words
VISUAL: [slide] Preview card for Lecture 8B: Design strategy in depth and design-model review workshop, with three bullets: costs and screens, hybrid, model review workshop; and a note for Lab 04, Coupling and Cohesion Analyzer.
MOTION: Bullets build on "weigh custom, packaged, outsourced and hybrid options", "a workshop that reviews a whole set of models" and "Lab four"; the widget icon pulses on "try the coupling ripple widget once more".
AVATAR: Full-screen presenter, friendly sign-off.
CAPTION NOTES: Spell "Lecture 8B" as Lecture eight B. Lab 04 is the Coupling and Cohesion Analyzer.
NARRATION: Next time, Lecture eight B, Design strategy in depth and design-model review workshop, picks up exactly where the selection table stops. We weigh custom, packaged, outsourced and hybrid options for Pulse Fitness against the deadline, the budget ceiling and total cost of ownership, and we find out why a hybrid may be the only option that survives the case's hard constraints. Then we run a workshop that reviews a whole set of models, using the checks you learned today. Lab four, the Coupling and Cohesion Analyzer, is assigned this week, and its due date is on the week overview. Before you come, keep your Assignment four class diagram and the Booking state machine to hand, because review checks are easiest to learn on models you drew yourself. And try the coupling ripple widget once more on your own. Pick a change, break it with tight coupling, then repair it. See you in Lecture eight B.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: Pulse Fitness, Week 8 Lecture A, Moving to design
- Definitions: validate (the right thing) and verify (the thing right); fidelity; balancing with the labels Necessary and Sufficient
- Table of five balancing checks with Pulse Fitness examples
- Partition boxes: Booking, Membership, Staff, Equipment, shared Studio
- Layer cards: Foundation, Problem domain, Data management, HCI, Physical architecture, with the Pulse class names
- Package diagram labels: dependency arrows run from dependent to depended-on; the problem domain never points outward
- Coupling and cohesion ladders; formula I equals Ce divided by Ca plus Ce
- Connascence: strength, locality, degree; static and dynamic form lists; banner "verify against DWT"
- Strategy decision table with five factors and the stamp "tendencies, not scores"
- Review log of three findings; Layer and partition table; Ce, Ca and instability table
- Preview card: Lecture 8B and Lab 04, Coupling and Cohesion Analyzer

## ASSETS NEEDED
- Export diagrams from the site: w08a-layered-architecture.svg, w08a-factoring.svg, w08a-coupling-cohesion-ladders.svg
- Screen-record the coupling-ripple widget: email wording change with high then low Booking cohesion, the cancel reason change with coupling at zero, and the Tangled design and Clean design buttons
- Build the running Pulse Fitness whiteboard: Booking box, state machine, partitions, layered packages and the review log
- B-roll ideas: a restaurant pass-through window between diner and kitchen, a front-desk tablet at a studio, a stack of paper binders for the old equipment records
- Strategy decision table graphic built from the table on the lecture page

## CHAPTER LIST
- 00:00 Cold open: A fifth studio and a question nobody can answer
- 01:12 What you will be able to do
- 02:10 From analysis to design: verifying the models
- 08:43 Factoring, abstraction, refinement and partitions
- 14:55 Layers and the package diagram
- 22:09 Pause and try: layers
- 24:31 Coupling and cohesion
- 33:07 Connascence
- 39:18 Pause and try: connascence
- 41:40 Design strategies: custom, packaged and outsourced
- 49:52 Pulse Fitness worked example: Booking through the design transition
- 55:57 Common mistakes
- 58:39 Summary and what comes next

