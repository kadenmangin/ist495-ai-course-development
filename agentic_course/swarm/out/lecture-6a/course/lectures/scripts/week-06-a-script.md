# Week 06 · Lecture A script: Structural modelling: objects, classes and class diagrams

STATUS: deck-based
WORDS: 8183
RUNTIME: 59:46

## SEGMENT 1 [cold-open]: A sentence with no home
### Scene 1  ·  00:00 to 01:12  ·  72 sec  ·  ~175 words
VISUAL: [slide] Title card "Structural modelling", then a use-case sentence on a whiteboard with four Pulse Fitness class boxes beside it and a gap where a fifth box should be.
MOTION: Title builds in on "Structural modelling"; the sentence appears on "one-to-one session"; a dashed empty box pulses on "no place for it".
AVATAR: Full-screen presenter for the first sentence, then picture-in-picture bottom-right. Curious and direct.
CAPTION NOTES: Spell "Pulse Fitness" exactly. Spell "one-to-one" with hyphens.
NARRATION: An analyst on the Pulse Fitness project is reading a use case aloud to her team. A member asks to book a one-to-one session with a personal trainer. She stops in the middle of the sentence. The team has a class for members. They have one for memberships, one for class sessions and one for bookings. But where does a one-to-one session live? It is not a class session, because it has no capacity and no instructor. It is not a booking, because a booking points at a class session. The sentence was sitting in the text all along, and the model had no place for it. That is what this lecture is about. The structure of a system is hidden in the language of its use cases, and a careful reader can pull it out, phrase by phrase, with evidence for every choice. By the end of the hour you will know how to find classes, how to describe them, how to connect them, and how to explain why each one earned its place.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:12 to 02:12  ·  59 sec  ·  ~143 words
VISUAL: [slide] Five numbered objectives appear one at a time on a clean card, with small badges for lab two and assignment four.
MOTION: Each objective builds in on its number; the two badges appear on "lab two" and "assignment four".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Say "lab two" and "assignment four". Spell "attribute" and "operation" correctly.
NARRATION: By the end of this lecture you should be able to do five things. First, tell an object from a class, and an attribute from an operation, using Pulse Fitness examples, and write them in correct class box notation with visibility. Second, apply textual analysis to a use case description and sort every candidate phrase into a class, an attribute, an operation, or something to set aside. Third, decide whether a candidate is a class or an attribute, and decide which class should own an operation. Fourth, draw associations between classes and read multiplicity correctly from both ends. And fifth, trace every class, attribute and operation back to the use case step that justifies it. These skills feed lab two, the class diagram checker, and assignment four, where you build the Pulse Fitness class model. The week overview shows when each is due.
TRANSITION: Cut.

## SEGMENT 3 [content]: Objects and classes
### Scene 3  ·  02:12 to 03:21  ·  69 sec  ·  ~167 words
VISUAL: [slide] Two columns headed "Behavior from the outside" and "Structure on the inside". The left shows a use-case oval, "Book a Class". The right shows an empty class diagram frame.
MOTION: The left column fades in first on "from the outside"; the right column builds on "what the business must remember"; a clock icon with a cross appears on "not the order of events".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "structural model". Say "lecture five B".
NARRATION: In lecture five B you drew use case diagrams, and a use case describes behavior from the outside. A member books a class. A coordinator logs a broken treadmill. A structural model looks at the other side. It describes the things that exist inside the business, and how they connect. In plain words, it records what the business must remember. Notice what it leaves out. It says nothing about how that information is stored, and nothing about how it is created or changed. It also says nothing about order. A structural model is static. It shows what stays true over time, not the sequence in which events happen. Sequence and timing are the job of the behavioral models you will meet next week. For now, think of a structural model as a catalogue of the nouns of the business, with the connections between them drawn in. The diagram that holds this catalogue is the class diagram, and the rest of today builds it up piece by piece.
TRANSITION: Push.

### Scene 4  ·  03:21 to 04:28  ·  67 sec  ·  ~162 words
VISUAL: [diagram-build] The diagram w06a-class-vs-object.svg builds: the Booking class box first, then two object boxes b1 and b2 on the right joined by dashed arrows.
MOTION: The class box draws on "a template"; the object boxes appear on "Booking B one thousand one"; the status values fade to different words on "different values".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Booking". Say "b one" and "b two".
NARRATION: Start with the two words everything else rests on. An object is one specific thing. Priya, the member who joined in March, is an object. Booking B one thousand one, which holds her seat in Tuesday's cycling class, is another. A class is the template that says what every object of that kind has. The class Booking says that every booking has an identifier, a status and a creation time, and that every booking can be confirmed, cancelled or checked in. Look at the two objects on the right of the diagram. Both are bookings, so they have the same structure and the same behavior. But each carries its own values. B one is Confirmed. B two is Waitlisted. The class is the cookie cutter and the objects are the cookies. The technical phrase for a cookie is an instance, and that is all instance means here. One class can have thousands of instances, and the class diagram draws only the template.
TRANSITION: Cut.

### Scene 5  ·  04:28 to 05:36  ·  69 sec  ·  ~166 words
VISUAL: [side-by-side] Left: a correct class name "Booking" with a green tick. Right: three wrong names, "Bookings", "Book" and "BookingTable", each with a red cross and a short reason.
MOTION: The tick appears on "singular, capitalized noun"; each wrong name drops in on "Bookings", "Book" and "a table"; a small plural symbol appears beside the multiplicity on "the plural".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "BookingTable" as one word. Say "multiplicity" clearly.
NARRATION: Two habits will save you trouble early. First, name a class with a singular, capitalized noun. Booking, not Bookings, and not Book. A class describes one kind of thing, and the plural belongs in the multiplicity, where you say how many. Second, never confuse the thing with the record of it. The class Member is not a row in a table and it is not a screen. It is the idea of a member as the business sees one. If you name a class BookingTable or MemberScreen, you have jumped ahead to design and you are describing software instead of the business. Rows and screens come later in the course, and when they do, they will be built from your classes. There is a good reason to hold back. If the business changes how it stores data, say it moves from one database to another, the model of what a booking is should not have to change. A good structural model survives that kind of change.
TRANSITION: Dissolve.

### Scene 6  ·  05:36 to 06:41  ·  65 sec  ·  ~157 words
VISUAL: [side-by-side] Left, "Analysis class": a light Booking box with three attributes and three operations. Right, "Design class": the same box with extra technical items such as a database handle and a screen reference.
MOTION: The left box highlights on "problem domain"; the technical items on the right slide in on "machinery"; an arrow labeled "later" connects the two on "design adds".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "problem-domain". Say "method" as the code word.
NARRATION: The classes you find during analysis are called problem domain classes. They describe the business, and they are deliberately light. They show the facts the business cares about and the behavior it expects. They leave out the technical machinery, such as screens, database access and network calls, which design will add later. That changes how you should read an operation in an analysis class. When the Booking class lists confirm, it says what a booking can be asked to do. It does not say how. The code that eventually carries the operation out is called a method. In analysis you say a booking can confirm itself. In design, someone decides how. This split keeps your analysis model readable by the people who know the business, which includes the front desk associates and the studio managers, and not only by programmers. If your class diagram needs a programmer to interpret it, it has probably drifted out of analysis.
TRANSITION: Cut.

### Scene 7  ·  06:41 to 07:50  ·  68 sec  ·  ~165 words
VISUAL: [diagram-build] An object diagram appears under the Booking class: Priya, b one and a Tuesday cycling session, joined by labeled links, with a question mark beside a stray link that does not fit the class diagram.
MOTION: The three objects fall into place on "object diagram"; the links draw on "at one moment"; the question mark pulses on "something is wrong".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Say "object diagram" as two words. Spell "Priya".
NARRATION: One more notation is worth knowing about, because it gives you a quick test of your own work. UML has an object diagram, which shows specific objects and the links between them at one moment in time. Priya is linked to booking B one thousand one, and that booking is linked to Tuesday's cycling session. You can use this as a sanity check on a class diagram. Pick a believable situation from the business and try to draw it using only the classes and associations you have. If a real situation needs a link that your class diagram does not allow, or an object that has no class, then your class diagram is missing something. If a link your diagram allows could never happen in real life, then your diagram is too loose. The course textbook shows the notation in more detail. For this course you only need the habit: before you trust a class diagram, try to populate it with a few real examples.
TRANSITION: Dissolve.

### Scene 8  ·  07:50 to 08:07  ·  17 sec  ·  ~42 words
VISUAL: [slide] Recap card with three lines: "Object: one thing, own values", "Class: the template", "Analysis classes describe the business".
MOTION: Lines build on "one thing", "template" and "the business".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. An object is one specific thing with its own values. A class is the template that gives similar objects the same structure and behavior. Name classes with singular capitalized nouns. And remember that analysis classes describe the business, not the software.
TRANSITION: Cut.

## SEGMENT 4 [content]: Attributes, operations and visibility
### Scene 9  ·  08:07 to 09:12  ·  65 sec  ·  ~158 words
VISUAL: [slide] The Booking class box with the attribute compartment highlighted, and the notation "name colon Type" shown large beside it.
MOTION: The attribute compartment glows on "attribute"; each of the three attributes slides in on "bookingId", "status" and "createdAt"; the default value syntax appears on "equals sign".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "bookingId" and "createdAt" in camel case. Say "DateTime" as one word.
NARRATION: Now look inside a class. An attribute is a piece of information that every object of the class holds. UML writes it as a name, a colon and a type, with an optional default value after an equals sign. The Booking class has booking id as a String, status as a String, and created at as a DateTime. Use domain types such as String, Integer, Decimal, Date and DateTime. Database column types come later. Choose attributes with care. Include only what the use cases need, because an attribute nobody reads is clutter, and a diagram that cannot be read in one sitting is not doing its job. Then watch for two common mistakes. The first is adding a foreign key, such as a member id on Booking, to point at a Member. The association line already says that, and the extra attribute can contradict it. The second is storing something you could compute, which is the next scene.
TRANSITION: Push.

### Scene 10  ·  09:12 to 10:16  ·  63 sec  ·  ~153 words
VISUAL: [chart] A simple bar for one Tuesday cycling session: capacity twenty-four split into nineteen Confirmed bookings and five free seats, with a formula strip below reading "available seats equals capacity minus confirmed bookings".
MOTION: The bar fills with nineteen blocks on "nineteen confirmed"; the five free blocks appear on "five seats"; the leading slash is drawn on "derived attribute".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "slash available seats". Say "derived attribute" as two words.
NARRATION: Here is the idea behind a derived attribute. Capacity is a fact about a class session. The session holds twenty-four people, say, and that number is stable. But how many seats are still free depends on how many Confirmed bookings exist right now. Suppose, as an illustrative number, there are nineteen. Then five seats are free. If you stored a number of free seats as an ordinary attribute, someone would have to update it every time a booking is confirmed, cancelled or promoted from the waitlist, and sooner or later someone would forget. The stored number would drift away from the truth. So you show it as a derived attribute, written with a leading slash, slash available seats, and you let an operation compute it. A cancellation then changes the answer automatically, with no extra bookkeeping. Whenever a value can be calculated from other model data, derive it, and do not store it.
TRANSITION: Dissolve.

### Scene 11  ·  10:16 to 11:24  ·  68 sec  ·  ~165 words
VISUAL: [side-by-side] Left: a use case paragraph with no identifier anywhere in it. Right: the Booking and Member classes, each with an identifier attribute added and a small tag "added by convention".
MOTION: The paragraph appears on "no identifier"; the identifier attributes slide into the boxes on "bookingId" and "memberId"; the tag appears on "by convention".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "bookingId" and "memberId" in camel case. Say "identifier".
NARRATION: Read any use case description from assignment three and you will notice something. Nobody writes a booking identifier into a step. The text says the member books a class, and it never says the booking has an identifier. Yet the canonical Pulse classes all carry one, booking id, member id, session id, and so on. Identifiers are the one kind of attribute that analysts add by convention, because every object has to be told apart from every other object, and a business always ends up needing a way to point at one particular booking or one particular machine. That raises a general point about textual analysis. The text is evidence, but it is not the whole truth. Some attributes, like identifiers, come from the modelling convention. Others come from stakeholders who know a fact the text never mentioned. So when you trace an element, label it honestly. This came from step three. This came from the convention. This came from a coordinator in a workshop.
TRANSITION: Cut.

### Scene 12  ·  11:24 to 12:26  ·  62 sec  ·  ~150 words
VISUAL: [side-by-side] Left: an operation list "confirm(), cancel(), checkIn()" labeled "domain level". Right: "setStatus(), getStatus()" labeled "mechanics" with a faded overlay.
MOTION: The left list draws on "confirm"; the right list fades on "setStatus"; a bracket around the parentheses pulses on "parentheses are required".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "checkIn" in camel case. Say "set status" and "get status".
NARRATION: An operation is something a class can be asked to do. UML writes it as a name, then parentheses, then optionally parameters and a return type. The parentheses are required even when there is nothing inside them, and that is how a reader tells an operation from an attribute at a glance. Booking has confirm, cancel and check in. Keep operations at the domain level. Confirm says what the business does. Set status is a mechanic that every attribute has by default, so listing it adds noise and says nothing the business cares about. The Assignment four solution key follows this style. It lists operations such as check capacity on a class session, and mark needs maintenance on equipment. When you read down a class's operations, you should be able to tell the story of its life in business language. If the list reads like a database interface, rewrite it.
TRANSITION: Cut.

### Scene 13  ·  12:26 to 13:36  ·  70 sec  ·  ~168 words
VISUAL: [flow-animation] A seat opens in a full class. An arrow runs from the Waitlisted booking, which flips its own status to Confirmed. A second, crossed-out arrow shows a Member object reaching into the booking.
MOTION: The seat icon turns green on "a seat opens"; the booking flips its label on "its own status"; the crossed-out arrow draws on "reach into".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Spell "Waitlisted" and "Confirmed" with capitals. Say "encapsulation".
NARRATION: A verb in a use case has to land on some class, and the rule is simple. Give the operation to the class that holds the information it needs. A seat opens in a full class, and a Waitlisted booking has to become Confirmed. The only thing that changes is the booking's own status, so confirm belongs to Booking. If you put it on Member, the member would have to reach into a booking's private status, and every rule about when a booking may be confirmed would be scattered across several classes. Keeping the rule next to the data is what encapsulation, which you met in lecture five B, buys you. Sometimes an operation needs information from two classes. Choosing the next person in line depends on the session's bookings and on each member's tier, because Elite members get priority on the waitlist. The case packet does not say how those two rules combine. A good analyst records that as an open question, not as an invented rule.
TRANSITION: Dissolve.

### Scene 14  ·  13:36 to 14:39  ·  63 sec  ·  ~153 words
VISUAL: [slide] A visibility key: plus public, minus private, hash protected, tilde package, each with a one-line meaning and a tiny Booking example. A bottom line reads "Convention: private attributes, public operations".
MOTION: The four markers appear on "plus", "minus", "hash" and "tilde"; the convention line draws on "private attributes".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "public", "private" and "protected". Say "package" for the tilde.
NARRATION: Every member of a class can carry a visibility marker. Plus means public, so any class may use the member. Minus means private, so only this class may. Hash means protected, so this class and its subclasses may. UML also has a tilde for package visibility, which you will rarely need. The usual convention is private attributes and public operations. Other classes can ask a Booking to cancel, but they cannot set its status directly, and that is how the booking guarantees that its rules are always applied. Be realistic about when to show these markers. Many analysis diagrams leave visibility out until design, and the table format in assignment four shows typed attributes without markers. That is fine. The point is consistency. If you do show visibility, apply the convention everywhere. A diagram where some attributes are marked and others are not leaves the reader guessing whether the missing marker means something.
TRANSITION: Cut.

### Scene 15  ·  14:39 to 14:58  ·  19 sec  ·  ~46 words
VISUAL: [slide] Recap card with four lines: "Attribute: name colon Type", "Derive, do not store", "Operation: owned by the class with the data", "Visibility: plus and minus".
MOTION: Lines build on "name colon Type", "derive", "the data" and "plus and minus".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Attributes are written name colon type, and a value you can compute should be derived, not stored. Operations are domain level, and each belongs to the class that holds the information it needs. Visibility markers are plus for public and minus for private, applied consistently.
TRANSITION: Dissolve.

## SEGMENT 5 [pause]: Pause and try: three phrases, three homes
### Scene 16  ·  14:58 to 17:04  ·  126 sec  ·  ~64 words  ·  includes 100 sec silent pause
VISUAL: [pause-card] A card listing three phrases from a Pulse use case: "the studio's address", "the instructor's certifications", "the number of seats left in a class". A countdown ring sits beside them.
MOTION: The three phrases appear one at a time on "three phrases"; the countdown ring fills over the pause on "one hundred seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Say "certifications". Spell "Pulse Fitness".
NARRATION: Pause the video and try this. Here are three phrases from Pulse Fitness use cases. The studio's address. The instructor's certifications. And the number of seats left in a class. For each one, decide whether it is best modelled as an ordinary attribute, a derived attribute, or a class of its own, and say which class it belongs with. You have a hundred seconds.
PAUSE: 100
QUESTION: For each phrase, choose ordinary attribute, derived attribute or class, and name the class it belongs with: (1) the studio's address, (2) the instructor's certifications, (3) the number of seats left in a class.
REVEAL: (1) Ordinary attribute address : String on Studio, because nothing treats an address as a thing with a life of its own. (2) Ordinary attribute certifications : String on Instructor, as in the canonical model, or a class only if certifications gained their own data and links. (3) Derived attribute slash availableSeats : Integer on ClassSession, computed from capacity and Confirmed bookings, never stored.
TRANSITION: Dissolve.

### Scene 17  ·  17:04 to 18:13  ·  69 sec  ·  ~166 words
VISUAL: [side-by-side] Three rows reveal the answers: Studio with an address attribute, Instructor with a certifications attribute, and ClassSession with a derived slash available seats attribute.
MOTION: Row one draws on "address"; row two draws on "certifications"; the slash is drawn in on "derived, never stored".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Say "slash available seats". Spell "certifications".
NARRATION: Here is how those three come apart. The studio's address is an ordinary attribute on Studio, a String. Nothing in the use cases treats an address as a thing with a life of its own, so it does not earn a class. If Pulse later needed to report on addresses independently, you would revisit that call. The instructor's certifications are also an ordinary attribute, on Instructor, which is how the canonical model treats them. It would become a class only if certifications grew their own data and relationships, for example an expiry date and a certifying body that other classes needed to refer to. The number of seats left in a class is the derived attribute. It belongs on ClassSession, written slash available seats, and it is computed from the capacity and the Confirmed bookings. Notice the pattern in all three answers. You are not deciding by instinct. You are asking what the use cases need, and whether the information has a life of its own.
TRANSITION: Cut.

## SEGMENT 6 [content]: Finding classes by textual analysis
### Scene 18  ·  18:13 to 19:16  ·  63 sec  ·  ~152 words
VISUAL: [slide] A short use-case description with a highlighter pen moving across it, leaving yellow marks on some phrases. A title reads "Textual analysis".
MOTION: The highlighter sweeps on "underline"; two numbered tabs "Pass one" and "Pass two" appear on "two passes".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "textual analysis". Say "assignment three".
NARRATION: Where do the classes come from? Mostly from the nouns. You already have a stack of use case descriptions from assignment three, and they are full of the vocabulary of the business. Textual analysis means reading those descriptions closely and marking every phrase that could name a class, an attribute or an operation. Of the three techniques in this lecture, it is the most direct, because every class you find comes with evidence. You can point at the exact words in the exact step that justify it. That matters in a review. When a stakeholder asks why Membership is a class, you do not say it felt right. You say step two of the booking flow checks that the member has an active membership, and a membership has a tier, a status and dates. Work in two passes. First you underline, generously. Then you triage, and that is where the judgment happens.
TRANSITION: Push.

### Scene 19  ·  19:16 to 20:22  ·  66 sec  ·  ~159 words
VISUAL: [slide] A table with two columns, "Cue in the text" and "Likely meaning", and six rows: common noun, proper noun, adjective or value, doing verb, having verb, being verb.
MOTION: Rows build one at a time on "common noun", "proper noun", "doing verb" and "being verb"; each row gets a Pulse example on "for example".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "rules of thumb". Spell "Riverside".
NARRATION: In the underline pass, use some rules of thumb. The course textbook gives a fuller list. A common noun, such as a member or a booking, is a likely class. A proper noun or a specific named thing, such as the Riverside studio, is probably an object, and it points you to its class, which is Studio. An adjective or a simple value, such as an active membership or a Confirmed booking, is an attribute or a value of one. A doing verb, such as confirms, cancels or checks in, suggests an operation. A having verb, such as a studio has equipment, suggests an association or a whole and part link. And a being verb, as in an instructor is a staff member, suggests a classification, which you will meet as generalization next lecture. These are cues and not laws. They produce candidates, and some of those candidates will be wrong, which is exactly why a second pass exists.
TRANSITION: Dissolve.

### Scene 20  ·  20:22 to 21:26  ·  64 sec  ·  ~155 words
VISUAL: [diagram-build] Five labeled bins appear in a row: "Class", "Attribute", "Value", "Operation" and "Set aside". A stream of phrase cards drops into them.
MOTION: Each bin builds on "a class", "an attribute", "a value", "an operation" and "set aside"; the phrase cards fall into place on "triage".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "triage". Say "set aside" as two words.
NARRATION: Now the triage. The underline pass over-collects on purpose, and the triage removes the noise. Every candidate ends up in one of five places. It is a class, if the thing has facts of its own and links to other things. It is an attribute, if it is a single fact about one thing. It is a value of an attribute you already have, so Confirmed and Needs Maintenance are values that a status attribute holds, and they are not classes. It is an operation, if it is something a class does. Or it is set aside. Things get set aside when they are the system itself, an actor with no stored data, an output such as a confirmation message, a synonym of something already found, or something outside the project's scope. A beginner's diagram usually fails at this step, by turning every noun into a class. The triage is the discipline that stops that.
TRANSITION: Cut.

### Scene 21  ·  21:26 to 22:31  ·  65 sec  ·  ~157 words
VISUAL: [diagram-build] The diagram w06a-triage.svg builds row by row from the Schedule a Personal Training Session use case, with verdict boxes colored by category.
MOTION: Rows draw one at a time on "a member", "one-to-one session" and "a date and time"; the last two rows grey out on "set aside".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "PersonalTrainingSession" as one word. Spell "scheduledTime" in camel case.
NARRATION: Let's run the triage on the opening sentence of this lecture. The use case is schedule a personal training session. A member is a class, and we already have it. A personal trainer is a class, because a trainer has an hourly rate and takes part in many sessions. An active membership gives us the class Membership, and active is a value of its status. Now the interesting one. A one-to-one session. No existing class can hold it, because a class session has a capacity and an instructor that a one-to-one session lacks. So it becomes a new class, PersonalTrainingSession, and that is the missing box from the cold open. A date and time is an attribute, scheduled time, on that session. Checks that the trainer is free is an operation. The system is set aside, because it is the thing being described. And both people are notified is an output, so it is set aside too.
TRANSITION: Dissolve.

### Scene 22  ·  22:31 to 23:37  ·  66 sec  ·  ~159 words
VISUAL: [screen-recording] The class-finder widget on the lecture page, showing the personal training use case on the left and an empty class diagram on the right. A cursor selects phrases.
MOTION: The cursor selects "member" on "pick a phrase"; the Member box appears on "the diagram builds itself"; a wrong answer shakes slightly on "not quite".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Name the widget "class finder". Say "Class, Attribute, Operation or Neither".
NARRATION: Now try it yourself. On the lecture page there is a widget called the class finder. On the left is the text of a Pulse Fitness use case, and every candidate phrase is a button. On the right is an empty class diagram. Pick a phrase, then press Class, Attribute, Operation or Neither. If you are right, the diagram grows. A class appears as a box. An attribute or operation is added to its class. And once two classes exist, the association between them draws itself, with its multiplicity. If you are wrong, you get a hint about which question to ask, and on the second wrong try you see the verdict. There are three use cases to work through, including log an equipment issue and check in at front desk. Notice how the class finder never asks you to type a name. It trains the decision, which is the part that matters, and the notation is mostly bookkeeping.
TRANSITION: Push.

### Scene 23  ·  23:37 to 24:43  ·  66 sec  ·  ~160 words
VISUAL: [slide] Four questions stacked on a card: "Facts of its own?", "A life of its own?", "Shared or linked?", "Behavior?" with a Pulse pair beneath: "purchase date" versus "maintenance record".
MOTION: Questions build one at a time on "facts of its own", "a life of its own", "shared" and "behavior"; the example pair slides in on "purchase date".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "MaintenanceRecord". Say "attribute or class".
NARRATION: The hardest triage call is between a class and an attribute, so use four questions. First, does it have facts of its own? A purchase date is one fact, so it is an attribute. A maintenance record has a description, a time reported, a time fixed and a machine, so it is a class. Second, does it have a life of its own? Would you need to look it up, change it, or keep it after the thing that mentions it changes? An instructor is looked up and corrected in one place, so Instructor is a class and not a name typed into every session. Third, is it shared or linked to several things? If many sessions point at the same instructor, that is a class with an association. Fourth, does it have behavior? If the business expects the thing to do something, it is a class. A single yes is usually a strong sign, and several yeses settle it.
TRANSITION: Dissolve.

### Scene 24  ·  24:43 to 25:47  ·  64 sec  ·  ~154 words
VISUAL: [side-by-side] Left: an actor stick figure labeled "Equipment Coordinator" with a question mark and the label "role outside the system". Right: the Equipment class with an arrow labeled "who logged it?".
MOTION: The stick figure appears on "an actor is a role"; the arrow draws on "who logged the repair"; a note reading "ask the stakeholders" slides in on "open question".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Spell "Front-Desk Associate" and "Equipment Coordinator".
NARRATION: Actors deserve the same care. Front Desk Associate and Equipment Coordinator are actors in your use case model, but the canonical Pulse class model has no class for either of them. That is acceptable. An actor is a role outside the system, and it becomes a class only if the system must store data about that person. So here is the question to ask. Does PBMS need to record who checked a member in, or who logged a repair? If it does, then some class has to carry that information, perhaps through the staff classes you will meet next lecture. If it does not, the actor stays outside the diagram. The case packet does not settle this. A good analyst does not guess. They write it down as an open question, take it to the stakeholders, and note the decision either way. That small habit is what turns a diagram into a defensible model.
TRANSITION: Cut.

### Scene 25  ·  25:47 to 26:54  ·  68 sec  ·  ~164 words
VISUAL: [slide] A card titled "Why a phrase gets set aside" with four rows: synonym, out of scope, system itself, output. Each row has a Pulse example: "guest" and "visitor", "loyalty points", "the system", "a confirmation message".
MOTION: Rows build on "synonym", "out of scope", "the system itself" and "an output"; a strike-through falls over "loyalty points" on "explicitly out".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Say "synonym". Say "out of scope".
NARRATION: Two of the reasons for setting a phrase aside deserve a closer look, because they catch people out. The first is the synonym. One author writes member, another writes customer, and a third writes client. If all three become classes, the model contains three versions of the same thing, and every later diagram has to choose among them. Before you triage, collapse synonyms into one agreed name, and use the name the business uses. The second is scope. The case packet explicitly puts a loyalty points program out of scope, along with a public marketing website. If a stakeholder mentions loyalty points in a brainstorm, you do not draw a class for them. You note the idea for a future phase and move on. Scope is not your private opinion. It is written down in the case packet, and the triage should respect it. Setting something aside is not rejecting it forever. It is recording a decision, with a reason, that anyone can reopen.
TRANSITION: Cut.

### Scene 26  ·  26:54 to 27:16  ·  22 sec  ·  ~52 words
VISUAL: [slide] Recap card with three lines: "Underline, then triage", "Five places: class, attribute, value, operation, set aside", "Four questions for attribute or class".
MOTION: Lines build on "underline", "five places" and "four questions".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Textual analysis works in two passes. Underline generously, then triage each candidate into a class, an attribute, a value, an operation, or set aside. When you cannot decide between a class and an attribute, ask four questions: facts of its own, a life of its own, shared or linked, and behavior.
TRANSITION: Dissolve.

## SEGMENT 7 [content]: Brainstorming and patterns
### Scene 27  ·  27:16 to 28:17  ·  61 sec  ·  ~148 words
VISUAL: [slide] A table with a stakeholder name card at each seat: analyst, front-desk associate, instructor, equipment coordinator. A whiteboard in the middle holds sticky notes.
MOTION: The four seats fill on "analyst", "front-desk associate" and "equipment coordinator"; sticky notes pop onto the board on "call out".
AVATAR: Picture-in-picture bottom-right, warm.
CAPTION NOTES: Spell "brainstorming". Say "front-desk associate".
NARRATION: Textual analysis finds only what the text mentions. If nobody wrote a use case about a thing, the underline pass cannot see it. That is why you add brainstorming. Gather the people who know the business and ask them to call out the things the system should remember. Put an analyst, a front desk associate, an instructor and an equipment coordinator at one table and ask a plain question. What does Pulse need to keep track of? Write every suggestion on the board, and do not criticize any of them yet. The rules are the ones you know from any brainstorm. Quantity first, judgment later. Then, once the board is full, you triage the list exactly as you did with the text. The same five places apply, and the same four questions decide between a class and an attribute. Brainstorming does not replace the triage. It feeds it.
TRANSITION: Push.

### Scene 28  ·  28:17 to 29:26  ·  69 sec  ·  ~166 words
VISUAL: [side-by-side] Left: a sticky note "warranty" on the whiteboard. Right: the Equipment class gaining a new attribute "warrantyEndDate : Date", with a faint ghost class called Warranty crossed out.
MOTION: The sticky note appears on "warranty"; it slides into the Equipment box on "a single date"; the ghost class fades on "no facts of its own".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "warranty" and "warrantyEndDate" in camel case.
NARRATION: Here is what a brainstorm can find that the text did not. The case packet says that corporate cannot see what equipment is under warranty. Yet no use case in the packet may have named a warranty. An equipment coordinator mentions it at the table, and it goes on the board. Is a warranty a class? Run the four questions. Does it have facts of its own? The only fact anyone can name is the date it ends. Does it have a life of its own, shared among machines? Nobody has said so. Does it have behavior? No. So, on the evidence we have, it is a single date on a machine, an attribute of Equipment, perhaps called warranty end date. If the coordinators later explain that warranties have providers, terms and claims, the answer changes, and Warranty becomes a class. Brainstorming surfaced the idea. Triage decided its shape. Note that the canonical model lists only key attributes, so adding this one is a reasonable extension.
TRANSITION: Dissolve.

### Scene 29  ·  29:26 to 30:30  ·  65 sec  ·  ~156 words
VISUAL: [slide] A definition card: "Pattern: a reusable group of collaborating classes that solves a commonly occurring problem". Three small thumbnail class sketches fade in underneath.
MOTION: The definition draws on "reusable group"; the thumbnails appear one at a time on "a limited-capacity event", "a thing and its history" and "people in roles".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "pattern". Spell "limited-capacity".
NARRATION: The third technique is patterns. A pattern is a reusable group of collaborating classes that solves a commonly occurring problem. Because many businesses share structure, you rarely need to invent a model from nothing. Pulse Fitness contains three familiar shapes. The first is a limited capacity event that people reserve. A class session has a capacity, many bookings, and members who each hold one. The same shape describes seats on a flight, or tables at a restaurant. The second is a thing and its history. Equipment has many maintenance records over its life, just as a vehicle has many service entries. The third is people in several roles. Pulse has instructors and personal trainers who are both staff, which hints at a shared superclass that lecture six B will teach you to draw. None of these shapes is a law. But once you recognize one, you have a head start, and you also have a checklist.
TRANSITION: Cut.

### Scene 30  ·  30:30 to 31:35  ·  65 sec  ·  ~156 words
VISUAL: [side-by-side] Left: an event with a capacity but no reservation class, with a red question mark. Right: the same event with a Booking class filled in. A footer contrasts "analysis pattern" with "design pattern, week ten".
MOTION: The red question mark pulses on "what is missing"; the Booking box slides in on "the reservation"; the footer appears on "week ten".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "analysis pattern" and "design pattern". Say "week ten".
NARRATION: Here is how a pattern works as a checklist. Suppose someone hands you a model with a class session that has a capacity, and nothing else around it. You recognize the shape of a limited capacity event, and you ask what is missing. Where is the reservation? Who holds the seat? That question leads straight to a Booking class, and to the link between members and sessions. Use patterns as prompts and not as answers. The use cases still decide what the model contains, and forcing a familiar shape onto a different problem is a real risk. Also keep these patterns separate from the design patterns you will study in week ten. Those solve software design problems, such as how objects get created. The patterns here describe business structure. When you see the word pattern, ask which kind is meant. For analysis, it means a recurring shape in the business, not a technique for writing code.
TRANSITION: Dissolve.

### Scene 31  ·  31:35 to 32:37  ·  62 sec  ·  ~149 words
VISUAL: [side-by-side] A three-row comparison table: textual analysis, brainstorming, patterns, with columns for "starts from", "strength" and "risk".
MOTION: Rows build on "textual analysis", "brainstorming" and "patterns"; the risk column highlights on "the risk".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "starts from", "strength" and "risk".
NARRATION: How do the three techniques compare? Textual analysis starts from the written use cases. Its strength is that every class has evidence. Its risk is that it finds only what the text says, and it is sensitive to the way somebody happened to word a step. Brainstorming starts from people's knowledge. Its strength is that it surfaces missing vocabulary. Its risk is that it over collects and can drift beyond the scope of the project. Patterns start from known solutions. Their strength is that they are fast and they expose gaps. Their risk is that they can push a familiar shape onto a problem that does not fit it. So use all three. Textual analysis gives you the backbone, because it is anchored in evidence. Brainstorming fills the gaps the text left open. And patterns test whether the result is complete. Then triage the combined list one more time.
TRANSITION: Cut.

### Scene 32  ·  32:37 to 32:52  ·  15 sec  ·  ~37 words
VISUAL: [slide] Recap card with three lines: "Brainstorming: vocabulary", "Patterns: prompts, not answers", "Use all three, then triage".
MOTION: Lines build on "vocabulary", "prompts" and "all three".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Brainstorming surfaces vocabulary the text missed, and patterns prompt you with recurring business shapes. Neither replaces textual analysis. Use all three, and triage the combined list with the same five places and the same four questions.
TRANSITION: Dissolve.

## SEGMENT 8 [pause]: Pause and try: triage four phrases
### Scene 33  ·  32:52 to 34:56  ·  124 sec  ·  ~57 words  ·  includes 100 sec silent pause
VISUAL: [pause-card] A card listing four phrases from Check In at Front Desk: "front-desk associate", "roster", "Confirmed", "marks the booking CheckedIn". A countdown ring sits beside them.
MOTION: The four phrases appear one at a time on "four phrases"; the countdown ring fills over the pause on "one hundred seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "CheckedIn" in camel case. Say "check in at front desk".
NARRATION: Pause the video and try this. Here are four phrases from the check in at front desk use case. Front desk associate. Roster. Confirmed. And marks the booking CheckedIn. For each one, choose class, attribute, value, operation or set aside, and say which class it connects to if it connects to one. You have a hundred seconds.
PAUSE: 100
QUESTION: For each phrase, choose class, attribute, value, operation or set aside, and name the class it connects to: (1) front-desk associate, (2) roster, (3) Confirmed, (4) marks the booking CheckedIn.
REVEAL: (1) Set aside: an actor, with no stored data unless the stakeholders say otherwise. (2) Set aside: a list of one session's Bookings, derived from classes already in the model. (3) A value of Booking's status attribute. (4) An operation, checkIn, on Booking, which changes its own status.
TRANSITION: Dissolve.

### Scene 34  ·  34:56 to 36:02  ·  67 sec  ·  ~161 words
VISUAL: [side-by-side] Four rows reveal the verdicts with colored tags: Set aside, Set aside, Value of status, Operation on Booking.
MOTION: Row one draws on "an actor"; row two draws on "a list of bookings"; row three draws on "a value"; row four draws on "changes its own status".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Spell "checkIn" in camel case. Say "roster".
NARRATION: Here are the verdicts. The front desk associate is an actor, so it is set aside, unless the stakeholders tell you the system must record which associate performed each check in. If they do, you have found a gap, and something has to carry that information. The roster is also set aside. A roster is just a list of one session's bookings, and you can derive it from classes already in the model. It does not need a class of its own, and adding one would create a second copy of the truth. Confirmed is a value. It is one of the states that the booking's status attribute can hold, so the attribute is status and Confirmed is what it contains. And marks the booking CheckedIn is an operation, check in, on Booking, because the booking changes its own status. If you got three of the four, you have the instinct. If you got all four, you are ready for associations.
TRANSITION: Cut.

## SEGMENT 9 [content]: Class diagrams and relationships
### Scene 35  ·  36:02 to 37:10  ·  68 sec  ·  ~164 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard: Member, Booking, ClassSession, Equipment and Studio drawn as simple boxes, not yet connected.
MOTION: The boxes drop in on "classes", "Booking" and "Studio"; a dotted frame closes around them on "class diagram".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "class diagram". Spell "Pulse Fitness".
NARRATION: Now we put the classes together. A class diagram collects your classes and shows the relationships among them. It is the standard UML picture of structure. A few conventions keep it readable. Give each class a clear, capitalized name. List only the attributes and operations the use cases need. Add a note symbol, the little folded rectangle, where a short explanation will help a reader. And expect to improve the diagram over several passes. It is a working model, not a finished drawing. You will redraw it as you learn more from stakeholders, and that is normal. Right now our whiteboard has a handful of boxes and no connections. A box on its own says that something exists. It says nothing about how it relates to anything else, and the relationships are where most of the business rules live. A member who can book a class is a rule. A booking that belongs to exactly one session is a rule. Let's draw the lines.
TRANSITION: Push.

### Scene 36  ·  37:10 to 38:16  ·  66 sec  ·  ~160 words
VISUAL: [diagram-build] On the whiteboard, a solid line draws between Member and Booking. Labels appear: the association name "holds", then role names at each end.
MOTION: The line draws on "solid line"; the name "holds" appears on "association name"; role names slide in on "roles".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "association" and "role names".
NARRATION: The relationship you will draw most is the association. It is a solid line between two classes, and it means that objects of one class are linked to objects of the other. Member and Booking are associated because a member holds bookings. The line can carry a name, usually a short verb phrase, such as holds, which tells the reader how to read it. It can carry role names at each end. A role name describes what part a class plays in the association. Between ClassSession and Instructor, for example, the Instructor end might be labeled teacher. Role names matter most when the same two classes are connected twice, for different reasons, because they tell the reader which line is which. And the line carries multiplicity at each end, which we cover in a moment. Names and roles are optional. Use them when the meaning of the line would otherwise be unclear, and leave them out when it is obvious.
TRANSITION: Dissolve.

### Scene 37  ·  38:16 to 39:18  ·  62 sec  ·  ~150 words
VISUAL: [side-by-side] Left: the class diagram with a Member to Booking line. Right: an object diagram with Priya linked to two bookings. Dashed arrows connect the two sides.
MOTION: The class-level line highlights on "a class diagram records"; the two links on the right appear on "two bookings"; the dashed arrows draw on "allowed".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "navigability". Spell "Priya".
NARRATION: Remember what the line means. Associations connect classes, but the links themselves connect objects. When Priya makes a booking, one Booking object is linked to the object that represents Priya. The class diagram does not record that individual link. It records that such links are allowed, and how many of them. One more detail you may see is navigability, an open arrowhead on the line, which says that one class can reach the other but not the reverse. A Booking might know its member, while a Member does not hold a direct list of bookings. In analysis, this is usually left off, and associations are treated as two way. Navigability is a design decision about how objects find each other, and design is where it earns its place. For now, draw plain lines, and put your attention on the names of the classes and on the numbers at the ends.
TRANSITION: Cut.

### Scene 38  ·  39:18 to 40:25  ·  67 sec  ·  ~161 words
VISUAL: [slide] A four-row table: generalization with a hollow triangle, aggregation with a hollow diamond, composition with a filled diamond, dependency with a dashed arrow. A banner reads "Today: plain associations only".
MOTION: Rows build on "generalization", "aggregation", "composition" and "dependency"; the banner slides in on "plain associations only".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "generalization", "aggregation" and "composition". Say "lecture six B".
NARRATION: Association is only one of UML's relationship kinds, and you should know the names of the others now. Generalization says that a subclass is a kind of superclass, and it is drawn with a hollow triangle at the superclass end. Aggregation is a weak whole and part link, drawn with a hollow diamond at the whole. Composition is a strong whole and part link, drawn with a filled diamond at the whole. And dependency means that one class briefly uses another, for example as a parameter, and it is drawn as a dashed line with an open arrowhead. Lecture six B teaches the first three properly, with tests for choosing between them. In this lecture, every line you draw is a plain association. That is a deliberate choice. Most relationships in a real domain model are plain associations, and beginners who reach for diamonds too early usually draw them with no reason. Get the plain lines and their numbers right first.
TRANSITION: Dissolve.

### Scene 39  ·  40:25 to 40:41  ·  16 sec  ·  ~38 words
VISUAL: [slide] Recap card with three lines: "Class diagram: classes and relationships", "Association: a solid line, links objects", "Other kinds come in lecture six B".
MOTION: Lines build on "classes and relationships", "a solid line" and "lecture six B".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "lecture six B".
ROLE: recap
NARRATION: Recap. A class diagram collects classes and their relationships. An association is a solid line, optionally named, with role names and multiplicity at the ends, and it allows links between objects. Generalization, aggregation and composition arrive next lecture.
TRANSITION: Cut.

## SEGMENT 10 [content]: Multiplicity
### Scene 40  ·  40:41 to 41:46  ·  66 sec  ·  ~159 words
VISUAL: [slide] A key of symbols: one, zero to one, zero to many, one to many, two to four, each with a short meaning and a Pulse example.
MOTION: Symbols appear one at a time on "exactly one", "zero or one", "zero or more", "one or more" and "a stated range".
AVATAR: Picture-in-picture bottom-right, steady.
CAPTION NOTES: Say the symbols aloud: "one", "zero dot dot one" as "zero or one", "zero dot dot star" as "zero or more", "one dot dot star" as "one or more".
NARRATION: Multiplicity says how many objects of a class go with one object at the other end of an association. It is where class diagram mistakes are most common and most expensive, because multiplicity turns into a business rule. The common values are these. One means exactly one. Zero dot dot one means zero or one, so the link is optional. Zero dot dot star, or just star, means zero or more. One dot dot star means one or more, so at least one is required. And you can state a range, such as two dot dot four. Each one answers two questions at once. What is the fewest, and what is the most? Zero or more says nothing is required and there is no upper limit. Exactly one says that a link is required and that more than one is impossible. Choosing between these is not a drawing preference. It is a statement about how Pulse Fitness actually works.
TRANSITION: Push.

### Scene 41  ·  41:46 to 42:50  ·  64 sec  ·  ~154 words
VISUAL: [diagram-build] The diagram w06a-multiplicity.svg builds: Member, Booking and ClassSession, then the numbers at each end, then the two reading sentences below each line.
MOTION: The numbers appear on "beside Booking" and "beside Member"; the reading sentences slide in on "stand at one Member"; the rule banner appears on "far end".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "far end". Say "zero or more" for the symbol.
NARRATION: Here is the rule that prevents most errors. The number beside a class counts objects of that class, for one object at the other end. Look at the line between Member and Booking. Zero or more sits beside Booking, and one sits beside Member. Now stand at one particular Member. How many Bookings do you find? Zero or more. Next, stand at one particular Booking. How many Members do you find? Exactly one. So the line says a member can have any number of bookings, including none, and every booking belongs to one member. Always read a line twice, once in each direction, and check each reading against what the business really does. The classic error is reading from the near side instead of the far side, which produces numbers that say the opposite of what you meant. A booking that appeared to belong to many members would break every check in the system.
TRANSITION: Cut.

### Scene 42  ·  42:50 to 43:55  ·  65 sec  ·  ~157 words
VISUAL: [flow-animation] A question card for one end of the Member to Booking line: "Fewest?" then "Most?", each with a Yes or No answer and the resulting range assembling in the middle.
MOTION: The "fewest" question appears on "the minimum"; the "most" question appears on "the maximum"; the range assembles on "zero or more".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "minimum" and "maximum".
NARRATION: If you want a dependable method, ask two questions for each end. Take how many Bookings per Member. First the minimum. Must a member have a booking? No. A new member may have none yet, so the minimum is zero. Then the maximum. Can a member have many bookings? Yes, over time a member books hundreds. So the range is zero or more. Now the other end, how many Members per Booking. Minimum. Can a booking exist with no member? No, every booking is made by someone, so the minimum is one. Maximum. Can a booking belong to two members? No, a booking is for one member. So the answer is exactly one. Two questions per end, four questions per line, and you cover every case. Write down the answers as sentences, one for each direction. If the sentences sound strange to a front desk associate, the numbers are wrong, so change the numbers, not the associate.
TRANSITION: Dissolve.

### Scene 43  ·  43:55 to 45:00  ·  65 sec  ·  ~156 words
VISUAL: [side-by-side] Left: Member and ClassSession with a single many-to-many line, crossed out. Right: Member, Booking and ClassSession in a chain, with the sentence "Booking carries the link's own facts".
MOTION: The single line is struck through on "a single line"; the chain builds on "a class in the middle"; the facts "status" and "createdAt" appear on "its own facts".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "many-to-many". Spell "ClassSession" as one word.
NARRATION: Members and class sessions are related many to many. A member attends many sessions, and a session holds many members. You could draw one line between them with zero or more at both ends, but the canonical Pulse model does something more useful. It puts a class in the middle. Member has zero or more Bookings, and ClassSession has zero or more Bookings. Booking is the link. And it is a real class, not just a line, because the link carries facts of its own. A booking has a status, such as Confirmed or Waitlisted, and a time it was created. Where would you put those facts if there were only a line? Not on Member, because a member has many bookings with many statuses. Not on ClassSession, for the same reason. The facts belong to the pairing, and the pairing needs a home. You will meet this again next lecture, under the name association class.
TRANSITION: Cut.

### Scene 44  ·  45:00 to 46:06  ·  66 sec  ·  ~160 words
VISUAL: [side-by-side] Left: the Instructor to ClassSession line with one beside Instructor, the canonical rule. Right: the same line with one dot dot star beside Instructor, labeled "team teaching?" and a stakeholder question bubble.
MOTION: The canonical line highlights on "canonical"; the changed number flips on "one or more"; the question bubble appears on "ask a stakeholder".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Say "one or more" for one dot dot star. Spell "team-teaching".
NARRATION: Multiplicity is not a drawing detail. It is a business rule, and changing it changes the business. Suppose Pulse started team teaching, so that a session could have two instructors. The number beside Instructor on the session's line would change from one to one or more. That is not an edit you make on your own. It needs an answer from a stakeholder, because it changes who is responsible for a class, how sessions are staffed, and probably how instructors are paid. The case packet is silent on team teaching. In that situation, take the canonical model's rule, which is that a session has exactly one instructor, and mark the question for follow up. Do not invent a rule and do not hide the gap. When two lines on a diagram disagree about a rule, or a number rests on a guess, say so in a note. The diagram should show what you know and flag what you do not.
TRANSITION: Dissolve.

### Scene 45  ·  46:06 to 47:16  ·  70 sec  ·  ~169 words
VISUAL: [side-by-side] Left: the Member to Booking line drawn with its two numbers. Right: the same fact as a table row with columns Class A, Mult A, Mult B and Class B, filled in with Member, 1, 0..*, Booking.
MOTION: The line highlights on "a line on a diagram"; the row builds on "a row in a table"; an arrow between them pulses on "the same fact".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Mult A" as "multiplicity A". Say "table format".
NARRATION: In assignment four you may be asked to present associations in a table, not only as lines. The table has a row for each association, with the first class, its multiplicity, the second multiplicity, and the second class. The Member to Booking line becomes a row that reads Member, one, zero or more, Booking. The convention is the same as on the diagram. The first multiplicity belongs beside the first class, and the second multiplicity beside the second class. Each number counts that class for one of the other. So the row says one member has zero or more bookings, and each booking belongs to exactly one member. The table is not a different model. It is the same facts in a different shape, and it is easier to check, because you can run down the rows and read each one aloud. The solution key also shows what a reviewer looks for. Every multiplicity should read consistently from both ends, and no pair should appear twice with contradicting numbers.
TRANSITION: Dissolve.

### Scene 46  ·  47:16 to 47:37  ·  22 sec  ·  ~52 words
VISUAL: [slide] Recap card with three lines: "Number beside a class: how many of that class per one of the other", "Ask minimum and maximum", "Multiplicity is a business rule".
MOTION: Lines build on "per one of the other", "minimum and maximum" and "business rule".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. The number beside a class counts that class for one object at the other end. Ask the minimum and the maximum for each end, and read every line in both directions. A many to many relationship usually needs a class in the middle, and multiplicity is a business rule, not decoration.
TRANSITION: Dissolve.

## SEGMENT 11 [example]: Pulse Fitness worked example: from a use case to a class fragment
### Scene 47  ·  47:37 to 48:38  ·  61 sec  ·  ~147 words
VISUAL: [slide] The Schedule a Personal Training Session use case, five numbered steps, on a clean card. A caption reads "Written for this course, illustrative".
MOTION: Steps appear one at a time on "step one", "step two" and "step five"; the caption slides in on "illustrative".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "Schedule a Personal Training Session". Say "Pulse Fitness".
NARRATION: Let's put everything together on one use case, the same path assignment four expects for its self discovered class. The use case is schedule a personal training session, and this flow was written for the course as an illustration. Step one. A member asks to book a one to one session with a personal trainer. Step two. The system confirms that the member has an active Membership. Step three. The member chooses a trainer and a date and time. Step four. The system checks that the trainer is free at that time. Step five. The system records the session, and both the member and the trainer are notified. Five short steps, and a surprising amount of structure inside them. We will work in three passes. First underline, then triage, and last connect the classes with associations and multiplicity. Then we will check the result against the text.
TRANSITION: Cut.

### Scene 48  ·  48:38 to 49:37  ·  59 sec  ·  ~142 words
VISUAL: [slide] The five steps again with a highlighter marking eleven phrases: member, one-to-one session, personal trainer, system, active, Membership, trainer, date and time, checks that the trainer is free, records the session, notified.
MOTION: The highlighter sweeps on "pass one"; marks appear in order on "member", "date and time" and "notified"; a counter ticks up on "eleven candidates".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "pass one". Say "eleven candidates".
NARRATION: Pass one is the generous underline. In step one I mark member, one to one session and personal trainer. In step two, system, active and Membership. In step three, trainer, and date and time. In step four, checks that the trainer is free. In step five, records the session, and notified. That is eleven candidates. Notice that trainer appears twice, in steps one and three, and both refer to the same personal trainer, so a synonym check will collapse them into one candidate. I have not decided anything yet. Pass one is deliberately careless. Some of these phrases will turn out to be classes. Others are values, operations, or noise. If you try to decide as you underline, you will start arguing about the first phrase and never reach the last. Mark first, judge second. That is why the passes are separate.
TRANSITION: Dissolve.

### Scene 49  ·  49:37 to 50:40  ·  63 sec  ·  ~152 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard grows: Member, Membership and PersonalTrainer boxes appear, each tagged with the step number that justified it.
MOTION: Member appears on "Member"; Membership appears on "step two"; PersonalTrainer appears on "hourly rate"; step tags attach on "trace".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "Membership" and "PersonalTrainer".
NARRATION: Pass two, the triage. Member is a class, and we already have it, justified by step one. A member has facts of its own and links to bookings and memberships. Personal trainer is a class, justified by steps one and three. A trainer has an hourly rate and takes part in many sessions. The phrase active Membership gives us two things. Membership is a class, justified by step two, because a membership has a tier, a status and dates. And active is not a thing at all. It is a value of the membership's status attribute. This is the habit to build. Whenever an adjective turns up, ask which attribute holds it. Active, frozen, cancelled and expired are all values of status. Now watch the whiteboard. Each box carries a small tag with the step that justified it. That tag is your evidence, and keeping it is what makes the model defensible.
TRANSITION: Push.

### Scene 50  ·  50:40 to 51:44  ·  64 sec  ·  ~154 words
VISUAL: [side-by-side] Left: the existing classes ClassSession and Booking, each with a red cross beside "one-to-one session". Right: a new box labeled PersonalTrainingSession with scheduledTime, status, confirm and cancel.
MOTION: The red crosses appear on "capacity" and "points at a class session"; the new box builds on "a new class"; the attribute and operation lines slide in on "scheduled time" and "confirm".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Spell "PersonalTrainingSession" as one word. Say "scheduled time".
NARRATION: Now the decisive phrase. A one to one session. Try the existing classes. A ClassSession has a capacity and an instructor, and a one to one session has neither. A Booking points at a class session, so it cannot hold the session itself. A Member holds one single time at best, and a member can have several sessions. Nothing fits. So the model grows a new class, which the canonical Pulse model calls PersonalTrainingSession. The phrase date and time becomes its attribute, scheduled time, typed DateTime. Records the session becomes its operation confirm, because the session confirms itself. The canonical class also carries a session id, which the text never mentions, because analysts add identifiers by convention, and a status and a cancel operation. And checks that the trainer is free becomes an operation on PersonalTrainer, because the trainer can answer from the trainer's own sessions. The system and the notifications are set aside.
TRANSITION: Dissolve.

### Scene 51  ·  51:44 to 52:43  ·  59 sec  ·  ~143 words
VISUAL: [flow-animation] On the whiteboard, three lines draw between classes one by one, each with its two numbers, while a sentence for each direction appears beside the line.
MOTION: The first line draws on "Member and PersonalTrainingSession"; the second on "PersonalTrainer"; the third on "Member and Membership"; each sentence slides in on "reads as".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "zero or more". Spell "PersonalTrainingSession".
NARRATION: Pass three. Connect the classes and read each line from both ends. Member and PersonalTrainingSession. Standing at one member, there are zero or more sessions, because a new member may have none and a regular may have dozens. Standing at one session, there is exactly one member. So one at the Member end, zero or more at the session end. PersonalTrainer and PersonalTrainingSession work the same way. One trainer has zero or more sessions, and each session has exactly one trainer. Member and Membership. One member has zero or more memberships over time, because a member can lapse and rejoin, or change tier. Each membership belongs to exactly one member. Three lines, three pairs of sentences. Say them aloud. If any sentence sounds wrong to someone who works at the front desk, go back and fix the numbers before you draw anything more.
TRANSITION: Cut.

### Scene 52  ·  52:43 to 53:43  ·  60 sec  ·  ~146 words
VISUAL: [diagram-build] The diagram w06a-pts-fragment.svg builds: four class boxes, then the three lines with multiplicities, then the note about StaffMember.
MOTION: The classes fade in on "four classes"; the lines draw on "three associations"; the note slides in on "next lecture".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "StaffMember". Say "lecture six B".
NARRATION: Here is the finished fragment. Four classes. Member, with an identifier and a name, and an operation to purchase a membership. Membership, with a tier and a status. PersonalTrainingSession, with a session id, a scheduled time, a status, and the operations confirm and cancel. And PersonalTrainer, with an hourly rate and the operation that books a session. Three associations, each with its numbers. The little note says that PersonalTrainer inherits from StaffMember in the full eleven class model. The canonical model has eleven classes and nine associations, and this fragment is a small piece of it. Look at how much of this you could not have drawn from the diagram of classes alone. The model also contains the evidence. Every box can be pointed back to a step. Every line has a pair of sentences. That is the difference between a drawing and an analysis model.
TRANSITION: Dissolve.

### Scene 53  ·  53:43 to 54:43  ·  60 sec  ·  ~144 words
VISUAL: [side-by-side] Left: the five use case steps. Right: the class fragment, with colored lines tying each step to the class, attribute or operation it produced.
MOTION: Step two links to Membership on "step two"; step three links to scheduledTime on "step three"; step five links to confirm on "step five".
AVATAR: Picture-in-picture bottom-right, steady.
CAPTION NOTES: Say "forward check" and "backward check".
NARRATION: Finally, check the model against the text, in both directions. Going forward, take each step and ask whether the diagram has somewhere for it to live. Step two reaches Membership, through Member. Step three needs a trainer and a scheduled time, and both exist. Step four needs the trainer's sessions, and the association supplies them. Step five creates a PersonalTrainingSession. Every step has a home. Going backward, take each class and name a step that needs it. Membership is needed by step two, PersonalTrainer by steps one and three, and PersonalTrainingSession by step five. No class is an orphan. Two things remain honestly open. The identifier was added by convention, and the notification was set aside because nothing says Pulse must remember it. If it must, it becomes a class later. Next lecture shows you how to run this check on a whole diagram.
TRANSITION: Dissolve.

## SEGMENT 12 [mistakes]: Common mistakes
### Scene 54  ·  54:43 to 55:44  ·  62 sec  ·  ~149 words
VISUAL: [slide] A numbered list of the first two mistakes on a card: "Every noun becomes a class", "A class hides in an attribute, or a value becomes a class".
MOTION: The first mistake builds on "every noun"; the second builds on "instructor string"; a red cross marks each on "set aside" and "four questions".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "instructor" and "String".
NARRATION: Let's finish with the mistakes I see most. First, turning every noun into a class. Actors with no stored data, the system itself, outputs such as confirmations, and values such as Confirmed are not domain classes. Run the triage before you draw, and be able to say where each rejected phrase went. Second, hiding a class inside an attribute, such as an instructor stored as a String on every session, or going the other way and promoting a single value into a class, like a class called PurchaseDate. A string cannot be corrected in one place, and a date class with one field is ceremony. Use the four attribute or class questions every time. These two errors are opposite directions of the same mistake, which is deciding by habit instead of by evidence. A reviewer who asks why a box exists should hear a step number, not an opinion.
TRANSITION: Cut.

### Scene 55  ·  55:44 to 56:44  ·  60 sec  ·  ~145 words
VISUAL: [side-by-side] Left: a Member class with operations "setStatus()" and "getName()". Right: a Booking class with "confirm()" and a crossed-out arrow from Member to Booking's status.
MOTION: The getters highlight on "getters and setters"; the arrow is crossed on "wrong class"; a tick appears beside the Booking side on "holds the information".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "getters and setters".
NARRATION: Third, putting an operation on the wrong class, or filling the diagram with getters and setters. Give the operation to the class that holds the information, and keep it at the domain level. If you catch yourself writing set name or get status, you are listing mechanics, and the diagram becomes a wall of noise that hides the operations that matter. Fourth, reading multiplicity from the near end, so the numbers say the opposite of the rule. A booking that belongs to many members is the standard symptom. Read every line aloud in both directions, and run the minimum and maximum questions. These two mistakes cause the most rework later, because developers and testers read operations and numbers as rules. A wrong owner scatters a rule across classes. A wrong multiplicity becomes a wrong check in the code and a wrong constraint in the database.
TRANSITION: Dissolve.

### Scene 56  ·  56:44 to 57:51  ·  66 sec  ·  ~160 words
VISUAL: [slide] The fifth mistake on a card: a class diagram with a sessionId attribute on Booking beside an association line to ClassSession, with a red "duplicate" tag.
MOTION: The stray attribute highlights on "sessionId"; the tag appears on "already says it"; a second box labeled "flowchart" drifts in and out on "not a flowchart".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "sessionId" in camel case. Say "class diagram" and "flowchart".
NARRATION: Fifth, treating the class diagram as something it is not. It is not a flowchart, so do not show the order of steps. It is also not a database design, so do not add key attributes such as a session id on Booking to point at another class. The association line already says it, and a second copy in an attribute can contradict the line. Lecture six B takes the difference between a class diagram and a database diagram in detail. The cure for all five mistakes is the same habit. Trace every element to evidence. A class traces to a phrase in a step. An attribute traces to a fact the use cases need. An operation traces to a verb. A multiplicity traces to a business rule, and a business rule traces to a stakeholder or the case packet. When you cannot trace something, you have found either a guess or a gap, and either one deserves a note.
TRANSITION: Dissolve.

## SEGMENT 13 [summary]: Summary and what comes next
### Scene 57  ·  57:51 to 58:48  ·  57 sec  ·  ~138 words
VISUAL: [slide] A summary card with five lines: objects and classes, attributes and operations, textual analysis and triage, associations, multiplicity.
MOTION: Lines build on "objects", "textual analysis" and "multiplicity".
AVATAR: Full-screen presenter, steady and encouraging.
CAPTION NOTES: Say "textual analysis". Say "multiplicity".
NARRATION: Let's pull it together. A structural model records what the business must keep track of. Objects are specific things, and classes are the templates that give them shared structure and behavior. Attributes carry information, written name colon type, and operations carry services, with parentheses. You find classes by textual analysis of use case text, then triage the candidates into classes, attributes, values, operations, or things to set aside. Brainstorming and patterns fill the gaps. The four attribute or class questions settle the hard calls, and an operation belongs to the class that holds the information it needs. A class diagram draws associations between classes, and multiplicity at each end is read from the far end as a business rule. Above all, every element should trace to a step in a use case, so that you can defend it.
TRANSITION: Dissolve.

### Scene 58  ·  58:48 to 59:46  ·  58 sec  ·  ~141 words
VISUAL: [slide] Preview card for lecture six B, "Class diagram practice: CRC cards, aggregation, generalization and common mistakes", with a class diagram acquiring diamonds and a triangle. Badges for lab two and assignment four appear in the corner.
MOTION: The diamonds and triangle draw in on "diamonds" and "triangle"; the two badges appear on "lab two" and "assignment four".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Say "lecture six B", "lab two" and "assignment four". Say "CRC" as the letters C, R, C.
NARRATION: Next time, in lecture six B, we practice. You will learn a fourth way to find classes, by acting them out with index cards, called CRC cards. You will learn when a relationship deserves a diamond, which is aggregation or composition, and when it deserves a triangle, which is generalization. You will meet the ten defects that recur in class diagrams, including backwards and contradictory multiplicity. You will see how a class diagram differs from a database diagram. And you will learn to check a diagram against the use cases, in both directions. Everything today feeds lab two, the class diagram checker, and assignment four, your own Pulse Fitness class model. The week overview shows when they are due. Before the next lecture, try the class finder on all three use cases, and see how many first try answers you get.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Structural modelling: objects, classes and class diagrams" with Week 6 Lecture A
- Object versus class definitions, with Booking, b1 and b2 and their different status values
- Class box notation: name compartment, attributes written name colon Type, operations written name parentheses colon Return
- Visibility key: plus public, minus private, hash protected, tilde package; convention private attributes and public operations
- Derived attribute example: slash availableSeats equals capacity minus Confirmed bookings
- Cue table for textual analysis: common noun, proper noun, adjective, doing verb, having verb, being verb
- The five triage places: class, attribute, value, operation, set aside
- Four attribute-or-class questions: facts of its own, a life of its own, shared or linked, behavior
- Comparison of the three finding techniques: starts from, strength, risk
- Relationship kinds at a glance: generalization, aggregation, composition, dependency
- Multiplicity key: 1, 0..1, 0..*, 1..*, 2..4 and the far-end reading rule
- Pulse Fitness worked example: the five-step personal training use case and the finished four-class fragment

## ASSETS NEEDED
- Export the four diagrams from the site: w06a-class-vs-object.svg, w06a-triage.svg, w06a-multiplicity.svg and w06a-pts-fragment.svg
- Screen-record the class-finder widget: select a phrase, press a wrong then a right answer, watch a class and an association appear, then switch to the equipment use case and use the next-phrase button
- Build the running Pulse Fitness whiteboard that grows across the lecture: Member, Booking, ClassSession, Studio and Equipment boxes first, then the Member to Booking line, then the personal training fragment
- Animated use-case text with a highlighter pass and phrases dropping into the five triage bins
- Animated minimum and maximum question flow for reading one end of an association
- B-roll or illustrations: a team at a whiteboard with sticky notes, a front desk associate at a check-in tablet, a stack of use case printouts with underlined nouns
- Pulse use case text cards for Check In at Front Desk, Log an Equipment Issue and Schedule a Personal Training Session

## CHAPTER LIST
- 00:00 Cold open: A sentence with no home
- 01:12 What you will be able to do
- 02:12 Objects and classes
- 08:07 Attributes, operations and visibility
- 14:58 Pause and try: three phrases, three homes
- 18:13 Finding classes by textual analysis
- 27:16 Brainstorming and patterns
- 32:52 Pause and try: triage four phrases
- 36:02 Class diagrams and relationships
- 40:41 Multiplicity
- 47:37 Pulse Fitness worked example: from a use case to a class fragment
- 54:43 Common mistakes
- 57:51 Summary and what comes next

