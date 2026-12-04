# Week 10 · Lecture A script: Class and method design: specifications, patterns, contracts

STATUS: deck-based
WORDS: 8466
RUNTIME: 62:23

## SEGMENT 1 [cold-open]: Two developers, one cancel button
### Scene 1  ·  00:00 to 01:10  ·  70 sec  ·  ~168 words
VISUAL: [side-by-side] Two developer cards under one shared class diagram that shows Booking with a cancel operation. Left card: "Member app: cancel works on any booking." Right card: "Front desk: cancel refuses after class starts." A cycling-class clock reads ten minutes past the start.
MOTION: The class diagram appears on "same class diagram"; the two assumptions slide in from opposite sides on "assumes"; a red alert reading "waitlist message for a class already underway" drops in on "already underway".
AVATAR: Full-screen presenter for the first sentences, then picture-in-picture bottom-right. Warm, a little wry.
CAPTION NOTES: Spell "Pulse Fitness" exactly. This story is invented for the course; show a small label saying "illustrative scenario".
NARRATION: Imagine two developers at Pulse Fitness, working from the same class diagram. The diagram says Booking has an operation called cancel. That is all it says. The member app developer assumes cancel works on any booking and simply marks it cancelled. The front desk developer assumes cancel refuses once the class has started. Ten minutes into a cycling class, a member taps cancel in the app. The app accepts it. The seat goes back to the waitlist, and a waiting member gets a message inviting them to a class that is already underway. Nobody wrote a bug, exactly. Each developer filled a gap in the specification with a reasonable guess. Today is about closing those gaps on paper, before the code exists. We will add specifications to classes and methods: visibility, signatures, and the rules every method promises to keep. We will borrow proven designs called patterns. And we will write contracts that say, precisely, who owes what. Let's start with how much detail a class really needs.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:10 to 02:08  ·  58 sec  ·  ~141 words
VISUAL: [slide] Five numbered objectives build one at a time, with a Lab 04 badge and a "Next: 10B workshop" tag in the corner.
MOTION: Each objective builds in on its number; the Lab 04 badge slides in on "lab four".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Say "lab four" and "ten B". Spell "Singleton, Builder, Factory, Facade, Adapter, Strategy, Observer". Expand OCL as Object Constraint Language.
NARRATION: By the end of this lecture you should be able to do five things. First, review a class model for necessary and sufficient classes, attributes and methods, then finalize visibility and the signature of each method. Second, write preconditions, postconditions and invariants for an operation, in plain language and in basic Object Constraint Language, and choose how a violation is handled. Third, choose among Singleton, Builder, Factory, Facade, Adapter, Strategy and Observer from a problem description, and state the structure and one trade off of each. Fourth, tell a library from a framework and a component, and apply six optimization checks without optimizing too early. Fifth, write a method specification from a sequence diagram and an activity diagram. Lab four, the coupling and cohesion analyzer, is due this week. Lecture ten B is a workshop where you apply all of this.
TRANSITION: Cut.

## SEGMENT 3 [content]: Levels of abstraction and the first three specifications
### Scene 3  ·  02:08 to 03:02  ·  54 sec  ·  ~131 words
VISUAL: [diagram-build] A ladder builds from the top: System, Package, Class, Attribute and Method, with a Library box beside Package labelled "written by someone else". A highlight bracket marks the bottom two rungs.
MOTION: Rungs appear top to bottom on "several levels"; the Library box slides in on "somebody else wrote"; the bracket closes on the bottom two rungs on "two lowest rungs".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Expand UML as Unified Modeling Language on first use. Say "lecture eight A" and "week six".
NARRATION: A system can be described at several levels, and each level answers a different question. The whole system divides into packages, and packages hold classes. A class describes the objects that exist at run time, and inside the class sit attributes, which hold data, and methods, which hold behavior. A library is simply a package that somebody else wrote. Lecture eight A worked at the package level. We asked which classes belong together and which layers may depend on which. Today we work on the two lowest rungs of that ladder. What exactly must each class, attribute and method look like, and what does each one promise? The Unified Modeling Language, or UML, already has notation for much of it, and you used some in the class diagrams of week six.
TRANSITION: Push.

### Scene 4  ·  03:02 to 04:08  ·  66 sec  ·  ~159 words
VISUAL: [slide] Two arrows pointing in opposite directions across a model card. Top arrow "Necessary: does every member trace to a need?" Bottom arrow "Sufficient: does every need have a home?" Below, four decision chips: add, remove, move, keep with a reason.
MOTION: The top arrow draws on "necessary"; the bottom arrow draws on "sufficient"; the four chips pop in one by one on "add, remove, move".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "necessary and sufficient". None else.
NARRATION: The first specification pass is a review, and it asks two questions in opposite directions. Necessary: does every class, attribute and method exist because a use case step, a message or a requirement needs it? Sufficient: does every use case step, message and event have a home in the model? Do the first by picking a member and asking who uses it. A draft that adds a favorite instructor to Member is a fine example, if no use case ever reads it. Somebody will implement, test and store it for nothing. Do the second by walking a rule through the model and watching for the place where it runs out of data. With both questions, end in a decision: add, remove, move, or keep with a reason written down. A model should not be larger than the problem. It also must not be smaller. You used the same two directions in lecture six B and in lecture eight A.
TRANSITION: Cut.

### Scene 5  ·  04:08 to 05:17  ·  69 sec  ·  ~166 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard begins. The Booking state machine guard "check in before class end" is circled; an arrow points to the ClassSession box, which lists topic, startTime, capacity. A red question mark sits where an end time should be, then a green "durationMinutes" appears.
MOTION: The guard is circled on "before the class ends"; the red question mark pulses on "no end time"; the green attribute writes itself on "adds a duration".
AVATAR: Picture-in-picture bottom-right, a little investigative.
CAPTION NOTES: Spell "ClassSession", "startTime" and "durationMinutes" as single words. Say "Assignment four".
NARRATION: Here is the sufficiency check on Pulse Fitness. The Booking state machine from week seven says a member may check in on class day, before the class ends. Both that rule and the no show rule need to know when the class ends. Now look at ClassSession from the Assignment four key. It stores a start time, a capacity and a topic. There is no end time. The rule has no data to stand on. So the design adds a duration, or an end time, to ClassSession. Notice what the check did not require. Waitlist order can come from the time a booking was created. Elite priority can be reached by walking from the booking to the member to the membership. Those facts already have homes. Two more questions belong here. Is each fact in the right class? And does each method receive only what it needs? A cancel that takes the member and the session as parameters is asking for what the booking already knows.
TRANSITION: Dissolve.

### Scene 6  ·  05:17 to 06:17  ·  60 sec  ·  ~146 words
VISUAL: [side-by-side] Left: four mini UML members with plus, minus, number sign and tilde marks. Right: a four-row language grid: Java, C plus plus, C sharp, Python, each with a one-line meaning of protected or private.
MOTION: The four symbols appear one by one on "a plus means public"; the language rows slide in on "In Java"; the Python row dims to grey on "enforces nothing".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "C plus plus" and "C sharp". Spell "protected", "private", "public".
NARRATION: The second pass is visibility. For every attribute and method, decide which other code may touch it. UML marks this with a symbol in front of the member. A plus means public, a minus means private, a number sign means protected, and a tilde means package. The meaning comes from the programming language. In Java, private means the class only, and protected means subclasses and also every class in the same package, and there is a package level by default. In C plus plus, protected means subclasses and declared friends. C sharp adds an internal level for the same assembly. Python enforces nothing, and relies on a leading underscore as a polite request. So when your design says protected, say what you mean. A good default is the least visibility that works. Attributes private. Operations public only when other classes are meant to rely on them.
TRANSITION: Cut.

### Scene 7  ·  06:17 to 07:17  ·  60 sec  ·  ~146 words
VISUAL: [diagram-build] The w10a-class-specified.svg diagram builds: the Booking class box appears, then callouts one and two light up on the status attribute and the four public operations.
MOTION: The Booking box draws on "apply that to Booking"; callout one pulses on "private"; callout two pulses on "legal ways to change status".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "setStatus", "confirm", "waitlist", "cancel", "checkIn".
NARRATION: Apply that to Booking. The status attribute is private, so that nothing outside the class can skip the state machine. Confirm, waitlist, cancel and check in are public, because they are the legal ways to change status. A helper that recomputes seat counts inside ClassSession would be private. Staff contact information could be protected, so subclasses can use it. Now a trap. Some designers make every attribute private, then add a public getter and a public setter for each one, and feel tidy. That is public visibility in disguise. A setStatus method lets anybody put a booking into any state, which is exactly what private was supposed to prevent. Prefer operations that mean something in the business. Confirm says what happened. Set status says nothing. If you can describe an operation with a verb from a use case, it is probably the right one to expose.
TRANSITION: Cut.

### Scene 8  ·  07:17 to 08:12  ·  54 sec  ·  ~131 words
VISUAL: [diagram-build] Same class-specified diagram: callout three highlights the cancel signature, with the pieces labelled name, parameter list, return type. Below it, an overloading strip shows cancel with one parameter and cancel with two.
MOTION: The signature line is underlined in three colors on "name plus its parameter list"; the second cancel version slides in on "overloading"; a Python badge fades in on "default value".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "requestedAt" as one word. Say "C plus plus".
NARRATION: The third pass is the method signature. A signature is the name of the method plus its parameter list: how many parameters, in what order, and of what types. In Java and C plus plus, the compiler does not use parameter names or the return type to tell methods apart. UML still writes both, because a human reader needs them. Two methods in one class can share a name if their signatures differ. That is overloading. Cancel with a request time, and cancel with a request time and a reason, can live side by side. Overloading is not overriding. Overriding is a subclass redefining a method with the same signature. Overload when the versions do the same conceptual job. Python has no overloading by signature, so it uses a default value.
TRANSITION: Dissolve.

### Scene 9  ·  08:12 to 09:04  ·  52 sec  ·  ~126 words
VISUAL: [side-by-side] Left, a book method with five positional parameters, four strings, with two arguments swapped and a red "compiles, books the wrong thing". Right, three repairs: fewer parameters, distinct types, a builder.
MOTION: The swap animates on "swap two arguments"; the red label appears on "wrong thing"; the three repairs appear one by one on "fewer parameters".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Say "connascence of position" and "lecture eight A".
NARRATION: Signature design is also dependency design. Imagine a book method with five positional parameters, four of them strings. Swap two arguments and it still compiles. It simply books the wrong thing. That is connascence of position from lecture eight A, and a design can weaken it. Use fewer parameters. Use distinct types, so a member identifier cannot be passed where a session identifier belongs. Or collect options in a builder, which we meet shortly. And notice that the cancel method we have been using takes the request time as a parameter, instead of reading the system clock. That small choice keeps a hidden input out of the method, and it makes the method easy to test, because a test can pass in any time it likes.
TRANSITION: Cut.

### Scene 10  ·  09:04 to 09:28  ·  24 sec  ·  ~58 words
VISUAL: [slide] Recap card: "Levels: system, package, class, attribute and method. Pass one: necessary and sufficient. Pass two: least visibility that works. Pass three: signature, count, order, types."
MOTION: Four lines build in on "pass one", "pass two" and "pass three"; a tick lands on "least visibility".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Quick recap. Design works down a ladder from system to package to class to attribute and method, and today we work at the bottom. Pass one checks necessary and sufficient. Pass two sets visibility, using the least that works. Pass three fixes signatures: name, then parameter count, order and types. And parameters are a place where dependencies hide.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 4 [content]: Constraints: preconditions, postconditions and invariants
### Scene 11  ·  09:28 to 10:19  ·  51 sec  ·  ~123 words
VISUAL: [timeline] A horizontal timeline of one method call with three marks: just before the call, during, just after. Labels: precondition before, postcondition after, invariant before and after, with a dashed gap inside the call where the invariant may be briefly false.
MOTION: The timeline draws left to right on "timing"; the precondition label lands on "caller's homework"; the postcondition label lands on "supplier's promise"; the invariant band spans both ends on "class's own rule".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "precondition", "postcondition", "invariant".
NARRATION: The fourth pass writes down the rules that objects must keep. There are three kinds, and the difference between them is timing. A precondition must be true when a method is called. It restricts what callers may do. A postcondition is what the method guarantees when it returns, provided the precondition held. An invariant is a condition about an object that holds whenever no operation on that object is in progress. Before every call, after every return. It may be briefly false inside a method while the method works, but never when the method finishes. Here is a way to remember them. The precondition is the caller's homework. The postcondition is the supplier's promise. The invariant is the class's own rule about itself.
TRANSITION: Cut.

### Scene 12  ·  10:19 to 11:15  ·  57 sec  ·  ~137 words
VISUAL: [whiteboard] On the Pulse Fitness whiteboard, the Booking state machine's two memberCancels arrows are highlighted, and beside them the sentence "pre: Waitlisted, or Confirmed and class not yet started" is written. A CheckedIn state is crossed out.
MOTION: The two arrows are highlighted on "state machine"; the precondition sentence writes in on "one sentence"; the CheckedIn state is struck through on "owes the caller nothing".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "memberCancels". Say "week seven".
NARRATION: Take Booking cancel. When may it be called? The state machine from week seven gives the answer. A waitlisted booking can be cancelled by the member at any time. A confirmed booking can be cancelled only before the class starts. As a precondition, that is one sentence. The booking is waitlisted, or it is confirmed and the class has not started. Notice we did not invent a rule. We moved a guard from the state diagram into the specification of the method, where the programmer will see it. Notice also what is not allowed. A checked in booking cannot be cancelled by a member. Under this precondition, calling cancel on one is a broken contract, and the method owes the caller nothing. That sentence matters. A precondition protects the supplier from having to handle every possible mess.
TRANSITION: Cut.

### Scene 13  ·  11:15 to 12:08  ·  53 sec  ·  ~127 words
VISUAL: [diagram-build] Two seat counters for a class: a bar showing twenty seats with the confirmed seats filled, and a line at capacity. A cancel call removes one filled seat, and a small arrow shows the next waitlisted member moving up.
MOTION: A seat empties on "one more free seat"; the waitlist arrow moves up on "next member in line"; the capacity line glows on "never exceeds the capacity".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "ClassSession". Say "confirmed and checked in".
NARRATION: Now the postcondition. After cancel returns, the status is Cancelled. And if the booking had been confirmed, the class has one more free seat. That second clause is a promise about another object, and it is the one that makes the waitlist work, because a freed seat is what lets the next member in line move up. Then the invariant, which belongs to ClassSession. The number of confirmed and checked in bookings never exceeds the capacity. Every operation that touches bookings must leave that true. Cancel preserves it, by reducing the count. Confirm preserves it only if someone checked for space first. You can see how a good invariant tests a design. If you cannot say how an operation keeps it true, the operation is not finished.
TRANSITION: Dissolve.

### Scene 14  ·  12:08 to 13:05  ·  57 sec  ·  ~138 words
VISUAL: [diagram-build] The w10a-contract.svg diagram builds: MemberApp calls Booking with cancel, the three cards appear beneath one at a time.
MOTION: The call arrow draws on "client, which is the caller"; the three cards light in turn on "precondition fails", "postcondition fails" and "invariant fails".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "Bertrand Meyer". Say "design by contract".
NARRATION: Think of every call as a contract between a client, which is the caller, and a supplier, which is the object whose method runs. The idea is called design by contract, and it comes from the work of Bertrand Meyer. It makes blame precise. If a precondition fails, the bug is in the caller, or a person gave bad input. If a postcondition fails, the supplier is wrong. If an invariant fails, the class is wrong. That precision is worth a great deal when something breaks at the front desk on a Saturday morning. One more rule, for inheritance. A subclass that overrides a method must keep the parent's contract. It may accept more than the parent did, a weaker precondition. It may promise more, an equal or stronger postcondition. It may never demand more or promise less.
TRANSITION: Cut.

### Scene 15  ·  13:05 to 14:05  ·  60 sec  ·  ~144 words
VISUAL: [side-by-side] Three cards: "Refuse the call", "Tell the person", "Recover by a documented rule", and a fourth red card "Carry on silently" with a cross.
MOTION: The three cards appear left to right on "three honest options"; the red card drops in on "never choose".
AVATAR: Picture-in-picture bottom-right, serious.
CAPTION NOTES: None.
NARRATION: The designer must also decide what the system does when a constraint fails. That is part of the specification, not an afterthought. There are three honest options. First, refuse the call. The method stops, raises an error, and leaves the object exactly as it was. That suits cases where the caller is another part of the program, because it exposes the bug near its source. Second, tell the person and let them fix it. People make mistakes with input all the time, and that is normal, not exceptional. The screen checks at the boundary, explains the problem, and offers another choice. Third, recover by a documented rule, which widens the contract so the situation is no longer a violation. And the option you must never choose is to carry on as though nothing happened, because the next failure will appear far from its cause.
TRANSITION: Cut.

### Scene 16  ·  14:05 to 14:58  ·  53 sec  ·  ~129 words
VISUAL: [chart] Three rows: "Full class" labelled expected, branch of the contract; "Cancel after class start" labelled user error, screen explains; "Twenty one of twenty seats" labelled defect, fail loudly and log. Each row shows who caused it and how often.
MOTION: Row one slides in on "booking a full class"; row two on "ten minutes after class began"; row three on "defect".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "requestBooking".
NARRATION: How do you choose? Ask whether the situation is expected. Booking a full class is expected. So requestBooking does not fail. Its postcondition says the booking ends up confirmed or waitlisted, and the full class is simply a branch. A member cancelling ten minutes after the class began is a predictable user error. The screen should say the class has started, and the method refuses, and nothing changes. And a class showing twenty one confirmed seats out of twenty is not a user error at all. It is a defect, so the system should fail loudly and write to a log, because somebody confirmed a booking without checking for space. Same constraint language, three different responses. The response follows from who caused the violation and how often it happens.
TRANSITION: Cut.

### Scene 17  ·  14:58 to 15:18  ·  20 sec  ·  ~49 words
VISUAL: [slide] Recap card: "Pre: caller's duty. Post: supplier's promise. Invariant: the class's rule. Handle: refuse, tell, or recover. Never carry on."
MOTION: Five lines build in on "pre", "post" and "invariant"; a red cross lands on "never carry on".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. A precondition is the caller's duty, a postcondition is the supplier's promise, and an invariant is the class's own rule. A violation points at a different party each time. Handle it by refusing, by telling the person, or by widening the contract, and never by carrying on silently.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 5 [pause]: Pause and try: a contract for addBooking
### Scene 18  ·  15:18 to 17:37  ·  139 sec  ·  ~46 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card showing the ClassSession box with an addBooking operation, two blank lines labelled Precondition and Postcondition, and a countdown ring.
MOTION: The question appears on "pause the video"; the countdown ring fills over the pause on "two minutes".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "addBooking" and "ClassSession" as single words.
NARRATION: Pause the video and try this. ClassSession has an operation called addBooking, which takes a booking and adds it to the session. In plain language, write one precondition and one postcondition. Then say who is at fault if the precondition is false. You have two minutes.
PAUSE: 120
QUESTION: ClassSession has an operation addBooking(b : Booking) that adds a booking to the session. In plain language, write one precondition and one postcondition for it. Then say who is at fault if the precondition is false.
REVEAL: Precondition: the session has space, meaning seats taken is less than capacity, and this booking is not already in the session. Postcondition: seats taken has gone up by exactly one and the session now contains the booking. If the precondition is false, the caller is at fault, because it should have asked hasSpace first. In a real system the check and the add must happen as one indivisible step, or two members tapping Book for the last seat can break the invariant.
TRANSITION: Dissolve.

## SEGMENT 6 [content]: Design patterns and the creational three
### Scene 19  ·  17:37 to 18:32  ·  55 sec  ·  ~133 words
VISUAL: [whiteboard] The Pulse Fitness whiteboard shows the ClassSession box. Beside it the answer builds: "pre: seats taken less than capacity, and not already added", "post: seats taken up by one, booking is in the session". Two seat icons race toward the last seat, with a red "invariant broken".
MOTION: The precondition writes in on "the session has space"; the postcondition writes in on "gone up by exactly one"; the two seat icons collide on "last seat at the same moment".
AVATAR: Picture-in-picture bottom-right, explanatory, then a shift to a more forward look on the last sentence.
CAPTION NOTES: Spell "addBooking" and "hasSpace".
NARRATION: Here is the answer to that pause. The precondition for addBooking is that the session has space, and that this booking is not already in it. The postcondition is that seats taken has gone up by exactly one, and the session now contains the booking. If the precondition is false, the caller is at fault, because it should have asked for space first. And notice a subtle thing. When two members tap Book for the last seat at the same moment, checking for space and adding the booking have to happen as one indivisible step. Otherwise both checks pass, both bookings are added, and the invariant breaks. A contract exposes concurrency problems that a diagram hides. Now we turn from specifying one class to reusing designs that other people have already worked out.
TRANSITION: Dissolve.

### Scene 20  ·  18:32 to 19:29  ·  57 sec  ·  ~138 words
VISUAL: [slide] A definition card builds word by word: "A reusable solution to a general design problem in a context." Beside it, four labelled parts: Problem, Structure, Example, Consequences, with Consequences highlighted.
MOTION: The definition builds in on "general design problem"; the four parts fall into place on "same parts every time"; the Consequences part pulses on "stops you from overusing".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Spell "design pattern".
NARRATION: A design pattern is a reusable solution to a general design problem in a context. Read that slowly. A general problem, so it recurs. In a context, so it comes with conditions. A solution, so it is a structure of classes and the way they collaborate, not a finished piece of code. It is not a library you import, and you cannot copy and paste it. A pattern description has the same parts every time: the problem, the structure, an example, and the consequences. The last part is the one beginners skip, and it is the one that stops you from overusing patterns. Every pattern costs something. More classes, more indirection, more to explain to the next developer. If you apply a pattern to a problem you do not have, you have bought the cost without the benefit.
TRANSITION: Cut.

### Scene 21  ·  19:29 to 20:22  ·  53 sec  ·  ~128 words
VISUAL: [slide] A catalog shelf with a book labelled "Design Patterns, 1994" and three drawers: Creational, Structural, Behavioral. Seven pattern names sort into the drawers: Singleton, Builder, Factory; Facade, Adapter; Strategy, Observer.
MOTION: The book slides in on "nineteen ninety four"; the three drawers open on "three families"; the seven names fly into drawers on "seven of them".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "nineteen ninety four". Spell "Gang of Four".
NARRATION: The best known catalog is the book Design Patterns, published in nineteen ninety four by four authors who are nicknamed the Gang of Four. It describes twenty three patterns in three families. Creational patterns are about how objects get made. Structural patterns are about how classes and objects are put together. Behavioral patterns are about how objects communicate and share work. We will take seven of them, in three groups. Creational: Singleton, Builder and Factory. Structural: Facade and Adapter. Behavioral: Strategy and Observer. For each one you get the same four things: the problem, the structure in UML, a Pulse Fitness example, and the cost. By the end you should be able to say not only which pattern fits a problem, but also when none should be used.
TRANSITION: Cut.

### Scene 22  ·  20:22 to 21:16  ·  53 sec  ·  ~129 words
VISUAL: [diagram-build] From w10a-patterns-creational.svg, the Singleton row builds: SettingsScreen, an arrow labelled getInstance, then the AppSettings class with underlined static members, and the note.
MOTION: The AppSettings box draws on "private constructor"; the underlines appear under static members on "public static operation"; the note slides in on "nobody writes new".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "AppSettings" and "getInstance".
NARRATION: Singleton first. The problem: exactly one object of a class must exist, and every part of the system must reach that same object. The structure is simple. The class has a private constructor, so nobody can write new. It keeps its single instance in a private static attribute, and it offers a public static operation, usually called getInstance, that returns it. In UML, static members are underlined. For Pulse Fitness, imagine an AppSettings object holding the payment gateway address and the timeouts, loaded once at startup. Every module calls AppSettings dot getInstance and sees the same values. There is no second copy that could drift out of step. Look at the diagram. SettingsScreen depends on AppSettings through the getInstance call, and the note reminds us that nobody writes new.
TRANSITION: Cut.

### Scene 23  ·  21:16 to 22:06  ·  50 sec  ·  ~121 words
VISUAL: [side-by-side] Left: "Singleton as a hidden global" with arrows from many classes straight to AppSettings, unlabelled. Right: "Create once, pass in" with a startup box handing AppSettings to three classes through their constructors.
MOTION: The many arrows spray out on "hidden global"; the right-hand handoff animates on "pass it to the classes that need it".
AVATAR: Picture-in-picture bottom-right, a little cautionary.
CAPTION NOTES: Say "common coupling" and "lecture eight A".
NARRATION: Now the price, because Singleton is the most overused pattern in the catalog. It creates a hidden global. Any class can reach it without saying so in its parameters, which is the common coupling we met in lecture eight A. Tests find it hard to swap in a fake. And with several threads, two can race to create the instance. Before you reach for a singleton, ask whether the real requirement is one copy, or one copy reachable from anywhere. If it is only one copy, create the object once at startup and pass it to the classes that need it. Same single instance, no hidden global. Keep Singleton for cases where being single is a rule of the problem itself.
TRANSITION: Cut.

### Scene 24  ·  22:06 to 23:12  ·  66 sec  ·  ~160 words
VISUAL: [diagram-build] The Builder row builds: ScheduleScreen, ClassSessionBuilder with five operations, an arrow labelled create to ClassSession. A form sketch on the left shows three required fields and several optional ones.
MOTION: The form appears on "studio manager scheduling a class"; the setters chain on "every setter returns the builder"; the build call stamps a green tick on "valid state".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "ClassSessionBuilder", "startsAt". Expand "Gang of Four".
NARRATION: Builder next. The problem: an object has many parts or optional settings, and a constructor with a long parameter list invites mistakes. A studio manager schedules a class. Studio, topic and start time are required. Instructor, capacity and a repeat pattern are optional. A constructor taking all of those means callers pass nulls in the right positions, and sooner or later in the wrong ones. A builder collects the parts through named steps, studio, topic, starts at, capacity, and finishes with a build call that creates the product. In the modern fluent form, every setter returns the builder, so the calls chain. The original Gang of Four form adds a director and a builder interface. For ClassSession, the builder applies defaults, such as the average capacity of twenty from the case packet, and build refuses a capacity of zero. The object is only ever created in a valid state, so a builder is a natural place to enforce an invariant.
TRANSITION: Cut.

### Scene 25  ·  23:12 to 24:12  ·  60 sec  ·  ~145 words
VISUAL: [side-by-side] Left, three callers each with its own if-else on a tier code, one marked "forgotten". Right, the same three callers calling one MembershipFactory box, which returns a Membership with a rules badge.
MOTION: The three if-else boxes appear on "three edits"; one turns red on "one forgotten edit"; the factory collapses them into one box on "one call each".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "MembershipFactory", "ClassSpot", "TierRules".
NARRATION: Factory. The problem: callers should not decide which concrete class or configuration to create, and that decision keeps changing. Pulse sells Basic, Premium and Elite tiers, and they differ in which classes a member may book and whether the waitlist gives priority. Suppose the sign up screen, the data import from ClassSpot, and the upgrade flow each contain their own if and else on the tier code. When Elite changes, that is three edits and one forgotten edit. A MembershipFactory has a create operation, often static, that takes the tier and the member and returns a Membership with the right rules attached. The three callers make one call each. One design detail is worth noticing. Members can change tier, and an existing object cannot change its class. So the factory attaches tier rules to a Membership, rather than creating a different class for each tier.
TRANSITION: Cut.

### Scene 26  ·  24:12 to 24:59  ·  47 sec  ·  ~114 words
VISUAL: [side-by-side] Two columns: "Builder: one object, many optional parts, several steps" and "Factory: one choice among kinds, one call". Beneath, the full creational diagram with the static members underlined.
MOTION: The columns slide in on "easy to blur"; the full diagram fades in on "side by side".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "Factory Method" and "Abstract Factory".
NARRATION: The catalog has two formal variants of factory. In Factory Method, a subclass decides what to create. In Abstract Factory, one factory makes a whole family of related products. What we drew is the simple factory that most teams use day to day: one class, one create operation. Its weakness is that the if and else chain it hides can grow, so split it when it does. Builder and Factory are easy to blur, so here is a test. A builder assembles one object from many optional parts, in several steps. A factory makes one choice among kinds, in a single call. The diagram shows all three side by side, with static members underlined.
TRANSITION: Cut.

### Scene 27  ·  24:59 to 25:21  ·  22 sec  ·  ~52 words
VISUAL: [slide] Recap card: "Pattern: named solution, structure, cost. Singleton: one instance, hidden global. Builder: many options, validates. Factory: one place chooses what to create."
MOTION: Four lines build in on "singleton", "builder" and "factory".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. A pattern is a named solution to a recurring problem, with a structure and a cost. Singleton gives one shared instance, and a hidden global as the price. Builder assembles an object with many options and can enforce its invariants. Factory moves the choice of what to create into one place.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 7 [content]: Structural and behavioral patterns
### Scene 28  ·  25:21 to 26:17  ·  56 sec  ·  ~135 words
VISUAL: [flow-animation] Two screens, MemberApp and FrontDeskConsole, each firing the same five-step sequence at four classes: Membership, ClassSession, Booking, NotificationGateway. One screen skips the capacity step and a red flag appears. Then both screens call a single BookingFacade, which fires the sequence once.
MOTION: The five calls fly out on "check the membership"; the red flag appears on "forgets the capacity check"; the facade box drops between screens and classes on "a class with a few simple operations".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "BookingFacade", "bookClass", "cancelBooking", "checkIn". Say "lecture eight A".
NARRATION: Now the structural patterns, which are about how classes fit together. Facade first. The problem: a group of collaborating classes is hard to use correctly, and many callers repeat the same sequence of calls. Booking a class is exactly that. Check the membership, check capacity, create the booking, confirm or waitlist it, and send a message, in that order. If the member app and the front desk console each write that sequence themselves, sooner or later one of them forgets the capacity check. A facade is a class with a few simple operations that calls the classes behind it. BookingFacade offers bookClass, cancelBooking and checkIn. Callers depend on the facade only, and in UML the dependency arrows run from the facade to the classes it coordinates. The BookingService from lecture eight A plays this role.
TRANSITION: Cut.

### Scene 29  ·  26:17 to 27:14  ·  58 sec  ·  ~139 words
VISUAL: [diagram-build] From w10a-patterns-structural.svg, the Adapter row builds: BillingService, the PaymentPort interface, PaymentGatewayAdapter with a hollow-triangle realization arrow, and GatewaySdk showing createCharge with cents and token.
MOTION: A mismatch spark appears between charge and createCharge on "do not match"; the interface box draws on "an interface we define"; the realization arrow draws on "implements that interface".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "PaymentPort", "PaymentGatewayAdapter", "createCharge". Expand PBMS as Pulse Booking and Membership System and SDK as software development kit.
NARRATION: Adapter. The problem: code you want to reuse has the wrong interface for the code that needs to call it. The case packet says Pulse keeps its existing payment gateway, and the Pulse Booking and Membership System, or PBMS, must integrate with it rather than replace it. Billing code wants to say charge, giving a member and an amount of money. The vendor's software development kit, the SDK, wants createCharge, giving a whole number of cents and a card token. Those interfaces do not match, and they are not ours to change. The solution has three parts. The billing code depends on an interface we define, called PaymentPort. A PaymentGatewayAdapter implements that interface. And inside, the adapter holds the vendor's class, converts money to cents, finds the token, and translates the vendor's error codes into errors the domain understands.
TRANSITION: Cut.

### Scene 30  ·  27:14 to 28:03  ·  49 sec  ·  ~118 words
VISUAL: [side-by-side] Left: "Adapter: one interface made to fit another" with a plug-shape icon. Right: "Facade: one simple front for many classes" with a door icon. A third strip below: "Payoffs: change provider, change one class; test with a fake PaymentPort."
MOTION: The plug icon snaps in on "makes one interface fit"; the door icon opens on "simpler front"; the payoff strip slides up on "only the adapter changes".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "lecture eight A" and "physical architecture layer".
NARRATION: Two payoffs. If Pulse changes payment provider, only the adapter changes. And tests can use a fake PaymentPort that never touches a real card. This is the physical architecture layer from lecture eight A doing its job: vendor types stay outside the problem domain. The costs are another layer and some mapping code. Differences that do not map cleanly, such as timeouts and partial failures, still need real decisions. Adapter and Facade look alike on a diagram, since both stand in front of other classes, so use this test. An adapter makes one interface fit the one you expect. A facade offers a simpler front to many classes. The first is about compatibility. The second is about convenience.
TRANSITION: Cut.

### Scene 31  ·  28:03 to 28:58  ·  55 sec  ·  ~133 words
VISUAL: [diagram-build] From w10a-patterns-behavioral.svg, the Strategy row builds: Notifier with a channel attribute, the NotificationStrategy interface with send, and three realizations: Email, SMS and Push. A fourth dotted box labelled "chat, next year" appears.
MOTION: The Notifier draws on "holds a reference to the interface"; the three channel classes appear on "each channel is a class"; the dotted chat box slides in on "one new class".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "NotificationStrategy" and "Notifier". Say "text message".
NARRATION: Now the behavioral patterns. Strategy: a behavior has several interchangeable versions, and the choice must be made at run time without conditional code in the caller. Members choose email, text message or push notification for reminders. Without a pattern, the reminder code is full of if and else on the preferred channel, and each new channel means editing it. With Strategy, an interface called NotificationStrategy declares one operation, send. Each channel is a class that implements it. A Notifier class holds a reference to the interface, picked from the member's preference, and just calls send. A chat channel next year is one new class and no change to the reminder code. The waitlist promotion order is another candidate. If studio managers want to try different orders each season, each order is a strategy.
TRANSITION: Cut.

### Scene 32  ·  28:58 to 29:49  ·  51 sec  ·  ~123 words
VISUAL: [diagram-build] The Observer row builds: Booking with status and an observers list, an arrow with multiplicity zero to many to the BookingObserver interface, and three realizations: MemberNotifier, RosterView, FillRateCounter.
MOTION: Booking draws on "keeps a list of observers"; the multiplicity label appears on "zero to many"; the dashed hollow-triangle arrows draw on "realize the interface".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "BookingObserver", "onChange", "MemberNotifier", "RosterView", "FillRateCounter".
NARRATION: Observer. The problem: when one object changes, several others must react, and the changing object should not know who they are. The structure has two roles. The subject keeps a list of observers and offers attach and detach. The observers implement a small interface with one operation, here called onChange. When the subject's state changes, it calls onChange on every observer in its list, handing each an event object that describes the change. In the diagram, Booking points to the BookingObserver interface with multiplicity zero to many, which says it holds any number of observers. And MemberNotifier, RosterView and FillRateCounter realize the interface. That is the dashed line with the hollow triangle, the same notation you used for realization in the payment adapter.
TRANSITION: Cut.

### Scene 33  ·  29:49 to 30:41  ·  53 sec  ·  ~127 words
VISUAL: [flow-animation] A booking status badge changes from Waitlisted to Confirmed. Booking builds an event envelope, which travels in turn to three observer boxes. A before and after counter shows Booking's dependencies: three direct arrows, then one.
MOTION: The badge flips on "waitlisted to confirmed"; the envelope travels to each observer on "the same event"; the dependency counter drops from three to one on "three direct dependencies become one".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "efferent coupling" and "lecture eight A".
NARRATION: Why would Pulse want this? When a Booking changes status, three things must happen. A message goes to the member. The front desk roster refreshes. And the fill rate figure that corporate reads is updated. Without the pattern, Booking calls all three directly. In lecture eight A terms, its efferent coupling goes up by three, and every new listener, say an equipment dashboard, means editing Booking again. With the pattern, Booking depends on one interface. Count it. Three direct dependencies become one. And adding a fourth observer edits no existing class. Watch the flow on screen. The status moves from waitlisted to confirmed, Booking builds an event, and the same event travels to each observer in turn. Booking never learns what any of them does with it.
TRANSITION: Cut.

### Scene 34  ·  30:41 to 31:32  ·  50 sec  ·  ~122 words
VISUAL: [slide] Four warning cards: "Order not guaranteed", "Slow observer slows the subject", "Forgotten detach leaks", "Chains are hard to trace". A bottom strip contrasts Strategy: "one chosen worker" with Observer: "many listeners".
MOTION: The four cards drop in on "the costs are real"; the bottom strip slides in on "do not confuse".
AVATAR: Picture-in-picture bottom-right, a little cautionary.
CAPTION NOTES: Spell "detach".
NARRATION: The costs are real. The order of updates is not guaranteed, so no observer may depend on running before another. If notification is synchronous, a slow observer slows the subject. A forgotten detach leaves a dead observer in the list, which leaks memory and sends messages nobody reads. And a chain, where one observer's reaction changes another object that has observers of its own, is hard to trace in a debugger. Do not confuse Observer with Strategy. A strategy is one chosen worker that does a job for its caller. Observers are many passive listeners who are told that something happened. The easiest check is the verb. A strategy is called to do something. An observer is told something has been done.
TRANSITION: Cut.

### Scene 35  ·  31:32 to 32:29  ·  57 sec  ·  ~138 words
VISUAL: [screen-recording] The pattern-cards widget: the Pattern cards tab with Singleton, then Adapter selected, showing problem, structure sketch, Pulse example and trade-offs; then the Which pattern fits tab with a problem answered, correct and incorrect feedback visible.
MOTION: The Adapter card opens on "each card shows the problem"; the fit tab is clicked on "which pattern fits mode"; the feedback panel highlights on "no pattern as the best answer".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Say "pattern cards widget". Spell "Singleton", "Strategy".
NARRATION: Choosing a pattern starts from the problem sentence, not from the pattern name. Listen for the tell tale phrases. Exactly one, reachable from everywhere: Singleton. Many optional parts and a long constructor: Builder. Callers keep deciding which kind to create: Factory. Everyone repeats the same sequence of calls: Facade. The interface does not match: Adapter. Several interchangeable ways to do one job: Strategy. When this changes, many things must react: Observer. Open the pattern cards widget on the page. Each card shows the problem, the UML structure, the Pulse example and the trade offs. Then switch to the which pattern fits mode. It gives you ten problems, and two of them have no pattern as the best answer. A stateless helper does not need a singleton, and a rule with only one version does not need a strategy.
TRANSITION: Cut.

### Scene 36  ·  32:29 to 32:51  ·  22 sec  ·  ~53 words
VISUAL: [slide] Recap card: "Facade: one front door. Adapter: make an interface fit. Strategy: swap an algorithm. Observer: announce, do not know the listeners. Start from the problem sentence."
MOTION: Four lines build in on "facade", "adapter", "strategy" and "observer".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. Facade gives callers one front door. Adapter makes an interface you do not control fit the one you expect. Strategy swaps one algorithm for another behind an interface. Observer lets a subject announce a change without knowing its listeners. Start from the problem sentence, and remember that sometimes no pattern is needed.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 8 [content]: Libraries, frameworks, components and optimizing the design
### Scene 37  ·  32:51 to 33:46  ·  55 sec  ·  ~134 words
VISUAL: [side-by-side] Three control-flow sketches. Library: "your code" with an arrow down into "library". Framework: a large "framework" box with an arrow down into "your code". Component: a plug-and-socket between "your system" and "payment SDK".
MOTION: The library arrow draws downward on "your code calls the library"; the framework arrow reverses on "calls your code"; the plug snaps in on "plug into a system".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "inversion of control". Spell "SDK" as letters.
NARRATION: Patterns reuse a design idea. Software can also be reused as working code, and three kinds differ in who is in charge. A library is a collection of ready made classes and functions for a job like date handling, money or file management. Your code calls the library. A framework is a skeleton that provides the structure of an application, and it calls your code at defined points. A web framework receives the request, then calls your booking logic. That reversal is called inversion of control. A component is a self contained unit you plug into a system and use only through its interface. The payment gateway's SDK is a component. So is a calendar widget on a schedule screen. Pulse's date and time library sits in the foundation layer from lecture eight A.
TRANSITION: Cut.

### Scene 38  ·  33:46 to 34:38  ·  52 sec  ·  ~126 words
VISUAL: [slide] A card titled "An API is a contract" listing "requires" and "promises" for one operation, beside a two-column list: "Reuse gives: less effort, tested code" and "Reuse costs: dependency, learning, licence, updates, lock-in". At the bottom, a wrapper box around the vendor.
MOTION: The requires and promises lists build in on "requires" and "promises"; the cost list slides in on "adds a dependency"; the wrapper box closes around the vendor on "behind your own".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Expand API as application programming interface on first use.
NARRATION: Every component has an API, short for application programming interface. That is the set of operations you may call. And an API is a contract. It says what each operation requires and what it promises. So everything we just learned about contracts applies to every library and component you adopt, and when a vendor changes an API, your contract changes. Reuse is valuable. It saves effort, and the code is often better tested than yours would be. But it adds a dependency, a learning cost, license terms, a stream of security updates, and the risk of lock in. The defense is one you have already seen. Put the vendor's interface behind your own, as the payment adapter does, so the dependency sits in exactly one class.
TRANSITION: Cut.

### Scene 39  ·  34:38 to 35:37  ·  58 sec  ·  ~141 words
VISUAL: [slide] A six-row table builds with check names in the first column: access paths, attributes, fan-out, execution order, derived attributes, one-to-one. The first three rows fill in the question, the typical move and the cost.
MOTION: The table frame appears on "six checks"; the first three rows fill in one at a time on "access paths", "attributes" and "fan out".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "fan out". Spell "access paths".
NARRATION: Now the design optimizations. There are six checks, and each one buys speed or simplicity of operation by giving up some structure. First, access paths. If a frequent message has to travel through several objects to reach its target, consider a direct association. The cost is a redundant link that must be kept consistent. Second, attributes. Ask which methods use an attribute, and which objects call those methods. If an attribute is read mostly through messages from another class, moving it, or the method, next to its main user removes messages. Do not do it blindly, because it can damage the focus of a class. Third, fan out. Fan out is the number of messages a method sends. Direct fan out counts the messages the method sends itself. Indirect fan out also counts the messages sent by the methods it calls.
TRANSITION: Cut.

### Scene 40  ·  35:37 to 36:35  ·  58 sec  ·  ~140 words
VISUAL: [flow-animation] The requestBooking sequence on the confirm path: six messages leave BookingService one after another and a counter ticks to six. Then three observer arrows appear from Booking's confirm and the counter reads nine, marked "indirect".
MOTION: The six messages fly out on "sends six messages"; the three extra arrows appear on "attach the three observers"; the counter turns amber on "indirect fan out has grown".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "requestBooking". Say "lecture seven A". Label the counts "illustrative".
NARRATION: Let's read fan out on a real method. The draft requestBooking from lecture seven A, on the confirm path, sends six messages itself. Ask the membership whether it is active. Create the booking. Ask the session to check capacity. Confirm the booking. Add the booking to the session. Send the confirmation. Direct fan out, six. Now attach the three observers to Booking. Confirm now sends three more messages that the caller never sees, one to each observer. Indirect fan out has grown, and nothing in requestBooking changed. That is why you count indirect fan out too. To reduce it, delegate a step to the class that owns the data, introduce a facade so callers send one message, or publish an event instead of calling each listener by name. Each moves messages around, so ask which place is the right one.
TRANSITION: Cut.

### Scene 41  ·  36:35 to 37:40  ·  65 sec  ·  ~157 words
VISUAL: [side-by-side] Left: a ClassSession box with a stored "slash seatsTaken" attribute and an invariant tying it to the booking count. Right: a Booking box with a CheckInRecord folded in, next to a note "only if one to one, not zero or one".
MOTION: The derived attribute slides in on "mark it with a leading slash"; the invariant line draws on "tying it to the real count"; the folded record merges into Booking on "folding its fields".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "seatsTaken" and "CheckInRecord". Say "slash seats taken".
NARRATION: Fourth, execution order. In a heavily used method, run cheap tests before expensive ones. In check in, test the local conditions first, status is confirmed and the class is today, before the step that reads from storage. Fifth, derived attributes. If the same value is recomputed again and again, store it, keep it up to date, and mark it in UML with a leading slash. ClassSession could store slash seats taken, and update it on every confirm and cancel. The stored value then needs an invariant tying it to the real count, so a missed update is a detectable defect. Sixth, one to one associations. If two classes always exist together and are always used together, merging them removes a message. That applies only to a true one to one. If the second object is optional, zero or one, merging leaves empty fields. A check in record that cannot exist without its booking is a fair candidate.
TRANSITION: Cut.

### Scene 42  ·  37:40 to 38:34  ·  54 sec  ·  ~131 words
VISUAL: [chart] A single horizontal timeline for one hour with a hundred and eighty tick marks, spaced twenty seconds apart, labelled "illustrative extreme: a whole weekday of check-ins in one hour". Beneath it two bars: "method call time" tiny, "Wi-Fi and people" large.
MOTION: The ticks stream in on "one every twenty seconds"; the two bars grow on "weak Wi-Fi and from people".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Say "Wi-Fi". Label the figures "illustrative".
NARRATION: Now the restraint, which matters as much as the checks. Every one of those six trades something away: redundancy, coupling or readability. So do them only for a path that you have measured and found slow, where people notice. The case packet gives us scale. About one hundred eighty check ins per studio on a weekday, about two hundred fifty on a weekend. As an extreme and purely illustrative case, suppose a whole weekday's check ins arrived inside one hour. One hundred eighty requests in thirty six hundred seconds is one every twenty seconds. A sensibly designed method will not strain at that rate. The delay a member feels at the front desk comes from weak Wi-Fi and from people, not from counting method calls. Good design first. Measured optimization second.
TRANSITION: Cut.

### Scene 43  ·  38:34 to 38:54  ·  20 sec  ·  ~48 words
VISUAL: [slide] Recap card: "Library: you call it. Framework: it calls you. Component: plug in through an API. Six checks, each with a cost. Measure first."
MOTION: Five lines build in on "library", "framework" and "component"; a stopwatch icon lands on "measure first".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. You call a library, a framework calls you, and a component plugs in through an API that acts as its contract. Six optimization checks can improve a design, and each one costs redundancy, coupling or clarity. So measure first, and protect any redundant value with an invariant.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 9 [content]: Contracts and OCL
### Scene 44  ·  38:54 to 39:50  ·  56 sec  ·  ~135 words
VISUAL: [slide] An OCL skeleton builds line by line: "context Class::operation", "pre:", "post:", "inv:", with a side legend for self, result and at pre.
MOTION: The context line writes in on "hangs on a context"; the three keywords appear on "pre, post, inv"; the legend slides in on "self means the object".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Expand OCL as Object Constraint Language and UML as Unified Modeling Language. Say "at pre".
NARRATION: A contract formalizes what a client may count on from a supplier. English is fine for a first draft, but English leaves room for doubt. The Object Constraint Language, OCL, removes it. OCL is part of the UML family, standardized by the Object Management Group. It is declarative, which means an expression says what holds, not how to compute it, and expressions never change the model. Every constraint hangs on a context, the class or operation it describes, and begins with a keyword. Pre for precondition, post for postcondition, inv for invariant. Inside, self means the object, result means the value returned, and a name followed by at pre means the value before the operation ran. To keep our lines short, I will write Confirmed where strict OCL writes the enumeration name, double colon, Confirmed.
TRANSITION: Cut.

### Scene 45  ·  39:50 to 40:47  ·  57 sec  ·  ~138 words
VISUAL: [slide] Four operator families as four cards: Comparison, Logical, Arithmetic, Collection, each with its symbols and one Pulse Fitness snippet. A red correction tag on the comparison card: "greater than or equal is written > and = together, not = and >".
MOTION: The four cards flip in on "four families of operator"; the red tag appears on "a common typo"; the arrow symbol glows on "applied with an arrow".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say each symbol by name. Spell "implies", "select", "forAll".
NARRATION: OCL has four families of operator. Comparison: equals, not equals, less than, less than or equal, greater than, and greater than or equal. Two details trip people up. Equality is a single equals sign, and not equal is written as a less than sign followed by a greater than sign. And a common typo writes greater than or equal with the symbols reversed, equals then greater than. The correct form is the greater than sign, then equals. Logical: and, or, not, exclusive or, implies, and the if then else endif form. Arithmetic: plus, minus, times and divide. And collection operations, applied with an arrow rather than a dot: size, is empty, includes, sum, select and for all. The arrow is how OCL tells you that a collection is being operated on, rather than an ordinary property being read.
TRANSITION: Cut.

### Scene 46  ·  40:47 to 41:46  ·  60 sec  ·  ~144 words
VISUAL: [whiteboard] On the Pulse Fitness whiteboard the cancel contract is written in OCL, clause by clause, with colored brackets matching each clause to the plain-language version from earlier. The invariant for ClassSession is written in a separate box, with "select, size, compare" labelled underneath.
MOTION: The pre clause writes on "status equals Waitlisted"; the second post clause writes on "seats taken at pre minus one"; the select, size and compare labels appear on "a filter followed by a count".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "requestedAt" and "seatsTaken". Say "at pre".
NARRATION: Let's write the cancel contract in OCL and read it aloud. Context: Booking, double colon, cancel, taking the request time. Pre: status equals Waitlisted, or, in brackets, status equals Confirmed and the session's start time is greater than the request time. Post: status equals Cancelled. A second post clause: if status at pre was Confirmed, then the session's seats taken now equals seats taken at pre, minus one. And a separate context for ClassSession. Invariant: bookings, arrow, select the ones whose status is Confirmed or CheckedIn, arrow, size, is less than or equal to capacity. That one line is a filter followed by a count followed by a comparison. Notice that cancel takes the request time as a parameter. OCL has no built in clock, and a method that reads the system clock hides a dependency. Passing the time in makes the contract testable.
TRANSITION: Cut.

### Scene 47  ·  41:46 to 42:48  ·  62 sec  ·  ~149 words
VISUAL: [whiteboard] The late-fee rule appears in English, then as OCL beneath it. Three tags attach to the clauses: "boundary: less than or equal", "frame condition", "illustration, not a Pulse rule".
MOTION: The English sentence appears on "stated in English"; the OCL builds beneath on "implies result equals"; the three tags attach on "three things deserve attention".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "lateFee" and "balanceOwed". Say "point zero one".
NARRATION: Here is a business rule stated in English. If the balance owed is one hundred dollars or less, the late fee is one percent. In OCL. Context Membership, late fee, returning Money. Pre: balance owed is greater than or equal to zero. Post: balance owed less than or equal to one hundred implies result equals balance owed times point zero one. Three things deserve attention. First, the less than or equal. A balance of exactly one hundred is covered. The wrong operator would change the answer for one value only, exactly the bug a contract exists to expose. Second, a frame condition. A query that computes a fee must not change the balance, so a third clause says balance owed equals balance owed at pre. Third, this rule is an illustration. The case packet gives no late fee policy, so treat it as an exercise, not a Pulse rule.
TRANSITION: Cut.

### Scene 48  ·  42:48 to 43:45  ·  57 sec  ·  ~137 words
VISUAL: [slide] A truth-table card for implies: left side true, right side true gives true; left true, right false gives false; left false gives true either way. Beside it, a number line from zero to three hundred with the region up to one hundred shaded "covered" and the region above "silent".
MOTION: The truth table fills in on "if the left side is false"; the number line shades on "two hundred fifty"; a question mark appears over the silent region on "the contract is incomplete".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Say "implies". Label the amounts "illustrative".
NARRATION: Now the subtle part. The word implies means that if the left side is false, the whole clause is true, whatever the result is. So what does this contract say for a balance of two hundred fifty? Nothing. Any result satisfies it. The contract is incomplete. Maybe that is deliberate. Maybe the business has not decided. Or maybe a clause is missing, and a programmer will fill the gap with a guess, exactly like our two developers in the cold open. Writing a contract forces you to find those gaps, which is most of its value. If your team has no tool that checks OCL, write the same clauses as plain sentences and turn them into assertions and tests. The gain comes from writing the clause, because writing it exposes the missing data and the missing cases.
TRANSITION: Cut.

### Scene 49  ·  43:45 to 44:41  ·  57 sec  ·  ~137 words
VISUAL: [screen-recording] The pattern-cards widget on the Contract builder tab: the Booking cancel operation with eight clauses being sorted; the assembled OCL box updating; then the Call it control with a situation after class start showing "Precondition violated: the caller's fault" and the three handling buttons.
MOTION: The clause selects are set one by one on "sort each one"; the OCL box updates on "watch the OCL assemble"; the red result panel highlights on "breaks the precondition".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Say "contract builder". Spell "Cancel button".
NARRATION: On the page, open the contract builder tab of the same widget. Choose the Booking cancel operation. You will see eight candidate clauses. Sort each one into precondition, postcondition, invariant, or not part of the contract. Two of them are traps. The Cancel button turning grey is a screen behavior, and looping over the waitlist is an implementation detail. Neither belongs in a contract. Then use call it, and pick a situation. A confirmed booking, ten minutes after class started, breaks the precondition, and the widget says it is the caller's fault and offers three ways to handle it. A faulty version that forgets to release the seat breaks the postcondition, and then no handling choice helps, because the supplier is wrong. Try the late fee for two hundred fifty dollars and watch the contract fall silent.
TRANSITION: Cut.

### Scene 50  ·  44:41 to 45:02  ·  21 sec  ·  ~51 words
VISUAL: [slide] Recap card: "Contract: pre, post, inv. OCL: context, self, result, at pre. Four operator families. Implies leaves gaps. Writing it finds them."
MOTION: Five lines build in on "contract", "OCL" and "implies"; a magnifier lands on "finds them".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. A contract is preconditions, postconditions and invariants. OCL writes them with a context, self, result and at pre, using four families of operator. The implies operator leaves gaps when its left side is false, and the main value of writing a contract is finding those gaps before a programmer guesses.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 10 [pause]: Pause and try: OCL for confirm
### Scene 51  ·  45:02 to 47:17  ·  135 sec  ·  ~36 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card showing the Booking state machine with the two arrows into Confirmed highlighted, a blank OCL block with pre and post lines, and a countdown ring.
MOTION: The question appears on "pause the video"; the countdown ring fills over the pause on "two minutes".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "Requested", "Waitlisted", "Confirmed".
NARRATION: Pause the video and try this. Look at the Booking state machine and find every arrow that leads into Confirmed. Then write the OCL for the confirm operation. One precondition, one postcondition. You have two minutes.
PAUSE: 120
QUESTION: Booking has an operation confirm(). On the Booking state machine, find every arrow that leads into Confirmed. Write the OCL precondition and postcondition for confirm.
REVEAL: context Booking::confirm(). pre: status = Requested or status = Waitlisted. post: status = Confirmed. The two preconditions come from the two arrows into Confirmed: Requested to Confirmed on capacityChecked with seats available, and Waitlisted to Confirmed on spotOpened. If your precondition had only Requested, promotion from the waitlist would have been missed.
TRANSITION: Dissolve.

## SEGMENT 11 [content]: Method specification
### Scene 52  ·  47:17 to 48:03  ·  46 sec  ·  ~111 words
VISUAL: [side-by-side] Left, the Booking state machine with the two arrows into Confirmed and the OCL answer beside them. Right, a four-tab card: General information, Events, Message passing, Algorithm, each tab labelled with its source model.
MOTION: The two arrows light up on "two arrows into Confirmed"; the four tabs slide in one by one on "four parts"; each source label appears on "a model you already have".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "capacityChecked" and "spotOpened". Say "method specification".
NARRATION: The answer: context Booking, confirm. Pre: status equals Requested, or status equals Waitlisted. Post: status equals Confirmed. Those two clauses are the two arrows into Confirmed on the state machine, capacityChecked with seats available, and spotOpened. If your precondition had only Requested, you would have missed promotion from the waitlist. Now, a contract says what a method promises. The method specification says what a programmer must build. You write one for each method that is not obvious, and it has four parts. General information. Events. Message passing. And the algorithm. The nice thing is that every part can be taken from a model you already have. Nothing here is new analysis.
TRANSITION: Cut.

### Scene 53  ·  48:03 to 49:00  ·  57 sec  ·  ~137 words
VISUAL: [slide] Two cards. General information: name, class, visibility, parameters, return type, use case, contract. Events: a person's action, a message from another object, the passage of time, each with a Pulse Fitness example: member taps Book; BookingService calls confirm; class ends with no check-in.
MOTION: The general information fields build in on "method name, class, visibility"; the three event kinds appear on "a person's action", "a message" and "the passage of time".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "requestBooking".
NARRATION: General information is the header: method name, class, visibility, parameters and return type, the use case or requirement it serves, and its contract. It comes from the class diagram, the use case and the contract you just wrote. Events record what triggers the method. A person's action, such as a tap or a form submission. A message from another object. Or the passage of time, such as the class ending. They come from the use case flow, the state machine events and the user interface design. For requestBooking, the event is the member tapping Book in the app. For the no show, the event is time: the class ends with no check in. An event also tells you where responsibility starts, because it says which layer, the screen, the service or a scheduler, will call the method.
TRANSITION: Cut.

### Scene 54  ·  49:00 to 49:53  ·  53 sec  ·  ~127 words
VISUAL: [diagram-build] A simplified Book a Class sequence diagram from Lecture 7A: lifelines Member, BookingService, Membership, ClassSession, Booking. Arrows into BookingService are tinted blue for received; arrows out are tinted green for sent. A counter shows the sent arrows.
MOTION: The blue arrow lights on "received from the member"; the green arrows light one by one on "sends the membership check"; the counter reads six on "direct fan out".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "lecture seven A" and "lecture eight A". Spell "addBooking".
NARRATION: Message passing lists the messages the method receives and the messages it sends, with arguments and return values. Take it from the sequence diagram. Arrows into the method's lifeline are received. Arrows out of it are sent. In the Book a Class diagram from lecture seven A, requestBooking is received from the member. It sends the membership check, create to make the Booking, check capacity to the session, then either confirm followed by add booking and a confirmation message, or waitlist, which returns a position, followed by a waitlist message. Count what is sent on one path and you have the direct fan out. And every arrow you list must also be an operation on the receiving class, which is the balancing check from lecture eight A.
TRANSITION: Cut.

### Scene 55  ·  49:53 to 50:46  ·  53 sec  ·  ~128 words
VISUAL: [side-by-side] Left, the Book a Class activity diagram with actions and a decision diamond. Right, the pseudocode growing line by line in step with the highlighted nodes on the left.
MOTION: Each activity node lights up on "actions become statements"; the decision diamond pulses on "decision nodes become conditions"; a struck-through code line appears on "not syntax".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "pseudocode" and "structured English".
NARRATION: The algorithm specification describes the steps, decisions and loops. Write it as pseudocode, structured English or a decision table, and take it from the activity diagram. Actions become statements. Decision nodes become conditions. Loops become loops. For requestBooking: load the member and the session. If the membership is not active, report that and stop. Create the booking in the Requested state. If the session has space, confirm the booking, add it to the session and send the confirmation. Otherwise, waitlist it and send the waitlist message with its position. Return the booking. Notice the style. It describes behavior, not syntax. It says if the class has space, confirm. It does not say call booking dot confirm inside an if block. A programmer in any language can implement it.
TRANSITION: Cut.

### Scene 56  ·  50:46 to 51:31  ·  46 sec  ·  ~111 words
VISUAL: [chart] A three-way consistency check: three columns, Sequence diagram messages, Activity diagram decisions, State machine guards, with ticks against the matching lines of the method specification. A small box reads "verify the form against your edition of DWT".
MOTION: The three ticks appear column by column on "every message", "every decision" and "every guard"; the verify box slides in on "verify the layout".
AVATAR: Picture-in-picture bottom-right, steady.
CAPTION NOTES: Spell "Dennis, Wixom and Tegarden". Expand DWT only if shown on screen.
NARRATION: Two habits keep a method specification useful. First, keep it consistent with the other models. Every message in the specification should appear in the sequence diagram, every decision in the activity diagram, and every guard in the state machine. It takes minutes, and it is the balancing from lecture eight A applied one more time at the finest level. Second, a caution about the form. The exact fields of the method specification form differ between editions of the textbook, so verify the layout against your own edition of Dennis, Wixom and Tegarden. Lecture ten B is a workshop where you write several of these, so today you only need the shape.
TRANSITION: Cut.

### Scene 57  ·  51:31 to 51:48  ·  17 sec  ·  ~41 words
VISUAL: [slide] Recap card: "Method specification: general information, events, message passing, algorithm. Sources: class diagram and contract, use case and state machine, sequence diagram, activity diagram. Behavior, not syntax."
MOTION: Four rows build in on "general information", "events", "message passing" and "algorithm".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. A method specification has four parts: general information, events, message passing and the algorithm. Each comes from a model you already drew. Write the algorithm as behavior, not syntax, and check every message, decision and guard against the other diagrams.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 12 [example]: Pulse Fitness worked example: one class pair through the lecture
### Scene 58  ·  51:48 to 52:37  ·  48 sec  ·  ~117 words
VISUAL: [whiteboard] The Pulse Fitness whiteboard clears to a Booking and ClassSession pair. A step-one audit strip lists: guard "before class end" needs an end time; ClassSession has only startTime; add durationMinutes; waitlist order from createdAt; Elite priority via Member and Membership; nothing removed.
MOTION: The audit strip builds on "step one"; the new attribute appears in green on "add a duration in minutes"; a "removed: none" tag lands on "nothing is removed".
AVATAR: Picture-in-picture bottom-right, focused.
CAPTION NOTES: Spell "ClassSession", "durationMinutes", "createdAt". Say "illustrations, not measurements".
NARRATION: Let's put one pair of classes, Booking and ClassSession, through the whole lecture. Any numbers in this example that are not in the case packet are illustrations, not measurements. Step one, necessary and sufficient. Walk the Booking state machine against ClassSession. The guard before class end, and the event class ends, need an end time. ClassSession stores only a start time. So we add a duration in minutes. Waitlist position is already available from the creation time of each booking. Elite priority is reachable by going from the booking to the member to the membership. Nothing is removed in this pair. The audit has one addition and no deletions, and we can say why for each decision.
TRANSITION: Cut.

### Scene 59  ·  52:37 to 53:30  ·  53 sec  ·  ~128 words
VISUAL: [slide] A visibility and signature table builds: Booking status private; confirm, waitlist, cancel, checkIn public with typed signatures; ClassSession fields private; hasSpace, addBooking, seatsTaken public.
MOTION: The Booking rows appear on "step two"; the signatures fill in on "time is passed in"; the ClassSession rows appear on "used by the booking flow".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell the signatures exactly as in the table: confirm, waitlist, cancel(requestedAt : DateTime), checkIn(at : DateTime), hasSpace, addBooking, seatsTaken.
NARRATION: Step two, visibility and signatures. Booking status is private, so only Booking can change it. Confirm takes no parameters. Waitlist takes none and returns the queue position as an integer. Cancel takes the request time. Check in takes the time of the check in. In each case, time is passed in, not read from a clock. On ClassSession, capacity, start time and duration are private. The public operations are has space, which returns a boolean, add booking, which takes a booking, and seats taken, which returns an integer, counted from the bookings. Those three are used by the booking flow. Notice what we avoided: there is no set status and no public capacity setter. The class offers verbs from the use cases and keeps its data to itself.
TRANSITION: Cut.

### Scene 60  ·  53:30 to 54:26  ·  56 sec  ·  ~136 words
VISUAL: [whiteboard] The cancel contract in OCL on the left, the addBooking contract and the ClassSession invariant on the right, with a red box marking "capacity check and add: one indivisible step".
MOTION: The cancel contract writes in on "step three"; the addBooking clauses write in on "precondition is has space"; the red box appears on "two members tap Book".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "addBooking" and "hasSpace".
NARRATION: Step three, contracts. The cancel contract is the one we wrote in OCL: waitlisted, or confirmed before the class starts, then Cancelled, and a seat given back if the booking was confirmed. For addBooking, the precondition is has space, and the postcondition is that seats taken grew by one. The class invariant says seats taken never exceed capacity. Now the specification adds a note that no diagram would have forced us to write. When two members tap Book for the last seat at the same moment, the capacity check and the add must happen as one indivisible step. Otherwise both checks pass, both bookings are added, and the invariant breaks. A contract found a concurrency requirement. Nobody had mentioned it in the use case, and the front desk would have discovered it on a busy Saturday.
TRANSITION: Cut.

### Scene 61  ·  54:26 to 55:22  ·  56 sec  ·  ~135 words
VISUAL: [side-by-side] A two-column decision table: "Used" with Observer on Booking status, Adapter around the payment gateway for renewal billing, Facade over booking steps, Factory for Membership; "Not used" with Builder for Booking, Singleton for settings, Strategy held back. Each row has a one-line reason.
MOTION: The "Used" rows appear one by one on "step four"; the "Not used" column slides in on "equally important"; the reasons appear on "because".
AVATAR: Picture-in-picture bottom-right, a little emphatic on "not used".
CAPTION NOTES: Spell "MemberNotifier", "RosterView", "FillRateCounter", "PaymentPort", "BookingFacade", "MembershipFactory".
NARRATION: Step four, patterns, including the ones we reject. The team applies Observer to Booking status changes, with a member notifier, a roster view and a fill rate counter as the observers. It puts a PaymentPort adapter around the payment gateway for renewal billing. It writes a BookingFacade over the booking steps. It uses a factory for Membership creation. Now the rejections, which are equally important. No builder for Booking, because creating one takes three required values and no options. No singleton for settings, because the settings object is created at startup and passed in. And Strategy is held back until a second notification channel is actually requested. Three patterns declined, each with a reason in one line. A design review should hear those reasons, because they show the patterns were chosen and not just collected.
TRANSITION: Cut.

### Scene 62  ·  55:22 to 56:12  ·  50 sec  ·  ~120 words
VISUAL: [slide] A short note card: "Derived seatsTaken: counted, not stored, for now. Revisit if roster screens prove slow in testing; then store seatsTaken and add the invariant. No access-path or ordering change." A small stopwatch icon labelled "measure first".
MOTION: The note card builds on "step five"; the stopwatch appears on "if roster screens prove slow"; a green "no change" tag lands on "no access path".
AVATAR: Picture-in-picture bottom-right, calm.
CAPTION NOTES: Spell "seatsTaken". Label "about twenty bookings" as "illustrative".
NARRATION: Step five, optimization, with restraint. The team keeps seats taken derived, counted from the bookings each time, and does not cache it. A class has about twenty bookings, so counting is cheap. The team records a trigger instead. If the roster screens prove slow in testing, store the value, mark it as derived, and add the invariant that ties it to the count. No access path is added, no statement order is changed, and nothing is merged. The decision is documented with its condition, so that nobody needs to argue about it later, and nobody has to guess whether the redundancy is safe. Restraint here is not laziness. It is a recorded decision that can be reversed when evidence arrives.
TRANSITION: Cut.

### Scene 63  ·  56:12 to 57:02  ·  51 sec  ·  ~123 words
VISUAL: [whiteboard] A method specification table for requestBooking builds on the whiteboard, rows: General information, Events, Messages received, Messages sent.
MOTION: The general information row fills on "step six"; the events row on "member taps Book"; the messages sent row on "six messages".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "requestBooking", "memberId", "sessionId", "notifyConfirmed", "notifyWaitlisted".
NARRATION: Step six, a method specification for requestBooking in BookingService. General information: public, takes a member identifier and a session identifier as strings, returns a Booking. It serves Book a Class, main flow and the waitlist alternate. The precondition is that the member and the session exist. The postcondition says that if the membership is active, one new booking exists for this member and session, with status Confirmed or Waitlisted. Otherwise no booking is created, and the caller is told the membership is inactive. Event: the member taps Book in the app. Messages received: requestBooking from the member app. Messages sent: is active to Membership, create a Booking, has space to ClassSession, then confirm, add booking and notify confirmed, or waitlist and notify waitlisted.
TRANSITION: Cut.

### Scene 64  ·  57:02 to 58:00  ·  58 sec  ·  ~139 words
VISUAL: [side-by-side] Left, the six-step algorithm in numbered structured English. Right, ticks connecting each step to the Lecture 7A activity diagram and each message to the sequence diagram, with a note "steps four and five: one indivisible step".
MOTION: The six steps write in on "load the member and the session"; the ticks appear on "found in the sequence diagram"; the indivisible-step note flashes on "indivisible".
AVATAR: Picture-in-picture bottom-right, satisfied.
CAPTION NOTES: Say "lecture seven A".
NARRATION: The algorithm. One, load the member and the session. Two, if the membership is not active, report it and stop. Three, create a Booking in the Requested state. Four, if the session has space, confirm the booking, add it to the session and send the confirmation. Five, otherwise waitlist it and send the waitlist message with its position. Six, return the booking. The notes add that direct fan out is six on the confirm path, that steps four and five must be indivisible, and that a status change publishes an event to the booking's observers. Now the consistency check. Each message in the table appears in the lecture seven A sequence diagram, and each step appears in the activity diagram. That check takes minutes, and it is how a specification earns the trust of the programmer who reads it.
TRANSITION: Dissolve.

## SEGMENT 13 [mistakes]: Common mistakes
### Scene 65  ·  58:00 to 58:50  ·  50 sec  ·  ~121 words
VISUAL: [slide] Two mistake cards. "Public in disguise: every attribute private, plus a getter and setter for each." "Signature confusion: return type counted as part of the signature; overloading mixed up with overriding."
MOTION: The first card slides in on "public in disguise"; the second on "signature confusion".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: Spell "setStatus".
NARRATION: Let's finish with the mistakes that cost the most. The first group is about visibility and signatures. Making every attribute private and then adding a public getter and setter for each is public visibility in disguise. A set status method undoes the protection you thought you had. Decide visibility on purpose, and prefer business operations such as confirm. Next, signature confusion. In Java and C plus plus, the return type and the parameter names are not what tells overloaded methods apart. The name and the ordered parameter types are. And overloading, same name with different parameter lists in one class, is not overriding, where a subclass redefines the same signature. Mixing those two up produces classes that compile and surprise you.
TRANSITION: Cut.

### Scene 66  ·  58:50 to 59:43  ·  53 sec  ·  ~129 words
VISUAL: [side-by-side] Left: a mistaken cancel contract with "status is Cancelled" placed under pre, marked red. Right: a method silently repairing its own violated precondition, marked red.
MOTION: The misfiled clause moves from pre to post on "ask who owes it"; the silent repair is struck through on "silently repair".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: None.
NARRATION: The second group is about constraints. People mix up the three kinds, for example writing status is Cancelled as a precondition of cancel, when it is something cancel promises. The fix is two questions. Who owes it, and when must it be true? A precondition is the caller's duty at the start. A postcondition is the supplier's promise at the end. An invariant is the class's rule at both ends. Another mistake is a method that quietly repairs its own violated precondition, so the caller never learns it broke the contract. If recovery is intended, widen the contract and say so. If it is not, refuse the call. And remember that an invariant that is only checked at the end of one method is not an invariant at all.
TRANSITION: Cut.

### Scene 67  ·  59:43 to 60:31  ·  47 sec  ·  ~114 words
VISUAL: [slide] Two final mistake cards. "Patterns by name: Singleton for a stateless helper; Strategy for one rule; Facade where an Adapter is needed." "Early optimization: caches, shortcuts and merged classes with no measurement and no invariant."
MOTION: The first card appears on "by name"; the second on "optimizing early"; a small tick lands on "no pattern".
AVATAR: Picture-in-picture bottom-right, direct, a little wry.
CAPTION NOTES: None.
NARRATION: The third group is about patterns and optimization. Applying a pattern by name instead of by problem. A Singleton for a stateless helper. A Strategy for one rule that never varies. A Facade where an Adapter is needed. Start from the problem sentence, and accept that no pattern is sometimes the right answer. Then optimizing early. Caches, shortcuts and merged classes add redundancy and coupling, so use them only on a path that is measured to be slow, and protect any redundant value with an invariant. Patterns and optimizations are tools with costs. A good design review asks what problem each one solves, and what it costs. If nobody can answer, take it out.
TRANSITION: Dissolve.

## SEGMENT 14 [summary]: Summary and what comes next
### Scene 68  ·  60:31 to 61:28  ·  58 sec  ·  ~139 words
VISUAL: [slide] A one-slide map of the lecture: specifications on the left, patterns in the middle, contracts and method specification on the right, with the seven pattern names in three families and the four specification passes numbered.
MOTION: The three regions fade in on "specifications", "patterns" and "contracts"; the four passes number themselves on "fourth pass".
AVATAR: Picture-in-picture bottom-right, summarizing.
CAPTION NOTES: Spell the seven pattern names.
NARRATION: Here is the lecture in one minute. Class and method design adds the detail that makes a model buildable. The first pass checks that classes are necessary and sufficient. The second sets visibility. The third fixes signatures by name, parameter count, order and type. The fourth records constraints: preconditions owed by callers, postconditions owed by suppliers, invariants owed by the class, and a decision about what happens when one fails. Patterns reuse proven structures. Singleton, Builder and Factory for creation. Facade and Adapter for structure. Strategy and Observer for behavior. Each has a problem, a structure and a cost, and sometimes no pattern is right. Libraries, frameworks and components reuse code, and their APIs are contracts. Six optimization checks help, but only measured problems justify them. OCL makes contracts precise, and the method specification turns your diagrams into instructions.
TRANSITION: Cut.

### Scene 69  ·  61:28 to 62:23  ·  55 sec  ·  ~133 words
VISUAL: [slide] Next-lecture card: "10B: Applying patterns and writing method specifications, a workshop." Beside it a Lab 04 due badge and an "Assignment 5, assigned in Week 11, Part B" tag.
MOTION: The 10B card slides in on "ten B"; the Lab 04 badge pops on "lab four"; the Assignment 5 tag appears on "assignment five".
AVATAR: Picture-in-picture bottom-right, warm.
CAPTION NOTES: Say "ten B", "lab four" and "assignment five". Spell "Pulse Fitness".
NARRATION: Next time, lecture ten B is a workshop. You will apply this lecture to Pulse Fitness: place patterns into the booking and membership design, and write method specifications from the models you have already built. Come with your class diagram from Assignment four. Lab four, the coupling and cohesion analyzer, is due this week, and the week overview shows the exact date. Assignment five is assigned in week eleven. Its part B asks you to apply two patterns to PBMS scenarios that are not the ones used in these lectures, so do not reuse the membership factory, the notification strategy, the booking observer, the payment adapter or the booking facade from here. Read the assignment page ahead of time, so that you notice good scenarios as we go. See you in ten B.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Class and method design: specifications, patterns, contracts"
- Levels ladder: system, package, class, attribute and method; library beside package
- Four specification passes: necessary and sufficient; visibility; signature; constraints
- UML visibility marks: plus public, minus private, number sign protected, tilde package; language grid for Java, C++, C#, Python
- Signature definition: name plus ordered, typed parameter list; overloading versus overriding
- Contract timeline: precondition, postcondition, invariant; client and supplier; refuse, tell, recover
- Seven pattern cards: problem, structure, Pulse Fitness example, trade-offs; three families
- Tell-tale phrases table: "exactly one", "many optional parts", "callers keep deciding", "same sequence of calls", "interface does not match", "interchangeable ways", "many things must react"
- Library, framework, component control-flow sketches; six optimization checks table
- OCL skeleton: context, pre, post, inv, self, result, at pre; four operator families; the late-fee rule marked "illustration, not a Pulse rule"
- Method specification: general information, events, message passing, algorithm; note "verify against DWT"
- Lab 04 badge, Assignment 5 tag, and next-lecture card: 10B workshop

## ASSETS NEEDED
- Export diagram w10a-class-specified.svg from the site (visibility and signature scenes)
- Export diagram w10a-contract.svg from the site (design by contract scene)
- Export diagram w10a-patterns-creational.svg, w10a-patterns-structural.svg and w10a-patterns-behavioral.svg from the site (pattern scenes, one row at a time)
- Screen recording of the pattern-cards widget: the Pattern cards tab with Singleton and Adapter open, the Which pattern fits tab with one correct and one incorrect answer, and the Contract builder tab with Booking.cancel sorted, then a violated precondition and the handling buttons
- Re-use of the Lecture 7A Book a Class sequence and activity diagrams and the Booking state machine from Lecture 7B for the method specification and contract scenes
- B-roll ideas: a front-desk tablet scanning a member code, a studio class schedule board, two developers comparing the same diagram, a plug and socket close-up for components

## CHAPTER LIST
- 00:00 Cold open: Two developers, one cancel button
- 01:10 What you will be able to do
- 02:08 Levels of abstraction and the first three specifications
- 09:28 Constraints: preconditions, postconditions and invariants
- 15:18 Pause and try: a contract for addBooking
- 17:37 Design patterns and the creational three
- 25:21 Structural and behavioral patterns
- 32:51 Libraries, frameworks, components and optimizing the design
- 38:54 Contracts and OCL
- 45:02 Pause and try: OCL for confirm
- 47:17 Method specification
- 51:48 Pulse Fitness worked example: one class pair through the lecture
- 58:00 Common mistakes
- 60:31 Summary and what comes next

