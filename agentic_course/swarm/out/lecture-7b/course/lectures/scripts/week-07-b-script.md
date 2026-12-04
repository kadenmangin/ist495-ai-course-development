# Week 07 · Lecture B script: State machine diagrams

STATUS: deck-based
WORDS: 7847
RUNTIME: 58:07

## SEGMENT 1 [cold-open]: A member taps check in on a class she is not booked into
### Scene 1  ·  00:00 to 01:03  ·  63 sec  ·  ~153 words
VISUAL: [slide] Title card "State machine diagrams", then a front-desk tablet mock-up showing a member named on the roster with a greyed-out check-in button and the word Waitlisted beside her name.
MOTION: Title builds in on "state machine"; the tablet slides in on "Harbor studio"; the check-in button greys out on "nothing happens".
AVATAR: Full-screen presenter for the opening lines, then picture-in-picture bottom-right. Warm and direct.
CAPTION NOTES: Spell "Pulse Fitness" and "Harbor" exactly. Say "Unified Modeling Language" in full on first use elsewhere in the lecture.
NARRATION: Saturday morning at the Harbor studio. A member arrives for the nine o'clock cycling class and says she booked it on Thursday. The front-desk associate finds her name on the screen and taps check in. Nothing happens. The associate taps again. Still nothing. The member is annoyed, the line is growing, and the associate has no idea why a button that works for everyone else is dead. The reason is simple. The member is not booked into the class. She is on the waitlist, and a waitlisted booking has no seat to check in to. The software was right, but nobody could see why. Today's lecture is about the diagram that makes that reasoning visible. It follows one object, here a booking, through its whole life, and it records which events matter at each stage. It is called a state machine diagram, and by the end of the hour you will draw one.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:03 to 02:05  ·  62 sec  ·  ~150 words
VISUAL: [slide] Five numbered objectives appear one at a time on a clean card, with a small badge for lab three in the corner.
MOTION: Each objective builds in on its number; the badge slides in on "lab three".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Say "lab three". Spell "guard" and "defer" exactly.
NARRATION: By the end of this lecture you should be able to do five things. First, draw a state machine diagram with an initial state, final states, transitions labeled with an event, a guard and an effect, and the entry, do, exit and defer activities inside a state. Second, decide whether a property of an object should be a state or an attribute, and defend the choice. Third, check a machine for overlapping guards, unreachable states, dead ends and unhandled events, and say what happens to a deferred event and to a discarded one. Fourth, read the canonical Pulse Fitness Booking machine and count what it says. And fifth, build a life cycle for a new object, the membership, from the class model and the use cases, and check it against both. Lab three, the state machine engine, builds the booking machine in code, so everything today feeds straight into it.
TRANSITION: Cut.

## SEGMENT 3 [content]: Objects have life cycles
### Scene 3  ·  02:05 to 03:12  ·  66 sec  ·  ~160 words
VISUAL: [side-by-side] Left: a booking card with the word Confirmed, a seat icon and an enabled check-in button. Right: the same booking card with the word Waitlisted, no seat icon and a disabled check-in button. Same attributes printed under both.
MOTION: The left card fades in on "Confirmed"; the right card fades in on "Waitlisted"; the shared attribute lines highlight on "same attributes"; the two buttons light up differently on "reacts differently".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "Booking", "Confirmed" and "Waitlisted" with capital letters. Say "booking identifier" for bookingId if read aloud.
NARRATION: Look at two bookings side by side. One is Confirmed and one is Waitlisted. They have the same attributes. Each has a booking identifier, a status and a creation time. If you looked only at the data fields you could not say why one of them lets the associate check in and the other does not. The difference is not in what the bookings store. It is in how they react. Give the Confirmed booking a check-in event and it moves on. Give the Waitlisted booking the same event and it does nothing. Same object, same event, different reaction, and the only thing that explains it is where each one is in its life. That idea is the whole subject of this lecture. Objects that carry a status behave differently depending on that status, and the status changes over time as events happen. If we want to understand the object we have to model its life, not just its data.
TRANSITION: Cut.

### Scene 4  ·  03:12 to 04:16  ·  65 sec  ·  ~156 words
VISUAL: [slide] A three-row table builds: activity diagram asks what the flow of work is, sequence diagram asks who talks to whom, state machine asks what can happen to this one object. Below it, a class box for Booking with the attribute status colon String highlighted.
MOTION: Rows build one at a time on "flow of work", "who talks to whom" and "this one object"; the status attribute glows on "plain string".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Cofirmed" with the missing n only if shown as the deliberate typo. Say "state machine diagram" in full.
NARRATION: Last lecture gave you two behavioral views of the Book a Class use case. The activity diagram asked what the flow of work is. The sequence diagram asked which objects talk to which, and in what order. Neither of them answers a third question, which is what can happen to this one booking, at any moment, given everything that has already happened to it. That question belongs to the state machine diagram. And the class model has been pointing at it for weeks. Open the Assignment four solution key and look at Booking. It has an attribute called status, and it is typed as a plain string. A string will happily hold Confirmed. It will just as happily hold Cofirmed with a missing letter, and nothing says a Completed booking may never go back to Requested. The state machine supplies what the class diagram cannot, the list of legal values and the list of legal moves.
TRANSITION: Push.

### Scene 5  ·  04:16 to 05:24  ·  68 sec  ·  ~165 words
VISUAL: [diagram-build] A single oval labeled Confirmed grows a sentence beneath it: holds a seat, may be cancelled before start, may be checked in on the day. Then an oval labeled Waitlisted grows a different sentence. A clock bar shows each oval occupying an interval of time.
MOTION: The Confirmed oval draws in on "period"; its three sentence lines appear on "holds a seat"; the clock bar stretches on "interval of time"; a single highlighted oval remains on "exactly one".
AVATAR: Picture-in-picture bottom-right, patient.
CAPTION NOTES: Spell "Waitlisted" and "Confirmed". Expand UML if said.
NARRATION: So what exactly is a state? A state is a period in an object's life during which the object is in one condition and reacts to events in one consistent way. Two phrases matter. The first is one consistent way. A Confirmed booking holds a seat, it may be cancelled before class starts, and on the class day it may be checked in. A Waitlisted booking holds no seat, it can be cancelled any time, and it cannot be checked in. A state is a bundle of behavior, and many different data values can fall into the same bundle. The second phrase is period. A state takes time. The booking stays Confirmed for days, and during that interval it is in that state and no other. A simple object is in exactly one state at any moment. That is why every machine needs an initial state, so that a new object starts somewhere, and states with no way out for when the life really ends.
TRANSITION: Dissolve.

### Scene 6  ·  05:24 to 06:30  ·  66 sec  ·  ~159 words
VISUAL: [side-by-side] Left: three ovals ActiveBasic, ActivePremium, ActiveElite, each with identical arrows to Frozen and Cancelled, marked with a red cross. Right: one oval Active with a small attribute strip reading tier colon Basic, Premium or Elite, marked with a green tick.
MOTION: The three ovals multiply on "three copies"; the identical arrows pulse on "identical arrows"; the right-hand tier strip slides in on "attribute"; Frozen appears with a different arrow set on "responds differently".
AVATAR: Picture-in-picture bottom-right, explanatory with a raised eyebrow at the left panel.
CAPTION NOTES: Spell "Basic", "Premium" and "Elite". Spell "Membership" with a capital.
NARRATION: Not every property deserves to be a state, and here is the test to apply. Does an object in one condition respond to the same events differently from an object in another condition? Take the membership tier. Pulse sells Basic, Premium and Elite, so it is tempting to draw Active Basic, Active Premium and Active Elite. Now ask what happens when each of those members asks to freeze. The same thing, under the same rules. The three states have identical arrows, so the tier does not change the life cycle. It is an attribute. It changes the data, not the state. The tier does matter elsewhere, because Elite members get priority on the waitlist, but that is a rule about ordering a waitlist, not a different set of states for the membership. Compare Frozen. A frozen member responds to a booking request in a way an active member does not. That passes the test, so Frozen is a state.
TRANSITION: Cut.

### Scene 7  ·  06:30 to 07:34  ·  64 sec  ·  ~154 words
VISUAL: [slide] Two boxes. Left, an action box from an activity diagram labeled Check class capacity with a flow arrow in and out. Right, a state oval labeled Requested with a stopwatch showing it stays until the capacity check reports. Underneath, a list of Pulse objects: Booking, Membership, PersonalTrainingSession, Equipment ticked, Studio crossed out.
MOTION: The action box draws in on "step that takes a moment"; the state oval draws in on "lasts until something happens"; the four tick marks appear on "four objects"; Studio is crossed out on "address and a name".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "PersonalTrainingSession" as one word. Spell "Studio".
NARRATION: A second trap comes from the activity diagram. Last lecture, Check class capacity was an action, a step that takes a moment and produces an outcome. A state is different. It is a condition that lasts until something happens. The booking is not Checking capacity. It is Requested, and it stays Requested until the capacity check reports back. Good state names are nouns, adjectives or past participles. Requested, Confirmed, Frozen, Past Due. If a name starts with a verb ending in i n g, ask whether you drew an action. Then ask when a state machine is worth drawing at all. Draw one when an object has several meaningful statuses, rules about the order of changes, and events from different sources. Pulse has four such objects, the booking, the membership, the personal training session and the equipment item. Studio is not one. It has an address and a name, and its life is dull.
TRANSITION: Cut.

### Scene 8  ·  07:34 to 07:58  ·  24 sec  ·  ~59 words
VISUAL: [slide] Recap card: three short lines, "A state is a condition that lasts", "Same events, same reactions means attribute", "Name states for conditions, not actions".
MOTION: The three lines appear one at a time on "condition", "attribute" and "actions".
AVATAR: Picture-in-picture bottom-right, brisk.
CAPTION NOTES: None beyond the lines on screen.
NARRATION: Quick recap. A state is a period of consistent behavior, and the object is in exactly one at a time. To decide whether a property is a state, apply the response test. If the same events get the same reactions, it is an attribute, like the tier. And name states for conditions that last, not for actions that happen.
ROLE: recap
TRANSITION: Cut.

## SEGMENT 4 [content]: The parts of a state machine diagram
### Scene 9  ·  07:58 to 09:02  ·  64 sec  ·  ~154 words
VISUAL: [diagram-build] The notation figure builds from the left: the Frozen state box with its compartments, then, as the narration moves on, the Active to Frozen arrow with its three-part label. The filled circle and bullseye appear last.
MOTION: The initial dot draws in on "filled circle"; a single arrow leaves it on "exactly one arrow"; the target state Requested appears on "Requested"; the effect label "create record" types in on "effect".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "initial state". Say the figure name aloud once: "the notation figure".
NARRATION: Let's learn to read a state machine diagram the way you would read a board game map. You always start at the initial state. It is a small filled circle, and exactly one arrow leaves it. That arrow leads to the state a new object begins in. For a Pulse booking that state is Requested, because a booking is created at the moment a member asks for a seat. The arrow from the initial dot has no event, because nothing has to happen for the object to exist. It may carry an effect, though, such as create record, meaning that creating the object does some work. Every other arrow in the diagram is a transition. It runs from a source state to a target state, and it is drawn as a solid line with an open arrowhead. The states themselves are rounded rectangles, and each one carries a name that the whole team uses.
TRANSITION: Cut.

### Scene 10  ·  09:02 to 10:05  ·  63 sec  ·  ~153 words
VISUAL: [slide] The label grammar appears in a large monospace line: event, then a guard in square brackets, then a slash and an effect. Underneath, the Pulse label checkIn, on class day before class end, is highlighted piece by piece.
MOTION: The three parts light up in turn on "event", "guard" and "effect"; the Pulse label slots into the grammar on "check in"; all optional markers appear on "every part is optional".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "event, guard, effect". Spell "checkIn" as in the diagram, say "check in".
NARRATION: Every transition has a label, and the label has a fixed grammar. First the event, then a guard in square brackets, then a slash and an effect. Event, guard, effect. Every part is optional. A transition with no guard fires every time its event arrives. A transition with no effect simply moves the object. A transition with no event fires as soon as the work inside its source state is finished, and the course textbook covers that case. Now read one aloud. Check in, guard, on class day, before class end. In words that is, when a check in arrives, and it is the class day, and it is before the class has ended, move to the next state. Reading each arrow as a sentence is the best test of a diagram. If you cannot say the sentence, the label is missing something. Notice this one has no effect, and that is fine.
TRANSITION: Cut.

### Scene 11  ·  10:05 to 11:12  ·  67 sec  ·  ~161 words
VISUAL: [side-by-side] Left: the login session loop with no final state, an arrow circling between LoggedOut and LoggedIn. Right: the Booking machine fragment with three terminal states, each with a bullseye in its corner. A caption names the UML form and the shorthand.
MOTION: The loop animates once on "forever"; the three terminal states pulse on "three of them"; the corner bullseye is zoomed on "small bullseye".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "LoggedOut", "LoggedIn", "Completed", "Cancelled" and "NoShow".
NARRATION: Now the other end of a life. A final state is a circle with a filled centre, a bullseye. Nothing leaves it, because the object's life is over. A machine may have no final state at all. A login session, for example, cycles between logged out and logged in for as long as the app exists. Or a machine may have several, as the Booking machine does. A booking can end well, as Completed, or end badly, as Cancelled or NoShow. Strictly, UML draws the final state as its own node placed after the last real state. Many teams, including ours, save room by drawing a small bullseye in the corner of the state itself, meaning no transition leaves it. It reads the same, and Lab three lists the same states as final. For the exact UML form, see the course textbook. The point to keep is that an ending is a design decision, and every ending should be on purpose.
TRANSITION: Dissolve.

### Scene 12  ·  11:12 to 12:15  ·  63 sec  ·  ~153 words
VISUAL: [diagram-build] The Frozen state box from the notation figure zooms in. A divider line draws under the name. The four internal lines appear one at a time: entry, do, exit, defer, each with a one-line gloss.
MOTION: The divider draws on "second compartment"; the four lines appear on "entry", "do", "exit" and "defer" in turn; the gloss for defer is held in amber on "not an action".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "entry slash pause billing" only if reading the line; otherwise say "entry, pause billing". Spell "Frozen".
NARRATION: A simple state holds only its name. A state with behavior has a second compartment, separated by a line, and it lists the work that belongs to the state itself rather than to any one arrow. There are four keywords. Entry is work done once, on arriving. Do is work that goes on while the object stays. Exit is work done once, on leaving. And defer is not work at all. It lists events the state does not handle but wants to keep for later. Here is the Pulse Frozen state with all four. Entry, pause billing. Do, show a freeze notice. Exit, log that the freeze ended. Defer, change tier. We will take these apart in a few minutes, and defer deserves its own treatment. For now just notice the shape. A state is more than a name. It can own behavior, and the diagram has a place to write it down.
TRANSITION: Cut.

### Scene 13  ·  12:15 to 13:14  ·  59 sec  ·  ~143 words
VISUAL: [whiteboard] The running Pulse whiteboard starts: a blank board with a title "Pulse object life cycles". The Booking machine's first arrow, Requested to Confirmed, is drawn live, then read aloud as a sentence on a speech bubble.
MOTION: The title is written on "running whiteboard"; the Requested state is drawn on "Requested"; the arrow draws on "capacity checked"; the speech bubble types the sentence on "read it as a sentence".
AVATAR: Picture-in-picture bottom-right, marker in hand.
CAPTION NOTES: Spell "capacityChecked" in the label and say "capacity checked".
NARRATION: Let's start the running whiteboard that grows through this lecture. Draw Requested. Draw an arrow to Confirmed. The label reads capacity checked, guard, seats available. Say it as a sentence. When the capacity check reports back, and there are seats available, the booking moves from Requested to Confirmed. Good. Now notice three small rules that keep a diagram honest. Every state name is unique, because two boxes with the same name would be one state drawn twice. Every arrow starts and ends at a state that exists, so no arrows dangle in the air. And one machine describes one class. The Booking machine describes bookings only. If you catch yourself drawing a membership box inside it, you are mixing two objects, and the way to relate them is through events that one sends to the other, not by drawing them in one picture.
TRANSITION: Cut.

### Scene 14  ·  13:14 to 13:35  ·  20 sec  ·  ~49 words
VISUAL: [slide] Recap card: "Start at the initial dot", "Label: event, guard, effect", "Final states mark real endings", "Second compartment: entry, do, exit, defer".
MOTION: Each line appears on "initial dot", "label", "endings" and "second compartment".
AVATAR: Picture-in-picture bottom-right, brisk.
CAPTION NOTES: None.
NARRATION: Recap. Start at the initial dot and follow the arrows. Every label has the form event, guard, effect, and every part is optional. Final states mark real endings, and some machines have none. And a state can own behavior in a second compartment, with entry, do, exit and defer.
ROLE: recap
TRANSITION: Cut.

## SEGMENT 5 [content]: Events, guards and effects
### Scene 15  ·  13:35 to 14:38  ·  63 sec  ·  ~153 words
VISUAL: [diagram-build] Three event cards slide onto the whiteboard: a signal card with a phone icon labeled member cancels, a time card with a clock labeled class ends, a change card with a seat icon labeled spot opened. Each is tagged with where it comes from.
MOTION: The signal card drops in on "arrives from outside"; the time card drops in on "clock"; the change card drops in on "condition becomes true"; a question mark and a tick appear on "when" and "whether".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "memberCancels", "classEnds" and "spotOpened". Say "camel case" for the naming style.
NARRATION: Now the label itself, one part at a time, starting with events. An event is something that happens to the object that the object must react to. Three kinds cover almost every business system. A signal or call event arrives from outside. A member taps cancel, so member cancels arrives. The payment gateway answers, so payment approved arrives. A time event fires when time passes or a moment is reached. Class ends is the clock reaching the end of a class. A change event fires when a condition becomes true, such as seats opening on a full class. The course textbook gives the exact notation for the last two. In your own diagrams, name events as short notifications in camel case, which is also how Lab three spells them. Name the thing that happened, not the command you wish would happen. And remember the split. The event answers when. The guard answers whether.
TRANSITION: Cut.

### Scene 16  ·  14:38 to 15:42  ·  64 sec  ·  ~154 words
VISUAL: [diagram-build] From the whiteboard, the Requested state with two arrows leaving on the same event. The upper arrow carries the guard seats available to Confirmed; the lower carries class full to Waitlisted. A seat counter beneath ticks from three seats to zero, flipping which guard is true.
MOTION: Both arrows draw in on "two arrows"; the counter ticks down on "seats left"; the active guard glows on "exactly one"; a three-row check table builds on "exclusive", "exhaustive" and "testable".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "capacityChecked". Say "mutually exclusive" once.
NARRATION: A guard is a condition in square brackets, and it earns its keep when two arrows leave the same state on the same event. In the Booking machine, capacity checked arrives while the booking is Requested. One arrow, guarded by seats available, leads to Confirmed. The other, guarded by class full, leads to Waitlisted. Watch the seat counter. With three seats left the first guard is true. With none left the second is true. Exactly one is true at any time, so the machine always knows where to go. That property is a requirement, not a nicety, and it breaks into three checks. The guards must be exclusive, meaning no two can be true at once. They should be exhaustive, meaning at least one is true in every situation. And they must be testable, meaning software can evaluate them from data it actually has. A guard like member seems committed fails the third check.
TRANSITION: Cut.

### Scene 17  ·  15:42 to 16:43  ·  61 sec  ·  ~147 words
VISUAL: [diagram-build] The Membership Active state appears with two arrows to Frozen on freeze requested, one guarded no bookings ahead, one guarded freeze not yet used this year. A Venn diagram below shows two circles with a shaded overlap labeled "Maya: no bookings, never frozen".
MOTION: The two arrows draw in on "two transitions"; the circles slide together on "different facts"; the overlap shades on "both true"; a red warning badge appears on "ambiguous".
AVATAR: Picture-in-picture bottom-right, serious but friendly.
CAPTION NOTES: Spell "freezeRequested". Say "illustrative rule" clearly; this guard is not from the case packet.
NARRATION: The most common defect in a draft state machine is overlapping guards, and they usually hide in guards that test different facts. Suppose the membership machine, in the Active state, handles freeze requested with two transitions, both to Frozen. One is guarded by no bookings ahead. The other is guarded by freeze not yet used this year. That second rule is an illustrative business rule for this exercise, not something in the case packet. Now meet Maya. She has no bookings ahead, and she has never frozen. Both guards are true for her. The machine has two legal arrows for one event. Even if both lead to the same state, the diagram is ambiguous, because the effects might differ, and because a reader cannot tell what the actual rule is. Two conditions about different facts can always be true together unless you make them exclusive on purpose.
TRANSITION: Dissolve.

### Scene 18  ·  16:43 to 17:43  ·  60 sec  ·  ~146 words
VISUAL: [side-by-side] Left: three repair cards: combine into one guard, check in sequence, ask the stakeholder. Right: a short code-style panel from Lab three showing the engine rejecting two matching transitions with the message ambiguous transition.
MOTION: The three cards flip in on "combine", "in sequence" and "ask"; the code panel types on "raises an error"; a list of two shuffled transitions swaps order on "depending on the order".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "Lab three". Spell "StateMachineError" only if shown; do not read it aloud letter by letter.
NARRATION: There are three honest repairs. First, combine the facts into one guard, no bookings ahead and freeze not yet used this year, and add a second transition with the complementary guard that refuses the request. Second, decide that the two facts are separate requirements, and model them as two checks in sequence, one before the transition. Third, go back to the stakeholder and ask which rule is really meant. What you may not do is leave the overlap and hope the programmer picks the right arrow. Lab three makes the point in code. Its engine raises an error when more than one transition matches, because a silent first match rule would give the same input different behavior depending on the order of a list. A rule that depends on list order is a rule nobody wrote down. The model has to settle it, not the programmer.
TRANSITION: Cut.

### Scene 19  ·  17:43 to 18:44  ·  61 sec  ·  ~148 words
VISUAL: [flow-animation] A membership token moves along the Pending to Active arrow. Three boxes light up in order along the arrow: exit of Pending, effect set start date, entry of Active. The order is numbered one, two, three.
MOTION: The token departs on "paymentApproved"; box one lights on "exit"; box two lights on "effect"; box three lights on "entry"; a stamp "startDate set" lands on the Active state on "work done during the move".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "paymentApproved" and "startDate". Say "start date".
NARRATION: Now the third part of the label, the effect. An effect is an action that happens while the transition fires. When a Pulse membership moves from Pending to Active because the payment was approved, the effect is set start date. Effects are short and concrete. Update an attribute, send a message to another object, write a record. If an effect turns into a long procedure, give the procedure its own activity diagram and have the effect refer to it. On a transition between two different states the order is fixed. First the exit actions of the source state run. Then the effect of the transition runs. Then the entry actions of the target state run. Exit, effect, entry, every time. That order matters whenever an exit or an entry does something that a person can see, and in a minute you will meet a case where it does.
TRANSITION: Cut.

### Scene 20  ·  18:44 to 19:49  ·  65 sec  ·  ~157 words
VISUAL: [side-by-side] Left: Active with a looping arrow from Active back to itself labeled change tier; beside it a booking button that flickers off and on. Right: Active with change tier written inside the state as an internal transition; the booking button stays steadily on.
MOTION: The loop arrow draws on "arrow from Active back to Active"; the button flickers on "briefly switch booking off"; the right panel's inside line types on "inside the state"; the button holds steady on "nothing else runs".
AVATAR: Picture-in-picture bottom-right, explanatory with a small smile at the flicker.
CAPTION NOTES: Spell "changeTier". Say "self transition" and "internal transition".
NARRATION: Sometimes an event should be handled without the object leaving its state. A member asks to change tier while Active. The tier changes and the membership remains Active. You can draw that two ways, and they are not the same. A self transition is an arrow from Active back to Active. UML treats it as a real transition, so the object leaves the state and comes back. Exit actions run, then the effect, then entry actions. In our membership machine, leaving Active disables booking and entering Active enables it. So a self transition for a tier change would switch booking off and on again, and a member who tried to book in that instant would be refused. An internal transition is written inside the state, with no arrow. The effect runs and nothing else does. Use internal for handle this and stay put. Use a self transition only when you truly want the leave and the return.
TRANSITION: Cut.

### Scene 21  ·  19:49 to 20:13  ·  24 sec  ·  ~58 words
VISUAL: [slide] Recap card: "Event: when. Guard: whether", "Guards on a shared event: exclusive", "Exit, then effect, then entry", "Internal transition: no exit, no entry".
MOTION: Each line appears on "when", "exclusive", "exit then effect" and "internal".
AVATAR: Picture-in-picture bottom-right, brisk.
CAPTION NOTES: None.
NARRATION: Recap. The event says when, and the guard says whether. Guards on a shared event must be exclusive, and it is worth checking they are exhaustive too. On a real transition the order is exit, then effect, then entry. And an internal transition handles an event without any exit or entry, so the object never leaves the state.
ROLE: recap
TRANSITION: Cut.

## SEGMENT 6 [pause]: Pause and try: spot the overlap
### Scene 22  ·  20:13 to 22:35  ·  142 sec  ·  ~52 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card shows a hypothetical change to the Booking machine: a second arrow from Waitlisted to Confirmed on spot opened, guarded member is Elite, beside the existing arrow guarded next in line. A countdown ring sits in the corner.
MOTION: The new arrow draws in on "second arrow"; the countdown ring starts on "pause the video".
AVATAR: Voice-only over visuals, calm.
CAPTION NOTES: Spell "Waitlisted" and "Confirmed". This change is hypothetical, not canonical.
NARRATION: Pause the video and try this. A team proposes priority for Elite members. They add a second arrow from Waitlisted to Confirmed on spot opened, guarded by member is Elite, next to the existing arrow guarded by next in line. Is this machine still unambiguous? Find a situation that proves your answer.
PAUSE: 120
QUESTION: A team adds a second transition from Waitlisted to Confirmed on spotOpened with guard [member is Elite], beside the existing one with guard [next in line]. Are the two guards exclusive? Give a specific booking that proves your answer, and say one way to repair it.
REVEAL: No. An Elite member who is also next in line makes both guards true, so two arrows are enabled for one event. Repairs: write one guard that defines the line order, for example [first in line after priority is applied], or have the sponsor define a single ordering rule. This also exposes the gap that the case packet gives Elite a priority waitlist but never says how priority orders the line.
TRANSITION: Dissolve.

## SEGMENT 7 [content]: Entry, do, exit and defer
### Scene 23  ·  22:35 to 23:35  ·  60 sec  ·  ~145 words
VISUAL: [side-by-side] Left: the pause question card, now resolved, with an Elite member who is also next in line circled in red. Right: the Frozen state box with its four internal lines starting to appear.
MOTION: The red circle draws on "both true"; the card dims on "answer"; the Frozen box slides in on "internal activities".
AVATAR: Picture-in-picture bottom-right, warm.
CAPTION NOTES: Spell "Elite". Say "next in line".
NARRATION: Here is the answer. No, the guards are not exclusive. An Elite member who is also next in line makes both true, so two arrows are enabled for one event. The fix is one rule that says how the line is ordered once priority is applied, and that rule has to come from the sponsor, because the case packet gives Elite members a priority waitlist without saying how priority orders the line. Did you notice the second thing the exercise found? The overlap exposed a missing requirement. That is a very common side effect of drawing a state machine. Now on to internal activities, the work that belongs to a state rather than to any one arrow. A state box has a second compartment, and the four things you can write in it are entry, do, exit and defer. We take the first three first.
TRANSITION: Cut.

### Scene 24  ·  23:35 to 24:49  ·  74 sec  ·  ~180 words
VISUAL: [diagram-build] The Frozen state with two arrows leaving: unfreeze and member cancels. A highlighted exit line logs the end of the freeze. A third ghost arrow labeled future way out fades in and inherits the same exit line automatically.
MOTION: The two exit arrows draw on "two transitions leave"; the exit line glows on "written once"; the ghost arrow fades in on "third way out"; a tick appears on "present or future".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "unfreeze" and "memberCancels". Say "log freeze end".
NARRATION: Why write work inside a state instead of on the arrows? Because arrows come and go as the machine grows. Two transitions leave Frozen. Unfreeze, and member cancels. Suppose the team wants every freeze to be recorded with an end date. If the log is an effect on each arrow, then the day someone adds a third way out, they have to remember to copy it, and one day somebody will not. Written once, as an exit action, it runs on every way out, present or future. The same logic works on the arriving side. If every arrow into Cancelled sets the end date, move that work into Cancelled's entry action. A good rule of thumb. When the same work shows up on every arrow in, it is an entry action. When it shows up on every arrow out, it is an exit action. The payoff is audit. When a studio manager asks how many freezes ended last month, there is one place in the design where that record is written, and it fires whether the member unfroze or quit.
TRANSITION: Cut.

### Scene 25  ·  24:49 to 26:03  ·  74 sec  ·  ~178 words
VISUAL: [side-by-side] Left: Frozen with resume billing placed in the exit line, and the Cancelled path showing a bug badge: billing restarted on a cancelled membership. Right: Frozen with resume billing on the unfreeze arrow only, and the Cancelled path clean.
MOTION: The bug badge appears on "cancelled membership"; the wrong placement is crossed out on "restart billing"; the right panel's effect label glows on "only one way out"; a do-activity strip runs under Frozen on "while the object stays".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "resume billing". Spell "do activity".
NARRATION: The opposite mistake is just as real. Suppose we wrote resume billing as an exit action of Frozen. Then cancelling from Frozen would run it, and a cancelled membership would start billing again. Nobody wants that. So resume billing belongs on the unfreeze arrow only, because only that way out should restart the charges. The question to ask is always the same. Does this work belong to every way of leaving, or to only one? Every way, use exit. Only one, use that arrow's effect. Now the do activity. Do starts after entry and runs while the object stays in the state. If the object leaves, the activity is interrupted. Showing a freeze notice in the member's app is a good do activity. It is on screen for as long as the freeze lasts, and it ends the moment the state does. Hold that thought, because the member in the app sees the effect. A freeze notice that outlives the freeze would tell a returning member that she is still paused, and she would call the front desk.
TRANSITION: Cut.

### Scene 26  ·  26:03 to 27:02  ·  60 sec  ·  ~144 words
VISUAL: [flow-animation] A booking token sits in Waitlisted. A check-in message arrives and bounces off with a small puff labeled discarded. The state stays highlighted. A second message, member cancels, passes through and moves the token to Cancelled.
MOTION: The check-in message flies in on "check in"; it bounces off on "discarded"; the state stays lit on "does not change"; the second message passes on "member cancels".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Waitlisted" and "Cancelled". Say "discarded" and "no enabled transition".
NARRATION: Now what happens to an event the current state does not handle. When an event arrives, the object looks at the transitions of its current state. If one is enabled, it fires. If none is, the event is discarded. Nothing happens, and the state does not change. A discard is normal, and very often exactly right. The Booking machine ignores check in while a booking is Waitlisted, because a waitlisted member has no seat to check in to. The associate's dead button at Harbor is this behavior, and it is correct. The machine just never explained itself. Silence is a rule, and the blank spaces in a machine are as important as the arrows. But sometimes silence is wrong. The event is perfectly legitimate, just early. The member asked for something the object cannot do yet, and throwing the request away would lose it.
TRANSITION: Cut.

### Scene 27  ·  27:02 to 28:04  ·  61 sec  ·  ~148 words
VISUAL: [diagram-build] The Frozen state gets a defer line with change tier. An event pool box appears beside the machine. A change tier message drops into the pool. Then two lives play: unfreeze, where the pool releases the event into Active and the tier changes; and member cancels, where the pool releases it into Cancelled and it is discarded.
MOTION: The pool box draws in on "event pool"; the message drops into it on "deferred"; the released message flies to Active on "offered to the new state"; a poof marks the discard on "Cancelled has no transition".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "changeTier". Say "event pool". Say "defer" as a verb.
NARRATION: The defer entry changes the rule. Events named in a state's defer list are not discarded. They wait in the event pool. Whenever the object changes state, the pool is examined, and each waiting event that the new state does not defer is offered to that state, in order of arrival. If a transition there can handle it, it fires. If not, it is discarded at that moment. In the Membership machine, Frozen defers change tier. First life. The member requests a tier change while frozen, and it waits. She unfreezes, the object enters Active, the pool is examined, and the internal transition runs and the tier changes. Second life. She cancels instead. The object enters Cancelled, the pool is examined, and Cancelled has no transition for change tier, so the request is discarded. Which is right, because nobody changes the tier of a membership that has ended.
TRANSITION: Dissolve.

### Scene 28  ·  28:04 to 29:02  ·  59 sec  ·  ~142 words
VISUAL: [slide] Two cards. Left: "Defer", a clock calendar showing months passing with a tier change still waiting. Right: "Refuse", an internal transition on Frozen replying with a message. A question card at the bottom: "Which does the sponsor want?"
MOTION: The calendar pages flip on "months"; the surprised bill icon appears on "new tier"; the right card slides in on "refuse"; the question card pulses on "stakeholder".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Spell "Frozen". Say "deferral".
NARRATION: Deferral parks an event. It never triggers anything on its own, and it hides a business question. A deferred tier change waits for as long as the member stays frozen. If a freeze lasts for months, the member might be surprised to be billed at a new tier on the day they return. The sponsor may prefer that Frozen simply refuse the request, the way Active refuses a freeze when bookings lie ahead, and tell the member to ask again later. The case packet does not say, so the analyst writes it down as an open question and does not guess. Notice what happened. A little keyword in a box forced a decision about money and surprise that nobody had thought about. That is what a good model does. It cannot answer business questions, but it will not let you avoid them.
TRANSITION: Cut.

### Scene 29  ·  29:02 to 29:24  ·  22 sec  ·  ~52 words
VISUAL: [slide] Recap card: "Entry, exit: shared by every way in or out", "Do: runs while the object stays", "Discard: no transition means nothing happens", "Defer: wait in the pool for a state that can handle it".
MOTION: Each line appears on "shared", "while", "discard" and "defer".
AVATAR: Picture-in-picture bottom-right, brisk.
CAPTION NOTES: None.
NARRATION: Recap. Entry and exit hold work shared by every way in or out. Do runs while the object stays. An event with no enabled transition is discarded. A deferred event waits in the pool until a state that does not defer it can handle it, and is discarded if that state cannot.
ROLE: recap
TRANSITION: Cut.

## SEGMENT 8 [content]: Two small models: a login and an order
### Scene 30  ·  29:24 to 30:37  ·  73 sec  ·  ~176 words
VISUAL: [slide] A transition table builds row by row on the left, headed Source, Event guard effect, Target, with the first three login rows. On the right, a phone mock-up of the Pulse member app login screen.
MOTION: The table header builds on "table of transitions"; the first row slides in on "logged out"; the phone screen changes to a spinner on "authenticating"; a lock icon appears on "locked".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "LoggedOut", "Authenticating", "LoggedIn" and "Locked". Say "illustrative assumption".
NARRATION: Two small machines will show the notation on objects you already know, and both are written as tables. A table of transitions is an equivalent way to write a machine down, and it is the form that code and Lab three use. First, a login session in the Pulse member app. The states are Logged Out, which is initial, Authenticating, Logged In and Locked. From Logged Out, submit credentials moves to Authenticating, and the effect adds one to an attempts counter. From Authenticating, credentials accepted moves to Logged In and sets the counter back to zero. So far a session is just a path. The interesting part is what happens when the credentials are rejected, because there the machine has to choose between two places to go, and the choice depends on a number the session carries around. Why a table at all? Because every row is one sentence, one test case and, later, one line of configuration, so the table is the bridge from a model on a wall to a program on a server.
TRANSITION: Cut.

### Scene 31  ·  30:37 to 31:38  ·  61 sec  ·  ~148 words
VISUAL: [diagram-build] Two rows appear beneath the login table for credentials rejected: one guarded attempts below three leading to Logged Out with the effect show an error, one guarded attempts three or more leading to Locked with the effect notify the member. A number line shows attempts one, two, three with a boundary after two.
MOTION: Both rows slide in on "rejected"; the number line fills on "attempts"; the boundary marker lands on "three or more"; a tick pair appears on "exclusive and exhaustive".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "three failed attempts is an illustrative assumption". Spell "credentialsRejected".
NARRATION: When the credentials are rejected there are two rows. If attempts is below three, go back to Logged Out and show an error. If attempts is three or more, go to Locked and notify the member. The limit of three is an illustrative assumption for this exercise, not a fact from the case packet. Now apply the checks we learned. Are the guards exclusive? One says below three, the other says three or more, so no number satisfies both. Are they exhaustive? Every whole number is either below three or not, so one of them is always true. Notice the guard is testing a variable that the session carries. The counter is an attribute of the object, and a guard may read any data the object has. That is why the class model matters. If the session class did not store attempts, this guard could not be tested.
TRANSITION: Cut.

### Scene 32  ·  31:38 to 32:37  ·  59 sec  ·  ~142 words
VISUAL: [side-by-side] Left: the full login machine as a loop with Locked reachable only through the guarded arrow, and a dotted what-if arrow where the limit is zero. Right: a checklist with "final state?" answered "none, on purpose" and "Locked reachable?" answered "only through the guard".
MOTION: The loop draws on "cycles forever"; the Locked state lights on "only through a guard"; the what-if arrow draws on "limit were zero"; the checklist answers appear on "on purpose".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "Locked" and "lockoutExpires". Say "time event".
NARRATION: Finish the login machine. Logged In goes back to Logged Out on sign out, and also on session timeout, which is a time event, the clock running out after inactivity. Locked goes back to Logged Out on lockout expires, another time event, and the effect sets the counter to zero. Three lessons are packed into this small machine. First, guards can test a variable the object carries. Second, there is no final state, because a login session loops for as long as the app exists, so a machine without an ending can be perfectly correct. Third, Locked is reachable only through a guard, and a reviewer should confirm that the guard can ever become true. If somebody sets the limit to zero, Locked is reached on the very first attempt. Reachability checks like this catch configuration mistakes as well as drawing mistakes.
TRANSITION: Dissolve.

### Scene 33  ·  32:37 to 33:36  ·  59 sec  ·  ~143 words
VISUAL: [slide] A second table builds for a replacement-part order: Draft, Submitted, Approved, Ordered, Received, Cancelled, with the rows for submit, approve, reject, place order and deliver. A small tag reads "illustrative extension, not in the case packet".
MOTION: The tag stamps on "illustrative extension"; rows build on "draft", "submitted" and "ordered"; the two final states are outlined on "two endings".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "replacement part". Spell "placeOrder". Say "illustrative extension".
NARRATION: Now an order, and a caution first. The case packet does not describe purchasing, so this example is an illustrative extension that we use only to practice the notation. An equipment coordinator orders a replacement part for a treadmill. The order is Draft when the coordinator starts it. Submit moves it to Submitted. Approve moves it to Approved, and reject sends it to Cancelled. From Approved, place order moves it to Ordered, with the effect of sending the order to the vendor. And deliver moves it from Ordered to Received. There are two final states, Received and Cancelled, which is normal when an object can end well or badly. Notice the verbs. Submit, approve and place order are events, things that arrive, while the states are conditions that last, Draft, Submitted, Approved. The naming rule from the first segment is doing its job.
TRANSITION: Cut.

### Scene 34  ·  33:36 to 34:35  ·  59 sec  ·  ~143 words
VISUAL: [side-by-side] Left: the order diagram with four separate cancel arrows tangled across the page. Right: the same machine with a rounded outline around Draft, Submitted, Approved and Ordered and one cancel arrow leaving the outline, beside the transition table's merged cancel row.
MOTION: The four arrows draw on "four arrows"; the left diagram dims on "spaghetti"; the rounded outline draws on "composite state"; a question bubble reading "cancel in Received?" appears on "discarded".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "composite state". Say "see the course textbook".
NARRATION: One event deserves a closer look, cancel. It is accepted in Draft, Submitted and Approved, and in Ordered it is accepted only if the order has not yet shipped. Draw four arrows and the diagram turns to spaghetti. UML offers a composite state, a state that contains other states, so one arrow leaving the outer boundary covers the whole group. The course textbook covers composite states in detail. The table form avoids the clutter, because one row can say Draft, Submitted or Approved, cancel, Cancelled. The table also makes gaps easy to see. What does cancel do in Received? There is no row for it, so it is discarded, and that is correct, because you cannot cancel a part that is already on the shelf. Whichever form you choose, diagram or table, the same questions get asked and the same checks get run.
TRANSITION: Cut.

### Scene 35  ·  34:35 to 34:55  ·  19 sec  ·  ~47 words
VISUAL: [slide] Recap card: "Tables and diagrams say the same thing", "Guards may read the object's own data", "No final state can be correct", "Gaps are rules".
MOTION: Each line appears on "tables", "own data", "no final state" and "gaps".
AVATAR: Picture-in-picture bottom-right, brisk.
CAPTION NOTES: None.
NARRATION: Recap. A table of transitions and a diagram say the same thing. Guards may read the object's own data, like the attempts counter. A machine with no final state can be correct, like a login loop. And the gaps, the pairs with no row, are rules too.
ROLE: recap
TRANSITION: Cut.

## SEGMENT 9 [content]: The Booking state machine
### Scene 36  ·  34:55 to 36:09  ·  74 sec  ·  ~180 words
VISUAL: [diagram-build] The booking state machine figure builds from the initial dot: Requested, then Confirmed, Waitlisted, CheckedIn, and finally the three terminal states. Arrows draw in as each state arrives.
MOTION: The initial dot appears on "Requested"; the two arrows out of Requested draw on "two ways out"; the three terminal states appear on "Completed, Cancelled and NoShow"; the label canonical stamps on the diagram on "canonical".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "Requested", "Confirmed", "Waitlisted", "CheckedIn", "Completed", "Cancelled" and "NoShow". Say "canonical".
NARRATION: Now the machine the whole course depends on. This is the canonical Booking state machine. Lab three builds it, Lecture 7A's status check pointed at it, and later lectures use it for design review and for test cases. It has seven states. Requested is the initial one. Confirmed means a seat is held. Waitlisted means no seat, but a place in line. Checked In means the member has arrived. And three states are terminal. Completed, where the member attended and the class ended. Cancelled, where the member gave up the booking. And No Show, where the member held a seat and never came. The shape tells a story. A booking is born Requested, goes one of two ways depending on the room, and from Confirmed has three possible futures. Let's read every arrow. Keep one real person in mind while we do. Picture a member named Dev who books a popular Thursday evening class at Uptown. Every arrow we read is a possible next chapter of Dev's booking, and every missing arrow is a thing that cannot happen to it.
TRANSITION: Cut.

### Scene 37  ·  36:09 to 37:07  ·  58 sec  ·  ~140 words
VISUAL: [slide] The eight-row transition table builds with columns Source, Event, Guard, Target. Beside it a requirement strip: FR-02 waitlist when full, FR-03 auto-promote the next waitlisted member, FR-07 show Confirmed or Waitlisted status.
MOTION: Rows build on "capacity checked", "spot opened", "member cancels" and "class ends"; the strip slides in on "traces to requirements"; FR-02 and FR-03 link to their rows on "functional requirement".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "FR dash zero two" as "functional requirement two". Spell "capacityChecked", "spotOpened", "memberCancels", "checkIn" and "classEnds".
NARRATION: Here are the eight transitions. Requested to Confirmed on capacity checked, when seats are available. Requested to Waitlisted on capacity checked, when the class is full. Waitlisted to Confirmed on spot opened, when the booking is next in line. Waitlisted to Cancelled on member cancels. Confirmed to Cancelled on member cancels, but only before class start. Confirmed to Checked In on check in, on the class day and before class end. Confirmed to No Show on class ends, when never checked in. And Checked In to Completed on class ends. The machine traces to requirements. The Waitlisted state implements functional requirement two, a waitlist when a class is full. The spot opened transition implements functional requirement three, automatic promotion of the next waitlisted member. And requirement seven, showing members their status, depends on those names being the machine's own names.
TRANSITION: Cut.

### Scene 38  ·  37:07 to 38:14  ·  67 sec  ·  ~162 words
VISUAL: [chart] The thirty-five-cell grid from the event and state figure appears empty, then cells fill: seven shaded, twenty-eight left blank. A counter on the side reads 5 events times 7 states equals 35.
MOTION: The grid draws on "grid"; the counter counts up on "thirty five"; seven cells shade on "seven pairs"; the blank cells dim on "twenty eight".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "state and event pairs". Spell "capacityChecked", "spotOpened", "memberCancels", "checkIn" and "classEnds".
NARRATION: Counting is the most reliable way to see what a machine says. Five events and seven states give thirty five state and event pairs. Now count the pairs that have a transition. Requested with capacity checked, one pair, though two transitions. Waitlisted with spot opened. Waitlisted with member cancels. Confirmed with member cancels. Confirmed with check in. Confirmed with class ends. Checked In with class ends. That is seven pairs, and eight transitions, because the first pair has two. So twenty eight pairs have no transition at all. In every one of those twenty eight, the event is discarded. The machine has said a lot more by omission than by drawing. A brand new reader sees eight arrows. A careful reader sees thirty five questions and twenty eight silent answers. If you ever inherit a machine and have twenty minutes, do this count first. It tells you where the author was careful and where the author simply never thought about a case.
TRANSITION: Dissolve.

### Scene 39  ·  38:14 to 39:19  ·  65 sec  ·  ~157 words
VISUAL: [side-by-side] Left: a short list of blank cells read as claims: "Waitlisted plus check in: cannot check in", "CheckedIn plus member cancels: cannot cancel once in", "terminal rows: nothing after the end". Right: a timeline of a Confirmed booking at seven o'clock, class end, then a cancel tap at five past, bouncing off NoShow.
MOTION: The three claims appear on "claims"; the timeline draws on "never arrives"; class ends fires on "seven o'clock"; the late tap bounces on "five minutes later".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "NoShow". Say "illustrative time" for seven o'clock.
NARRATION: Read the blank cells as claims. Blank in Waitlisted with check in says a waitlisted member cannot check in. Blank in Checked In with member cancels says a member cannot cancel after arriving. Blank in the three terminal rows says nothing happens after the end. Every blank cell is a business rule the team should be able to defend, and the walk down the blanks often finds one nobody agreed to. Two more subtleties live in the filled cells. A filled pair can still discard, because a guard can be false. And order of events matters. A Confirmed member never arrives. The class ends at seven. Class ends fires, never checked in is true, and the booking becomes No Show. At five past, the member taps cancel. The booking is in No Show, which has no transition for member cancels, so the tap is discarded. Whether Pulse wants that is a policy question the machine makes visible.
TRANSITION: Cut.

### Scene 40  ·  39:19 to 40:19  ·  60 sec  ·  ~146 words
VISUAL: [slide] A checklist card builds with six items: one initial state and a way out of every non-terminal state, reachability, no trap states, exclusive guards, every event used, names match the class model. The reachability item shows the Lab three function name.
MOTION: Items appear on "one initial", "reachable", "trap", "exclusive", "every event" and "names"; the function name glows on "reachable states".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "reachable_states" only on screen; say "reachable states". Say "enumeration".
NARRATION: Before you hand any state machine over, run six checks. One, there is exactly one initial state, and every state that is not terminal has a way out. Two, reachability. Ignoring guards, every state can be reached from the initial state. Lab three calls this reachable states, and an unreachable state is usually a typo or a forgotten rule. Three, no trap states. A state that is not terminal and has no arrow out strands every object that lands there. Four, exclusive guards for every state and event that has more than one transition, plus a check for gaps. Five, every event is used, and every transition traces to a use case or a requirement. Six, the names match the class model. If Booking stores a status, its legal values are the seven state names, and a typed enumeration enforces that far better than a string.
TRANSITION: Cut.

### Scene 41  ·  40:19 to 41:26  ·  66 sec  ·  ~160 words
VISUAL: [diagram-build] The Booking machine reappears with two items annotated in amber: the guard never checked in on the NoShow arrow marked "cannot be false", and the guard next in line on the promotion arrow marked "who is first? Elite?". A final panel contrasts UML discards with Lab three raising an error.
MOTION: The first amber note appears on "cannot be false"; the second on "priority"; the contrast panel slides in on "discards"; a log line appears on "logs the event".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "next in line" and "never checked in". Say "Lab three".
NARRATION: The canonical machine passes all six checks. It also raises two observations worth recording. First, the guard never checked in on the No Show arrow cannot be false. A booking that was checked in has already left Confirmed. A guard that cannot be false adds words and no rule. It is harmless, and it makes the diagram easier to read aloud. Second, the case packet gives Elite members a priority waitlist, but the guard next in line does not say how priority orders the line. That is a gap in the models, not a defect to fix quietly, and the design review in Week eight returns to it. One last distinction. In UML an event with no enabled transition is discarded. Lab three's fire function is stricter and raises an error. Both are reasonable. The model says what is meant. The engine is a testing tool that wants loud failures. A production system would log the event and carry on.
TRANSITION: Cut.

### Scene 42  ·  41:26 to 41:46  ·  21 sec  ·  ~50 words
VISUAL: [slide] Recap card: "Seven states, eight transitions", "Five events, thirty five pairs, seven with a transition", "Blank cells are rules", "Six checks before you hand it over".
MOTION: Each line appears on "seven states", "thirty five pairs", "blank cells" and "six checks".
AVATAR: Picture-in-picture bottom-right, brisk.
CAPTION NOTES: None.
NARRATION: Recap. The Booking machine has seven states and eight transitions. Five events across seven states give thirty five pairs, and seven of them have a transition. The blank cells are rules, because those events are discarded. And six checks should be run on any machine before you hand it over.
ROLE: recap
TRANSITION: Cut.

## SEGMENT 10 [pause]: Pause and try: a late cancel
### Scene 43  ·  41:46 to 44:10  ·  143 sec  ·  ~56 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card shows the Booking machine fragment around Confirmed, Cancelled, NoShow and CheckedIn, with a timeline: class starts at six, class ends at seven, member taps cancel at half past six. A countdown ring sits in the corner.
MOTION: The timeline draws in on "half past six"; the countdown ring starts on "pause the video".
AVATAR: Voice-only over visuals, calm.
CAPTION NOTES: Spell "Confirmed", "NoShow" and "memberCancels". The times are illustrative.
NARRATION: Pause the video and try this. A Confirmed member is stuck in traffic. The class started at six and ends at seven. At half past six she taps cancel. She never arrives. Using only the canonical Booking machine, say what happens to the tap, which state the booking is in at half past seven, and why.
PAUSE: 120
QUESTION: A Confirmed member taps cancel at 6:30 pm, after her 6:00 pm class began, and never arrives. The class ends at 7:00 pm. Using only the Booking machine, what happens to the tap, and what state is the booking in at 7:30 pm?
REVEAL: The tap is discarded: memberCancels from Confirmed has the guard [before class start], which is false at 6:30, so no transition is enabled. At 7:00 classEnds fires with [never checked in] true, so the booking moves to NoShow, and it is NoShow at 7:30. Whether a late cancel should be allowed is a policy question the machine exposes.
TRANSITION: Dissolve.

## SEGMENT 11 [example]: Pulse Fitness worked example: building the Membership machine
### Scene 44  ·  44:10 to 45:17  ·  68 sec  ·  ~164 words
VISUAL: [side-by-side] Left: the pause timeline answered, with the tap bouncing off at six thirty and class ends moving the booking to NoShow at seven. Right: the three inputs for the membership laid out as cards: class model, use cases, case packet.
MOTION: The tap bounces on "discarded"; the booking turns to NoShow on "class ends"; the three input cards slide in on "class model", "use cases" and "case packet".
AVATAR: Picture-in-picture bottom-right, warm.
CAPTION NOTES: Spell "Membership", "NoShow" and "FR-09". Say "functional requirement nine".
NARRATION: First the answer. The tap at half past six is discarded. Member cancels from Confirmed has the guard before class start, and at half past six that guard is false, so no transition is enabled. At seven, class ends fires, never checked in is true, and the booking becomes No Show. It is No Show at half past seven. Whether a late cancel should be allowed is a policy question, and the machine put it in front of us. Now let's build a machine from nothing, and this time we build the Membership. Step one is to gather inputs. The class model gives the membership its tier, status, start date and end date, and four operations, activate, freeze, cancel and renew. The use cases give purchase, renew, freeze and cancel. The case packet gives the tiers, billing through the payment gateway, and functional requirement nine, covering signup, tier changes, freezes and cancellations. It gives no life cycle at all. We have to build one.
TRANSITION: Cut.

### Scene 45  ·  45:17 to 46:35  ·  78 sec  ·  ~188 words
VISUAL: [whiteboard] On the running whiteboard, five candidate ovals appear for the membership: Pending, Active, Frozen, PastDue, Cancelled. A sixth candidate, Premium, is dragged in and thrown out with a note "tier is an attribute".
MOTION: The ovals draw on "Pending", "Active", "Frozen" and "Past Due"; the Premium oval is dragged in on "tier" and tossed out on "fails the test".
AVATAR: Picture-in-picture bottom-right, marker in hand.
CAPTION NOTES: Spell "Pending", "PastDue" and "Cancelled". Say "Past Due" as two words.
NARRATION: Step two, choose the states using the response test. A membership that has been bought but not yet paid for behaves differently from a paid one. It cannot book, and it has nothing to bill. So Pending is a state. A paid membership that is in date is Active. A paused one is Frozen. One whose latest charge failed is Past Due, a state where the member is warned and the system keeps trying to collect. And a membership that has ended is Cancelled. That is five. Now the tempting sixth, the tier. Does a Premium membership respond to events differently from a Basic one? No. So it fails the test, and it stays an attribute. Notice how much work the test did. Without it the board would hold fifteen states instead of five, and every arrow we draw next would have been drawn three times. A related smell is a state that nobody can describe in one sentence. If you cannot finish the sentence, while the membership is in this state, it behaves like this, you have probably found an attribute value, or two states glued together.
TRANSITION: Cut.

### Scene 46  ·  46:35 to 47:47  ·  72 sec  ·  ~174 words
VISUAL: [diagram-build] The whiteboard adds events in three colored groups by source: member events, payment gateway events, clock event. Then the first transitions draw: initial dot to Pending, Pending to Active on payment approved with set start date, Pending to Cancelled on payment declined.
MOTION: Three event groups appear on "member", "payment gateway" and "clock"; the initial arrow draws on "create record"; the Pending arrows draw on "payment approved" and "payment declined".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "freezeRequested", "unfreeze", "changeTier", "memberCancels", "paymentApproved", "paymentDeclined" and "graceExpired".
NARRATION: Step three, list the events, by source. The member sends freeze requested, unfreeze, change tier and member cancels. The payment gateway sends payment approved and payment declined. The clock sends grace expired. Listing by source is a good habit, because every source is a system or a person you may have to talk to. Step four, draw the transitions, starting at the beginning. The initial arrow goes to Pending, with the effect create record. Pending becomes Active on payment approved, with the effect set start date. Pending becomes Cancelled on payment declined. Notice that Pending has no arrow for member cancels or freeze requested. A member who cancels while a payment is still being authorized is ignored. We will come back to that, because it is exactly the kind of silent rule that deserves a question. Write that question on the whiteboard now, in a different colour, so it cannot be lost. Models grow questions as fast as they grow arrows, and a question parked in someone's head is a defect waiting for construction.
TRANSITION: Cut.

### Scene 47  ·  47:47 to 48:43  ·  56 sec  ·  ~135 words
VISUAL: [diagram-build] Active grows its arrows: Frozen with the guard no bookings ahead and effect log freeze start; an internal refusal inside Active guarded bookings ahead; PastDue on payment declined and back on payment approved; Cancelled on member cancels.
MOTION: The freeze arrow draws on "no bookings ahead"; the internal line types on "refuse"; the PastDue pair draws on "payment declined"; a tick pair appears on "exclusive and exhaustive".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "PastDue". Say "illustrative rule" for the freeze guard.
NARRATION: Now Active, the busiest state. Freeze requested has two cases. If there are no bookings ahead, move to Frozen, with the effect log freeze start. If there are bookings ahead, an internal transition refuses the request and lists the bookings, and the membership stays Active. The two guards are no bookings ahead and bookings ahead, which are exclusive and exhaustive by construction. That freeze rule is an illustrative one, not from the case packet, and the studio managers need to confirm it. Payment declined moves Active to Past Due. Payment approved moves Past Due back to Active. Past Due goes to Cancelled on grace expired, or on member cancels. And Active goes to Cancelled on member cancels. Frozen returns to Active on unfreeze, with the effect resume billing, or goes to Cancelled on member cancels.
TRANSITION: Dissolve.

### Scene 48  ·  48:43 to 49:43  ·  60 sec  ·  ~146 words
VISUAL: [diagram-build] The completed membership figure fills in internal compartments one state at a time: Pending entry authorize payment; Active entry enable booking and exit disable booking; Frozen all four lines; PastDue entry, do, exit; Cancelled entry set end date. The three internal transitions are listed in Active.
MOTION: Compartments fill on "enable booking", "pause billing", "retry the charge" and "set end date"; the three internal lines appear on "three internal transitions".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "endDate". Say "end date". Say "do activity".
NARRATION: Step five, add the internal activities. Active enables booking on entry and disables it on exit. Three arrows leave Active, and all three need booking switched off, which is exactly what an exit action is for. Frozen pauses billing on entry, shows a freeze notice while it lasts, logs the end of the freeze on exit, and defers change tier. Past Due notifies the member on entry, retries the charge while it lasts, and stops retrying on exit. Cancelled sets the end date on entry, because four arrows lead into it and each of them needs that work. Active also holds three internal transitions. Change tier sets the tier. Payment approved extends the end date, which is how a renewal is modeled. And freeze requested with bookings ahead refuses the request. Three internal transitions, and none of them leaves the state or disturbs the booking switch.
TRANSITION: Cut.

### Scene 49  ·  49:43 to 50:41  ·  58 sec  ·  ~140 words
VISUAL: [screen-recording] Screen recording of the membership-state-machine widget. The cursor picks the scenario "A tier change while frozen", presses Next step four times, and the current-state card, event pool and log update. Then the cursor ticks the bookings box and sends freeze requested.
MOTION: The scenario menu opens on "scenario"; the pool card lights on "change tier waits"; the Active box lights on "unfreeze"; the bookings checkbox ticks on "bookings ahead".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Name the widget "membership state machine". Spell "changeTier".
NARRATION: Let's run it. This is the membership state machine widget on the lecture page. Pick the scenario, a tier change while frozen, and press next step. Payment approved, and the membership is Active. Freeze requested, and with no bookings ahead it moves to Frozen. Look at the log. Exit of Active, the effect, then entry of Frozen, in that order. Change tier arrives. The state does not change, and the event pool now shows change tier waiting. Unfreeze arrives, the object returns to Active, the pool is examined, and the internal transition runs. The tier card shows the new tier, and the state card still says Active. Now tick the bookings box and send freeze requested, and the internal refusal fires and the membership stays put. Try the cancel while frozen scenario too, and watch the parked request get discarded.
TRANSITION: Cut.

### Scene 50  ·  50:41 to 51:42  ·  60 sec  ·  ~146 words
VISUAL: [slide] The six checks appear as a checklist with results: one initial, all five states reachable from Pending, no trap states, the only shared event with several transitions is freeze requested in Active and its guards are exclusive, statuses become an enumeration of five names, each transition traces to a use case or functional requirement nine.
MOTION: Ticks land on "reachable from Pending", "no trap states" and "exclusive and exhaustive"; the enumeration chip appears on "typed as an enumeration".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "PastDue". Say "enumeration".
NARRATION: Now run the six checks on what we built. There is one initial state, and every state that is not terminal has a way out. All five states are reachable from Pending. There are no trap states. The only state and event pair with more than one transition is freeze requested in Active, and its two guards are exclusive and exhaustive. The membership status should be typed as an enumeration of these five names, not as a free string. And every transition traces to one of the four membership use cases or to functional requirement nine. So the machine is internally sound. But a machine can pass every internal check and still be wrong about the world around it, because it models one object, and it cannot see the other objects its events touch. The real findings come next, when we check it against its neighbours.
TRANSITION: Dissolve.

### Scene 51  ·  51:42 to 52:41  ·  59 sec  ·  ~143 words
VISUAL: [chart] A four-row findings table builds with columns Finding, Source, What the analyst does. The fourth row, cancelling with bookings ahead, is highlighted and linked by an arrow to the Booking machine.
MOTION: Rows appear on "not in the case packet", "silently ignored", "cancelled is terminal" and "bookings ahead"; the highlight and link arrow draw on "the gap sits between them".
AVATAR: Picture-in-picture bottom-right, serious but friendly.
CAPTION NOTES: Spell "Renew Membership" and "Check In at Front Desk". Say "illustrative".
NARRATION: Four findings are worth writing down. One. The freeze guard, the grace period and the retry schedule are not in the case packet, so we mark them illustrative and ask the studio managers and the bookkeeper. Two. Pending silently ignores member cancels and freeze requested, so we ask whether it should refuse with a message or defer the cancel. Three. Cancelled is terminal, yet the check in alternate flow sends a cancelled member to Renew Membership. Because a member can have many memberships over time, we treat renewal after cancellation as creating a new Membership, and we record that assumption. Four, the important one. Cancelling a membership that has confirmed bookings ahead has no rule. The Booking machine has no event for it. Both machines are internally correct, and the gap sits between them. That is why models are reviewed against each other.
TRANSITION: Cut.

### Scene 52  ·  52:41 to 53:02  ·  22 sec  ·  ~52 words
VISUAL: [slide] Recap card: "Inputs: class model, use cases, case packet", "States by the response test", "Events by source", "Check, then check against neighbours".
MOTION: Each line appears on "inputs", "response test", "by source" and "neighbours".
AVATAR: Picture-in-picture bottom-right, brisk.
CAPTION NOTES: None.
NARRATION: Recap of the method. Gather the class model, the use cases and the case packet. Pick states with the response test. List events by source. Draw transitions, then add entry, do, exit and defer. Then run the checks, and check the machine against its neighbours, because that is where the findings are.
ROLE: recap
TRANSITION: Cut.

## SEGMENT 12 [mistakes]: Common mistakes
### Scene 53  ·  53:02 to 54:11  ·  68 sec  ·  ~165 words
VISUAL: [side-by-side] Left: an activity diagram box labeled Checking capacity crossed out beside a state labeled Requested. Right: three ovals ActiveBasic, ActivePremium, ActiveElite crossed out beside a single Active with a tier attribute.
MOTION: The first cross draws on "action as a state"; the second cross draws on "attribute as a state"; the fixes slide in on "ask what the object is".
AVATAR: Picture-in-picture bottom-right, friendly.
CAPTION NOTES: Spell "Checking capacity" and "ActiveBasic" as they appear.
NARRATION: Five common mistakes, and the first two come from importing habits from other diagrams. Mistake one, drawing actions as states. A box named Checking capacity or Sending confirmation is an action from an activity diagram. A state is a condition that lasts, like Requested. Ask what the object is, not what the system is doing to it. Mistake two, making an attribute into a state. Splitting Active into Active Basic, Active Premium and Active Elite multiplies states without changing behavior. Apply the response test. If the same events get the same reactions, it is an attribute. Both mistakes have the same root. The author starts from what they know how to draw instead of from what the object actually does, so go back to the object and ask how it responds. A quick self test helps. Read your state names aloud after the words, the booking is. The booking is Requested sounds natural. The booking is checking capacity sounds like a step in a process.
TRANSITION: Cut.

### Scene 54  ·  54:11 to 55:12  ·  62 sec  ·  ~149 words
VISUAL: [side-by-side] Left: Maya's overlap Venn diagram with a red mark. Right: three small icons labeled discard, defer, error with one-line definitions.
MOTION: The Venn overlap shades on "both true"; the three icons appear on "discard", "defer" and "error"; a note appears on "write down which one".
AVATAR: Picture-in-picture bottom-right, friendly.
CAPTION NOTES: Spell "Lab three". Say "discard, defer, error".
NARRATION: Mistake three, overlapping or incomplete guards. Two guards on one event that can both be true leave the machine ambiguous, as Maya showed us. Guards that miss a case silently discard the event. Test every guard pair at the edges, including the person who satisfies both conditions. Mistake four, treating discard, defer and error as the same thing. An unhandled event is discarded. A deferred event waits in the pool. Neither one is an error, although a test harness like the Lab three engine may report one, and that is a choice of the tool, not a rule of UML. When you draw a machine, say which behavior you mean, because a reader should never have to guess whether a request vanished or is waiting somewhere. Write the answer on the diagram itself, in a note beside the state, so the next reader does not have to rediscover it.
TRANSITION: Cut.

### Scene 55  ·  55:12 to 56:17  ·  65 sec  ·  ~157 words
VISUAL: [slide] A small diagram with a state that has no arrow out, stamped trap, and another with no arrow in, stamped orphan. Underneath, the two checks: way out of every non-terminal state, reachable from the initial state.
MOTION: The trap stamp lands on "no arrow out"; the orphan stamp lands on "no arrow in"; the two checks appear on "before submitting".
AVATAR: Picture-in-picture bottom-right, brisk.
CAPTION NOTES: Say "trap state" and "orphan".
NARRATION: Mistake five, dead ends and orphans. A state that is not terminal and has no arrow out strands every object that reaches it. A state with no arrow in can never be reached, so it is dead weight. Both are easy to produce when you add states late in a design and forget to connect them. Both are caught in a minute by the two checks you already know. Does every non-terminal state have a way out, and is every state reachable from the initial state? Make that a habit. Run it before you submit a diagram, before you code it, and before you review someone else's. A machine that fails either check is not a model of anything yet. In a project, the person who finds the dead end is usually a tester, in the last month, when it is expensive. The person who should find it is you, with a pencil, in the first week.
TRANSITION: Cut.

## SEGMENT 13 [summary]: Summary and what comes next
### Scene 56  ·  56:17 to 57:14  ·  57 sec  ·  ~138 words
VISUAL: [slide] The whole lecture on one card: state, transition, event guard effect, entry do exit defer, discard and deferral, Booking machine numbers, Membership machine, six checks.
MOTION: Lines appear in order on "state", "transition", "entry do exit and defer" and "six checks".
AVATAR: Picture-in-picture bottom-right, reflective.
CAPTION NOTES: Spell "Booking" and "Membership".
NARRATION: Let's pull the hour together. A state machine diagram follows one object through its life. A state is a condition in which the object reacts to events in one consistent way, and the response test separates states from attributes. A transition carries a label in the form event, guard, effect. Guards on a shared event must be exclusive. Effects run between exit and entry, and an internal transition handles an event without leaving the state. A state may list entry, do, exit and defer activities. An event with no enabled transition is discarded, and a deferred event waits in the pool until a state can handle it. The canonical Booking machine has seven states, eight transitions and thirty five pairs, seven of which have a transition. And the Membership machine showed how building one exposes gaps between models.
TRANSITION: Dissolve.

### Scene 57  ·  57:14 to 58:07  ·  53 sec  ·  ~127 words
VISUAL: [slide] A preview card for the next lecture: "Lecture 8A: Moving to design: verifying models, layers, coupling, cohesion and design strategies", with the five analysis models drawn as boxes with question marks between them.
MOTION: The preview title builds on "Lecture eight A"; the question marks appear between the model boxes on "agree with one another"; a reminder badge for lab three slides in on "lab three".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Spell "Lecture 8A". Say "lecture eight A".
NARRATION: Next time is lecture eight A, Moving to design, where we verify models, then meet layers, coupling, cohesion and design strategies. You now have a use case model, a class model, and three behavioral models. The first design task is to check that they agree with one another, and today's findings table is a preview of that review. Each row was a kind of inconsistency, and you will be asked to find more. Before then, finish the lab three starter code if you have not, and test the reachable states function on the Booking machine. In your discussion post this week, describe an object in your own life that has a life cycle, list its states, and write one guarded transition. See you in lecture eight A.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "State machine diagrams" with week seven and lecture B identifiers
- The state test: "Same events, same reactions means attribute" and the three-row table of behavioral questions
- The label grammar: event, guard in square brackets, slash, effect, with the Pulse check-in label broken into parts
- The four internal keywords: entry, do, exit, defer, shown on the Frozen state
- Exit, then effect, then entry ordering strip and the self transition versus internal transition comparison
- The login transition table and the replacement-part order table, each tagged illustrative
- The eight-row Booking transition table, the requirement strip for the waitlist rows, and the thirty five pair grid with seven shaded cells
- Six-check list: initial state, reachability, no trap states, exclusive guards, every event used, names match
- The Membership machine with five states, three internal transitions and the findings table with four rows
- Common mistakes cards and the lecture eight A preview card

## ASSETS NEEDED
- Export the four diagrams from the site: w07b-state-notation.svg, w07b-booking-state-machine.svg, w07b-event-state-grid.svg and w07b-membership-state-machine.svg
- Screen-record the membership-state-machine widget: the tier change while frozen scenario, the cancel while frozen scenario, and a refused freeze with the bookings box ticked
- Build the running Pulse Fitness whiteboard that grows across the lecture: Requested to Confirmed first, then the membership states, then the findings
- Animated flows for the exit, effect, entry order, the event pool releasing a deferred event, and a discarded event bouncing off a state
- B-roll or illustrations: the Harbor front-desk tablet with a dead check-in button, a studio manager reading a printed diagram, a calendar flipping through months
- Side-by-side comparison panels: self transition versus internal transition, defer versus refuse, a tangled diagram versus a transition table

## CHAPTER LIST
- 00:00 Cold open: A member taps check in on a class she is not booked into
- 01:03 What you will be able to do
- 02:05 Objects have life cycles
- 07:58 The parts of a state machine diagram
- 13:35 Events, guards and effects
- 20:13 Pause and try: spot the overlap
- 22:35 Entry, do, exit and defer
- 29:24 Two small models: a login and an order
- 34:55 The Booking state machine
- 41:46 Pause and try: a late cancel
- 44:10 Pulse Fitness worked example: building the Membership machine
- 53:02 Common mistakes
- 56:17 Summary and what comes next

