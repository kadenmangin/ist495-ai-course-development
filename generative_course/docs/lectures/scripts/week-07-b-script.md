# Week 07 · Lecture B script: State machine diagrams

STATUS: deck-based
WORDS: 8107
RUNTIME: 59:55

## SEGMENT 1 [cold-open]: The freeze that nobody could explain
### Scene 1  ·  00:00 to 01:13  ·  73 sec  ·  ~176 words
VISUAL: [slide] Title card "State machine diagrams", then a front-desk tablet at the Uptown studio showing a check-in screen with a red banner reading Membership frozen next to a booking that reads Confirmed.
MOTION: Title builds in on "Pulse Fitness"; the red banner slides in on "frozen"; a question mark appears between the banner and the booking on "which one is true".
AVATAR: Full-screen presenter for the first sentences, then picture-in-picture bottom-right. Warm, a little wry.
CAPTION NOTES: Spell "Pulse Fitness" and "Uptown" exactly. Expand UML as "Unified Modeling Language" on first use.
NARRATION: It is nine fifty on a Saturday morning at the Uptown studio, and a cycling class starts in ten minutes. A member steps up to the front desk, and the associate taps her name. The screen shows two facts side by side. Her membership is frozen. Her booking for this class is confirmed. The associate looks at the member, the member looks at the associate, and the line behind them gets longer. Which fact wins? Is she allowed in? Later, you, the systems analyst, ask three people what the rule was. The developer says a freeze should cancel upcoming bookings. The studio manager says a freeze should be refused while bookings exist. The front desk says nobody ever told them. Three honest answers, and no model that settles it. Today you learn the diagram that settles it, the state machine diagram from the Unified Modeling Language, or UML. By the end, you will be able to draw every state a membership or a booking can be in, and every legal move between them, on one page.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:13 to 02:12  ·  59 sec  ·  ~143 words
VISUAL: [slide] Five objectives appear one at a time on a clean card, with a Lab 03 badge in the corner.
MOTION: Each objective builds in on its number; the Lab 03 badge slides in on "lab three".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Spell "Lab 03" as written on the page. Expand UML on first use if not already expanded.
NARRATION: By the end of this lecture you should be able to do five things. First, read and draw a state machine diagram, with states, an initial marker, final states, and transitions labelled with an event, a guard and an effect. Second, explain the three internal activities, entry, do and exit, say what order they run in, and say exactly what happens to a deferred event. Third, spot an ambiguous machine, one where two guards can be true at once, and repair it. Fourth, design a life cycle for a Pulse Fitness object and keep it consistent with the Booking machine that everyone shares. Fifth, decide which alternate flows in a use case turn into transitions, and which never do. Lab three, the state machine engine, is assigned this week, and it asks you to build exactly the Booking machine we will meet today.
TRANSITION: Cut.

## SEGMENT 3 [content]: Behavior that depends on history
### Scene 3  ·  02:12 to 03:29  ·  77 sec  ·  ~187 words
VISUAL: [side-by-side] Two phone screens showing the Cancel button for the same Booking. Left, Tuesday, with the message Booking cancelled. Right, Monday after the class began, with the message Too late to cancel.
MOTION: The left screen glows on "on Tuesday"; the right screen glows on "after the class has started"; a clock icon appears between them on "where the booking is in its life".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "Booking" with a capital B when it is the class. No acronyms.
NARRATION: Start with one word, cancel. A member cancels a booking on Tuesday for a class that runs on Thursday, and nothing remarkable happens. The seat goes back to the pool, maybe the waitlist moves. Now the same member presses the same button after the class has started, and the system should say no. Same event, different outcome. The button did not change. The member did not change. What changed is where the booking is in its life. That is the idea this whole lecture rests on. For some objects, the response to an event depends on the state the object is in, and not on the event alone. A plain list of use cases cannot show that, because each use case is a single episode. A class diagram cannot show it either, because it shows what the Booking holds, not what the Booking may do next. We need a model that follows one object through time. That model is the state machine diagram, and it answers one question very well. Given where this object is right now, what can happen to it, and what will it become?
TRANSITION: Push.

### Scene 4  ·  03:29 to 04:41  ·  72 sec  ·  ~174 words
VISUAL: [diagram-build] A horizontal timeline for one Booking, from creation to the end of the class, with a band of colour under each stretch of time labelled Requested, Confirmed, CheckedIn, Completed.
MOTION: Bands fill left to right on "Requested", "Confirmed" and "CheckedIn"; a bracket spans the Confirmed band on "an interval of time".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "CheckedIn" as one word with a capital C and capital I. Spell "Booking" with a capital B.
NARRATION: So what is a state? The standard definition says a state occupies an interval of time. Look at the timeline of one Booking. For a moment after creation it is Requested. Then the system checks capacity and it becomes Confirmed, and it stays Confirmed for hours or days. On class day the member checks in and the booking is CheckedIn, and when the class ends it is Completed. Each coloured band is a state. Notice what a state is not. It is not an instant, and it is not an action. Confirmed is something the booking is, for a while. Checking capacity is something the system does. A quick test helps you tell them apart. Ask, how long was it in that condition? If the answer makes sense, say two days, you have found a state. If the answer is silly, how long was it checking capacity, a second, you have probably found an action, and actions belong somewhere else. Usually they belong on the arrows between the states, or in an activity diagram.
TRANSITION: Dissolve.

### Scene 5  ·  04:41 to 05:54  ·  73 sec  ·  ~176 words
VISUAL: [side-by-side] Left, the Membership object as a card with attributes membershipId, tier, status, startDate, endDate, with status highlighted. Right, a column of the five status values Pending, Active, Frozen, PastDue, Cancelled, plus a second small column of the three tiers crossed out as states.
MOTION: The status line glows on "status attribute"; the five values stack on "those values are the states"; a red cross draws over the tiers on "does not change which events are legal".
AVATAR: Picture-in-picture bottom-right, careful and clear.
CAPTION NOTES: Spell "PastDue" as one word. Spell Basic, Premium and Elite with capitals. Spell "membershipId" as written.
NARRATION: Here is a connection to last week. In the class diagram, the Membership class has a tier attribute and a status attribute. The status values are the states. That is how a structural model and a behavioral model fit together, the class diagram says the object holds a status, and the state machine says which values it can hold and how it moves between them. Now a trap. Why is the tier not a state too? A Premium member and an Elite member can both be Active. The tier changes how the member is charged and how the waitlist treats them, but it does not change which events are legal. So here is the rule of thumb. If the legal events or guards change, make it a state. If it only changes a value that the rules read, keep it an attribute. Draw a state for every tier and you triple the diagram and learn nothing new. Keep the tier as a number the guards can read, and the diagram stays small enough to talk about.
TRANSITION: Cut.

### Scene 6  ·  05:54 to 06:56  ·  62 sec  ·  ~149 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard begins. A box labelled Booking gets a status line. Beneath it, three other boxes, Membership, Equipment and PersonalTrainingSession, each with a status line, and two greyed boxes, Studio and MaintenanceRecord, with no status.
MOTION: Status lines write themselves in on "four classes"; the two greyed boxes dim on "append only" and on "simply exists"; a star appears on Booking on "start with Booking".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "PersonalTrainingSession" as one word. Spell "MaintenanceRecord" as one word.
NARRATION: Which classes deserve a state machine? Not all of them, and it is a mistake to draw one for every class. Draw one when an object has a meaningful life with rules about order, and a wrong move costs money or trust. In the Pulse Fitness class model, four classes qualify. Booking, which we will spend most of the lecture on. Membership, which gets its own design today. PersonalTrainingSession, which has a status that moves from scheduled to done or cancelled. And Equipment, whose status moves between in service and needing maintenance, and that is the one your in class team will model. Two classes do not qualify. A MaintenanceRecord is append only, you add rows and never move them through stages. A Studio simply exists. This whiteboard will keep growing through the lecture, so remember the four boxes with status lines. Those are the objects with a past.
TRANSITION: Push.

### Scene 7  ·  06:56 to 08:07  ·  71 sec  ·  ~172 words
VISUAL: [slide] Three audience cards in a row: Designers, Developers, Testers. Under each a one-line need: names of states, order of operations, cases to test.
MOTION: Cards flip in on "designers", "developers" and "testers"; a small checklist icon pops on the testers card on "every transition is a test".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: No acronyms. Say "state machine diagram" as three words.
NARRATION: Why bother? Because three audiences use this diagram, and each gets something different. Designers get the names of the states and the rules about order, so the status attribute is no longer a free text field where any string can land. Developers get a list of operations and their guards, because each event becomes a method and each guard becomes a condition they must code. Testers get a checklist. Every transition is a test case, and every combination of an event and a state that has no transition is a test of refusal. That last group is where most real bugs hide. People test that a freeze works. Far fewer test that a freeze is refused when it should be. A state machine makes the refusals visible, because a missing arrow is a decision you have to defend. And the diagram is cheap. A defect found on this page costs you a few minutes in a meeting. The same defect found by a member at the front desk costs a Saturday morning.
TRANSITION: Dissolve.

### Scene 8  ·  08:07 to 08:31  ·  24 sec  ·  ~57 words
VISUAL: [slide] Recap card: "A state lasts for an interval of time. The same event can lead to different results in different states. Status values are states. Tier is an attribute."
MOTION: Lines build on "interval", "different results" and "attribute".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Keep the recap card words exactly as shown.
ROLE: recap
NARRATION: Quick recap. A state is a condition that lasts, not an action. The same event can have different outcomes depending on the state. The status values of a class are its states, and a value that only the rules read, like the tier, stays an attribute. Draw machines for objects with a past, like Booking and Membership.
TRANSITION: Cut.

## SEGMENT 4 [content]: States, transitions and the two end markers
### Scene 9  ·  08:31 to 09:34  ·  63 sec  ·  ~153 words
VISUAL: [diagram-build] The state notation diagram, w07b-state-notation, builds in: first only the rounded box Active, then Frozen with its compartments, then the arrow between them.
MOTION: Active appears on "rounded rectangle"; the Frozen compartments fill on "lower compartment"; the arrow draws on "transition".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Frozen" and "Active". Expand nothing; no acronyms.
NARRATION: Time to learn the notation, one piece at a time. A state is a rounded rectangle with a name at the top. Names describe conditions. Confirmed, Waitlisted, Frozen, PastDue. If you catch yourself writing a verb phrase, like Confirming or Sending Email, you have probably drawn an action, and it belongs on an arrow or in an activity diagram. Below the name there is an optional lower compartment, where you list work that belongs to the state itself. We will fill that compartment shortly. For now, remember two quality rules. Every state should be reachable, meaning some path of arrows from the start gets you there. And every state should have a way out, unless it is deliberately an ending. A state nobody can enter is dead weight, and a state nobody can leave, which is not an ending, is a trap. Both are defects, and you hunt for them in a review.
TRANSITION: Push.

### Scene 10  ·  09:34 to 10:39  ·  65 sec  ·  ~157 words
VISUAL: [slide] A filled black dot with one arrow to a rounded box Requested, and a second filled dot with one arrow to a box Pending. Labels beneath: Booking, Membership.
MOTION: The first dot drops in on "filled dot"; the arrow draws on "exactly one"; the second pair slides in on "Membership".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "pseudostate" as one word. Say "pseudostate" slowly.
NARRATION: Every machine needs a start. The start is the initial pseudostate, a small filled dot. The word pseudostate is deliberate. The dot is not a state. An object never waits there. It marks where the life begins and nothing more. Exactly one unlabelled arrow leaves the dot, and it points to the state the object is in right after it is created. For a Booking, that state is Requested. For a Membership, it is Pending. Why Pending and not Active? Because a new sign up is not usable until payment clears, and the machine has to say so out loud. A common beginner move is to draw two dots, or to hang a guard on the first arrow. Do not. If an object can be born in two different states, you have probably confused two different objects, or you have hidden a decision that deserves a real transition, like the one from Requested to Confirmed or Waitlisted.
TRANSITION: Dissolve.

### Scene 11  ·  10:39 to 11:46  ·  67 sec  ·  ~162 words
VISUAL: [side-by-side] Left, strict UML: a single unnamed bullseye with three arrows going into it. Right, the course style: three named boxes Completed, Cancelled, NoShow, each with a bullseye marker in the corner.
MOTION: The three arrows converge on the bullseye on "strict"; the right side builds box by box on "Completed", "Cancelled" and "NoShow"; a bar chart icon appears on "reporting".
AVATAR: Picture-in-picture bottom-right, careful.
CAPTION NOTES: Spell "NoShow" as one word with a capital S. Say "bullseye".
NARRATION: Now the ending. Strict UML draws a final state as a bullseye, a ring around a dot, with no name. But look at a Pulse Fitness booking. It can end three different ways. It can complete, because the member took the class. It can be cancelled, because the member changed their mind. Or it can be a no show, because the member never came. Those are not the same ending. The case packet says roughly twelve percent of class bookings are no shows today, and the goal is to bring that down. You cannot even measure that if the model lumps all endings into one anonymous bullseye. So this course draws named ending states. A normal rounded box, a small bullseye in the corner, and no arrows leaving. Read it as shorthand for the state, followed by an arrow to the strict final marker. Lab three uses the same idea and calls them final states, and its engine refuses to leave them.
TRANSITION: Cut.

### Scene 12  ·  11:46 to 12:50  ·  65 sec  ·  ~156 words
VISUAL: [diagram-build] On the whiteboard, three states are drawn: Requested, Confirmed and Waitlisted, each a rounded box, with a dot and arrow into Requested.
MOTION: Requested appears on "start with"; Confirmed and Waitlisted slide in on "two ways out"; a pencil icon draws the arrows on "now the arrows".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Requested", "Confirmed", "Waitlisted" exactly.
NARRATION: Let's start drawing the Booking machine on the whiteboard, and add to it as we learn. Start with the dot, and an arrow to Requested. A booking is Requested when the member asks for a seat but the system has not yet checked the class. From Requested there are two ways out. If the class has room, the booking becomes Confirmed. If the class is full, the booking becomes Waitlisted. Notice that both arrows start at the same state and are triggered by the same thing, the capacity check finishing. That is allowed, and it is common, but it carries a responsibility. Something has to say which arrow fires, and that something is the guard, which is next. A transition is an arrow from a source state to a target state. It says, if the object is in the source, and the event happens, and the condition holds, then the object ends up in the target.
TRANSITION: Dissolve.

### Scene 13  ·  12:50 to 13:55  ·  64 sec  ·  ~155 words
VISUAL: [slide] A short checklist of five questions for reviewing any machine: reachable? exit? one start? named endings? exclusive guards? with the last item greyed out for the next segment.
MOTION: Checks tick on "reachable", "exit" and "one start"; the last item stays grey on "next segment".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "reachable" as in a state you can reach.
NARRATION: Before we move on, here is a review checklist you can run on any machine in under a minute. Is every state reachable from the start? Does every state have a way out, or is it a named ending? Is there exactly one start? Are the endings named when the difference between them matters? And are the guards exclusive, which is the item we have not met yet. Lab three has a function that does the first check for you. It walks the arrows from the initial state, ignoring guards, and reports every state it can reach. Anything missing from that list is a state nobody can ever enter. Run that check on your own diagrams by hand before you hand them in. You will be surprised how often a state that looked fine on paper turns out to have no incoming arrow, because it was added late in a meeting and never wired up.
TRANSITION: Dissolve.

### Scene 14  ·  13:55 to 14:17  ·  23 sec  ·  ~55 words
VISUAL: [slide] Recap card: "State: rounded box, a condition that lasts. Initial pseudostate: dot, one arrow. Ending: named state with a bullseye marker. Transition: arrow from source to target."
MOTION: Lines build on "rounded box", "dot" and "bullseye".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Keep the recap card words exactly as shown.
ROLE: recap
NARRATION: Recap. A state is a rounded box holding a condition. The initial pseudostate is a dot with one arrow to the first state. Endings are final states, and we name them when the difference matters. A transition is an arrow with a source and a target. Check reachability and exits on every machine you draw.
TRANSITION: Cut.

## SEGMENT 5 [content]: Events, guards and effects
### Scene 15  ·  14:17 to 15:20  ·  62 sec  ·  ~151 words
VISUAL: [diagram-build] The label "freezeRequested [no bookings ahead] / log the request" appears on a large card, with three coloured underlines that build one at a time under event, guard and effect.
MOTION: The event underlines on "the member asks"; the guard bracket underlines on "if the member has no bookings ahead"; the effect underlines on "the system logs it".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "freezeRequested" as one word with a capital R. Say the label parts as "event, guard, effect".
NARRATION: Every arrow carries a label, and every label has the same three part shape. Event, then a guard in square brackets, then a slash and an effect. Learn it as a sentence. Take the label freezeRequested, guard no bookings ahead, effect log the request. Read it aloud. When the member asks to freeze, if the member has no bookings ahead, the system logs the request, and the membership moves to the target state. The event is what triggers the arrow. It is the thing that happens. The guard is a condition that must be true at that moment for the arrow to fire. The effect is the behavior that runs while the arrow fires. All three parts are optional. No guard means always, once the event happens. No effect means nothing extra runs. And no event at all gives a special kind of arrow that we meet in a few minutes.
TRANSITION: Push.

### Scene 16  ·  15:20 to 16:26  ·  66 sec  ·  ~159 words
VISUAL: [slide] A four row table of event kinds: call or signal, time, change, completion, each with a Pulse Fitness example.
MOTION: Rows build in on "call", "time", "change" and "completion"; the word after highlights on "after twenty four hours".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "checkIn" and "memberCancels" exactly. Say "after twenty four hours" in captions.
NARRATION: Where do events come from? There are four kinds worth knowing. A call or signal event is a message arriving, like checkIn or memberCancels. This is the commonest kind. A time event is a duration passing. A sign up that expires after twenty four hours with no payment is a time event, written after twenty four hours. A change event fires when a condition becomes true, such as a class reaching capacity. And a completion event fires when a state's own work finishes. Two naming habits make machines readable. Name events as things that happened, like paymentCleared or classEnds, not as commands like clear payment. And keep each event name to one meaning, so that classEnds means the same thing on every arrow. One warning about numbers. The twenty four hours here, and the fifteen minute lockout later, are illustrative values for the exercise. They are not Pulse Fitness policy, and the real values would come from the sponsor.
TRANSITION: Dissolve.

### Scene 17  ·  16:26 to 17:29  ·  63 sec  ·  ~153 words
VISUAL: [diagram-build] Two arrows leave Requested, labelled capacityChecked seats available and capacityChecked class full, with a green tick on the pair. Then a red variant appears where the second guard reads class is popular, and a Venn diagram shows the overlap.
MOTION: The tick appears on "cannot both be true"; the red variant slides in on "class is popular"; the Venn overlap pulses on "popular class with seats left".
AVATAR: Picture-in-picture bottom-right, serious.
CAPTION NOTES: Spell "capacityChecked" as one word. Say "ambiguous" slowly.
NARRATION: Now the guard, and the rule that matters most in this lecture. A guard is checked at the moment the event occurs. When two arrows leave the same state on the same event, their guards must not both be true at the same time. Look at Requested. On capacityChecked, one arrow says seats available and the other says class full. A class cannot have seats available and be full, so exactly one arrow is enabled. Now suppose a careless team wrote the second guard as class is popular. A popular class that still has seats satisfies both guards. The model no longer says which arrow fires. The standard leaves that choice undefined, so each implementation picks its own, and two teams build two different systems from one diagram. That is an ambiguous machine. It is not a style preference. It is a modeling defect, and today's lab teaches your code to detect it.
TRANSITION: Push.

### Scene 18  ·  17:29 to 18:31  ·  62 sec  ·  ~151 words
VISUAL: [side-by-side] Left, a grid of states down the side and events across the top, with each cell showing a count of enabled arrows. Most cells show zero or one. One red cell shows two. Right, a plain-language caption.
MOTION: The grid fills row by row on "every state and every event"; a cell turns red on "two enabled"; a tick appears on a zero cell on "deliberately none".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "exclusive" for mutually exclusive. No acronyms.
NARRATION: Notice what the rule asks for and what it does not. It asks for exclusive guards. It does not ask for complete guards. If no guard is true, the event is simply discarded in that state. Sometimes that is exactly right. A member tries to cancel after the class began, no arrow handles it, so the state does not change, and the answer is no. Sometimes it is a gap, and your job is to tell the difference. Here is the review habit that does it. Draw a grid. States down the side, events across the top. In every cell, count the arrows that are enabled. A cell should hold exactly one, or deliberately none. A cell that holds two is ambiguous. A cell that holds none by accident is a hole in the requirements, and it is better to find it on the grid than in front of a member.
TRANSITION: Dissolve.

### Scene 19  ·  18:31 to 19:32  ·  61 sec  ·  ~147 words
VISUAL: [flow-animation] Two machines side by side, a Membership on the left and three Booking machines on the right. A message token labelled memberCancels flies from the Membership to each Booking. Two Bookings accept it and move to Cancelled. A third, in CheckedIn, ignores it.
MOTION: The token launches on "each future Booking receives"; two Bookings turn grey and move to Cancelled on "handles it according to its own state"; the third stays on "ignores it".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "memberCancels" and "spotOpened" exactly.
NARRATION: Last piece of the label, the effect. An effect is behavior that runs while the arrow fires. It can set a value, log something, or send a message. Sending messages is how machines talk to each other. When a membership is cancelled, its effect can be, each future Booking receives memberCancels. That event lands in each Booking's own machine, which handles it according to its own state and its own guards. This matters for guards. Every object has its own copy of the machine. When a spot opens in a full class, every waitlisted Booking receives spotOpened. But the guard says next in line, and it is evaluated once per Booking. Only the first in the queue has a true guard, so only that one moves to Confirmed. The others stay Waitlisted. No ambiguity, because the guards are tested inside separate machines, one object at a time.
TRANSITION: Push.

### Scene 20  ·  19:32 to 20:26  ·  54 sec  ·  ~130 words
VISUAL: [diagram-build] A state Authenticating with a do activity, and three arrows leaving it with no event, only guards valid, invalid and fewer failures, invalid and more failures, each leading to a different state.
MOTION: The do line appears on "verify the credentials"; three guard-only arrows fan out on "completion transition"; a finish flag pulses on "when the work ends".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Authenticating". Say "completion transition" as two words.
NARRATION: One last kind of arrow. Suppose a state does some work, such as Authenticating, which verifies a password. When the work finishes, the object should move on without anyone sending an event. The arrow that does this has no event, only a guard. It is called a completion transition, and it fires when the state's own activity ends. The same exclusivity rule applies. If three completion arrows leave Authenticating, their guards must be exclusive, and ideally they must also cover every outcome, so the object is never stuck in a state whose work has ended. We will see exactly that in the login example. For now, just keep the idea. An arrow with a guard and no event means, when you are done here, go there, if the guard holds.
TRANSITION: Dissolve.

### Scene 21  ·  20:26 to 20:45  ·  19 sec  ·  ~45 words
VISUAL: [slide] Recap card: "Label: event, guard, effect. Guards from one state on one event must be exclusive. No guard true means the event is discarded. Effects can message other objects."
MOTION: Lines build on "event, guard, effect", "exclusive" and "discarded".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Keep the recap card words exactly as shown.
ROLE: recap
NARRATION: Recap. A label reads event, guard, effect. Guards from one state on one event must be exclusive, or the machine is ambiguous. If no guard is true, the event is discarded. Effects can send messages to other objects, and each object has its own machine.
TRANSITION: Cut.

## SEGMENT 6 [pause]: Pause and try: spot the defect
### Scene 22  ·  20:45 to 23:05  ·  141 sec  ·  ~50 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A Booking state machine fragment. Confirmed has two arrows to Cancelled, both on memberCancels, one with guard before class start and one with guard never checked in. A countdown ring runs.
MOTION: The two arrows pulse alternately; the countdown ring sweeps for the full pause.
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "memberCancels". Say "two minutes".
NARRATION: Pause the video and try this. A teammate proposes two arrows from Confirmed to Cancelled, both on memberCancels. One has the guard before class start. The other has the guard never checked in. Is this machine acceptable? If not, describe a real member who triggers both. You have two minutes.
PAUSE: 120
QUESTION: A teammate draws two transitions from Confirmed to Cancelled, both on memberCancels. One has guard [before class start], the other has guard [never checked in]. Is the machine acceptable? If not, describe a member who makes both guards true, and say how you would repair it.
REVEAL: Not acceptable. A member who has not checked in and cancels before the class starts makes both guards true, so two transitions are enabled and the machine is ambiguous. Repair: keep a single transition, memberCancels with guard [before class start]. Never having checked in is already implied by being in Confirmed, because a checked in booking is in CheckedIn.
TRANSITION: Dissolve.

## SEGMENT 7 [content]: Entry, do, exit and defer
### Scene 23  ·  23:05 to 24:16  ·  70 sec  ·  ~170 words
VISUAL: [side-by-side] Left, the two overlapping guards as two circles with a shaded lens labelled "not checked in and before class start". Right, the repaired machine with one arrow, memberCancels, guard before class start, from Confirmed to Cancelled.
MOTION: The lens fills on "satisfies both guards"; the second arrow fades out on "already implied"; a tick lands on the repaired arrow on "one arrow is enough".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Spell "memberCancels". No acronyms.
NARRATION: Here is the answer to the pause. The machine is not acceptable. Picture a member who has not checked in and presses cancel an hour before class. Never checked in is true. Before class start is true. Both arrows are enabled, and the model cannot say which one fires. The repair is easy once you see why the second guard is redundant. A booking that has never been checked in is, by definition, still in Confirmed. A booking that was checked in lives in CheckedIn, which is a different state with its own arrows. The state already carries that information, so repeating it in a guard added nothing except the overlap. That is a useful instinct. Before you write a guard, ask whether the source state already says it. A guard that only repeats the state is redundant. It is harmless on its own, but it is exactly how overlaps sneak in. In the canonical machine, Confirmed on memberCancels has exactly one arrow, with the guard before class start. Good.
TRANSITION: Dissolve.

### Scene 24  ·  24:16 to 25:19  ·  64 sec  ·  ~154 words
VISUAL: [diagram-build] The Frozen state from the notation diagram grows its compartment line by line: entry pause billing, do show frozen notice at check in, exit clear frozen notice, defer changeTier. Three arrows are drawn into the box from different states, and three out.
MOTION: Entry line appears on "once, on arrival"; do line appears on "while the member is frozen"; exit line appears on "once, on leaving".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "Frozen". Say "entry, do, exit" as three separate words.
NARRATION: Now the lower compartment. Inside a state box you can list work that belongs to the state rather than to any one arrow. There are three kinds. Entry runs once, on arrival, however you arrived. Do runs while the object stays in the state, and stops when it leaves. Exit runs once, on leaving, whichever way you leave. Take Frozen. On entry, pause billing. While frozen, show a notice at check in. On exit, clear that notice. Why bother? Because they say a rule once. Imagine three arrows into Frozen. Without an entry action, each arrow would repeat, pause billing, and the day someone adds a fourth arrow they forget, and a frozen member gets charged. Put it on the state and every route in is covered, including routes added later. The same logic applies to exit. Whatever you set up on the way in, tear down on the way out, in one place.
TRANSITION: Push.

### Scene 25  ·  25:19 to 26:22  ·  63 sec  ·  ~152 words
VISUAL: [flow-animation] A timeline strip with three beats for the transition from Frozen to Active on unfreeze: exit Frozen clear notice, effect resume billing, entry Active enable booking. A token walks across the strip.
MOTION: The token lands on beat one on "exit the source"; on beat two on "then the effect"; on beat three on "then enter the target".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "unfreeze" as one word. No acronyms.
NARRATION: When an arrow fires, the order is fixed, and you must be able to replay it from the diagram. First, exit the source state. Second, run the arrow's effect. Third, enter the target state, which means its entry action, and then its do activity begins. Replay unfreeze, from Frozen to Active. Exit Frozen, clear the notice. Effect, resume billing. Enter Active, enable booking and check in. Now the design decision hiding here. Why is resume billing an effect of unfreeze, and not an exit action of Frozen? Because exit runs on every route out. A member can also leave Frozen by cancelling. If resume billing lived in exit, cancelling a frozen membership would restart billing for someone who just quit. Same trap with entry. Put work in entry or exit only when it is true for every way in or out. Put it on the arrow when it belongs to one route.
TRANSITION: Dissolve.

### Scene 26  ·  26:22 to 27:25  ·  63 sec  ·  ~152 words
VISUAL: [side-by-side] Left, Active with a loop arrow renewalCharged and a timeline showing exit and entry actions firing again. Right, Active with the same event listed inside the box as an internal transition, and a timeline showing only the effect.
MOTION: Exit and entry markers flash on the left on "disables booking for a moment"; the right stays calm on "nothing else runs"; the label internal transition lights up on "listed inside the box".
AVATAR: Picture-in-picture bottom-right, careful.
CAPTION NOTES: Spell "renewalCharged". Say "internal transition" as two words.
NARRATION: A related distinction trips people up. Suppose Active receives renewalCharged, the monthly charge went through, and the effect is to extend the end date. You could draw a loop arrow from Active back to Active. A loop is a self transition, and it leaves the state and re-enters it. That means exit runs, disabling booking and check in, and then entry runs, enabling them again. For a split second a member with a seat in the next class could be locked out. That is almost never what you mean. The alternative is an internal transition. You write it inside the state box, event, optional guard, slash, effect. The effect runs, the object stays put, and no exit or entry action fires. In Active, renewalCharged, changeTier with a guard, and the refusal to freeze with bookings ahead are all internal. Use a loop only when you really want the object to start over.
TRANSITION: Push.

### Scene 27  ·  27:25 to 28:31  ·  65 sec  ·  ~158 words
VISUAL: [diagram-build] The Frozen state with a small tray beneath it labelled Event pool. An event token changeTier Elite arrives from the left, bumps against Frozen, and slides into the tray instead of disappearing.
MOTION: The token arrives on "asks to change tier"; it drops into the tray on "held in the pool"; the tray glows on "does not trigger anything".
AVATAR: Picture-in-picture bottom-right, clear and measured.
CAPTION NOTES: Spell "changeTier". Say "event pool" as two words.
NARRATION: Now the fourth line of the compartment, defer. A member asks to change tier while the membership is Frozen. Frozen cannot sensibly re-price a plan that is paused, but throwing the request away loses a real intention. So the state lists defer changeTier. Here is the precise meaning, and it is the point most often misunderstood. A deferred event does not trigger a transition. It does nothing at all. It is held in the event pool, which is the place where events wait to be processed. It stays there until the object reaches a state that does not defer it and can handle it. Then the event is handled as if it had just arrived, including a check of its guard. The state that defers an event is like a receptionist who says, I have written that down, and I will pass it on when your case reaches the right desk. Nothing is lost, and nothing happens yet.
TRANSITION: Dissolve.

### Scene 28  ·  28:31 to 29:40  ·  70 sec  ·  ~168 words
VISUAL: [slide] A three row table headed "What happens to an event in a state": an arrow is enabled, it fires; guards false or nothing handles it, it is discarded; the state defers it, it waits in the pool. Beneath, a line: final state reached, the pool is discarded.
MOTION: Rows build on "fires", "discarded" and "waits in the pool"; the last line slides in on "final state".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "discarded" clearly. Spell "defer" as written.
NARRATION: So an event that arrives in a state has exactly three possible fates. If an arrow for it is enabled, that arrow fires. If there is no arrow for it, or every guard is false, and the state does not defer it, the event is discarded. That is the refusal. And if the state defers it, it waits in the pool. When the object later enters a new state, the pool is scanned. Events the new state also defers stay. The others are dispatched in order, as though they had just arrived. One more rule. If the object reaches a final state first, nothing will ever handle the waiting events, so they are discarded with the pool. A note on spelling. The standard writes a deferral as the event name, a slash, and the word defer. Some tools and textbooks write defer, a slash, and the event name. This course uses the second form in its diagrams. They mean the same thing, so read whichever your tool uses.
TRANSITION: Dissolve.

### Scene 29  ·  29:40 to 30:04  ·  24 sec  ·  ~58 words
VISUAL: [slide] Recap card: "Entry on arrival, do while there, exit on leaving. Order: exit, effect, entry. Internal transition stays put. Deferred events wait in the pool."
MOTION: Lines build on "entry", "order" and "pool".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Keep the recap card words exactly as shown.
ROLE: recap
NARRATION: Recap. Entry runs on arrival, do runs while the object is there, exit runs on leaving. The order for an arrow is exit, effect, entry. An internal transition runs its effect without leaving. A deferred event is held in the pool until a state that can handle it is reached, and is discarded if the object ends first.
TRANSITION: Cut.

## SEGMENT 8 [content]: Two patterns: login and order
### Scene 30  ·  30:04 to 31:04  ·  60 sec  ·  ~144 words
VISUAL: [diagram-build] The login lockout diagram, w07b-login-lockout, builds from the left: the initial dot, LoggedOut, the arrow submitCredentials, then Authenticating with its do activity.
MOTION: The dot and LoggedOut appear on "starts logged out"; the arrow draws on "submitCredentials"; the do line fades in on "verify credentials".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "LoggedOut", "LoggedIn" and "submitCredentials" exactly.
NARRATION: Let's apply everything to two small machines before we return to Pulse Fitness. First a login with lockout, because every system has one. The user starts LoggedOut. When the user submits credentials, the machine moves to Authenticating. Authenticating is a real state, with a do activity, verify the credentials, because verification takes time and can fail in different ways. Why is that a state and not just an arrow? Because something has to hold the object while the work happens, and because that is where the branching lives. When the do activity ends, the machine has to decide what the result means, and it does that with completion arrows, the ones with a guard and no event. The structure is the same one you saw for Requested. A state, some work, and a fan of exclusive guards that decide where the object goes next.
TRANSITION: Push.

### Scene 31  ·  31:04 to 32:09  ·  65 sec  ·  ~157 words
VISUAL: [diagram-build] Three arrows fan out from Authenticating: valid to LoggedIn with effect reset failures; invalid and failures less than two to LoggedOut with effect add one and show an error; invalid and failures at least two to Locked with effect lock the account.
MOTION: The first arrow draws on "valid"; the second on "fewer than two earlier failures"; the third on "third bad attempt".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "failures" as a lower case attribute name. Say "at least two".
NARRATION: Three arrows leave Authenticating. The first has guard valid and goes to LoggedIn, with the effect, reset the failure count. The second has guard invalid, and fewer than two earlier failures. It returns to LoggedOut, adds one to the failure count and shows an error. The third has guard invalid, and at least two earlier failures. That is the third bad attempt in a row, and it moves to Locked. Check the guards the way you would in a review. Valid and invalid cannot both be true. Within invalid, fewer than two and at least two cannot both be true. So the three are exclusive. Do they cover every outcome? Every attempt is either valid or invalid, and every invalid one has some failure count, so yes. When a machine's guards are both exclusive and complete, the object can never be stranded after its work ends. That is the ideal to aim for on any completion fan.
TRANSITION: Dissolve.

### Scene 32  ·  32:09 to 33:12  ·  64 sec  ·  ~154 words
VISUAL: [side-by-side] Left, a messy variant with states Failed0, Failed1, Failed2, Failed3 chained in a row. Right, the clean machine with one LoggedOut state and a failures attribute in a small class box.
MOTION: The four chained states appear on "a state per count"; they fade on "that does not scale"; the small class box slides in on "a number the guard reads".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "failures" and "Locked". No acronyms.
NARRATION: Notice a design choice. Locked is a state, but how many failures so far is just a number. You could draw a state for every count, Failed once, Failed twice, and so on, but that repeats the tier mistake from earlier. Those states would have identical arrows and identical rules. Only the number would differ. Keep it as an attribute, and let the guard read it. Reserve states for the things that change what is legal. Locked is a true state, because while locked, a correct password is refused. It leaves on a time event, after fifteen minutes, or when an administrator unlocks it, and both reset the count. LoggedIn leaves on logout, or on an idle timeout, after thirty minutes. Those two numbers are illustrative, a real system would take them from its security policy. The point of the example is the shape. Do, completion arrows, exclusive guards, a counter, and time events.
TRANSITION: Push.

### Scene 33  ·  33:12 to 34:11  ·  59 sec  ·  ~142 words
VISUAL: [diagram-build] The order diagram, w07b-order-lifecycle, builds across the top: Placed, Paid, Packing with its compartment.
MOTION: Placed and Paid appear on "a generic web order"; the arrow draws on "warehouseAccepts"; the compartment lines write on "pick and pack the items".
AVATAR: Picture-in-picture bottom-right, relaxed.
CAPTION NOTES: Spell "customerCancels", "warehouseAccepts" and "paymentAuthorized". Say that the order is not part of the Pulse Fitness case.
NARRATION: The second pattern is an online order. This one is not part of the Pulse Fitness case. I chose it because everyone has placed an order, and because it shows deferral doing real work. The order starts Placed. When payment is authorized, it becomes Paid. When the warehouse accepts it, it becomes Packing. If the customer cancels while it is only Placed or Paid, life is simple, the order goes to Cancelled, and a refund runs if money was taken. Now the interesting state. Packing has a do activity, pick and pack the items. While staff are walking the shelves and filling the box, the order cannot sensibly be cancelled. The items are half packed, a label may be printed, and the warehouse system is partway through a sequence. What should the model do with a cancel request that arrives right then?
TRANSITION: Dissolve.

### Scene 34  ·  34:11 to 35:10  ·  59 sec  ·  ~143 words
VISUAL: [flow-animation] A customerCancels token arrives at Packing and drops into the event pool; the do activity finishes; a completion arrow moves the order to Shipped; the token is released and meets two cases: a guard reading parcel not yet scanned is true, order goes to Cancelled with a recall; or false, the token is discarded.
MOTION: The token drops into the pool on "defers customerCancels"; the arrow to Shipped draws on "packing finishes"; the two outcomes split on "if the parcel was already scanned".
AVATAR: Picture-in-picture bottom-right, measured.
CAPTION NOTES: Spell "customerCancels" and "Shipped". No acronyms.
NARRATION: The model has three options. It could reject the cancel outright, which is simple but cruel to a customer who changed their mind a minute after the warehouse started. It could interrupt the packing, which is complex and risky. Or it can defer. Packing lists defer customerCancels, so the request waits in the pool. When packing finishes, a completion arrow moves the order to Shipped. Shipped handles customerCancels with a guard, parcel not yet scanned. If the carrier has not scanned the parcel, the effect is recall it and refund, and the order goes to Cancelled. If the parcel was already scanned, the guard is false, and the request is discarded. Notice that the guard is not exhaustive on purpose. A scanned parcel simply cannot be cancelled. Deferral plus a guard is how this machine says, yes, later, if it is still possible.
TRANSITION: Push.

### Scene 35  ·  35:10 to 36:12  ·  61 sec  ·  ~148 words
VISUAL: [slide] A three column comparison of the cancel request in Packing: Reject now, Interrupt packing, Defer. Under each, a one line cost: unhappy customers, complex and risky, delayed answer but safe.
MOTION: Columns build on "reject", "interrupt" and "defer"; a star lands on the third column on "analyst's decision".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: No acronyms.
NARRATION: Which of the three options is right? That is not a modeling question. It is a business question that the diagram forces you to ask. Rejecting is cheapest to build and worst for the customer. Interrupting gives the best customer answer and costs the most, and it adds risk. Deferring costs a pool and one guard, and the customer gets a delayed but safe answer. The value of the state machine is that you cannot leave the question unanswered. A team with only a list of use cases can write cancel an order and never discover that nobody decided what happens mid packing. A team with a state machine has a cell on its grid for Packing and customerCancels, and an empty cell is conspicuous. When you find such a cell, take it to the stakeholder who owns the rule, and write down the decision in the diagram.
TRANSITION: Dissolve.

### Scene 36  ·  36:12 to 36:33  ·  21 sec  ·  ~51 words
VISUAL: [slide] Recap card: "Login: do activity, then exclusive guards on completion arrows. Counts are attributes, not states. Order: defer plus a guard means later, if still possible."
MOTION: Lines build on "do activity", "attributes" and "later".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Keep the recap card words exactly as shown.
ROLE: recap
NARRATION: Recap. The login uses a do activity and three exclusive completion guards, and keeps the failure count as an attribute. The order uses deferral plus a guard to say, handle this later, if it is still possible. In both, an empty cell on the grid is a question for a stakeholder.
TRANSITION: Cut.

## SEGMENT 9 [content]: The Booking machine and the use case flows
### Scene 37  ·  36:33 to 37:32  ·  60 sec  ·  ~144 words
VISUAL: [diagram-build] The canonical Booking diagram, w07b-booking-state-machine, builds along the happy path: dot, Requested, Confirmed, CheckedIn, Completed, with the guards written on each arrow.
MOTION: The dot and Requested appear on "starts at Requested"; the guard text writes on "seats available"; the path lights up on "the happy path".
AVATAR: Picture-in-picture bottom-right, pleased to be here.
CAPTION NOTES: Spell all states exactly as written, and "capacityChecked", "checkIn" and "classEnds".
NARRATION: Now the machine everyone shares. This is the canonical Pulse Fitness Booking machine, the one in Lab three, and every other model in the project must agree with it. Walk the happy path first. A booking starts at Requested. The system checks capacity, and the event capacityChecked arrives with the guard seats available. The booking becomes Confirmed. Hours or days later, on class day, the member arrives and the associate sends checkIn. The guard says on class day, before class end, and the booking becomes CheckedIn. When the class ends, classEnds arrives, and CheckedIn moves to Completed with no guard at all. Four states, three arrows, and it reads like a sentence. The member asked, the class had room, the member showed up, the class happened. Every Pulse Fitness stakeholder could follow that without knowing UML, and that is the point of the diagram.
TRANSITION: Push.

### Scene 38  ·  37:32 to 38:30  ·  58 sec  ·  ~139 words
VISUAL: [diagram-build] The remaining arrows draw in one at a time: Requested to Waitlisted with class full; Waitlisted to Confirmed on spotOpened; Waitlisted to Cancelled on memberCancels; Confirmed to Cancelled on memberCancels with before class start.
MOTION: The waitlist arrow draws on "class is full"; the promotion arrow draws on "next in line"; the two cancel arrows draw on "memberCancels".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "spotOpened" and "memberCancels". Say "Waitlisted" slowly.
NARRATION: Now the unhappy paths. If the class is full, capacityChecked with the guard class full sends Requested to Waitlisted. When someone cancels and a spot opens, spotOpened arrives with the guard next in line, and the first waiting booking becomes Confirmed. A waitlisted member can also change their mind. memberCancels from Waitlisted has no guard at all, because there is nothing to protect. They simply leave the line. A Confirmed booking can be cancelled too, but only before the class starts, so that arrow has the guard before class start. Four arrows added. Now do the exclusivity review on the pairs that share a source and an event. Requested on capacityChecked, seats available against class full, exclusive. Waitlisted has two different events. Confirmed has three different events, so nothing collides. Eight arrows in total, and no overlapping guards anywhere.
TRANSITION: Dissolve.

### Scene 39  ·  38:30 to 39:31  ·  61 sec  ·  ~148 words
VISUAL: [side-by-side] Left, the Confirmed state with the classEnds arrow to NoShow, guard never checked in. Right, the CheckedIn state with the classEnds arrow to Completed. Between them, a tag reading different source states.
MOTION: Both arrows glow on "classEnds"; the tag appears on "different source states"; a small note appears on the left arrow on "redundant but harmless".
AVATAR: Picture-in-picture bottom-right, careful.
CAPTION NOTES: Spell "NoShow" and "CheckedIn". No acronyms.
NARRATION: One more detail to read closely. The event classEnds appears on two arrows. From Confirmed it goes to NoShow with the guard never checked in. From CheckedIn it goes to Completed with no guard. Is that a collision? No, because the two arrows leave different states. The exclusivity rule is about one source state and one event. At any moment a booking is in exactly one state, so only one of those arrows can even be considered. A fair question is whether the guard never checked in is needed at all, since a booking still in Confirmed has by definition never been checked in. It is redundant. The canonical machine keeps it as a readable note of intent, and the lab uses it as a guard key. A redundant guard is a smell, because it invites overlap later. But it is not a defect. Overlap is the defect.
TRANSITION: Push.

### Scene 40  ·  39:31 to 40:40  ·  69 sec  ·  ~167 words
VISUAL: [screen-recording] A code editor showing the Lab 03 starter file state_machine.py with the function names fire, available_transitions, is_final, run and reachable_states highlighted one by one, then a test output with one red line reading ambiguous transition.
MOTION: Function names highlight on "available_transitions", "fire" and "reachable_states"; the red line appears on "ambiguous transition".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "state_machine.py" with the underscore. Say "Lab 03" as "lab three".
NARRATION: Lab three turns this diagram into a small engine. You build a general machine, then configure it with exactly the Booking machine you just saw. The guard keys in the lab are the same ideas in code, like seats_available and class_full. One function finds the available transitions for a state, an event, and a context of true and false guard values. Another, fire, returns the new state. And here is the lecture's point turned into a test. If fire finds zero matching transitions, it raises an error, because the event is not legal here. If it finds more than one, it raises an error that says ambiguous, instead of quietly picking the first. A third function walks the arrows from the initial state, ignoring guards, to find states nobody can reach. The write up asks you to explain why the engine treats two matches as an error. If you understand the last two segments, you already have the answer. See the week overview for the due date.
TRANSITION: Dissolve.

### Scene 41  ·  40:40 to 41:39  ·  59 sec  ·  ~143 words
VISUAL: [slide] A use case card for Book a Class with main flow steps and two alternate flows, and a big question mark leading to a Booking state machine thumbnail.
MOTION: Alternate flows highlight on "alternate flow"; a dotted arrow draws to the thumbnail on "does it become a transition".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "Book a Class" with capitals. No acronyms.
NARRATION: Now a skill that connects this week to Week five. A fully dressed use case lists a main flow and alternate flows. Students often assume that every alternate flow becomes a transition. It does not, and learning the test will save you from a cluttered diagram. The test is this. Does the flow end with an object that has a state machine sitting in a different state than before? If yes, you have a transition, and the condition that selects the flow becomes the guard. If the flow is a refusal, or it never creates the object in the first place, there is no movement of that object, so there is no transition. The refusal is still real behavior. It belongs in the use case description. It just does not belong on this object's diagram. Let's run six real flows through that test.
TRANSITION: Push.

### Scene 42  ·  41:39 to 42:55  ·  76 sec  ·  ~183 words
VISUAL: [side-by-side] A two column table: flows on the left, outcome on the right. Rows appear one by one with a green Transition tag or a grey No transition tag.
MOTION: Row one tags green on "seats are available"; row two tags green on "class is full"; rows three to six tag grey on "no Booking is ever created".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Check In at Front Desk" and "Cancel a Booking". Say "walk in" as two words.
NARRATION: Flow one, Book a Class, seats available. The use case creates a Booking, and its first move is Requested to Confirmed on capacityChecked, guard seats available. Transition. Flow two, the class is full and the member joins the waitlist. That is the other guard on the same event, Requested to Waitlisted. Transition. Flow three, the membership is not active and the booking is refused at step two. No Booking was created, so there is no object, and no machine. Only the Membership machine was read. No transition. Flow four, at check in there is no booking today, so the associate offers a walk in. That is a different use case that creates a new Booking from the start. No transition on the booking that does not exist. Flow five, the membership is frozen, so check in is blocked. The use case refuses before checkIn is ever sent, and the Booking stays Confirmed. No transition. Flow six, a member tries to cancel after the class began. The guard before class start is false, the event is discarded, and the state is unchanged. No transition.
TRANSITION: Dissolve.

### Scene 43  ·  42:55 to 43:59  ·  64 sec  ·  ~154 words
VISUAL: [side-by-side] Left, the Assignment 3 check in description with the line "class has not yet started" highlighted. Right, the Booking guard "on class day, before class end" highlighted. A double arrow between them with a question mark.
MOTION: The left line glows on "not yet started"; the right guard glows on "before class end"; a sync icon appears on "change both together".
AVATAR: Picture-in-picture bottom-right, candid.
CAPTION NOTES: Spell "Assignment 3". Say "before class end".
NARRATION: A final honest note about consistency. The sample check in description from Assignment three says the system verifies the class has not yet started. The canonical Booking machine says check in is allowed on class day, before class end. Those are not the same rule. A member who arrives ten minutes late fits one and not the other. For Lab three and for the exam, the canonical machine governs. But in a real project you would not shrug. You would take the question to the sponsor, decide which rule the business wants, and then change both documents in the same sitting. This is the everyday value of having a state machine next to your use cases. It gives the two models a place to disagree out loud, instead of in the code, months later. Models that cannot contradict each other are rare. Models whose contradictions are cheap to find are what we are building.
TRANSITION: Push.

### Scene 44  ·  43:59 to 44:20  ·  22 sec  ·  ~52 words
VISUAL: [slide] Recap card: "Booking: Requested is initial, three endings. A flow becomes a transition only if it moves an existing object to a new state. Refusals and flows that never create the object produce none."
MOTION: Lines build on "initial", "moves an existing object" and "refusals".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Keep the recap card words exactly as shown.
ROLE: recap
NARRATION: Recap. The Booking machine starts at Requested and has three endings. A flow becomes a transition only when it moves an existing object to a new state. Refusals, and flows that never create the Booking, produce no transition, and the guard on a transition comes from the condition that selects the flow.
TRANSITION: Cut.

## SEGMENT 10 [pause]: Pause and try: what waits in the pool
### Scene 45  ·  44:20 to 46:40  ·  140 sec  ·  ~48 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] Two event sequences written side by side for a Premium, Active membership with no bookings ahead. Path A: freezeRequested, changeTier to Elite, unfreeze. Path B: freezeRequested, changeTier to Elite, cancelRequested. A countdown ring runs.
MOTION: The two paths pulse alternately; the countdown ring sweeps for the full pause.
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "changeTier" and "cancelRequested". Say "two minutes".
NARRATION: Pause the video and try this. A Premium member is Active with no bookings ahead. Frozen defers changeTier. Run two paths. Path A, freeze, request Elite, unfreeze. Path B, freeze, request Elite, cancel. After each event, write the state, the pool, and the tier. You have two minutes.
PAUSE: 120
QUESTION: A Premium, Active membership has no bookings ahead. Frozen defers changeTier. Path A: freezeRequested, changeTier to Elite, unfreeze. Path B: freezeRequested, changeTier to Elite, cancelRequested. After each event, give the state, the contents of the pool and the tier.
REVEAL: Path A: Frozen with an empty pool and tier Premium; Frozen with changeTier Elite in the pool and tier Premium; then Active, the pool is scanned, changeTier is released, its guard [tier differs] is true, and the tier becomes Elite with a re-price. Path B: the same first two steps, then Cancelled, a final state, so the pool is discarded and the tier stays Premium.
TRANSITION: Dissolve.

## SEGMENT 11 [example]: Pulse Fitness worked example: the Membership life cycle
### Scene 46  ·  46:40 to 47:41  ·  61 sec  ·  ~147 words
VISUAL: [flow-animation] Two tracks of the Membership machine. On both, Premium Active goes to Frozen and changeTier Elite drops into the pool. On track A an unfreeze arrow returns to Active, the token is released, and the tier badge changes to Elite. On track B a cancelRequested arrow goes to Cancelled and the token is crossed out.
MOTION: The token drops into the pool on "waits in the pool"; the badge flips to Elite on "released into Active"; the token is crossed out on "nothing can ever handle it".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Spell "changeTier", "unfreeze" and "cancelRequested". Say "path A" and "path B".
NARRATION: Let's check your answer, because it is the heart of the design we are about to build. Path A. The member freezes, and the machine is Frozen with an empty pool, tier Premium. The member asks for Elite. Frozen defers changeTier, so the machine stays Frozen, the pool now holds changeTier Elite, and the tier is still Premium. Then unfreeze. The machine leaves Frozen and enters Active. Now the pool is scanned. Active does not defer changeTier, so it is released. Its guard is, tier differs, and Elite differs from Premium, so the internal transition fires and the plan is re-priced. Final tier, Elite. Path B is the same for two steps. Then cancelRequested sends the machine to Cancelled, a final state. Nothing can ever handle the waiting request, so it is discarded with the pool. The tier stays Premium. If you got both, you understand deferral.
TRANSITION: Dissolve.

### Scene 47  ·  47:41 to 48:47  ·  66 sec  ·  ~160 words
VISUAL: [whiteboard] On the running whiteboard, the Membership box from earlier gets a state list drawn beside it: Pending with a dot, Active, Frozen, PastDue, Cancelled. A cut-out of the case packet shows the lines about Basic, Premium and Elite, freezes, cancellations and renewal billing.
MOTION: The case packet cut-out slides in on "case packet"; the five states write in on "sign up, active, paused, in arrears and ended"; the tier is crossed off the state list on "an attribute".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Pending", "Active", "Frozen", "PastDue", "Cancelled". Spell "Basic", "Premium", "Elite".
NARRATION: Now design the whole Membership machine, in four moves. Move one, choose the states. The case packet gives us the raw material. Three tiers, Basic, Premium and Elite. Signup, tier changes, freezes, cancellations, and renewal billing that goes through the existing payment gateway. We ask, at each point in a membership's life, which events are legal? A new sign up is not usable until payment clears. Call that Pending, and it is the initial state. A paid membership allows booking and check in. That is Active. A paused membership allows neither and does not bill. That is Frozen. A renewal that failed leaves the member in a grace period, owing money. That is PastDue. And Cancelled ends the life. Five states. The tier is not one of them, for the reason we met earlier. Premium and Elite members are both Active, and the same events are legal for both. The tier is an attribute that guards and effects may read.
TRANSITION: Push.

### Scene 48  ·  48:47 to 49:43  ·  56 sec  ·  ~135 words
VISUAL: [diagram-build] The membership diagram, w07b-membership-state-machine, builds arrow by arrow: paymentCleared, signupExpired, freezeRequested with its guard, unfreeze, renewalFailed, paymentCleared from PastDue.
MOTION: Pending to Active draws on "paymentCleared"; the long top arrow draws on "after twenty four hours"; the freeze arrow draws on "no bookings ahead".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "signupExpired" and "renewalFailed". Say "twenty four hours is illustrative".
NARRATION: Move two, the arrows. From Pending, paymentCleared moves to Active, and the effect is, issue the member card. If no payment arrives, a time event, signupExpired after twenty four hours, an illustrative figure, sends Pending to Cancelled. From Active, renewalFailed moves to PastDue. From PastDue, paymentCleared returns to Active, with the effect, record the payment. And now the interesting arrow. freezeRequested from Active, with the guard no bookings ahead, moves to Frozen, with the effect, log the request. Why that guard? Because the packet lists freezes as a feature, but a frozen membership cannot attend, and a confirmed booking for a frozen member is exactly the Saturday morning problem we opened with. So the rule is, no freezing while future bookings exist. And to leave Frozen, unfreeze returns to Active, with the effect, resume billing.
TRANSITION: Dissolve.

### Scene 49  ·  49:43 to 50:45  ·  62 sec  ·  ~149 words
VISUAL: [side-by-side] Left, Active with an internal transition freezeRequested guard bookings ahead, effect refuse and list the bookings. Right, the arrow to Frozen with the opposite guard no bookings ahead. A two circle diagram shows no overlap.
MOTION: The internal refusal appears on "stays in Active"; the circles separate on "exact opposites"; a tick lands on "exclusive".
AVATAR: Picture-in-picture bottom-right, careful.
CAPTION NOTES: Spell "freezeRequested". No acronyms.
NARRATION: What about a member who asks to freeze while bookings exist? The guard on the arrow to Frozen is false, so that arrow is disabled. If nothing else handled the event, it would be discarded silently, and the member would see nothing happen. That is a poor experience, so we add an internal transition inside Active. freezeRequested, guard bookings ahead, effect refuse and list the bookings. Check the pair. No bookings ahead and bookings ahead are exact opposites, so exactly one is enabled in every case. The machine now answers every freeze request, and Active is never left on a refusal, so no exit or entry action runs. Active also lists two other internal transitions. renewalCharged extends the end date. changeTier, with the guard tier differs, re-prices the plan. A tier change to the tier you already hold fails the guard and is discarded, which is the right result.
TRANSITION: Push.

### Scene 50  ·  50:45 to 51:46  ·  61 sec  ·  ~147 words
VISUAL: [diagram-build] The Frozen and PastDue boxes with their compartments appear: entry, do, exit, defer. Cancelled receives three arrows, each labelled with the shared effect stop billing and cancel future bookings.
MOTION: The Frozen compartment writes on "pause billing"; the PastDue compartment writes on "retry the card daily"; the three arrows converge on "every route into Cancelled".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "PastDue" and "Cancelled". Say "grace period" as two words.
NARRATION: Move three, internal activities. Active, entry, enable booking and check in. Exit, disable them. Frozen, entry, pause billing. Do, show the frozen notice at check in. Exit, clear the notice. And defer changeTier. PastDue, entry, email the member. Do, retry the card daily. Exit, clear the notice. And defer changeTier as well. Why does PastDue defer it? Re-pricing a plan while the last charge keeps failing would muddle the retries, so the request waits until the member is Active again. Notice also what is not in the exit actions. Resume billing is an effect of unfreeze, not an exit of Frozen, because a frozen member who cancels must not be billed again. And the three routes into Cancelled, from Active, Frozen and PastDue, share one effect, stop billing and cancel future bookings, which we write on the arrows and not on a state that cannot have actions.
TRANSITION: Dissolve.

### Scene 51  ·  51:46 to 52:53  ·  68 sec  ·  ~164 words
VISUAL: [side-by-side] Left, the Membership machine. Right, the Booking machine. Dotted message arrows run from the Membership's cancel effect to Booking's Confirmed and Waitlisted states, and a dotted check mark from the Book a Class use case to the Membership's Active state.
MOTION: A message token travels on "memberCancels"; the check mark lands on "Active membership" ; the Elite badge appears beside Waitlisted on "who is next in line".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "memberCancels", "Confirmed" and "Waitlisted". Say "Elite" with a capital E.
NARRATION: Move four, the consistency check, and it is the one that separates a careful analyst from a hopeful one. Does this machine contradict the Booking machine? Walk the links. Booking a class requires an active membership, so the Book a Class alternate flow refuses at step two when the membership is anything but Active. That matches. Cancelling a membership sends memberCancels to each future Booking. A Confirmed booking before class start moves to Cancelled, and a Waitlisted one moves to Cancelled, using only arrows that already exist in the canonical machine. Nothing in the Membership machine adds, removes or renames a Booking state. What about Elite and its priority waitlist? That affects who counts as next in line, a rule the waitlist reads from the tier attribute. No Membership state changes. One open case worth raising with the sponsor, a PastDue member who still holds a Confirmed booking. The use case blocks check in. Whether the booking should also lapse is a business decision.
TRANSITION: Push.

### Scene 52  ·  52:53 to 53:53  ·  60 sec  ·  ~144 words
VISUAL: [screen-recording] The membership-state-machine widget on the lecture page. The viewer fires paymentCleared, ticks bookings ahead, fires freezeRequested and sees the refusal; unticks, fires freezeRequested, selects Elite, fires changeTier and sees it queue; fires unfreeze and sees it release.
MOTION: The refusal message appears on "guard is false"; the pool tray fills on "waits in the pool"; the tier badge changes on "released".
AVATAR: Voice-only over screen recording, then picture-in-picture.
CAPTION NOTES: Name the widget "membership-state-machine" on screen. Spell "changeTier".
NARRATION: Now try it yourself in the widget on this page. Three experiments. First, fire paymentCleared to reach Active, tick the box, member has bookings ahead, and fire freezeRequested. The state card shows the arrow to Frozen disabled by its guard, and the refusal fires instead, because its sibling guard is true. Second, untick the box and fire freezeRequested again. Watch the log show exit, effect, entry, in that order. Select Elite, fire changeTier, and see it wait in the pool. Fire unfreeze and watch it released and handled. Third, from Active fire unfreeze, which no arrow handles, and see it rejected. Then switch on defect mode, which rewrites the freeze guard to something that is always true, tick bookings ahead, and fire freezeRequested. Two arrows are enabled at once, and the widget reports the ambiguity. That is the defect from Lab three, now visible.
TRANSITION: Dissolve.

### Scene 53  ·  53:53 to 54:57  ·  64 sec  ·  ~154 words
VISUAL: [chart] A grid with the five Membership states down the side and the nine events across the top. Cells show a coloured tag: fires, guard, deferred, none. A few cells are circled in amber.
MOTION: Rows fill on "Pending", "Active" and "Frozen"; an amber circle pulses on "a freeze request while PastDue"; a second pulses on "changeTier in Pending".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Spell "PastDue" and "Pending". Say "grid" clearly.
NARRATION: Finish with the review habit, the grid. Five states down, nine events across, and in every cell, the arrow that fires, a guard that blocks, a deferral, or nothing. Most cells are deliberate. unfreeze in Active is nothing, there is nothing to unfreeze. renewalCharged in Frozen is nothing, because billing is paused. Two cells deserve a conversation with the sponsor. A freeze request while PastDue. No arrow handles it, so it is discarded, and the member sees nothing. Is that what the business wants, or should a member in arrears get a message that says pay first? And changeTier in Pending. Nothing handles it, and Pending does not defer it. Plausible, since a sign up is not yet a membership, but worth confirming. Those two cells are the output of your analysis. A diagram that has had every cell questioned is a model you can hand to a developer and a tester with confidence.
TRANSITION: Dissolve.

## SEGMENT 12 [mistakes]: Common mistakes
### Scene 54  ·  54:57 to 55:53  ·  57 sec  ·  ~137 words
VISUAL: [side-by-side] Left, a state machine whose states are Check Capacity, Send Email, Update Record. Right, the corrected version with states Requested, Confirmed and effects on the arrows. A red cross over the left, a tick over the right.
MOTION: The red cross draws on "drew an activity diagram"; the arrows shift on "keep verbs on the arrows"; the tick lands on "conditions that last".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: No acronyms. Spell "Send Email" as the state label on screen.
NARRATION: Let's close with the mistakes I see most. Mistake one, using a state machine for a process. If your states are named Check Capacity, Send Email and Update Record, you drew an activity diagram wearing the wrong clothes. A state is a condition that lasts, like Confirmed. Verbs belong on arrows as events or effects, or in activity diagrams. The tell is the duration test. If you cannot say how long the object spends there, it is not a state. Mistake two, making every attribute value a state. A state per membership tier, or a state per failed login. If the legal events and guards do not change, keep it an attribute and let the guards read it. Diagrams with a state for every value grow without bound and still fail to answer the questions that matter.
TRANSITION: Push.

### Scene 55  ·  55:53 to 56:50  ·  57 sec  ·  ~138 words
VISUAL: [diagram-build] Two overlapping guards on one event drawn as overlapping circles with a red lens, followed by a single use case with four alternate flows, three of them greyed out with the label No transition.
MOTION: The lens pulses on "can both be true"; three flows grey out on "never create the object"; one flow stays bright on "moves an existing object".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "alternate flows". No acronyms.
NARRATION: Mistake three, overlapping guards. Two arrows from one state on one event, with guards that can both be true. The machine is ambiguous, implementers will choose differently, and the lab's engine will refuse to run it. Test every combination of the inputs, and when two guards seem to overlap, ask whether the state already says what the guard says. Mistake four, turning every alternate flow into a transition. Only flows that leave an existing object in a different state do. A refusal produces no transition. A flow that never creates the object produces none either. Write those in the use case description, and leave the diagram for movement. Both mistakes come from the same habit, which is drawing from the screen. Draw from the object. Ask, what is it, what can happen to it, what does it become?
TRANSITION: Push.

### Scene 56  ·  56:50 to 57:48  ·  58 sec  ·  ~140 words
VISUAL: [flow-animation] An event token dropped into the pool of a Frozen state. A false path shows the token triggering an arrow; a true path shows the token waiting, then being released later. A final panel shows the token discarded when the object reaches a final state.
MOTION: The false path is crossed out on "does not trigger anything"; the true path lights on "waits"; the discard animation plays on "ends first".
AVATAR: Picture-in-picture bottom-right, firm and kind.
CAPTION NOTES: Spell "event pool". Say "defer" clearly.
NARRATION: Mistake five, thinking a deferred event triggers something. Deferral is not a transition. When a state defers an event, nothing happens at that moment. The event is parked in the pool. It waits until the object reaches a state that does not defer it and can handle it, and then it is handled as if it had just arrived, including a check of its guard. And if the object reaches a final state first, the event is discarded, because no state will ever handle it. If you remember one picture, remember a note in a tray, not an arrow. One more habit worth building. When you finish a machine, run the grid. Every state, every event, one enabled arrow or a deliberate none. Most of the defects in this lecture, overlaps, holes, dead states, show up the moment you do.
TRANSITION: Dissolve.

## SEGMENT 13 [summary]: Summary and what comes next
### Scene 57  ·  57:48 to 58:52  ·  64 sec  ·  ~154 words
VISUAL: [slide] A summary card with five lines that build one at a time: state, transition label, internal activities, deferral, guards. Beside it the whiteboard with Booking and Membership machines side by side.
MOTION: Lines build on "state", "label", "entry, do and exit", "pool" and "exclusive".
AVATAR: Picture-in-picture bottom-right, warm.
CAPTION NOTES: Spell "Booking" and "Membership" as classes. No acronyms.
NARRATION: Here is what you can do now. A state machine diagram follows one object through its life. A state is a condition that lasts for an interval of time. Transitions are labelled event, guard, effect. The event triggers, the guard must be true, and the effect runs. The initial pseudostate points to the first state, and ending states have nowhere to go. Inside a state, entry runs on arrival, do runs while there, exit runs on leaving, and for an arrow the order is exit, effect, entry. An internal transition runs its effect without leaving. A deferred event waits in the pool until a state that can handle it is reached, and it is discarded if the object ends first. Guards from one state on one event must be exclusive, or the machine is ambiguous. And a use case flow becomes a transition only when it moves an existing object to a different state.
TRANSITION: Dissolve.

### Scene 58  ·  58:52 to 59:55  ·  62 sec  ·  ~151 words
VISUAL: [timeline] A timeline of the next lecture's topics along the bottom: verify models, layers, coupling, cohesion, design strategies, with the Lab 03 badge at the start.
MOTION: Topics appear on "verify", "layers", "coupling", "cohesion" and "design strategies"; the Lab 03 badge pulses on "lab three".
AVATAR: Full-screen presenter, warm.
CAPTION NOTES: Spell "Lecture 8A" as "lecture eight A". Say "coupling" and "cohesion" slowly.
NARRATION: Next time, in lecture eight A, we move from analysis to design. Moving to design starts with verification, checking that the use case, class and behavioral models agree with each other before anyone builds from them. You have just seen the first example, the check in rule that differs between a use case and the Booking machine. Then we meet layers, and two measures of design quality, coupling and cohesion. The lecture ends with design strategies, build, buy or outsource, which is the decision Pulse Fitness corporate has deliberately left open. Before then, lab three is assigned this week, so start with the Booking machine tests, and see the week overview for the due date. For the discussion prompt, pick an object in your own life with a life cycle, list its states and one guarded transition, and say which alternate flow would not become a transition. See you next time.
TRANSITION: Fade out.

## ON-SCREEN TEXT INVENTORY
- Title card: "State machine diagrams" with the Pulse Fitness name.
- Label shape on screen: event [guard] / effect, and the reading of freezeRequested [no bookings ahead] / log the request.
- Order of actions for an external transition: exit the source, run the effect, enter the target.
- Three fates of an event: fires, discarded, waits in the pool; and "final state: the pool is discarded".
- Review checklist: reachable, a way out, one start, named endings, exclusive guards.
- The eight Booking transitions with guards as in the canonical machine and Lab 03.
- The flow test: "Does the flow leave an existing object in a different state?"
- Recap cards at the end of each content segment, exactly as written in the script.
- Pause questions and reveals as written for the two pause segments.

## ASSETS NEEDED
- Export diagrams w07b-state-notation.svg, w07b-login-lockout.svg, w07b-order-lifecycle.svg, w07b-booking-state-machine.svg and w07b-membership-state-machine.svg from the site.
- Screen-record the membership-state-machine widget following the three experiments in segment 11, including defect mode.
- Screen-record the Lab 03 starter file state_machine.py and a failing test run that shows the ambiguous transition error.
- B-roll: the Uptown front-desk tablet with a frozen banner and a confirmed booking; an animated event token and tray for the pool.
- Animated grid of Membership states by events for the review segment.

## CHAPTER LIST
- 00:00 Cold open: The freeze that nobody could explain
- 01:13 What you will be able to do
- 02:12 Behavior that depends on history
- 08:31 States, transitions and the two end markers
- 14:17 Events, guards and effects
- 20:45 Pause and try: spot the defect
- 23:05 Entry, do, exit and defer
- 30:04 Two patterns: login and order
- 36:33 The Booking machine and the use case flows
- 44:20 Pause and try: what waits in the pool
- 46:40 Pulse Fitness worked example: the Membership life cycle
- 54:57 Common mistakes
- 57:48 Summary and what comes next

