# Week 10 · Lecture A script: Class and method design: specifications, patterns, contracts

STATUS: deck-based
WORDS: 7923
RUNTIME: 58:38

## SEGMENT 1 [cold-open]: Two developers, one silent specification
### Scene 1  ·  00:00 to 00:58  ·  58 sec  ·  ~140 words
VISUAL: [slide] Title card, then a split screen of two developer laptops. Each shows the same class diagram box, Booking with one operation named cancel. A speech bubble over each laptop holds a different assumption.
MOTION: The title builds in on "Pulse Fitness"; the two assumptions slide in on "two developers"; a red clock icon appears over the class on "ten minutes into".
AVATAR: Full-screen presenter for the opening, then picture-in-picture bottom-right. Warm and a little wry.
CAPTION NOTES: Spell "Pulse Fitness" exactly. Expand PBMS as Pulse Booking and Membership System on first use. The story is invented for the course.
NARRATION: Two developers at Pulse Fitness are building the Pulse Booking and Membership System, which we call PBMS. Both work from the same class diagram. The diagram says Booking has an operation called cancel. That is all it says. The developer of the member app assumes cancel works on any booking and simply marks it cancelled. The developer of the front desk console assumes cancel refuses once the class has started. Ten minutes into a cycling class, a member taps cancel in the app. The app accepts it. The seat goes back to the waitlist, and a waiting member gets a message inviting them to a class already under way. Nobody wrote a bug, exactly. Each developer filled a silence in the specification with a private guess. This lecture is about removing those silences, before anyone writes a line of code.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  00:58 to 01:48  ·  50 sec  ·  ~122 words
VISUAL: [slide] Five objectives build one at a time. A badge in the corner reads "Class and method design" and a tag reads "Next: 10B workshop".
MOTION: Each objective builds in on its number; the badge pops on "class and method design".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Expand OCL as Object Constraint Language and API as application programming interface.
NARRATION: By the end of this lecture you should be able to do five things. First, check a class model for necessary and sufficient classes, attributes and operations, then set visibility and write signatures. Second, write preconditions, postconditions and invariants for a Pulse Fitness operation, using the Object Constraint Language, and say who is at fault when one is broken. Third, match a design problem to one of seven classic patterns, and say when plain code is the better answer. Fourth, tell a library from a framework and a component, and apply six optimizations while naming what each one costs. Fifth, assemble a method specification from the models you already have. We start at the top of the ladder, with levels of abstraction.
TRANSITION: Cut.

## SEGMENT 3 [content]: Levels of abstraction and the first three passes
### Scene 3  ·  01:48 to 02:50  ·  62 sec  ·  ~150 words
VISUAL: [diagram-build] The site diagram w10a-abstraction-levels builds rung by rung: system, package, class and object, attribute, method. A Libraries box sits to the right.
MOTION: Rungs appear on "the whole system", "packages", "classes and objects" and "attributes and methods"; the library box slides in on "ready made code".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "PBMS" and "ClassSession". Say "levels of abstraction".
NARRATION: An object oriented system can be described at several levels of abstraction. Each level hides detail that the next level down reveals. From coarse to fine, you have the whole system, the packages that group related classes, the classes and objects themselves, and the attributes and methods inside them. Beside this ladder sit libraries, which are ready made code that any level may call. For Pulse Fitness the system is PBMS. The packages might be Booking, Membership and Equipment. One class is ClassSession, and one object is tonight's yoga class. An attribute is the capacity of that session, and a method is the operation that adds a booking to it. At each rung the question changes. For a package you ask what belongs together. For a class you ask what it knows and does. For a method you ask exactly what goes in, what is promised, and how it behaves.
TRANSITION: Cut.

### Scene 4  ·  02:50 to 03:48  ·  57 sec  ·  ~138 words
VISUAL: [side-by-side] Left, the analysis models: use cases, class diagram, state machine, sequence and activity diagrams. Right, a developer's blank editor with the question "what exactly do I type?" Between them a gap labelled "specification".
MOTION: The left models stack in on "analysis"; the gap bridge draws across on "specification"; four numbered passes tick in on "four passes".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "specification" clearly. No acronyms.
NARRATION: Why do we need a separate design step here? Because analysis models say what Pulse needs, and they stay deliberately loose about details. A programmer cannot code from the phrase Booking has a cancel operation. Class and method design closes that gap by adding specification, in four passes over the problem domain classes. The first pass checks that the classes are necessary and sufficient. The second sets visibility, meaning who may touch what. The third fixes the signature of every method. The fourth designs the constraints the objects must preserve. The first three are the rest of this segment, and constraints get a segment of their own. Notice the order. You check that you are specifying the right things before you add detail, because a beautifully specified method on a class that should not exist is wasted work.
TRANSITION: Dissolve.

### Scene 5  ·  03:48 to 04:48  ·  61 sec  ·  ~147 words
VISUAL: [whiteboard] A running Pulse Fitness whiteboard starts. On it, the Book a Class use case steps are listed on the left, and the classes Member, Membership, ClassSession and Booking are boxed on the right.
MOTION: Steps are written in on "step two", "step three" and "step five"; a green tick appears beside a step on "supported"; a question mark appears on "nothing to point to".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "ClassSession" and "Book a Class".
NARRATION: Pass one is a trace. Take one use case, walk through it step by step, and for each step point to the class, attribute or operation that supports it. A step with nothing to point to is a gap. A member of a class that no step ever uses is a candidate for removal. Let us run it on Book a Class from the behavioral modelling lecture. Step two verifies that the membership is active. Membership has a status, so that step is supported. Step three creates a booking and checks capacity. ClassSession has a check capacity operation, so that is supported too. Step five adds the booking to the roster, and ClassSession has an add booking operation. So far the model looks sufficient. The interesting results come from the steps and the models that do not line up so neatly, and there are four of them.
TRANSITION: Cut.

### Scene 6  ·  04:48 to 05:48  ·  60 sec  ·  ~145 words
VISUAL: [whiteboard] The whiteboard grows. Four findings are circled and numbered: BookingService missing, seatsTaken query missing, no end time on ClassSession, two homes for the freeze rule.
MOTION: Each finding is circled on "first", "second", "third" and "fourth"; a sticky note labelled "log for the sponsor" lands on "gap in the requirement".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Spell "BookingService", "seatsTaken" and "freezeMembership".
NARRATION: Here are the four findings. First, the sequence diagram has a coordinating BookingService, and the eleven class model has no such class. Design must either add it or move its work onto a domain class. We will add it, as a facade, later in this lecture. Second, we are about to write an invariant about seats taken, and ClassSession has no query that counts them. It needs one that counts Confirmed and CheckedIn bookings, because both occupy a seat. Third, the case packet says members double book, yet no step of the use case checks whether two sessions overlap. An overlap check needs each session's end time, and ClassSession stores only a start time. That is a gap in the requirement itself, so it goes back to the sponsor. Fourth, both Member and Membership offer a freeze operation, so decide which class owns the rule.
TRANSITION: Dissolve.

### Scene 7  ·  05:48 to 06:50  ·  61 sec  ·  ~148 words
VISUAL: [side-by-side] Left, a class box Booking with attribute "status : String" and a typo "Confirmd" highlighted. Right, the same class with "status : BookingStatus" and a seven value enumeration list. A lock icon marks the status attribute as private.
MOTION: The typo flashes red on "typo"; the enumeration list builds in on "seven values"; the lock closes on "private".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "BookingStatus". Say "connascence of meaning" and "connascence of name".
NARRATION: Pass two is visibility. For every attribute and method, decide who may use it. In the Unified Modeling Language, which we call UML, a plus means public, a minus means private, a hash means protected and a tilde means package. The default that serves almost every design is to start hidden and open only what a collaborator needs. In Pulse, the status of a Booking should be private. If any class could write it directly, nothing would enforce the state machine, and the rule that only a booking before class start can be cancelled could be bypassed. Public operations such as confirm and cancel change the status instead, and each checks its own guard. The operation becomes the single gate, so the rule lives in one place. Languages differ here. Java and C plus plus offer public, private and protected, and protected means the class and its subclasses.
TRANSITION: Cut.

### Scene 8  ·  06:50 to 07:55  ·  65 sec  ·  ~157 words
VISUAL: [slide] A signature anatomy slide for renew(tier : String): name, parameter list with count, order and type. Beneath, two overloads, renew() and renew(tier : String), and a crossed-out pair that differ only by return type.
MOTION: The signature parts highlight on "name", "parameter list" and "return type"; the crossed-out pair is struck on "only by return type".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "overloading". Spell "renew".
NARRATION: Pass three is the signature of every method. A signature is the name of the method plus its parameter list, which means how many parameters, in what order, of what types. Several methods in one class may share a name if their signatures differ, which is called overloading. A Membership might offer renew with no arguments, and renew with a tier, and Java treats them as two different methods. In Java the return type is not part of the signature, so two methods cannot differ only by what they return. Types deserve the same care as names. The earlier solution stored the booking status as a String. Replace it with an enumeration whose seven values are the seven states of the Booking machine, and a typo no longer compiles. Finally, pass the current time in as a parameter, so that boundary cases can be tested. Python has no overloading by parameter list, so use default values there.
TRANSITION: Dissolve.

### Scene 9  ·  07:55 to 08:17  ·  22 sec  ·  ~53 words
VISUAL: [slide] Recap card: "Trace the use case. Fix gaps first. Hide by default. Name the signature. Use types, not strings."
MOTION: Five lines build in on "trace", "gaps", "hide" and "types"; a pencil underlines the last line on "types".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. Check sufficiency first by tracing a use case through the classes, and log every gap. Then hide by default, so each operation guards its own rules. Fix the signature of each method, with types in place of strings, and pass the time in. Then you are ready for the fourth pass, constraints.
ROLE: recap
TRANSITION: Cut.

## SEGMENT 4 [content]: Constraints: preconditions, postconditions and invariants
### Scene 10  ·  08:17 to 09:12  ·  55 sec  ·  ~133 words
VISUAL: [chart] A three row table builds: precondition, postcondition, invariant. Columns: when it must be true, whose duty it is, Pulse Fitness example for addBooking.
MOTION: Rows build in on "precondition", "postcondition" and "invariant"; the duty column highlights on "whose duty".
AVATAR: Picture-in-picture bottom-right, clear and unhurried.
CAPTION NOTES: Spell "precondition", "postcondition", "invariant" and "addBooking".
NARRATION: The fourth pass designs constraints, the rules an object must keep. There are three kinds, and they differ in when they are checked and in who owes them. A precondition must be true when a method is called, and the caller owes it. A postcondition must be true when the method returns, and the method itself owes it, provided the precondition held. An invariant must be true whenever no operation is running, and every operation of the class helps keep it. Take the operation that places a Requested booking into a free seat, which we call add booking. Its precondition says the booking is Requested and the session has a free seat. Its postcondition says the booking is Confirmed and one more seat is taken. The invariant says seats taken never exceeds capacity.
TRANSITION: Cut.

### Scene 11  ·  09:12 to 10:08  ·  57 sec  ·  ~137 words
VISUAL: [flow-animation] A timeline strip for one call. A green invariant bar runs before the call, dips into a thin broken segment inside the method, and returns whole after the return.
MOTION: The bar dips on "for a moment inside"; the gap repairs on "before it returns"; three shield icons land on "protects".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "invariant" slowly the first time.
NARRATION: Each kind protects someone. A precondition protects the supplier, because it states what the method assumes, so the method does not have to guess. A postcondition protects the caller, because it states what can be relied on without checking. An invariant protects the object itself. One subtlety is often taught carelessly. An invariant is not true every single instant. Inside an operation it may be broken for a moment, for example while a seat is being moved from one booking to another. What matters is that every operation restores it before it returns, so that anyone who looks at the object between calls always finds it consistent. That is why we say whenever no operation is running. If an invariant needs to be true in the middle of an operation, the operation is probably doing too much.
TRANSITION: Dissolve.

### Scene 12  ·  10:08 to 11:05  ·  57 sec  ·  ~138 words
VISUAL: [diagram-build] The Booking state machine skeleton appears: seven states in a row, five events down the side, forming a thirty five cell grid. Seven cells are filled with transitions, twenty eight stay empty.
MOTION: The grid builds on "seven states" and "five events"; seven cells light up on "seven of those"; the empty cells fade to grey on "no transition".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "capacityChecked", "spotOpened", "memberCancels", "checkIn", "classEnds".
NARRATION: Where do constraints come from? A rich source is the state machine you already drew. The canonical Booking machine has seven states and five events, which are capacity checked, spot opened, member cancels, check in and class ends. Seven times five gives thirty five pairs of a state and an event. Only seven of those pairs have a transition. Capacity checked in Requested counts once, although it has two guarded transitions, one to Confirmed and one to Waitlisted. That leaves twenty eight pairs with nothing. Every one of those empty pairs is a precondition waiting to be written. Check in is meaningful only for a Confirmed booking, so calling it on a Waitlisted booking is a violation, not a feature. And every guard in square brackets, such as before class start, is a precondition on its transition too.
TRANSITION: Cut.

### Scene 13  ·  11:05 to 12:03  ·  58 sec  ·  ~139 words
VISUAL: [side-by-side] Left, a caller box with a red arrow into a method box labelled "precondition false: caller's fault". Right, a method box returning a wrong result labelled "postcondition false: supplier's defect".
MOTION: The left arrow flashes on "caller's fault"; the right box cracks on "a defect"; both cards slide up on "refuse the call".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Say "supplier" for the object that runs the method.
NARRATION: The designer must also decide what happens when a constraint is broken, because the errors a system is expected to handle are part of its design. Start by deciding who is at fault. A broken precondition is the caller's fault, since the caller promised something false. A broken postcondition or invariant is the supplier's fault, which means a defect in the method. That distinction tells you where to look, and it tells you what kind of response is honest. Then choose among three responses. The first is to refuse the call. The method notices the false precondition, changes nothing and reports why, by raising an error or by returning a result. The second is to tell the person and let them decide. For example, a member who wants to freeze a membership is told to cancel upcoming bookings first.
TRANSITION: Dissolve.

### Scene 14  ·  12:03 to 13:02  ·  59 sec  ·  ~142 words
VISUAL: [slide] Three response cards: refuse, tell the person, widen the contract. Under the third, a Pulse example: "freeze takes effect after the last booked class". Below, two columns: expected situations and unexpected breaches.
MOTION: The third card lights up on "widen the contract"; the two columns build on "expected" and "unexpected".
AVATAR: Picture-in-picture bottom-right, steady.
CAPTION NOTES: Spell "widen the contract".
NARRATION: The third response is to widen the contract. If a situation is ordinary, stop treating it as a violation at all. Instead of refusing a freeze when bookings are ahead, you could let the freeze take effect after the last booked class. Now the case belongs to the postcondition, and there is nothing to refuse. This leads to a rule worth remembering. Expected situations belong in the contract. A member whose membership has lapsed trying to book a class is not a surprise, so the Book a Class use case already has a flow for it, and the operation should return a result for that case instead of failing. Unexpected breaches, such as a call that skips a state, deserve a loud failure. Aborting the entire run is rarely right for a booking system, so refusing one call is the usual choice.
TRANSITION: Cut.

### Scene 15  ·  13:02 to 13:25  ·  24 sec  ·  ~57 words
VISUAL: [slide] Recap card: "Pre: caller owes. Post: supplier owes. Invariant: always at rest. Empty state pairs are preconditions. Refuse, tell, or widen."
MOTION: Lines build in on "caller owes", "supplier owes" and "at rest"; the last line is underlined on "widen".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. A precondition is the caller's duty, a postcondition is the supplier's promise, and an invariant must hold whenever nothing is running. The state machine supplies preconditions, because every empty state and event pair is one. When a constraint is broken, decide who is at fault, then refuse the call, tell the person, or widen the contract.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 5 [content]: Contracts and the Object Constraint Language
### Scene 16  ·  13:25 to 14:20  ·  55 sec  ·  ~132 words
VISUAL: [diagram-build] The site diagram w10a-contract-timeline builds left to right: before the call with the invariant, the call with the precondition, after the return with the postcondition.
MOTION: Three columns appear on "before", "at the call" and "after the return"; the arrows between them draw on "contract".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "BookingService" and "ClassSession".
NARRATION: A contract formalizes the interaction between two objects. The client, also called the consumer, sends a message. The supplier, also called the server, runs one of its methods in response. The contract is a pair of promises. The client promises the preconditions. The supplier promises the postconditions and keeps the invariants. Look at the figure for one call from BookingService to ClassSession dot add booking. Before the call, the invariant holds, so seats taken is at most capacity. At the call, the precondition is checked, and that is the caller's duty. After the return, the postcondition is checked, and that is the supplier's duty, and the invariant holds again. Writing this down matters because without it every caller guesses what the method needs, and every supplier guesses what callers will rely on.
TRANSITION: Cut.

### Scene 17  ·  14:20 to 15:13  ·  53 sec  ·  ~129 words
VISUAL: [side-by-side] Left, a parent class StaffMember with a contract card. Right, a subclass Instructor with a card that has a looser input box and a tighter output box. A forbidden stamp over the reverse arrangement.
MOTION: The looser input box expands on "accept more"; the tighter output box shrinks on "promise more"; the stamp lands on "never the reverse".
AVATAR: Picture-in-picture bottom-right, careful.
CAPTION NOTES: Say "subclass" and "weaker precondition". This example is illustrative.
NARRATION: Contracts have a rule about inheritance that prevents a whole family of bugs. A subclass inherits its parent's contract. It may accept more than the parent accepts, which is a weaker precondition. It may promise more than the parent promises, which is a stronger postcondition. It must never do the reverse. Here is the reason. Code written against the parent class assumes the parent's contract. If it is handed an Instructor where it expected a StaffMember, and the Instructor refuses calls that a StaffMember would accept, or promises less, that code breaks even though it did nothing wrong. As a Pulse illustration, if a staff member operation accepts any date, an instructor version that rejects weekends has silently narrowed the contract. Substituting a subclass must never surprise the caller.
TRANSITION: Dissolve.

### Scene 18  ·  15:13 to 16:14  ·  60 sec  ·  ~146 words
VISUAL: [chart] A four row table of OCL operator families: comparison, logical, math, collection. Each row has the operators and a Pulse example.
MOTION: Rows build on "comparison", "logical", "math" and "collection"; the if then else example is highlighted on "conditional".
AVATAR: Picture-in-picture bottom-right, methodical.
CAPTION NOTES: Expand OCL as Object Constraint Language on first use. Say "at pre" for the at pre marker.
NARRATION: Prose contracts are ambiguous, so designers write constraints in a formal language. The Object Constraint Language, or OCL, is a language for exactly that, and it has four families of operators. Comparison operators are equals, less than, less or equal, greater than, greater or equal and not equal. Logical operators are and, or, not, implies, and a conditional that reads if, then, else, end if. Math operators are plus, minus, times and divide. Collection operators work on groups of objects. They include size, includes, is empty, not empty, sum, select and for all, and you reach them with an arrow. A Pulse example of a conditional is priority equals one if the membership tier is Elite, otherwise zero. Three details trip people up. A dot reaches a property, an arrow reaches a collection operation, and the marker at pre means the value before the operation ran.
TRANSITION: Cut.

### Scene 19  ·  16:14 to 17:16  ·  62 sec  ·  ~150 words
VISUAL: [screen-recording] A code editor with the addBooking contract on screen: context line, two pre lines, two post lines, then the ClassSession invariants. Each line highlights as it is read.
MOTION: Lines highlight on "requested", "has room", "confirmed" and "one more seat"; the invariants glow on "at rest".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "hasRoom", "oneMoreSeat", "withinCapacity".
NARRATION: Read the contract for add booking as a sentence. Context ClassSession, add booking, taking a booking b. Precondition requested: the status of b equals Requested. Precondition has room: seats taken is less than capacity. Postcondition confirmed: the status of b equals Confirmed. Postcondition one more seat: seats taken now equals seats taken at pre, plus one. Then the invariants on the class. Within capacity: seats taken is at most capacity. Sensible size: capacity is greater than zero. Seats taken counts the bookings that are Confirmed or CheckedIn, because both occupy a seat. Notice that has room is exactly the guard on the transition from Requested to Confirmed, seats available. The model and the contract say the same thing. One honesty note. These examples are written the way this course writes them, and they have not been run through an OCL tool, so check syntax with one before relying on it.
TRANSITION: Dissolve.

### Scene 20  ·  17:16 to 18:19  ·  63 sec  ·  ~152 words
VISUAL: [side-by-side] Left, a muddled method box with postcondition "Confirmed or Waitlisted depending on room" and a tangle of test cases. Right, two clean method boxes: addBooking and addToWaitlist, each with one postcondition.
MOTION: The tangle builds on "either or"; it splits into two clean boxes on "separate operation"; a check icon lands on "easy to test".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "addToWaitlist".
NARRATION: Why does add booking not also handle the full class? Because the class full case is deliberately a different operation. Imagine one operation whose postcondition says the booking ends up Confirmed or Waitlisted, depending on room. That sounds convenient, but it is hard to test, since every test must work out which branch applies. And it hides a decision that belongs to the caller. In the state machine they are separate transitions, one guarded by seats available and one by class full, so give them separate operations. Name your clauses too. A failing clause called has room tells a tester exactly what went wrong, while a bare expression does not. And remember that OCL has no built in date type, so comparisons of dates assume whatever date type your modelling tool supplies. A contract is a specification, not a program. It says what must be true, not how to make it so.
TRANSITION: Cut.

### Scene 21  ·  18:19 to 19:19  ·  60 sec  ·  ~146 words
VISUAL: [screen-recording] The site widget pattern-cards, Contract builder tab. The operation select shows ClassSession add booking; the learner ticks clauses and the results tables below turn green or red.
MOTION: A cursor ticks clauses on "tick the clauses"; a red row appears on "too weak"; the results turn green on "textbook answer".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "contract builder" and "pattern cards".
NARRATION: The lecture page has a widget called pattern cards, and its second tab is the contract builder. Pick an operation, either add booking or Membership freeze. Then tick clauses from a list that deliberately includes weak ones, too strong ones and plain wrong ones. As you tick, the widget writes your contract in OCL style and tests it three ways. Which test calls does it admit or refuse? Which buggy versions of the method does it catch? Which object states does it reject? Try ticking only the precondition that seats taken is at most capacity. It is true even when the class is full, so a call into a full session sails through, and the results turn red. Then try the clause that status equals Confirmed as a precondition. It refuses every legitimate call. Finally press the textbook answer button and compare it with your own.
TRANSITION: Dissolve.

### Scene 22  ·  19:19 to 19:43  ·  24 sec  ·  ~59 words
VISUAL: [slide] Recap card: "Contract = client promises pre, supplier promises post and invariants. Subclass: weaker pre, stronger post. OCL: four families. One outcome per operation."
MOTION: Lines build in on "client promises", "subclass" and "four families"; the last line is underlined on "one outcome".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. A contract is a pair of promises: the client owes the preconditions, and the supplier owes the postconditions and the invariants. A subclass may accept more and promise more, never less. OCL writes constraints with comparison, logical, math and collection operators. And give each operation one clear outcome, so its postcondition is easy to state and to test.
ROLE: recap
TRANSITION: Cut.

## SEGMENT 6 [pause]: Pause and try: what does this contract miss?
### Scene 23  ·  19:43 to 21:55  ·  132 sec  ·  ~28 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card shows a thin contract for add booking with only two clauses: precondition the booking is Requested, postcondition the booking is Confirmed. A countdown ring sits in the corner.
MOTION: The countdown ring starts on "pause the video".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "addBooking".
PAUSE: 120
QUESTION: A developer writes a contract for addBooking with one precondition, the booking is Requested, and one postcondition, the booking is Confirmed. There is no invariant. The session already has twenty of twenty seats taken and the caller calls addBooking anyway. What happens, which clause catches it, and which clause would you add to the contract?
REVEAL: Nothing in the thin contract catches it. The booking becomes Confirmed and the session holds twenty one of twenty, and every clause is satisfied. Add the precondition that seats taken is less than capacity, which makes the caller responsible for checking room first, and add the invariant that seats taken is at most capacity, so any operation that overbooks is a defect in the supplier.
NARRATION: Pause the video and try this. Read the question on screen, decide what happens, and decide which clause you would add. Take two minutes before the answer appears.
TRANSITION: Cut.

## SEGMENT 7 [content]: Reuse and creational patterns
### Scene 24  ·  21:55 to 22:53  ·  58 sec  ·  ~140 words
VISUAL: [slide] A slide titled "Design pattern" with a three part definition: a general problem, a particular context, a proven solution. A book cover placeholder reads "Gang of Four, 1994, 23 patterns".
MOTION: The three parts build on "general problem", "particular context" and "proven solution"; the book placeholder slides in on "nineteen ninety four".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Expand GoF as Gang of Four on first use. Say "nineteen ninety four".
NARRATION: Now we turn from specifying what is there to reusing what already exists. The first kind of reuse is the design pattern. A design pattern is a named solution to a general design problem in a particular context. These are proven designs for problems that appear on every project, whatever the language or platform. The best known catalog came from four authors, Gamma, Helm, Johnson and Vlissides, in nineteen ninety four. People call them the Gang of Four, or GoF. Their book describes twenty three patterns. Three things are worth noticing. A pattern is a name, so teams can say Observer and everyone pictures the same structure. It is a solution with a context, so it fits some problems and not others. And it comes with consequences, so every pattern has a cost that you should be able to state.
TRANSITION: Cut.

### Scene 25  ·  22:53 to 23:46  ·  53 sec  ·  ~129 words
VISUAL: [diagram-build] The site diagram w10a-pattern-families builds column by column: creational, structural, behavioral, each with its boxes empty at first.
MOTION: Columns appear on "creational", "structural" and "behavioral"; the seven pattern names drop into their boxes on "seven".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Singleton, Builder, Factory, Facade, Adapter, Strategy, Observer".
NARRATION: The catalog sorts patterns into three families, by the kind of problem they address. Creational patterns control how objects are created. Structural patterns control how objects relate to each other. Behavioral patterns control how objects communicate. We cover seven. Singleton, Builder and Factory are creational. Facade and Adapter are structural. Strategy and Observer are behavioral. The figure ties each one to a Pulse Fitness problem, and we will visit each in turn. A word of caution before we begin, though. Learning the names is the easy part, and the names are only useful if you can say when a pattern is the right answer and when plain code beats it. That judgment is what the next lecture practices. For now treat each pattern as a piece of shared vocabulary.
TRANSITION: Dissolve.

### Scene 26  ·  23:46 to 24:47  ·  61 sec  ·  ~147 words
VISUAL: [side-by-side] Left, ten lines of plain code with an if statement. Right, five classes in a pattern structure. A scale below weighs "problem that repeats" against "extra classes and indirection".
MOTION: The scale tips on "extra classes"; a caption appears on "plain code can win".
AVATAR: Picture-in-picture bottom-right, candid.
CAPTION NOTES: None.
NARRATION: Patterns are not code to paste, and they are not free. A pattern adds classes, indirection and learning time. Pulse has a fixed budget, a deadline that does not move, and a front desk system whose developers turn over, so structure must be quick to learn. Whether a pattern pays depends on a recurring problem. If the same decision appears in several places, or the variation is real and expected, a pattern earns its place. If one caller makes one choice, an if statement is easier to read than five classes. The same idea can also be tiny in some languages. In Python a function can be passed around as a value, and that already is a simple strategy. Keep that in mind as we go. For each pattern we will ask three things: what problem it solves, what its structure looks like, and what it costs.
TRANSITION: Cut.

### Scene 27  ·  24:47 to 25:47  ·  60 sec  ·  ~145 words
VISUAL: [diagram-build] A class box PulseSettings with a private constructor, a private static instance and a public getInstance operation. Three client boxes arrow into getInstance.
MOTION: The three clients arrive on "many parts"; a padlock closes on the constructor on "private constructor"; a warning tag appears on "hides a dependency".
AVATAR: Picture-in-picture bottom-right, balanced.
CAPTION NOTES: Spell "PulseSettings" and "getInstance".
NARRATION: Singleton guarantees that a class has exactly one instance, and gives everyone a way to reach it. The structure is a private constructor, so nobody else can create one, and a static accessor, usually named get instance. Pulse could use it for a settings holder, loaded once at startup, with values such as the address of the payment gateway. Singleton is also the most overused pattern, and you should know why. The global accessor hides a dependency. Nothing in a method signature says that it reads the settings, so readers cannot see it, and tests cannot easily substitute a different copy. And one instance means one per running process, which is weaker than it sounds when a system runs on several servers. Often the better move is to create the object once and pass it to whoever needs it. The next lecture returns to this.
TRANSITION: Dissolve.

### Scene 28  ·  25:47 to 26:47  ·  60 sec  ·  ~144 words
VISUAL: [flow-animation] A manager's schedule wizard of three screens. After each screen a block drops into a ClassSessionBuilder: studio, instructor, time, capacity. Then a build button produces a ClassSession, or a red error.
MOTION: Blocks drop on "studio", "instructor", "start time" and "capacity"; the build button pulses on "build"; a red error flashes on "never exist".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "ClassSessionBuilder".
NARRATION: Builder assembles a complex object step by step and checks it at the end. Without it, a class with many parts and options ends up with a constructor that takes a long list of positional arguments that nobody can read. Pulse has a good case in the manager's schedule view. A ClassSession needs a studio, an instructor, a topic, a start time and a capacity, and maybe a repeat rule. A ClassSessionBuilder offers steps such as at studio, taught by, starting at and with capacity, and a final build step. Build is where the invariants are verified, so capacity must be greater than zero and an instructor must be set. The result is that an invalid ClassSession can never exist. Builder pays off when construction happens over several screens or has many optional parts. For two or three parameters, a plain constructor is simpler.
TRANSITION: Cut.

### Scene 29  ·  26:47 to 27:48  ·  61 sec  ·  ~147 words
VISUAL: [diagram-build] A MembershipFactory box with an operation create taking tier, member and start date. Three arrows leave it, each to a Membership configured with rules for Basic, Premium and Elite.
MOTION: The three outputs appear on "Basic", "Premium" and "Elite"; the caller loses its if statement on "branch on tier".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "MembershipFactory" and "TierRules".
NARRATION: Factory hides which concrete class or configuration is created, so callers ask for what they need and not for how to build it. In Pulse, a MembershipFactory has a create operation that takes a tier, a member and a start date. It returns a Membership already wired with the rules of Basic, Premium or Elite, which are class access, waitlist priority and the personal training discount. Callers never branch on tier, so the tier logic lives in one place. An unknown tier fails loudly there, and adding a tier means changing one class. Keep one detail straight. The Gang of Four catalog names two variants, Factory Method and Abstract Factory, and everyday speech also calls a simple creating function a factory. See the course textbook for how it presents them. The shared idea is the same: callers should not need to know how an object is made.
TRANSITION: Dissolve.

### Scene 30  ·  27:48 to 28:13  ·  25 sec  ·  ~61 words
VISUAL: [slide] Recap card: "Pattern = problem + context + solution + cost. Creational: Singleton, Builder, Factory. Create once and pass it in. Builder checks at build. Factory hides the choice."
MOTION: Lines build in on "problem", "creational" and "pass it in"; the cost word is circled on "cost".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. A pattern is a named solution to a general problem in a context, and it always has a cost. Singleton gives one instance, but prefer creating it once and passing it in. Builder assembles a complex object in steps and checks it when you build. Factory hides which class or configuration is created, so callers do not branch on type.
ROLE: recap
TRANSITION: Cut.

## SEGMENT 8 [content]: Structural and behavioral patterns
### Scene 31  ·  28:13 to 29:09  ·  56 sec  ·  ~136 words
VISUAL: [diagram-build] Two clients, Member app and Front desk, point to a BookingService box. From it, arrows fan out to Membership, ClassSession and Booking. A second frame shows the same clients pointing directly at all three, with a tangle.
MOTION: The tangle appears on "each keeps its own copy"; it collapses into the facade on "one operation"; a size gauge fills on "god class".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "BookingService" and "requestBooking".
NARRATION: Now the structural patterns, starting with Facade. A facade offers one simple operation in front of several classes. Booking a class touches Member, Membership, ClassSession and Booking, and both the member app and the front desk console need the same sequence. If each front end carries its own copy of that sequence, the copies drift apart, and the rule behaves differently on a kiosk than on a phone. A BookingService with a request booking operation holds the sequence once. This is the class the sequence diagram needed, and the sufficiency pass flagged it. Watch its size. A facade that collects every rule becomes a god class that depends on everything and changes for every reason. Its job is to sequence work, and the rules should stay inside the domain classes, where they can be tested alone.
TRANSITION: Cut.

### Scene 32  ·  29:09 to 30:08  ·  59 sec  ·  ~143 words
VISUAL: [diagram-build] PBMS BillingService calls an interface PaymentPort. A GatewayAdapter realizes PaymentPort and calls the payment provider's API, drawn as an outside box with a dashed boundary.
MOTION: The interface appears on "the interface PBMS wants"; the adapter slots in on "translates"; the outside box swaps for a different vendor on "replaced".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "PaymentPort" and "GatewayAdapter". Expand API as application programming interface on first use.
NARRATION: Adapter converts an interface that exists into the interface your code expects. The case packet says PBMS integrates with Pulse's existing payment gateway and does not replace it. The gateway has its own method names and data shapes, which Pulse does not control. So PBMS defines the interface it wants, say a payment port with a charge operation taking a member and an amount. A gateway adapter implements that port and translates each call into the provider's real application programming interface, or API. The gateway method names in this course are an assumption, since the case does not name them. The payoff is isolation. When the gateway changes, or is replaced, only the adapter changes, and booking and billing code never notices. Use an adapter when the other interface is not yours to change, and not just to rename methods you already own.
TRANSITION: Dissolve.

### Scene 33  ·  30:08 to 31:06  ·  58 sec  ·  ~139 words
VISUAL: [diagram-build] A Notifier box points to an interface NotificationStrategy. Three implementing classes appear below it: Email, Text and Push. A member preference card selects one.
MOTION: The three channels build in on "email", "text" and "push"; the preference card highlights one on "chosen per member".
AVATAR: Picture-in-picture bottom-right, clear.
CAPTION NOTES: Spell "NotificationStrategy". Note that the channels are an assumption.
NARRATION: Now the behavioral patterns, starting with Strategy. A strategy puts interchangeable ways of doing one job behind a single interface, so the choice can be made while the program runs. Suppose each Pulse member can choose email, text message or push notices. That is an illustrative assumption, because the case packet does not specify channels. A NotificationStrategy interface with one class per channel lets the booking code say send this message, without knowing which channel is behind it. Adding a channel adds one class, and none of the callers change. Strategy pays when the variants really coexist and are chosen at run time. It pays less when only one variant is active and the others are imagined. Notice that something still has to choose the strategy. A pattern rarely removes a decision. It moves the decision to one place.
TRANSITION: Cut.

### Scene 34  ·  31:06 to 32:05  ·  60 sec  ·  ~144 words
VISUAL: [flow-animation] A Booking box changes status from Waitlisted to Confirmed. Three small boxes, Member notifier, Front desk console and Reporting counter, each light up in turn, with dashed arrows from an interface BookingObserver.
MOTION: The status flips on "Waitlisted to Confirmed"; the three observers light up on "each reacts"; a warning flag waves on "must not undo".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "BookingObserver".
NARRATION: Observer lets one object announce a change to others it does not know. When a Booking moves from Waitlisted to Confirmed, the member should be told, the front desk console should refresh, and reporting should count it. With Observer, the Booking keeps a list of observers behind one interface and notifies each of them. It does not name the notifier, the console or the reporting module. This is loose coupling, from the design lecture, applied to behavior. Booking depends on one small interface and nothing else. There are costs. The order of notification is not guaranteed, so no observer may depend on another. A slow observer can slow the booking. And one failing observer must not undo the booking itself. Next lecture works through that last rule carefully, with a worked rule for what is a side effect and what is the business result.
TRANSITION: Dissolve.

### Scene 35  ·  32:05 to 33:02  ·  57 sec  ·  ~137 words
VISUAL: [screen-recording] The site widget pattern-cards, Pattern cards tab. The learner clicks through Singleton, Facade and Observer cards, then presses Quiz me and answers a scenario.
MOTION: The card changes on "Facade"; the structure drawing updates on "structure"; a green button appears on "correct".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "pattern cards".
NARRATION: Use the pattern cards widget to practice. On its first tab you flip through the seven patterns. Each card shows the family, the problem the pattern solves, a small UML drawing of its structure, the Pulse Fitness example, and the cost. Spend a minute with the cards you find least obvious. Then press quiz me. The widget gives you a new Pulse problem, written in plain words and not in pattern vocabulary, and asks you to pick the pattern. One problem describes a coordinator filling in a long equipment form across several screens. Another describes three front desk devices that each carry their own copy of a freeze sequence. After you answer, the widget explains why. The quiz is useful because real problems never announce their pattern. You have to recognize the shape of the problem first.
TRANSITION: Cut.

### Scene 36  ·  33:02 to 34:00  ·  58 sec  ·  ~140 words
VISUAL: [chart] A three column checklist: Problem, Structure, Cost. Seven rows list the patterns with a one line entry in each column.
MOTION: Rows build on "Singleton", "Builder" and "Factory"; the cost column highlights on "cost".
AVATAR: Picture-in-picture bottom-right, methodical.
CAPTION NOTES: None.
NARRATION: Here is a habit to adopt now. For every pattern you consider, write one line each for the problem, the structure and the cost. Singleton: one shared instance, a private constructor and a static accessor, with a cost of hidden dependencies. Builder: a complex object with many parts, a builder with steps, and an extra class. Factory: callers should not know the concrete type, a creating class, and one more place to edit. Facade: clients repeating a sequence, one entry class, and the risk of a god class. Adapter: a mismatched interface, a translating class, and one more layer. Strategy: interchangeable algorithms, an interface with implementations, and a chooser that is still needed. Observer: reactions to change, a list of observers, and unordered, fallible notifications. If you cannot fill in the problem column honestly, you do not need the pattern.
TRANSITION: Dissolve.

### Scene 37  ·  34:00 to 34:25  ·  25 sec  ·  ~60 words
VISUAL: [slide] Recap card: "Facade: one entry, thin. Adapter: wrap what you do not own. Strategy: variants chosen at run time. Observer: announce, do not name."
MOTION: Four lines build in on "entry", "wrap", "run time" and "announce".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. Facade gives clients one entry point, and it should stay thin. Adapter wraps an interface you do not own, so only the adapter changes when the outside changes. Strategy swaps interchangeable algorithms chosen at run time. Observer announces a change without naming who listens. For all seven, name the problem and the cost before you reach for the pattern.
ROLE: recap
TRANSITION: Cut.

## SEGMENT 9 [pause]: Pause and try: three patterns, one message
### Scene 38  ·  34:25 to 36:34  ·  130 sec  ·  ~23 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card shows a waitlisted member's phone receiving a text message when a spot opens. Beneath it, three labelled needs: announce that the booking changed, choose the channel for each member, turn the text vendor's API into the interface PBMS wants.
MOTION: The three needs appear on "three needs"; the countdown ring starts on "pause the video".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
PAUSE: 120
QUESTION: When a spot opens, a waitlisted member must be told by their chosen channel, and the text channel goes through an outside vendor whose methods are named differently from PBMS's own. Name one pattern for each need: announcing that the booking changed, choosing the channel per member, and fitting the vendor's interface to PBMS. Give a reason for each.
REVEAL: Observer announces the change, because the Booking should not name who reacts. Strategy chooses the channel, because email, text and push are interchangeable ways to do one job, selected at run time. Adapter fits the vendor, because the vendor's interface is not Pulse's to change and only the adapter should know its names.
NARRATION: Pause the video and try this. Three needs are on screen. Name one pattern for each, with a reason, before the answer appears.
TRANSITION: Cut.

## SEGMENT 10 [content]: Libraries, frameworks, components and optimizing the design
### Scene 39  ·  36:34 to 37:34  ·  60 sec  ·  ~145 words
VISUAL: [side-by-side] Three panels. Library: your code with an arrow into a library box. Framework: a big box with a socket and your class plugged into it, arrow from the box into your code. Component: two boxes joined by a small interface lollipop.
MOTION: The library arrow draws on "you call it"; the framework arrow draws the other way on "it calls you"; the lollipop appears on "published interface".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Expand API as application programming interface. Say "inversion of control" only if needed.
NARRATION: The second kind of reuse is existing code. Most languages ship with libraries of classes for common work, such as statistics, file handling and user interface drawing, and you can add third party ones. A library is code you call. You stay in control and use what you need. A framework inverts that. It supplies a skeleton and a flow, and your classes plug in at the places where the framework calls them, so the framework is in charge. A component is a self contained, replaceable unit that offers its services through a published interface, a set of operations you can call without seeing inside. That interface is its API. For Pulse, a date and time library helps compute class end times. A web framework receives a booking request and hands it to your BookingService. The payment gateway is a component, reached through the adapter.
TRANSITION: Cut.

### Scene 40  ·  37:34 to 38:35  ·  61 sec  ·  ~147 words
VISUAL: [chart] A cost and benefit table for reuse: learning time, fit, dependence on someone else's release schedule. A link back to the Week 8 build, buy or outsource matrix.
MOTION: Rows build on "learning time", "fit" and "release schedule"; the adapter wrapper draws around the component on "one place".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Say "build, buy or outsource".
NARRATION: Reuse is not free, and you should be able to name what it costs. You pay in learning time, because someone on the team has to understand the library or framework well enough to use it safely. You pay in fit, because the part you need may arrive with many parts you do not, and the framework may want your code shaped its way. And you pay in dependence on someone else's release schedule and decisions. The build, buy or outsource decision from week eight is the same trade-off at a larger scale. You gain speed and tested code, and you give up some control. A practical habit follows. Wrap an outside component behind an adapter of your own, so the dependence lives in one place. Then replacing the gateway, or upgrading it, is a change to one class and not a hunt through the whole system.
TRANSITION: Dissolve.

### Scene 41  ·  38:35 to 39:33  ·  58 sec  ·  ~139 words
VISUAL: [diagram-build] A chain Booking, ClassSession, Instructor with two arrows. A dashed shortcut arrow from Booking to Instructor is added. Then a table of attributes against the methods that use them.
MOTION: The shortcut draws on "direct association"; a warning label appears on "stay consistent"; the attribute table builds on "which methods use it".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "access path".
NARRATION: Now optimizing the design. Optimization trades clarity or flexibility for speed or size, so do it deliberately, measure first where you can, and write down what you changed. There are six reviews. The first looks at access paths between objects. If a frequent request must follow a long chain, such as from a Booking to its ClassSession to the Instructor, consider adding a direct association that shortens the walk. The price is two links that must stay consistent. The second looks at the placement of attributes. For each attribute, find which methods use it, and which objects call those methods. Data used almost entirely by another class may belong there, which cuts messages between them. Moving data also changes what each class knows, so check cohesion afterwards. A faster design that mixes unrelated concerns has only moved the cost.
TRANSITION: Cut.

### Scene 42  ·  39:33 to 40:40  ·  67 sec  ·  ~163 words
VISUAL: [flow-animation] A call tree. BookingService requestBooking sends four messages. Beneath each, its helpers send one, two, one and three messages. Counters at the side show direct fan-out four and indirect fan-out eleven. A label reads "illustrative numbers".
MOTION: The four direct messages light on "direct fan-out"; the helper messages light on "indirect"; the counter reads eleven on "eleven".
AVATAR: Picture-in-picture bottom-right, methodical.
CAPTION NOTES: Spell "fan-out" as "fan out". The numbers are illustrative.
NARRATION: The third review is fan out. Fan out is the number of messages a method sends. Direct fan out counts the messages the method sends itself. Indirect fan out adds the messages sent by the methods it calls, and the ones those methods call, all the way down. Here is an illustration with made up numbers. Suppose request booking sends four messages itself. Its four helpers send one, two, one and three messages. Direct fan out is four, and indirect fan out is eleven. A method with high indirect fan out is slow, because one request triggers a long chain of work, and fragile, because a change anywhere in the chain can break it. This is the method level cousin of the efferent coupling from the design lecture. The fourth review is execution order. In a method that runs often, put cheap tests first. Check the membership status, which is in memory, before counting seats, which may need storage. Reorder only independent steps.
TRANSITION: Dissolve.

### Scene 43  ·  40:40 to 41:40  ·  60 sec  ·  ~145 words
VISUAL: [side-by-side] Left, a class diagram with a stored attribute bookedCount crossed out and labelled "defect in analysis". Right, the same attribute in a design with an invariant box "bookedCount equals the real count" and update arrows from three operations.
MOTION: The cross appears on "defect in analysis"; the invariant box builds on "invariant"; three update arrows draw on "every operation".
AVATAR: Picture-in-picture bottom-right, careful.
CAPTION NOTES: Say "derived attribute" and "cache".
NARRATION: The fifth review avoids recomputation with derived attributes. If a value is costly to compute and stable between changes, store it, and recompute only when its inputs change. This is sometimes called caching, or an active value. It deserves care, because earlier in the course you saw the opposite advice. In the class fixer exercise a stored booked count was a defect, since it could disagree with the real bookings. In design the same attribute can be a deliberate optimization, with one difference. There must be an invariant that says it always equals the real count, and every operation that changes bookings must update it. Seats taken is a natural candidate, since the session list screen needs it for every class in the week. Without that rule, the cache is simply a bug waiting for a cancellation. Cached data is a contract, not a shortcut.
TRANSITION: Cut.

### Scene 44  ·  41:40 to 42:40  ·  60 sec  ·  ~145 words
VISUAL: [side-by-side] Left, Member and NotificationPreference joined by a one to one line. Right, the preference attributes folded into Member. A stop sign below reads "unless the preference grows its own rules".
MOTION: The one to one line collapses on "merge"; the stop sign appears on "its own rules".
AVATAR: Picture-in-picture bottom-right, balanced.
CAPTION NOTES: Spell "NotificationPreference".
NARRATION: The sixth review looks at one to one associations. If each object of class A always has exactly one B, and each B belongs to exactly one A, then the link costs a lookup for no gain, and you should consider merging the two classes. Suppose each Member has exactly one NotificationPreference. Folding its few attributes into Member removes a class and a join. Do it only while the preference is simple. If it grows rules of its own, or other classes need to reuse it, the separate class was right. All six reviews share one habit. Each trades something for speed, so each should be measured where possible, recorded where it matters, and revisited when the load changes. The goal is a design that is fast enough, not as fast as possible. A design nobody can change is slow in a more expensive way.
TRANSITION: Dissolve.

### Scene 45  ·  42:40 to 43:08  ·  28 sec  ·  ~68 words
VISUAL: [slide] Recap card: "Library: you call it. Framework: it calls you. Component: published API. Six reviews. Cache needs an invariant."
MOTION: Lines build in on "you call it", "it calls you" and "six reviews"; the last line is circled on "invariant".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. A library is code you call, a framework calls your code, and a component offers a published interface. Reuse costs learning time, fit and dependence, so wrap outside parts behind an adapter. Six reviews optimize a design: access paths, attribute placement, fan out, execution order, derived attributes and one to one associations. Every optimization trades clarity for speed, and a cache needs an invariant to stay honest.
ROLE: recap
TRANSITION: Cut.

## SEGMENT 11 [content]: Method specification
### Scene 46  ·  43:08 to 44:05  ·  56 sec  ·  ~136 words
VISUAL: [chart] A four row table builds: general information, events, message passing, algorithm. Each row has what it records and the model it comes from: class diagram, use case and state machine, sequence diagram, activity diagram.
MOTION: Rows build on "general information", "events", "message passing" and "algorithm"; arrows from source models draw on "lifted from a model".
AVATAR: Picture-in-picture bottom-right, clear.
CAPTION NOTES: Say "method specification".
NARRATION: A method specification describes how to implement one method, in enough detail that a programmer can code it and a tester can check it. It has four parts, and the key idea is that each part is lifted from a model you already built. General information comes from the class diagram and the use case. Events come from the use case flows, the screens and the state machine. Message passing comes from the sequence diagram. The algorithm comes from the activity diagram and the guards of the state machine. This is efficient, because you almost never invent content for a specification. You find it in a model and copy it carefully. Write the preconditions, postconditions and error responses next to the four parts, so the programmer, the tester and the reviewer all read a single page.
TRANSITION: Cut.

### Scene 47  ·  44:05 to 45:02  ·  58 sec  ·  ~140 words
VISUAL: [side-by-side] Left, a signature card for requestBooking with parameter types and a visibility plus sign. Right, a phone screen with a Book button and a state machine fragment receiving capacityChecked.
MOTION: The card fills on "name", "parameters" and "return type"; the button highlights on "tapping Book"; the event arrow draws on "capacity checked".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "requestBooking", "BookingOutcome" and "capacityChecked".
NARRATION: General information is the identity card of the method. It records the name, the class, the visibility, each parameter with its type, the return type, and the use case or requirement the method serves. For us the method is request booking on BookingService, taking a member identifier, a session identifier and the time of the request, and returning a booking outcome. It serves the Book a Class use case. The second part, events, records what triggers the method. Mostly it is something a person does. A member selects a session and taps Book. A form is submitted. A button is clicked. It can also be a message from another object, or the passage of time. In the state machine, the same trigger shows up as an event, such as capacity checked arriving at a Requested booking. Both views must agree.
TRANSITION: Dissolve.

### Scene 48  ·  45:02 to 46:04  ·  61 sec  ·  ~148 words
VISUAL: [diagram-build] The Book a Class sequence diagram, simplified: lifelines Member app, BookingService, Membership, ClassSession, Booking. Messages are numbered one to seven in order, and the same numbers appear in a list on the right.
MOTION: Messages draw in order on "first", "then" and "finally"; each numbered line in the list lights as its arrow draws.
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "checkCapacity", "addBooking" and "waitlist".
NARRATION: Message passing is the third part. It lists the messages the method receives and the messages it sends, with their arguments and what they return, in order. All of it comes from the sequence diagram. For request booking, the method receives one message from the member app. It then sends, in order, a membership check, a create message for a new Booking, a check capacity message to the ClassSession, and then either confirm to the booking followed by add booking to the session, or waitlist to the booking. Finally it sends the notices. Notice what this does. Every message in the list is a promise that the receiving class has that operation. If the sequence diagram sends a message that no class can receive, either the specification is wrong or the class model is missing an operation. That is the sufficiency check again, applied from the other direction.
TRANSITION: Cut.

### Scene 49  ·  46:04 to 47:00  ·  57 sec  ·  ~137 words
VISUAL: [side-by-side] Left, the Book a Class activity diagram with swimlanes, two decisions and a fork. Right, six numbered structured English steps, each aligned with a node.
MOTION: Steps type in on "numbered steps"; the decision diamonds highlight on "decisions"; the fork and join pair is marked on "either order".
AVATAR: Picture-in-picture bottom-right, methodical.
CAPTION NOTES: Say "structured English".
NARRATION: The fourth part is the algorithm, and it comes from the activity diagram. Write it as numbered steps in structured English, which means plain sentences with explicit decisions and loops, no code and no ambiguity. Each decision node in the activity diagram becomes an if in your steps. The two decisions in Book a Class are whether the membership is active, and whether seats are available. The fork that adds the booking to the roster and sends the confirmation in parallel becomes two steps with a note that either order is acceptable. When a method has many conditions, a decision table can guarantee that no combination is forgotten. The test for a good algorithm is simple. A programmer who has never seen the diagrams could implement it, and a tester could derive a case for every branch.
TRANSITION: Dissolve.

### Scene 50  ·  47:00 to 47:58  ·  58 sec  ·  ~139 words
VISUAL: [whiteboard] The running Pulse whiteboard shows the specification for requestBooking as four filled boxes. Below it, a red margin note collects found conflicts, with the overlap check gap at the top.
MOTION: A tick appears beside each line on "found in a model"; a red note slides in on "not found"; the page is stamped on "one page".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Spell "requestBooking".
NARRATION: Now the consistency rule that makes specifications trustworthy. Every message must be found on the sequence diagram, every step on the activity diagram, and every guard on the state machine. A line that you cannot find in a model is either an error in the specification or evidence that a model is missing something. Do not quietly pick the answer you prefer. Write the conflict down, and take it to whoever owns the models or the requirement. For example, nothing in the Book a Class flow checks that two of a member's sessions overlap, though the case packet says double booking happens. The specification cannot invent that step, so it records the gap. The next lecture extends this form to a fuller specification, with contract and error handling written beside the four parts, and practices it on booking operations.
TRANSITION: Cut.

### Scene 51  ·  47:58 to 48:21  ·  23 sec  ·  ~55 words
VISUAL: [slide] Recap card: "Four parts: general information, events, messages, algorithm. Each from a model. Find it or flag it."
MOTION: Four parts build in on "general information", "events" and "messages"; the last line is underlined on "flag it".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. A method specification has four parts. General information, events, message passing and the algorithm, and each one is lifted from a model you already have. If you cannot find a line in a model, either fix the specification or flag the missing piece. Put the contract and the error responses beside those four parts.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 12 [example]: Pulse Fitness worked example: specifying requestBooking
### Scene 52  ·  48:21 to 49:18  ·  58 sec  ·  ~139 words
VISUAL: [whiteboard] The running Pulse whiteboard from earlier is restored: the Book a Class steps and the four sufficiency findings. A banner reads "Passes one to four on one operation".
MOTION: The four findings return one by one on "BookingService", "seatsTaken", "end time" and "freeze"; the banner slides in on "four passes".
AVATAR: Picture-in-picture bottom-right, steady.
CAPTION NOTES: Spell "BookingService", "seatsTaken", "requestBooking".
NARRATION: Let us put every pass together on one operation, the one members use most: requesting a booking. We start where we started, with sufficiency. The trace of Book a Class found four things. BookingService must be added as the facade. ClassSession needs a seats taken query. The use case has no overlap check, even though the case packet says members double book, and that is logged for the sponsor. Until the sponsor answers, ClassSession needs no end time for this operation, so we do not add one yet. And the freeze rule needs a single owner, which does not affect this operation. Notice that we did not guess. Each finding came from tracing a step, and each one has a destination: a change to the class model, a question for the sponsor, or a decision still to be made.
TRANSITION: Cut.

### Scene 53  ·  49:18 to 50:15  ·  57 sec  ·  ~138 words
VISUAL: [chart] A six row table of members: Booking status, Booking confirm, ClassSession capacity, ClassSession seatsTaken, ClassSession addBooking, BookingService requestBooking. Columns: specification and reason.
MOTION: Rows build on "status", "capacity" and "requestBooking"; the lock icon closes on "private".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "BookingStatus" and "DateTime".
NARRATION: Next the second and third passes, visibility and signatures. Booking status is private, typed as the BookingStatus enumeration. Booking confirm is public, no arguments, returns nothing, and is called by the service when seats are available. ClassSession capacity is private, read through operations. Seats taken is a public query that returns an integer, and it is the query the invariant needs. Add booking is public, takes a Booking, and returns nothing. And the facade operation, request booking, is public on BookingService. It takes a member identifier, a session identifier and the time of the request, and it returns a booking outcome. The time arrives as a parameter, so a test can supply any instant. Each line in this table is short because the earlier passes did the thinking. The table is also the interface your teammates code against.
TRANSITION: Dissolve.

### Scene 54  ·  50:15 to 51:11  ·  55 sec  ·  ~134 words
VISUAL: [slide] The facade contract as code on screen: a precondition that identifiers are known, and postconditions for each outcome kind: MembershipNotActive, Confirmed, Waitlisted, and the seat invariant.
MOTION: Postconditions appear on "lapsed", "confirmed" and "waitlisted"; a green badge appears on "returned as results".
AVATAR: Picture-in-picture bottom-right, careful.
CAPTION NOTES: Spell "MembershipNotActive".
NARRATION: Now the fourth pass, constraints. The facade's contract returns a result for each expected outcome, because the use case defines all three. If the membership is not active, the result says membership not active, and no booking exists for that member and session. If seats are available, the result says Confirmed, and the booking is Confirmed. If the class is full, the result says Waitlisted, and the booking is Waitlisted. In every case seats taken stays at most capacity. The only precondition is that the identifiers refer to a real member and a real session. A lapsed membership is a normal outcome from the second flow of the use case, and a full class is the third. Neither is an error. Unknown identifiers really are a violation of the precondition, so they are refused.
TRANSITION: Cut.

### Scene 55  ·  51:11 to 52:07  ·  56 sec  ·  ~136 words
VISUAL: [diagram-build] BookingService in the center. A facade label on it. Arrows to Booking with an observer label, and to a NotificationStrategy box marked "only if members can choose".
MOTION: The facade label lands on "Facade"; the observer arrow draws on "Observer"; the strategy box fades in on "if members really can choose".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: None.
NARRATION: Which patterns did this design use, and which did it decline? BookingService is a Facade, so the member app and the front desk console share one sequence, and neither carries its own copy. Confirmation and waitlist notices go out through Observer, so the booking announces its status change and does not name its notifier. The channel is chosen by Strategy, but only if members really can choose, and the case packet does not say they can. If it turns out there is only one channel, a plain notice method is enough. No Singleton appears, because the time is passed in. No Builder appears, because the operation has three parameters. Writing down what you declined is as useful as writing down what you adopted, because it stops the next person from reopening the question without new evidence.
TRANSITION: Dissolve.

### Scene 56  ·  52:07 to 53:05  ·  58 sec  ·  ~140 words
VISUAL: [chart] The four part specification table for requestBooking, filled in. Parts one to three are highlighted in turn.
MOTION: Parts highlight on "general information", "events" and "message passing".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "checkCapacity".
NARRATION: Here is the specification itself. General information: request booking on BookingService, with the signature above, serving Book a Class, and returning a booking outcome with a kind and a booking identifier when one exists. Events: the member selects a session and taps Book, which is a person's action, and the Booking state machine then receives capacity checked. Message passing: received, request booking from the member app. Sent, in order, a membership check to Membership, create for a new Booking, check capacity to ClassSession, then confirm to the booking and add booking to the session, or waitlist to the booking, and finally the notices. Every item in this table was copied from a model. The signature came from the class model and the passes, the events from the use case and the state machine, and the messages from the sequence diagram.
TRANSITION: Cut.

### Scene 57  ·  53:05 to 53:57  ·  52 sec  ·  ~126 words
VISUAL: [side-by-side] Left, the six numbered algorithm steps. Right, a consistency check table with rows: state machine, sequence diagram, activity diagram, class model, and a result for each.
MOTION: Steps build on "step one" through "step six"; check marks land on "state machine", "sequence" and "activity"; a flag appears on "one finding".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Spell "capacityChecked".
NARRATION: The algorithm, in six steps. One, if the member or session is unknown, refuse. Two, if the membership is not Active, return membership not active and create nothing. Three, create the booking in Requested. Four, if seats are available, confirm it, add it to the session and return Confirmed. Five, otherwise waitlist it and return Waitlisted. Six, announce the status change. Now cross check against the models. The only transitions used are Requested to Confirmed and Requested to Waitlisted on capacity checked, and both exist, so no state or transition was added. The sequence diagram sends the same messages in the same order. The activity diagram has the same two decisions. One finding remains to log, the missing overlap check, and it goes to the sponsor.
TRANSITION: Dissolve.

## SEGMENT 13 [mistakes]: Common mistakes
### Scene 58  ·  53:57 to 54:50  ·  53 sec  ·  ~129 words
VISUAL: [side-by-side] Left, a class with a beautifully specified method on a doubtful class and an arrow marked "wasted". Right, a class with a String status and a typo.
MOTION: The wasted arrow flashes on "wasted work"; the typo is highlighted on "typo becomes a valid state".
AVATAR: Picture-in-picture bottom-right, candid.
CAPTION NOTES: None.
NARRATION: Five mistakes come up again and again. The first is adding detail before checking sufficiency. A beautifully specified method on a class that should not exist, or a contract that needs a query the class lacks, is wasted work. Trace one use case through the classes first, and log what you find. The second is making everything public, or storing a status as a string. Without a gate and a type, no rule can be enforced in one place, and a typo becomes a valid state. Hide attributes by default, let operations guard the rules, and use an enumeration. Both mistakes share a root. They treat the class model as finished when it is only a draft, and they let detail pile up on top of an unchecked foundation.
TRANSITION: Cut.

### Scene 59  ·  54:50 to 55:48  ·  58 sec  ·  ~140 words
VISUAL: [slide] Two cards. Card one: "Silent repair" with a bad value being clamped quietly. Card two: "Pattern first" with a pattern name searching for a problem.
MOTION: The clamp animation runs on "quietly clamping"; the search icon spins on "looking for a problem".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: The third mistake is writing a precondition and then handling a violation silently inside the method, for example quietly clamping a bad value. A silent repair hides the caller's defect and makes behavior depend on luck. Decide on purpose. Refuse the call, tell the person, or widen the contract, and write down which. The fourth mistake is choosing a pattern first and looking for a problem afterward. Someone learns Observer on Tuesday and discovers a need for it on Wednesday. Reverse the order. Name the problem, sketch the structure, state the cost, and accept plain code when no recurring problem exists. A pattern that solves a problem you do not have is not a design improvement. It is extra classes that every new developer must learn, on a project with a fixed budget and a deadline that does not move.
TRANSITION: Dissolve.

### Scene 60  ·  55:48 to 56:44  ·  56 sec  ·  ~135 words
VISUAL: [side-by-side] Left, a stored derived attribute with no rule, drifting away from the true count. Right, a measured profile chart pointing at one hot method.
MOTION: The stored number drifts on "disagree"; the chart bar highlights on "measure first".
AVATAR: Picture-in-picture bottom-right, steady.
CAPTION NOTES: None.
NARRATION: The fifth mistake is optimizing by habit. Each of the six reviews trades clarity or flexibility for speed. A stored derived value that nothing keeps correct is not an optimization. It is a defect that will appear the first time a booking is cancelled and the count is not updated. Measure first where you can. Find the screen or the operation that is actually slow, change that, and write down what you traded. A related habit is worth keeping. When two models disagree, or a specification line has no home in any model, record the conflict instead of choosing silently. The point of this whole lecture is that silences in a specification become defects later, and the cheapest time to find a silence is now, with a pencil and the people who own the answer.
TRANSITION: Cut.

## SEGMENT 14 [summary]: Summary and what comes next
### Scene 61  ·  56:44 to 57:41  ·  57 sec  ·  ~137 words
VISUAL: [slide] A summary slide with five lines: four passes, contracts and OCL, seven patterns, reuse and optimization, method specification.
MOTION: Lines build in on "four passes", "contract", "seven patterns" and "method specification".
AVATAR: Picture-in-picture bottom-right, warm and unhurried.
CAPTION NOTES: Expand OCL as Object Constraint Language.
NARRATION: Let us pull the lecture together. Class and method design turns analysis models into specifications a programmer can code from and a tester can check. Four passes add the detail. Check that classes are necessary and sufficient, set visibility, write signatures, and design constraints. Preconditions, postconditions and invariants form a contract. The caller owes the first, the supplier owes the second, and every operation keeps the third. A violation is answered by refusing the call, telling the person, or widening the contract, and the Object Constraint Language writes all of it precisely. Seven patterns give you vocabulary for recurring problems. Singleton, Builder and Factory create objects. Facade and Adapter shape structure. Strategy and Observer organize behavior. Libraries, frameworks and components give further reuse at a price, and six reviews optimize a design by trading clarity for speed.
TRANSITION: Cut.

### Scene 62  ·  57:41 to 58:38  ·  58 sec  ·  ~139 words
VISUAL: [slide] A next lecture card: "Lecture 10B: Applying patterns and writing method specifications. A workshop." Beneath it, a small list: force before pattern, plain alternative, full method specification, contracts to tests.
MOTION: The card slides in on "workshop"; the list builds on "force", "plain alternative" and "full method specification".
AVATAR: Full-screen presenter, warm and direct.
CAPTION NOTES: Say "ten B". Spell "Pulse Fitness".
NARRATION: A method specification gathers general information, events, messages and an algorithm from models you already have, and it exposes the gaps in those models. That is the thread through this whole lecture. Next time is lecture ten B, a workshop on applying patterns and writing method specifications for Pulse Fitness. You will decide, for new problems, whether a pattern earns its place or plain code wins, and you will see the code beside the diagram. Then you will write a fuller specification, with contract and error handling beside the four parts, for booking operations. Bring your contract for add booking and the findings from today's activity, because the workshop builds on both. Assignment five asks you to apply patterns to scenarios of your own, so start noticing good candidates in the case packet now. See you in the workshop.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: Week 10 Lecture A, Class and method design: specifications, patterns, contracts.
- Objectives list: the five outcomes in order, with the Next tag for lecture 10B.
- Levels of abstraction ladder: system, package, class and object, attribute, method, with a Libraries box.
- The four passes: necessary and sufficient, visibility, signatures, constraints.
- Contract table: precondition, postcondition, invariant, with when it must hold and whose duty it is.
- The addBooking contract in OCL style with named clauses, and a note that it was not run through an OCL tool.
- Seven pattern recap table: problem, structure and cost for each pattern.
- Fan-out illustration: direct four, indirect eleven, marked as illustrative numbers.
- The requestBooking four-part specification table and the six numbered algorithm steps.
- Lecture 10B preview card: Applying patterns and writing method specifications, a workshop.

## ASSETS NEEDED
- Export diagrams from the site: w10a-abstraction-levels.svg, w10a-contract-timeline.svg and w10a-pattern-families.svg.
- Screen-record the pattern-cards widget twice: the Contract builder tab (tick clauses, watch results, textbook answer) and the Pattern cards tab (flip cards, Quiz me).
- Reuse the Lecture 7A Book a Class sequence and activity diagrams (w07a-book-class-sequence.svg and w07a-book-class-activity.svg) for the method specification scenes.
- B-roll idea: over-the-shoulder shots of two developers reading the same class diagram and pointing at the one-word operation name.
- A running Pulse Fitness whiteboard graphic that carries the Book a Class steps, the four findings and the requestBooking specification across scenes.

## CHAPTER LIST
- 00:00 Cold open: Two developers, one silent specification
- 00:58 What you will be able to do
- 01:48 Levels of abstraction and the first three passes
- 08:17 Constraints: preconditions, postconditions and invariants
- 13:25 Contracts and the Object Constraint Language
- 19:43 Pause and try: what does this contract miss?
- 21:55 Reuse and creational patterns
- 28:13 Structural and behavioral patterns
- 34:25 Pause and try: three patterns, one message
- 36:34 Libraries, frameworks, components and optimizing the design
- 43:08 Method specification
- 48:21 Pulse Fitness worked example: specifying requestBooking
- 53:57 Common mistakes
- 56:44 Summary and what comes next

