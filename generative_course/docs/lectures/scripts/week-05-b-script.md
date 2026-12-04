# Week 05 · Lecture B script: Business modelling and UML: object-oriented ideas and use-case diagrams

STATUS: deck-based
WORDS: 8000
RUNTIME: 59:10

## SEGMENT 1 [cold-open]: Three shapes on the back of a page
### Scene 1  ·  00:00 to 01:17  ·  77 sec  ·  ~187 words
VISUAL: [slide] Title card "Business modelling and UML", then an illustration of a front desk at the Harbor studio with a stapled requirements summary and a hand sketching on its back.
MOTION: Title builds in on "Pulse Fitness"; a stick figure, an oval and a rectangle draw themselves on "draw three things".
AVATAR: Full-screen presenter for the first sentences, then picture-in-picture bottom-right. Warm and a little wry.
CAPTION NOTES: Spell "Pulse Fitness", "Harbor" and "Renee Okafor" exactly. Expand UML as "Unified Modeling Language" on first use.
NARRATION: It is a Tuesday evening at the Harbor studio, and Renee Okafor, the owner of Pulse Fitness, is reading a twelve page requirements summary at the front desk. She looks up and asks you, the systems analyst, a fair question. If I sign this, what exactly will a member be able to do? You start explaining. Members book classes, and there is a waitlist, and the front desk checks people in, and equipment problems get logged. Then you notice her attention drifting. So you flip the page over and draw three things. A stick figure labeled Member. An oval labeled Book a Class. A line between them. You add an oval for the waitlist, and then a box around everything, labeled Pulse Booking and Membership System. Renee taps the box and asks, so payments are not in here? Exactly right, and that is the moment the project becomes real to her. Today you learn to draw that picture properly. We will cover why analysts build models, the Unified Modeling Language, the ideas behind object-oriented thinking, and the use case diagram, including the difference between include and extend.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:17 to 02:11  ·  53 sec  ·  ~129 words
VISUAL: [slide] Five numbered objectives appear one at a time on a clean card, with an Assignment 3 badge and a Lab 01 badge in the corner.
MOTION: Each objective builds in on its number; the two badges slide in on "assignment three".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Spell "Assignment 3" and "Lab 01" as written on the page. Say "use case diagram" without a hyphen when spoken.
NARRATION: By the end of this lecture you should be able to do five things. First, explain what a model keeps and what it leaves out, and keep two questions apart that students often blur, structure versus behavior, and black box versus white box. Second, pick the right diagram for a question about Pulse Fitness. Third, define encapsulation, abstraction, inheritance and polymorphism with real classes, and compare object-oriented, procedural and functional styles. Fourth, draw a use case diagram with actors, a system boundary, and the four relationships, and defend every one. Fifth, use the five step method to produce the material that Assignment three asks for. Assignment three, your use case model, and Lab one, a program that checks use case models, both start this week. Everything today feeds them.
TRANSITION: Cut.

## SEGMENT 3 [content]: Why we model
### Scene 3  ·  02:11 to 03:26  ·  76 sec  ·  ~183 words
VISUAL: [slide] Four large words appear in a square: Understand, Explain, Predict, Communicate. A faint tangle of Pulse Fitness notes sits behind them.
MOTION: Each word lights up on "understand", "explain", "predict" and "communicate" in turn; the tangle fades on "nobody can keep all that in mind".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "systems analyst" as two words. No acronyms in this scene.
NARRATION: Let's begin with the plain question. Why do we model at all? A model does four jobs. It helps you understand something too tangled to hold in your head. It helps you explain that thing to people who do not share your vocabulary. It helps you predict what a change would do before you pay for the change. And it helps you communicate what everyone agreed to, to the people who must build it and test it. Pulse Fitness is a good example of the tangle. Four studios. Three tools that do not talk to each other. A dozen groups of stakeholders, from instructors who love the old booking app to a sponsor watching the budget. Nobody can keep all of that in mind at once, and nobody should try. A model is the place where the tangle gets put down on a page, where you can point at it, argue about it, and fix it while fixing is still cheap. That last part is the real payoff. A misunderstanding found on paper costs an afternoon. Found in production, it costs a release.
TRANSITION: Push.

### Scene 4  ·  03:26 to 04:41  ·  75 sec  ·  ~181 words
VISUAL: [side-by-side] Left, a city transit map with only lines and stops. Right, an aerial photograph placeholder of the same city, cluttered. A caption under each.
MOTION: The transit map slides in on "a map is useful"; a strike-through wipes across the photograph on "a copy is as hard to understand"; a Pulse Fitness classroom sketch replaces both on "the paint colour".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "colour" as "color" in captions to match American English. No acronyms.
NARRATION: Here is the idea that everything else rests on. A model never matches reality. It always reduces it. Think of a transit map. It shows lines and stops and almost nothing else, and that is exactly why it works. A photograph of the same city holds far more detail, and you could not use it to plan a trip. Modelling always means choosing what to emphasize and what to leave out. A model of Pulse Fitness for a booking discussion shows members, classes and bookings. It leaves out the paint color of the studios. There are two ways to fail. If you include everything, you have built a copy of the business, and a copy is just as hard to understand as the original. If you leave out the wrong things, you build a system that solves a problem nobody had. That is why modelling is done with stakeholders and not around them. The front desk associate knows which details matter, and the owner knows which ones are expensive. You decide what to keep by asking what the model is for.
TRANSITION: Dissolve.

### Scene 5  ·  04:41 to 05:56  ·  74 sec  ·  ~180 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard starts. A line down the middle is labeled Structure on the left and Behavior on the right. The left side lists Member, Membership, ClassSession and Booking. The right lists book, fill, spot opens, promote.
MOTION: The left column fills noun by noun on "what the system is made of"; the right column fills verb by verb on "what happens over time"; an arrow links "Booking" to "promote" on "Booking is in both".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "ClassSession" as one word with a capital S. Spell "Booking" with a capital B when it is the class.
NARRATION: Now the first of two questions that run through every modelling effort. Structure asks, what is the system made of, and how do the parts relate? At Pulse Fitness there are members, memberships, class sessions and bookings, and one member can hold many bookings. A structural model is a snapshot of the pieces. Behavior asks, what happens over time? A member books a class. The class fills. Someone cancels, a spot opens, and the first person on the waitlist is promoted. A behavioral model shows actions, order, messages and changes of state. Notice that the same thing can appear in both. The booking is a piece in the structural model, and it is the subject of the story in the behavioral one. This whiteboard will grow through the lecture, so I want you to remember the left side and the right side. Left is the things, and the way they hold together. Right is the things happening. Those two columns are the two big families of diagram that UML gives us, and we meet them properly in a few minutes.
TRANSITION: Cut.

### Scene 6  ·  05:56 to 07:07  ·  72 sec  ·  ~173 words
VISUAL: [diagram-build] The whiteboard grows a second axis across the top, labeled "How much of the inside is shown?" with Black box on the left and White box on the right, making a two by two grid.
MOTION: The new axis slides in on "a different question"; two cells light up on "use case diagram" and "sequence diagram"; a red tag appears across the old labels on "that pairing is not accurate".
AVATAR: Picture-in-picture bottom-right, careful and clear.
CAPTION NOTES: Spell "black box" and "white box" as two words each. Say "use case" without a hyphen.
NARRATION: The second question is about visibility. A black box view treats the system as closed and describes only what crosses its edge. A white box view opens the box and shows what is inside. Now, some course notes pair these up, saying structure is white box and behavior is black box. That pairing is not accurate, and I want to fix it now, because it will confuse you later. Structure versus behavior is about which aspect of the system you describe. Black box versus white box is about how much of the inside you reveal. They are separate axes, and any combination can exist. A use case diagram is behavioral and black box, because it shows what the system does for people and never opens it. A sequence diagram showing messages between a member and the system as a whole is also black box. A sequence diagram showing messages among the system's internal parts is white box. Same family, different level. When you name a diagram, name both its family and its level.
TRANSITION: Push.

### Scene 7  ·  07:07 to 07:29  ·  22 sec  ·  ~53 words
VISUAL: [slide] A recap card: "Models reduce reality. Structure: what it is made of. Behavior: what happens. Black box and white box: how much is shown."
MOTION: Lines build on "reduce", "made of" and "how much".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling "black box" and "white box".
ROLE: recap
NARRATION: Quick recap. A model reduces reality to what matters for a purpose. Structure describes what a system is made of, and behavior describes what happens over time. Black box and white box are a separate question about how much of the inside is shown, so never use one pair to mean the other.
TRANSITION: Cut.

## SEGMENT 4 [content]: UML, views and the five business models
### Scene 8  ·  07:29 to 08:38  ·  69 sec  ·  ~167 words
VISUAL: [slide] A UML logo-free title card, "Unified Modeling Language", with a tree: UML at the top splitting into Structure diagrams and Behavior diagrams.
MOTION: The tree draws itself on "two families"; the OMG label appears beside the title on "Object Management Group".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand UML as "Unified Modeling Language" and OMG as "Object Management Group" on first use in this scene.
NARRATION: The Unified Modeling Language, or UML, is a standard visual notation for describing software systems with words and pictures. It is maintained by the Object Management Group, an international consortium that promotes open standards for object-oriented technology. The point of a standard is that a diagram drawn by an analyst in one company can be read by a developer in another, with no translator in between. Two things to keep straight. UML is a notation, not a method. It tells you how to draw an oval or an arrow, not what process to follow. And it is not a single diagram. Version two defines fourteen diagram types, which fall into two families that match what we just said. Structure diagrams show what a system is made of. Behavior diagrams show what happens over time. This course draws a handful of them, and I will tell you where each one lands in the schedule as we go, so that you always know how today fits into the rest.
TRANSITION: Dissolve.

### Scene 9  ·  08:38 to 09:45  ·  67 sec  ·  ~161 words
VISUAL: [diagram-build] The diagram w05b-uml-families.svg builds from the root: the two group boxes first, then the shaded boxes with their week labels.
MOTION: Group boxes appear on "structure diagrams" and "behavior diagrams"; shaded diagrams light up one by one on "class", "use case" and "sequence"; the footnote slides in on "a different question".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "state machine" as two words. Spell "week six" and "week seven" in captions.
NARRATION: Here are the families, with the diagrams this course draws shaded. On the structure side you will meet the class diagram in week six, the package diagram when we discuss design, and the deployment diagram when we discuss physical architecture. On the behavior side the use case diagram arrives today. The activity diagram and the state machine diagram come in week seven, and so does the sequence diagram, which belongs to a subgroup called interaction diagrams. There are other diagram types we will not draw, but they sit in the same tree, so you will recognize them when you see them. Notice the footnote at the bottom, which repeats what we just fixed. Black box and white box is a different question from the family a diagram belongs to. A use case diagram sits in the behavior family and treats the system as a black box on purpose. Keep that sentence in mind, because the next scene is about exactly that.
TRANSITION: Push.

### Scene 10  ·  09:45 to 10:57  ·  72 sec  ·  ~174 words
VISUAL: [slide] Two lines of text on a card: "Analysis: what must the system do for the business?" and "Design: how will we build it?" A database schema icon sits to the side with a single window.
MOTION: Phase cards slide in on "analysis" and "design"; the database icon dims on "one view, of data".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "deployment" correctly. No acronyms.
NARRATION: UML also lets you look at one system through several views. A structure view, a behavior view, and a deployment view that shows where software actually runs. Each diagram is a window onto the system, and no single window shows everything. Compare that to a database design, which gives you one view only, the data. A system is more than its data, and the views are how UML says so. Which diagrams you draw also depends on the phase of the project. During analysis, diagrams stay at the business level and answer, what must the system do for the business? During design, the same diagrams gain technology detail and answer, how will we build it? So a class diagram in week six is mostly about business things, like members and bookings. A class diagram later in the project will carry types, visibility and database concerns. Same notation, different altitude. Beginners sometimes think each diagram type belongs to exactly one phase. In practice, you refine the same models as you move from analysis toward design.
TRANSITION: Cut.

### Scene 11  ·  10:57 to 12:05  ·  67 sec  ·  ~163 words
VISUAL: [side-by-side] The diagram w05b-two-views.svg with the two panels shown together. The left panel is outlined first, then the right.
MOTION: The closed box appears on "a closed box"; messages draw in on "book a class" and "charge fee"; the box opens to reveal parts on "opening the box".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "PBMS" and expand it as "Pulse Booking and Membership System" on first use. Spell "front-desk console" with a hyphen.
NARRATION: One model can be looked at from outside or from inside. The external view is how a customer, a business partner or another system sees the business. We take the role of the member, or of the payment gateway, and the system stays a black box. You describe it only by what goes in and what comes out. Here, a member sends a request to book a class, and the Pulse Booking and Membership System, or PBMS, sends a charge request to the gateway. You do not see how it decides anything. The internal view opens the box. Now you see the booking records, the capacity rules, the membership records, and the front desk console that associates use all day. Employees and tools appear as parts of the business, and the way work flows between them matters. An analyst moves back and forth. Starting outside keeps you honest about what the business actually needs. Moving inside lets you decide how to deliver it.
TRANSITION: Dissolve.

### Scene 12  ·  12:05 to 13:08  ·  64 sec  ·  ~154 words
VISUAL: [diagram-build] The diagram w05b-five-models.svg builds a row at a time. The first three rows appear: structure, functions, processes.
MOTION: Rows slide in on "structure", "functions" and "processes"; the diagram name in each row is underlined on "class diagram", "use case diagram" and "activity diagram".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "use case diagram" without a hyphen. Spell "life cycle" as two words.
NARRATION: Business analysts tend to ask five questions about an organization, and UML gives one diagram type for each. The first is business structure. What things does the business keep track of, and how are they related? That is the class diagram. At Pulse Fitness it holds members, class sessions and bookings, with a member holding zero or more bookings. The second is business functions. What does the system do for whom, seen from outside? That is the use case diagram, and it is today's focus. A member books a class. An associate checks a member in. The third is business processes. In what order does the work happen, and who does each step? That is the activity diagram, and it shows the path from choosing a class to being checked in, with swim lanes for who does what. Three questions, three diagrams. Notice the first is structure and the second and third are behavior.
TRANSITION: Push.

### Scene 13  ·  13:08 to 14:15  ·  67 sec  ·  ~162 words
VISUAL: [diagram-build] The remaining two rows of w05b-five-models.svg appear, then four colored threads connect the rows through a single word, "cancel".
MOTION: Rows slide in on "life cycle" and "information flows"; four colored threads draw across the rows on "one behavior, four pictures".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "NoShow" as one word with a capital S. Say "state machine diagram" in full.
NARRATION: The fourth question is the life cycle of one kind of object. Which states does it pass through, and what moves it from one to the next? That is the state machine diagram. A Pulse Fitness booking goes from requested to confirmed or waitlisted, then on to checked in and completed, or to cancelled, or to no show. The fifth question is information flows. Which messages pass between parties, and in what order? That is the sequence diagram, for example the messages among the member, the booking service and the payment gateway. Here is why this matters. These five models are not separate chapters. They describe one business from five angles, and they must agree. The operation named cancel on the Booking class, the cancel step in the booking activity, the transition to cancelled on the state machine, and the cancel message in a sequence diagram are the same behavior, drawn four ways. If your pictures disagree, a requirement is wrong somewhere.
TRANSITION: Cut.

### Scene 14  ·  14:15 to 14:41  ·  25 sec  ·  ~61 words
VISUAL: [slide] Recap card with five rows reduced to five short phrases: Structure, class. Functions, use case. Processes, activity. Life cycle, state machine. Flows, sequence.
MOTION: Rows build on "structure", "functions" and "flows".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "state machine" as two words.
ROLE: recap
NARRATION: Quick recap. UML is a standard notation with a structure family and a behavior family. One model has an external, black box view and an internal, white box view. Five business models map to five diagrams. Class for structure, use case for functions, activity for processes, state machine for life cycles and sequence for information flows, and all five must agree.
TRANSITION: Dissolve.

## SEGMENT 5 [pause]: Pause and try: which diagram answers which question
### Scene 15  ·  14:41 to 17:14  ·  153 sec  ·  ~80 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card listing four numbered questions from a studio manager, with a countdown ring.
MOTION: Countdown ring fills over the pause on "two minutes".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "studio manager". Spell "check in" as two words when used as a verb.
NARRATION: Pause the video and try this. A studio manager asks four questions about the system. For each, name the business model and the UML diagram that answers it. One, which states can a booking be in, and what moves it between them? Two, who can do what with the system? Three, what does a booking hold, and what is it linked to? Four, in what order do the member and the associate act at check in? You have two minutes.
PAUSE: 120
QUESTION: A studio manager asks four questions. Name the business model and the UML diagram that best answers each. 1) Which states can a booking be in, and what moves it between them? 2) Who can do what with the system? 3) What does a booking hold, and what is it linked to? 4) In what order do the member and the associate act at check in?
REVEAL: Question 1 is the object life cycle, so a state machine diagram. Question 2 is functions, so a use-case diagram. Question 3 is structure, so a class diagram. Question 4 is process, so an activity diagram, with swimlanes for who does each step. A sequence diagram would answer a different question: which messages pass between parties.
TRANSITION: Dissolve.

### Scene 16  ·  17:14 to 18:29  ·  75 sec  ·  ~182 words
VISUAL: [side-by-side] The four questions on the left, each connected by a line to one of five diagram thumbnails on the right. Question four has a ghost line to the sequence thumbnail that fades out.
MOTION: Lines draw one at a time on "state machine", "use case" and "class diagram"; the ghost line to the sequence thumbnail fades on "a different question".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Say "state machine" and "use case" without hyphens in speech. Spell "swim lanes" as two words.
NARRATION: Here is how that comes apart. Question one asks about states and what moves a booking between them. That is an object life cycle, so the state machine diagram. Question two asks who can do what. That is business functions, so the use case diagram, which is today's subject. Question three asks what a booking holds and what it is linked to. That is structure, so a class diagram. Question four is the tricky one. Order of actions, by two different people, suggests an activity diagram with swim lanes, one lane for the member and one for the associate. Some of you may have said sequence diagram, and that is a reasonable thought, because both show order. The difference is what they emphasize. An activity diagram follows the work and who does each step. A sequence diagram follows messages between specific parties. If the manager had asked, which messages go to the payment gateway and in what order, that would be a sequence diagram. Read the question for its verb. States, who can do what, what it holds, and what comes next.
TRANSITION: Cut.

## SEGMENT 6 [content]: Object-oriented thinking
### Scene 17  ·  18:29 to 19:35  ·  66 sec  ·  ~159 words
VISUAL: [slide] A Booking class box on the left, three small object cards on the right labeled Maria's booking, Dev's booking and Ana's booking, each with different values.
MOTION: Object cards fan out of the class on "the template"; each card's status value is highlighted on "Confirmed", "Waitlisted" and "Cancelled".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Booking" with a capital B for the class. Names Maria, Dev and Ana.
NARRATION: Most UML models describe a system as a collection of cooperating objects, so we need the vocabulary. An object is one self-contained thing that holds data, which we call attributes, and holds the operations that work on that data. A class is the template. It says what attributes and operations every object of one kind has, while each object holds its own values. The class Booking says that every booking has an identifier, a status and a creation time, and that a booking can be confirmed, waitlisted, cancelled and checked in. Maria's booking for Tuesday's cycling class is Confirmed. Dev's booking for the same class is Waitlisted. Ana's, from last week, is Cancelled. Three objects, one class. This pairing is why object-oriented analysis maps so well onto business. The things a business keeps track of, members, classes, bookings, equipment, are naturally objects. The promised benefits are reuse, the ability to grow, and a structure that mirrors the real business.
TRANSITION: Push.

### Scene 18  ·  19:35 to 20:44  ·  70 sec  ·  ~168 words
VISUAL: [diagram-build] The diagram w05b-oo-principles.svg builds its left half: the Booking class with minus signs on the attributes and plus signs on the operations, then two annotations.
MOTION: The minus signs highlight on "private"; the operations highlight on "confirm, waitlist, cancel and check in"; a lock icon appears on "the rules live in one place".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "check in" for the operation checkIn. Spell "encapsulation" and "abstraction" exactly.
NARRATION: Now the four principles. The first is encapsulation. An object's data and the operations that act on it live together, and outsiders may not change the data directly. In the Booking class, the status is private, shown by the minus sign. The only way to change it is through confirm, waitlist, cancel and check in, and those operations enforce the rules. Nobody can mark a booking as checked in without the system confirming that the class has not yet started. The rules live in one place. The second principle is abstraction. A caller sees what an object offers and not how it does it. The front desk screen asks a booking to check in and never learns about capacity checks and date comparisons. People often swap these two ideas, so here is a way to separate them. Encapsulation protects the data from the outside. Abstraction simplifies the view for the outside. And abstraction is what lets you change the inside without disturbing everyone who relies on the outside.
TRANSITION: Push.

### Scene 19  ·  20:44 to 21:51  ·  67 sec  ·  ~162 words
VISUAL: [diagram-build] The right half of w05b-oo-principles.svg builds: StaffMember above, Instructor and PersonalTrainer below with hollow-triangle arrows. A speech bubble asks each subclass for upcomingCommitments.
MOTION: The hollow triangles draw in on "inheritance"; the two speech bubbles pop on "classes taught" and "one to one sessions".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "StaffMember", "PersonalTrainer" and "upcomingCommitments" as in the diagram. Say "illustrative operation".
NARRATION: The third principle is inheritance. A subclass receives the attributes and operations of a superclass and adds its own. StaffMember holds a staff identifier, a name, contact information and an employment type. Instructor and PersonalTrainer inherit all four, and then each adds more. An instructor adds certifications. A personal trainer adds an hourly rate. The test is a real is-a relationship. An instructor genuinely is a staff member. Two classes that merely share an attribute called name are not a family, and forcing them into one is a classic design mistake. The fourth principle is polymorphism. Different classes answer the same message in their own way. Suppose we ask any staff member for upcoming commitments. This is an illustrative operation, not part of the canonical model. An instructor answers with the classes they teach. A personal trainer answers with their one to one sessions. The caller does not care which kind it is holding. It just asks, and each object answers correctly.
TRANSITION: Dissolve.

### Scene 20  ·  21:51 to 22:57  ·  66 sec  ·  ~159 words
VISUAL: [side-by-side] Two code panels. Left, a procedural cancel routine that reaches into shared lists. Right, an object oriented version where Booking.cancel calls session.spotOpened. Captions underneath each.
MOTION: Left panel lines highlight on "reaches into shared data"; right panel lines highlight on "the session decides who is next".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Code is illustrative pseudocode. Say "procedural" and "object oriented" with no hyphens in speech.
NARRATION: Object oriented is one way to organize logic. There are two others worth recognizing, because modern languages mix all three. Let's use one Pulse Fitness rule. Cancel a booking, and promote the first waitlisted member. In the procedural style, one routine does everything. It sets the booking's status to cancelled in a shared list, looks up the waiting list for that session, and if anyone is waiting, sets their booking to confirmed. It is short and direct, and for a small linear task that is a strength. The cost shows up as the program grows. Every caller that touches a status has to remember the rules, and the data is shared by everyone, so a mistake in one place breaks another. In the object oriented style, the booking cancels itself and tells its session that a spot opened. The session decides who is next. The rule sits beside the data it protects, so a new caller cannot forget it.
TRANSITION: Push.

### Scene 21  ·  22:57 to 24:05  ·  67 sec  ·  ~163 words
VISUAL: [side-by-side] Three columns headed Procedural, Functional and Object-oriented, each with building block, where data lives, strength and cost. The functional code panel slides in below.
MOTION: Columns fill row by row on "building block", "where data lives" and "strength"; a green tick marks the functional panel on "same input, same output".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Haskell" and "Clojure". Say "functional programming" as two words.
NARRATION: The functional style does it differently again. Its building block is a function that takes input and returns output, and it changes nothing outside itself. Cancel and promote takes the list of bookings, and returns a new list, with one booking cancelled and the first waiting booking confirmed. Nothing is changed in place. That makes it easy to test, because the same input always gives the same output. The cost is that modelling things that change over time, like a booking moving through states, needs more care. Be wary of tables that call a style secure, or insecure, or unintuitive. Those judgments miss the point. Each style organizes the same work differently, with different strengths. Python and JavaScript support all three. Most modern Java uses functional features. So the sensible question is, which style fits this part of the problem? UML and this course lean on the object view, because business things with life cycles, like bookings and memberships, map naturally to classes.
TRANSITION: Dissolve.

### Scene 22  ·  24:05 to 24:28  ·  23 sec  ·  ~56 words
VISUAL: [slide] Recap card with four terms in a row: Encapsulation, Abstraction, Inheritance, Polymorphism, each with a four word reminder.
MOTION: Terms build left to right on "encapsulation", "abstraction", "inheritance" and "polymorphism".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell the four terms exactly.
ROLE: recap
NARRATION: Quick recap. Objects hold data and operations, and classes are the templates. Encapsulation bundles and protects. Abstraction hides how and shows what. Inheritance reuses through a real is-a relationship. Polymorphism lets different classes answer the same message differently. Procedural, functional and object oriented are three ways to organize one piece of logic, and none is wrong.
TRANSITION: Cut.

## SEGMENT 7 [content]: Use cases, actors and the system boundary
### Scene 23  ·  24:28 to 25:35  ·  67 sec  ·  ~163 words
VISUAL: [slide] Definition card: "A use case is a goal an actor can reach with the system, ending in a result of value." Two examples below, Book a Class marked with a check and Click Book marked with a cross.
MOTION: The definition builds on "a result of value"; the check and cross stamp on "observable result" and "nobody's goal is a click".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "use case" without a hyphen. No acronyms.
NARRATION: Now to the model that fills the rest of this lecture. A use case is a goal that an actor can reach by using the system. More formally, the system performs a defined set of actions, and the outcome is something an actor can observe and typically values, whether that actor is a person, another system or a stakeholder. Take the part about value seriously, because it is how you decide what counts as a use case. Book a Class qualifies. A member does it, it takes several steps, and it ends with a Confirmed booking the member cares about. Click the Book button does not. It is a step inside Book a Class, and nobody's goal is a click. A good test is to ask, would the actor describe this as something they wanted done, in one sitting, that leaves them better off? If the answer is yes, you have a use case. If the answer is no, you have a step.
TRANSITION: Push.

### Scene 24  ·  25:35 to 26:43  ·  67 sec  ·  ~163 words
VISUAL: [side-by-side] Left, a use case diagram thumbnail with two actors and three ovals. Right, a fully dressed description as a numbered list, labeled "separate document".
MOTION: The diagram thumbnail pulses on "what the system does for whom"; the numbered list slides in on "steps, branches and conditions".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "use case diagram" without a hyphen. Say "fully dressed description".
NARRATION: A use case diagram is a picture of how actors can interact with a system. It describes the functional behavior of the system as a user sees it. It shows three things, the actors, the use cases, and the relationships between them. It gives a good overview of what a business system does. And it is a black box view, as we said earlier, because it never opens the system. Here is the part students tend to miss. A use case diagram does not describe procedures. The oval for Book a Class tells you nothing about the order of the steps, the alternatives, or the rules. Those go in a separate written description, which we call a fully dressed use case description, and you will write five of them for Assignment three. So hold two artifacts in mind. The diagram is the map of goals. The descriptions are the detail behind each goal. You need both, and they should never contradict each other.
TRANSITION: Dissolve.

### Scene 25  ·  26:43 to 27:51  ·  68 sec  ·  ~165 words
VISUAL: [slide] A stick figure labeled Maria crossed out and replaced by Member. Below, a person with two role badges, Instructor and Member.
MOTION: Maria is struck through on "Maria is not an actor"; the two badges slide onto the person on "one person, two roles".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Maria". Say "role" clearly.
NARRATION: Now actors. An actor is a role outside the system that interacts with it. Three rules keep your actors honest. First, actors are roles, not individuals. Maria is not an actor. Member is. A single person can play several roles. An instructor at Pulse Fitness may also be a member who takes classes on her day off, and she is the Instructor actor when she views a roster and the Member actor when she books a class. And one role can be played by thousands of people. Second, actors can be people or systems. The payment gateway is an actor, even though it is software, because it sits outside the Pulse system and exchanges messages with it. That is why this week's discussion prompt asks you to say which of your actors is a system rather than a person. Third, actors are outside the boundary. If Pulse builds it, it is not an actor. The booking rules live inside the system. The gateway does not.
TRANSITION: Push.

### Scene 26  ·  27:51 to 29:00  ·  69 sec  ·  ~166 words
VISUAL: [chart] A table of seven actors with a Kind column. Six rows are tagged Primary and the Payment Gateway row is tagged Supporting, with a small external system label.
MOTION: Rows build on "Front-Desk Associate", "Instructor" and "Payment Gateway"; the Kind column highlights on "who has the goal" and "who helps".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Front-Desk Associate" and "Equipment Coordinator". Say "supporting" actor, also called secondary.
NARRATION: Actors come in two kinds. A primary actor starts a use case because they have a goal the system serves. A supporting actor, which some books call a secondary actor, provides a service the system needs in order to finish. For Pulse Fitness the primary actors are the Member, who books and cancels and manages a membership, the Front-Desk Associate, who checks members in, the Instructor, who views the roster for a class, the Personal Trainer, who schedules a one to one session, the Studio Manager, who asks for the utilization report, and the Equipment Coordinator, who logs and updates equipment issues. The supporting actor is the Payment Gateway, which processes the charge when a membership is purchased or renewed. It never has a goal of its own in our system. It helps others reach theirs. By convention, you put primary actors on the left of the diagram and supporting actors on the right, so a reader sees who wants something and who helps deliver it.
TRANSITION: Dissolve.

### Scene 27  ·  29:00 to 30:07  ·  67 sec  ·  ~162 words
VISUAL: [diagram-build] An empty system boundary box labeled "PBMS" builds. Seven actors stay outside. Ovals for Purchase Membership appear inside, with Payment Gateway attached on the right. A dashed gray oval for Process a Card Payment is struck out.
MOTION: The boundary box draws on "a scope decision"; the gray oval appears and is struck on "payment processing"; a second struck oval labeled Loyalty Points appears on "a loyalty program".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand PBMS as "Pulse Booking and Membership System". Say "association" for the line between an actor and a use case.
NARRATION: The system boundary is the box with the system's name on it. Use cases go inside it and actors stay outside. The boundary is a scope decision, and it is one of the most important things on the page. The case packet says PBMS integrates with Pulse's existing payment gateway and does not replace it. So the gateway is drawn outside, and there is no use case called Process a Card Payment, because that is the gateway's job. The packet also lists a loyalty program as out of scope, so no loyalty use case appears either. Every oval you put inside the box is a commitment, and the boundary is where you say no. The plain line between an actor and a use case is an association. It says the actor takes part in that use case, and nothing more. It carries no direction of time and no ownership. It is the only link allowed between an actor and a use case.
TRANSITION: Push.

### Scene 28  ·  30:07 to 30:30  ·  24 sec  ·  ~57 words
VISUAL: [slide] Recap card: "Use case: a goal with a result of value. Actor: a role outside the boundary, primary or supporting. Boundary: scope. Association: actor takes part."
MOTION: Lines build on "goal", "role" and "scope".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Quick recap. A use case is a goal that ends in a result of value, and its steps live in a separate description. Actors are roles outside the boundary, people or systems, primary or supporting. The boundary is a scope decision. An association is the plain line that says an actor takes part in a use case.
TRANSITION: Dissolve.

## SEGMENT 8 [content]: Include, extend and generalization
### Scene 29  ·  30:30 to 31:42  ·  72 sec  ·  ~174 words
VISUAL: [diagram-build] The include panel of w05b-include-extend.svg builds. Book a Class and Schedule a Personal Training Session each get a dashed arrow to Verify Active Membership.
MOTION: Both ovals appear on "two use cases"; the dashed arrows draw on "base to included"; a padlock icon closes on "every booking checks the membership".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "include" for the label shown as guillemets. Spell "Verify Active Membership" exactly.
NARRATION: Now the relationships, and the most important one first. Include links a base use case to another use case that the base always needs. It marks mandatory, reusable behavior of the base use case. Look at Pulse Fitness. Every time a member books a class, the system checks that the membership is active before it creates the booking. Every time a trainer schedules a personal training session, the same check runs. It is required, it is the same check, and two use cases need it. So we pull it out as its own use case, Verify Active Membership, and draw it once. The dashed arrow runs from the base to the included use case, labeled include. The base needs the included behavior, which is why the arrow points that way. If you removed Verify Active Membership, Book a Class would be incomplete. And notice the practical gain. If Pulse changes the rule, say a frozen membership can still book classes for seven more days, you change it in one place, and both flows follow.
TRANSITION: Push.

### Scene 30  ·  31:42 to 32:52  ·  70 sec  ·  ~169 words
VISUAL: [diagram-build] The extend panel of w05b-include-extend.svg builds. Join Waitlist gets a dashed arrow to Book a Class, and a note shows the extension point "class is full".
MOTION: The dashed arrow draws on "extension to base"; the note slides in on "extension point"; a seat icon fills on "most bookings find a seat".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "extend" for the label shown as guillemets. Spell "extension point".
NARRATION: Extend is the opposite idea. An extending use case adds optional or conditional behavior to a base use case at an extension point. Think about the waitlist. A member tries to book a class and the class is full. At that moment, and only then, the system offers a place on the waitlist. Book a Class is complete without it. Most bookings find a seat and never touch the waitlist at all. So Join Waitlist extends Book a Class, and the extension point is the moment the system discovers that the class is full. The arrow is dashed and labeled extend, and it runs from the extension to the base. The extension needs the base, because there is nothing to join a waitlist for if no booking was attempted. The base does not need the extension. When you write the diagram, write the condition beside the arrow, or note the extension point on the base use case. That condition is what separates a real extend from a vague wish.
TRANSITION: Dissolve.

### Scene 31  ·  32:52 to 34:00  ·  67 sec  ·  ~163 words
VISUAL: [side-by-side] A two column test table: Can the base finish without it, When does it run, Who depends on whom, Arrow runs from. Include in the left column, extend in the right, filled for Pulse Fitness.
MOTION: Rows fill on "can the base finish without it", "when does it run" and "who depends on whom"; the two arrows reverse direction on "opposite directions".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "mandatory" and "optional" exactly. Say "conditional".
NARRATION: Here is the test I want you to carry into every diagram you draw. Ask whether the base use case can reach its goal without the second use case. If it cannot, you are looking at include. Book a Class cannot finish without verifying the membership. If it can, and the second use case only runs under a condition, you are looking at extend. Book a Class finishes fine without Join Waitlist. Then ask when it runs. Every time, or only if something is true. Then ask who depends on whom. With include, the base depends on the included use case. With extend, the extension depends on the base. That is why the arrows point in opposite directions, and why getting the direction wrong is a real error and not a drawing quirk. A reversed arrow says that the shared membership check depends on booking, or that booking depends on its own waitlist add on. Both claim the opposite of what you mean.
TRANSITION: Cut.

### Scene 32  ·  34:00 to 35:10  ·  70 sec  ·  ~169 words
VISUAL: [diagram-build] Two small examples. Left, an actor hierarchy: Personal Trainer pointing up to Instructor with a hollow triangle. Right, a use case hierarchy: Check In for a Class and Check In for a Training Session pointing up to Check In.
MOTION: The hollow triangle draws on "points at the general element"; the right-hand example fades in on "an optional refinement".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Spell "PersonalTrainer" as in the class model and "Personal Trainer" in the actor label. Say "generalization".
NARRATION: The fourth relationship is generalization. It connects two elements of the same kind, one more general and one more specific. You draw it as a solid line with a hollow triangle pointing at the general element. It works for actors. In the Pulse diagram, Personal Trainer is drawn as a specialization of Instructor, which says a trainer can do whatever an instructor can. Be careful with this one. The class model makes both Instructor and PersonalTrainer subclasses of StaffMember, which is a slightly different claim. Both are defensible, and a Staff Member parent actor is the other natural choice, so decide on purpose. The test is whether every personal trainer really performs the instructor's use cases. Generalization also works for use cases, and it is the rarest relationship. If checking in for a class and checking in for a personal training session grew different enough to separate, they could become two specializations of a general Check In. Today Pulse keeps one use case, because the flows are nearly identical.
TRANSITION: Dissolve.

### Scene 33  ·  35:10 to 36:24  ·  74 sec  ·  ~179 words
VISUAL: [flow-animation] A timeline of Monday booking and Thursday check-in. A wrong include arrow tries to connect them and bounces off. Then a large use case is chopped into steps and the pieces turn gray.
MOTION: The Monday and Thursday markers slide in on "books on Monday"; the wrong arrow bounces on "happens after"; the pieces gray out on "a step with no value".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "sequencing" clearly. Spell "Check In at Front Desk".
NARRATION: Two uses of these arrows are wrong, however tempting. The first is using include or extend to mean happens after. A member books a class on Monday and checks in at the front desk on Thursday. It feels as if check in belongs to booking, so students draw an include arrow between them. But the two are separate goals, done days apart, often by different people. Booking can finish without check in, so it is not include. Check in is not an optional add on to booking, so it is not extend. They are linked through the Booking record, and that link is shown by the booking's life cycle, which the state machine will show in week seven. The second wrong use is chopping a big use case into steps with arrows, as if include were a way to decompose. A step with no value to an actor belongs in the flow of events, not on the diagram. Assignment three grades exactly this. A relationship that only means happens after earns no credit, even if it is labeled correctly.
TRANSITION: Push.

### Scene 34  ·  36:24 to 37:33  ·  69 sec  ·  ~167 words
VISUAL: [screen-recording] Screen recording of the include-extend widget on the lecture page: a scenario, four facts, three buttons labeled include, extend and No relationship, and a Flip arrow button.
MOTION: The scenario appears on "a member books a class"; the extend button is pressed on "extend"; the arrow flips on "flip the arrow"; the reading panel updates on "what the diagram would say".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Spell "include-extend" with a hyphen when naming the widget. Say "Flip arrow".
NARRATION: Now try it yourself with the include extend widget on the lecture page. It gives you ten Pulse Fitness candidates. Each one shows a short scenario and four facts. Does it run every time, or only under a condition? Is it reused by other use cases? Is it a result an actor values on its own? Then you choose how to draw the link, include, extend, or no relationship at all. The widget draws the arrow and writes out the sentence that your diagram would then claim about the system. Try the waitlist and choose extend, then press Flip arrow, and read what the reversed arrow says. The sentence will not match what you meant, and seeing it in words is the point. Look for the candidates where no relationship is the right answer, for example choosing a membership tier while buying a membership. That is a step in a flow, not a use case. Work through all ten, and read the explanation on any you miss.
TRANSITION: Dissolve.

### Scene 35  ·  37:33 to 37:55  ·  22 sec  ·  ~53 words
VISUAL: [slide] Recap card: "Include: mandatory, reusable behavior of the base. Extend: optional or conditional, at an extension point. Generalization: same kind, more specific. Neither means happens after."
MOTION: Lines build on "include", "extend" and "happens after".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Quick recap. Include is mandatory, reusable behavior of the base use case, with the arrow from base to included. Extend is optional or conditional behavior added at an extension point, with the arrow from extension to base. Generalization links two elements of the same kind. Neither include nor extend ever means happens after.
TRANSITION: Dissolve.

## SEGMENT 9 [pause]: Pause and try: include, extend or neither
### Scene 36  ·  37:55 to 40:24  ·  149 sec  ·  ~70 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card with the Pulse Fitness scenario and three choices, with a countdown ring.
MOTION: Countdown ring fills over the pause on "two minutes".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "Cancel a Booking" and "Promote First Waitlisted Member".
NARRATION: Pause the video and try this. When a member cancels a Confirmed booking and other members are waiting, the system moves the first waitlisted member to Confirmed. Three teammates disagree. One says include, one says extend, one says draw no relationship and write it as an alternate flow. Decide which readings are defensible, and for the one you pick, name the arrow direction and the condition. You have two minutes.
PAUSE: 120
QUESTION: When a member cancels a Confirmed booking and others are waiting, the system promotes the first Waitlisted member. Teammate A says include, B says extend, C says no relationship and an alternate flow. Which are defensible? For your choice, give the arrow direction and the condition.
REVEAL: Include is not defensible: promotion would happen on every cancellation, even with nobody waiting. Extend is defensible: Promote First Waitlisted Member extends Cancel a Booking, arrow from the extension to the base, extension point "the class has a waitlist". An alternate flow of Cancel a Booking is also defensible. The one thing not allowed is include.
TRANSITION: Dissolve.

### Scene 37  ·  40:24 to 41:34  ·  70 sec  ·  ~170 words
VISUAL: [side-by-side] Left, the three teammates' sketches. Right, the verdicts: A crossed out, B accepted with the arrow and condition written in, C accepted with a note.
MOTION: Teammate A's sketch is crossed out on "even when nobody is waiting"; the condition text appears beside B's arrow on "the class has a waitlist"; C gets a tick on "also defensible".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Spell "alternate flow". Say "extension point".
NARRATION: Let's check the reasoning. Teammate A said include. Apply the test. Can Cancel a Booking finish without the promotion? Yes. Plenty of cancellations happen with nobody waiting, and the cancellation is still complete. Does the promotion run every time? No. Only when someone is waiting. So include fails on both counts. Teammate B said extend, and that passes. The promotion is conditional, the base is complete without it, and the extension point is the moment the system sees that the class has a waitlist. The arrow runs from Promote First Waitlisted Member to Cancel a Booking. Teammate C proposed writing it as an alternate flow of the cancellation, with no separate use case at all. That is a sound choice too. A promoted member's seat is a result of value to that member, so the extend version is reasonable, but many teams would not give it an oval. Both B and C are defensible. A is not, and the reason is the test, not a rule you had to memorize.
TRANSITION: Cut.

## SEGMENT 10 [content]: The five step method and best practices
### Scene 38  ·  41:34 to 42:42  ·  68 sec  ·  ~164 words
VISUAL: [diagram-build] The diagram w05b-five-steps.svg builds its first two boxes and the output cards beneath them.
MOTION: The first box draws on "describe the system"; the boundary note appears on "not the payment gateway"; the second box and its actor list draw on "walk the stakeholder roster".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "five step method". Spell "stakeholder roster".
NARRATION: A use case model is built in steps, and the steps are also the outline of your assignment. Step one is to describe the system. Write one short statement of purpose and a first line around what is in and what is out. For PBMS, the system manages membership, class booking, front desk check in, equipment tracking and reporting, and it leaves payment processing to the gateway. Step two is to identify the actors, individuals and systems. The method is simple. Walk the stakeholder roster in the case packet and ask of each one, does this person or system interact directly with the system? Some stakeholders fail the test. The sponsor cares enormously about PBMS but never touches it, so the sponsor is not an actor. The same goes for a vendor bidding on the build. Then separate primary actors from supporting ones. If you are unsure whether something is inside or outside, ask who builds it. That one question settles most boundary disputes.
TRANSITION: Push.

### Scene 39  ·  42:42 to 43:55  ·  73 sec  ·  ~177 words
VISUAL: [whiteboard] The Pulse Fitness whiteboard adds an Actor goals table: Member with Book a Class, Cancel a Booking, Join Waitlist; Associate with Check In at Front Desk; Coordinator with Log an Equipment Issue and Update Equipment Status.
MOTION: Rows draw on "Member", "Front-Desk Associate" and "Equipment Coordinator"; a strike-through hits "Click Book" on "a step is not a goal".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell all use case names exactly. Say "verb and an object".
NARRATION: Step three is to define the actors' goals. For each actor, ask, what do you want to achieve with this system? Each goal that finishes in one sitting, with a result of value, is a candidate use case. Name it with a verb and an object. The member wants to book a class, cancel a booking, join a waitlist. The front desk associate wants to check a member in. The equipment coordinator wants to log an equipment issue, and sometimes to update an item's status. Scope is the skill here. Too small, and you get clicks and fragments, like select class or confirm button. Too big, and you get subsystems, like manage memberships, which hides purchase, renew, freeze and cancel under one oval. A freeze pauses a membership and a cancellation ends it, and they have different conditions and different flows. So they are separate use cases. If you find you cannot say what result the actor gets, the goal is probably too small. If you cannot describe it in one sitting, it is probably too big.
TRANSITION: Dissolve.

### Scene 40  ·  43:55 to 45:08  ·  73 sec  ·  ~177 words
VISUAL: [slide] A fully dressed description for Check In at Front Desk with fields highlighted: primary actor, trigger, preconditions, main flow, alternate flows, postconditions.
MOTION: Fields highlight on "trigger", "precondition" and "postcondition"; alternate flow 2a is outlined on "branches off a specific numbered step".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "precondition", "trigger" and "postcondition". Spell "Check In at Front Desk".
NARRATION: Step four is to create scenarios. For each use case, write the main success flow as numbered steps, then the alternates. What if the class is full, the membership has lapsed, or the member has no booking? Step five is to identify the preconditions, the trigger and the postconditions. A precondition is what must be true before the use case can start. The trigger is the event that starts it. A postcondition is what is true when it ends. For Check In at Front Desk, the member must have a Confirmed booking for a class today. The trigger is the member arriving at the desk. The main flow runs through selecting the member, verifying the booking, and marking it checked in. An alternate flow branches off a specific numbered step. If at step two the member has no booking today, the system offers a walk in booking. The postcondition is that the booking is checked in, or that nothing changed and the associate was redirected. Steps four and five are where the includes and extends reveal themselves.
TRANSITION: Push.

### Scene 41  ·  45:08 to 46:15  ·  67 sec  ·  ~161 words
VISUAL: [slide] A checklist of best practices builds on the left, with a messy diagram thumbnail on the right that gets cleaned up as items are ticked.
MOTION: Checklist items tick on "name consistently", "keep the detail low" and "iterate"; the thumbnail loses lines on "a line from every actor to everything".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "verb plus object".
NARRATION: Now the habits that keep a use case model useful. Name consistently. Choose one pattern, verb plus object, and use the same actor names everywhere. Keep the level of detail low. Too much detail is confusing, because the diagram is an overview and the steps belong in the description. Review every association and ask whether this actor really takes part in this use case. A diagram with a line from every actor to everything says nothing. Show the boundary on purpose, and leave a note for anything you left out. Focus on functions and interactions, not screens and technology. Understand the dynamics of the system before you draw, because use cases come from what people do, not from what a menu says. Iterate, because use cases change as the system changes, so version the diagram and keep it in step with the requirements. And trace. Every use case should answer to a requirement, which is the matrix from lecture five A.
TRANSITION: Cut.

### Scene 42  ·  46:15 to 47:30  ·  75 sec  ·  ~181 words
VISUAL: [side-by-side] Left, an Assignment 3 checklist. Right, a snippet of Lab 01's model dictionary with actors, use cases, associations and relationships.
MOTION: Checklist items tick on "six actors", "ten use cases" and "two includes and two extends"; the dictionary keys highlight on "associations" and "relationships".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Assignment 3" and "Lab 01" as written. Say "orphan".
NARRATION: Let's connect all this to your coursework. Assignment three asks for at least six actors and at least ten use cases, across membership, booking, front desk, equipment and reporting. It wants at least two includes and two extends, each modelling genuinely shared or conditional behavior, plus a generalization if your model supports one. Then come five fully dressed descriptions, each with an alternate flow branching off a numbered step, and a short trace to your requirement identifiers. See the week overview for due dates. Lab one approaches the same ideas from the other side. You write a program that validates a use case model. It checks that associations connect actors to use cases, that relationships connect use cases, and that there are no duplicate names, no self relationships, and no cycles. It also reports orphans, which the lab defines strictly as use cases with no direct actor association. In a real diagram, an included use case like Verify Active Membership has no actor of its own. Follow the lab's definition for the autograder, and mention the difference in your write up.
TRANSITION: Dissolve.

### Scene 43  ·  47:30 to 47:51  ·  22 sec  ·  ~52 words
VISUAL: [slide] Recap card: five boxes in a row, labeled with the five steps, and a single line below: "Draw includes and extends after you write flows."
MOTION: Boxes build on "describe", "actors" and "conditions"; the line appears on "after you write flows".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Quick recap. Describe the system, identify actors, define their goals, write scenarios, then pin down preconditions, triggers and postconditions. The flows are where you discover includes and extends, so draw them after you write flows. Keep names consistent, detail low and the model current, and trace every use case to a requirement.
TRANSITION: Dissolve.

## SEGMENT 11 [example]: Pulse Fitness worked example: the booking area, step by step
### Scene 44  ·  47:51 to 48:59  ·  67 sec  ·  ~163 words
VISUAL: [whiteboard] A fresh Pulse Fitness whiteboard titled "Booking area of PBMS". Step one appears as a sentence on the left; step two as a column of actors with a primary and supporting label.
MOTION: The purpose sentence writes itself on "leaves payment processing to the gateway"; the actor column fills on "the member", "the front-desk associate" and "the instructor"; the Payment Gateway tag turns blue on "supporting actor".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Pulse Booking and Membership System" and "Payment Gateway". Say "booking area".
NARRATION: Let's put the method to work on one slice of Pulse Fitness, the booking area, and watch the diagram grow. Step one, describe the system. PBMS lets members book classes across four studios with real waitlists, and it leaves payment processing to the existing gateway. Everything about the gateway's internals is outside the boundary. Step two, identify the actors. The member books and cancels. The front desk associate checks members in. The instructor views the roster for a class. Which of these is primary and which is supporting? All three are primary, because each has a goal the system serves. The payment gateway is a supporting actor, but notice that it does not appear in booking a class at all. It appears only in the use cases for purchasing and renewing a membership. Drawing it into the booking area would be a mistake, because a line from an actor to a use case should mean that this actor really takes part in it.
TRANSITION: Push.

### Scene 45  ·  48:59 to 50:07  ·  68 sec  ·  ~164 words
VISUAL: [whiteboard] The whiteboard adds ovals for Book a Class, Cancel a Booking, Join Waitlist, Check In at Front Desk and View Class Roster, each linked by a plain line to its actor.
MOTION: Ovals pop in on "Book a Class", "Cancel a Booking" and "View Class Roster"; plain lines draw from the actors on "association"; a question mark hovers over "Join Waitlist" on "who does this one".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell all five use case names exactly.
NARRATION: Step three, define goals. From the member's side the goals are Book a Class and Cancel a Booking. From the associate's side, Check In at Front Desk. From the instructor's side, View Class Roster. Each is one actor's goal, completed in one sitting, with a result that actor cares about. We draw an association from each actor to its use case. Now consider Join Waitlist. Who does that? A member, but only because a booking attempt hit a full class. We do not know yet whether it deserves its own oval or whether it belongs inside booking. That is not a problem, it is exactly the kind of question the next step answers, because scenarios show where behavior is shared or conditional. So we leave Join Waitlist on the board as a candidate and move on. Notice the discipline here. We have a first diagram after only three steps, and it is deliberately provisional. The relationships come after we write the flows, not before.
TRANSITION: Dissolve.

### Scene 46  ·  50:07 to 51:10  ·  64 sec  ·  ~154 words
VISUAL: [slide] The Book a Class main flow as a numbered list of five steps, with two alternate flows below it, each branching from a step number.
MOTION: Steps appear one at a time on "the member selects a class session", "verifies that the membership is active" and "creates a Confirmed booking"; the alternate flows slide in on "refused at step two" and "offers the waitlist".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Confirmed" with a capital C as a booking state. Say "main flow" and "alternate flow".
NARRATION: Step four, create scenarios. Write the main flow for Book a Class. One, the member selects a class session. Two, the system verifies that the membership is active. Three, the system checks the remaining capacity of the class. Four, the system creates a Confirmed booking. Five, the system shows the confirmation. Now the alternates, and each must branch from a specific numbered step. Alternate two a. The membership is not active. The booking is refused at step two, and the member is told why. Alternate three a. The class is full. The system offers the member a place on the waitlist. Read these flows and two things stand out. Step two, the membership check, will be needed by every other use case that reserves something. And alternate three a only happens sometimes. Those two observations, one about shared behavior and one about conditional behavior, are exactly what include and extend were invented to name.
TRANSITION: Push.

### Scene 47  ·  51:10 to 52:19  ·  69 sec  ·  ~166 words
VISUAL: [diagram-build] The diagram grows: Verify Active Membership appears with dashed include arrows from Book a Class and from Schedule a Personal Training Session. Join Waitlist gets a dashed extend arrow to Book a Class with the extension point.
MOTION: The include arrows draw on "mandatory and shared"; the extend arrow draws on "optional and conditional"; the extension point note appears on "the class is full".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Schedule a Personal Training Session". Say "include" and "extend" for the labels.
NARRATION: Step five is conditions. For Book a Class, the precondition is that the member is signed in. The trigger is the member selecting a class session. The postcondition is that a Confirmed or Waitlisted booking exists, or that nothing has changed. Now test the relationships. The membership check at step two is mandatory, because every booking has it, and shared, because scheduling a personal training session needs the same check. So it becomes its own use case, Verify Active Membership, and both bases include it, with arrows running from base to included. The waitlist offer in alternate three a is optional and conditional, because it happens only when the class is full, and booking is complete without it. So Join Waitlist extends Book a Class, with the arrow running from the extension to the base and the extension point written as the class is full. Apply the include test one more time. Remove the check, and booking is incomplete. Remove the waitlist, and booking still works.
TRANSITION: Push.

### Scene 48  ·  52:19 to 53:28  ·  69 sec  ·  ~166 words
VISUAL: [diagram-build] The full diagram w05b-pulse-use-cases.svg builds in stages: actors, use cases, associations, then the include, extend and generalization arrows. A magnifier highlights Check In at Front Desk with no link to Book a Class.
MOTION: The Check In oval is circled on "neither included nor extended"; the Update Equipment Status arrow draws on "only after confirming that the fault is serious"; the generalization triangle draws on "a trainer can do whatever an instructor can".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Update Equipment Status" and "Log an Equipment Issue". Say "generalization".
NARRATION: Now look at what we did not link. Check In at Front Desk is not connected to Book a Class by any arrow. It happens days later, for a different actor. It is neither included nor extended. It is a separate use case, and the booking connects to it through the Booking record, which the state machine in week seven will track from Confirmed to CheckedIn. That is the discipline: leaving a link out is a claim too. This is the full Pulse Fitness diagram. Seven actors, fourteen use cases, two includes, two extends and one actor generalization. Read it as a set of claims. Update Equipment Status extends Log an Equipment Issue because a minor report is only a note, and the coordinator changes the status only after confirming that the fault is serious. Personal Trainer specializes Instructor, so a trainer can do whatever an instructor can. Every line is a sentence you can defend, and that is the standard I expect in Assignment three.
TRANSITION: Dissolve.

## SEGMENT 12 [mistakes]: Common mistakes
### Scene 49  ·  53:28 to 54:42  ·  74 sec  ·  ~179 words
VISUAL: [slide] Three mistakes appear as cards: Happens after, Reversed arrow, Step as a use case. Each has a small corrected sketch below it.
MOTION: Cards flip in on "happens after", "reversed arrow" and "a step as a use case"; the corrected sketches slide in beneath each.
AVATAR: Picture-in-picture bottom-right, direct and friendly.
CAPTION NOTES: Spell "include" and "extend" in lowercase when used as words.
NARRATION: Let's finish with the mistakes I see most often. Number one is using include or extend to mean happens after. A member books on Monday and checks in on Thursday, and a student draws an arrow between them. Include and extend describe behavior inside a use case, not order across use cases. Ask the test question. Can the base finish without it, and does it run every time? If the two use cases simply happen one after the other, leave the link out. Number two is the reversed arrow. Include points from the base to the included use case. Extend points from the extension to the base. A reversed arrow says the opposite thing, that the shared check depends on booking, or that booking depends on its own waitlist. Number three is making a step into a use case. Choose a membership tier, or click Book. These are steps in a flow with no value on their own. A use case ends in a result an actor cares about, so write steps into the flow, not onto the diagram.
TRANSITION: Cut.

### Scene 50  ·  54:42 to 55:55  ·  73 sec  ·  ~177 words
VISUAL: [side-by-side] Left, a wrong diagram with a stick figure labeled Booking Rules inside the system and one labeled Maria outside. Right, the corrected diagram with Member outside and the rules removed.
MOTION: The wrong figures are circled red on "inside the system" and "one person"; the corrected diagram replaces them on "a role, not an individual".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Booking Rules" as two words.
NARRATION: Number four is getting actors wrong. An actor is a role outside the system. If you draw the booking rules as an actor, you have put something Pulse builds on the wrong side of the line. If you draw Maria, you have drawn a person instead of a role, and the diagram will not survive the day another member walks in. Ask who builds it, and ask whether the name would apply to many people. Number five is linking everyone to everything. A diagram with a line from every actor to every use case says nothing, and a use case with no actor and no relationship is a sign that something is missing. Every use case should be reachable by an actor, directly or through its base. Every association should be defensible when someone asks, and there is a variant of this mistake in the way we talk about diagrams. A use case diagram is behavioral and black box. It is not structural, and black box does not mean behavior. Name the family and the level separately.
TRANSITION: Dissolve.

### Scene 51  ·  55:55 to 57:02  ·  67 sec  ·  ~162 words
VISUAL: [slide] A short checklist titled "Before you hand it in" with five items, each with a box to tick.
MOTION: Boxes tick on "arrow direction", "include test" and "outside the boundary"; the checklist fades on "your own words".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "AI-use note" if it is mentioned. Spell "Assignment 3".
NARRATION: Here is a way to avoid all five before you submit. Walk your diagram with a pencil and check each line. For every dashed arrow, apply the test. Can the base finish without it? Does it run every time? Is the arrow direction right for include or for extend? For every oval, ask what result the actor gets. For every actor, ask whether it is a role outside the boundary. Then read your five descriptions against the diagram, and make sure the steps in the flow match the lines you drew. If the description says the membership check is optional while the diagram includes it, one of them is wrong. A word about the assignment. Generative AI is permitted with an AI use note, but the actors, the use cases and the relationship choices must be yours and defensible, in your own words. A reviewer can ask why you drew an arrow, and the answer has to come from your own reasoning.
TRANSITION: Cut.

## SEGMENT 13 [summary]: Summary and what comes next
### Scene 52  ·  57:02 to 58:06  ·  64 sec  ·  ~154 words
VISUAL: [timeline] A timeline across the lecture: why we model, structure and behavior, UML and five models, object oriented ideas, use cases, actors, relationships, five steps.
MOTION: Each stop lights up on "reduce reality", "five business models" and "include and extend"; the whiteboard shrinks into the corner on "your own diagram".
AVATAR: Full-screen presenter, warm and direct.
CAPTION NOTES: Say "state machine" and "use case" as two words.
NARRATION: Let's pull it together. Models earn their place by reducing reality to what matters for a purpose. Structure describes what a system is made of and behavior describes what happens over time, and black box and white box is a separate question about how much is shown. UML gives one diagram for each of five business models, class, use case, activity, state machine and sequence. Object oriented thinking rests on objects and classes with encapsulation, abstraction, inheritance and polymorphism, and it is one of three ways to organize logic. A use case diagram shows actors, who are roles outside a boundary, and the goals they reach. Association links an actor to a use case. Include is mandatory, reusable behavior of the base. Extend is optional or conditional behavior added at an extension point. Generalization links elements of the same kind. The five step method takes you from a system description to scenarios and conditions.
TRANSITION: Dissolve.

### Scene 53  ·  58:06 to 59:10  ·  65 sec  ·  ~156 words
VISUAL: [slide] Preview card for Lecture 6A "Structural modelling: objects, classes and class diagrams" with an Assignment 3 and Lab 01 badge.
MOTION: The 6A card slides in on "structural modelling"; the badges appear on "assignment three" and "lab one".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Say "Lecture six A". Spell "structural" correctly.
NARRATION: Next time, in lecture six A, we move from the left column of the whiteboard to the right one, from goals to things. You will take the nouns hiding in your use case descriptions, such as member, booking, class session and equipment item, and turn them into classes with attributes, operations, associations and multiplicity. The descriptions you write for Assignment three are its raw material, so write them carefully, with specific alternate flows. Before then, work through the include extend widget, start Lab one, and begin your actor and use case list from the stakeholder roster. Bring one use case you are unsure how to scope, and one pair where you cannot decide between include and extend. Those are the questions that teach the most. This week's discussion prompt is a good warm up. Pick an everyday service, list two actors and three use cases, and say which one is a system rather than a person.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Business modelling and UML: object-oriented ideas and use-case diagrams" with the lecture and week identifiers
- Four jobs of a model: Understand, Explain, Predict, Communicate
- Two-axis grid: Structure versus Behavior, and Black box versus White box, with the correction to the old labelling
- UML tree: Structure diagrams and Behavior diagrams with the shaded diagrams for this course
- Five business models table: Structure, Functions, Processes, Object life cycle, Information flows, each with its diagram
- Four principles: Encapsulation, Abstraction, Inheritance, Polymorphism, each with a Pulse Fitness class
- Three styles compared: Procedural, Functional, Object-oriented, with the cancel and promote rule in each
- Actor table: seven Pulse Fitness actors, six primary and one supporting
- Include versus extend test table: can the base finish without it, when does it run, who depends on whom, arrow direction
- Five-step method boxes with a Pulse Fitness output each
- Best practices checklist: name consistently, keep detail low, check associations, show the boundary, iterate, trace
- Assignment 3 and Lab 01 checklists, including the lab's strict definition of an orphan

## ASSETS NEEDED
- Export the seven diagrams from the site: w05b-uml-families.svg, w05b-two-views.svg, w05b-five-models.svg, w05b-oo-principles.svg, w05b-include-extend.svg, w05b-pulse-use-cases.svg and w05b-five-steps.svg
- Screen-record the include-extend widget: choose extend for the waitlist, press Flip arrow and read the reversed sentence, then choose no relationship for the membership tier candidate and show the score dots
- Build the running Pulse Fitness whiteboard that grows across the lecture: the structure and behavior columns, the visibility axis, the actor goals table and the booking area diagram
- Code panels for the three styles: a procedural cancel routine, an object oriented Booking.cancel and a functional cancel and promote
- B-roll or illustrations: the Harbor studio front desk with a stapled summary, a transit map beside an aerial photo, a hand sketching ovals and a stick figure on the back of a page
- A fully dressed description card for Check In at Front Desk with fields highlighted
- Lab 01 model dictionary snippet for the side-by-side with the Assignment 3 checklist

## CHAPTER LIST
- 00:00 Cold open: Three shapes on the back of a page
- 01:17 What you will be able to do
- 02:11 Why we model
- 07:29 UML, views and the five business models
- 14:41 Pause and try: which diagram answers which question
- 18:29 Object-oriented thinking
- 24:28 Use cases, actors and the system boundary
- 30:30 Include, extend and generalization
- 37:55 Pause and try: include, extend or neither
- 41:34 The five step method and best practices
- 47:51 Pulse Fitness worked example: the booking area, step by step
- 53:28 Common mistakes
- 57:02 Summary and what comes next

