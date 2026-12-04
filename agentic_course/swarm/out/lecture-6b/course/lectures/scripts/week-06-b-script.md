# Week 06 · Lecture B script: Class diagram practice: CRC cards, aggregation, generalization and common mistakes

STATUS: gap-filled, review needed
WORDS: 8372
RUNTIME: 61:44

## SEGMENT 1 [cold-open]: A tidy diagram that says the wrong thing
### Scene 1  ·  00:00 to 01:10  ·  70 sec  ·  ~170 words
VISUAL: [slide] Title card "Class diagram practice", then a clean eleven-box Pulse Fitness class diagram with three small red tags appearing on it.
MOTION: Title builds in on "class diagram practice"; the red tags drop onto the diagram on "two numbers were swapped", "a diamond was filled in" and "shared a few attribute names".
AVATAR: Full-screen presenter for the first sentences, then picture-in-picture bottom-right. Warm, a little wry.
CAPTION NOTES: Spell "Pulse Fitness" exactly. Say "class diagram" and "personal trainer".
NARRATION: Picture a class diagram that looks perfectly tidy. Eleven boxes, neat lines, every number in place. A reviewer glances at it and finds nothing wrong. Then a developer builds from it. The diagram said that each booking belongs to many class sessions, because two numbers were swapped. It said a maintenance record disappears when its machine does, because a diamond was filled in. And it made every personal trainer an instructor, because the two classes shared a few attribute names. None of those errors looked ugly on the page. They showed up as wrong software. Lecture six A taught you to find the classes and draw them. Today is about getting them right. We will act out the classes with cards, learn the three relationships that carry the strongest claims, work through a catalogue of ten defects, and then check the whole diagram against the use cases. Along the way you will repair a flawed Pulse Fitness diagram yourself. Let's start by learning to see what a diagram really says.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:10 to 02:07  ·  57 sec  ·  ~137 words
VISUAL: [slide] Five numbered objectives appear one at a time on a clean card, with small badges for assignment four and lab two in the corner.
MOTION: Each objective builds in on its number; the two badges slide in on "assignment four".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Say "C R C" for CRC. Say "assignment four" and "lab two".
NARRATION: By the end of this lecture you should be able to do five things. First, use Class, Responsibility, Collaborator cards, called C R C cards, and a scenario walkthrough to assign responsibilities, and spot cards that are too big, too thin or too chatty. Second, choose between a plain association, aggregation and composition with the lifetime test, and put the diamond at the whole. Third, decide whether a generalization is justified, using the is-a test. Fourth, find and repair the common class diagram defects, from backwards multiplicity to keys and accessors. And fifth, explain how a class diagram differs from a database diagram, and check a class diagram against the use cases in both directions. Assignment four and lab two both lean on this material, so treat the defect catalogue as a checklist you will keep using.
TRANSITION: Cut.

## SEGMENT 3 [content]: CRC cards: testing the classes by acting them out
### Scene 3  ·  02:07 to 03:17  ·  70 sec  ·  ~169 words
VISUAL: [slide] An index card with three regions labelled Class, Responsibilities and Collaborators, then four people-icons each holding a card around a table.
MOTION: The card regions fill in on "class name", "responsibilities" and "collaborators"; the table of people appears on "small team sits around a table"; a speech bubble pops up on "I'm ClassSession".
AVATAR: Picture-in-picture bottom-right, conversational.
CAPTION NOTES: Spell "ClassSession" as one word. Expand CRC as Class, Responsibility, Collaborator on first use.
NARRATION: Textual analysis finds classes by reading. That is useful, but reading is quiet, and quiet work hides disagreement. C R C cards find problems by playing. C R C stands for Class, Responsibility, Collaborator. You take one index card for each class. Across the top goes the class name. Down the left go its responsibilities. Down the right go its collaborators. Then a small team sits around a table, each person holds a card or two, and you act out a scenario. When a request comes in, the person holding the right card speaks as that class. I'm ClassSession. I know my capacity. I can tell you whether I have room, but only by counting my bookings. The technique dates from a nineteen eighty nine paper by Kent Beck and Ward Cunningham, and it survives because it is cheap and honest. A card is small, so a class that tries to do too much visibly overflows. A rewrite costs a pencil stroke, not an afternoon in a drawing tool.
TRANSITION: Cut.

### Scene 4  ·  03:17 to 04:29  ·  72 sec  ·  ~175 words
VISUAL: [side-by-side] Left: a ClassSession card with "knows capacity" and "can say if it has room" highlighted in two colors. Right: the same class as a UML box with an attribute and an operation appearing.
MOTION: The "knows" line turns into an attribute on "knowing responsibilities become attributes"; the "does" line turns into an operation on "doing responsibilities become operations"; a dashed line to Member appears on "collaborator".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "knowing" and "doing" responsibilities. Spell "Membership" and "Member".
NARRATION: Let's be precise about the two words that matter. A responsibility is a promise the class makes to the rest of the system. There are two kinds. Knowing responsibilities are facts the class holds. A ClassSession knows its capacity and its start time. Doing responsibilities are services or rules. A ClassSession can say whether it has room. A Booking can move itself to Waitlisted. A collaborator is a different thing. It is another class this one has to ask, because it lacks the information or the authority to finish the job alone. When a Booking wants to know whether a member's membership is active, it cannot answer from its own data, so Member becomes a collaborator. Notice how neatly this maps onto the diagram. Knowing responsibilities become attributes. Doing responsibilities become operations. Each collaborator suggests an association. The textbook version of the card adds a few extra fields, such as a short description and the use cases the class supports, so check the course textbook for its exact layout. The core idea stays the same.
TRANSITION: Dissolve.

### Scene 5  ·  04:29 to 05:38  ·  69 sec  ·  ~167 words
VISUAL: [slide] A five-item checklist titled "A good card" builds line by line: one purpose, the right grain, data and duty together, earned collaborators, enough substance.
MOTION: Each item builds in on "one purpose", "the right grain", "data and the duty live together", "earned collaborators" and "enough substance"; a ConfirmationText card fades out on "probably isn't a class at all".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "ConfirmationText" as one word. Say these are rules of thumb, not standards.
NARRATION: So what does a good card look like? Here are five signs. These are rules of thumb for reviewing, not standards. First, one purpose. The responsibilities should describe one kind of thing. Second, the right grain. Know its capacity is testable. Handle everything about classes is vague, and set the capacity field is too low level. Third, the data and the duty live together. The class that holds the information does the work that needs it. A ClassSession knows its bookings, so the ClassSession, not the Member, says whether there is room. Fourth, earned collaborators. You list a collaborator because a real request went to it, never because the card looked empty. Fifth, enough substance. A card with one responsibility, no collaborators, and no request in your walkthrough that ever reaches it is a warning sign. Imagine a ConfirmationText class that only knows the wording of a message. That is a single fact about something else, or an output, and it probably isn't a class at all.
TRANSITION: Cut.

### Scene 6  ·  05:38 to 06:48  ·  70 sec  ·  ~169 words
VISUAL: [side-by-side] Left: an overflowing Studio card with six duties, each tagged with a different reason to change. Right: the same duties sorted onto Studio, Equipment, MaintenanceRecord, an output, the payment gateway and PersonalTrainer.
MOTION: The six duties stack on "know its address" through "set trainer pay rates"; arrows sort them to the right on "split the card by reason to change"; two cards merge on "merge them".
AVATAR: Picture-in-picture bottom-right, a little cautionary.
CAPTION NOTES: Spell "SessionDetails" as one word. Say "payment gateway".
NARRATION: Now the opposite problems. Suppose a team's Studio card reads like this. Know its address. Schedule classes. Track equipment repairs. Format confirmation emails. Collect membership payments. Set trainer pay rates. That is not one class. Each of those duties has a different reason to change. If the email wording changes, why should the Studio class be touched? If trainer pay rules change, why touch it again? Studio really owns its address and the classes it runs. Equipment repairs belong with Equipment and MaintenanceRecord. Message wording is an output. Payments are handled with the payment gateway, and pay rates belong to the personal trainer. Split the card by reason to change. There is a mirror problem too. Imagine ClassSession and a card called SessionDetails. Every responsibility on one card is ask the other, and every responsibility on the other is answer the first. Neither can do anything alone. That is one class that was cut in half for no reason. Merge them, and let the details become attributes of ClassSession.
TRANSITION: Dissolve.

### Scene 7  ·  06:48 to 08:00  ·  71 sec  ·  ~172 words
VISUAL: [flow-animation] A scenario strip "read a step, find the card, speak as the class, record the collaborator" loops once over four cards on a table.
MOTION: A token moves from card to card on "which card gets this request"; a new collaborator line is written on "becomes a collaborator"; a red question mark lands on a card on "missing class".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "walkthrough". Spell "alternate flow".
NARRATION: A good deck of cards still needs testing, and the test is a walkthrough. Pick one scenario from a use case, including its alternate flow. Lay the cards on the table. One person reads the scenario a step at a time, and at each step the team asks one question. Which card gets this request? The holder says aloud what the class knows, what it can do, and what it must ask someone else. Every request a card has to pass on becomes a collaborator on that card. Every request nobody can answer is a missing class, or a gap in the use case. And a card that never receives a request is a candidate for removal. The rule of the game is that you may not skip a step because you already know what happens. Acting it out is the point. If nobody can say who holds a piece of information, the model does not hold it either, and that is exactly what you wanted to learn before anyone wrote code.
TRANSITION: Cut.

### Scene 8  ·  08:00 to 09:11  ·  72 sec  ·  ~173 words
VISUAL: [diagram-build] The diagram w06b-crc-walkthrough.svg builds: four cards, then request arrows one, two and three, the dashed answer, and the note for step four.
MOTION: Arrow one draws on "Booking asks Member"; arrow two on "Member asks Membership"; arrow three and the dashed answer on "the class is full"; the note appears on "marking itself Waitlisted".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Waitlisted" with a capital W. Spell "Membership" and "Member".
NARRATION: Let's run one for Pulse Fitness. The scenario is a member trying to book a spot in a full cycling class, and going on the waitlist. Four cards are on the table. Member, Membership, Booking and ClassSession. Request one. Booking asks Member whether the membership is active. Member cannot answer from its own facts, so it makes request two. Member asks Membership for its status. Request three. Booking asks ClassSession whether there is room. ClassSession counts its bookings and answers, the class is full. And step four is Booking marking itself Waitlisted, which needs no other card. Notice two things. The check on the membership went through Member, so we did not need a new line from Booking to Membership. The existing lines already carry the request. And now try a second scenario. A seat opens. Which waitlisted booking is next? ClassSession can count, but no card knows the rule for who comes first. We have not found a bug in the drawing. We have found a missing business rule, which is better.
TRANSITION: Dissolve.

### Scene 9  ·  09:11 to 10:11  ·  60 sec  ·  ~145 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard begins: the four cards from the walkthrough turn into four class boxes with attributes and operations, and three lines between them.
MOTION: Cards flip into boxes on "each card becomes a class box"; typed attributes appear on "typed attributes"; multiplicity numbers appear on "reading it from both ends".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Say "domain level". Spell "assignment four".
NARRATION: When your walkthroughs stop turning up new requests, convert the cards into a diagram. Each card becomes a class box. Knowing responsibilities become typed attributes. Doing responsibilities become operations, at the domain level, so confirm and waitlist, not getters and setters. Each collaborator becomes a candidate association, and now you decide the multiplicity, reading it from both ends. Cards you merged or dropped simply leave no box. Then put the cards away. They were scaffolding. Assignment four asks you to make C R C cards for five classes, including one you discover yourself, and then to draw the full diagram. This conversion step is the bridge between those two halves, and it is where the quality of your cards pays off, or does not. A team that skipped the walkthrough usually discovers the problem here, when the boxes will not agree about who does what.
TRANSITION: Cut.

### Scene 10  ·  10:11 to 10:39  ·  28 sec  ·  ~67 words
VISUAL: [slide] Recap card: "Cards test classes by playing. Good card: one purpose, right grain, data with duty, earned collaborators. Walk a scenario. Gaps are business questions."
MOTION: Lines build on "one purpose", "walk a scenario" and "gaps".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Quick recap. C R C cards test a set of classes by acting out a scenario. A good card has one purpose, the right grain, its data and duty together, and collaborators that real requests earned. Split cards with unrelated duties and merge cards that only ask each other. And when no card can answer a request, you have found a business question, not a drawing error.
TRANSITION: Cut.

## SEGMENT 4 [content]: Whole-part notation and the lifetime test
### Scene 11  ·  10:39 to 11:55  ·  77 sec  ·  ~185 words
VISUAL: [diagram-build] Three line styles build on the whiteboard: a plain line, a hollow diamond at the whole's end, a filled diamond at the whole's end, with Studio and Equipment as the example.
MOTION: The plain line draws on "plain association"; the hollow diamond appears on "hollow diamond is aggregation"; the filled diamond appears on "filled diamond is composition"; a reading arrow runs out of the diamond on "read it from the diamond".
AVATAR: Picture-in-picture bottom-right, clear and steady.
CAPTION NOTES: Say "the whole's end". Spell "aggregation" and "composition". Expand UML as Unified Modeling Language on first use.
NARRATION: Now the relationships that say more than related to. A plain association line says two classes are connected. Aggregation and composition say something stronger. They say one class is a whole and the other is a part. The notation is a diamond, and the rule that trips up more students than any other is this. The diamond goes at the whole's end of the line. A hollow diamond is aggregation. A filled diamond is composition. Read it from the diamond, outward. A Studio has Equipment. The diamond is on the studio side. If you find yourself reading a diamond as the part is attached to me, you have put it on the wrong end. One honest caution about the standard. In the Unified Modeling Language, composition has a precise meaning, but plain aggregation has very little formal meaning beyond an ordinary association. Many working teams use only composition and plain lines. In this course we use aggregation as documentation, and that means one thing. If you draw a hollow diamond, you must be able to say in one sentence why the part is a part.
TRANSITION: Cut.

### Scene 12  ·  11:55 to 13:10  ·  74 sec  ·  ~179 words
VISUAL: [side-by-side] Left: Studio one, hollow diamond, Equipment zero to many, with a green tick. Right: the same line with the diamond swapped onto the Equipment end, with a red cross and the words "Equipment is made of studios".
MOTION: The green tick appears on "one studio holds many pieces of equipment"; the diamond slides across on "swapped the diamond"; the red cross lands on "the absurdity is obvious".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "zero to many". Say "lab two".
NARRATION: There is a numeric rule that goes with the diamond. In this course, the multiplicity at the whole's end of a whole-part line is one, or zero to one. Why? Because a part that can belong to many wholes at once is not a part in the sense we mean. Lab two checks exactly this. If your checker finds a whole-part line whose whole end is many, it flags it as a sign that the diamond is on the wrong end, or that the relationship has been misclassified. Look at the Studio and Equipment example. Studio one, diamond at the studio, equipment zero to many. One studio holds many pieces of equipment. Each piece of equipment is in at most one studio at a time. If you swapped the diamond onto the equipment end, you would have a whole called Equipment with many studios as parts. Read that aloud and the absurdity is obvious. That is the habit this whole lecture is trying to build. Say the line out loud, in words, in both directions, before you trust it.
TRANSITION: Dissolve.

### Scene 13  ·  13:10 to 14:22  ·  72 sec  ·  ~174 words
VISUAL: [slide] Three questions appear in order, then a three-row decision table: not part-of, plain; part-of and can move or outlive, aggregation; part-of, exclusive, deleted with whole, composition.
MOTION: The questions build on "is it really part of the whole", "belong to more than one whole" and "what should happen to the part"; table rows fall into place on "then the decision falls out".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "lifetime test". Spell "exclusivity".
NARRATION: So how do you choose between the three symbols? Ask three questions about the candidate part. Question one. Is it really part of the whole? Would you say the whole holds it, or is made of it, or are the two merely related? Related things get a plain line. Question two. Can the part belong to more than one whole? A part that moves between wholes, or belongs to two at once, cannot be a composite part. Question three, the one that gives the lifetime test its name. When the whole is deleted, what should happen to the part? If the part should disappear too, composition fits. If it should survive, even for a short while, it does not. Then the decision falls out. Not really a part, plain association. A part that can move or outlive the whole, aggregation. A part that belongs to exactly one whole and is deleted with it, composition. And remember the default. When you are unsure, draw the plain line. A plain line is never a false claim.
TRANSITION: Cut.

### Scene 14  ·  14:22 to 15:37  ·  75 sec  ·  ~182 words
VISUAL: [side-by-side] Three everyday pairs, each with its three answers: invoice and line items, car and wheels, customer and order, each landing on a symbol.
MOTION: Invoice pair resolves on "that's composition"; car pair resolves on "that's aggregation"; customer pair resolves on "plain association"; the words "business rules" glow on "you ask a stakeholder".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "line items". These are analogies, not Pulse Fitness facts.
NARRATION: It helps to try the test on a familiar pair. Take an invoice and its line items. Is a line item part of an invoice? Yes. Can it belong to two invoices? No. If the invoice is deleted, do the line items go too? Yes, they mean nothing without it. That is composition. Now take a car and its wheels. Part of the car? Yes. But wheels can be moved to another car or sold, and they carry on existing. That is aggregation. Now a customer and an order. Related, but an order is not part of a customer in a way that matters, and orders must be kept for history even if the account closes. Plain association. Notice what is doing the work. It is not the English word has. Everything in a class diagram has something. It is the answers to the exclusivity and lifetime questions. Those are questions about business rules, which means you cannot answer them by staring at the diagram. You answer them by asking a stakeholder. That is why these symbols are claims and not decoration.
TRANSITION: Dissolve.

### Scene 15  ·  15:37 to 16:03  ·  26 sec  ·  ~64 words
VISUAL: [slide] Recap card: "Diamond at the whole. Hollow: part can live on. Filled: part dies with whole. Three questions. Default: plain line."
MOTION: Lines build on "diamond at the whole", "three questions" and "plain line".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Quick recap. The diamond always goes at the whole's end, with a one or a zero to one beside it. Hollow means aggregation, filled means composition. Ask whether it is really a part, whether it can belong to another whole, and what should happen to it when the whole is deleted. When you cannot defend a diamond in one sentence, draw the plain line.
TRANSITION: Cut.

## SEGMENT 5 [pause]: Pause and try: choose the symbol
### Scene 16  ·  16:03 to 18:25  ·  142 sec  ·  ~53 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] Three Pulse Fitness lines on a card: Studio to Equipment, Equipment to MaintenanceRecord, ClassSession to Booking, each with a blank symbol slot.
MOTION: The three lines appear one at a time on "three lines"; the countdown ring fills over the pause on "two minutes".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "MaintenanceRecord" and "ClassSession" as one word each.
NARRATION: Pause the video and try this. Pulse Fitness has three lines in its model. Studio to Equipment. Equipment to MaintenanceRecord. And ClassSession to Booking. For each one, decide whether it should be a plain association, aggregation or composition, and say the one fact about Pulse that made you decide. You have two minutes.
PAUSE: 120
QUESTION: Choose plain association, aggregation or composition for each Pulse line: Studio to Equipment, Equipment to MaintenanceRecord, and ClassSession to Booking. Name the one Pulse fact behind each choice.
REVEAL: Studio to Equipment is aggregation, with the hollow diamond at Studio, because a machine can be sold or moved and its record outlives its link to one studio. Equipment to MaintenanceRecord is a plain association, because repair history must survive the machine's retirement. ClassSession to Booking is a plain association, because a booking has two parents, a member and a session, and its own life cycle.
TRANSITION: Dissolve.

## SEGMENT 6 [content]: Whole-part decisions for Pulse Fitness
### Scene 17  ·  18:25 to 19:33  ·  67 sec  ·  ~163 words
VISUAL: [diagram-build] The left panel of w06b-whole-part.svg builds: Studio, hollow diamond, Equipment, then a sticky note "confirm with the four coordinators".
MOTION: The hollow diamond draws on "aggregation, a hollow diamond at Studio"; the machine icon slides to another studio on "moved to another studio"; the sticky note lands on "decision to confirm".
AVATAR: Picture-in-picture bottom-right, measured.
CAPTION NOTES: Spell "Equipment" and "Studio". Say "equipment coordinators".
NARRATION: Let's check your answers, starting with Studio and Equipment. The canonical Pulse model draws this as aggregation, a hollow diamond at Studio. The reasoning is the lifetime test. A studio holds about thirty five major items, treadmills, bikes, racks and specialty machines. A machine can be sold, or moved to another studio after a refit, and its own record does not have to disappear when it leaves. So it is part of a studio's inventory but it outlives its link to any one studio. Here is the honest caveat. The case packet never says whether equipment really moves between studios. The assignment key says it could conceivably be reassigned or sold. So this is a decision to confirm with the four equipment coordinators. If the answer turns out to be never, then composition becomes arguable. A diagram can be right for its stated assumption and still need one question asked. Write the assumption next to the diamond, and you have documented the claim.
TRANSITION: Cut.

### Scene 18  ·  19:33 to 20:41  ·  68 sec  ·  ~165 words
VISUAL: [side-by-side] Left: Equipment with a filled diamond to MaintenanceRecord, and a retired machine whose records vanish. Right: the plain line, with the retired machine's records still present and a warranty tag.
MOTION: The records fade on "history would vanish too"; the warranty tag appears on "warranty evidence"; the plain line replaces the diamond on "plain association".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "MaintenanceRecord". Say "append only".
NARRATION: Next, Equipment and MaintenanceRecord. A maintenance record is created when someone logs an issue, and it gets a resolved time when the repair finishes. It is tempting to draw a filled diamond. A record belongs to one machine, after all. But run the lifetime test. What happens when a machine is retired? Corporate wants a company wide view of what is broken, what is under warranty and what needs replacing. If the records vanished with the machine, that history, including the warranty evidence, would vanish too. So the record is not a deletable part. A retired machine gets a status, not a delete. The canonical model therefore uses a plain association with one at the equipment end and zero to many at the record end, and records are append only. This is a good example of why you cannot decide a symbol from the grammar of a sentence. A record belongs to a machine, yes. That belonging is not the same as dying with it.
TRANSITION: Dissolve.

### Scene 19  ·  20:41 to 21:46  ·  65 sec  ·  ~158 words
VISUAL: [diagram-build] Member and ClassSession appear with Booking between them; two candidate diamonds try each end and are crossed out; a seven-state strip appears under Booking.
MOTION: The first diamond is crossed out on "claim the session is the booking's only whole"; the second on "the opposite"; the state strip builds on "Requested, Confirmed, Waitlisted, CheckedIn, Completed, Cancelled and NoShow".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "CheckedIn" and "NoShow" as one word each.
NARRATION: Third, ClassSession and Booking. People often want a diamond here, because a booking cannot exist without a session. But look at what a booking really is. It is a link between a member and a class session. It has two parents, and neither owns it. A diamond at the session end would claim the session is the booking's only whole, and a diamond at the member end would claim the opposite. Both are false. A booking also has a life of its own. Next week you will see its life cycle, with seven states, Requested, Confirmed, Waitlisted, CheckedIn, Completed, Cancelled and NoShow. A thing with its own life cycle and two parents is a classic plain association, or really a class sitting in the middle of two. The same reasoning keeps Member to Membership plain, because memberships keep a history, and Studio to ClassSession plain, because sessions are scheduled events with identities and reporting history of their own.
TRANSITION: Cut.

### Scene 20  ·  21:46 to 22:53  ·  66 sec  ·  ~160 words
VISUAL: [diagram-build] The middle panel of w06b-whole-part.svg builds: Member, filled diamond, NotificationPreference, with a label "illustrative class, not in the canonical model", then a delete arrow cascading down.
MOTION: The filled diamond draws on "filled diamond at Member"; a delete arrow sweeps across on "deleting a member can safely delete the preference rows"; the label "illustrative" appears on "isn't in the model".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "NotificationPreference" as one word. Say "lecture eleven B".
NARRATION: So does Pulse have any composition at all? In the canonical model, no. But the test would say yes for a class like NotificationPreference, an illustrative class that is not in the model. Imagine each member has a record of how they want to be reminded, by text or email, and how many hours ahead. That record is owned by exactly one member, cannot be shared between members, and means nothing without its member. Lecture eleven B uses the same example. That is composition, a filled diamond at Member, and the multiplicity at the whole end is one. Why does the choice matter? Because it travels into design. Composition tells the database designer that deleting a member can safely delete the preference rows too. Aggregation tells them it must not. So a diamond is not a drawing flourish. It is an instruction about what happens to data when something is deleted, and a wrong one can destroy history you needed.
TRANSITION: Dissolve.

### Scene 21  ·  22:53 to 23:14  ·  21 sec  ·  ~51 words
VISUAL: [slide] Recap card: "Studio to Equipment: aggregation, confirm the assumption. Equipment to MaintenanceRecord: plain, history kept. Booking: two parents, plain."
MOTION: Lines build on "aggregation", "history kept" and "two parents".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Quick recap. Studio to Equipment is aggregation, with the assumption written down. Equipment to MaintenanceRecord stays plain, because repair history outlives the machine. Booking has two parents and its own life cycle, so it stays plain too. A diamond is a claim about what happens to data when something is deleted.
TRANSITION: Cut.

## SEGMENT 7 [content]: Generalization and the is-a test
### Scene 22  ·  23:14 to 24:16  ·  62 sec  ·  ~150 words
VISUAL: [diagram-build] The canonical half of w06b-staff-hierarchy.svg builds: StaffMember with four attributes, then Instructor and PersonalTrainer each pointing a triangle upward, then their own attributes.
MOTION: The triangles draw on "hollow triangle on a line"; an arrow runs down the hierarchy on "inheritance flows down"; the subclass attributes appear on "each subclass adds its own".
AVATAR: Picture-in-picture bottom-right, steady.
CAPTION NOTES: Spell "StaffMember", "hourlyRate" and "certifications". Say "teach class" and "book session".
NARRATION: Now the strongest relationship of the three, generalization. A hollow triangle on a line says that one class is a kind of another. The subclass inherits every attribute, operation and association of the superclass. That is powerful, and it is why a wrong generalization is expensive. Every inherited feature applies to every subclass, whether it should or not. The triangle goes at the superclass end. Here is the easy way to remember it. Inheritance flows down, from the superclass to the subclass, but the triangle points up, at the thing being generalized. In Pulse, Instructor and PersonalTrainer both point their triangles at StaffMember. StaffMember holds the shared facts, staff identifier, name, contact information and employment type. Each subclass adds its own. Instructor adds certifications and a teach class operation. PersonalTrainer adds an hourly rate and a book session operation. Before you draw one of these triangles yourself, run three tests.
TRANSITION: Cut.

### Scene 23  ·  24:16 to 25:20  ·  65 sec  ·  ~156 words
VISUAL: [side-by-side] Left: the rejected drawing from w06b-staff-hierarchy.svg with PersonalTrainer under Instructor. Right: two sentences "A PersonalTrainer is a StaffMember: true" and "A StaffMember is a PersonalTrainer: false".
MOTION: The true and false labels land on "True" and "False in general"; certifications flows into PersonalTrainer on "every trainer would inherit certifications"; a question mark appears on "does every personal trainer teach".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "substitutability". Spell "PersonalTrainer".
NARRATION: Here are the tests. Test one. Say it in both directions. A PersonalTrainer is a StaffMember. True. A StaffMember is a PersonalTrainer. False in general. That asymmetry is exactly what generalization expresses. If you can say it truthfully both ways, you have two names for one class. Test two. Check every inherited feature. Every attribute, operation and association of the superclass has to make sense for every subclass. This is substitutability. Anywhere the system expects a StaffMember, an Instructor should be able to stand in without surprise. Suppose we had drawn PersonalTrainer under Instructor instead. Then every trainer would inherit certifications and the teach class operation. Does every personal trainer teach group classes? The case packet never says they do. The test fails, and the diagram would be making a claim that stakeholders would reject. The fix is to look for what the two roles genuinely share, and that is the staff member they both are.
TRANSITION: Dissolve.

### Scene 24  ·  25:20 to 26:28  ·  67 sec  ·  ~163 words
VISUAL: [slide] Two crossed-out drawings: ConfirmedBooking and WaitlistedBooking as subclasses of Booking, and Person with Member and StaffMember as siblings. Beside them, the replacements: a status attribute, and a link between objects.
MOTION: The Booking subclasses are crossed out on "an object doesn't change its class"; the Person drawing is crossed out on "exactly one of them"; the replacements slide in on "use a status attribute".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "ConfirmedBooking" and "WaitlistedBooking". Say "state machine".
NARRATION: Test three is the one that catches the cleverest mistakes. Is it a kind, or is it a state or a role? Consider a Booking. It moves from Requested to Confirmed, and later to CheckedIn. It would be tempting to draw ConfirmedBooking and WaitlistedBooking as subclasses of Booking. But an object does not change its class. The same booking object moves between those states. That is a status, held in an attribute, and the movement between statuses is the job of the state machine you will meet in week seven. Roles are trickier. If a front desk associate also joins the gym, that person is a staff member and a member. A new Person superclass with Member and StaffMember as siblings would say a person is exactly one of them. The moment that fails, the hierarchy fails. When something can change class over time, or hold two at once, do not use a triangle. Use a status attribute, or a link between objects.
TRANSITION: Cut.

### Scene 25  ·  26:28 to 27:31  ·  63 sec  ·  ~153 words
VISUAL: [slide] Two open-question cards pinned beside the StaffMember box: "Front desk and studio managers: where do they go?" and "Can one person be both instructor and trainer?"
MOTION: The first card pins on "front desk associates and studio managers"; the second on "both an instructor and a personal trainer"; the word "abstract" in italics fades in on "can't be abstract".
AVATAR: Picture-in-picture bottom-right, measured.
CAPTION NOTES: Say "abstract" and "concrete". Spell "StaffMember".
NARRATION: The canonical Pulse hierarchy raises two questions that the case packet does not answer, and it is worth practicing how to raise them. First, StaffMember has just two subclasses in the model, Instructor and PersonalTrainer. But the case packet lists front desk associates and studio managers as staff too. If the system must store those people, then StaffMember cannot be abstract, because there would be staff who are neither instructor nor trainer. Either StaffMember is a concrete class, or it needs more subclasses. Second, can one person be both an instructor and a personal trainer? The packet is silent. If yes, the plain hierarchy, which makes subclasses exclusive, is the wrong tool. You would need overlapping subclasses, which the course textbook covers, or you would model the roles as linked objects. Neither of these is an error in the model. They are questions the model has surfaced, and surfacing questions is the job.
TRANSITION: Dissolve.

### Scene 26  ·  27:31 to 28:36  ·  65 sec  ·  ~156 words
VISUAL: [slide] A list of five "looks like generalization, isn't" drawings builds one by one, each with a one-line reason; the last, YogaSession and CyclingSession, gets an amber tag "legal, but does it earn its place?".
MOTION: Items build on "similar attribute names", "states drawn as subclasses" and "part of drawn as kind of"; the amber tag appears on "a topic attribute on ClassSession is simpler".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "YogaSession" and "CyclingSession". Say "factoring".
NARRATION: To close the section, here is a short list of drawings that look like generalization and are not. Similar attribute names. Equipment and Studio both have a name. That does not make one a kind of the other. States drawn as subclasses, which we have seen. Part of drawn as kind of. A Studio is not a kind of Equipment, and a treadmill is not a kind of Studio. Overlapping roles drawn as exclusive kinds. And finally, a hierarchy that adds nothing. YogaSession and CyclingSession are each a ClassSession, so they pass the is-a test. But if they add no attributes or behavior beyond a different topic, a topic attribute on ClassSession is simpler, and the model is smaller. Passing the is-a test makes a generalization legal. Whether it earns its place is a second question, and the answer is whether the subclass adds something. Week eight returns to this idea when it talks about factoring.
TRANSITION: Cut.

### Scene 27  ·  28:36 to 28:58  ·  23 sec  ·  ~55 words
VISUAL: [slide] Recap card: "Triangle at the superclass. Three tests: both directions, every inherited feature, kind not state or role. Legal is not the same as useful."
MOTION: Lines build on "triangle at the superclass", "three tests" and "legal".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Quick recap. The triangle goes at the superclass, and every subclass inherits everything. Test the line in both directions, check that every inherited feature fits every subclass, and make sure you are drawing a kind, not a state or a role. A generalization that passes can still be unnecessary, so ask what the subclass adds.
TRANSITION: Cut.

## SEGMENT 8 [content]: A catalogue of class diagram defects
### Scene 28  ·  28:58 to 30:10  ·  72 sec  ·  ~173 words
VISUAL: [slide] A three-step review routine appears: read every line aloud both ways, check every symbol, check every attribute and operation. Beside it, a numbered strip from one to ten.
MOTION: Steps build on "read every line aloud", "check every symbol" and "check every attribute and operation"; the strip lights up on "ten defects"; a decoy tag appears on "a decoy that's already correct".
AVATAR: Picture-in-picture bottom-right, brisk.
CAPTION NOTES: Say "defect" and "catalogue". Spell "decoy".
NARRATION: Class diagrams fail in repeatable ways, so we can catalogue the failures. There are ten defects here, and they cover most of what you will see in your own work and in a reviewer's comments. The review routine is the same each time. First, read every line aloud, in both directions. Second, check every symbol, and ask what claim it makes. Third, check every attribute and operation. Is it a single fact? Is it computed? Is it a key? Is it behavior a business person would recognize? Hold that routine in mind as the defects go by, because the routine finds defects the catalogue does not list. The catalogue is just the set of failures that come up often enough to have names. At the end of this section there is an interactive fixer. You will get a flawed Pulse diagram with eight numbered targets, and for each one you will name the defect and choose the repair. One of the eight is a decoy that is already correct, which keeps you honest.
TRANSITION: Cut.

### Scene 29  ·  30:10 to 31:23  ·  73 sec  ·  ~177 words
VISUAL: [side-by-side] Left: ClassSession and Booking with the numbers swapped, and the sentence it says. Right: the corrected line and its two sentences. Below, a second pair for Equipment one to one with MaintenanceRecord.
MOTION: The swapped numbers highlight on "the number beside a class counts that class"; the corrected numbers slide in on "zero to many goes beside Booking"; the one to one line flashes on "repaired exactly once".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "defect one" and "defect two". Say "zero to many".
NARRATION: Defects one and two are about multiplicity. Defect one, numbers on the wrong end. The number beside a class counts that class, for one object at the other end. Pulse's rule is that one session has many bookings, and each booking is for exactly one session. So one goes beside ClassSession, and zero to many goes beside Booking. Reversed, the diagram says one session has exactly one booking, and a booking spans many sessions. A student who reads the number from the near end will think the reversed version is correct. Defect two, numbers that contradict a rule or the rest of the model. Suppose Equipment is drawn one to one with MaintenanceRecord. That says a machine is repaired exactly once, but the case wants a maintenance history. Or the Member end of Booking has a lower bound of zero. That says a booking can exist with no member. Check every multiplicity against a stated rule, and make sure the same association is not stated differently in two places. Assignment four deducts points for a contradictory pair.
TRANSITION: Dissolve.

### Scene 30  ·  31:23 to 32:29  ·  65 sec  ·  ~158 words
VISUAL: [side-by-side] Three small wrong drawings in a row: diamond at Equipment, filled diamond between Equipment and MaintenanceRecord, triangle at PersonalTrainer end. Each has a caption sentence saying what it claims.
MOTION: The first caption appears on "Equipment is the whole"; the second on "delete repair history with the machine"; the third on "every staff member is a personal trainer".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "defect three" and "defect four". Spell "hourly rate".
NARRATION: Defects three and four are about the wrong symbol. Defect three, the diamond at the part's end. A line between Studio and Equipment with the diamond at Equipment says Equipment is the whole. A treadmill is not made of studios. Move the diamond to the whole. Defect four, the wrong kind of symbol. Three forms are common. First, composition where the part should outlive the whole, such as a filled diamond between Equipment and MaintenanceRecord. That would delete repair history with the machine. Second, a triangle at the wrong end, so that the subclass is drawn as the superclass. Then the diagram says every staff member is a personal trainer, and every instructor would inherit an hourly rate. Third, a triangle used for part of, as if a Studio were a kind of Equipment. In each case, ask what the symbol claims and whether the claim is true. The symbols are not decoration. Each one is a sentence.
TRANSITION: Cut.

### Scene 31  ·  32:29 to 33:36  ·  67 sec  ·  ~163 words
VISUAL: [diagram-build] Member and PersonalTrainer with a many-to-many line and a nextPtTime attribute; then PersonalTrainingSession slides into the middle with startTime and the line splits in two.
MOTION: The attribute highlights on "one slot isn't enough"; the many-to-many line flashes on "no place to put the time"; the new class slides in on "give the link its own class".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "PersonalTrainingSession" and "nextPtTime". Say "defect five" and "defect six".
NARRATION: Defects five and six come as a pair. Defect five, a fact about a link stuck on one class. In Pulse, a member can train with several personal trainers, on different dates. Imagine a team puts a next training time attribute on Member. A member has many trainers, so one slot is not enough. Defect six, a many to many line with no class between. Member zero to many to zero to many PersonalTrainer can say that they are related, but it has no place to put the time, the status, or anything else that belongs to one particular pairing. The cure for both is the same. Give the link its own class. In the canonical model it is PersonalTrainingSession, with its own start time, joined to Member and to PersonalTrainer. You have already seen the same move for Booking, which sits between Member and ClassSession. Whenever you see a fact that belongs to a pair, look for a class in the middle.
TRANSITION: Dissolve.

### Scene 32  ·  33:36 to 34:41  ·  65 sec  ·  ~158 words
VISUAL: [side-by-side] Left: ClassSession with a stored bookedCount and a hand-updated warning. Right: the derived version "/ bookedCount" with a formula note. Below, Booking with memberId and sessionId beside its two lines, then cleaned.
MOTION: The warning pulses on "forget once"; the slash appears on "mark it as derived with a leading slash"; the two key attributes fade on "the lines are the links".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "defect seven" and "defect eight". Spell "bookedCount".
NARRATION: Defect seven, the attribute you can compute. Imagine ClassSession stores a booked count, and someone has to update it every time a booking is made or cancelled. Forget once, and it disagrees with the real bookings. Delete it, or mark it as derived with a leading slash, which says it is calculated from the Booking objects. Store a value only when you have a plan to keep it correct. Defect eight, a foreign key as an attribute. Booking has a member identifier and a session identifier, and also lines to Member and ClassSession. The lines are the links. The attributes say the same thing a second time, and they can drift away from the lines. A small clarification. Identifying attributes of the class itself, like the booking identifier, are fine. They are business identifiers a stakeholder could recognize. It is the references to other classes that do not belong. Those are keys, and keys are a database matter.
TRANSITION: Cut.

### Scene 33  ·  34:41 to 35:53  ·  71 sec  ·  ~172 words
VISUAL: [slide] Booking operations list with setStatus and clickBook crossed out and confirm and waitlist kept; below, the PersonalTrainer-under-Instructor drawing redrawn under StaffMember; then all ten defect names in a row.
MOTION: The two operations are crossed out on "access routine" and "screen dialogue"; the redraw happens on "find the real shared parent"; the ten names light up on "every one of them is a claim".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "defect nine" and "defect ten". Spell "setStatus" and "clickBook".
NARRATION: Defect nine, accessors and screen actions shown as operations. Set status is an access routine. We assume access routines exist, so we do not draw them. Click book is a step in a screen dialogue. It is something a person does at an interface, not a service Booking offers. List domain operations, like confirm and waitlist, that carry a business rule. Defect ten, generalization without a true is-a. Personal trainer drawn under instructor because they share a few attributes. The repair is to find the real shared parent, StaffMember, and move the shared attributes up. That is ten. Notice that every one of them is a claim the model cannot support, whether it is a wrong number, a false whole, an impossible kind, or a fact stored twice. That is the thread through the whole catalogue. A correct diagram is one in which every mark is a claim you can defend. When you review someone else's diagram, or your own, ask of each mark, what does this claim, and is it true?
TRANSITION: Dissolve.

### Scene 34  ·  35:53 to 37:01  ·  69 sec  ·  ~166 words
VISUAL: [screen-recording] The class-fixer widget: select target one, read the claim, choose the kind of defect and the repair, press Check, and watch the diagram redraw with green classes; then target eight, the decoy.
MOTION: The target badge is clicked on "pick one"; the diagram redraws on "redraws the diagram in corrected form"; the hint panel appears on "a hint, not the answer"; target eight is selected on "the eighth".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Name the widget "class fixer". Say "decoy".
NARRATION: Now it is your turn. This is the class fixer widget, and here is how it works. A flawed Pulse diagram shows eight numbered badges. Pick one. The widget reads out what the drawing claims. Then you choose the kind of defect from a list, and pick one of three repairs. A right diagnosis with a right repair redraws the diagram in corrected form, and the changed classes turn green. A wrong choice gets a hint, not the answer. If you pick the right defect but the wrong repair, you get an explanation of why that repair fails. Seven of the targets are real defects. The eighth, the line between Member and Booking, is a decoy. It is correct. The right answer there is leave it alone, and the reason matters. A reviewer who changes everything is not checking anything. Try it before you read on. And notice how often reading the line aloud, in both directions, finds the defect before you reach for the catalogue.
TRANSITION: Cut.

### Scene 35  ·  37:01 to 37:27  ·  26 sec  ·  ~63 words
VISUAL: [slide] Recap card: "Ten defects. Multiplicity, symbol, link facts, computed values, keys, accessors, borrowed hierarchies. Every mark is a claim."
MOTION: Lines build on "ten defects", "link facts" and "every mark is a claim".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Quick recap. The ten defects are wrong multiplicity, wrong symbols, link facts stuck on one class, computed values, keys, accessors and borrowed hierarchies. The routine is the same for all of them. Read each line aloud both ways, ask what each symbol claims, and check each attribute and operation. A correct diagram is one where every mark is a claim you can defend.
TRANSITION: Cut.

## SEGMENT 9 [content]: Class diagram versus database diagram
### Scene 36  ·  37:27 to 38:28  ·  61 sec  ·  ~147 words
VISUAL: [side-by-side] Two readers: a studio manager looking at a class diagram nodding, and a database designer looking at an ERD table with keys. A label under each names the question it answers.
MOTION: The manager's speech bubble appears on "a booking belongs to one member"; the designer's bubble appears on "can't be empty"; the label "different questions, different readers" fades in on "answer different questions".
AVATAR: Picture-in-picture bottom-right, clear.
CAPTION NOTES: Expand ERD as entity relationship diagram on first use; say "E R D".
NARRATION: Let's turn to a confusion that catches many students, class diagram versus database diagram. They look alike. Both draw boxes joined by lines. But they answer different questions for different readers. A class diagram, drawn during analysis, tells stakeholders and developers what business things exist, what each one knows and does, and how they relate. A database diagram, often an entity relationship diagram, or E R D, tells a database designer which tables, columns, keys and constraints will store the data. The reader of the class diagram is someone like a studio manager, who can say, yes, a booking belongs to one member. The reader of the E R D is someone who needs to know the column is called member id, that it cannot be empty, and that it is indexed. If you hand the manager the second diagram, the conversation stops being about the business.
TRANSITION: Cut.

### Scene 37  ·  38:28 to 39:34  ·  65 sec  ·  ~158 words
VISUAL: [diagram-build] The diagram w06b-class-vs-table.svg builds: the Booking class on the left, the bookings table on the right, the dashed design arrow between them, and the two notes below.
MOTION: The class builds on "private attributes"; the table builds on "marked as the primary key"; the dashed arrow draws on "it has become a foreign key column".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "bookings" and "Booking". Say "primary key" and "foreign key".
NARRATION: Look at the same Booking drawn both ways. On the left is the class. Private attributes, booking identifier, status and created time. Public operations, confirm, waitlist, cancel and check in. On the right is the bookings table. Columns for an identifier marked as the primary key, a member identifier and a session identifier marked as foreign keys, a status, and a created time, each with a database type. Count what each one shows and hides. The class shows operations and visibility and has no keys. The table shows keys, types and constraints and has no behavior at all. Where is the association to Member and ClassSession? In the class diagram it is a line with a multiplicity. In the table it has become a foreign key column. Same fact. Different language, and different reader. This is why a key attribute drawn on a class diagram is out of place. It is a table word in an analysis picture.
TRANSITION: Dissolve.

### Scene 38  ·  39:34 to 40:38  ·  64 sec  ·  ~155 words
VISUAL: [side-by-side] Two columns: "Carries over" with classes to tables, attributes to columns, associations to foreign keys, link classes to junction tables; "Decided later" with operations, visibility, derived attributes, generalization.
MOTION: The left items build on "classes become tables", "foreign key on the many side" and "junction table"; the right items build on "operations don't become columns" and "a table has no is-a".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "junction table". Say "lecture eleven B".
NARRATION: So what carries over, and what does not? Most of the class diagram survives into design, but not unchanged. Classes become tables, usually one each. Attributes become columns, now with database types such as integer or text. An association with a one at one end becomes a foreign key on the many side, and the multiplicity tells you whether the column may be empty. A link class, like Booking, becomes a junction table. Now the other side of the ledger. Operations do not become columns. They stay in the domain classes. Visibility has no database equivalent. Derived attributes are usually computed by a query, not stored. And generalization needs a decision, because a table has no is-a. There are three standard mapping strategies, and lecture eleven B walks through them. Notice that every item on the does not carry over list is a decision made later, by someone with a database in front of them.
TRANSITION: Cut.

### Scene 39  ·  40:38 to 41:44  ·  67 sec  ·  ~161 words
VISUAL: [slide] A Booking class with bookingId highlighted green as "business identifier" and sessionId highlighted red as "reference to another class"; a grading note for assignment four on the right.
MOTION: The green highlight appears on "a business identifier"; the red highlight on "states the link twice"; the grading note slides in on "assignment four makes this concrete".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Say "bookingId" as "booking identifier". Say "week eleven".
NARRATION: Identity needs a little care, because it is where the two worlds touch. The canonical Pulse model gives Booking a booking identifier. That is a business identifier, the sort of value a front desk associate could read out. The primary key the database uses might be a generated number instead, and that choice is a design decision, not an analysis one. So the rule is not no identifiers on the class diagram. It is no keys that point at other classes. A session identifier on Booking plus a line to ClassSession states the link twice. That is redundant, and it is a sign the diagram has drifted into design. Assignment four makes this concrete. You will hand in a class diagram with typed attributes and domain operations. If it contains foreign keys, join tables or column types, it is solving the wrong problem. Week eleven is where you will design the data layer, and your class diagram will be the input.
TRANSITION: Dissolve.

### Scene 40  ·  41:44 to 42:05  ·  21 sec  ·  ~50 words
VISUAL: [slide] Recap card: "Class diagram: business objects, behavior, no keys. Database diagram: stored data, keys, no behavior. Operations stay behind."
MOTION: Lines build on "business objects", "stored data" and "operations stay behind".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Quick recap. A class diagram describes business objects and their behavior for stakeholders, with no keys. A database diagram describes stored data for the database designer, with keys and types and no behavior. Classes and associations carry over into tables, while operations, visibility and generalization are handled by later decisions.
TRANSITION: Cut.

## SEGMENT 10 [pause]: Pause and try: check the check-in rule
### Scene 41  ·  42:05 to 44:33  ·  148 sec  ·  ~67 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] Two rule cards side by side: the check-in steps from the use case, and the Booking state machine's check-in guard, with a blank "class and attribute needed" slot under each.
MOTION: The two cards appear on "check in steps" and "state machine"; the countdown ring fills over the pause on "two minutes".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "CheckedIn" and "ClassSession" as one word each.
NARRATION: Pause the video and try this. The check in use case says the system verifies the booking is Confirmed and the class has not yet started, then marks it CheckedIn. The Booking state machine allows check in on the class day, before the class ends. For each rule, name the class and attribute it needs. Is anything missing from the Pulse class model? You have two minutes.
PAUSE: 120
QUESTION: The check-in use case needs the booking to be Confirmed and the class not yet started. The Booking state machine allows check-in on the class day before the class ends, and ends unattended bookings as NoShow when the class ends. Which class and attribute does each rule need, and is anything missing from the canonical model?
REVEAL: Booking status holds Confirmed and CheckedIn, and ClassSession startTime answers whether the class has started. But the class-ends event and the before-class-end guard need an end time or a duration, and ClassSession has only a start time and a capacity, so that is a gap. Also the two rules disagree: one needs the class not started, the other allows check-in until it ends. Ask the front desk which is right.
TRANSITION: Dissolve.

## SEGMENT 11 [content]: Checking a class diagram against use cases
### Scene 42  ·  44:33 to 45:40  ·  67 sec  ·  ~163 words
VISUAL: [side-by-side] Left: Booking and ClassSession boxes with status and startTime ticked green and a red empty slot labelled "end time or duration". Right: the two check-in rules, one crossed against the other.
MOTION: The ticks appear on "a status attribute" and "a start time"; the red slot pulses on "no end time and no duration"; the two rules collide on "the two rules disagree".
AVATAR: Picture-in-picture bottom-right, measured.
CAPTION NOTES: Spell "startTime" as "start time". Say "no show".
NARRATION: Let's check your answers. For the status rule, Booking has a status attribute that can hold Confirmed and CheckedIn, and a check in operation, so that part is supported. For has the class started, ClassSession has a start time, so that is supported too. Now the interesting part. The state machine's guard says before the class ends, and its transition for no shows fires when the class ends. Both need to know when a class finishes. ClassSession in the canonical model has a start time and a capacity, but no end time and no duration. That is a gap, found by checking the model against a behavior, and it is the sort of thing that surfaces as a bug during testing if you do not catch it now. And the two rules disagree. One says the class must not have started. The other says before it ends. Late arrivals either can or cannot check in. The analyst does not pick. The analyst asks.
TRANSITION: Cut.

### Scene 43  ·  45:40 to 46:49  ·  69 sec  ·  ~166 words
VISUAL: [diagram-build] Two arrows between a column of use-case steps and a column of model elements: one pointing right labelled "necessary", one pointing left labelled "sufficient".
MOTION: The first arrow draws on "which use case step needs it"; a model element turns amber on "gold plating candidate"; the second arrow draws on "where the model keeps what the step reads".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "necessary" and "sufficient". Spell "gold plating".
NARRATION: That check you just did is a small version of a method worth naming. A class diagram is correct only if it supports the use cases, and contains nothing the use cases do not justify. So check in two directions. Direction one, necessary. Take each class, attribute, operation and association, and ask which use case step, requirement or stakeholder statement needs it. An element with no answer is a gold plating candidate. Remove it, or find the requirement it belongs to. Direction two, sufficient. Take each use case step and ask where the model keeps what the step reads, changes or decides. A step with no home is a missing class, attribute or operation, or a use case that was badly scoped. You will see the same two directions again in week eight, when you balance models against each other, and in week ten, when you specify classes. The idea is always the same. Every need has a home, and everything that exists has a reason.
TRANSITION: Dissolve.

### Scene 44  ·  46:49 to 47:58  ·  70 sec  ·  ~168 words
VISUAL: [chart] A traceability table builds row by row: Book a Class, Join Waitlist, Cancel a Booking, Check In at Front Desk, Renew Membership, Log an Equipment Issue, Update Equipment Status, each with the classes it touches.
MOTION: Rows fill in on "Book a Class creates a Booking", "Join Waitlist needs a Booking" and "Equipment use cases"; an empty cell flashes on "scan for empty cells".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell the use case names exactly. Say "traceability table".
NARRATION: A simple table makes the check quick. List the use cases down the side. For each one, list the classes it touches, and what the model must support. Take the booking use cases. Book a Class creates a Booking, reads the membership status and tier, and reads the session's capacity and its bookings. Join Waitlist needs a Booking with status Waitlisted and some way to decide who is next. Cancel a Booking changes status and frees a seat. The equipment use cases, Log an Equipment Issue and Update Equipment Status, touch Equipment and MaintenanceRecord. Now scan for empty cells. Does every use case touch at least one class? A use case that touches no class has no data to work on and has probably been scoped badly. Does every class appear against at least one use case? A class that appears nowhere is a candidate for the necessary check. You can build this table in ten minutes, and it is one of the cheapest reviews in the course.
TRANSITION: Cut.

### Scene 45  ·  47:58 to 49:05  ·  67 sec  ·  ~161 words
VISUAL: [slide] Two sticky notes on an open-questions board: "Waitlist order: how do Elite priority and arrival order combine? Owner: studio managers" and "Payments: does Pulse store a receipt? Owner: owner and corporate ops".
MOTION: The first note pins on "waitlist order"; the second on "the payment gateway"; a red "do not guess" stamp lands on "the guess becomes code".
AVATAR: Picture-in-picture bottom-right, steady.
CAPTION NOTES: Say "open item" and "Elite". Spell "payment gateway".
NARRATION: What does a check produce? Rarely a pass. It produces a list of questions for stakeholders. That is the right outcome, and the habit to build is how you treat each question. Treat it as an open item until someone with authority answers it. Do not silently invent a rule to make the diagram look complete. Suppose waitlist order looks unresolved. You could add a priority attribute and move on. But the case says Elite members get priority on the waitlist, and nobody has told you how priority interacts with who joined first. If you guess, the guess becomes code. Write it down as an open question with an owner, and ask the studio managers. The same goes for payments. The renew membership use case involves the payment gateway, yet the model has no payment class. The case says Pulse keeps its gateway and the new system integrates with it. Whether Pulse stores a receipt is a question, not an assumption.
TRANSITION: Dissolve.

### Scene 46  ·  49:05 to 49:26  ·  22 sec  ·  ~52 words
VISUAL: [slide] Recap card: "Necessary: every element has a reason. Sufficient: every step has a home. Build the table. Gaps become questions with owners."
MOTION: Lines build on "necessary", "sufficient" and "questions with owners".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Quick recap. Check the class diagram against the use cases in both directions. Necessary means every element traces to a need. Sufficient means every use case step has a home. A table makes it quick, and the result is a list of open questions with owners, not a set of silent guesses.
TRANSITION: Cut.

## SEGMENT 12 [example]: Pulse Fitness worked example: refining the eleven-class model
### Scene 47  ·  49:26 to 50:26  ·  59 sec  ·  ~143 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard shows the eleven canonical classes with their nine lines, and four numbered steps appear along the top: walk, symbols, generalization, check.
MOTION: The eleven classes appear on "Member, Membership, Studio"; the four steps light up one at a time on "step one is a walkthrough", "step two is the symbol" and "step four is the check"; the word "defensible" appears on "more defensible".
AVATAR: Picture-in-picture bottom-right, calm.
CAPTION NOTES: Spell all eleven class names exactly: Member, Membership, Studio, ClassSession, Booking, StaffMember, Instructor, PersonalTrainer, PersonalTrainingSession, Equipment, MaintenanceRecord.
NARRATION: Now let's refine the whole Pulse Fitness model in one pass. We start with the canonical eleven classes and nine associations from lecture six A. Member, Membership, Studio, ClassSession, Booking, StaffMember, Instructor, PersonalTrainer, PersonalTrainingSession, Equipment and MaintenanceRecord. Step one is a walkthrough. We already ran the full class booking. Four small cards, clear collaborators, and one gap, waitlist order. Step two is the symbol on every association, so we will apply the lifetime test nine times. Step three is the generalization. Step four is the check against the use cases. I want you to notice something about the pace. Each step is short, because each step asks a narrow question. The model is not getting bigger. It is getting more defensible. By the end, you will know what every mark on the diagram claims, and which claims are still waiting on a stakeholder.
TRANSITION: Cut.

### Scene 48  ·  50:26 to 51:29  ·  63 sec  ·  ~153 words
VISUAL: [chart] A nine-row table builds: each association with its symbol and its reason; the first five rows, all plain, fill in.
MOTION: Rows fill in on "Member to Membership", "ClassSession to Booking" and "Instructor to ClassSession"; a counter reading "five plain lines" appears on "so far, five plain lines".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell the class names exactly. Say "plain association".
NARRATION: Step two. Go down the nine associations and give each a symbol with a reason. Member to Membership. Plain. Memberships keep a history over time, and a membership is not a part of a member in any way that affects deletion. Member to Booking. Plain. A booking is a link between two things and belongs to neither. ClassSession to Booking. Plain. Two parents and its own life cycle. Studio to ClassSession. Plain. Scheduled events with their own history. Instructor to ClassSession. Plain. That is a teaching relationship, not a part of. So far, five plain lines. The reasons are not the same, though. Some are about history, some about two parents, some about a different kind of ownership. If you wrote because it is obviously not a part, that is not a reason. Name the specific fact about Pulse that rules out the diamond. That is what earns the mark in assignment four.
TRANSITION: Dissolve.

### Scene 49  ·  51:29 to 52:27  ·  58 sec  ·  ~140 words
VISUAL: [chart] The remaining four rows of the table fill in, the Studio to Equipment row highlighted with a hollow diamond icon, and a counter "one diamond in nine lines".
MOTION: The diamond row highlights on "aggregation, with the hollow diamond at Studio"; the counter appears on "count the diamonds"; a lab two checker badge appears on "lab two ever flags".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "PersonalTrainingSession". Say "lab two".
NARRATION: Now the remaining four. Studio to Equipment. Aggregation, with the hollow diamond at Studio. Inventory that can be sold or moved, pending confirmation from the coordinators. Equipment to MaintenanceRecord. Plain. Repair history is kept after retirement. Member to PersonalTrainingSession. Plain. This is the link class between a member and a trainer, so the line is the ordinary kind. And PersonalTrainer to PersonalTrainingSession. Plain, the other half of the same link. Count the diamonds. One. A model with nine associations and one whole part line is typical. Most relationships between business things are plain associations, and a diagram dotted with diamonds should make you suspicious. And notice the multiplicity rule. The only diamond sits on a line where the whole end is one. If your checker in lab two ever flags a whole end of many, come back to this step.
TRANSITION: Cut.

### Scene 50  ·  52:27 to 53:24  ·  58 sec  ·  ~139 words
VISUAL: [diagram-build] The StaffMember hierarchy rebuilds on the whiteboard with three test ticks beside it: both directions, every feature, kind not state.
MOTION: The first tick appears on "yes to both, and the reverse is false"; the second on "does every inherited feature apply"; two open-question cards pin on "stay on the open list".
AVATAR: Picture-in-picture bottom-right, measured.
CAPTION NOTES: Spell "StaffMember", "Instructor" and "PersonalTrainer".
NARRATION: Step three, the generalization. Instructor and PersonalTrainer under StaffMember. Run the tests. Is a personal trainer a staff member, and is an instructor? Yes to both, and the reverse is false. Does every inherited feature apply? Staff identifier, name, contact information and employment type, for both roles. Yes. Is either subclass really a state or a role? In the model as drawn, no. Each one adds something of its own, certifications and teach class for one, hourly rate and book session for the other, so the hierarchy earns its place. Now remember what the tests cannot settle. Whether one person can hold both roles, and whether front desk associates and studio managers belong somewhere in the hierarchy. Those stay on the open list. A generalization that passes the tests today is a generalization under review, not a closed question.
TRANSITION: Dissolve.

### Scene 51  ·  53:24 to 54:28  ·  63 sec  ·  ~153 words
VISUAL: [slide] The open-questions board begins: finding one, waitlist order, and finding two, payments, each with the evidence, the owner and the question.
MOTION: Finding one pins on "waitlist order"; the Elite badge appears on "priority waitlist"; finding two pins on "payments".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "state machine". Spell "Elite".
NARRATION: Step four, the check against the use cases. It turns up five items. Number one, waitlist order. The Booking state machine moves a waitlisted booking to Confirmed when a spot opens and the booking is next in line. The case packet says Elite members have a priority waitlist. But the model holds only a booking creation time and a membership tier. How priority and arrival order combine is not written anywhere. Number two, payments. Renew Membership involves the payment gateway, but the model has no payment class. The case says Pulse integrates with its gateway and does not rebuild payment processing. So ask whether Pulse needs to store a receipt or a reference. Neither of these is an error. They are places where the model is honest about what it does not know, and the right next step is a question to a named person, such as a studio manager or the owner.
TRANSITION: Cut.

### Scene 52  ·  54:28 to 55:34  ·  67 sec  ·  ~161 words
VISUAL: [side-by-side] Left: the two check-in rules and the missing end time. Right: the use-case model's actor generalization, Personal Trainer under Instructor, beside the class model's siblings under StaffMember.
MOTION: The rules collide on "cannot both be the whole rule"; the actor drawing appears on "specialization of the instructor actor"; a double-headed question arrow appears on "ask whether trainers teach classes".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "actor" and "class". Spell "StaffMember".
NARRATION: Number three, check in timing. The check in use case says the class must not have started. The Booking state machine allows check in until the class ends. And as we saw in the pause, ClassSession has no end time or duration for the class ends event. Number four, actors versus classes. The use case model draws the personal trainer actor as a specialization of the instructor actor. The class model makes the two siblings under StaffMember. Different models can legitimately differ, because an actor is a role in a use case and a class is a thing the system stores. But a reviewer should ask whether trainers teach classes, and then align the two. If they do, the class hierarchy may be wrong. If they do not, the actor generalization may be. Either way, the two models must stop quietly disagreeing, and the only way to find out which is right is to ask the people who run the studios.
TRANSITION: Dissolve.

### Scene 53  ·  55:34 to 56:32  ·  58 sec  ·  ~140 words
VISUAL: [chart] A small chart of three report measures, fill rate, no-show rate and equipment downtime, each with an arrow to the attributes that produce it, ending in a green "covered" stamp.
MOTION: The three arrows draw on "capacity and bookings", "Booking status" and "reported and resolved times"; the green stamp lands on "passes the sufficient check"; the whiteboard zooms out on "stand back".
AVATAR: Picture-in-picture bottom-right, warm.
CAPTION NOTES: Say "no show". Spell "MaintenanceRecord".
NARRATION: Number five is a pass. The Generate Utilization Report use case needs class fill rates, no show rates and equipment downtime. Fill rates come from capacity and bookings. No show rates come from Booking status. Equipment downtime comes from the reported and resolved times on MaintenanceRecord. No new class is needed, so the report passes the sufficient check. Passing matters as much as failing. It tells you that a use case is covered and does not need a rewrite. Now stand back. The canonical model did not change in this whole exercise. We added reasons to every symbol, and we added a list of questions. That is what refinement mostly is. Not new boxes, but defensible marks, and an honest record of what is still unknown. That list of open questions is as much a deliverable as the diagram is.
TRANSITION: Cut.

## SEGMENT 13 [mistakes]: Common mistakes
### Scene 54  ·  56:32 to 57:34  ·  62 sec  ·  ~149 words
VISUAL: [slide] Mistakes one and two on cards: "Diamond by feel" and "Generalization from similar names", each with a one-line repair.
MOTION: Card one appears on "aggregation for every has a line"; card two appears on "share attribute names".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: Say "is-a test" and "substitutability check".
NARRATION: Let's close with the mistakes that cost the most points. Mistake one, drawing aggregation for every has a line, or picking the symbol by feel. Students often reason that a Studio has Classes, so it must be aggregation. But has a is true of almost everything on the diagram. The lifetime test gives you a reason you can state in a sentence, and the plain line is the default when you cannot. Mistake two, building a generalization because two classes share attribute names, or because one is kind of like another. Run the is-a test and the substitutability check. Never draw states or overlapping roles as subclasses. A good habit is to say the sentence a PersonalTrainer is a StaffMember out loud, then say the reverse, and then check one inherited feature on each subclass. It takes fifteen seconds, and it would have caught the trainer under instructor error.
TRANSITION: Cut.

### Scene 55  ·  57:34 to 58:39  ·  65 sec  ·  ~157 words
VISUAL: [slide] Mistakes three and four on cards: "Checking the diagram only against itself" and "Database design leaking into analysis", each with a repair.
MOTION: Card three appears on "only against itself"; card four appears on "foreign keys, join tables, column types".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "week eleven".
NARRATION: Mistake three, checking the diagram only against itself. A diagram can be perfectly consistent, every multiplicity readable, every symbol justified, and still miss a use case. Consistency is not completeness. Cross check against the use cases in both directions before you call the diagram done, and record what you found, even if it is nothing. Mistake four, letting database design leak into analysis. Foreign keys, join tables and column types all belong to week eleven. On the class diagram, keep the association lines and leave the keys out. A related slip goes the other way. Treating the class diagram as if it were the schema, and then wondering why the operations have no home. They do have a home. It is the domain class. They simply do not become columns. If you catch yourself drawing a table on a class diagram, or an operation on a database diagram, stop and ask which reader the picture is for.
TRANSITION: Dissolve.

### Scene 56  ·  58:39 to 59:41  ·  62 sec  ·  ~150 words
VISUAL: [slide] Mistake five on a card, "Skipping the walkthrough", then a final strip: a diamond claims a lifetime, a triangle claims a kind, a key claims a database, an unchecked box claims a need.
MOTION: Card five appears on "one huge class"; the strip items build on "a diamond claims a lifetime", "a triangle claims a kind" and "an unchecked box".
AVATAR: Full-screen presenter, warm and direct.
CAPTION NOTES: Spell "Studio".
NARRATION: Mistake five, skipping the walkthrough. Teams that go straight from nouns to boxes often end with one huge class, usually Studio or System, that quietly does the work of four. Run a scenario with the cards. Split any card that has unrelated duties, and merge any two cards that only ask each other. If a card carries more than a handful of responsibilities, treat the length itself as the warning. Here is a closing thought on all five mistakes. Each one is a failure to ask what a mark on the diagram claims. A diamond claims a lifetime. A triangle claims a kind. A key claims a database. An unchecked box claims that a use case needs it. The best defense is the habit you have practiced today, reading every mark aloud as a sentence, and asking whether you could defend that sentence to the person who knows the business.
TRANSITION: Dissolve.

## SEGMENT 14 [summary]: Summary and what comes next
### Scene 57  ·  59:41 to 60:49  ·  68 sec  ·  ~164 words
VISUAL: [timeline] A summary timeline across the lecture: CRC cards, whole-part, generalization, ten defects, class versus database, checking against use cases, with the Pulse whiteboard shrinking into the corner.
MOTION: Each stop lights up on "C R C cards", "lifetime test" and "ten common defects"; the whiteboard shrinks on "check every diagram".
AVATAR: Full-screen presenter, warm and direct.
CAPTION NOTES: Say "C R C".
NARRATION: Let's pull it together. C R C cards test a set of classes by acting out scenarios. A good card has one purpose, the right grain, data and duty together, earned collaborators and enough substance to be a class, and a walkthrough turns up gaps before code does. Aggregation and composition are whole part claims, with the diamond at the whole. The lifetime test chooses between plain association, aggregation and composition, and plain is the default. Generalization needs the is-a test, substitutability, and kind rather than state or role. Ten common defects account for most class diagram errors, from backwards multiplicity to borrowed hierarchies, and the fixer gives you practice finding and repairing them. A class diagram is an analysis model of business objects and behavior, while a database diagram is a design model of stored data, so keys stay out of the former. And finally, check every diagram against the use cases in both directions, and treat the gaps as questions for stakeholders.
TRANSITION: Dissolve.

### Scene 58  ·  60:49 to 61:44  ·  55 sec  ·  ~134 words
VISUAL: [slide] Preview card for Lecture 7A "Behavioral modelling: activity diagrams and sequence diagrams", with a small activity diagram and a sequence diagram thumbnail and badges for assignment four and lab two.
MOTION: The 7A card slides in on "lecture seven A"; the two thumbnails appear on "activity diagram" and "sequence diagram"; the badges appear on "assignment four and lab two".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Say "lecture seven A".
NARRATION: Next time, in lecture seven A, we add behavior on top of this structure. Two diagrams. An activity diagram shows the flow of a process, with steps, decisions and parallel work. A sequence diagram shows the messages between objects, in order, to complete one use case. And the objects in the sequence diagram are the classes you have just refined. The walkthrough you did today with cards was a rough draft of a sequence diagram, so the next lecture should feel like a natural step. Before then, assignment four and lab two both draw on today's material, so use the defect catalogue as a checklist before you submit. And try the class fixer again, this time without the hints. If you can find all seven defects and leave the decoy alone, you are ready.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Class diagram practice: CRC cards, aggregation, generalization and common mistakes" with the lecture and week identifiers
- CRC card layout: Class, Responsibilities (knowing and doing), Collaborators
- Five-sign checklist for a good card: one purpose, right grain, data and duty together, earned collaborators, enough substance
- Whole-part notation: plain line, hollow diamond (aggregation), filled diamond (composition), always at the whole's end, with the whole end at one or zero to one
- Lifetime test: three questions and the three-row decision table, with the plain line as the default
- Is-a test: both directions, every inherited feature, kind not state or role
- The ten defects by number with one-line names, and the three-step review routine
- Class diagram versus database diagram comparison table and the Booking class beside the bookings table
- Necessary and sufficient directions of the use-case check, and the traceability table
- Open-questions board: waitlist order, payments, check-in timing, actors versus classes, and the passing report check
- Five common mistakes with their fixes, and the lecture seven A preview card

## ASSETS NEEDED
- Export the four diagrams from the site: w06b-crc-walkthrough.svg, w06b-whole-part.svg, w06b-staff-hierarchy.svg and w06b-class-vs-table.svg
- Screen-record the class-fixer widget: pick a target, make one wrong diagnosis to show the hint, make a right diagnosis with a wrong repair, then fix targets one and two and finish on the decoy, target eight
- Build the running Pulse Fitness whiteboard: four walkthrough cards turning into boxes, then the eleven-class model with a symbol and reason beside each of the nine lines
- Animate a token moving between four CRC cards on a table for the walkthrough scene
- B-roll or illustrations: index cards around a team table, an equipment coordinator with a paper binder, a front-desk tablet, a studio manager reading a diagram
- Side-by-side comparison panels: invoice, car and customer pairs for the lifetime test; the rejected and canonical staff hierarchies

## CHAPTER LIST
- 00:00 Cold open: A tidy diagram that says the wrong thing
- 01:10 What you will be able to do
- 02:07 CRC cards: testing the classes by acting them out
- 10:39 Whole-part notation and the lifetime test
- 16:03 Pause and try: choose the symbol
- 18:25 Whole-part decisions for Pulse Fitness
- 23:14 Generalization and the is-a test
- 28:58 A catalogue of class diagram defects
- 37:27 Class diagram versus database diagram
- 42:05 Pause and try: check the check-in rule
- 44:33 Checking a class diagram against use cases
- 49:26 Pulse Fitness worked example: refining the eleven-class model
- 56:32 Common mistakes
- 59:41 Summary and what comes next

