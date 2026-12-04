# Week 05 · Lecture B script: Business modelling and UML: object-oriented ideas and use-case diagrams

STATUS: deck-based
WORDS: 7915
RUNTIME: 58:35

## SEGMENT 1 [cold-open]: Arrows that mean nothing
### Scene 1  ·  00:00 to 01:10  ·  70 sec  ·  ~168 words
VISUAL: [slide] Title card "Business modelling and UML", then a photo placeholder of a whiteboard covered in boxes and arrows, with three question marks floating over the arrows.
MOTION: Title builds in on "Business modelling"; the whiteboard fades in on "Monday morning"; the question marks pop in on "three different answers".
AVATAR: Full-screen presenter for the opening, then picture-in-picture bottom-right. Warm, a little wry.
CAPTION NOTES: Spell "Pulse Fitness" exactly. Expand UML as "Unified Modeling Language" on first use. Spell "include" and "extend" as plain words.
NARRATION: Picture the whiteboard in a Pulse Fitness studio manager's office on a Monday morning. Somebody has tried to draw how the new system should work. There are boxes, there are arrows pointing in every direction, there is a stick figure with a very worried face, and in the corner a note that says, ask the vendor. Nobody in the room can say what the arrows mean. Does an arrow mean sends data to? Or happens after? Or depends on? Three people give three different answers, and by lunchtime the whiteboard has been wiped. That is what a diagram looks like when nobody shares a language. Today you learn the shared language. We start with why analysts build models at all, and we meet the Unified Modeling Language, which gives every symbol one agreed meaning. We borrow four ideas from object-oriented thinking. Then we spend the second half on the use-case diagram: actors, goals, and the three relationships students mix up more than any others, include, extend and generalization.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:10 to 02:09  ·  60 sec  ·  ~144 words
VISUAL: [slide] Five numbered objectives appear one at a time on a clean card, with an Assignment 3 badge in the corner.
MOTION: Each objective builds in on its number; the badge appears on "assignment three".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Spell "encapsulation", "polymorphism" and "generalization" carefully. Say "use case" as two words.
NARRATION: By the end of this lecture you should be able to do five things. First, explain why analysts build models, and keep two easily confused distinctions apart: structural versus behavioral, and black box versus white box. Second, match each of the five business models to the diagram that draws it. Third, define encapsulation, abstraction, inheritance and polymorphism with a Pulse Fitness example of each. Fourth, read and draw a use-case diagram, with every arrow pointing the right way. Fifth, use a five-step method to build one for a real area of the business, and check your result against the best practices. Assignment three, the use-case model, is assigned this week, and everything in this lecture goes straight into it. The include versus extend decision in particular is where marks are won and lost, so we will practice it with an interactive tool later on.
TRANSITION: Cut.

## SEGMENT 3 [content]: Why we model
### Scene 3  ·  02:09 to 03:19  ·  70 sec  ·  ~168 words
VISUAL: [side-by-side] A realistic street map of the Pulse Fitness metro area on the left, with trees, houses and every street; a clean map of four studios and the main roads on the right.
MOTION: The cluttered map fades on "every tree"; the clean map highlights the four studios on "four studios and the roads between them"; a label "purpose" appears on "one purpose".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell the four studios: Riverside, Uptown, Harbor, Eastgate.
NARRATION: Let's begin with the word model. A model is a deliberate simplification of something real, built so that we can understand it, predict what it will do, or explain it to someone else. Think of two maps of the area around the Pulse Fitness studios. One shows every tree, every house and every garden hose. The other shows the four studios, Riverside, Uptown, Harbor and Eastgate, and the roads between them. The second map is the better model, and it is better precisely because it leaves things out. Every useful model emphasizes the details that matter for one purpose and omits the rest. That also explains why no model is ever the same as reality. A model that matched reality perfectly would be as hard to read as reality. So when someone says your diagram is missing something, the right question is, missing from what purpose? The map for a delivery driver and the map for a hiker are both correct, and they are not the same map.
TRANSITION: Dissolve.

### Scene 4  ·  03:19 to 04:23  ·  65 sec  ·  ~156 words
VISUAL: [slide] Four cards in a row: Understand, Predict, Communicate, Correct early. Each card has a Pulse Fitness line under it.
MOTION: Cards slide in one at a time on "understanding", "prediction", "communication" and "early correction".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "fifth studio" and "Northside" exactly.
NARRATION: Why do analysts bother? There are four good reasons. The first is understanding. You cannot draw a waitlist until you decide whether a waitlisted member holds a seat. The act of drawing forces the decision. The second is prediction. A model lets you ask, what if? What if Pulse Fitness opens a fifth studio, Northside, in ten months? What if the owner wants top-plan members to jump the waitlist? You can explore those questions on paper, long before anything is built. The third is communication. A diagram is a shared reference. The sponsor, the front desk and the developers can all point at the same shape and say, that one. And the fourth is early correction. Changing a drawing takes minutes, and changing finished software takes far longer. So every misunderstanding that surfaces while the system is still lines on a page is a bargain. The same misunderstanding discovered after launch is a very expensive lesson.
TRANSITION: Push.

### Scene 5  ·  04:23 to 05:31  ·  67 sec  ·  ~163 words
VISUAL: [whiteboard] A Pulse Fitness whiteboard starts. Two speech bubbles from the sponsor and the front desk appear, then a rough sketch of Member, Booking and Waitlist as boxes.
MOTION: The first bubble appears on "a member books a class"; the second on "a member can be on the waitlist"; the sketch draws in on "forces the question".
AVATAR: Picture-in-picture bottom-right, curious.
CAPTION NOTES: Spell "waitlist" as one word. This whiteboard keeps growing through the lecture.
NARRATION: Here is how a model catches a disagreement. Suppose the sponsor says, a member books a class. The front desk says, a member can be on the waitlist for a class. Both sentences sound fine, and the two speakers think they agree. Now try to draw them. Is a waitlist spot a different thing from a booking, or is it the same thing in a different state? Does a booking belong to exactly one member? Does a waitlisted member count against the capacity of twenty? Each question forces a box, a line or a number onto the page. And once it is on the page, two stakeholders can look at it and say, no, that is not what I meant. The Pulse Fitness answer, by the way, comes from the case packet and the booking life cycle: one thing, a Booking, that moves through states, and Waitlisted is one of them. Notice how a sentence hid the question and a diagram exposed it.
TRANSITION: Cut.

### Scene 6  ·  05:31 to 06:39  ·  68 sec  ·  ~165 words
VISUAL: [side-by-side] Two panels: a value-flow sketch labeled "business model, the strategy" and a sketch of boxes and arrows labeled "business modelling, the drawing".
MOTION: The left panel builds on "how an organization earns its keep"; the right panel builds on "precisely enough for developers"; a divider line draws on "different questions".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "business modelling" with two l letters, as in the course.
NARRATION: A quick note on vocabulary, because the phrase business model gets used for two different things. In strategy, a business model explains how an organization earns its keep, by creating value, delivering it and capturing a return. Who are the customers, what do we sell, where does the money come from. Should Pulse Fitness charge a monthly fee or sell drop-in passes? That is a strategy question, and it belongs to the owner. In this course, business modelling means something narrower. It means drawing how a business actually works, its things, its functions, its processes and its life cycles, precisely enough for developers to build software that fits. What happens between a member pressing Book and a seat being confirmed? That is a modelling question, and it belongs to the analyst. We do the second kind. The reason is simple. A developer who does not understand the business will build the wrong thing quickly, so the analyst models the business before anyone models the software.
TRANSITION: Push.

### Scene 7  ·  06:39 to 07:46  ·  67 sec  ·  ~163 words
VISUAL: [chart] A two-by-two grid with rows Structural and Behavioral, columns Black box and White box. Four cells fill in: context sketch, class diagram, use-case diagram, activity sequence and state machine.
MOTION: Rows appear on "structural" and "behavioral"; columns appear on "black box" and "white box"; the use-case cell glows on "behavioral and black box".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "black box" and "white box" as two words each. Say "structural" and "behavioral" slowly.
NARRATION: Now a trap that catches many students. You will see the words structural, behavioral, black box and white box in a single breath, and it is tempting to treat them as one list. They are two separate questions. The first question is about content. Does the model show what something is made of, or what happens over time? Structural versus behavioral. The second question is about viewpoint. Does the model describe the system only from outside, by what it does for others, or does it show what is inside and how the parts work together? Black box versus white box. Put them on a grid and the four cells fill in. A class diagram is structural and white box. A use-case diagram is behavioral and black box, because it is about doing and says nothing about how. A sequence diagram is behavioral and white box. The external view takes the role of a customer. The internal view looks inside at employees and tools.
TRANSITION: Dissolve.

### Scene 8  ·  07:46 to 08:08  ·  22 sec  ·  ~53 words
VISUAL: [slide] Recap card with four lines: A model simplifies for a purpose. Four reasons. Two meanings of business model. Two separate distinctions.
MOTION: Lines build on "simplifies", "four reasons" and "two distinctions".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling "behavioral".
ROLE: recap
NARRATION: Quick recap. A model is a simplification built for one purpose. We model to understand, predict, communicate and correct early. Business modelling here means drawing how a business works, not choosing its strategy. And remember two separate questions: structural or behavioral, and black box or white box. They are not the same list.
TRANSITION: Cut.

## SEGMENT 4 [content]: UML, views and the five business models
### Scene 9  ·  08:08 to 09:17  ·  69 sec  ·  ~166 words
VISUAL: [slide] A card reading "Unified Modeling Language" with a small badge "maintained by the Object Management Group", and a row of symbols: a stick figure, an ellipse, a hollow triangle.
MOTION: The title builds on "Unified Modeling Language"; the badge slides in on "Object Management Group"; the symbols appear on "agreed meanings".
AVATAR: Full-screen presenter for the first sentence, then picture-in-picture.
CAPTION NOTES: Say "U M L" or "UML" consistently. Expand OMG as "Object Management Group" on first use.
NARRATION: The Unified Modeling Language, usually called UML, is a standard set of diagram types and symbols. It is maintained by the Object Management Group, an industry body that promotes open standards, and its purpose is simple. It lets an analyst in one company draw a diagram that an engineer in another company can read without a legend. That works because UML is a language in the real sense. Its symbols have agreed meanings. A hollow triangle always means generalization. A dashed arrow labeled with a word in guillemets, those little double angle brackets, always means a dependency of a named kind. It lets you describe a system with words and pictures together. One caution. UML is a notation, not a method. It does not tell you what to do first, it does not tell you how many diagrams a project needs, and it does not choose the right diagram for you. That choice stays with the analyst, and it is the main subject of this segment.
TRANSITION: Dissolve.

### Scene 10  ·  09:17 to 10:24  ·  67 sec  ·  ~161 words
VISUAL: [side-by-side] Two columns of diagram names: Structure diagrams with class, package, component and deployment; Behavior diagrams with use case, activity, state machine and interaction, with sequence nested under interaction.
MOTION: The left column builds on "what is there"; the right column builds on "what happens"; sequence slides under interaction on "the one this course uses".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "state machine" as two words.
NARRATION: UML does not give you one big picture of a business. It gives you a family of diagram types. The specification sorts them into two groups. Structure diagrams show what is there: the class diagram, and the package, component and deployment diagrams that group software and place it on hardware. Behavior diagrams show what happens: the use-case diagram, the activity diagram, the state machine diagram, and the interaction diagrams, of which the sequence diagram is the one we use. You may see slides that mention a third, deployment, view. In the specification, deployment diagrams sit with the structure diagrams, because they show the arrangement of hardware and software, so we will file them there. The reason for having so many diagram types is not complexity for its own sake. Each one gives a different view of the same business, and each view is best at one kind of question. A single diagram that tried to answer every question would be unreadable.
TRANSITION: Push.

### Scene 11  ·  10:24 to 11:32  ·  69 sec  ·  ~166 words
VISUAL: [diagram-build] One Booking box in the center. Three arrows lead to three small thumbnails: a class box, a state machine with Requested and Confirmed, and a sequence lifeline.
MOTION: The Booking box appears on "one Booking"; the three thumbnails draw in on "three views"; a link icon pulses on "must agree".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Booking" with a capital B when it is the class.
NARRATION: The word view deserves a moment. A Pulse Fitness Booking will appear in several diagrams. In a class diagram it is a box with attributes and operations. In a state machine it is a thing with a life, moving from Requested to Confirmed, or from Requested to Waitlisted. In a sequence diagram it is a participant that receives messages. These are not three Bookings. They are three views of one Booking. That has a practical consequence. If the state machine says a Booking can be Cancelled, the class diagram had better offer a way to cancel it, and a sequence diagram showing a cancellation had better send that message to the right object. Making sure the views agree is called fidelity, and you will practice it in Week seven. For now, hold on to the idea. When you change one diagram, ask which other views just became wrong. A set of diagrams that disagree with each other is worse than no diagrams, because people trust them.
TRANSITION: Dissolve.

### Scene 12  ·  11:32 to 12:41  ·  68 sec  ·  ~165 words
VISUAL: [timeline] A horizontal band labeled analysis then design. The same class diagram sketch appears twice, a rough one under analysis and a detailed one with data types under design.
MOTION: The band draws left to right on "analysis"; the rough sketch appears on "business things"; the detailed version replaces it on "operation signatures and data types".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "operation signatures" slowly.
NARRATION: UML diagrams appear in both the analysis phase and the design phase, and what changes is the level of detail. In analysis, diagrams describe the business and the requirements. What must the system do, what must it know, how does the work flow? In design, the same diagrams are refined into a detailed specification of a solution, with decisions about technology added. A class diagram starts in analysis as a sketch of business things, Member, Booking, ClassSession. By design it has operation signatures, data types and rules about visibility. You will sometimes hear a simplified rule, that use-case, activity and sequence diagrams belong to analysis and class, state and deployment diagrams belong to design. Do not take that literally. In this course we draw the class diagram during analysis, in Week six, and the state machine in Week seven, and then we refine both later. The better rule is that the notation stays the same, and the depth grows as the project moves toward code.
TRANSITION: Push.

### Scene 13  ·  12:41 to 13:52  ·  72 sec  ·  ~173 words
VISUAL: [diagram-build] The diagram w05b-uml-families.svg builds row by row: model, UML diagram, question, week.
MOTION: Rows appear on "business structure", "business functions" and "business processes"; the use-case row is highlighted on "this lecture".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell the five business models exactly: structure, functions, processes, object life cycle, information flows.
NARRATION: Most of this course draws five business models, and each has a home diagram. Business structure is drawn with the class diagram, and it answers, what does Pulse Fitness keep track of, and how many of each? Business functions are drawn with the use-case diagram. What can each role do with the system, seen from outside? That is this lecture. Business processes are drawn with the activity diagram: how does the work flow, step by step, and who does what? The life cycle of one business object is drawn with the state machine diagram. Which states can one Booking be in, and what moves it between them? And information flows are drawn with the sequence diagram. Which object sends which message, in what order? The question column is the part to memorize. If a stakeholder asks, can a Booking belong to two class sessions, you reach for a class diagram. If they ask what an equipment coordinator can do, you reach for a use-case diagram. The question picks the diagram, not the topic.
TRANSITION: Dissolve.

### Scene 14  ·  13:52 to 14:18  ·  26 sec  ·  ~62 words
VISUAL: [slide] Recap card: "One model, many views. Two groups of diagrams. Five business models. The question picks the diagram."
MOTION: Lines build on "many views", "two groups" and "five business models".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. UML is a notation, not a method, kept by the Object Management Group. It offers structure diagrams and behavior diagrams, each giving a view of one underlying model, and the views must agree. Analysis and design use the same notation at different depth. Five business models each have a home diagram, and the question being asked is what picks the diagram.
TRANSITION: Cut.

## SEGMENT 5 [pause]: Pause and try: which diagram answers which question
### Scene 15  ·  14:18 to 16:43  ·  145 sec  ·  ~60 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] Three Pulse Fitness questions on a card with a countdown timer. The five diagram names are listed along the bottom.
MOTION: Questions appear one at a time on "first question", "second question" and "third question"; the timer starts on "pause the video".
AVATAR: Picture-in-picture bottom-right, then hidden during the countdown.
CAPTION NOTES: Keep the three questions word for word on screen.
PAUSE: 120
QUESTION: Which UML diagram answers each question? One: Can one Booking belong to two class sessions? Two: After a member cancels, which object is told first, and what does it do next? Three: What can an Equipment Coordinator do with the booking and membership system?
REVEAL: One: class diagram, because it is a counting rule about structure. Two: sequence diagram, because it is about messages between objects in order. Three: use-case diagram, because it lists what a role can do, seen from outside.
NARRATION: Pause the video and try this. Three questions are on the screen, and each one is the sort of thing a stakeholder might ask. Choose the diagram that answers each one, and say why the tempting alternative would fail. You have about two minutes. When the timer ends, the answers appear, and in the next segment I explain the reasoning.
TRANSITION: Cut.

## SEGMENT 6 [content]: Object-oriented thinking
### Scene 16  ·  16:43 to 17:50  ·  67 sec  ·  ~163 words
VISUAL: [side-by-side] The three pause questions on the left with their answers on the right: class diagram, sequence diagram, use-case diagram. A red cross over "activity diagram" for the second one.
MOTION: Each answer appears on "class diagram", "sequence diagram" and "use-case diagram"; the red cross draws on "tempting alternative".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "cancelled" with two l letters for the booking state.
NARRATION: Here are the answers. The first question, can one Booking belong to two class sessions, is a counting rule that holds in every situation. That is structure, so it is a class diagram, and you read multiplicity at both ends. The tempting wrong answer is a use-case diagram, because bookings sound like something a member does. But a use-case diagram names goals, not data. The second question asks which object is told first, and what it does next. That is a conversation between objects in time order, so it is a sequence diagram. An activity diagram would show the steps, but it has no way of saying which object receives which message. The third question is about what a role can do, seen from outside. That is the use-case diagram, which is where we are going. But first we need the vocabulary of objects, because UML is an object-oriented notation, and every diagram after this one assumes you know what an object is.
TRANSITION: Dissolve.

### Scene 17  ·  17:50 to 18:56  ·  66 sec  ·  ~160 words
VISUAL: [slide] A definition card for object-oriented methodology. Beside it, an object box for one booking holding data and operations, and a class named Booking as the blueprint.
MOTION: The object box builds on "bundles data with behavior"; the class blueprint slides in on "describes what all objects of one kind share"; three benefit tags appear on "reuse, scale and fit".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "object-oriented" with the hyphen. Say "attributes" and "operations".
NARRATION: Object-oriented methodology is a way of developing systems that models them as collections of interacting objects. An object is a self-contained unit that bundles data, which we call attributes, with the behavior that works on that data, which we call operations. A class describes what all objects of one kind have in common. The Tuesday evening cycling session at Riverside is an object. ClassSession is the class. The usual claimed benefits are reuse, scalability and a close fit with the real world. If the business talks about members and bookings, the software has Member and Booking objects, so a change in the business lands in an obvious place in the software. One clarification, because slides sometimes blur it. Object-oriented is an approach to analysis and design. It is not a programming language. Languages support it to different degrees, and next lecture we develop objects and classes in detail. For today, we need four ideas, and the first one is encapsulation.
TRANSITION: Push.

### Scene 18  ·  18:56 to 20:02  ·  65 sec  ·  ~158 words
VISUAL: [diagram-build] The Booking class box from w05b-oo-ideas.svg: a private status, public operations confirm, cancel and checkIn. A red arrow from outside tries to write directly to status and bounces off.
MOTION: The class box builds on "private status"; the red arrow bounces on "write the status directly"; a lock icon appears on "enforce those rules".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "checkIn" as "check in". Spell "encapsulation".
NARRATION: Encapsulation means an object keeps its data and the operations that touch it in one unit, and protects the data. Take the Pulse Fitness Booking. Its status is private. The only way to change it is through its operations: confirm, waitlist, cancel and check in. This is more than tidiness. The booking life cycle says a Cancelled booking has no way out, and that check-in is only allowed from Confirmed. Because every change passes through an operation, the Booking can enforce those rules every single time. If any code anywhere could write the word CheckedIn straight into the status field, the rule would only be a hope. In UML, the protection is shown with visibility marks. A minus sign means private, a plus sign means public. So a Booking class shows a minus status and plus operations. Remember that picture. When a reviewer asks how you know a cancelled booking cannot be checked in, encapsulation is your answer.
TRANSITION: Cut.

### Scene 19  ·  20:02 to 21:06  ·  65 sec  ·  ~156 words
VISUAL: [diagram-build] An outer box "What the associate sees: checkIn" and a dashed inner box "Hidden: capacity check, status rules, reminder message". Then a Staff hierarchy appears: StaffMember with Instructor and PersonalTrainer below.
MOTION: The outer box appears on "one operation"; the dashed box fills on "stays hidden"; the hierarchy draws on "is a StaffMember".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "StaffMember", "Instructor" and "PersonalTrainer" as class names.
NARRATION: Abstraction is the partner of encapsulation, and the two are easy to blur. Abstraction is about what to show. A front-desk associate calls check in and gets a result. She never sees the capacity check, the status rules or the reminder message that happen behind it. That hiding makes the object easy to use, and it leaves the inside free to change. Encapsulation is the mechanism that keeps the inside from leaking out. Abstraction is the decision about what the outside should look like. Third is inheritance. In the Pulse Fitness class model, StaffMember is the superclass. It carries the shared data, such as a name and contact details. Instructor adds certifications, and PersonalTrainer adds an hourly rate. Shared features are written once, in the superclass. The test is simple: an Instructor is a StaffMember. If that sentence sounds wrong for your classes, inheritance is the wrong tool, even if it would save you some typing.
TRANSITION: Dissolve.

### Scene 20  ·  21:06 to 22:14  ·  68 sec  ·  ~164 words
VISUAL: [flow-animation] A front desk screen sends a cancel message that splits into two arrows: one to a Booking, which frees a seat; one to a PersonalTrainingSession, which frees a trainer slot.
MOTION: The message leaves the screen on "same message"; the arrows split on "two kinds of object"; each response bubble appears on "frees a seat" and "releases the trainer's time slot".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "PersonalTrainingSession" as one class name. Say "cancel" as the message.
NARRATION: The fourth idea is polymorphism, and the word means many forms. It says that different objects can answer the same message in their own way. In the Pulse Fitness system, both a Booking and a PersonalTrainingSession can receive the message cancel. A front-desk screen sends exactly the same message either way. A Booking responds by freeing a seat, and then giving the next waitlisted member a chance. A PersonalTrainingSession responds by releasing the trainer's time slot. The sender does not need to know which kind of object it is talking to. That is what makes systems flexible. When Pulse Fitness adds a new kind of session later, the screen that sends cancel does not need to change. A practical note for later. In statically typed languages, polymorphism is usually expressed through a shared superclass or interface, and a design adds that when it is needed. The analysis model does not have to draw it. What matters now is the idea, one message, many responses.
TRANSITION: Push.

### Scene 21  ·  22:14 to 23:19  ·  65 sec  ·  ~158 words
VISUAL: [side-by-side] Three code panels showing the same cancellation in object-oriented, procedural and functional pseudocode, with a small table of strengths and costs below.
MOTION: The object-oriented panel highlights on "booking dot cancel"; the procedural panel highlights on "shared records"; the functional panel highlights on "new values".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "pseudocode". Spell "procedural" and "functional".
NARRATION: You will hear object-oriented thinking compared with procedural and functional styles, and the comparison helps. Here is one task, cancelling a Confirmed booking before class starts, written three ways. In the object-oriented style, you tell the booking to cancel itself, and the object knows its own rules. In the procedural style, a routine receives records, checks that the status is Confirmed and the start is in the future, changes the status, lowers the seat count, and promotes the waitlist. Any routine with access can change those records, which is simple at small scale and risky at large scale. In the functional style, a function returns a new booking and a new session, and nothing is changed in place, which makes it predictable and easy to test. These are tendencies, not verdicts. Many languages mix styles, and Python, JavaScript and Scala all do. The useful point is that UML assumes objects that hold data, offer operations and send messages.
TRANSITION: Dissolve.

### Scene 22  ·  23:19 to 23:42  ·  23 sec  ·  ~55 words
VISUAL: [slide] Recap card: "Object: data plus operations. Class: the blueprint. Encapsulation protects. Abstraction shows less. Inheritance is is-a. Polymorphism: one message, many responses."
MOTION: Lines build on "protects", "shows less" and "many responses".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Objects bundle attributes and operations, and a class is the blueprint. Encapsulation protects the data behind operations. Abstraction decides what the outside shows. Inheritance lets a subclass reuse a superclass, and must pass the is-a test. Polymorphism lets one message get different responses from different objects. Object-oriented, procedural and functional are tendencies, not verdicts.
TRANSITION: Cut.

## SEGMENT 7 [content]: Use cases, actors and the system boundary
### Scene 23  ·  23:42 to 24:51  ·  69 sec  ·  ~166 words
VISUAL: [slide] Definition card for a use case, with the words "goal", "actor" and "observable result" highlighted, and a small tag "Book a Class".
MOTION: The definition builds on "a goal that an actor"; the three key words highlight on "goal", "actor" and "result of value".
AVATAR: Full-screen presenter for the first sentence, then picture-in-picture.
CAPTION NOTES: Spell "use case" as two words and "use-case diagram" with a hyphen.
NARRATION: Now to the main event. A use case is a goal that an actor can achieve with the system, described as a set of actions that produces an observable result of value to that actor, or to another stakeholder. Book a Class is a use case. When it ends, the member has a seat or a place on the waitlist, and that result matters to her. A use-case diagram is the overview. It shows who uses the system, what goals they can pursue, and how those goals relate. It does not describe procedures. The step by step detail lives in a use-case description, with a trigger, preconditions, a main flow and alternate flows, and the diagram is the map that tells you which descriptions you owe. This is the behavioral, black box view at work. The diagram says that a front-desk associate can check a member in. It says nothing about databases, screens or code. That restraint is what makes the diagram useful to a sponsor.
TRANSITION: Dissolve.

### Scene 24  ·  24:51 to 25:58  ·  67 sec  ·  ~161 words
VISUAL: [diagram-build] The diagram w05b-uc-notation.svg builds in the order of its numbered badges: actor, use case, boundary, association, include, extend, generalization.
MOTION: Each badge appears on "actor", "use case", "system boundary" and "association"; the dashed arrows draw on "include" and "extend"; the triangle draws on "generalization".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "guillemets" once if needed, but the on-screen labels read include and extend.
NARRATION: Let's tour the notation, using the fragment on screen. An actor is a stick figure outside the boundary. A use case is an ellipse inside the boundary, named with a verb phrase. The system boundary is the rectangle labeled with the system name, here PBMS, which stands for the Pulse Booking and Membership System. A plain solid line between an actor and a use case is an association, and it means the actor takes part in that use case. A dashed arrow labeled include runs from a base use case to the use case it always uses. A dashed arrow labeled extend runs from an optional use case to the base it adds to. And a solid line ending in a hollow triangle is generalization, pointing at the more general element. Seven symbols is the whole language. The skill is not the drawing, it is knowing which relationship the facts justify, and we will spend the next segment on exactly that.
TRANSITION: Push.

### Scene 25  ·  25:58 to 27:06  ·  69 sec  ·  ~166 words
VISUAL: [side-by-side] Left: three roles played by one person, a part-time instructor who also books a class, with two hats. Right: the supporting Payment Gateway outside the boundary, connected to Purchase Membership.
MOTION: Two hats appear on "acting as an Instructor" and "acting as a Member"; the gateway appears on "supporting actor".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell the Pulse Fitness actors: Member, Front-Desk Associate, Instructor, Studio Manager, Equipment Coordinator, Payment Gateway.
NARRATION: An actor is a role, not a person and not a job title. A part-time Pulse Fitness instructor who takes another instructor's class is acting as an Instructor when she teaches and as a Member when she books. Two people can play the same role and one person can play two. Actors are not always people. An outside system that the system calls on, or that calls it, is an actor too. We also sort actors into two kinds. A primary actor starts a use case to reach a goal of their own. For Pulse Fitness these are the Member, the Front-Desk Associate, the Instructor, the Studio Manager and the Equipment Coordinator. A supporting actor helps the system finish a use case. The Payment Gateway is the example. PBMS calls it to take a payment, because Pulse Fitness has chosen to keep its existing payment relationship rather than rebuild card processing. So the gateway sits outside the boundary, connected to the use cases that need it.
TRANSITION: Dissolve.

### Scene 26  ·  27:06 to 28:11  ·  65 sec  ·  ~157 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard returns with a rectangle labeled PBMS. In scope items inside: membership, booking, check-in, equipment, reporting. Out of scope outside: card processing, loyalty points, public website.
MOTION: The rectangle draws on "the boundary is a decision"; in-scope items appear on "built"; out-of-scope items drop outside on "out of scope".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "loyalty points program" and "public marketing website" as in the case packet.
NARRATION: The system boundary looks like a plain rectangle, but drawing it is a decision, and a good one is made from the scope statement. The Pulse Fitness case packet is clear. Inside the system are membership management, class scheduling and booking, the front-desk check-in console, equipment tracking and reporting. Outside the system are payment card processing, a public marketing website, a loyalty points program and support for franchises. So no use case inside the PBMS rectangle describes redeeming loyalty points. If a stakeholder asks for one, you do not quietly draw it. You note it as a future enhancement, because it is outside the boundary the sponsor approved. The same logic explains the Payment Gateway. The processing of the card is outside, and what is inside is the use case that hands the payment to the gateway. Every ellipse inside the boundary is something the team must build, so the boundary is also a statement about cost.
TRANSITION: Cut.

### Scene 27  ·  28:11 to 29:19  ·  67 sec  ·  ~163 words
VISUAL: [side-by-side] Three candidate ellipses with verdicts: "Click the Book button" fails a step test; "Manage Memberships" fails a sitting test; "Book a Class" passes all three tests.
MOTION: The first two ellipses cross out on "a step, not a goal" and "four different goals"; the third gets a check on "one actor, one sitting, one result".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell the candidates exactly. Say "verb phrase".
NARRATION: Naming and sizing are where most first drafts go wrong. A good use case name is a verb and an object, written from the actor's point of view: Book a Class, Cancel a Booking, Log an Equipment Issue. For size, apply three tests. Does one actor start it? Can it be completed in one sitting? Does it end with a result the actor values? Click the Book button fails the third test. It is a step inside a flow, not a goal anyone values for its own sake. Manage Memberships fails the second. Purchasing, renewing, freezing and cancelling a membership are four different goals, with different preconditions and different results. A freeze keeps the membership alive and a cancellation ends it, so lumping them together hides a real difference. That is why Assignment three asks for them separately. Book a Class passes all three tests. If you are unsure, ask the actor, what do you want to have done when you walk away?
TRANSITION: Dissolve.

### Scene 28  ·  29:19 to 29:46  ·  28 sec  ·  ~67 words
VISUAL: [slide] Recap card: "A use case is a goal. An actor is a role. The boundary is a scope decision. Name with a verb phrase. Test the size."
MOTION: Lines build on "goal", "role" and "scope decision".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. A use case is a goal with an observable result. A use-case diagram is the black box overview, and the detail lives in descriptions. Actors are roles, primary or supporting, and they sit outside the boundary. The boundary is a scope decision taken from the case. Name use cases with a verb phrase and test their size with one actor, one sitting and one valued result.
TRANSITION: Cut.

## SEGMENT 8 [content]: Include, extend and generalization
### Scene 29  ·  29:46 to 30:52  ·  65 sec  ·  ~158 words
VISUAL: [diagram-build] Book a Class and Schedule a Personal Training Session each have a dashed arrow to a shared ellipse, Verify Active Membership.
MOTION: Both base ellipses appear on "two use cases"; the shared ellipse slides in on "pulled out into its own use case"; both arrows draw on "includes it".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Schedule a Personal Training Session" in full. Say "include" as the relationship name.
NARRATION: Let's start with include. When several use cases share the same required step, you pull that step out into its own use case, and each of them includes it. At Pulse Fitness, Book a Class and Schedule a Personal Training Session both begin the same way. Before anything else, the system verifies that the member's membership is active. It is required every time, and it is the same in both places. So it becomes its own use case, Verify Active Membership, and both base use cases include it. There are two benefits. First, the base use case is complete only with the included step, which is how you know it is an include. Second, the rule lives in one place. Suppose Pulse Fitness decides that a lapsed member gets a one week grace period. You change one use case, not two. The arrow runs from the base to the included use case, because the base depends on it.
TRANSITION: Dissolve.

### Scene 30  ·  30:52 to 31:51  ·  60 sec  ·  ~144 words
VISUAL: [diagram-build] Book a Class with a dashed arrow coming in from Join Waitlist, labeled extend. A note shows "extension point: class is full" and a condition in brackets.
MOTION: The base ellipse appears on "complete without it"; the arrow draws from Join Waitlist on "added only when"; the note appears on "extension point".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "extension point" and "Join Waitlist". Say "square brackets" for the condition.
NARRATION: Extend is the opposite shape. Some behavior applies only in certain situations. The base use case is complete without it, and the extra behavior attaches at a named place, the extension point, when a condition is true. Join Waitlist extends Book a Class at the extension point class is full. If the class has seats, the booking is confirmed, and the waitlist never appears. The arrow runs from the extending use case to the base, because the extension is the one that depends on the base, and the base does not know about it. The condition is written beside the arrow in square brackets. The same pattern appears in equipment. Update Equipment Status extends Log an Equipment Issue, at the point where the coordinator confirms severity. Most logged issues, a scuffed grip, a squeaky pedal, need no status change, so that behavior is conditional.
TRANSITION: Push.

### Scene 31  ·  31:51 to 33:02  ·  71 sec  ·  ~171 words
VISUAL: [side-by-side] A table with two columns, Include and Extend, and rows: When does it happen, Is the base complete without it, Arrow points to, Delete test.
MOTION: Rows build on "when", "complete", "arrow" and "delete test"; the last row glows on "the delete test".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "delete test" as the name of the check.
NARRATION: Here are the two relationships side by side. When does it happen? Include, every time the base runs. Extend, only if a condition holds at the extension point. Is the base complete without it? For include, no, it has a hole. For extend, yes, it stands alone. Which way does the arrow point? Include points to the included use case. Extend points to the base. If you struggle with directions, say the sentence out loud. Book a Class includes Verify Active Membership. The arrow follows the sentence. Join Waitlist extends Book a Class. The arrow follows that sentence too. And then there is the fastest check of all, the delete test. Imagine deleting the candidate use case. If the base is left with a missing step, it was an include. If the base is fine and has merely lost an option, it was an extend. And if deleting it changes nothing about the base, because the two were never part of one flow, you should not draw a line at all.
TRANSITION: Cut.

### Scene 32  ·  33:02 to 34:07  ·  65 sec  ·  ~158 words
VISUAL: [diagram-build] The repair diagram w05b-uc-repair.svg. The left panel, with red ellipses, builds first. Then the right panel in green.
MOTION: The red ellipses appear on "happens next"; a red cross draws on "every booking would join the waitlist"; the green panel builds on "repaired".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Check In at Front Desk". Say "sequence" for the mistake.
NARRATION: That last case is the most common error in all of use-case modelling, so let's see it. On the left is a typical first draft. Book a Class includes Check In at Front Desk, because checking in comes next. It also includes Click the Book button, because the member clicks it, and it includes Join Waitlist, because a full class leads to the waitlist. Every one of those arrows means happens next, or happens sometimes, and neither include nor extend means that. Checking in is a separate goal of the front-desk associate, so it gets its own association. Clicking is a step, so it moves into the main flow of the description. And Join Waitlist as an include would put every booking on the waitlist, even when seats are open. On the right is the repair. Verify Active Membership is included, Join Waitlist extends, and Check In stands on its own. Order in time is not a relationship.
TRANSITION: Dissolve.

### Scene 33  ·  34:07 to 35:16  ·  68 sec  ·  ~165 words
VISUAL: [screen-recording] Screen recording of the include-extend widget: a behavior selected from the menu, the three drawing buttons, the diagram redrawing, the Run button and the output line.
MOTION: The menu opens on "pick a behavior"; the diagram redraws on "draw it as include"; the trace list fills on "run the base use case".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Name the widget "include-extend". Say "delete test" and "variation".
NARRATION: Now try it yourself with the include-extend tool on the lecture page. It shows six Pulse Fitness behaviors, one at a time. Pick how to draw it, include, extend, or neither, and watch the diagram redraw with the correct arrow direction and label. Then press run the base use case. There is a variation checkbox, and you run the base twice, once with the variation true and once with it false. If you draw Join Waitlist as an include, the trace shows the waitlist running on a booking where seats were open, and the tool tells you that was wrong. If you draw Verify Active Membership as an extend, the trace shows the check skipped when the condition is false, and a lapsed member books a class. Press apply the delete test to see which reading the facts support, then check your answer. The last two behaviors are traps, one is a separate goal and one is only a step, so look out for them.
TRANSITION: Push.

### Scene 34  ·  35:16 to 36:20  ·  65 sec  ·  ~156 words
VISUAL: [diagram-build] The diagram w05b-uc-desk.svg: Instructor with View Class Roster, and Personal Trainer drawn below with a hollow triangle pointing up to Instructor. A second sketch shows StaffMember in the class model with two subclasses.
MOTION: The trainer arrow draws on "can do everything"; the second sketch fades in on "the class model"; a question mark appears on "is-a test".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "generalization". Say "is-a test".
NARRATION: The last relationship is generalization. It says a specialized element is a kind of the more general one. Between actors, it means the specialized actor can do everything the general actor can, and more. The Assignment three model shows the Personal Trainer as a specialization of the Instructor. Anything an Instructor does, such as viewing a class roster, a trainer can also do, and the trainer has goals of her own, such as scheduling a personal training session. Now a puzzle. The Pulse Fitness class model draws Instructor and PersonalTrainer as two siblings under StaffMember. Is that a contradiction? No, because the models answer different questions. The class model says what the two staff records have in common. The actor generalization says whose goals include whose. Apply the is-a test to the goals. If trainers should not see group class rosters, the generalization is wrong, and you would give both actors a shared staff parent instead.
TRANSITION: Dissolve.

### Scene 35  ·  36:20 to 36:43  ·  23 sec  ·  ~56 words
VISUAL: [slide] Recap card: "Include: mandatory, shared, arrow to the included. Extend: conditional, base is complete, arrow to the base. Generalization: is-a. None means happens next."
MOTION: Lines build on "mandatory", "conditional" and "happens next".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Include means mandatory and shared, and the arrow points to the included use case. Extend means optional or conditional, the base is complete without it, and the arrow points to the base. Generalization means is-a, between actors or between use cases. Use the delete test, and never use include or extend to mean happens next.
TRANSITION: Cut.

## SEGMENT 9 [pause]: Pause and try: include, extend or neither
### Scene 36  ·  36:43 to 39:07  ·  144 sec  ·  ~58 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] Three Pulse Fitness behaviors on a card with a countdown timer, each next to its base use case.
MOTION: Behaviors appear one at a time on "first", "second" and "third"; the timer starts on "pause the video".
AVATAR: Picture-in-picture bottom-right, then hidden during the countdown.
CAPTION NOTES: Keep the three behaviors word for word on screen.
PAUSE: 120
QUESTION: Draw each as include, extend or neither. One: Verify Active Membership inside Book a Class. Two: Join Waitlist, offered when Book a Class finds the class full. Three: Cancel a Booking, which a member might do days after Book a Class.
REVEAL: One: include, because it is mandatory and shared. Two: extend at the extension point class is full, because it is conditional and the base is complete without it. Three: neither, because cancelling is a separate goal and later in time is not a relationship.
NARRATION: Pause the video and try this one. Three behaviors are on the screen, each beside a base use case. For each, decide whether it is an include, an extend, or neither, and say which test justifies your answer. Use the delete test if you get stuck. You have two minutes. The answers come up when the timer ends.
TRANSITION: Cut.

## SEGMENT 10 [content]: Building the diagram: the five-step method and best practices
### Scene 37  ·  39:07 to 40:13  ·  65 sec  ·  ~158 words
VISUAL: [side-by-side] The three pause answers on the right, each beside the two ellipses it connects: a dashed include arrow, a dashed extend arrow, and no arrow at all.
MOTION: The include arrow draws on "include"; the extend arrow draws on "extend"; the gap between the last pair is highlighted on "no line at all".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "extension point". Say "neither" for the last answer.
NARRATION: Here are the answers. One, Verify Active Membership inside Book a Class, is an include. It is required every time, Schedule a Personal Training Session needs the same step, and the delete test breaks the base. Two, Join Waitlist is an extend at the extension point class is full. The class either has seats or it does not, and Book a Class is complete without the waitlist. Three, Cancel a Booking is neither. It is a goal in its own right, with a trigger of its own, usually days after booking, and it connects to the Member like any other use case. If your instinct said extend because cancelling comes later, that is the trap. Later in time is not a relationship. Now that you can tell the relationships apart, the practical question is how to get a whole diagram built without starting from a blank page. There is a method for that, and it has five steps.
TRANSITION: Dissolve.

### Scene 38  ·  40:13 to 41:16  ·  63 sec  ·  ~153 words
VISUAL: [slide] A five-row table with Step, Question and Pulse Fitness output. Rows one to three fill in first.
MOTION: Rows build on "describe the system", "identify actors" and "define actor goals"; the goals row is highlighted on "your list of use cases".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell the actors again: Member, Front-Desk Associate, Instructor, Personal Trainer, Studio Manager, Equipment Coordinator.
NARRATION: The five steps. Step one, describe the system. Write a short paragraph on what it is for and where its edge is. For Pulse Fitness, PBMS replaces ClassSpot, FitBill and the equipment binder, covers membership, booking, check-in, equipment and reporting, and leaves card processing and loyalty points out. Step two, identify actors, both individuals and systems. Ask who uses the system, who supplies information to it, who maintains it, and which outside system it must talk to. Step three, define actor goals. For each actor, list what they want from the system, as verb phrases. A member wants to purchase, renew, freeze and cancel a membership, to book a class, and to cancel a booking. An equipment coordinator wants to log an issue. The result of step three is, in effect, your list of use cases. You can already draw the first version of the diagram, with ellipses, actors and plain association lines.
TRANSITION: Push.

### Scene 39  ·  41:16 to 42:22  ·  66 sec  ·  ~160 words
VISUAL: [flow-animation] Two scenarios for Book a Class appear as paths: seat free leads to Confirmed, class full leads to Waitlisted. A repeated step is circled in both paths and moves out to its own ellipse.
MOTION: The first path draws on "seat available"; the second on "class is full"; the repeated step circle appears on "repeated required step".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell the booking states: Requested, Confirmed, Waitlisted.
NARRATION: Step four is to create scenarios, and this is where include and extend are discovered. A scenario is a sequence of steps, with the valid path, the alternatives, and the what-ifs for when things go wrong. Take Book a Class. The main scenario has a seat available, so the booking is Confirmed. A second scenario has the class full, so the booking is Waitlisted. A third has a membership that has lapsed. A fourth has a class that has already started. Now read your scenarios side by side. When two scenarios, or two different use cases, repeat the same required step, you have found an include. When a scenario has a branch that exists only in one situation, you have found a candidate for extend. Notice how this lines up with the Booking life cycle. A Requested booking becomes Confirmed when seats are available, and Waitlisted when the class is full. That second branch is exactly what Join Waitlist extends.
TRANSITION: Dissolve.

### Scene 40  ·  42:22 to 43:27  ·  65 sec  ·  ~157 words
VISUAL: [slide] A use-case description card for Check In at Front Desk with fields Trigger, Preconditions and Postconditions highlighted. Rows four and five of the method table appear beside it.
MOTION: The card builds on "trigger"; the precondition field highlights on "a Confirmed booking exists for today"; the postcondition field highlights on "CheckedIn".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "preconditions" and "postconditions". Say "CheckedIn" as the state name.
NARRATION: Step five is to identify preconditions, triggers and postconditions. These turn a goal into something a developer can test. The trigger is the event that starts the use case. The precondition is what must already be true. The postcondition is what is true afterwards. For Check In at Front Desk at Pulse Fitness, the trigger is the member arriving at the desk. The precondition is that a Confirmed booking exists for a class today. The postcondition is that the Booking is CheckedIn. Each of those matches the Booking life cycle, which is not a coincidence. Use cases, class diagrams and state machines are views of one model, so the postcondition of a use case is usually a state change in a class. Steps four and five are where the written use-case descriptions come from, and Assignment three asks you to write five of them. The diagram is the table of contents, and the descriptions are the chapters.
TRANSITION: Push.

### Scene 41  ·  43:27 to 44:31  ·  64 sec  ·  ~154 words
VISUAL: [chart] A checklist of eight best practices appearing one at a time with a Pulse Fitness example beside each.
MOTION: Items build on "keep the detail low", "split by area" and "name things consistently"; the last item highlights on "iterate".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "best practices". Spell "consistently".
NARRATION: Eight habits separate a good diagram from a confusing one. Keep the detail low. A diagram that shows everything shows nothing, so put steps in descriptions and goals in the diagram. Split by area, and we will see that in a moment. Check every association by asking, does this actor really take part in this use case, and is any actor missing from one that needs it? Name things consistently, with the same word for the same actor everywhere and a verb phrase for every use case. Draw the boundary on purpose. Understand how the system behaves before you connect two use cases, because the relationship depends on triggers and conditions you may not have learned yet. Focus on functions and interactions, and leave screens, tables and technology to design. And iterate. Requirements change. When a stakeholder corrects you, the diagram should change in the same afternoon, or it becomes another document nobody trusts.
TRANSITION: Dissolve.

### Scene 42  ·  44:31 to 45:35  ·  64 sec  ·  ~154 words
VISUAL: [diagram-build] Four small diagrams appear as tiles: w05b-uc-booking.svg, w05b-uc-membership.svg, w05b-uc-equipment.svg and w05b-uc-desk.svg. The booking tile expands.
MOTION: Tiles appear on "four small diagrams"; the booking tile enlarges on "include and extend appear"; the membership tile flashes on "four separate goals".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell the diagram themes: booking, membership, equipment and reporting, front desk and floor.
NARRATION: Here is the gallery for Pulse Fitness. Rather than one crowded diagram, there are four small ones. The booking diagram holds Book a Class, Join Waitlist, Cancel a Booking and Schedule a Personal Training Session, with the shared Verify Active Membership. The membership diagram shows four separate goals, purchase, renew, freeze and cancel, with the Payment Gateway as a supporting actor outside the boundary. The equipment diagram shows the second conditional extension and the manager's utilization report. The front desk diagram shows check-in, the instructor roster, and the actor generalization. Two honest limits. The Assignment three model does not say which actor schedules a personal training session. The case packet says trainers book one to one sessions, so I associated the Personal Trainer. And it lists no use case for the Instructor, so I used View Class Roster. Neither is a rule from the case. They are modelling choices, and you should state yours.
TRANSITION: Dissolve.

### Scene 43  ·  45:35 to 45:59  ·  24 sec  ·  ~58 words
VISUAL: [slide] Recap card: "Five steps. Scenarios reveal include and extend. Descriptions come from steps four and five. Eight habits. Split by area."
MOTION: Lines build on "five steps", "scenarios reveal" and "split by area".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Describe the system, identify actors, define goals, create scenarios, and then identify triggers, preconditions and postconditions. Scenarios are where include and extend are found, and steps four and five produce the written descriptions. Keep the diagram low in detail, name things consistently, draw the boundary on purpose, split large systems by area, and revise as requirements change.
TRANSITION: Cut.

## SEGMENT 11 [example]: Pulse Fitness worked example: the booking area
### Scene 44  ·  45:59 to 46:59  ·  60 sec  ·  ~145 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard with the PBMS rectangle from earlier, now with a shaded sub-area labeled booking. A short description appears beneath it.
MOTION: The sub-area shades on "the booking area"; the description types in on "reserve and cancel class seats"; a red slash appears over "card processing" on "out of scope".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "ClassSpot" and "booking area". Say "one to one" for personal training.
NARRATION: Let's build the booking area from scratch, step by step. Step one, describe the system. The booking area of PBMS lets members reserve and cancel class seats, and lets personal trainers schedule one to one sessions. Real waitlists are in scope, because ClassSpot, the current tool, does not have them. Card processing is out of scope, since Pulse Fitness keeps its existing payment relationship. Notice what this paragraph already gives us. It names the users, it names the main goals, and it names what we will not draw. That is a boundary decision, and a sponsor can disagree with it before a single ellipse exists. Spending two minutes on this paragraph is one of the cheapest ways to avoid redrawing a diagram next week. If a stakeholder cannot agree with your description of the system, they will certainly not agree with your diagram of it.
TRANSITION: Dissolve.

### Scene 45  ·  46:59 to 48:03  ·  64 sec  ·  ~155 words
VISUAL: [whiteboard] Two actors appear on the whiteboard, Member on the left and Personal Trainer on the right, each tagged primary. A third figure, greyed out, labeled "no supporting system here".
MOTION: The Member appears on "Member for classes"; the Personal Trainer appears on "for one to one sessions"; the grey figure fades on "no supporting system".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "primary" and "supporting".
NARRATION: Step two, identify actors. In this area there are two primary actors. The Member books and cancels class seats. The Personal Trainer schedules one to one sessions, because the case packet says trainers want session scheduling that does not clash with class bookings. We ask the supporting system question too, and in this area the answer is none. Payment appears in the membership area, not here. Notice a choice that is easy to miss. What about the front-desk associate? The associate does check members in, but check-in sits in the front desk area, and in this diagram it would only add a line that has nothing to do with booking. Leaving actors out of a diagram is not the same as forgetting them. Each diagram has one theme, and an actor appears where their goals are. A second small question. Is the Instructor involved in booking? Not here. The instructor's roster is a different goal.
TRANSITION: Push.

### Scene 46  ·  48:03 to 49:07  ·  64 sec  ·  ~154 words
VISUAL: [whiteboard] Three ellipses appear: Book a Class, Cancel a Booking and Schedule a Personal Training Session, with plain association lines to Member and Personal Trainer.
MOTION: Each ellipse draws on "Book a Class", "Cancel a Booking" and "Schedule a Personal Training Session"; each ellipse gets a check on "one actor, one sitting, one result".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell all three use cases exactly.
NARRATION: Step three, define goals. The Member wants to book a class and to cancel a booking. The Personal Trainer wants to schedule a personal training session. Those are the three ellipses. We run each through the size test. Book a Class has one actor, can be done in one sitting, and ends with a seat or a waitlist place. It passes. Cancel a Booking is started by the member, ends in a cancelled booking and a freed seat, and passes too. Schedule a Personal Training Session is started by the trainer and ends with a session on the calendar that does not clash with classes. Now draw the plain version, three ellipses and two actors with association lines. At this moment it is a perfectly valid use-case diagram, and many real projects stop here for a first review. The relationships are not decoration. They are what we discover next, when we read the scenarios.
TRANSITION: Dissolve.

### Scene 47  ·  49:07 to 50:12  ·  66 sec  ·  ~159 words
VISUAL: [flow-animation] Scenario paths for Book a Class and Schedule a Personal Training Session run side by side. Both start with a highlighted step "verify the membership is active". That step lifts into its own ellipse with two dashed arrows. A separate branch "class is full" lifts out as Join Waitlist.
MOTION: The two paths draw on "main path"; the shared step lifts on "the first thing each does is the same"; the Join Waitlist ellipse separates on "only in one situation".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Verify Active Membership" and "Join Waitlist".
NARRATION: Step four, scenarios. Write the main path for Book a Class. The member picks a session, the system verifies the membership is active, checks capacity, and records the booking. Now the main path for Schedule a Personal Training Session. The trainer picks a member and a time, the system verifies the membership is active, checks for clashes, and records the session. Read them side by side. The first thing each one does is identical, and it is required every time. That repeated, mandatory step becomes the use case Verify Active Membership, and both base use cases include it. Next, the alternate path for Book a Class when the class is full. It happens only in one situation, and the base is complete without it. That becomes Join Waitlist, an extension of Book a Class at the extension point class is full. We found two relationships in two minutes, and neither one came from guessing. Both came from reading scenarios.
TRANSITION: Push.

### Scene 48  ·  50:12 to 51:17  ·  64 sec  ·  ~155 words
VISUAL: [slide] Use-case description card for Book a Class with trigger, precondition, main flow summary and postcondition. The postcondition shows "Booking is Confirmed or Waitlisted".
MOTION: Fields appear on "trigger", "precondition" and "postcondition"; the two state names highlight on "Confirmed or Waitlisted".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Confirmed or Waitlisted" as the two postcondition states.
NARRATION: Step five, triggers and conditions. For Book a Class, the precondition is that a class session exists with a future start time. The trigger is the member choosing a session. The postcondition is a Booking that is either Confirmed or Waitlisted. That matches the first two transitions of the Booking life cycle, from Requested to Confirmed when seats are available and from Requested to Waitlisted when the class is full. Writing the postcondition this way is a small act of consistency. If you had written the booking is paid, a reviewer would ask which state that is. Notice also what the description does not say. It does not name a screen, a button or a table. It says what is true before, what starts it, and what is true after. That is all a sponsor and a developer need from this level of the model, and it is exactly the level the diagram points to.
TRANSITION: Dissolve.

### Scene 49  ·  51:17 to 52:22  ·  66 sec  ·  ~159 words
VISUAL: [side-by-side] The repair diagram w05b-uc-repair.svg. The left panel shows the weak first draft that a reviewer might see. The right panel shows the corrected booking diagram.
MOTION: The red items flash on "Check In at Front Desk", "Click the Book button" and "Join Waitlist as an include"; the green panel builds on "corrected diagram".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell the three flaws exactly. Say "separate goal".
NARRATION: Now imagine a reviewer opens a weaker first draft of this diagram. They find three problems. Check In at Front Desk is included in Book a Class, because checking in comes next. That is sequence, and Check In is a separate goal of the front-desk associate. Click the Book button appears as its own ellipse, and that is a step, which belongs in the main flow of the description. And Join Waitlist is drawn as an include, so a reader would conclude that every booking joins a waitlist. Each repair has the same shape. Remove what is a step, separate what is a goal, and replace sequence with a relationship that passes the delete test. The corrected diagram has three goals, one include shared by two base use cases, and one extend. It is smaller than the draft, and it says more. Good use-case diagrams are often smaller than first drafts. Cutting is a sign you understood the system.
TRANSITION: Push.

### Scene 50  ·  52:22 to 53:25  ·  62 sec  ·  ~151 words
VISUAL: [chart] A table with three rows: Include, Book a Class to Verify Active Membership; Include, Schedule a Personal Training Session to Verify Active Membership; Extend, Join Waitlist to Book a Class at class is full. Each row has a justification column.
MOTION: Rows build on "required every time", "same shared step" and "only when the class is full"; the table border glows on "justified by a test".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "justification" for the third column.
NARRATION: Finish by reading the diagram back as a table, because a relationship you cannot justify in a sentence should not be on the page. Row one, Book a Class includes Verify Active Membership, because the check is required every time. Row two, Schedule a Personal Training Session includes Verify Active Membership, because it needs the same shared, mandatory step. Row three, Join Waitlist extends Book a Class at the extension point class is full, because it happens only when the class is full, and Book a Class is complete without it. If a reviewer asks about any line, the justification is already written. This habit pays off in Assignment three, where the grading guidance says that every include and extend must model genuine shared or conditional behavior. A line that exists only to mean happens after earns no credit, even when its label is correct. Defend every line, or delete it.
TRANSITION: Dissolve.

## SEGMENT 12 [mistakes]: Common mistakes
### Scene 51  ·  53:25 to 54:30  ·  65 sec  ·  ~158 words
VISUAL: [slide] Two mistakes shown as cards: "Include or extend to mean happens after" and "Arrows the wrong way round", each with a before and after mini diagram.
MOTION: Cards appear on "happens after" and "wrong way round"; a green check appears on the fixed versions.
AVATAR: Picture-in-picture bottom-right, a little stern but kind.
CAPTION NOTES: Spell "happens after". Say "include" and "extend" slowly.
NARRATION: Five mistakes show up every term, and the first two concern relationships. Number one is using include or extend to mean happens after. A member books, then checks in, then cancels, so a student draws arrows between those use cases. But order in time is not a relationship. Order belongs inside a use-case description and, later, on a sequence or activity diagram. The repair is to ask the delete test and the two sentences, mandatory and shared, or conditional and optional. If neither fits, no line. Number two is arrows drawn the wrong way round. Include points from the base to the included use case. Extend points from the extending use case to the base. Say the sentence out loud. Book a Class includes Verify Active Membership. Join Waitlist extends Book a Class. If your arrow does not follow the sentence, flip it. These two mistakes together cost more marks in Assignment three than every other error combined.
TRANSITION: Cut.

### Scene 52  ·  54:30 to 55:36  ·  66 sec  ·  ~160 words
VISUAL: [side-by-side] Three more cards: "Click the Book button" beside "Manage Memberships" for size; a database cylinder and a screen drawn as stick figures for actors.
MOTION: Size cards appear on "wrong size"; the cylinder and screen cards appear on "not actors"; red crosses draw on both.
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell the two bad names exactly. Say "subsystem".
NARRATION: Number three is choosing the wrong size. Click the Book button is a fragment, and Manage Memberships is a whole subsystem. Aim for one goal, one actor, one sitting and one valuable result. Number four is making actors out of things that are not roles outside the system. A booking screen is inside the system. So is the database. Neither is an actor. Nor is a job title, if two titles play the same role, or a step such as verify the membership. An actor is a role outside the boundary that interacts with the system, whether a person or an external system like the payment gateway. A good check is to ask, could this thing want something from the system? If it cannot want anything, it is not an actor. Both of these mistakes come from the same habit, which is drawing the system you imagine from the inside, rather than the goals a person has from the outside.
TRANSITION: Dissolve.

### Scene 53  ·  55:36 to 56:42  ·  66 sec  ·  ~159 words
VISUAL: [side-by-side] A flowchart with diamonds and step boxes on the left, crossed out; a use-case diagram on the right, ticked.
MOTION: The flowchart draws on "decisions and steps"; a red cross appears on "not a flowchart"; the use-case diagram draws on "which goals exist and who has them".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "flowchart" as one word.
NARRATION: Number five is turning the diagram into a flowchart. A use-case diagram shows which goals exist, and who has them. It does not show the order of steps, the decisions inside a flow, or the data that moves. When a student draws diamonds, or numbers the arrows to show an order, they are using the wrong diagram. Steps and decisions belong in the written description, or in an activity diagram, which we meet in Week seven. A test that catches this mistake early is to read your diagram aloud to a stakeholder in under a minute. If you find yourself saying, and then, you have written a process. If you find yourself saying, the member can, and the trainer can, you have written a use-case diagram. The same restraint is what makes the diagram useful. It is short enough for the sponsor to review in one sitting, and clear enough that a developer can see which descriptions to expect.
TRANSITION: Cut.

## SEGMENT 13 [summary]: Summary and what comes next
### Scene 54  ·  56:42 to 57:38  ·  56 sec  ·  ~136 words
VISUAL: [slide] A summary card with four columns: Models and UML, Object-oriented ideas, Use-case notation, Method and habits. Key words appear under each.
MOTION: Columns build on "models and UML", "object-oriented ideas", "use-case notation" and "method and habits".
AVATAR: Full-screen presenter, steady and warm.
CAPTION NOTES: Spell "encapsulation", "abstraction", "inheritance" and "polymorphism".
NARRATION: Let's pull it together. A model is a simplification built for one purpose, and analysts model the business so developers understand it before they build. Two separate questions classify models, structural or behavioral, and black box or white box. UML is the standard notation, a family of diagrams that give different views of one model, with five business models, each with a home diagram. Object-oriented thinking adds encapsulation, abstraction, inheritance and polymorphism. A use-case diagram shows actors outside a boundary and use cases inside it, joined by association. Include marks mandatory shared behavior, extend marks conditional behavior, generalization marks is-a, and none of them means happens next. Build the diagram with the five steps, discover relationships in scenarios, and keep it small, consistent and revised. If you take one habit away, make it the delete test.
TRANSITION: Dissolve.

### Scene 55  ·  57:38 to 58:35  ·  57 sec  ·  ~137 words
VISUAL: [timeline] A week timeline: Lecture 5B today, Assignment 3 in progress, Lecture 6A next with a class diagram preview showing Member, Booking and ClassSession boxes.
MOTION: The timeline draws on "today"; the Lecture 6A marker appears on "structural modelling"; the three class boxes appear on "nouns become classes".
AVATAR: Picture-in-picture bottom-right, forward looking.
CAPTION NOTES: Say "Lecture six A" for 6A. Spell "Structural modelling: objects, classes and class diagrams".
NARRATION: Next time is Lecture six A, Structural modelling: objects, classes and class diagrams. Today we described what the system does. Next we describe what it must know. You will read the use-case descriptions you are writing for Assignment three, underline the nouns, and turn them into candidate classes, with attributes, operations, associations and multiplicity. The object-oriented ideas from this lecture will turn from definitions into drawing rules. Encapsulation will become visibility marks, and inheritance will become the hollow triangle between StaffMember and its two subclasses. So bring your use-case descriptions, because their nouns become your classes. Before then, work on Assignment three, and use the include-extend tool until the delete test feels automatic. When you have drawn each relationship, say the sentence aloud, and confirm that every line has a reason. See you in the next lecture.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Business modelling and UML: object-oriented ideas and use-case diagrams"
- Four reasons to model: Understand, Predict, Communicate, Correct early
- Two separate questions: Structural or behavioral? Black box or white box?
- The five business models with their UML diagrams: structure, functions, processes, object life cycle, information flows
- The four object-oriented ideas: Encapsulation, Abstraction, Inheritance, Polymorphism
- Include versus extend table: when it happens, is the base complete, arrow points to, delete test
- The five-step method: Describe the system, Identify actors, Define actor goals, Create scenarios, Identify preconditions, triggers and postconditions
- Pause cards with the two question sets and their reveals
- Common mistakes: happens after, wrong arrow direction, wrong size, wrong actors, flowchart

## ASSETS NEEDED
- Export diagrams from the site: w05b-uml-families.svg, w05b-oo-ideas.svg, w05b-uc-notation.svg, w05b-uc-booking.svg, w05b-uc-membership.svg, w05b-uc-equipment.svg, w05b-uc-desk.svg and w05b-uc-repair.svg
- Screen-record the include-extend widget: select a behavior, draw each reading, run the base use case with the variation true and false, apply the delete test, and check the answer
- B-roll: a whiteboard covered in unlabeled arrows, a street map with every tree against a simplified map of four studios, and a front desk tablet at a studio entrance
- Three code panels showing the same cancellation in object-oriented, procedural and functional pseudocode
- Countdown timer graphic for the two pause cards, with a reveal animation

## CHAPTER LIST
- 00:00 Cold open: Arrows that mean nothing
- 01:10 What you will be able to do
- 02:09 Why we model
- 08:08 UML, views and the five business models
- 14:18 Pause and try: which diagram answers which question
- 16:43 Object-oriented thinking
- 23:42 Use cases, actors and the system boundary
- 29:46 Include, extend and generalization
- 36:43 Pause and try: include, extend or neither
- 39:07 Building the diagram: the five-step method and best practices
- 45:59 Pulse Fitness worked example: the booking area
- 53:25 Common mistakes
- 56:42 Summary and what comes next

