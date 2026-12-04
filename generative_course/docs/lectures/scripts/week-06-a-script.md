# Week 06 · Lecture A script: Structural modelling: objects, classes and class diagrams

STATUS: deck-based
WORDS: 8359
RUNTIME: 61:39

## SEGMENT 1 [cold-open]: Five questions the use cases cannot answer
### Scene 1  ·  00:00 to 01:10  ·  70 sec  ·  ~170 words
VISUAL: [slide] Title card "Structural modelling", then a developer's sticky notes appear one by one beside a Book a Class use-case card, each ending in a question mark.
MOTION: Title builds in on "structural modelling"; sticky notes drop in one at a time on "five questions"; the use-case card fades to grey on "cannot answer".
AVATAR: Full-screen presenter for the first sentence, then picture-in-picture bottom-right. Warm, a little wry.
CAPTION NOTES: Spell "Pulse Fitness" and "Book a Class" exactly. Spell "ClassSession" as one word.
NARRATION: Imagine you have just finished the Book a Class use case for Pulse Fitness. It is clear, it is numbered, and the sponsor has signed off. You hand it to a developer, who reads it twice and comes back with five questions. How many bookings can one member hold? Can a booking belong to two members? Where does the system remember that a class is full? Is a waitlist spot a different thing from a booking, or the same thing in a different state? And when you say class, do you mean Tuesday cycling in general, or this Tuesday at six? Not one of those answers is in your use case. A use case tells you what happens. It does not tell you what exists. Today we learn the model that answers those questions, the structural model, drawn as a class diagram. We will learn the vocabulary, three ways to find the classes, how to draw them, and how to connect them with numbers that say exactly what you mean.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:10 to 02:10  ·  59 sec  ·  ~143 words
VISUAL: [slide] Five numbered objectives appear one at a time on a clean card, with small badges for assignment four and lab two in the corner.
MOTION: Each objective builds in on its number; the two badges slide in on "assignment four".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Say "assignment four" and "lab two". Spell "multiplicity".
NARRATION: By the end of this lecture you should be able to do five things. First, tell an object from a class, and an attribute from an operation, and explain how an operation in the analysis model later becomes a method in design. Second, take a use-case description and run textual analysis on it, proposing classes, attributes and operations and defending what you throw away. Third, explain how brainstorming and patterns find the classes that a single description never mentions. Fourth, draw a class in UML notation, with its three compartments, typed attributes, operations and visibility markers. And fifth, draw and read an association with multiplicity from both ends, and name the three special relationships that lecture six B develops. Assignment four, the class diagram, and lab two, the class diagram checker, are both assigned this week. Everything you need for them starts here.
TRANSITION: Cut.

## SEGMENT 3 [content]: Objects and classes
### Scene 3  ·  02:10 to 03:19  ·  69 sec  ·  ~167 words
VISUAL: [side-by-side] Left: a Book a Class sentence, "The system verifies that the member's membership is active." Right: the hidden things it assumes, three boxes labelled member, membership and status.
MOTION: The sentence appears on "verifies that the member's membership is active"; the three boxes pop out of it on "assumes"; a clock icon with a cross appears on "no order".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "structural model" and "behavioral" in American spelling. Spell out UML as "Unified Modeling Language" on first use.
NARRATION: Start with a single sentence from the Book a Class description. The system verifies that the member's membership is active. Look at everything that sentence quietly assumes. There are members. Each member has a membership. Each membership has a status that can be active or not. The sentence never says so, but it cannot work unless those things exist. A structural model makes that hidden inventory explicit. It shows the things the business keeps information about, what is known about each thing, and how the things are connected. In the Unified Modeling Language, the standard family of modeling diagrams, we draw it as a class diagram. And it is deliberately static. It records what is true no matter when you look. A booking belongs to one member. A session has a capacity. It says nothing about order, so it does not show that the capacity check comes before the booking is created. Order, interaction and life history are the business of the behavioral models in week seven.
TRANSITION: Push.

### Scene 4  ·  03:19 to 04:26  ·  68 sec  ·  ~164 words
VISUAL: [slide] A Riverside schedule row, "Tuesday, six in the evening, cycling", and a second row, "Saturday, nine in the morning, yoga at Harbor". Each row gets an identity tag.
MOTION: The first row highlights on "Tuesday six o'clock cycling"; the second on "Saturday morning yoga at Harbor"; the two tags merge into the words "same values, still two objects" on "two separate lists".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Riverside" and "Harbor" exactly.
NARRATION: Now the first big idea. An object is one particular thing, with its own identity. The Tuesday six o'clock cycling session at Riverside is an object. The Saturday morning yoga session at Harbor is a different object. A specific member is an object, and so is a specific booking, and so is one particular treadmill on the Eastgate floor. Each has data values of its own and can do things that suit what it is. Identity is worth dwelling on. Suppose two sessions happen to have the same topic, the same start time and the same capacity. They are still two objects, because they are two separate scheduled events, each with its own list of bookings. If a member cancels from one, the other does not change. That is why a system tracks objects and not just their values. When the front desk says the six o'clock class, they mean one specific object, and the model has to be able to point at it.
TRANSITION: Cut.

### Scene 5  ·  04:26 to 05:38  ·  72 sec  ·  ~173 words
VISUAL: [diagram-build] The diagram w06a-object-vs-class.svg builds: the ClassSession class on the left, then two objects tueSpin and satYoga on the right, then dashed arrows from each object to the class.
MOTION: The class box draws on "blank form"; the two object boxes slide in on "filled-in forms"; the dashed arrows draw on "instantiate".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "ClassSession", "tueSpin" and "satYoga" exactly. Say "instantiate".
NARRATION: A class is the description that all objects of one kind share. It says every ClassSession has a topic, a start time and a capacity, and can check whether it has room. Here is a picture that helps. The class is a blank booking form with labeled fields. The objects are the filled-in forms in the filing cabinet. Every filled form has the same fields, and no two have quite the same entries. Look at the diagram. On the left is the class, drawn once. On the right are two objects, named tueSpin and satYoga. Same attributes, same operations, different values. The dashed arrows say that each object is an instance of the class, and making one is called instantiation. Notice a detail of the notation. The object's name is followed by a colon and the class name, and it is underlined. The class diagram you will draw this week shows classes, not objects. Objects live while the system runs, and you only draw them when you want to show a specific example.
TRANSITION: Dissolve.

### Scene 6  ·  05:38 to 06:41  ·  63 sec  ·  ~152 words
VISUAL: [side-by-side] Two columns headed "Analysis classes" and "Design classes". The left holds Member, Booking, Equipment. The right holds screens, database tables and message queues, each greyed.
MOTION: Left column builds on "Member, Booking, Equipment"; the right column slides in on "later, during design" and fades on "stakeholder would recognize".
AVATAR: Picture-in-picture bottom-right, a little cautionary.
CAPTION NOTES: Say "analysis classes" and "domain classes" as two names for the same thing.
NARRATION: The classes we find in this lecture are called analysis classes, or domain classes. They come from the problem domain, the world of the business, and they speak the language of the stakeholders. Member. Booking. Equipment. They are not screens, buttons, database tables or network messages. Later, during design, the team will add classes that exist only because of the technology, such as classes to build a screen or to talk to a database. If you drag those in too early, two bad things happen. The diagram gets cluttered, and the conversation slides toward implementation before the business is understood. So here is a handy test. Ask whether a business stakeholder would recognize the thing by its name. Would an equipment coordinator know what you mean by Equipment? Of course. Would she know what a data access object is? Probably not, and she shouldn't have to. That belongs in a later lecture.
TRANSITION: Cut.

### Scene 7  ·  06:41 to 07:44  ·  63 sec  ·  ~153 words
VISUAL: [whiteboard] The Pulse Fitness whiteboard begins. Three empty boxes labelled Member, Membership and ClassSession appear with a dotted line from the Book a Class sentence to each.
MOTION: The three empty boxes draw on "three boxes"; the dotted lines connect on "from one sentence"; a small "more to come" tag pulses on "and the board will keep growing".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Pulse Fitness". This is the first appearance of the running whiteboard.
NARRATION: Let's start the running whiteboard we will keep building all lecture. From a single sentence we already have three boxes, Member, Membership and ClassSession, all empty for now. Why does it matter to get this right early? Because a missed class has a long shadow. Suppose the team never models the history of repairs on a treadmill. Months later, in construction, a coordinator asks where she can see who fixed the Eastgate treadmill last time, and nobody has a place for the answer. That is a late discovery, and late discoveries are expensive. The model also has a long life downstream. Developers will turn classes into code. Database designers will later turn them into tables. Testers will check behavior against the attributes and operations. So a class diagram is not paperwork. It is the shared map that three later phases will lean on, and the cheapest time to fix the map is now.
TRANSITION: Dissolve.

### Scene 8  ·  07:44 to 08:08  ·  24 sec  ·  ~57 words
VISUAL: [slide] Recap card: "Object: one particular thing. Class: the shared description. Analysis classes use business language. Structure is static."
MOTION: Lines build on "object", "class" and "static".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Quick recap. An object is one particular thing with its own identity. A class is the description shared by every object of that kind. Analysis classes use the language of the business, not of screens or tables. And a class diagram is static. It shows what is true across time, and leaves order to the behavioral models.
TRANSITION: Cut.

## SEGMENT 4 [content]: Attributes and operations
### Scene 9  ·  08:08 to 09:11  ·  63 sec  ·  ~153 words
VISUAL: [slide] A Membership class box with three attributes typed in monospace, then a fourth attribute marked with a slash, and a small formula "capacity minus confirmed bookings".
MOTION: Attributes build one by one on "tier, status, start date"; the slash appears on "derived"; the formula types in on "capacity minus confirmed bookings".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "availableSeats" and "startTime". Say "DateTime" as "date time".
NARRATION: Now what goes inside a class. An attribute is a piece of information that every object of the class holds. It has a name and a type. Start time is a date time. Capacity is an integer. The membership tier is a string, or better, one of a short fixed list of allowed values, called an enumeration, since the case packet gives exactly three tiers: Basic, Premium and Elite. Some attributes are derived. The number of seats left in a session is just capacity minus the number of confirmed bookings, so it can be computed from other things. UML marks a derived attribute with a leading slash, and writing it that way tells the reader the number matters to the business. Whether the system stores it or recomputes it each time is a design question for later. Your job in analysis is only to say the number exists and where it comes from.
TRANSITION: Cut.

### Scene 10  ·  09:11 to 10:13  ·  62 sec  ·  ~150 words
VISUAL: [side-by-side] Left, crossed out: a Booking box with attributes bookingId and memberId. Right, correct: Member and Booking boxes joined by a line labelled one to zero-to-many.
MOTION: The crossed-out version appears on "memberId inside Booking"; a red cross draws on "database thinking"; the right version builds on "draw the line instead".
AVATAR: Picture-in-picture bottom-right, a little stern.
CAPTION NOTES: Spell "memberId" exactly. Say "database thinking" plainly.
NARRATION: Here is a habit to stop early. An attribute holds a single fact. It does not hold a pointer to another class. Suppose a Booking needs to know its member. Beginners often add an attribute called memberId to Booking, and then also draw a line to Member. You have now said the same thing twice, and the attribute version is database thinking, a choice about how records will be matched, which belongs to design. In the class diagram, the link is the line. The line says the link exists, and the number at the end says how many. So do not write memberId inside Booking. Draw the line instead. The Booking class keeps what is truly its own, such as its status and the time it was created. You will see the same instinct again when we reach multiplicity. A relationship is information about the model, not about a column.
TRANSITION: Dissolve.

### Scene 11  ·  10:13 to 11:20  ·  67 sec  ·  ~161 words
VISUAL: [whiteboard] A four-question checklist on the Pulse whiteboard: facts of its own, relationships of its own, changes over time, single value of something else. Two examples sit beneath: email address, Membership.
MOTION: The four tests appear one at a time on "four tests"; email address turns into an attribute tag on "single value"; Membership turns into a class tag on "tier, status and dates".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "email address" as two words. Spell "Membership".
NARRATION: The most common modeling question is whether something deserves a box or is just a line of text inside a box. Use four tests. First, does it have facts of its own? An email address has none, so it is an attribute of Member. A membership has a tier, a status and start and end dates, so it is a class. Second, does it relate to other things independently? If other classes need to point at it, it needs to be a class. Third, does it change over time on a schedule of its own? A booking has a status that moves through a life cycle, and that is one reason Booking is a class and not just a line between Member and ClassSession. Fourth, is it a single value of something else? Then it is an attribute. Notice that the answer can move with the requirements. The case packet gives only the tier names, so tier is an attribute today.
TRANSITION: Cut.

### Scene 12  ·  11:20 to 12:15  ·  55 sec  ·  ~134 words
VISUAL: [side-by-side] Two Pulse scenarios: "Tier is just a name" shows Membership with a tier attribute; "Each tier has a price and perks" shows a separate MembershipTier box linked to Membership.
MOTION: The first scenario shows on "just a name"; the arrow to the second draws on "the sponsor says"; the new MembershipTier box appears on "promoted to a class".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "MembershipTier". It is a hypothetical class used only to show promotion.
NARRATION: Let's push on that last point with a hypothetical. Suppose the sponsor says each tier has its own monthly price, its own list of perks, and its own rule about the priority waitlist. Now tier has facts of its own, and it relates to other things. It has been promoted to a class, which we might call MembershipTier, and Membership would link to it. Nothing in the world changed. We simply learned more. That is why good analysts write down decisions that depend on a fact they do not yet have. A note on the diagram that says tier is an attribute until pricing is known saves the next person an argument. It also shows a stakeholder exactly which question to answer, and a precise question is far more useful than a vague worry.
TRANSITION: Dissolve.

### Scene 13  ·  12:15 to 13:21  ·  66 sec  ·  ~159 words
VISUAL: [slide] Two labelled boxes: "Operation: the promise" with confirm() and checkCapacity(), and "Method: the code that does the work" with a stack of code lines greyed out.
MOTION: The first box builds on "the promise"; the code box slides in on "in design"; two struck-out names, getStatus and clickBook, appear on "access routines" and "screen".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "checkCapacity" and "confirm". Say "get status" for getStatus.
NARRATION: Now the bottom compartment. An operation is a service that objects of a class can be asked to perform, or a rule that they enforce. Confirm is an operation. Cancel is an operation. Check capacity is an operation. In analysis you give it a name a stakeholder would understand and, if it helps, parameters and a result. During design, the team decides how each one actually works, and the code that does it is called a method. That is the whole difference. An operation is the promise in the model, and a method is the implementation. You can have an operation long before anyone picks a programming language. Keep analysis operations at the level of the business. Check capacity is a business operation. Get status and set status are simple access routines that every attribute has, and listing them buries the interesting ones. Leave out screen actions such as click book, too. They describe the interface, not the domain.
TRANSITION: Cut.

### Scene 14  ·  13:21 to 14:26  ·  65 sec  ·  ~157 words
VISUAL: [flow-animation] A Booking box with a private status, a lock icon, and an outside caller trying to set status directly, blocked, then passing through the confirm() door, which first checks the session's capacity.
MOTION: The outside caller slides toward the box on "set the status directly"; it bounces off the lock on "skipped"; it passes through the door on "only through its own operations".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "encapsulation". Say "capacity rule".
NARRATION: Which class owns an operation? Give it to the class that holds the information it needs. A ClassSession knows its own capacity and its own bookings, so check capacity and add booking belong to ClassSession. A Booking knows its own status, so confirm, waitlist, cancel and check in belong to Booking. Sometimes two placements are defensible. A book class operation on Member and an add booking operation on ClassSession could both be argued. Choose the one where the needed knowledge lives, and write one sentence of reasoning, because a reviewer will ask. There is a deeper reason for this habit, called encapsulation. If anyone could set a booking's status to Confirmed directly, the capacity rule could be skipped, and a studio could be overfilled. If status changes only through the booking's own operations, the rule lives in one place and cannot be bypassed. The notation for that decision comes in a few minutes. It is called visibility.
TRANSITION: Dissolve.

### Scene 15  ·  14:26 to 14:53  ·  26 sec  ·  ~64 words
VISUAL: [slide] Recap card: "Attribute: one typed fact, never a pointer. Four tests for attribute or class. Operation: the promise; method: the code. Owner: the class that holds the knowledge."
MOTION: Lines build on "typed fact", "four tests" and "the promise".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Quick recap. An attribute is one typed fact and never a pointer to another class. Four tests decide whether something is an attribute or a class. An operation is the promise in the model, and a method is the code written in design. Give each operation to the class that holds the knowledge needed to do it, and the rule stays in one place.
TRANSITION: Cut.

## SEGMENT 5 [pause]: Pause and try: triage a check-in description
### Scene 16  ·  14:53 to 17:20  ·  147 sec  ·  ~66 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card showing three sentences from the Check In at Front Desk description and a countdown ring.
MOTION: The three sentences appear one at a time on "selects the member"; the countdown ring fills over the pause on "two minutes".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "CheckedIn" as one word with a capital C and a capital I. Spell "roster".
NARRATION: Pause the video and try this. Here is part of the check-in use case. The associate selects the member from today's class roster. The system verifies that the booking is Confirmed and the class has not yet started. The system marks the booking CheckedIn and shows a confirmation. List the candidate classes, attributes and operations, and say what you would set aside. You have two minutes.
PAUSE: 120
QUESTION: Read three sentences from Check In at Front Desk: "The associate selects the member from today's class roster. The system verifies the booking is Confirmed and the class has not yet started. The system marks the booking CheckedIn and shows a confirmation." List the candidate classes, attributes and operations, and say what you would set aside and why.
REVEAL: Classes: Member, Booking and ClassSession. Attributes: the Booking's status, whose value becomes CheckedIn, and the ClassSession's start time. Operation: checkIn() on Booking, which changes the booking's own status. Set aside: the associate (an actor, not data the system keeps here), the roster (just the day's Bookings for one ClassSession), the values Confirmed and CheckedIn (values of status) and the confirmation (an output).
TRANSITION: Dissolve.

## SEGMENT 6 [content]: Finding classes by textual analysis
### Scene 17  ·  17:20 to 18:33  ·  73 sec  ·  ~177 words
VISUAL: [side-by-side] Left, the three sentences with phrases underlined. Right, a triage list sorting them into class, attribute, operation and set aside.
MOTION: Phrases drop into columns on "Member, Booking and ClassSession"; the status value tags appear on "a value, not a thing"; the confirmation fades on "an output".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Spell "ClassSession" and "checkIn". Say "check in" in narration.
NARRATION: Let's check your work. Underline the nouns and you find the member, the roster, the booking, the class, the associate and the confirmation, plus the status values. Three of these are classes. Member, Booking and ClassSession all have facts of their own and relate to each other. The booking's status is an attribute, and Confirmed and CheckedIn are not new things. They are values that attribute can hold, and Week seven will show how a booking moves between them. The class's start time is an attribute of ClassSession, and the sentence about the class not having started is a comparison against it. The verb is marks, and that becomes a check in operation on Booking, because a booking changes its own status. What do you set aside? The associate is an actor, and this flow stores nothing about her. The roster is just the day's bookings for one class session, so a separate class would repeat what a line already says. The confirmation is an output. If you caught most of that, you just did textual analysis.
TRANSITION: Cut.

### Scene 18  ·  18:33 to 19:41  ·  68 sec  ·  ~164 words
VISUAL: [slide] A five-step numbered procedure builds on screen: read, list, test, assign, record doubts.
MOTION: Steps build one at a time on "read slowly", "merge synonyms" and "write down what you are unsure about".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "use-case description" with the hyphen.
NARRATION: Textual analysis is the most dependable way to begin, because it uses a document you already have, the use-case descriptions from assignment three. The idea is simple. Nouns and noun phrases point to things, so they are candidate classes or candidate attributes. Verbs point to actions, so they are candidate operations. Here is the procedure. One, read one description slowly, underlining every noun phrase and marking every verb. Two, list the noun phrases and merge synonyms. If the text says class in one place and session in another and means the same thing, that is one candidate. Three, triage each candidate with the four tests from earlier, plus three more. Is it just the actor and nothing else? Is it only an output the member sees? Is it merely a value a status can hold? Four, give each surviving attribute and operation to the class that owns it. Five, write down what you are unsure about, because those doubts are your questions for stakeholders.
TRANSITION: Dissolve.

### Scene 19  ·  19:41 to 20:48  ·  67 sec  ·  ~161 words
VISUAL: [whiteboard] The Pulse whiteboard shows the five-step Book a Class description on the left, with phrases underlined in colour as the narrator reads. The right side stays empty for now.
MOTION: Each line highlights as it is read on "selects a class session", "checks the capacity" and "waitlists the booking"; the underlines settle on "every noun phrase".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Book a Class", "Confirmed" and "Waitlisted" exactly.
NARRATION: Now to the real thing. Here is the Book a Class description, in the condensed form we will use all lecture. One, the member selects a class session from a studio's schedule. Two, the system verifies that the member's membership is active and that its tier allows the class. Three, the system checks the session's capacity against its current bookings. Four, the system creates a booking for the member and the session and confirms it, so its status becomes Confirmed. Five, the system sends a confirmation with the topic, start time and instructor to the member's email address. Then the alternate flow, three A. If the session is full, the system offers the waitlist. If the member accepts, the system waitlists the booking and its status becomes Waitlisted. Underline every noun phrase as you listen. Member. Class session. Studio. Schedule. System. Membership. Tier. Capacity. Booking. Status. Confirmation. Topic. Start time. Instructor. Email address. Waitlist. Roughly fifteen candidates from six short lines.
TRANSITION: Cut.

### Scene 20  ·  20:48 to 21:55  ·  68 sec  ·  ~164 words
VISUAL: [diagram-build] The whiteboard grows: six class boxes drop out of the underlined text, Member, Membership, ClassSession, Studio, Booking and Instructor, each with a short reason tag.
MOTION: Boxes drop in one at a time on "Member", "Membership" and "ClassSession"; the Booking box gets a glow on "its own status and life cycle"; Instructor appears on "facts about instructors".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell all six class names exactly.
NARRATION: Triage the heavy hitters first. Member. The person is the actor, and the system also keeps its own record of each member, with an email address and a join date. The actor is the person, and the class is the system's data about that person. Membership has a tier, a status and dates, and it changes over time, so it is a class. ClassSession is a dated occurrence with a topic, a start time and a capacity. Members book the occurrence, not the idea of Tuesday cycling. Studio has facts of its own and relationships of its own, since sessions happen there and equipment lives there. Booking ties one member to one session and has its own status and life cycle. And Instructor makes the list because Pulse stores facts about instructors and links each one to the sessions they teach. Six classes, from one use case. Notice that every one passed the tests, and none was chosen only because it was a noun.
TRANSITION: Dissolve.

### Scene 21  ·  21:55 to 22:56  ·  60 sec  ·  ~146 words
VISUAL: [whiteboard] Attribute and operation lines flow into each class box: tier and status into Membership; topic, start time and capacity into ClassSession; status into Booking. Verbs appear as operations.
MOTION: Attributes slide into place on "single fact"; verbs light up on "checks, creates, confirms and waitlists"; operations land in the boxes on "the session checks its own capacity".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "checkCapacity", "addBooking", "confirm" and "waitlist".
NARRATION: Now fill the boxes. Tier and status go into Membership, because each is a single fact about a membership. Topic, start time and capacity go into ClassSession. Status goes into Booking, and the member's email address into Member. Then the verbs. The description says the system checks, creates, confirms and waitlists. Ask who has the knowledge. The session checks its own capacity, because it knows its capacity and its bookings, so check capacity lands on ClassSession. Creating a booking is a service the session offers. It checks capacity first and then records the booking, so add booking is also ClassSession's. A booking confirms itself and waitlists itself, because each is a change to the booking's own status. So Booking gets confirm and waitlist. Two of the verbs we have not used, selects and sends, deserve their own moment, because they are the ones that tempt you.
TRANSITION: Cut.

### Scene 22  ·  22:56 to 24:00  ·  65 sec  ·  ~156 words
VISUAL: [side-by-side] A "Set aside" panel lists six phrases with reasons: selects, sends, system, schedule, Confirmed and Waitlisted, confirmation.
MOTION: Entries slide in on "selects" and "sends"; the word "schedule" dissolves into a line between Studio and ClassSession on "the association already says that"; the status values drop into the status attribute on "values, not things".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "set aside" rather than "rejected" throughout.
NARRATION: Setting things aside is half of the skill, so look at what we dropped and why. Selects is the member's step on the screen. It describes the dialogue, not a service offered by a domain class. Sends is machinery around the model, and no business class owns it, unless a requirement says the system must store every message it sends. Then a Notification class would earn its place. System is the whole thing being modeled, not one of the things inside it. Schedule is simply the ClassSession objects linked to a studio, and the association already says that, so a separate class would repeat it. Confirmed and Waitlisted are values the status attribute can hold, not things. And confirmation is an output the member sees. If Pulse had to keep every confirmation, it would become a class. Each of these has a reason that you can say out loud in one sentence. That is the standard.
TRANSITION: Dissolve.

### Scene 23  ·  24:00 to 25:04  ·  64 sec  ·  ~154 words
VISUAL: [side-by-side] Two ways to model the waitlist: left, no class, "Bookings whose status is Waitlisted, in order created"; right, a WaitlistEntry class with its own position and joinedAt attributes.
MOTION: The left version builds on "the bookings whose status is Waitlisted"; the right version slides in on "a defensible alternative"; a question card appears on "what would change your mind".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Spell "WaitlistEntry". It is a hypothetical alternative class.
NARRATION: One phrase is a genuine judgment call, the waitlist. In our model it is not a class. It is the set of bookings whose status is Waitlisted, ordered by when they were created. A waitlist has no facts of its own that a booking cannot hold. But a WaitlistEntry class is a defensible alternative. Suppose Pulse wanted to record when a member joined the waitlist, which spot number they hold, and when they were offered a seat and by what channel. Those are facts about the waitlist entry itself. If those requirements appeared, I would change my mind. This is exactly what a good analyst does with a close call. State the decision, state the reason, and state what new fact would reverse it. Then the stakeholder can see the question that matters. And if you wrote the opposite choice on your own diagram with a reason, a reviewer would give you full credit.
TRANSITION: Cut.

### Scene 24  ·  25:04 to 26:05  ·  61 sec  ·  ~148 words
VISUAL: [screen-recording] Screen recording of the class-finder widget: the Book a Class text on the left with dotted phrases, the buttons Class, Attribute, Operation and Set aside, and the growing class diagram on the right.
MOTION: A phrase is selected on "pick a dotted phrase"; the Class button is pressed and a box appears on "Booking"; a wrong choice shows a hint on "a hint, not the answer".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Name the widget "class finder". Spell "Show the answer" as the button label.
NARRATION: Try it yourself in the class finder widget on this page. On the left is the same Book a Class text, with dotted phrases. Pick a phrase, then decide what it is. Class, attribute, operation or set aside. If you pick attribute or operation, you also choose the class it belongs to. A correct choice grows the diagram on the right, first with boxes, then with typed attributes and operations, and then with the associations that become possible once both of their classes exist. A wrong choice gets a hint, not the answer, because the point is to practice the tests. A Show the answer button is always there if you are stuck. Repeated phrases are linked, so deciding member once decides it everywhere. When you finish, the widget reports how many you got right the first time. Try to beat your own score on a second run.
TRANSITION: Dissolve.

### Scene 25  ·  26:05 to 27:03  ·  58 sec  ·  ~140 words
VISUAL: [whiteboard] The whiteboard shows five dashed empty boxes labelled Equipment, MaintenanceRecord, StaffMember, PersonalTrainer and PersonalTrainingSession, each with a question mark.
MOTION: The dashed boxes appear on "five classes"; a magnifier sweeps over the Book a Class text on "never touches them"; the question marks pulse on "second technique".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell all five class names exactly.
NARRATION: Now the honest limit. Count what the widget did not produce. Equipment, MaintenanceRecord, StaffMember, PersonalTrainer and PersonalTrainingSession. None of them appears in Book a Class, because booking a class never touches them. Textual analysis is only as complete as the descriptions you feed it, and it inherits their wording. A vague description yields vague classes. Two analysts who word the same use case differently will find slightly different nouns. And a flow that omits something simply hides it. So you read every use case, not one, and you add a second technique to find what the text does not say. If your class model came only from the one description you analyzed first, treat it as a draft with obvious holes. That is not a failure. It is the normal condition of the model at this point in the work.
TRANSITION: Cut.

### Scene 26  ·  27:03 to 27:27  ·  24 sec  ·  ~58 words
VISUAL: [slide] Recap card: "Nouns suggest classes and attributes. Verbs suggest operations. Triage with tests. Set aside with a reason. One description is never enough."
MOTION: Lines build on "nouns", "verbs" and "set aside".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Quick recap. Nouns suggest classes and attributes, and verbs suggest operations. Triage every candidate with the tests, and give a one-sentence reason for each item you set aside. A close call needs a decision, a reason, and the fact that would reverse it. And one description is never enough, because it only mentions what its own flow needed.
TRANSITION: Cut.

## SEGMENT 7 [content]: Finding classes by brainstorming and patterns
### Scene 27  ·  27:27 to 28:26  ·  59 sec  ·  ~143 words
VISUAL: [slide] Four brainstorming rules build as a list: quantity first, no criticism, odd ideas welcome, filter at the end. Beside them, a roster of who is in the room.
MOTION: Rules appear one at a time on "quantity first" and "no criticism"; a filter funnel icon appears on "only after the list is complete".
AVATAR: Picture-in-picture bottom-right, relaxed.
CAPTION NOTES: Say "brainstorming" without hyphen.
NARRATION: Brainstorming gathers candidate classes from people instead of from text. A small group, made of analysts and stakeholders, sits around a board and calls out anything the system might need to know about. The rules are the usual ones, and they work because they protect fragile ideas. Quantity comes first. Nobody criticizes during the round. Odd ideas are welcome, because an odd idea is often a real thing that no one has named yet. And you filter only after the list is complete. Then you filter the same way as in textual analysis, with the same tests. What you gain is access to knowledge that was never written down. A use-case description records what the author thought of. A brainstorm records what the people in the room know. That is why the list of people matters more than the cleverness of the facilitator.
TRANSITION: Cut.

### Scene 28  ·  28:26 to 29:26  ·  60 sec  ·  ~145 words
VISUAL: [whiteboard] A brainstorm board with scattered sticky words: treadmill, bike, binder, repair, warranty, broken, locker, towel, sub, front desk. A filter pass sorts them into Equipment, MaintenanceRecord and set-aside piles.
MOTION: Sticky notes scatter in on "treadmill, bike, binder"; the filter sweep happens on "now we filter"; the Equipment and MaintenanceRecord boxes join the Pulse whiteboard on "two classes that no booking description would ever mention".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "equipment coordinator", "Equipment" and "MaintenanceRecord".
NARRATION: Here is a brainstorm at the Riverside studio. First, only front-desk associates are in the room. The board fills with member, booking, class, waitlist and check-in. Now invite an equipment coordinator. The board suddenly gains treadmill, bike, binder, repair, warranty and broken, and the coordinator adds a few that surprise everyone. Now filter. Treadmills and bikes and racks are all kinds of equipment, with a condition, a purchase date and a studio, so Equipment is a class. A repair is something that happens to a particular piece of equipment, more than once, with a description, a date reported and a date resolved. That is a class too, MaintenanceRecord. The binder is the old paper system, not a thing the new system must model. Those two classes are two that no booking description would ever mention, and a meeting about booking would never have found them.
TRANSITION: Dissolve.

### Scene 29  ·  29:26 to 30:24  ·  58 sec  ·  ~140 words
VISUAL: [side-by-side] Left, "warranty end date" as an attribute of Equipment. Right, "vendor contract" growing into its own box linked to Equipment, with a note: "only if Pulse needs to track contracts".
MOTION: The attribute version builds on "an attribute of Equipment"; the contract box appears on "grows into a class"; a stakeholder question card slides in on "ask the coordinator".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "warranty" and "Equipment".
NARRATION: What about warranty? It looks like an attribute of Equipment, a warranty end date, and in this project that is the safest first answer. The case packet says corporate wants to know what is under warranty, which is exactly one date per item. But suppose the coordinators say they also need the vendor, the contract number, the renewal terms and a list of covered parts. Now the warranty has facts of its own and it relates to other things, and it grows into a class. You will not know until you ask, and the brainstorm is where the question arises. One more practical point. The group should record the rejected ideas as well, with a brief reason. When a stakeholder later asks why lockers are not in the model, you can answer in one sentence instead of reopening the meeting.
TRANSITION: Cut.

### Scene 30  ·  30:24 to 31:22  ·  58 sec  ·  ~140 words
VISUAL: [diagram-build] Three small diagrams side by side with the same shape: Guest, Room, Reservation; Passenger, Flight, Ticket; Member, ClassSession, Booking. The linking class is highlighted in each.
MOTION: Hotel and airline diagrams appear on "hotels have guests, rooms and reservations"; the Pulse diagram appears on "Members, ClassSessions and Bookings"; the three linking classes pulse together on "the same shape".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "ClassSession" and "Booking". Say "reservation shape".
NARRATION: Now patterns. A pattern is a reusable solution to a commonly occurring problem. At the analysis level it is usually a small cluster of collaborating classes that shows up again and again across businesses. Here is one you already own. Call it the reservation shape. There is a person, a limited, time-bound resource, and a record that links them and carries a status. Hotels have guests, rooms and reservations. Airlines have passengers, flights and tickets. Pulse has members, class sessions and bookings. Seeing the same shape tells you something useful. The linking record is a class of its own, with its own status and life cycle, and that is where waitlisting and cancellation will live. A pattern is not a magic answer. It is a prompt that says, this problem has been solved before, so ask whether the solution fits.
TRANSITION: Dissolve.

### Scene 31  ·  31:22 to 32:19  ·  57 sec  ·  ~138 words
VISUAL: [side-by-side] Left, Equipment with a thick line to a stack of MaintenanceRecord cards, each dated. Right, a note: "Equipment holds the current condition; records hold what happened."
MOTION: Record cards stack on "each time something is reported or fixed"; the note slides in on "current condition"; a ghost of a thing and its log from another domain, a patient chart, appears on "the same idea elsewhere".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "thing and its history" as a descriptive phrase, not a formal name.
NARRATION: A second familiar shape is a thing and its history. An item that persists over time, and a log of events that happened to it. Equipment and MaintenanceRecord fit that shape. The record is appended each time a fault is reported or a repair is finished, and the equipment itself carries only its current condition. The pattern also nudges you toward good questions. Should a record ever be edited or deleted, or is history append only? In the Pulse model the answer is append only, because the corporate team wants to see downtime over time, and rewriting a record would erase it. Shapes like this one appear far outside gyms. A vehicle has service records. A patient has chart entries. Recognizing the shape does not tell you the final answer, but it tells you which questions to ask.
TRANSITION: Cut.

### Scene 32  ·  32:19 to 33:10  ·  51 sec  ·  ~123 words
VISUAL: [slide] Two stacked cards: "Published pattern catalogs: a source of candidates" and "Design patterns come later: solutions at the level of code structure".
MOTION: The first card builds on "catalogs of analysis patterns exist"; the second slides in on "design patterns"; a warning triangle appears on "copied without checking".
AVATAR: Picture-in-picture bottom-right, a little cautionary.
CAPTION NOTES: Say "analysis patterns" and "design patterns".
NARRATION: Catalogs of published analysis patterns exist, and later in the course you will meet design patterns, which sit at the level of code structure. For now, treat a pattern as a prompt, not a template. Ask whether your domain fits the shape, then adjust to the case. A pattern that is copied without checking the facts is as risky as an unchecked noun. For example, the reservation shape works for Pulse bookings, but Pulse also has a waitlist and a check-in step that a hotel reservation does not. The pattern got you the right three classes. It did not tell you everything about the life of the middle one. That part came from the case, from the use cases, and from asking people.
TRANSITION: Dissolve.

### Scene 33  ·  33:10 to 34:06  ·  55 sec  ·  ~134 words
VISUAL: [timeline] A horizontal timeline with three marked techniques feeding one class list: textual analysis, brainstorming, patterns, then a "cross-checks" bar with three tick items: glossary, every use case, class with no use case.
MOTION: Three techniques slide in on "combine the three"; the cross-checks bar appears on "run cross-checks"; the three ticks mark on "glossary", "every use case" and "no use case needs it".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "requirements definition" in full. Spell "gold plating".
NARRATION: Now combine the three techniques, and then run cross-checks. First, read the glossary from the requirements definition, because every defined term there is a candidate. Second, reread every use case, not only the handful you wrote in full. Third, ask of each class which use case needs it, and ask of each use case which classes it touches. A class that no use case needs is probably gold plating, an extra that someone liked but nobody asked for. A use case that touches no class has no data to work on, and probably it has been scoped badly. This cross-check works in both directions, and it is the habit that turns a list of nouns into a model you can defend. Lecture six B practices it on a class diagram that has deliberate flaws.
TRANSITION: Dissolve.

### Scene 34  ·  34:06 to 34:31  ·  26 sec  ·  ~62 words
VISUAL: [slide] Recap card: "Brainstorming: people know what text omits. Patterns: shapes that recur. Cross-check classes against use cases both ways."
MOTION: Lines build on "brainstorming", "patterns" and "both ways".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Quick recap. Brainstorming draws on what people know and text omits, so the people in the room decide what you find. Patterns, like the reservation shape and a thing with its history, are prompts to test against your case. Then cross-check your classes against your use cases in both directions, so every class has a need and every use case has data.
TRANSITION: Cut.

## SEGMENT 8 [content]: Class diagram notation
### Scene 35  ·  34:31 to 35:35  ·  63 sec  ·  ~153 words
VISUAL: [diagram-build] The diagram w06a-class-anatomy.svg builds: the Booking rectangle, then the two divider lines, then the three numbered callouts for name, attributes and operations.
MOTION: The rectangle draws on "a rectangle"; the divider lines draw on "three compartments"; the first callout appears on "singular noun with an initial capital".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "Booking", "BookClass" and "Bookings". Say "compartment".
NARRATION: Time to draw. A class is a rectangle divided into three compartments. The top one holds the class name, which is a singular noun with an initial capital. Booking, not Bookings. And certainly not BookClass, because that is an action, and actions are use cases or operations, not things. The middle compartment lists the attributes, one per line. The bottom lists the operations, one per line. Only the name compartment is mandatory. Overview diagrams often show names alone, so a large model fits on one page, and you will see that in the Pulse overview shortly. Look at the Booking class in the diagram. It has three private attributes, a booking identifier, a status and a created-at time, and four public operations, confirm, waitlist, cancel and check in. That is a complete, readable class, and it took four lines of text, which is the point. A good class diagram says only what matters.
TRANSITION: Cut.

### Scene 36  ·  35:35 to 36:40  ·  65 sec  ·  ~158 words
VISUAL: [slide] A syntax line in monospace: visibility, name, colon, type, optional multiplicity, optional default. Below it three worked examples, each parsed with coloured bars.
MOTION: Syntax parts light up one at a time on "visibility", "name" and "type"; the example with brackets appears on "phone numbers"; the slash example appears on "derived".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "colon" and "square brackets". Spell "phoneNumbers" and "availableSeats" if shown.
NARRATION: Attributes follow a syntax you can read like a sentence. Visibility, then the name, then a colon, then the type. After the type you may add a multiplicity in square brackets and a default value after an equals sign. Only the name is required, but in this course give the type, because assignment four asks for typed attributes. So a Booking's status is written minus status colon String. A member who may have several phone numbers could show phone numbers colon String with zero to many in brackets, which says the attribute holds a list of strings. A derived attribute gets a slash before its name, as in available seats colon Integer, which tells the reader it is computed. Keep the names in lower camel case, with each new word capitalized after the first. It is the convention most of the programming languages you may use will expect, and it keeps your diagram consistent from top to bottom.
TRANSITION: Dissolve.

### Scene 37  ·  36:40 to 37:43  ·  63 sec  ·  ~152 words
VISUAL: [slide] A syntax line for operations: visibility, name, parentheses with parameters, colon, return type. Two examples: plus checkCapacity colon Boolean, plus addBooking with a member parameter returning a Booking.
MOTION: The parentheses highlight on "parentheses carry the parameters"; the return type slides in on "after the colon"; the second example builds on "takes a member and returns a booking".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "checkCapacity" and "addBooking". Say "return type".
NARRATION: Operations follow a parallel syntax. Visibility, then the name, then parentheses that carry the parameters, then a colon and the return type. Plus check capacity, empty parentheses, colon Boolean, says that any class may ask a session whether it has room and gets back true or false. Plus add booking, with a member as its parameter, colon Booking, says that you hand the session a member and it gives you back the booking it created. You do not have to show every parameter in analysis. A bare name with empty parentheses is acceptable, and often better, when the exact data is still being decided. Add detail when it clarifies a rule, and not before. Remember the earlier warning. List operations that carry business meaning, and skip the access routines and the screen actions. If an operation has no obvious owner among your classes, that is a signal worth investigating rather than hiding.
TRANSITION: Cut.

### Scene 38  ·  37:43 to 38:48  ·  65 sec  ·  ~157 words
VISUAL: [diagram-build] The visibility legend of w06a-class-anatomy.svg zooms in: four symbols appear, plus, minus, hash and tilde, each with a one-line meaning.
MOTION: Symbols appear one at a time on "plus is public", "minus is private", "hash is protected" and "tilde is package".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "plus", "minus", "hash" and "tilde". Do not say "pound".
NARRATION: Visibility is the notation for the encapsulation decision from earlier. There are four markers. Plus is public, so any class may use the member. Minus is private, so only the class that declares it may use it. Hash is protected, so the class and its subclasses may use it. And tilde is package, so classes in the same package may use it. Watch what a reader learns from one symbol. Seeing a minus on status tells you that the only way to change a Booking's status is through the Booking's own operations. Seeing a plus on confirm says other classes are allowed to ask for that. That is a design decision recorded in one character. The two ends are easy to say. Public can be called from anywhere. Private is reachable only inside the same class. Protected and package are the two that students blur, so keep the subclass and the same package straight in your head.
TRANSITION: Dissolve.

### Scene 39  ·  38:48 to 39:49  ·  61 sec  ·  ~147 words
VISUAL: [side-by-side] Left, "Analysis diagram" with names only and a few key attributes, no visibility marks. Right, "Design diagram" with every attribute and operation marked and typed fully.
MOTION: The left version builds on "analysis diagrams often leave visibility out"; the right version appears on "design fixes it for every member"; a conventions list slides in on "private attributes, public operations".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "StaffMember" and "Instructor". Say "generalization".
NARRATION: What do people actually do? The usual convention is private attributes and public operations. That is the encapsulation rule made visible. The Booking's status is private, so the only way to change it is through confirm, waitlist, cancel or check in. Protected starts to matter once generalization appears. An Instructor is a kind of StaffMember, and it may need data that the StaffMember class keeps from everyone else. Package visibility is uncommon in domain models, so do not worry about it much now. And analysis diagrams often omit visibility completely, adding it when design begins. So how much should you show? For assignment four, the graded requirements are typed attributes and operations that make sense for the domain. Visibility is a nice thing to show if you can do it correctly, but a wrong plus or minus is worse than none. Add it where you are sure.
TRANSITION: Cut.

### Scene 40  ·  39:49 to 40:55  ·  67 sec  ·  ~161 words
VISUAL: [whiteboard] The Pulse whiteboard now shows the six classes drawn as full three-compartment boxes with typed attributes and operations, and a small folded-corner note on the waitlist decision.
MOTION: The six boxes fill in on "typed attributes and operations"; the folded-corner note appears on "a note explains what notation cannot"; the box edges tighten into names-only on "overview".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Pulse Fitness". Say "note" for the folded-corner box.
NARRATION: Back to the whiteboard. The six classes from Book a Class are now drawn properly, with typed attributes and operations. Look at what else the notation gives us. A note is a small box with a folded corner, joined to a class by a dotted line. Use one to explain a decision the notation cannot express. For example, a note on Booking could say that the waitlist is the set of bookings whose status is Waitlisted, and that a WaitlistEntry class would be added if joining time or position became a requirement. Keep every class focused, with only the attributes and operations the business needs, and with a name that makes the reason for the class obvious. And treat the diagram as a living artifact. The first version is a draft. You improve it every time a use case, a stakeholder or a cross-check corrects it. A class diagram that never changes after the first sitting was probably never really checked.
TRANSITION: Dissolve.

### Scene 41  ·  40:55 to 41:17  ·  22 sec  ·  ~52 words
VISUAL: [slide] Recap card: "Three compartments: name, attributes, operations. Attribute: visibility name colon type. Operation: visibility name parentheses colon return. Plus, minus, hash, tilde."
MOTION: Lines build on "three compartments", "attribute" and "plus, minus, hash, tilde".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Quick recap. A class has three compartments, name, attributes and operations, with a singular capitalized name. Attributes are written visibility, name, colon, type. Operations add parentheses and a return type. Plus is public, minus is private, hash is protected and tilde is package. Private attributes and public operations is the usual pattern.
TRANSITION: Cut.

## SEGMENT 9 [pause]: Pause and try: write the multiplicity
### Scene 42  ·  41:17 to 43:45  ·  148 sec  ·  ~68 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card with two lines to answer and an empty line between Instructor and ClassSession, with a countdown ring.
MOTION: The empty line appears on "instructor and class session"; the countdown ring fills over the pause on "two minutes".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "Instructor" and "ClassSession". Say "zero to many".
NARRATION: Pause the video and try this. At Pulse Fitness, every class session is taught by exactly one instructor, and an instructor may teach many sessions, or none yet. Write the multiplicity at both ends of the line between Instructor and ClassSession, and read it back in both directions. Then say how you would handle the fact that members and sessions are many to many. You have two minutes.
PAUSE: 120
QUESTION: Every ClassSession has exactly one Instructor, and an Instructor may teach many sessions or none yet. Write the multiplicity at each end of the line between Instructor and ClassSession and read it back in both directions. Members and sessions are many to many; how would you model that?
REVEAL: Put 1 beside the Instructor end and 0..* beside the ClassSession end. Read it as: one Instructor teaches zero or more ClassSessions, and each ClassSession has exactly one Instructor. Members and sessions are many to many, so add a Booking class between them: one Member has zero or more Bookings, and one ClassSession has zero or more Bookings.
TRANSITION: Dissolve.

## SEGMENT 10 [content]: Relationships and multiplicity
### Scene 43  ·  43:45 to 44:57  ·  72 sec  ·  ~174 words
VISUAL: [side-by-side] Left, the answer drawn: Instructor 1 to 0..* ClassSession with two arrows reading each direction aloud. Right, a bare line labelled "teaches" with role names "instructor" and "session".
MOTION: The multiplicity numbers appear on "one beside Instructor"; the two reading arrows draw on "in both directions"; the labels "teaches", "instructor" and "session" appear on "name the association".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Say "zero to many" for the asterisk notation. Spell "ClassSession".
NARRATION: Here is the answer to the pause. The number beside the Instructor end is one, and beside the ClassSession end it is zero to many. Read it both ways. One instructor teaches zero or more sessions, and each session has exactly one instructor. If your first instinct was to reverse the numbers, you are in good company, because that is the most common slip in this topic. We will fix the habit in a moment. First, what is the line itself? Classes alone are a list. Relationships turn the list into a model. The basic relationship is an association, a line that says objects of one class are linked to objects of the other. It exists when something in a use case needs to travel from one object to the other, such as from a booking to its member. You may name the association with a verb, like teaches, and name the roles at each end, such as instructor and session. Naming is optional, but worth doing when a bare line would be ambiguous.
TRANSITION: Cut.

### Scene 44  ·  44:57 to 46:03  ·  66 sec  ·  ~159 words
VISUAL: [slide] A table with five rows: one, zero to one, zero to many, one to many, a stated range. Each row has a Pulse example.
MOTION: Rows appear one at a time on "exactly one", "zero or one", "zero or more" and "one or more"; the stated range row builds on "an illustrative rule".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "zero to many" for zero dot dot star. Note the range example is illustrative, not from the case packet.
NARRATION: Multiplicity says how many objects at one end can be linked to a single object at the other end. You write it at the end of the line, next to the class it describes. The common values are few. One means exactly one. Each booking belongs to exactly one class session. Zero to one means optional, at most one, such as a studio having a single acting manager during a hiring gap. That one is illustrative. Zero to many, which you may also write as a plain star, means any number including none. A member may have no bookings yet, or many. One to many means at least one. A team-taught session would have one or more instructors. And you can state a range, such as two to four, if the business has a rule like that. A session might need at least two booked members to run. That, too, is an illustrative rule, not from the case packet.
TRANSITION: Dissolve.

### Scene 45  ·  46:03 to 47:10  ·  67 sec  ·  ~163 words
VISUAL: [diagram-build] The diagram w06a-multiplicity-reading.svg builds: the correct Member to Booking line, the two readings printed under it, then the backwards version with a red tag.
MOTION: The correct readings type in on "one member has zero or more bookings"; the red tag appears on "backwards"; the two false readings appear on "each booking belongs to many members".
AVATAR: Picture-in-picture bottom-right, a little stern.
CAPTION NOTES: Spell "Member" and "Booking". Say "the far end".
NARRATION: Here is the rule for reading, and I want you to treat it like a habit. Start at one class and look at the number beside the other one, the far end. Look at the diagram. The number beside Booking says how many bookings go with one member. The number beside Member says how many members go with one booking. So with one at Member and zero to many at Booking, we read one member has zero or more bookings, and each booking belongs to exactly one member. Now swap the numbers. The diagram says each booking belongs to many members, and each member has exactly one booking. That is nonsense for a gym, but the line looks identical, so you would not notice from the shape. Only reading it aloud catches it. Assignment four takes points off any pair of multiplicities that contradicts itself, and lab two checks multiplicity tokens by program. So read every association in both directions before you submit.
TRANSITION: Cut.

### Scene 46  ·  47:10 to 48:14  ·  64 sec  ·  ~155 words
VISUAL: [whiteboard] On the Pulse whiteboard, the numbers on three associations are annotated with the business rules they record: Studio to ClassSession, Instructor to ClassSession, Member to Membership.
MOTION: A rule bubble appears on "a session cannot exist without a studio"; the Instructor line's number flips on "co-teaching"; the Membership number changes on "a lapsed member".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "co-teaching" with a hyphen. Spell "Membership".
NARRATION: Multiplicity does more than count. It records business rules. Put a one beside Studio on the line to ClassSession, and you have said a session cannot exist without a studio. Put a one beside Instructor, and you have said each session has exactly one instructor. That is a modeling decision, not a fact of nature. If Pulse allows co-teaching or last-minute substitutes, the number becomes one or more, or the model needs a second role, and you should ask a stakeholder. Or consider Member to Membership, which our model draws as one to zero or more. Why zero? A lapsed member has no active membership, and the past ones form a history. If the sponsor says only the current membership matters, the number changes. Every number on your diagram is a claim about the business. When you cannot back one up, write the doubt on a note and carry it to the next stakeholder meeting.
TRANSITION: Dissolve.

### Scene 47  ·  48:14 to 49:17  ·  62 sec  ·  ~150 words
VISUAL: [flow-animation] A many-to-many line between Member and ClassSession morphs: a Booking box slides into the middle of the line, splitting it into two one-to-many lines. Attributes status and createdAt drop into the new box.
MOTION: The many-to-many line appears on "a member books many sessions"; the Booking box slides in on "make the link itself a class"; the attributes drop in on "status and created at".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "Booking", "status" and "createdAt". Say "association class".
NARRATION: Now to the last pause question. Members and sessions are many to many. A member books many sessions, and a session holds many members. A bare many-to-many line has nowhere to put facts about one particular booking, such as when it was made or whether it is Confirmed or Waitlisted. The solution is to make the link itself a class. Booking sits between Member and ClassSession, and splits the many-to-many into two one-to-many associations. One member has zero or more bookings. One session has zero or more bookings. UML also offers an association class, a class attached to an association line, and many analysts simply promote the link to a full class when it has a life of its own. Pulse's Booking does, with its status, its creation time and its operations. This is the reservation pattern from earlier, and now you can see why recognizing a pattern saves time.
TRANSITION: Cut.

### Scene 48  ·  49:17 to 50:14  ·  58 sec  ·  ~140 words
VISUAL: [side-by-side] Three small notation panels: a hollow diamond between Studio and Equipment, a filled diamond with a generic whole and part, a hollow triangle from Instructor and PersonalTrainer to StaffMember. Each carries a one-line label.
MOTION: The hollow diamond appears on "aggregation"; the filled diamond on "composition"; the triangle on "generalization"; a "plain association is the default" banner appears on "related to".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "aggregation", "composition" and "generalization". Mention that lecture six B develops each one.
NARRATION: Three other relationships appear in the Pulse model. Today I only introduce them, because lecture six B teaches how to choose among them and how to defend the choice. Aggregation is a whole and part association, drawn with a hollow diamond at the whole end. Studio and Equipment is our example. Composition is a stronger whole and part relationship, drawn with a filled diamond, where the part cannot outlive the whole. And generalization is an is-a relationship, drawn as a line with a hollow triangle pointing at the more general class. Instructor and PersonalTrainer are each a kind of StaffMember. One warning for now. Do not use these to mean related to. A plain association is the default. Reach for a special relationship only when you can justify it with a reason you could say out loud to a stakeholder.
TRANSITION: Dissolve.

### Scene 49  ·  50:14 to 50:40  ·  25 sec  ·  ~61 words
VISUAL: [slide] Recap card: "Association: a line with a reason. Multiplicity: read from the far end, both ways. Many-to-many: add a link class. Three special relationships come in 6B."
MOTION: Lines build on "association", "far end" and "link class".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "lecture six B".
ROLE: recap
NARRATION: Quick recap. An association is a line that exists because a use case needs to travel along it. Read multiplicity from the far end and in both directions, and treat each number as a claim about the business. Split many to many with a class for the link. Aggregation, composition and generalization are introduced here and developed in lecture six B.
TRANSITION: Cut.

## SEGMENT 11 [example]: Pulse Fitness worked example: growing the whiteboard to eleven classes
### Scene 50  ·  50:40 to 51:47  ·  67 sec  ·  ~162 words
VISUAL: [whiteboard] The full running whiteboard: six classes from Book a Class with typed attributes, and five association lines with their numbers, Member to Booking, ClassSession to Booking, Studio to ClassSession, Instructor to ClassSession and Member to Membership.
MOTION: The six boxes appear on "round one"; the five lines draw one at a time on "read each aloud"; a note on the Membership line appears on "a decision to confirm".
AVATAR: Picture-in-picture bottom-right, steady.
CAPTION NOTES: Spell all class names exactly. Say "round one".
NARRATION: Let's pull everything together on the Pulse Fitness whiteboard, one round at a time. Round one is textual analysis of Book a Class, which you just did. It gave us six classes, Member, Membership, ClassSession, Studio, Booking and Instructor, and it gave us typed attributes and operations. It also gave us five associations. Read each aloud. One member has zero or more bookings, and each booking belongs to exactly one member. One class session holds zero or more bookings, and each booking is for one session. One studio runs zero or more sessions, and each session is at one studio. One instructor teaches zero or more sessions, and each session has one instructor. One member has zero or more memberships, and each membership belongs to one member. That last line carries a decision to confirm, the history of past memberships, which we discussed. Everything we set aside, confirmation, schedule, system and the status values, stays set aside, with its reason on file.
TRANSITION: Cut.

### Scene 51  ·  51:47 to 52:52  ·  65 sec  ·  ~157 words
VISUAL: [side-by-side] Left, a short Schedule a Personal Training Session description with phrases underlined. Right, two new boxes, PersonalTrainer and PersonalTrainingSession, and a question card "Is this just a ClassSession with capacity one?".
MOTION: Underlines appear on "a trainer and one member"; the two new boxes slide in on "round two"; the question card appears on "capacity of one".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "PersonalTrainer" and "PersonalTrainingSession". The use case text here is a paraphrase.
NARRATION: Round two is textual analysis of a second use case, Schedule a Personal Training Session. Reading it, we find a trainer, one member, and a booked time. That is a one-to-one session, and it is not a ClassSession, because it has a single member and a single trainer. So two classes arrive that round one could not have found, PersonalTrainer and PersonalTrainingSession. A good reviewer will push on the second one. Is it really a ClassSession with a capacity of one? The model keeps them separate for two reasons. Personal training has its own rules, and its link to a trainer differs from a class's link to an instructor. Also, the word session was hiding a real difference. Notice what happened. The shared word almost made us merge two things. Careful reading and a stated reason kept them apart. One member has zero or more personal training sessions, and one trainer has zero or more as well.
TRANSITION: Dissolve.

### Scene 52  ·  52:52 to 53:50  ·  59 sec  ·  ~142 words
VISUAL: [whiteboard] Round three: Equipment and MaintenanceRecord join the board with a hollow diamond between Studio and Equipment and a plain line between Equipment and MaintenanceRecord.
MOTION: The two boxes appear on "round three"; the hollow diamond draws on "aggregation"; a counter badge reading "about thirty-five per studio" appears on "major equipment items".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "about thirty-five". Spell "MaintenanceRecord" and "Equipment".
NARRATION: Round three is the brainstorm with the equipment coordinators, and it brings in the classes that no booking description mentions. Equipment, with an identifier, a name, a status and a purchase date, and MaintenanceRecord, with a description, a time reported and a time resolved. The case packet says each studio has about thirty-five major pieces of equipment, so one studio has zero or more pieces of equipment, and one piece of equipment has zero or more maintenance records. The line from Studio to Equipment carries a hollow diamond, because equipment is administratively tied to a studio, and we call that an aggregation. Why it gets the diamond and not a plain line is exactly the lecture six B question, so hold it until then. The record class is append only, which is why it has no operations of its own beyond access.
TRANSITION: Cut.

### Scene 53  ·  53:50 to 54:50  ·  60 sec  ·  ~144 words
VISUAL: [diagram-build] Instructor and PersonalTrainer boxes with overlapping attributes highlighted: name, contact information, employment type. A new StaffMember box is pulled up above them with a hollow triangle arrow.
MOTION: The overlap highlights on "name, contact information and employment type"; the StaffMember box rises on "pull the shared part up"; the triangle arrows draw on "a kind of".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "StaffMember". Say "generalization".
NARRATION: Round four is a pattern, not a use case. Put Instructor and PersonalTrainer side by side and you notice they share a name, contact details and an employment type. Pulling the shared part up into a superclass gives us the eleventh class, StaffMember, and a generalization, drawn with a hollow triangle pointing at the superclass. Instructor then adds certifications and teach class. PersonalTrainer adds an hourly rate and book session. But be careful. The reason this works is not that two classes share some attributes. Plenty of unrelated classes share a name attribute. It works because each really is a kind of staff member, and could stand in anywhere a staff member is expected. Lecture six B develops that test in depth, and assignment four's generalization needs exactly that justification. For today, notice how a pattern found a class that no use case introduced.
TRANSITION: Dissolve.

### Scene 54  ·  54:50 to 55:45  ·  55 sec  ·  ~133 words
VISUAL: [diagram-build] The diagram w06a-pulse-class-model.svg builds, box by box and line by line, with the nine associations drawn in order and the legend for the diamond and the triangle at the bottom.
MOTION: Boxes pop in by area on "eleven classes"; the nine lines draw on "nine associations"; the legend appears on "hollow diamond" and "hollow triangle".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "eleven classes" and "nine associations". Spell "PersonalTrainingSession".
NARRATION: Here is the finished overview, with compartments hidden so everything fits. Eleven classes and nine associations. Member sits at the top with lines to Membership, Booking and PersonalTrainingSession. ClassSession links to Booking, Studio and Instructor. Studio links to Equipment by aggregation, and Equipment links to MaintenanceRecord. PersonalTrainer links to PersonalTrainingSession. And Instructor and PersonalTrainer each generalize StaffMember. Every association is one to zero or more, and every one reads cleanly in both directions. One last honest detail. The status attributes are typed as String for now, and that is a placeholder. The state machine in week seven will say exactly which values are legal and how a booking moves between them. The class diagram says that a booking has a status. The state machine says what it can be and how it changes.
TRANSITION: Cut.

### Scene 55  ·  55:45 to 56:43  ·  58 sec  ·  ~139 words
VISUAL: [slide] Three cards: "Assignment four: eight classes, typed attributes, eight associations, one diamond, one triangle, three traces". "Lab two: check multiplicity, cycles, aggregation wholes". "Your next step: highlight your Assignment three descriptions".
MOTION: The first card builds on "your own diagram"; the second on "lab two checks"; the third on "highlighter".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Say "assignment four" and "lab two". Due dates are on the week overview.
NARRATION: How does this connect to your work this week? Assignment four asks you to build your own diagram from your own assignment three descriptions, so what we did here is the method, not the answer. The model we built is one good answer, and student diagrams will vary. Lab two asks you to write a checker that finds malformed multiplicity tokens, a generalization that loops back on itself, and aggregations whose whole side is many valued. Each of those is the kind of defect you just learned to spot by reading. For tonight, take your assignment three descriptions, a highlighter and two colours. Underline nouns in one colour and verbs in the other. Triage them with the tests, give every discard a reason, and write down the doubts. You will find that half the diagram is already there, waiting.
TRANSITION: Dissolve.

## SEGMENT 12 [mistakes]: Common mistakes
### Scene 56  ·  56:43 to 57:43  ·  60 sec  ·  ~146 words
VISUAL: [side-by-side] Two cards labeled "Mistake" and "Fix". First pair: every noun becomes a class; memberId copied into Booking.
MOTION: The mistake cards appear on "every noun"; the fixes slide in on "run the tests" and "the line is the link".
AVATAR: Picture-in-picture bottom-right, a little stern.
CAPTION NOTES: Spell "memberId" and "Booking". Say "gold plating".
NARRATION: Let's finish with five mistakes. Number one is turning every noun into a class. Email address, schedule, confirmation and system all appeared in the Book a Class text, and none earns a box. Run the tests. Does it have facts of its own, does it relate to other things, does the system need to remember it? If not, it is an attribute or it is set aside, and you can say why in one sentence. Number two is writing an attribute that points at another class, like member identifier inside Booking, and then also drawing the line. The line is the link. Storing the pointer as an attribute is database thinking, and it belongs to design, not analysis. Both mistakes come from the same instinct, which is to put something in the model because it is nearby. Put it in only when the business needs it.
TRANSITION: Cut.

### Scene 57  ·  57:43 to 58:38  ·  55 sec  ·  ~133 words
VISUAL: [side-by-side] Two more pairs: multiplicity on the wrong end; getters, setters and clickBook as operations.
MOTION: The wrong-end version appears on "each booking belongs to many members"; the fix card arrives on "read it aloud"; the operations list shrinks on "domain operations".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "clickBook", "getStatus" and "setStatus".
NARRATION: Number three is reading or writing multiplicity from the wrong end, so the diagram says each booking belongs to many members. The shape of the line will not warn you. Read every association aloud in both directions, and put the sentences in your notes. Number four is filling the operations compartment with getters, setters and screen actions. Get status, set status and click book make the class look busy and tell the reader nothing. List the domain operations, confirm, cancel, check capacity, and let access routines be assumed. If you cannot think of a business operation for a class, that is allowed. MaintenanceRecord in the Pulse model has none beyond access, because it is append only. A class with no operations is not a flaw. A class with no reason to exist is.
TRANSITION: Dissolve.

### Scene 58  ·  58:38 to 59:34  ·  56 sec  ·  ~136 words
VISUAL: [side-by-side] A final pair: "BookClass, BookingProcess, Bookings" struck through versus "Booking" as a singular noun; a closing line on screen reading "Things, not actions".
MOTION: The three bad names appear on "named after an action"; the correct name replaces them on "a singular noun"; the closing line fades on "things, not actions".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "BookClass" and "BookingProcess".
NARRATION: Number five is naming a class after an action or a use case, or using plural names. Book class, booking process and Bookings are all wrong for the same reason. A class names a kind of thing, singular and capitalized, which the business keeps information about. Booking is the thing, and the actions go in operations or live in the use-case model. If you name a class after an action, you will usually find it has no attributes, which is your clue. Look back at all five. Each is a failure of the same few habits. Test before you box. Draw only what the business needs. Read what you drew, aloud, in both directions. Do those three things and your first class diagram will already look like the work of someone who has done this before.
TRANSITION: Cut.

## SEGMENT 13 [summary]: Summary and what comes next
### Scene 59  ·  59:34 to 60:35  ·  61 sec  ·  ~147 words
VISUAL: [timeline] A summary timeline across the lecture: objects and classes, attributes and operations, textual analysis, brainstorming and patterns, notation and visibility, associations and multiplicity.
MOTION: Each stop lights up on "textual analysis", "visibility" and "multiplicity"; the Pulse whiteboard shrinks into the corner on "eleven classes".
AVATAR: Full-screen presenter, warm and direct.
CAPTION NOTES: Spell "multiplicity" and "textual analysis".
NARRATION: Let's pull it together. A structural model shows what a system is made of, not what happens when. An object is one particular thing with its own identity. A class is the description shared by every object of that kind, with typed attributes that hold single facts and operations that name services, and those operations become methods in design. Textual analysis finds candidates in use-case descriptions, nouns for structure and verbs for behavior, and every candidate gets triaged with tests and a reason. Brainstorming brings in the people who know what the text omits, and patterns offer familiar shapes to test. A class is drawn with three compartments, typed attributes, operations and visibility. Associations turn the list into a model, and multiplicity, read from the far end and in both directions, makes every line say something exact. The Pulse model grew to eleven classes and nine associations.
TRANSITION: Dissolve.

### Scene 60  ·  60:35 to 61:39  ·  64 sec  ·  ~154 words
VISUAL: [slide] Preview card for Lecture 6B "Class diagram practice: CRC cards, aggregation, generalization and common mistakes", with the class fixer widget thumbnail and badges for assignment four and lab two.
MOTION: The 6B card slides in on "lecture six B"; the thumbnail appears on "before and after"; the badges appear on "assigned this week".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Say "lecture six B", "CRC" as "C R C", and expand it as Class, Responsibility, Collaborator.
NARRATION: Next time, in lecture six B, we move from finding classes to refining and checking them. You will use Class, Responsibility, Collaborator cards, called C R C cards, to discover what each class knows and does and who it works with. You will learn how to choose between aggregation and composition by asking about life cycles, and how to test whether a generalization is a real is-a. We will compare a class diagram with a database diagram, since they look alike and are not the same thing. And you will fix a badly drawn class diagram, before and after, in the class fixer widget. Assignment four and lab two are assigned this week, with due dates on the week overview. Before then, try the class finder again, and bring one noun from your own use cases that you could not decide how to classify. That noun is the best discussion starter you will have.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Structural modelling: objects, classes and class diagrams" with the lecture and week identifiers
- Developer's five questions: how many bookings per member, can a booking have two members, where is "full" remembered, waitlist versus booking, class in general versus this Tuesday
- Definitions card: object = one particular thing; class = the shared description; analysis class = business language
- Four-test checklist: facts of its own, relationships of its own, changes over time, single value of something else
- Operation versus method card: operation is the promise, method is the implementation
- Five-step textual-analysis procedure: read, list, test, assign, record doubts
- Book a Class use-case description with underlined phrases, and the "Set aside" panel with reasons
- Brainstorming rules: quantity first, no criticism, odd ideas welcome, filter at the end
- Class syntax lines for attributes and operations, and the four visibility symbols with meanings
- Multiplicity table: one, zero to one, zero to many, one to many, stated range, with illustrative Pulse examples
- Eleven class names and nine associations of the Pulse model, plus the aggregation diamond and generalization triangle legend
- Five mistakes with their fixes, and the lecture six B preview card

## ASSETS NEEDED
- Export the four diagrams from the site: w06a-object-vs-class.svg, w06a-class-anatomy.svg, w06a-multiplicity-reading.svg and w06a-pulse-class-model.svg
- Screen-record the class-finder widget: select a class phrase, make a wrong choice to show a hint, press Show the answer once, and finish with the summary line
- Build the running Pulse Fitness whiteboard that grows across the lecture: three empty boxes, six classes with attributes, the five associations, then the eleven-class overview
- Mock animation of an outside caller bouncing off a private status and passing through the confirm operation
- B-roll or illustrations: an equipment coordinator with a paper binder, a front-desk tablet, a filing cabinet of filled-in forms, a brainstorm board with sticky notes
- Side-by-side comparison panels: hotel, airline and Pulse reservation shapes; tier as an attribute versus a promoted MembershipTier class; waitlist with and without a WaitlistEntry class

## CHAPTER LIST
- 00:00 Cold open: Five questions the use cases cannot answer
- 01:10 What you will be able to do
- 02:10 Objects and classes
- 08:08 Attributes and operations
- 14:53 Pause and try: triage a check-in description
- 17:20 Finding classes by textual analysis
- 27:27 Finding classes by brainstorming and patterns
- 34:31 Class diagram notation
- 41:17 Pause and try: write the multiplicity
- 43:45 Relationships and multiplicity
- 50:40 Pulse Fitness worked example: growing the whiteboard to eleven classes
- 56:43 Common mistakes
- 59:34 Summary and what comes next

