# Week 06 · Lecture B script: Class diagram practice: CRC cards, aggregation, generalization and common mistakes

STATUS: gap-filled, review needed
WORDS: 7889
RUNTIME: 57:44

## SEGMENT 1 [cold-open]: Two lines, one booking
### Scene 1  ·  00:00 to 01:12  ·  72 sec  ·  ~173 words
VISUAL: [slide] Title card "Class diagram practice", then a developer's monitor showing a Booking box and a ClassSession box joined by two lines with different numbers on them.
MOTION: Title builds in on "Class diagram practice"; the second line draws in on "a second line"; a question mark pulses over the lines on "which one is true".
AVATAR: Full-screen presenter for the first sentence, then picture-in-picture bottom-right. Warm, a little wry.
CAPTION NOTES: Spell "Pulse Fitness" exactly. Spell "ClassSession" as one word with a capital S. Spell "multiplicity" correctly.
NARRATION: Picture a developer on the Pulse Fitness project, opening the analysts' class diagram for the first time. She finds two boxes, Booking and ClassSession, joined by a line. Then she finds a second line between the same two boxes. One line says a class session has many bookings. The other says a booking has many class sessions. She asks the obvious question. Which one is true? Nobody in the room can say, because the diagram was drawn on two different afternoons by two different people, and neither one checked the other. The developer has to guess, and a guess in a data model becomes a column, a query and a bug. Today is about making sure that never happens to your diagram. Last time you learned what a class diagram is made of. This time you learn to practice it well, to discover classes by acting them out, to choose the right symbol for each relationship, and to review a diagram the way a good analyst reviews one before anyone else has to.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:12 to 02:14  ·  62 sec  ·  ~150 words
VISUAL: [slide] Five numbered objectives appear one at a time on a clean card, with a Lab 2 badge and an Assignment 4 badge in the corner.
MOTION: Each objective builds in on its number; the two badges appear on "lab two" and "assignment four".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Spell "CRC" as the letters C, R, C on first mention, then expand as "Class, Responsibility, Collaborator". Say "lab two" and "assignment four".
NARRATION: By the end of this lecture you should be able to do five things. First, run a Class, Responsibility, Collaborator walkthrough, usually called a CRC session, and turn the cards into classes, attributes, operations and associations. Second, choose between plain association, aggregation and composition using a lifetime test, and put the diamond on the correct end. Third, decide whether generalization is justified using the is-a test, and put the triangle at the superclass. Fourth, find and repair the seven common defects in a flawed class diagram, including backwards and contradictory multiplicity. Fifth, explain how a class diagram differs from a database diagram, and check a class diagram against the use cases it is meant to serve. All of this feeds directly into lab two, the class diagram checker, which is due in week seven, and assignment four, the class diagram itself, which is due at the start of week eight.
TRANSITION: Cut.

## SEGMENT 3 [content]: CRC cards and the walkthrough
### Scene 3  ·  02:14 to 03:27  ·  74 sec  ·  ~178 words
VISUAL: [slide] A stack of index cards. The top card reads "Class: Booking" with two empty columns headed "Responsibilities" and "Collaborators". A small caption reads "Beck and Cunningham, 1989".
MOTION: The card stack fans out on "index cards"; the columns fill with ghosted lines on "tests a candidate class"; the caption appears on "nineteen eighty-nine".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "Beck", "Cunningham" and "CRC". Expand CRC on first use.
NARRATION: In lecture six A you met three ways to find candidate classes. You can underline the nouns in a use case, you can brainstorm, and you can reuse patterns. Those all produce a list of names. A Class, Responsibility, Collaborator card, a CRC card, does something more useful. It tests a name by making it do work. Kent Beck and Ward Cunningham proposed the technique in nineteen eighty-nine as a way to teach object thinking, and it has lasted because it costs one pack of index cards. Each card has three parts. At the top is the class name, one thing from the problem domain, such as Booking. Below it are the responsibilities, which are what the class knows and what it does. And beside them are the collaborators, the other classes this one must ask for help. You hold a card in your hand and you speak for that class. Suddenly a class is not a box on a screen. It is a role you have to play, and roles that cannot be played show up quickly.
TRANSITION: Push.

### Scene 4  ·  03:27 to 04:33  ·  65 sec  ·  ~158 words
VISUAL: [diagram-build] The diagram w06b-crc-to-class.svg builds: the Booking card, then the ClassSession card, then a dashed collaboration link, then the association fragment below.
MOTION: The Booking card builds on "know its status"; the dashed link draws on "ask the ClassSession"; the association appears below on "candidate association".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "ClassSession" as one word. Write responsibilities as verb phrases.
NARRATION: Let's fill in two cards for Pulse Fitness. The Booking card lists responsibilities. Know its status and timestamps. Confirm, waitlist or cancel itself. Check itself in on class day. Its collaborators are Member and ClassSession. The ClassSession card says know its capacity and start time, say whether a seat is free, and know its studio and instructor. Its collaborators are Studio, Instructor and Booking. Now look at what the cards have already told us. Booking needs to know whether a seat is free, but only the ClassSession knows that, so Booking asks the ClassSession. That request is a collaboration, and every collaboration is a candidate association. Responsibilities convert just as mechanically. A responsibility to know something becomes an attribute. A responsibility to do something becomes an operation. So the cards are not a separate technique that you throw away. They are a rough draft of the class diagram, written in a form that is easy to argue about.
TRANSITION: Cut.

### Scene 5  ·  04:33 to 05:38  ·  66 sec  ·  ~159 words
VISUAL: [flow-animation] A Pulse Fitness scenario card reads "A member books a spot in a full cycling class and joins the waitlist". Four people icons hold cards and a token moves between them.
MOTION: The scenario card slides in on "one path through one use case"; the token travels from Member to Booking on "Booking, are there seats left"; a second token travels to ClassSession on "pass the request".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "waitlist" as one word. Spell "walkthrough" as one word.
NARRATION: Now the walkthrough itself. It turns a use case into a short play, with three to six people and one card per class. First, pick one scenario, which means one path through one use case. A member books a spot in a full cycling class and goes on the waitlist is a good size. Do not try to walk a whole use case model in one sitting. Second, seed the cards with the classes you already have from your textual analysis or brainstorming, and give each card to a different person. That person now speaks for the class. Third, read the scenario aloud one step at a time. When a step needs something done, say it as a request addressed to a class. Booking, are there seats left? Notice the habit. You are not saying what the system does. You are saying which class is being asked, and that forces you to decide who owns each piece of knowledge.
TRANSITION: Dissolve.

### Scene 6  ·  05:38 to 06:46  ·  68 sec  ·  ~164 words
VISUAL: [side-by-side] Left: a card holder answering "Yes, that is my responsibility". Right: a holder saying "Not mine, I will ask a collaborator" with an arrow to a second card and a pencil adding a line.
MOTION: The left side highlights on "the holder answers"; the pencil adds a line on "write it on the card"; three warning icons appear one at a time on "only one responsibility", "a long list" and "never reached".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "responsibility" and "collaborator" correctly.
NARRATION: Fourth, the holder answers or delegates. If the card already has a responsibility that covers the request, the holder says so. If not, the group has three options. Add the responsibility to this card. Create a new class to hold it. Or pass the request on to a collaborator. Whatever you choose, write the change on the card, and add the collaborator to the card that made the request. Fifth, pass a token, a pen or a coin, along each request so everyone can see the path the work takes. Sixth, when the scenario ends, review the stack and look for three signals. A card with only one responsibility and no collaborators is probably an attribute of something else. A card with a long list of unrelated responsibilities is probably two classes pretending to be one. And a card that no request ever reached may not be needed at all. None of these are verdicts. They are questions to take back to the stakeholders.
TRANSITION: Push.

### Scene 7  ·  06:46 to 07:56  ·  70 sec  ·  ~168 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard starts: five cards in a row (Member, Membership, PersonalTrainer, ClassSession, Booking), and a sixth blank card with a question mark appears beside them.
MOTION: Five cards drop in on "Member, Membership"; the question mark pulses on "who knows when"; the blank card turns into a named card on "a class for the session itself".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "PersonalTrainingSession" as one word with capital P, T and S. Keep "personal trainer" two words when spoken in a sentence.
NARRATION: Here is why walking beats listing. Imagine a team that has Member, Membership, ClassSession and Booking, and walks the scenario of a member scheduling a one-to-one session with a personal trainer. Somebody asks, who knows when the trainer and the member are meeting? The ClassSession card says, I am a group class, I have a capacity and an instructor, that is not me. The Booking card says, I point at a ClassSession. The Member card could store one time, but then a member with two sessions has nowhere to put the second. Nobody can answer. That silence is the discovery. The team needs a class for the session itself, and that is exactly how the self-discovered class in assignment four is meant to be found. Good cards stay at the domain level, confirm itself rather than set status field, with roughly three to five responsibilities each. And each class should have one reason to change. If two cards ask each other for everything, they may be one class.
TRANSITION: Cut.

### Scene 8  ·  07:56 to 08:14  ·  19 sec  ·  ~45 words
VISUAL: [slide] Three-line recap card: "Cards test classes by role play. Know becomes attributes, do becomes operations. Collaborators become associations."
MOTION: Lines build on "know", "do" and "collaborators".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling "collaborators".
ROLE: recap
NARRATION: Quick recap. CRC cards test a candidate class by making someone speak for it. Responsibilities that are things to know become attributes, and things to do become operations. Collaborators become candidate associations. Walk one scenario, and treat silence, thin cards and overloaded cards as discoveries.
TRANSITION: Dissolve.

## SEGMENT 4 [content]: Aggregation and composition
### Scene 9  ·  08:14 to 09:20  ·  65 sec  ·  ~158 words
VISUAL: [diagram-build] The left panel of w06b-whole-part-is-a.svg builds first: Studio with a hollow diamond to Equipment, then the middle panel with a filled diamond from Equipment to MaintenanceRecord.
MOTION: The hollow diamond draws on "hollow"; the filled diamond draws on "filled"; a highlight ring circles the diamond end next to the whole on "next to the whole".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "aggregation" and "composition". Say "hollow diamond" and "filled diamond".
NARRATION: Plain association says two classes are related. Sometimes the relationship means more than that. One object is a part, and the other is the whole it belongs to. The Unified Modeling Language, UML, gives you two diamonds for this. Aggregation uses a hollow diamond. Composition uses a filled diamond. And here is the rule that matters most in this whole section. Both diamonds go at the end of the line next to the whole. Not the part. The whole. This is the placement rule students get backwards more than any other, so say it again. The diamond touches the class that holds the parts. The difference between the two diamonds is about lifetime. In aggregation the part can exist without the whole, and it could belong to a different whole later. In composition the part belongs to exactly one whole at a time, and its life depends on that whole. Delete the whole, and its parts go too.
TRANSITION: Push.

### Scene 10  ·  09:20 to 10:28  ·  68 sec  ·  ~165 words
VISUAL: [slide] Three numbered test questions: "Does the part have a life of its own?", "Can it be shared or moved?", "Should it be deleted with the whole?". A verdict arrow points to aggregation or composition.
MOTION: Each question builds on its number; the verdict arrow swings left on "yes to the first two" and right on "yes to the third".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "lifetime test". No acronyms.
NARRATION: Do not choose by feel. Run a lifetime test on the part, with three questions. First, does the part have a life of its own? If it still means something when the whole is gone, lean toward aggregation or plain association. Second, can it be shared or moved? If the part can move to a different whole, it is not a composition, because a composition's part belongs to one whole at a time. Third, should it be deleted with the whole? If your model's rule says yes, then composition fits. Notice that these are questions about rules in the business, and the answers can differ between organizations. That is why the textbook example of a diamond is rarely the same as yours. The goal is not to memorize a correct answer for every pair of classes. The goal is to reason explicitly about lifecycle dependence and write the reason down. In assignment four, part B three, the reason is the part that earns the marks.
TRANSITION: Dissolve.

### Scene 11  ·  10:28 to 11:37  ·  69 sec  ·  ~166 words
VISUAL: [whiteboard] On the running whiteboard, Studio and Equipment are drawn with a hollow diamond at Studio and the labels "1" and "0..*". A small treadmill icon moves from one studio to another.
MOTION: The treadmill slides to a second studio on "refitted"; the hollow diamond is circled on "aggregation"; the label "1" at Studio pulses on "exactly one studio at a time".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Equipment" with a capital E when it is the class name. Say "zero or more" for the symbol zero dot dot star.
NARRATION: Apply the test to Studio and Equipment. The case packet says a studio holds roughly thirty-five major equipment items, treadmills, bikes, racks and benches. Now make an assumption, and call it an assumption, because the packet does not say it. Suppose Pulse can move a treadmill from one studio to another when a studio is refitted, or sell it. Then the treadmill has a life independent of any single studio, and it can change wholes. That points to aggregation. Hollow diamond at Studio. One at the Studio end, because an item sits in exactly one studio at a time, and zero or more at the Equipment end, because a new studio might start with none. This is the choice in the assignment four solution key, and notice what the key's justification is built on. Not that the classes are related, which would be true of any association, but that ownership is weak, and the equipment record does not have to disappear if the studio association ends.
TRANSITION: Cut.

### Scene 12  ·  11:37 to 12:42  ·  65 sec  ·  ~158 words
VISUAL: [side-by-side] Left: Equipment with a filled diamond to MaintenanceRecord, labelled "composition reading: records die with the item". Right: the same pair with a plain line, labelled "canonical Pulse model: audit trail kept".
MOTION: The left diamond fills on "composition"; a trash can icon appears over the records on "deleted with the whole"; the right side highlights on "audit trail".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Spell "MaintenanceRecord" as one word. Say "audit trail".
NARRATION: Now the harder pair, Equipment and MaintenanceRecord. A maintenance record, reported on this date, resolved on that date, means nothing without the machine it describes, and it belongs to exactly one machine. That reads like composition, with a filled diamond at Equipment. Yet the canonical Pulse model draws a plain association here, and you should understand why. The lifetime test is about the model's rule, not about what happens to rows in a database. Pulse wants an audit trail. When a bike is retired, its repair history should stay available, perhaps for warranty claims. If the records survive the equipment's retirement, then deleted with the whole is false, and composition overclaims. So both answers are defensible, as long as you state the reason. A filled diamond because records never outlive the item and are removed with it. A plain association because the history is kept. What is not defensible is picking a diamond with no reason at all.
TRANSITION: Push.

### Scene 13  ·  12:42 to 13:53  ·  71 sec  ·  ~171 words
VISUAL: [slide] Three small rules: "Composition: whole end is 1 or 0..1", "Many-valued whole: a red flag", "Most associations are plain". Lab 2 badge beside the second rule.
MOTION: Rules build one at a time on "one or zero to one", "a red flag" and "most associations"; the Lab 2 badge appears on "lab two".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "lab two". Say "zero dot dot one" as "zero or one".
NARRATION: Two last points. First, the multiplicity at the whole's end. In a composition it is one, or zero or one if the part can briefly be unattached. It is never many, because a part belongs to one whole at a time. In an aggregation you will also normally see one in this course. The Unified Modeling Language does technically allow a part to be shared between several wholes, but a many-valued whole is nearly always a sign that the line was drawn backwards, or that the relationship is really a plain association. Lab two encodes that review rule in code. Its checker flags any aggregation or composition whose whole end is many-valued. Second, when to use neither. A Booking is not a part of a Member, even though a member has bookings. Most associations in a domain model are plain, and many experienced modelers use only composition. Use a diamond when you can say in one sentence which end is the whole and what happens to the parts if it disappears.
TRANSITION: Dissolve.

### Scene 14  ·  13:53 to 14:12  ·  19 sec  ·  ~46 words
VISUAL: [slide] Three-line recap card: "Diamond at the whole. Hollow: part can live on or move. Filled: one whole, goes with it."
MOTION: Lines build on "diamond", "hollow" and "filled".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. The diamond always goes at the whole. Hollow means the part can live on or move. Filled means the part belongs to one whole and goes with it. Choose with the lifetime test and write the reason, and remember that most relationships are plain associations.
TRANSITION: Cut.

## SEGMENT 5 [pause]: Pause and try: three pairs, three symbols
### Scene 15  ·  14:12 to 16:21  ·  129 sec  ·  ~71 words  ·  includes 100 sec silent pause
VISUAL: [pause-card] A card listing three pairs: Studio and Locker, Member and Booking, Equipment and MaintenanceRecord with a retained history, and a countdown ring.
MOTION: The three pairs appear one at a time on "three pairs"; the countdown ring fills over the pause on "one hundred seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "Locker" as a hypothetical class and "MaintenanceRecord" as one word.
NARRATION: Pause the video and try this. Imagine Pulse Fitness adds lockers. Each locker is bolted to one studio and is scrapped if the studio closes. For each of three pairs, choose plain association, aggregation or composition, and say which end gets the diamond. One, Studio and Locker. Two, Member and Booking. Three, Equipment and MaintenanceRecord, if the company keeps repair history after a machine is retired. You have one hundred seconds.
PAUSE: 100
QUESTION: Imagine Pulse Fitness adds a Locker class: each locker is bolted to one studio and is scrapped if the studio closes. For each pair, choose plain association, aggregation or composition and say which end gets the diamond: (1) Studio and Locker, (2) Member and Booking, (3) Equipment and MaintenanceRecord, if repair history is kept after a machine is retired.
REVEAL: (1) Composition, filled diamond at Studio, multiplicity 1 at the Studio end: a locker belongs to exactly one studio and goes with it. (2) Plain association: a Booking is not a part of a Member. (3) Plain association, because the records outlive the equipment, so composition would overclaim.
TRANSITION: Dissolve.

### Scene 16  ·  16:21 to 17:33  ·  72 sec  ·  ~173 words
VISUAL: [side-by-side] Three rows reveal the answers: Studio and Locker with a filled diamond, Member and Booking with a plain line, Equipment and MaintenanceRecord with a plain line and a note "history kept".
MOTION: The filled diamond draws on "filled diamond at Studio"; the plain line appears on "not a part of a member"; a calendar icon appears over the records on "years later".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Spell "Locker". Say "plain association".
NARRATION: Here is how that comes apart. Studio and Locker is composition, with the filled diamond at the Studio end. A locker is bolted to exactly one studio, it cannot be shared with another, and if the studio closes the lockers are scrapped with it. So the multiplicity at the Studio end is one, and at the Locker end it is zero or more. Member and Booking is a plain association. A booking is something a member makes, and it is also tied to a class session, so it is not a part of the member. If you put a diamond there, you are claiming that cancelling a membership deletes the booking history, which is rarely what anyone wants. Equipment and MaintenanceRecord depends on a rule. If the repair history is kept after the machine is retired, the records outlive their equipment item, so composition overclaims and a plain association is right. Notice that I never asked which answer you felt was right. I asked what happens to the part when the whole disappears.
TRANSITION: Cut.

## SEGMENT 6 [content]: Generalization
### Scene 17  ·  17:33 to 18:41  ·  68 sec  ·  ~164 words
VISUAL: [diagram-build] The right panel of w06b-whole-part-is-a.svg builds: StaffMember at the top, then Instructor and PersonalTrainer below, then the two hollow triangles.
MOTION: StaffMember drops in on "superclass"; the triangles draw on "hollow triangle at the superclass"; a caption "specific to general" appears on "points from".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "StaffMember" as one word. Say "superclass" and "subclass".
NARRATION: Generalization is a different idea from the diamonds. Instead of one object being part of another, one class is a more specific kind of another. The common attributes and operations move up to a superclass, and each subclass inherits them and adds its own. The notation is a solid line with a hollow triangle at the superclass end. A good way to remember it is that the arrow points from the specific to the general. Instructor is a kind of StaffMember, so the triangle touches StaffMember. At Pulse Fitness that is exactly the canonical model. StaffMember holds a staff identifier, a name, contact information and an employment type. Instructor and PersonalTrainer both generalize it. Notice what generalization buys you. Anywhere the system needs a person who works for Pulse, it can ask for a StaffMember and not care which kind it gets. And notice what it costs. Every attribute you put in the superclass is a promise made on behalf of every subclass, forever.
TRANSITION: Push.

### Scene 18  ·  18:41 to 19:48  ·  67 sec  ·  ~163 words
VISUAL: [side-by-side] Left: "An Instructor is a StaffMember" with a green tick. Right: "A MaintenanceRecord is an Equipment" and "An Equipment is a MaintenanceRecord" each with a red cross.
MOTION: The left sentence appears with a tick on "that passes"; the two right sentences appear one at a time on "in both directions"; crosses stamp on "fails".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "is-a test" with a hyphen. Spell "MaintenanceRecord".
NARRATION: Before you draw a triangle, say the sentence out loud. An Instructor is a StaffMember. That passes. Now try it on a pair people draw by mistake. A MaintenanceRecord is an Equipment. A repair note is not a machine. And the other way round. An Equipment is a MaintenanceRecord. A treadmill is not a repair note either. The test fails in both directions, so generalization is wrong whichever way you point the arrow. The real relationship is has a. An equipment item has maintenance records, and that is an association. Always say the sentence in both directions, because it is easy to talk yourself into the direction that sounds plausible. This single check, which takes a few seconds, catches the most common misuse in student diagrams, and assignment four grades for it directly. A justification that says they have a similar attribute earns only partial credit, and a justification that says it is a genuine is-a relationship, with the reason, earns full credit.
TRANSITION: Dissolve.

### Scene 19  ·  19:48 to 20:52  ·  64 sec  ·  ~155 words
VISUAL: [slide] Two cards: "Substitutability: wherever the system expects a StaffMember, any subclass must work" and "Shared attribute names are not enough: Equipment name, Studio name".
MOTION: The first card builds on "without surprise"; the second card builds on "NamedThing"; a red strike crosses a ghost class called NamedThing on "nobody wants".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "substitutability" and "NamedThing" as written, a joke class name.
NARRATION: The sentence is necessary but not sufficient, so apply a stronger test, called substitutability. Wherever the system expects a StaffMember, an Instructor or a PersonalTrainer must work without surprise. A StaffMember has a name, contact information and an employment type, and every instructor and every trainer really has those. If the superclass held an attribute that one subclass cannot meaningfully have, such as a certification number that trainers never hold, the hierarchy is wrong, or that attribute belongs lower down. Then apply a third check on your motive. Sharing an attribute name is not a reason. Equipment has a name. A Studio has a name. Nobody wants a superclass called NamedThing, because it would let the system treat a treadmill and a studio as interchangeable, and nothing in the business ever asks for that. Finally, each subclass should add something of its own. If a subclass adds nothing, it probably does not need to exist.
TRANSITION: Cut.

### Scene 20  ·  20:52 to 22:02  ·  69 sec  ·  ~167 words
VISUAL: [whiteboard] The running whiteboard adds StaffMember at the top right with two subclasses. Attribute lists appear: StaffMember with staff identifier, name, contact, employment type; Instructor with certifications; PersonalTrainer with hourly rate.
MOTION: StaffMember's attributes build on "shared"; Instructor's certifications appear on "teach class"; PersonalTrainer's hourly rate appears on "book session".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "hourlyRate" and "certifications". Say "teach class" for the operation teachClass.
NARRATION: Look at what the Pulse hierarchy actually contains. The shared part holds the staff identifier, the name, contact information and the employment type. That matters, because the case packet describes instructors who are mostly part-time or contract and personal trainers who book one-to-one sessions, and both are paid staff the company must contact. Instructor adds certifications and an operation to teach a class. PersonalTrainer adds an hourly rate and an operation to book a session. Each subclass has attributes and operations the other lacks, and that is the reason to keep two classes, rather than one StaffMember with a field called kind. If the only difference were a label, a field would do. When the differences include their own data and their own behavior, and each has its own relationships, as the personal trainer does with training sessions, separate subclasses earn their place. Some modelers also mark StaffMember as abstract, if no real person is just a staff member. Italic text on the class name shows that.
TRANSITION: Push.

### Scene 21  ·  22:02 to 23:11  ·  69 sec  ·  ~167 words
VISUAL: [side-by-side] Left: a person icon labelled "Instructor this term, trainer next term" with two arrows to two subclass boxes and a question mark. Right: a person with attached role objects.
MOTION: The question mark pulses on "a trap"; the right side builds on "role objects"; a ruler measures a three-level hierarchy on "two or three levels".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Say "role objects". No acronyms.
NARRATION: Two cautions keep generalization honest. First, roles that change are a poor fit. Suppose, hypothetically, that the same person can teach classes this term and take personal training clients next term, or do both at once. A hierarchy that makes each person exactly one subclass for life is a trap, because in most languages an object cannot change its class. A model for that situation would give each person one StaffMember object and attach role objects to it. So before you commit, check with the stakeholders whether overlap is allowed. Second, do not generalize for convenience. A hierarchy deeper than two or three levels in a domain model usually means the analyst is organizing words rather than things. And one more point that we will use later. Generalization shows up in the use case model too, where actors can generalize actors. That is a different model with its own diagram, and it needs to agree with this one. We will check that agreement later in the lecture.
TRANSITION: Dissolve.

### Scene 22  ·  23:11 to 23:30  ·  19 sec  ·  ~47 words
VISUAL: [slide] Three-line recap card: "Is-a, in both directions. Substitutable. Triangle at the superclass."
MOTION: Lines build on "is-a", "substitutable" and "triangle".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Generalization is for a genuine is-a relationship, tested in both directions and by substitutability. The triangle goes at the superclass, and each subclass should add something of its own. Similar attribute names are not a reason, and roles that change over time are a poor fit.
TRANSITION: Cut.

## SEGMENT 7 [content]: The catalogue of seven defects
### Scene 23  ·  23:30 to 24:37  ·  67 sec  ·  ~162 words
VISUAL: [slide] A seven-row table: "Contradictory duplicates, backwards multiplicity, generalization for has-a, diamond on the wrong end, attribute that is a class, missing association class, redundant derived attribute", each with a one-word cue.
MOTION: Rows build one at a time on "seven defects"; the table gets a checkmark icon on "run before you submit".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "multiplicity" and "association class". No acronyms.
NARRATION: Now let's put all of this to work on the thing that earns the marks. Seven defects account for most of what goes wrong in class diagrams, student and professional alike. One, contradictory duplicate associations. Two, backwards multiplicity. Three, generalization used for has a. Four, a diamond on the wrong end. Five, an attribute that is really a class. Six, a missing association class. And seven, a redundant derived attribute. Treat them as a checklist, and run it before you submit, the same way you run a spell check, except that nobody else will catch these for you. Some are about the numbers on the line, some are about the symbol on the line, and some are about things that should be on the diagram and are not, or are on it and should not be. We will take them in that order, and then you will get to practice on a flawed Pulse Fitness diagram with all seven planted in it.
TRANSITION: Dissolve.

### Scene 24  ·  24:37 to 25:46  ·  69 sec  ·  ~166 words
VISUAL: [diagram-build] The ClassSession and Booking line from w06b-crc-to-class.svg, shown large. Two read-aloud sentences appear, one for each direction, then a swapped version with a red cross.
MOTION: The first sentence appears on "one class session goes with"; the second on "one booking goes with exactly one"; the numbers swap on "swap the numbers".
AVATAR: Picture-in-picture bottom-right, careful.
CAPTION NOTES: Say "zero or more" for zero dot dot star. Spell "ClassSession".
NARRATION: Start with multiplicity, because it causes the most damage. A multiplicity counts the objects at the end where you read it, for one object at the other end. So take the line between ClassSession and Booking. Zero or more beside Booking, one beside ClassSession. Read it as two sentences, one in each direction. One class session goes with zero or more bookings. One booking goes with exactly one class session. Both match the business. Now swap the numbers. One class session goes with exactly one booking, which says a class could hold a single reservation, and one booking goes with many class sessions, which says one reservation could cover several classes at once. Neither is what Pulse means by a booking. The habit that protects you is to read every line aloud from both ends and compare each sentence with a real rule from the case. Do the same for Member and Booking. One member has zero or more bookings. Each booking belongs to one member.
TRANSITION: Push.

### Scene 25  ·  25:46 to 26:51  ·  65 sec  ·  ~157 words
VISUAL: [diagram-build] Row one of w06b-before-after.svg: the two contradictory lines on the left, the single repaired association on the right.
MOTION: The second line draws in on "second line"; a red flag appears on "five points"; the right side builds on "role names".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "role names". Spell "Instructor".
NARRATION: Defect one is the close cousin. An author draws the correct association, and later someone adds a second line between the same two classes with the numbers reversed. Now the diagram disagrees with itself, and a reader cannot tell which line to trust. In assignment four, a contradictory multiplicity pair costs a flat five points, whatever else is right, because it signals that the diagram does not agree with itself. The repair is to keep the one true association and delete the other. There is one legitimate reason for two lines between the same pair of classes. They mean different things and carry different role names. Suppose a class has a regular instructor, exactly one, and a substitute instructor, zero or one. Those are two associations between ClassSession and Instructor, each labeled with its role, each with its own multiplicity. If you cannot give the two lines different role names, you probably have one fact drawn twice.
TRANSITION: Cut.

### Scene 26  ·  26:51 to 27:56  ·  65 sec  ·  ~158 words
VISUAL: [diagram-build] Row two of w06b-before-after.svg: the Equipment to MaintenanceRecord triangle becomes a plain association; then a hollow diamond is shown moving from Equipment to Studio on a small inset.
MOTION: The triangle fades on "the triangle says"; the plain line draws on "has a"; the diamond slides from the part to the whole on "the diamond goes at Studio".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "MaintenanceRecord". Say "has a" for the has-a relationship.
NARRATION: Defects three and four are about the wrong symbol. Defect three is generalization where the real relationship is has a. The triangle at the MaintenanceRecord end claims Equipment is a kind of MaintenanceRecord, and the reverse is false too. The repair is an association, with one at the Equipment end and zero or more at the MaintenanceRecord end. Composition is a defensible stronger reading, as we saw earlier. Defect four is the mirror problem inside whole-part. Imagine the hollow diamond drawn at the Equipment end of the line to Studio. That says Equipment is the whole and a Studio is one of its parts, which is absurd. A treadmill is not made of studios. A reader who trusts the diamond will build the ownership backwards in code or in the database. The repair is simply to move the diamond to the Studio end, where the whole is. It stays hollow, because a machine can move or be sold.
TRANSITION: Dissolve.

### Scene 27  ·  27:56 to 29:17  ·  81 sec  ·  ~195 words
VISUAL: [side-by-side] Left: ClassSession with an attribute "instructor : String" and Member with "nextPtTime". Right: ClassSession linked to an Instructor class and Member linked to PersonalTrainingSession linked to PersonalTrainer.
MOTION: The string attribute dissolves on "a spelling"; the Instructor class slides in on "its own certifications"; the new class appears between Member and PersonalTrainer on "the pair needs a home".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "instructor string". Spell "PersonalTrainingSession". Say "association class".
NARRATION: Defects five and six are about things hiding. Suppose ClassSession stores instructor as a string. It works, until someone has to correct a spelling in every session that person teaches, or asks which classes this instructor teaches, or wants the instructor's certifications. An instructor has data and behavior of their own, and teaches many sessions, so Instructor is a class, with one at the Instructor end and zero or more at the ClassSession end. The rule of thumb is simple. If a thing has its own attributes or its own relationships, it is a class. If it is a plain fact about one thing, like a start time on a session, it is an attribute. Defect six is subtler. Suppose Member and PersonalTrainer are linked many to many, and the session time is stored on Member as next personal training time. A member with two trainers has nowhere to put the second time. The time belongs to the pair, so the pair needs a home. UML offers a dashed association class hanging on the line. When the link has its own status and relationships, promote it to a full class, as Pulse does with PersonalTrainingSession.
TRANSITION: Push.

### Scene 28  ·  29:17 to 30:22  ·  65 sec  ·  ~158 words
VISUAL: [slide] ClassSession with attribute "bookedCount : Integer" struck through, then "/bookedCount" shown with a note "derived from Confirmed bookings".
MOTION: The strike-through draws on "update that counter"; the slash version appears on "leading slash"; a short list of events (cancel, promote, no-show) flashes on "every cancellation".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "slash booked count" for the derived attribute. Spell "Confirmed" with a capital C as a booking state.
NARRATION: Defect seven is the attribute you can compute. Suppose ClassSession stores a booked count. Now every cancellation, every promotion from the waitlist, and every no-show has to remember to update that counter. Forget once and the stored number disagrees with the actual bookings, and nobody notices until a class turns people away with seats empty. A value that can be derived from other model data should not be a stored attribute in the analysis model. If it helps readers to see it, mark it as derived with a leading slash, slash booked count, and let the check capacity operation compute it from the session's Confirmed bookings. Later, in database design, you may choose to store a count for speed. That is a deliberate design decision with a cost, made by someone who knows the cost. It does not belong in the analysis model. Seven defects, and each has a question you can ask a diagram to find it.
TRANSITION: Dissolve.

### Scene 29  ·  30:22 to 31:32  ·  70 sec  ·  ~168 words
VISUAL: [screen-recording] Screen recording of the class-fixer widget: the flawed Pulse excerpt with numbered markers, the list of defects below, the Show fixed version button, and the detail panel for one defect with Apply this fix.
MOTION: Marker two glows on "backwards multiplicity"; the detail panel opens on "what is wrong, why it matters"; the diagram flips to the corrected version on "show fixed version".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "class fixer" as two words. Say "numbered markers".
NARRATION: Now it's your turn. The class fixer on the lecture page shows an excerpt of the Pulse Fitness model with all seven defects planted in it. You will see numbered markers on the diagram and a matching list underneath. Before you click anything, try to find them yourself. Read each line aloud from both ends, say the is-a sentence for every triangle, and check where each diamond sits. Then select a marker. The panel tells you what is wrong, why it matters, and what the fix is. You can apply one fix at a time and watch the diagram change, or use the Show fixed version button to flip the whole diagram between the flawed and the corrected version. The counter tracks how many defects you have inspected and how many fixes you have applied. When all seven are fixed, compare the result with the canonical model that appears in the worked example later in this lecture. Aim to spot at least five before you open any explanation.
TRANSITION: Cut.

### Scene 30  ·  31:32 to 31:54  ·  22 sec  ·  ~53 words
VISUAL: [slide] Three-line recap card: "Numbers: read both ends. Symbols: is-a or has-a, diamond at the whole. Hidden or redundant: classes, link classes, derived values."
MOTION: Lines build on "numbers", "symbols" and "hidden".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Seven defects fall into three groups. Numbers, where you read every line aloud from both ends. Symbols, where you test is-a against has-a and keep the diamond at the whole. And hidden or redundant things, which means classes hiding as attributes, links hiding as fields, and stored values that can be computed.
TRANSITION: Dissolve.

## SEGMENT 8 [content]: Class diagram versus database diagram
### Scene 31  ·  31:54 to 32:57  ·  63 sec  ·  ~152 words
VISUAL: [slide] Two audience cards side by side: "Class diagram: analysts, developers, testers; what the business has and does" and "Entity-relationship diagram: database designers; what is stored and how it is keyed".
MOTION: The left card builds on "what objects know and do"; the right card builds on "tables, columns and keys"; a question mark appears between them on "drawn twice".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand ERD as "entity-relationship diagram" on first use. Spell "entity-relationship" with a hyphen.
NARRATION: Students often ask why the same facts get drawn twice, once as a class diagram during analysis and again as a database diagram during design. The answer is that the two diagrams answer different questions for different readers. A class diagram models the objects of the business domain. What they know, what they can do, and how they relate. It is neutral about technology. It shows operations and visibility, and it supports generalization and composition. An entity-relationship diagram, or ERD, models stored data. Tables, which an ERD calls entities, their columns with data types, primary keys and foreign keys, and the relationships implemented through those keys. It has no operations at all, because a table does not do anything. A table just holds rows. If you keep that division clear, most of the confusion between the two goes away. An analyst needs both, and needs to know which question each one answers.
TRANSITION: Dissolve.

### Scene 32  ·  32:57 to 34:06  ·  70 sec  ·  ~169 words
VISUAL: [side-by-side] The diagram w06b-class-vs-erd.svg: the ClassSession and Booking class diagram on the left, the CLASS_SESSION and BOOKING tables with primary and foreign keys on the right.
MOTION: The class operations highlight on "check capacity"; the key markers PK and FK highlight on "primary key"; the crow's foot at the Booking end pulses on "crow's foot".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "primary key" and "foreign key". Spell "crow's foot".
NARRATION: Here are the same Pulse Fitness facts drawn both ways. On the left, the class diagram. ClassSession has a session identifier, a start time and a capacity, with domain types such as String and DateTime, and it has operations, such as check capacity and add booking. Booking has its own attributes and operations such as confirm and cancel. A single line says one ClassSession goes with zero or more Bookings. On the right is the database view of the same facts. Two tables. The CLASS SESSION table has a primary key, the column that identifies each row, and the BOOKING table has its own primary key plus a foreign key column that stores the key of the class session it belongs to. The columns carry database types such as VARCHAR and TIMESTAMP. The relationship ends in a crow's foot at the Booking end, meaning many. There are no operations on the right, and no keys on the left. Each picture is missing exactly what the other one is for.
TRANSITION: Push.

### Scene 33  ·  34:06 to 35:16  ·  70 sec  ·  ~169 words
VISUAL: [flow-animation] An arrow mapping animation: ClassSession box becomes a table, attributes become columns, the association line becomes a foreign key column in Booking, and the PersonalTrainingSession class becomes a table with two foreign keys.
MOTION: The box converts to a table on "each class tends to become a table"; a column named session id appears in Booking on "foreign key column on the many side"; two key columns appear on the new table on "two foreign keys".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "session id" as it will appear on screen, with an underscore. Say "foreign key".
NARRATION: Much carries over from one diagram to the other, and it is worth knowing the mapping, because the data layer lectures later in the course will use it. Each class tends to become a table. Each attribute tends to become a column. And each one-to-many association becomes a foreign key column on the many side. Booking gets a column that stores the key of its ClassSession. Notice the direction. The foreign key goes in the table at the zero-or-more end of the line, because many rows can point to one. A many-to-many link needs more. A database cannot store a list in one column, so the link becomes a third table with a foreign key to each side. That is one more reason an association class is worth knowing. It already says the link has its own attributes and needs a place to live. In the Pulse model, PersonalTrainingSession becomes a table with a foreign key to Member and another to PersonalTrainer, plus its own scheduled time and status.
TRANSITION: Cut.

### Scene 34  ·  35:16 to 36:24  ·  67 sec  ·  ~163 words
VISUAL: [slide] Three cards: "Operations do not carry over", "Generalization needs a mapping strategy: one table with a type column, a table per class, a table per concrete class", "Never put foreign keys in a class diagram".
MOTION: Cards build on "operations disappear", "three common strategies" and "a stray key"; a red cross appears over a Booking class box with a session id attribute on "invites contradictions".
AVATAR: Picture-in-picture bottom-right, careful.
CAPTION NOTES: Spell "generalization". Say "stray key".
NARRATION: Some things do not carry over directly. Operations disappear, because a table has none. They live in application code. Generalization needs a decision. A hierarchy can be stored as one table for the whole family with a type column, as one table per class, or as one table per concrete class, and each has trade-offs that the data layer lectures cover. So a clean generalization in the class diagram is not the end of the discussion. And here is the mistake to avoid. Foreign keys never appear in the class diagram. Do not put a session identifier inside Booking to show the link to ClassSession. The association line already says it. A stray key attribute duplicates the relationship, and when the two disagree, as duplicates always eventually do, you have created a contradiction without drawing a second line. The reverse mistake is to put behavior into an entity-relationship diagram. Keep each model to its own job, and the mapping between them stays simple.
TRANSITION: Dissolve.

### Scene 35  ·  36:24 to 36:44  ·  20 sec  ·  ~49 words
VISUAL: [slide] Three-line recap card: "Class diagram: behavior, no keys. ERD: keys and types, no behavior. Mapping: class to table, attribute to column, association to foreign key."
MOTION: Lines build on "behavior", "keys" and "mapping".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "ERD".
ROLE: recap
NARRATION: Recap. A class diagram carries behavior and domain structure, and has no keys. An entity-relationship diagram carries tables, keys and types, and has no behavior. Classes map to tables, attributes to columns, and one-to-many associations to a foreign key on the many side. Many-to-many links become a third table.
TRANSITION: Cut.

## SEGMENT 9 [pause]: Pause and try: spot the stray keys
### Scene 36  ·  36:44 to 38:47  ·  123 sec  ·  ~55 words  ·  includes 100 sec silent pause
VISUAL: [pause-card] A class diagram fragment: a Booking class with attributes bookingId, sessionId, memberId and status, with association lines to ClassSession and Member, and a countdown ring.
MOTION: The Booking class builds on "stray keys"; the countdown ring fills over the pause on "one hundred seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "bookingId", "sessionId" and "memberId" as one-word identifiers.
NARRATION: Pause the video and try this. A teammate's class diagram shows Booking with four attributes: booking identifier, session identifier, member identifier and status. It also has one association line to ClassSession and another to Member. What is redundant here, why does it matter, and where would those identifiers properly belong? You have one hundred seconds.
PAUSE: 100
QUESTION: A teammate's class diagram shows Booking with attributes bookingId, sessionId, memberId and status, plus one association line to ClassSession and another to Member. What is redundant, why does it matter, and where do the identifiers belong?
REVEAL: sessionId and memberId are foreign keys. The two association lines already say which session and which member a booking belongs to, so the attributes duplicate the relationships and can contradict them. Remove them from the class diagram. They belong in the BOOKING table of the ERD as foreign key columns. A business identifier such as bookingId can stay as an attribute.
TRANSITION: Dissolve.

### Scene 37  ·  38:47 to 39:52  ·  65 sec  ·  ~158 words
VISUAL: [side-by-side] Left: the flawed Booking class with the two key attributes struck through. Right: the BOOKING table with columns booking_id, session_id, member_id and status, the two key columns marked FK.
MOTION: The two attributes strike through on "duplicate the relationships"; the table columns appear on "belong in the table"; a tick appears beside bookingId on "can stay".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Spell "bookingId". Say "foreign key columns".
NARRATION: Here is how that comes apart. Session identifier and member identifier are foreign keys. They are how a database implements the two association lines, and the association lines already say which session and which member a booking belongs to. So the attributes say the same thing twice. Why does it matter? Because two statements of one fact can disagree. Imagine a later edit changes the line to a different multiplicity but leaves the key attributes alone. Now the picture says one thing and the attributes say another, and a developer has to guess, which is exactly where we started this lecture. Remove them from the class diagram. They belong in the BOOKING table of the entity-relationship diagram, as foreign key columns, and they will be added when you design the data layer. The booking identifier is different. It is the business identifier for the booking itself, a fact about the Booking, so it can stay as an attribute.
TRANSITION: Cut.

## SEGMENT 10 [content]: Checking the diagram against the use cases
### Scene 38  ·  39:52 to 40:54  ·  62 sec  ·  ~150 words
VISUAL: [side-by-side] Two arrows between a use case description and a class diagram: a forward arrow labelled "every step has a home" and a backward arrow labelled "every class earns its place".
MOTION: The forward arrow draws on "forward"; the backward arrow draws on "backward"; both pulse together on "consistent and still wrong".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "coverage check". Spell "use case" as two words.
NARRATION: A class diagram can be perfectly consistent inside itself and still be wrong for the project. Every multiplicity can read correctly, every symbol can be justified, and the diagram can still fail to support what the system must do. That is why the last review step is a coverage check, comparing the diagram with the use case descriptions you wrote for assignment three. You check in two directions. Forward, you ask whether every step of every use case has somewhere to live in the diagram. Backward, you ask whether every class and attribute is needed by some use case. Both directions find problems, and they find different ones. A missing home means the model is incomplete. A class with no use case behind it means either the class is speculation, or a use case is missing. Either way, you have learned something about your analysis, and that is the point.
TRANSITION: Push.

### Scene 39  ·  40:54 to 42:04  ·  70 sec  ·  ~169 words
VISUAL: [whiteboard] The Check In at Front Desk use case text on the left: precondition, main flow steps 2 and 3, alternate flow 2b. The running class diagram on the right, with highlights moving as each step is matched.
MOTION: Step 2 highlights Booking status and the Booking to ClassSession line on "has not yet started"; alternate flow 2b highlights the path Booking, Member, Membership on "frozen or cancelled"; a green tick appears on "this passes".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "CheckedIn" and "Confirmed" as booking states.
NARRATION: Let's do the forward walk on a real Pulse use case, Check In at Front Desk. Walk it one step at a time, and for each step name the class that holds the data, the class that performs the action, and the association that links them. The precondition says the member has a Confirmed booking for a class session happening today. So Booking needs a status that includes Confirmed, and it needs a path to its ClassSession, to find today's date. The diagram has both. Step two verifies the booking is Confirmed and the class has not yet started. That needs the start time on ClassSession, reached from Booking. Present. Step three marks the booking checked in, an operation on Booking, and the status attribute holds the result. Alternate flow two b says check-in is blocked if the membership is frozen or cancelled. That means check-in must reach a Membership's status starting from a Booking. The path is Booking to Member to Membership. It exists, so this step passes.
TRANSITION: Dissolve.

### Scene 40  ·  42:04 to 43:10  ·  66 sec  ·  ~159 words
VISUAL: [diagram-build] The relevant part of the Pulse class model builds: Booking, Member, Membership, with the attributes createdAt and tier highlighted, and a note "Elite tier: priority waitlist".
MOTION: The createdAt attribute highlights on "first come, first served"; the tier attribute highlights on "the member's tier"; an open question card slides in on "which one is current".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "createdAt". Spell "Elite" with a capital E.
NARRATION: Now a harder case from the case packet. The Elite membership tier includes a priority waitlist. When a Confirmed booking is cancelled, the system must promote the next member in line, and Elite members move ahead. Does the diagram support that? Promoting someone needs two facts. First, an order among the Waitlisted bookings. Booking's created at timestamp can supply first come, first served within a tier. Second, the member's tier. Membership has a tier attribute, and it is reached from Booking through Member. Both are present. But the walk also raises a real question. A member can have zero or more Membership objects over time, because the model keeps history. So which one is the current one? The status attribute can answer, since only one should be active. That is a good outcome. The check did not find a defect. It found a rule that must be written down, and the analyst now knows exactly where to write it.
TRANSITION: Push.

### Scene 41  ·  43:10 to 44:18  ·  67 sec  ·  ~163 words
VISUAL: [chart] A coverage matrix on screen: rows are Member, Membership, ClassSession, Booking, Equipment, MaintenanceRecord, PersonalTrainer, PersonalTrainingSession; columns are Book a Class, Check In at Front Desk, Log an Equipment Issue, Schedule a Personal Training Session; cells marked C, R or U.
MOTION: Row letters fill column by column on "create, read and update"; the last column highlights on "nothing to create"; the PersonalTrainingSession row lights up on "an orphan".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "coverage matrix". Say "create, read, update".
NARRATION: Now go backward. For each class, name at least one use case that needs it. A class that no use case touches is an orphan. It is either speculation, or a sign that a use case is missing. A coverage matrix makes this concrete. Put the classes down the side and the use cases across the top, and in each cell write C if the use case creates objects of that class, R if it reads them and U if it updates them. Read down a column to see forward coverage. Read across a row to see backward coverage. An empty row is an orphan to investigate. A column with very few filled cells may be a use case too thin to matter, or a class you forgot. Look at the last column here, Schedule a Personal Training Session. Without a PersonalTrainingSession class, that column has nothing to create. It is the same discovery the CRC walkthrough made, found from the other side.
TRANSITION: Cut.

### Scene 42  ·  44:18 to 45:22  ·  65 sec  ·  ~157 words
VISUAL: [side-by-side] Left: a use case model fragment with an actor "Personal Trainer" generalizing "Instructor". Right: the class model with Instructor and PersonalTrainer as siblings under StaffMember. A question mark between them.
MOTION: The actor hierarchy builds on "actor generalization"; the class hierarchy builds on "siblings under StaffMember"; the question mark pulses on "ask the stakeholders".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Spell "StaffMember". Say "assignment four, part C two".
NARRATION: One more check crosses models. In the assignment three solution, the actor Personal Trainer generalizes from Instructor. In the assignment four class model, Instructor and PersonalTrainer are siblings under StaffMember. Those two views disagree. A careful analyst notices that and asks the stakeholders which is true. If a trainer is not an instructor, then the sibling view is right and the actor hierarchy should change. That is exactly the kind of gap or inconsistency in your use case model that assignment four, part C two, asks you to report, along with how you resolved it. A related question. The use cases name an Equipment Coordinator as an actor, yet no class in the model represents that person. Actors are not automatically classes, so this is not an error. It becomes one only if the system must record who did something, such as who logged a maintenance record. Raise the question, and write down the decision either way.
TRANSITION: Dissolve.

### Scene 43  ·  45:22 to 45:44  ·  21 sec  ·  ~51 words
VISUAL: [slide] Three-line recap card: "Forward: every step has a home. Backward: every class earns its place. Across models: do the diagrams agree?"
MOTION: Lines build on "forward", "backward" and "across models".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. A coverage check runs in two directions. Forward, every use case step needs a home in the diagram. Backward, every class needs a use case that justifies it. And across models, the use case model and the class model should agree, and a disagreement is something to report, not hide.
TRANSITION: Cut.

## SEGMENT 11 [example]: Pulse Fitness worked example: from a walkthrough to a checked class fragment
### Scene 44  ·  45:44 to 46:51  ·  67 sec  ·  ~163 words
VISUAL: [slide] Title "Schedule a Personal Training Session" with a five-step flow: member asks, system checks membership, member picks trainer and time, system checks the trainer is free, system records and notifies. A small label reads "illustrative flow".
MOTION: The five steps build one at a time on "member asks", "checks membership" and "records and notifies"; the label appears on "illustrative".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "Pulse Fitness" and "personal trainer" correctly. Expand PBMS as "Pulse Fitness Booking and Membership System" if mentioned.
NARRATION: Let's put the whole lecture to work on one example, the path that assignment four expects you to follow for the self-discovered class in part A. The use case is Schedule a Personal Training Session. The flow I am about to read is an illustrative one, written for this lecture, not a copy of anyone's use case, so yours can differ. A member asks to book a one-to-one session with a personal trainer. The system confirms that the member has an active membership. The member chooses a trainer and a date and time. The system checks that the trainer is free at that time. And the system records the session, and both the member and the trainer are notified. Five steps. We will walk it with cards, discover a class, draw the relationships, test the symbols, run the defect checklist, and finish with a coverage check. That is the full routine, and it is the routine you will use on your own model.
TRANSITION: Dissolve.

### Scene 45  ·  46:51 to 48:12  ·  81 sec  ·  ~195 words
VISUAL: [whiteboard] The running whiteboard: five cards in a row, Member, Membership, PersonalTrainer, ClassSession and Booking, with a token moving along the first three steps and then stalling on step three.
MOTION: The token travels from Member to Membership on "ask the Membership card"; the token stalls with a pause icon on "nobody can answer"; the four candidate holders are crossed out one by one on "none of them fits".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "nextPtTime" as "next P T time" if shown on screen. Spell "ClassSession".
NARRATION: Step one, seed the cards. We start with the classes we already have, Member, Membership, PersonalTrainer, ClassSession and Booking, one card to a person. Now walk the scenario. At step two, the Member card asks the Membership card for its status. Fine, Membership has a status attribute. At step three the member picks a trainer and a time, and somebody has to hold that time. Try ClassSession. But a one-to-one session is not a group class. It has no capacity and no instructor. Try Booking. A Booking points at a ClassSession, so that does not help. Try Member. We could add a single field, next personal training time, but that is defect six from earlier. A member with two trainers or two sessions has nowhere to put the second one. Try PersonalTrainer, and the same problem appears from the trainer's side. Nobody can answer. None of the existing cards fits, and the silence is the finding. The model needs a class for the session itself. Lecture six A found this same class by textual analysis of the use case text. Reaching it again by role play is a useful cross-check, because two different techniques agree.
TRANSITION: Cut.

### Scene 46  ·  48:12 to 49:18  ·  67 sec  ·  ~161 words
VISUAL: [side-by-side] Left: the new CRC card "PersonalTrainingSession" with responsibilities and collaborators. Right: the step four request passing from PersonalTrainer to PersonalTrainingSession.
MOTION: The card is written on "know its scheduled time"; the collaborators appear on "Member and PersonalTrainer"; the token moves on "existing times".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "PersonalTrainingSession" as one word. Say "scheduled time".
NARRATION: Step two, create the card. PersonalTrainingSession. Its responsibilities are to know its scheduled time, to know its trainer and its member, and to confirm or cancel itself. Its collaborators are Member and PersonalTrainer. Now continue the walk. At step four the system must check that the trainer is free at that time. Who knows? The PersonalTrainer card asks the PersonalTrainingSession cards that belong to it for their existing times. The request has a clear path now. Step five records the session. A new PersonalTrainingSession is created, with a status, and the notification goes to the member and the trainer. Look at what the new card gives us for the diagram. Responsibilities that are things to know become attributes, scheduled time and status. Responsibilities that are things to do become operations, confirm and cancel. And the two collaborators will become two associations. This is how the self-discovered class in your own assignment will emerge, from a specific step that nothing could answer.
TRANSITION: Push.

### Scene 47  ·  49:18 to 50:26  ·  68 sec  ·  ~164 words
VISUAL: [diagram-build] A fragment builds: Member on the left, PersonalTrainingSession in the middle, PersonalTrainer on the right, with the multiplicities one and zero or more at each line, and two read-aloud sentences under each line.
MOTION: The Member line draws on "one member has zero or more sessions"; the PersonalTrainer line draws on "one trainer has zero or more sessions"; each sentence appears on "read it aloud".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "zero or more" for zero dot dot star. Spell "PersonalTrainingSession".
NARRATION: Step three, draw the relationships and read them aloud from both ends. Member to PersonalTrainingSession. One member has zero or more sessions. Each session has exactly one member. So one at the Member end, zero or more at the session end. Then PersonalTrainer to PersonalTrainingSession. One trainer has zero or more sessions. Each session has exactly one trainer. One at the PersonalTrainer end, zero or more at the session end. Notice what we avoided. We did not draw a many-to-many line between Member and PersonalTrainer. That line would have been correct in a loose sense, since a member can see many trainers and a trainer many members, but it hides the thing that matters, which is the session. Making the link a class gives it a home for its time, its status and its operations. This is the full class version of an association class, and it is the right choice here, because a training session has its own status and its own behavior.
TRANSITION: Dissolve.

### Scene 48  ·  50:26 to 51:31  ·  65 sec  ·  ~157 words
VISUAL: [slide] A checklist on screen with the seven defects, each getting a tick as it is reviewed, and two symbol questions on the side: "Part of?" and "Kind of?".
MOTION: Ticks appear one at a time on "defect one", "defect two" and "defect seven"; the two symbol questions are answered on "plain association" and "generalization stands".
AVATAR: Picture-in-picture bottom-right, careful.
CAPTION NOTES: Say "defect checklist". Spell "StaffMember".
NARRATION: Step four, test the symbols. Is a PersonalTrainingSession a part of a Member? No. It involves a member, but it is equally tied to a trainer, and the trainer's record of the session does not vanish if the member's does. So no diamond. Plain association. Is PersonalTrainer a kind of StaffMember? Yes. It shares the name, contact information and employment type, and it adds an hourly rate and an operation to book a session, so the generalization from the canonical model stands. Step five, run the defect checklist. Both multiplicities read correctly from both ends, so defect two passes. Only one association joins each pair, so defect one passes. The scheduled time lives on the session, not stuck on Member, which clears defect six. No stored count appears, which clears defect seven. And the trainer and the member are classes, not strings, which clears defect five. A checklist is boring, and that is what makes it reliable.
TRANSITION: Cut.

### Scene 49  ·  51:31 to 52:37  ·  66 sec  ·  ~159 words
VISUAL: [diagram-build] The diagram w06b-pulse-class-model.svg builds out from the new fragment until all eleven classes are visible. Assignment 4 and Lab 2 badges appear at the end.
MOTION: PersonalTrainingSession is highlighted on "earns its place"; the remaining classes appear on "eleven classes and nine associations"; the badges appear on "assignment four".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Say "eleven classes and nine associations". Say "lab two".
NARRATION: Step six, the coverage check. Step two of the flow reaches Membership through Member. Step four asks the trainer's sessions for conflicts. Step five creates a PersonalTrainingSession. Every step has a home. And the new class has a use case that needs it, so it earns its place. Now zoom out. This fragment sits inside the canonical Pulse Fitness class model, which has eleven classes and nine associations. Read it as you now know how. Member, Booking, ClassSession and Studio form the booking core. Studio has a hollow diamond to Equipment, which has a plain association to MaintenanceRecord. Instructor and PersonalTrainer generalize StaffMember. And the personal training session joins Member and PersonalTrainer. This is the model that lab two validates, that assignment four asks you to build your own version of, and that the data layer lectures will turn into tables. Your model will differ, and that is fine. Grade yourself on the checklist, not on matching this picture.
TRANSITION: Dissolve.

## SEGMENT 12 [mistakes]: Common mistakes
### Scene 50  ·  52:37 to 53:32  ·  55 sec  ·  ~134 words
VISUAL: [slide] Two cards: "Numbers on the wrong end, or a second reversed line" and "Generalization for similarity or for has-a".
MOTION: Cards build on "wrong ends" and "has a"; a ruler icon appears over the first card on "read both ends".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: Say "is-a" and "has a".
NARRATION: Let's close the loop on the mistakes that cost the most marks. First, the numbers. Putting the multiplicity on the wrong ends, or leaving a second, reversed association on the diagram, makes the diagram disagree with itself, and in assignment four a contradictory pair is an automatic penalty. The cure costs nothing. Read every line aloud from both ends and compare each sentence with a business rule. Second, generalization misused. Students reach for the triangle because two classes share an attribute name, or because one thing contains another. Neither is a reason. Say the is-a sentence in both directions, and test whether every subclass can stand in wherever the superclass is expected. If the sentence sounds wrong, the relationship is probably has a, and you want an association, an aggregation or a composition instead.
TRANSITION: Push.

### Scene 51  ·  53:32 to 54:37  ·  64 sec  ·  ~155 words
VISUAL: [side-by-side] Left: a diamond at the part end with a red cross and the sentence "Why this diamond?" unanswered. Right: classes hidden as attributes, a stored count, with arrows to their repairs.
MOTION: The diamond swaps ends on "at the whole"; the justification sentence builds on "what happens to the parts"; the attribute list struck through on "hiding".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "bookedCount" as "booked count".
NARRATION: Third, the diamond. A hollow or filled diamond at the part's end says the part owns the whole, which is backwards. And a diamond with no justification earns weak credit even when the end is right. Always be ready to say which end is the whole and what happens to the parts if the whole disappears. Fourth, things hiding. A class hiding as an attribute, such as an instructor stored as a string. A fact about a link stuck on one of its two classes. A value that could be computed, such as a booked count, stored by hand. Each one looks harmless in the diagram and costs you later, when someone has to correct a name in forty places or discovers that the counter and the bookings disagree. The cure is the same question each time. Does this thing have its own data or relationships, and can it be worked out from something else?
TRANSITION: Cut.

### Scene 52  ·  54:37 to 55:37  ·  60 sec  ·  ~146 words
VISUAL: [slide] A four-pass review routine on one card: "Pass one, numbers. Pass two, symbols. Pass three, hidden and redundant. Pass four, coverage against the use cases." A final warning line: "No keys in the class diagram."
MOTION: Passes build one at a time on "pass one", "pass two", "pass three" and "pass four"; the warning line appears on "database diagram".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "class diagram" and "database diagram" as separate terms.
NARRATION: Fifth, treating the class diagram as a database diagram. Adding foreign key attributes, which duplicate the association lines. And skipping the coverage check, so classes exist that no use case needs and use case steps have nowhere to live. Put it all into a routine. Pass one, numbers. Read every line from both ends. Pass two, symbols. Say the is-a sentence, and keep every diamond at the whole. Pass three, hidden and redundant things. Look for classes pretending to be attributes, links with no home, and stored values you could compute. Pass four, coverage. Walk the use cases forward and check every class backward. A diagram that survives four passes is a diagram you can hand to a developer with a clear conscience. And if you run the passes on your own work before submitting, you will find most of the problems before a grader does.
TRANSITION: Dissolve.

## SEGMENT 13 [summary]: Summary and what comes next
### Scene 53  ·  55:37 to 56:40  ·  63 sec  ·  ~152 words
VISUAL: [slide] A summary card with five lines: CRC cards, diamonds, triangles, seven defects, class diagram versus database diagram and coverage.
MOTION: Lines build one at a time on "cards", "diamonds" and "coverage".
AVATAR: Full-screen presenter, steady and encouraging.
CAPTION NOTES: Spell "CRC". Say "entity-relationship diagram" if mentioned.
NARRATION: Let's pull it together. CRC cards discover and test classes by acting out a scenario. Responsibilities become attributes and operations, and collaborators become associations. Aggregation and composition are whole-part claims with the diamond at the whole's end, hollow when the part can live on or move, filled when it belongs to one whole and goes with it. You choose with a lifetime test and you state the reason. Generalization needs a true is-a relationship and substitutability, with the triangle at the superclass. It is wrong for has a and wrong for mere similarity. Seven defects recur, in three groups, numbers, symbols and hidden or redundant things. A class diagram carries behavior and no keys, and a database diagram carries keys and no behavior. And every class diagram should be checked against the use cases, forward and backward, so that every step has a home and every class has a reason to exist.
TRANSITION: Dissolve.

### Scene 54  ·  56:40 to 57:44  ·  65 sec  ·  ~156 words
VISUAL: [slide] Preview card for Lecture 7A "Behavioral modelling: activity diagrams and sequence diagrams", with a class diagram on the left feeding lifelines on the right, and badges for Lab 2 in week seven and Assignment 4 at the start of week eight.
MOTION: The class boxes turn into lifelines on "lifelines"; the operations become message arrows on "messages"; the two badges appear on "week seven" and "week eight".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Say "lecture seven A". Say "lab two" and "assignment four".
NARRATION: Next time, in lecture seven A, we move from structure to behavior. Activity diagrams show the flow of a process, with decisions, forks, joins and swimlanes. Sequence diagrams show objects collaborating, one message at a time, to complete a single use case. And here is why today matters for it. A sequence diagram uses your classes as lifelines and your operations as messages. If a class is missing an operation, the sequence diagram will show it as a message with nowhere to go, so the work you did today pays off immediately. Before then, lab two, the class diagram checker, is due in week seven, and assignment four is due at the start of week eight. Both ask you to apply the checklist from today to your own model. Run the four passes, ask a teammate to read your lines aloud, and trace three of your classes back to the use cases. See you next time.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Class diagram practice: CRC cards, aggregation, generalization and common mistakes" with Week 6 Lecture B
- CRC card layout: Class, Responsibilities, Collaborators, with the Booking and ClassSession examples
- Walkthrough steps: pick a scenario, seed the cards, read aloud, answer or delegate, pass a token, review the stack
- Lifetime test questions: life of its own, shared or moved, deleted with the whole
- Rules strip: diamond at the whole, hollow for aggregation, filled for composition, whole end is one or zero to one
- Is-a test sentences: "An Instructor is a StaffMember" passes; "A MaintenanceRecord is an Equipment" fails in both directions
- The seven defects, with one-word cues
- Class diagram versus entity-relationship diagram comparison table: behavior, keys, types, generalization, many-to-many
- Mapping: class to table, attribute to column, one-to-many to foreign key on the many side, many-to-many to a third table
- Coverage matrix with C, R and U cells for four use cases and eight classes
- Four-pass review routine: numbers, symbols, hidden and redundant, coverage
- Due dates: Lab 2 in week seven, Assignment 4 at the start of week eight

## ASSETS NEEDED
- Export the five diagrams from the site: w06b-crc-to-class.svg, w06b-whole-part-is-a.svg, w06b-before-after.svg, w06b-class-vs-erd.svg and w06b-pulse-class-model.svg
- Screen-record the class-fixer widget: select two markers, read the explanation, apply one fix, then use Show fixed version and Reset
- Build the running Pulse Fitness whiteboard that grows across the lecture: the CRC cards, the Studio and Equipment diamond, the StaffMember hierarchy and the PersonalTrainingSession fragment
- Animated CRC walkthrough: four people icons with cards and a moving token, used in the walkthrough and worked example scenes
- Animated mapping from class diagram to tables for the entity-relationship comparison
- B-roll or illustrations: index cards on a table, a team role-playing a walkthrough, a developer reading a class diagram, a retired treadmill with a repair binder
- Pulse use case text cards for Check In at Front Desk and Schedule a Personal Training Session

## CHAPTER LIST
- 00:00 Cold open: Two lines, one booking
- 01:12 What you will be able to do
- 02:14 CRC cards and the walkthrough
- 08:14 Aggregation and composition
- 14:12 Pause and try: three pairs, three symbols
- 17:33 Generalization
- 23:30 The catalogue of seven defects
- 31:54 Class diagram versus database diagram
- 36:44 Pause and try: spot the stray keys
- 39:52 Checking the diagram against the use cases
- 45:44 Pulse Fitness worked example: from a walkthrough to a checked class fragment
- 52:37 Common mistakes
- 55:37 Summary and what comes next

