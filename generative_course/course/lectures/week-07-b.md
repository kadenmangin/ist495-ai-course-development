---
week: 7
lecture: b
title: State machine diagrams
status: deck-based
minutes: 60
objectives: CO-6, CO-4
---

## Overview

Some objects have a history that matters. A Pulse Fitness Booking is Requested, then Confirmed, then perhaps CheckedIn and Completed, and what you are allowed to do to it depends on where it is in that history. A state machine diagram, one of the behavioral diagrams in the Unified Modeling Language (UML), draws exactly that: the states one object can be in, the events that move it between them, the conditions that must hold for a move, and what happens on the way. This lecture teaches the notation piece by piece: states, the initial and final markers, and transitions labelled with an event, a guard and an effect. It then adds the internal activities (entry, do, exit) and deferred events, which wait in a pool until a state that can handle them is reached. Three worked machines follow: a login with lockout, a generic order, and the Pulse Fitness Membership life cycle. You will also see the canonical Booking machine that Lab 03 asks you to implement, and learn how to decide when an alternate flow in a use case becomes a transition and when it does not.

## Why it matters

A systems analyst is often asked a question that sounds simple: "Can a member freeze a membership while a class is booked?" The answer lives in the life cycle of the object, not in any single screen. If the rule is missing from the model, the developer guesses, the tester guesses differently, and the front desk meets the gap on a Saturday morning. A state machine puts every legal move and every refused move on one page, so gaps and contradictions show up in a review meeting instead of in production. It is also the bridge to design: the states become values of a status attribute, the events become operations, and the guards become the conditions that developers and testers write checks for. The diagram is cheap to draw, and a defect found on it costs minutes.

## Learning objectives

- Read and draw a state machine diagram using states, an initial pseudostate, final states and transitions labelled event [guard] / effect. (CO-6)
- Distinguish entry, do, exit and defer activities, state the order in which entry, exit and effect actions run, and explain what happens to a deferred event. (CO-6)
- Detect an ambiguous machine, where two transitions from one state on the same event have guards that can both be true, and repair it. (CO-6)
- Model a life cycle for a Pulse Fitness object and keep it consistent with the canonical Booking machine and the class model. (CO-6)
- Decide which alternate flows of a use case produce a transition and which produce none. (CO-4)

## Key terms

- **State**: a condition in an object's life during which a constraint holds, the object does some work or the object waits for an event; it occupies an interval of time.
- **Transition**: a move from one state to another, or from a state back to itself, that happens when its event occurs and its guard is true.
- **Event**: something that happens at a point in time and that the object can respond to, such as a message, a signal, the passing of time or a condition becoming true.
- **Guard**: a Boolean condition in square brackets that must be true for a transition to fire when its event occurs.
- **Effect**: the behavior performed while a transition fires, written after a slash.
- **Initial pseudostate**: a filled dot with one unlabelled arrow to the first state; it marks where the object's life begins and is not a state the object stays in.
- **Final state**: an end of the object's life, drawn as a bullseye or, for a named ending, a state with a bullseye marker and no outgoing transitions.
- **Internal activities**: entry (runs on arrival), do (runs while in the state) and exit (runs on leaving), written inside the state box.
- **Deferred event**: an event a state lists with defer; it is held in the event pool instead of being discarded, and is handled once the object reaches a state that can handle it.
- **Event pool**: the place where events wait to be processed, including deferred ones.
- **Internal transition**: a transition listed inside a state that runs its effect without leaving the state, so no exit or entry action runs.
- **Completion transition**: a transition with no event, only a guard, that fires when the state's do activity has finished.

## Behavior that depends on history

### An object with a past

Think about the word "cancel" at Pulse Fitness. A member cancels a booking on Tuesday, and nothing remarkable happens. The same member tries to cancel after the class has started, and the system should say no. Same event, different outcome, and the only thing that changed is where the Booking is in its life. That is the idea this diagram captures: for some objects, the response to an event depends on the state the object is in, not only on the event.

The key phrase from the standard definition is that a state occupies an interval of time. Confirmed is not something that happens; it is something the booking is, for hours or days, until an event ends it. If you can ask "how long was it in that condition?", you have found a state.

### State versus attribute

Every object has attribute values, and a state is a named group of them. In the Week 6 class model, Booking has a status attribute and Membership has status and tier. The status values are the states. The tier is different: a Premium member and an Elite member can both be Active, and the tier changes how the member is charged and how the waitlist treats them, but it does not change which events are legal. Rule of thumb: if the legal events and guards change, make it a state; if it only changes a value that the rules read, keep it an attribute. Making a state for every tier would triple the diagram and say nothing new.

### Where the diagram fits

The five business models from Week 5 give each question its own diagram. A use-case diagram says who does what with the system. An activity diagram traces a process across several actors, and a sequence diagram traces the messages that pass between parties during one scenario. The state machine diagram does something different: it follows one object across many scenarios and many days. A single use case, such as Check In at Front Desk, touches a Booking for a few seconds. The state machine tells you what the Booking was before and what it can become after.

### Which classes deserve a machine

Draw one when an object has a meaningful life cycle with rules about order. In the Pulse Fitness class model the clear candidates are Booking, Membership, PersonalTrainingSession (it has a status) and Equipment (its status moves between in service and needing maintenance). A MaintenanceRecord is append-only and a Studio simply exists, so neither earns a diagram. Do not draw a machine for every class; draw it where a wrong move costs money or trust.

## States, transitions and pseudostates

{{svg: w07b-state-notation.svg | A Membership excerpt with an Active state, a transition labelled freezeRequested no bookings ahead log the request, and a Frozen state with entry, do, exit and defer lines, plus a legend for the initial and final markers | The parts of a state machine diagram: states, the transition label, internal activities, and the two end markers}}

### Naming and drawing a state

A state is a rounded rectangle with a name in the top compartment. Good names describe a condition: Confirmed, Waitlisted, Frozen, PastDue. A verb phrase such as Confirming or ProcessPayment is usually an action in disguise and belongs in an activity diagram. An optional lower compartment lists internal activities. Every state should be reachable and, unless it is an ending, should have a way out. A state that nothing can enter, or that cannot be left and is not an ending, is a defect to hunt for in review.

### Initial and final markers

The initial pseudostate is a filled dot. It is not a state: the object does not wait there. Exactly one unlabelled arrow leaves it, to the state the object is in right after it is created. For a Booking that is Requested, and for a Membership it is Pending.

The strict UML final state is an unnamed bullseye. Pulse Fitness bookings can end in three different ways (Completed, Cancelled, NoShow), and the difference matters for reporting, so this course draws named ending states: a normal rounded box with a small bullseye in the corner and no outgoing transitions. Read that as shorthand for "the state, then an arrow to the final marker". Lab 03 uses the same idea and calls these final states.

### Transitions

A transition is an arrow from the source state to the target state with an optional label. It says: if the object is in the source state, the event occurs and the guard is true, then the effect runs and the object ends up in the target state. An arrow with no label at all is legal only from the initial pseudostate or as a completion transition, which we meet below.

## Events, guards and effects

### Reading one label

Every label has the same shape, and it is worth learning as a sentence:

```
event [guard] / effect
```

Take `freezeRequested [no bookings ahead] / log the request`. The member asks to freeze (the event). If the member has no bookings ahead (the guard), the system logs the request (the effect) and the membership moves to Frozen. All three parts are optional, but a label with no event is a completion transition, and a label with no guard means "always, once the event happens".

### Kinds of event

| Kind | What triggers it | Pulse Fitness example |
|---|---|---|
| Call or signal | A message arrives | checkIn, memberCancels |
| Time | A duration passes or a moment arrives | after(24 hours) with no payment |
| Change | A condition becomes true | when the class reaches capacity |
| Completion | The state's do activity finishes | login verification ends |

Name events in the past tense or as plain requests (paymentCleared, freezeRequested): something happened, and the object reacts. A time event is written with after(duration). The fifteen-minute lockout and the twenty-four-hour sign-up expiry in this lecture are illustrative numbers for the exercise, not Pulse Fitness policy.

### Guards must be exclusive

A guard is a condition checked at the moment the event occurs. When two transitions leave the same state on the same event, their guards must not both be true at the same time. Look at the Booking machine: from Requested, capacityChecked leads to Confirmed when seats are available and to Waitlisted when the class is full. Seats available and class full cannot both hold, so exactly one transition is enabled. Suppose a team wrote the second guard as [class is popular] instead. A popular class with seats left satisfies both guards, and the model no longer says which transition fires. UML leaves that choice undefined, so an implementation picks arbitrarily and two teams build two different systems. That is an **ambiguous machine** and it is a modeling defect, not a style choice. Before writing a guard, ask whether the source state already says it: a booking in Confirmed has by definition never been checked in, so a guard repeating that adds nothing and is how overlaps sneak in.

Guards need exclusivity, not completeness. If no guard is true, the event is simply discarded in that state. That can be deliberate (a late cancellation is refused) or a gap you should question. The review habit is to take every state and every event and ask: which transitions are enabled, and is it exactly one, or deliberately none?

### Effects and messages to other objects

An effect is the behavior that runs during the transition: set a field, send a message, log something. Effects are how machines talk to each other. When a membership is cancelled, its effect can be "each future Booking receives memberCancels". That event arrives at each Booking's own machine, which handles it according to its own states and guards. Each object has its own copy of the machine, so a guard like [next in line] is evaluated once per Booking: when a spot opens, every waitlisted booking receives the event, but only the one that is next in line has a true guard.

### Completion transitions

A state may have a do activity, such as verifying credentials. When it finishes, the object leaves by a transition with no event, only a guard. These are completion transitions, and their guards follow the same exclusivity rule. They are how the login machine below branches after verification.

## Entry, do, exit and defer

### Three kinds of internal activity

Inside a state box you may list work that belongs to the state rather than to any one transition:

- `entry / action` runs once on arrival, however you arrived.
- `do / action` runs while the object is in the state and stops when it leaves. It may finish on its own, which triggers a completion transition.
- `exit / action` runs once on leaving, whichever way you leave.

Their value is that they say a rule once. Frozen pauses billing on entry, shows a notice while frozen and clears the notice on exit. Without them, every transition into Frozen would repeat the pause and every transition out would repeat the cleanup, and someone would forget one.

### The order that matters

When an external transition fires, the order is fixed: exit the source state, run the transition effect, enter the target state (entry, then start do). Reading a diagram means being able to replay this order. If the effect needs something the exit action just removed, you have found a design bug.

### Internal transitions versus self-transitions

A transition listed inside the state box, `renewalCharged / extend end date`, is an internal transition: the effect runs and the object stays put, so no exit and no entry run. Compare a self-transition drawn as a loop arrow from the state to itself: it leaves and re-enters, so exit and entry run again. In Active, a renewal charge should not disable and re-enable booking and check-in, so it is internal.

### Deferred events

Suppose a member asks to change tier while the membership is Frozen. The Frozen state cannot sensibly handle that now, but throwing the request away would lose a real intention. The state lists `defer / changeTier`. A deferred event does not trigger a transition. It is held in the event pool, and it stays there until the object reaches a state that does not defer it and can handle it. Then it is handled as if it had just arrived, including a check of its guard. If the object reaches a final state first, nothing can ever handle it, so it is discarded.

Compare the three possible fates of an event that arrives in a state:

| Situation | What happens |
|---|---|
| A transition for the event is enabled | It fires |
| The event has transitions here but every guard is false, or no transition handles it and the state does not defer it | It is discarded (the request is refused) |
| The state defers it | It waits in the pool until a state that can handle it is reached |

Notation note: the UML specification writes a deferral as the event name followed by `/ defer`, and some tools and textbooks write `defer / eventName`. This course uses `defer / changeTier` in its diagrams. Both mean the same thing, so read the form your tool uses (verify against your edition of DWT).

## Login and order: two patterns

{{svg: w07b-login-lockout.svg | A login state machine with LoggedOut, Authenticating, LoggedIn and Locked states, three guarded completion transitions out of Authenticating and time events for lockout and idle timeout | A login with lockout: guards on a completion transition, a do activity and time events}}

### Login with lockout

LoggedOut is the initial state. submitCredentials moves to Authenticating, which has `do / verify credentials`. When verification ends, three completion transitions leave Authenticating: `[valid]` to LoggedIn; `[invalid and failures < 2]` back to LoggedOut with the failure count increased and an error shown; and `[invalid and failures >= 2]` to Locked. The three guards are mutually exclusive and together cover every outcome, which is the ideal. Locked leaves on after(15 minutes) or on an administrator's unlock, and LoggedIn leaves on logout or an idle timeout. Notice that the failure count is an attribute: lockout is a state, but "how many failures so far" is a number the guard reads.

### A generic order

{{svg: w07b-order-lifecycle.svg | A web order state machine: Placed, Paid, Packing with do pick and pack and defer customerCancels, Shipped, Delivered and Cancelled | A generic web order, shown for contrast: Packing defers customerCancels until Shipped can handle it}}

Almost everyone has placed an order, so it makes a good second pattern. It is a generic web order, not part of the Pulse Fitness case. Placed becomes Paid on paymentAuthorized. Paid becomes Packing on warehouseAccepts, and Packing has `do / pick and pack the items` and defers customerCancels, because the warehouse cannot unpick a half-packed box. When packing finishes, the completion transition moves to Shipped. Shipped handles the held cancellation: `customerCancels [parcel not yet scanned] / recall it, refund` leads to Cancelled, and if the parcel was already scanned the guard is false and the request is discarded. Deferral plus a guard is how this machine says "yes, later, if still possible".

## The Booking machine and the use-case flows

{{svg: w07b-booking-state-machine.svg | The canonical Pulse Fitness Booking state machine with seven states and eight guarded transitions | The canonical Booking machine: Requested is initial; Completed, Cancelled and NoShow are ending states}}

### The canonical Booking machine

This is the machine you implement in Lab 03, and the one every other Pulse Fitness model must agree with. The states are Requested (initial), Confirmed, Waitlisted, CheckedIn, Completed, Cancelled and NoShow.

| From | Event | Guard | To |
|---|---|---|---|
| Requested | capacityChecked | seats available | Confirmed |
| Requested | capacityChecked | class full | Waitlisted |
| Waitlisted | spotOpened | next in line | Confirmed |
| Waitlisted | memberCancels | (none) | Cancelled |
| Confirmed | memberCancels | before class start | Cancelled |
| Confirmed | checkIn | on class day, before class end | CheckedIn |
| Confirmed | classEnds | never checked in | NoShow |
| CheckedIn | classEnds | (none) | Completed |

Check the exclusivity rule on the two pairs that share a source and event. Requested on capacityChecked: seats available versus class full, exclusive. Confirmed has three different events, so no pair collides. The event classEnds appears on two arrows, but they leave different states (Confirmed and CheckedIn), so they cannot collide. The guard [never checked in] on the NoShow arrow only restates what being in Confirmed already means. A redundant guard is a smell rather than a defect: the canonical machine keeps it as a readable note of intent, and Lab 03 uses it as a guard key. Overlap is the defect. Now see why Lab 03's engine must reject ambiguity: if both guards were true, `fire` would find two matching transitions, and the lab asks it to raise an error instead of silently picking the first. Lab 03 also asks for a reachability check that ignores guards, which finds states nobody can ever enter. See the week overview for the lab's due date.

### How an alternate flow becomes a transition (or does not)

A use-case description lists a main flow and alternate flows. Students often assume each alternate flow becomes a transition. It does not. The test is whether the flow changes the state of an object that has a machine. Walk through the Pulse Fitness flows:

| Flow | Does a Booking transition result? | Why |
|---|---|---|
| Book a Class, main flow: seats are available | Yes, Requested to Confirmed on capacityChecked [seats available] | The use case creates the Booking and its first move is a transition |
| Book a Class, alternate: class is full, member joins the waitlist | Yes, Requested to Waitlisted on capacityChecked [class full] | The alternate flow is the other guard of the same event |
| Book a Class, alternate: membership is not active, booking refused at step two | No | No Booking is ever created, so there is no object and no machine; the Membership machine is only read |
| Check In at Front Desk, alternate: no booking for today, offer a walk-in booking | No transition on the missing Booking | The walk-in is a different use case that creates a new Booking and starts at Requested |
| Check In at Front Desk, alternate: membership is frozen or cancelled, check-in blocked | No | The use case refuses before sending checkIn; the Booking stays Confirmed |
| Cancel a Booking, alternate: member tries to cancel after class start | No | The guard [before class start] is false, so the event is discarded and the state is unchanged |

The pattern: a main or alternate flow produces a transition when it ends with the object in a different state, and the condition that selects the flow becomes the guard. A flow that is a refusal, or that never creates the object, produces no transition. The refusal is still real behavior and belongs in the use case description. One more discrepancy to watch for: the sample Check In description in Assignment 3 says the class must not yet have started, while the canonical machine allows check-in until the class ends. The canonical machine governs Lab 03. A real team would reconcile the two with the sponsor and then change both documents together.

## Pulse Fitness worked example

Design the Pulse Fitness Membership life cycle from the case packet. The packet gives three tiers (Basic, Premium, Elite), signup, tier changes, freezes, cancellation and renewal billing that goes through the existing payment gateway. Work in four moves.

**Choose states by asking what changes the legal events.** A new sign-up is not usable until payment clears: Pending (initial). A paid membership allows booking and check-in: Active. A paused membership allows neither and does not bill: Frozen. A renewal that failed leaves the member in a grace period: PastDue. Cancelled ends the life. Tier is an attribute, not a state, as discussed above.

**List the transitions with guards and effects.**

| From | Event [guard] / effect | To |
|---|---|---|
| Pending | paymentCleared / issue the member card | Active |
| Pending | signupExpired (after 24 hours) | Cancelled |
| Active | freezeRequested [no bookings ahead] / log the request | Frozen |
| Active | freezeRequested [bookings ahead] / refuse (internal) | Active |
| Active | renewalCharged / extend the end date (internal) | Active |
| Active | changeTier [tier differs] / re-price the plan (internal) | Active |
| Active | renewalFailed | PastDue |
| Frozen | unfreeze / resume billing | Active |
| PastDue | paymentCleared / record the payment | Active |
| Active, Frozen, PastDue | cancelRequested (and graceEnds from PastDue) / stop billing and cancel future bookings | Cancelled |

**Add internal activities.** Active: `entry / enable booking and check-in`, `exit / disable booking and check-in`. Frozen: `entry / pause billing`, `do / show frozen notice`, `exit / clear frozen notice`, `defer / changeTier`. PastDue: `entry / email member`, `do / retry the card daily`, `exit / clear the notice`, `defer / changeTier`. Resuming billing is an effect of unfreeze rather than an exit action on purpose: if it were on exit, cancelling a frozen membership would restart billing for a member who just quit.

**Check consistency with Booking.** The two freeze transitions have guards that are exact opposites, so they are exclusive. Booking creation depends on an active membership, which is why the Book a Class alternate flow refuses when the membership is not Active. Cancelling the membership sends memberCancels to each future Booking; a Confirmed booking before class start moves to Cancelled and a Waitlisted one moves to Cancelled, using only transitions that already exist in the canonical Booking machine. Nothing in the Membership machine adds, removes or renames a Booking state. Elite's priority waitlist affects who counts as next in line for the spotOpened guard, which is a rule the waitlist reads from the tier attribute, not a Membership state.

{{svg: w07b-membership-state-machine.svg | The Pulse Fitness Membership state machine with Pending, Active, Frozen, PastDue and Cancelled, internal activities and deferred changeTier | The Membership life cycle: tier is an attribute, Frozen and PastDue defer changeTier, every route into Cancelled stops billing and cancels future bookings}}

{{widget: membership-state-machine | Fire events at a Membership: see which guards enable or disable each transition, watch changeTier wait in the pool while Frozen and release on unfreeze, and trigger the ambiguity defect on purpose}}

Use the widget to confirm your reading. Try these: freeze with bookings ahead (the guard blocks and the refusal fires); freeze with none, request Elite while Frozen, then unfreeze (the request waits, then is handled); request changeTier from Pending (rejected: nothing handles it and Pending does not defer it); and switch on defect mode to see two enabled transitions.

## Common mistakes

- Using a state machine for a process. A state is a condition that lasts, such as Confirmed. If you drew "Check capacity" or "Send email" as states, you drew an activity diagram. Keep verbs for transitions and effects.
- Overlapping guards. Two transitions on the same event from the same state with guards that can both be true make the machine ambiguous. State the guards as complements or as distinct cases, and test each combination of inputs.
- Believing a deferred event triggers something. Deferral parks an event in the pool. Nothing happens until the object reaches a state that does not defer it and can handle it, and if the object ends first, the event is discarded.
- Making every attribute value a state, such as a state per membership tier. If the legal events do not change, keep it an attribute and let guards read it.
- Turning every alternate flow into a transition. Only flows that leave the object in a different state do; refusals and flows that never create the object produce none.

## Check yourself

{{check
q: A transition is labelled freezeRequested [no bookings ahead] / log the request. Which statement reads it correctly?
a: The guard is the event that triggers the transition
a: Logging the request is the guard, and no bookings ahead is the effect
a: The request is logged only if the member has no bookings ahead when freezeRequested occurs, and the object then moves to the target state | correct
a: The transition fires whenever the member has no bookings, with or without the event
why: The event triggers, the guard in brackets must be true at that moment, and the effect after the slash runs while the transition fires.
}}

{{check
q: A Booking machine has two transitions from Confirmed on memberCancels: one with guard [before class start] and one with guard [never checked in]. What is wrong?
a: Both guards can be true at once, so the machine is ambiguous and the guards must be made exclusive | correct
a: Nothing is wrong, since the first one listed always fires
a: Guards are not allowed on a cancelling event
a: The second guard should be an effect
why: A member who has not checked in and cancels before the class satisfies both guards. Two enabled transitions make the model ambiguous, which is a modeling defect.
}}

{{check
q: Frozen defers changeTier. A member requests an Elite tier while Frozen and then cancels the membership. What happens to the deferred changeTier?
a: It is applied when the membership is cancelled
a: It triggers a transition from Frozen to Active
a: It is rejected at the moment it arrives, so it never enters the pool
a: It is discarded, because Cancelled is a final state and nothing can ever handle it | correct
why: A deferred event waits in the pool for a state that can handle it. A final state handles nothing, so the pool is discarded.
}}

{{check
q: In the Book a Class use case, an alternate flow refuses the booking at step two because the membership is not active. What does that add to the Booking state machine?
a: A transition from Requested to Cancelled
a: Nothing, because no Booking is created and so there is no Booking transition | correct
a: A transition from Confirmed to NoShow
a: A new state called Refused
why: A transition exists only when an object moves between states. The refusal happens before any Booking exists, so the Booking machine is untouched.
}}

{{check
q: renewalCharged is listed inside the Active state as an internal transition. What does that mean?
a: The membership leaves Active and immediately re-enters it
a: The event is deferred until the next state
a: Its effect runs while the membership stays in Active, and neither the exit nor the entry action runs | correct
a: It can only be triggered by another state machine
why: An internal transition does not leave the state. A self-transition drawn as a loop would run exit and entry again.
}}

## In-class activity

**Team size:** 3 students. Use the Pulse Fitness case packet and the Week 6 class model, which gives Equipment a status attribute and the operations markNeedsMaintenance and markInService.

**Scenario.** The studio managers want to know exactly what happens to a piece of equipment when a coordinator logs a fault. Your team will model the Equipment life cycle and test it against the Log an Equipment Issue use case, where updating the status extends the base flow when the coordinator confirms severity.

**Steps**

1. (0 to 5 minutes) List the states an Equipment item can be in, using the status values from the class model and at least two more you can justify (for example a state while a repair is under way). Mark the initial state and any ending.
2. (5 to 12 minutes) Sketch the diagram on paper. Label each transition with event [guard] / effect. At least one pair of transitions must share a source state and an event, with exclusive guards.
3. (12 to 18 minutes) Add one entry or exit activity that states a rule once, and one deferred event, for example a status update that must wait until a repair finishes. Say what releases it.
4. (18 to 24 minutes) Take the main flow and one alternate flow of Log an Equipment Issue. For each, say whether it produces a transition, which one, and where the guard comes from. At least one must produce none, with a reason.
5. (24 to 30 minutes) Swap diagrams with another team. Run four events through their machine, naming the enabled transition each time, and write down one ambiguity or gap you found.

**Deliverable:** One state machine diagram on paper with a transition table underneath, a two-line note for each alternate flow tested, and the reviewer's one finding, handed in at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | States are conditions, labels read event [guard] / effect, guards from one state and event are exclusive, deferral and entry or exit are used correctly, and the flow test is right | 10 |
| Pulse Fitness fit | Statuses come from the class model, the use case flows match the Pulse description, and the machine does not contradict the Booking or Membership machines | 8 |
| Clarity | The diagram is readable, names follow one pattern, and the peer review names a specific gap | 7 |

## Summary

A state machine diagram follows one object through its life. A state is a condition that holds for an interval of time. Transitions are labelled event [guard] / effect: the event triggers, the guard must be true, and the effect runs. The initial pseudostate points to the first state, and ending states have no way out. Inside a state, entry runs on arrival, do runs while there and exit runs on leaving, and for an external transition the order is exit, effect, entry. An internal transition runs its effect without leaving. A deferred event is parked in the pool until a state that can handle it is reached, and it is discarded if the object ends first. Guards for one event from one state must be mutually exclusive, or the machine is ambiguous. The canonical Booking machine has Requested as initial and three ending states, and the Membership machine was designed to agree with it. A flow of a use case becomes a transition only when it moves an existing object to a different state.

## What's next

Lecture 8A, Moving to design: verifying models, layers, coupling, cohesion and design strategies, starts the design phase. You will check that the use-case, class and behavioral models agree with each other before they are handed on, then meet layers, coupling and cohesion. Lab 03 is assigned this week. Keep the Booking and Membership machines nearby, because verifying that they stay consistent is the first design task.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*: the chapters on behavioral modeling, which cover state machine diagrams and the behavioral models around them. The weekly reading list names the chapters; confirm numbering in your edition.
- Object Management Group, *Unified Modeling Language (UML) specification*: the authoritative definition of state machines, including transitions, internal activities, deferred triggers and completion transitions.
- Pulse Fitness Case Packet v1.0 and Lab 03 (State Machine Engine): the membership tiers, the canonical Booking machine and the guard keys used in this lecture.
- Discussion prompt for this week: pick an object in your life with a life cycle, list its states and one guarded transition, and say which alternate flow of its use case would not become a transition.
