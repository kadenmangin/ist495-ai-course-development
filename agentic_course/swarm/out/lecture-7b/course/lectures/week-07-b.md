---
week: 7
lecture: b
title: State machine diagrams
status: deck-based
minutes: 60
objectives: CO-6, CO-5
---

## Overview

Lecture 7A modeled work as a flow of actions and as a conversation between objects. This lecture takes the third behavioral view and follows one object through its whole life. A state machine diagram, drawn in the Unified Modeling Language (UML), shows the states an object can be in, the events that move it from one state to another, and what the object does along the way. It suits any object whose status matters to the business: a booking, a membership, a login session, an order. You will learn the notation for states, transitions, guards, effects, and the entry, do, exit and defer activities, and you will learn how to check a machine for ambiguity and gaps. The running case is the Pulse Booking and Membership System (PBMS) for Pulse Fitness: we read the canonical Booking machine, then build a Membership machine from the class model and the use cases. Lab 03, the state machine engine, turns the Booking machine into running code, and its due date is on the week overview.

## Why it matters

Objects with a status are where business rules hide. "A member cannot cancel after class starts" and "a frozen membership cannot book" are rules about what is allowed in which state, and without a diagram they get scattered across screens, database queries and the memory of whoever wrote them. A systems analyst who draws the life cycle gives the team one page that answers four questions: which statuses exist, what moves the object between them, what is refused, and what is quietly ignored. Developers turn that page into code and into tests, because each transition is a test case. Stakeholders can point at the one arrow they disagree with. At Pulse Fitness the stakes are concrete. The case packet reports a no-show rate of about 12 percent and an estimated 150 complaints a month about booking, partly because there is no reliable cancellation and waitlist flow. A flow like that is exactly a life cycle, and PBMS cannot be built correctly until someone writes it down.

## Learning objectives

- Draw a state machine diagram with an initial state, final states, transitions labeled event [guard] / effect, and entry, do, exit and defer activities. (CO-6)
- Decide whether a property of an object should be a state or an attribute, and justify the choice with the response test. (CO-5)
- Check a machine for overlapping guards, unreachable states, dead ends and unhandled events, and explain what happens to a deferred event and to a discarded one. (CO-6)
- Read the canonical Pulse Fitness Booking machine, count its state and event pairs, and trace a booking through it. (CO-6)
- Build a life cycle for a new object, the Membership, from the class model and the use cases, and check it against both. (CO-6)

## Key terms

- **State machine diagram**: a UML diagram that shows the states one object can be in, the events that move it between them and what the object does along the way.
- **State**: a period in an object's life when it meets one condition, reacts to events in one consistent way and may be doing one activity.
- **Initial state**: the filled circle that marks where a new object's life begins; exactly one arrow leaves it, and that arrow carries no event.
- **Final state**: the circle with a filled centre that marks the end of the life; no transition leaves it.
- **Transition**: an arrow from a source state to a target state that fires when its event occurs and its guard is true.
- **Event**: something that happens and that the object must react to, such as a message from an actor, a signal from another system or the passing of a time.
- **Guard**: a condition in square brackets that must be true for a transition to fire.
- **Effect**: an action the object performs while a transition fires, written after a slash.
- **Entry, do and exit activities**: actions listed inside a state; entry runs once on arrival, do runs while the object stays, and exit runs once on departure.
- **Defer**: a list inside a state of events that the state does not handle but keeps in the event pool until the object reaches a state that can handle them.
- **Internal transition**: a transition listed inside a state that runs its effect without leaving the state, so entry and exit do not run.
- **Overlapping guards**: two transitions from the same state on the same event whose guards can both be true, which leaves the machine ambiguous.

## Objects have life cycles

Lecture 7A gave two behavioral views of the Book a Class use case. The activity diagram asked what the flow of work is. The sequence diagram asked which objects exchange which messages. Neither one answers a different and very practical question: what can happen to this one booking, at any moment, given everything that has happened to it so far? That is a question about a life cycle, and the state machine diagram is the model built for it. It follows a single object from creation to the end of its life and records, for each stage, which events matter and what each one does.

The class model from Weeks 5 and 6 already points at the need. In the Assignment 4 solution key, Booking has an attribute named `status`, and so do Membership, PersonalTrainingSession and Equipment. The attribute is typed as a plain string. A string will hold "Confirmed", but it will also hold "Cofirmed", and nothing in a class diagram says that Completed may never go back to Requested. The state machine supplies what the class diagram cannot: the list of legal values and the list of legal moves between them. A good habit is to read every `status` attribute in the class model as a request for a state machine.

### What a state is

A **state** is a period in an object's life during which the object is in one condition and reacts to events in one consistent way. The important phrase is "reacts in one consistent way". A Pulse booking that is Confirmed holds a seat, may be cancelled before class starts and may be checked in on the day. A booking that is Waitlisted holds no seat, can be cancelled at any time and cannot be checked in. Both bookings carry the same attributes, `bookingId`, `status` and `createdAt`, so the attribute values alone do not make the states. The difference is behavior. A state groups together many possible attribute values that make the object behave the same way, and it takes time: the object is in the state for an interval, not for an instant.

At any moment a simple object is in exactly one state. That is why a machine needs an initial state, so that a newly created object is somewhere, and why it needs states with no way out when the life really ends.

### State or attribute? The response test

Not every property deserves to be a state. Take the membership tier. Pulse sells Basic, Premium and Elite, so it is tempting to draw ActiveBasic, ActivePremium and ActiveElite. Apply the response test: does an object in one condition respond to the same events differently from an object in another condition? A Basic member and an Elite member who ask to freeze get the same treatment under the same rules, so the tier does not change the life cycle of the Membership object. It is an attribute, and it changes the data, not the state. The tier does affect other things, for example the case packet gives Elite members a priority waitlist, but that is a rule about how waitlists are ordered, not a different set of states for the membership itself. Drawing the tier as three copies of every state would multiply a handful of states into a dozen with identical arrows. The reverse mistake also exists. Frozen is not an attribute value to be ignored, because a frozen member responds to a booking request in a way an active member does not.

| Property of a Pulse object | State or attribute? | Why |
|---|---|---|
| Membership is Frozen | State | A frozen membership responds differently to bookings, billing and check-in |
| Membership tier | Attribute | The same events are handled the same way at every tier |
| Booking is Waitlisted | State | It holds no seat and cannot be checked in |
| Booking `createdAt` | Attribute | A date does not change what the booking can do |
| Equipment condition status | State | An item that needs maintenance is handled differently from one in service |

### States last, actions do not

A second naming trap comes from the activity diagram. In Lecture 7A, "Check class capacity" was an action: a step that takes a moment and produces an outcome. A state is a condition that lasts until something happens. The booking is not "Checking capacity"; it is **Requested**, and it stays Requested until the capacity check reports back. Good state names are nouns, adjectives or past participles that describe a condition: Requested, Confirmed, Frozen, PastDue. If a name starts with a verb ending in "ing", ask whether you drew an action. Converting an activity diagram box by box into a state machine produces a diagram that looks busy and answers nothing.

### Where a state machine earns its place

Draw one when an object has several meaningful statuses, when rules govern the order of changes, and when events reach the object from different sources. Pulse has four such objects: Booking, Membership, PersonalTrainingSession and Equipment. Pulse also has classes where a machine is a waste of ink. Studio has an address and a name, and nothing about its life is interesting. The test is whether a stakeholder would ever ask "can it go from this status to that one?" If nobody would, skip the diagram.

## The parts of a state machine diagram

{{svg: w07b-state-notation.svg | Left, a state box named Frozen with a name compartment and a compartment holding entry, do, exit and defer lines. Right, an arrow from Active to Frozen labeled freezeRequested, guard no bookings ahead, effect log freeze start, with the three parts named. Below, the initial state as a filled circle and the final state as a circle with a filled centre | The parts of a state machine diagram: a state with internal activities, a transition label, and the start and end markers.}}

Read a state machine diagram the way you would read a board game map. Start at the **initial state**, the filled circle. Exactly one arrow leaves it, and it leads to the state a new object begins in. For a Pulse booking that state is Requested, because a booking is created at the moment a member asks for a seat. The arrow from the initial state has no event, though it may carry an effect, such as "create record". Every other arrow is a **transition** from a source state to a target state.

A **final state** is the circle with a filled centre. Nothing leaves it, because the object's life is over. A machine may have no final state, for example a login session that cycles between logged out and logged in forever, or several, as the Booking machine does. UML draws the final state as its own node placed after the last real state. Many teams, including the Pulse team, save space by marking a terminal state itself with a small bullseye in its corner, meaning that no transition leaves it. The marker means the same thing, and Lab 03 lists the same states as final. See the course textbook for the exact UML form.

A state is drawn as a rounded rectangle. A simple state holds only its name. A state with behavior has a second compartment, separated by a line, listing the activities that belong to the state. The four keywords are written as a keyword, a slash and an action, and the next section explains them. A transition is a solid line with an open arrowhead and a label. The label has a fixed grammar:

```
event [guard] / effect
```

Every part is optional. A transition with no event fires as soon as its source state's work is done. A transition with no guard always fires when its event arrives. A transition with no effect simply moves the object. The label `checkIn [on class day, before class end]` has an event and a guard and no effect. Read it aloud as: when a check-in arrives, and it is the class day and before class end, move.

| Part | Written as | Meaning | Pulse example |
|---|---|---|---|
| Event | `checkIn` | What happened | The front desk checks a member in |
| Guard | `[seats available]` | A condition that must be true | The class has room |
| Effect | `/ set startDate` | Work done during the move | The membership records its start date |
| Entry | `entry / pause billing` | Work done on arriving | Frozen pauses billing |
| Exit | `exit / log freeze end` | Work done on leaving | Frozen logs that the freeze ended |

## Events, guards and effects

### Events: what makes things happen

An **event** is something that happens to the object that the object must react to. Three kinds cover almost everything in a business system. A **signal or call event** arrives from outside: a member taps cancel, so `memberCancels` arrives, or the payment gateway answers, so `paymentApproved` arrives. A **time event** fires when time passes or a moment is reached: `classEnds` is the clock reaching the end of a class, and `graceExpired` is a grace period running out. A **change event** fires when a condition becomes true, for example when seats open on a full class. The textbook gives the exact notation for the last two; see the course textbook. In your own diagrams, name events as short notifications in camelCase, which is also the spelling Lab 03 expects. Name the thing that happened and avoid the command that you wish would happen.

Separate the question "when" from the question "whether". The event answers when: it is the trigger. The guard answers whether: the object checks it after the event arrives. If the guard is false, the transition does not fire.

### Guards: choosing between transitions

A **guard** is a condition in square brackets. Its power shows up when two transitions leave the same state on the same event. In the Booking machine, `capacityChecked` arrives while the booking is Requested, and two arrows leave. One is guarded by `[seats available]` and leads to Confirmed. The other is guarded by `[class full]` and leads to Waitlisted. Exactly one guard can be true, so the machine always knows where to go.

That property is a requirement, not a nicety. For each state and event, check three things about the guards of the transitions that share them.

| Check | Question | Failing example |
|---|---|---|
| Exclusive | Can two guards be true at once? | The machine cannot decide which arrow to take |
| Exhaustive | Is at least one guard true in every situation? | The event arrives and nothing happens, which may or may not be intended |
| Testable | Can software evaluate the guard from data it has? | A guard such as `[member seems committed]` cannot be tested |

### Overlapping guards

**Overlapping guards** are the most common defect in a draft state machine. They usually hide in guards that test different facts. Suppose the Membership machine, in the Active state, handles the event `freezeRequested` with two transitions. One goes to Frozen with the guard `[no bookings ahead]`. The other goes to Frozen with the guard `[freeze not yet used this year]`. The second rule is an illustrative business rule, not a fact from the case packet. Look at a member who has no bookings ahead and has never frozen. Both guards are true, and the machine has two legal arrows for one event. Even if both arrows go to the same state, the machine is ambiguous, because the effects may differ and because a reader cannot tell what the rule is.

There are three honest repairs. Combine the facts into one guard, `[no bookings ahead and freeze not yet used this year]`, and add a second transition with the complementary guard to refuse the request. Or decide that the two facts are separate requirements and model them as two checks in sequence, one before the transition. Or ask the stakeholder which rule is meant. What you may not do is leave the overlap and hope the programmer picks the right one. Lab 03 makes the point in code: its engine raises an error when more than one transition matches, because a silent first-match rule would give the same input different behavior depending on the order of a list.

### Effects: work done during the move

An **effect** is an action that happens while the transition fires. When a Pulse membership moves from Pending to Active on `paymentApproved`, the effect is `set startDate`. Effects are short and concrete: update an attribute, send a message to another object, write a record. Long procedures belong in an activity diagram that the effect refers to.

On a transition between two different states, the order of events is fixed: the object runs the exit actions of the source state, then the effect of the transition, then the entry actions of the target state. That order matters whenever an exit or entry does something visible.

### Self transitions and internal transitions

Sometimes an event should be handled without the object leaving its state. The member asks to change tier while Active. The tier changes, and the membership remains Active. There are two ways to draw that, and they are not the same.

A **self transition** is an arrow from Active back to Active. UML treats it as a real transition, so the object leaves the state and returns. That means the exit actions run, then the effect, then the entry actions. In the Membership machine, leaving Active runs `disable booking` and entering Active runs `enable booking`. A self transition for a tier change would briefly switch booking off and on, and a member trying to book in that moment would be refused. An **internal transition** is written inside the state as `changeTier / set tier`, with no arrow. The effect runs, and nothing else does. Use an internal transition for "handle this event and stay put". Use a self transition when you want the leave and return, for instance to restart a timer.

## Entry, do, exit and defer

### Internal activities

The second compartment of a state lists work that belongs to the state rather than to any one arrow.

- **entry** runs once when the object arrives, whichever transition brought it.
- **do** starts after entry and runs while the object stays in the state. If the object leaves, the activity is interrupted.
- **exit** runs once when the object leaves, whichever transition takes it away.
- **defer** is not an action. It lists events that this state does not handle but wants to keep.

Here is the Pulse Fitness Frozen state with all four:

```
Frozen
entry / pause billing
do    / show freeze notice
exit  / log freeze end
defer / changeTier
```

Why write work in entry and exit instead of on the arrows? Because arrows come and go as the machine grows. Two transitions leave Frozen: `unfreeze`, and `memberCancels`. If the freeze end were logged as an effect on each arrow, someone adding a third way out would have to remember to copy it. Written once as an exit action, it runs on every way out, present or future. The same reasoning says to put an effect that appears on every incoming arrow, such as `set endDate` on all arrows into Cancelled, into the target state's entry action. The opposite also holds. `resume billing` belongs on the `unfreeze` arrow and not in Frozen's exit, because leaving Frozen by cancelling must not restart billing. Choose by asking: does this work belong to every way of leaving, or only to one?

### The event pool and deferral

When an event arrives, the object looks at the transitions of its current state. If one is enabled, it fires. If none is, the event is **discarded**: nothing happens, and the state does not change. A discard is normal and often exactly right. The Booking machine ignores `checkIn` while a booking is Waitlisted, because a waitlisted member holds no seat to check in to. Silence is the correct behavior.

Sometimes silence is wrong. The event is legitimate, only early. A **defer** entry changes the rule. Events named in a state's defer list are not discarded; they wait in the **event pool**. Whenever the object changes state, the pool is examined, and each waiting event that the new state does not defer is offered to it, in order of arrival. If a transition in the new state can handle it, it fires then. If not, it is discarded then.

In the Membership machine, Frozen defers `changeTier`. Trace two lives.

| Step | Event | State | What happens |
|---|---|---|---|
| 1 | `changeTier` | Frozen | Deferred, so the event waits in the pool |
| 2 | `unfreeze` | Frozen to Active | The object leaves Frozen, enters Active, and the pool is examined |
| 3 | (released) `changeTier` | Active | The internal transition runs and the tier changes |

In the second life, step 2 is `memberCancels` instead. The object moves to Cancelled. The pool is examined, `changeTier` is offered to Cancelled, and Cancelled has no transition for it, so it is discarded. The request is gone, which is right: nobody changes the tier of a membership that has ended. Deferral parks an event. It never triggers anything on its own.

Deferral hides a business question. A deferred tier change waits as long as the member stays frozen. If a freeze lasts for months, the member may be surprised to be billed at a new tier on the day they return. Stakeholders may prefer that Frozen refuse the request instead, as Active refuses a freeze when bookings are ahead. The case packet does not say, so the analyst records it as a question. A model that forces such questions to the surface is working.

## Small models: a login and an order

Two small machines show the notation on objects you already know. A table of transitions is an equivalent way to write a machine down, and it is the form that code and Lab 03 use, so the examples below use it.

### A login session

A member opens the Pulse member app. The states are LoggedOut (initial), Authenticating, LoggedIn and Locked. The limit of three failed attempts is an illustrative assumption for the exercise, not a case fact.

| Source | Event [guard] / effect | Target |
|---|---|---|
| LoggedOut | `submitCredentials` / add one to `attempts` | Authenticating |
| Authenticating | `credentialsAccepted` / set `attempts` to zero | LoggedIn |
| Authenticating | `credentialsRejected` [`attempts` below three] / show an error | LoggedOut |
| Authenticating | `credentialsRejected` [`attempts` three or more] / notify the member | Locked |
| LoggedIn | `signOut` | LoggedOut |
| LoggedIn | `sessionTimeout` (a time event) | LoggedOut |
| Locked | `lockoutExpires` (a time event) / set `attempts` to zero | LoggedOut |

Three lessons are packed in. First, guards can test a variable the session carries, and the two guards on `credentialsRejected` are exclusive and exhaustive because one says below three and the other says three or more. Second, the machine has no final state, because a login session loops for as long as the app exists. Third, the Locked state is reachable only through a guard, so a reviewer should confirm that the guard can become true. If the limit were zero, Locked would be reached on the first attempt.

### A replacement-part order

The case packet does not describe purchasing, so this example is an illustrative extension. An equipment coordinator orders a replacement part for a treadmill. The states are Draft (initial), Submitted, Approved, Ordered, Received (final) and Cancelled (final).

| Source | Event [guard] / effect | Target |
|---|---|---|
| Draft | `submit` | Submitted |
| Submitted | `approve` | Approved |
| Submitted | `reject` | Cancelled |
| Approved | `placeOrder` / send the order to the vendor | Ordered |
| Ordered | `deliver` | Received |
| Draft, Submitted or Approved | `cancel` | Cancelled |
| Ordered | `cancel` [not yet shipped] | Cancelled |

This machine shows two things the others do not. It has two final states, which is normal when an object can end well or badly. And one event, `cancel`, is accepted in four states with a guard in only one of them. Draw four arrows and the diagram turns into spaghetti. UML offers a composite state, a state that contains other states, so that one arrow leaves the boundary and covers the whole group. See the course textbook for composite states. The table form shows the same point without the clutter, and it makes a gap easy to see: what does `cancel` do in Received? Nothing, so it is discarded, which is correct.

## The Booking state machine

{{svg: w07b-booking-state-machine.svg | The Pulse Fitness Booking state machine with seven states and eight transitions: Requested to Confirmed on capacityChecked when seats are available, Requested to Waitlisted on capacityChecked when the class is full, Waitlisted to Confirmed on spotOpened when next in line, Waitlisted to Cancelled on memberCancels, Confirmed to CheckedIn on checkIn on class day before class end, Confirmed to Cancelled on memberCancels before class start, Confirmed to NoShow on classEnds when never checked in, and CheckedIn to Completed on classEnds. Completed, Cancelled and NoShow are terminal | The canonical Booking state machine. The bullseye in a corner marks a terminal state.}}

This is the canonical machine. Lab 03 builds it, Lecture 7A's status check pointed at it, and later lectures use it for design review and test cases. Its seven states are Requested (initial), Confirmed, Waitlisted, CheckedIn, Completed, Cancelled and NoShow. It has eight transitions.

| Source | Event | Guard | Target |
|---|---|---|---|
| Requested | `capacityChecked` | seats available | Confirmed |
| Requested | `capacityChecked` | class full | Waitlisted |
| Waitlisted | `spotOpened` | next in line | Confirmed |
| Waitlisted | `memberCancels` | none | Cancelled |
| Confirmed | `memberCancels` | before class start | Cancelled |
| Confirmed | `checkIn` | on class day, before class end | CheckedIn |
| Confirmed | `classEnds` | never checked in | NoShow |
| CheckedIn | `classEnds` | none | Completed |

The machine traces to requirements from Assignment 2. The Waitlisted state and the transition into it implement FR-02, a waitlist when a class is full. The transition from Waitlisted to Confirmed on `spotOpened` implements FR-03, automatic promotion of the next waitlisted member. FR-07, which shows members their Confirmed or Waitlisted status, depends on those names being the machine's names.

### Counting the pairs

Five events and seven states give 35 state and event pairs. Counting them is the most reliable way to see what a machine says.

{{svg: w07b-event-state-grid.svg | A grid with seven Booking states as rows and five events as columns. Seven cells are shaded because the pair has a transition: Requested with capacityChecked, Waitlisted with spotOpened, Waitlisted with memberCancels, Confirmed with memberCancels, Confirmed with checkIn, Confirmed with classEnds, and CheckedIn with classEnds. The other 28 cells are blank | Seven pairs have a transition; 28 do not. A blank cell means the event is discarded in that state.}}

Seven pairs have at least one transition. The Requested and `capacityChecked` pair has two, which is why eight transitions fill seven pairs. The other 28 pairs have none, and in each of those the event is discarded. Read the blank cells as claims. Blank in Waitlisted and `checkIn` says a waitlisted member cannot check in. Blank in CheckedIn and `memberCancels` says a member cannot cancel once checked in. Blank in the three terminal rows says nothing happens after the end. Every blank cell is a business rule the team should be able to defend, and the walk down the blanks often finds one nobody agreed to.

Two more subtleties live in the filled cells. A pair can be filled and still discard an event, because a guard can be false. A `memberCancels` that arrives after class has started finds a Confirmed booking whose guard `[before class start]` is false, so it is discarded. And the order of events matters. Suppose a Confirmed member never arrives. At the end of class `classEnds` fires, the guard `[never checked in]` is true, and the booking becomes NoShow. If the member taps cancel five minutes later, the booking is in NoShow, which has no transition for `memberCancels`, so the event is discarded. Whether Pulse wants that outcome is a policy question the machine makes visible.

### Checks every machine should pass

Run this short list on any state machine before you hand it over.

1. **One initial state**, and every non-terminal state has a way out.
2. **Reachability.** Every state can be reached from the initial state if you ignore guards. Lab 03 calls this `reachable_states`. An unreachable state is a typo or a forgotten rule.
3. **No trap states.** A state that is not terminal but has no outgoing arrow is a dead end that will strand real objects.
4. **Exclusive guards** for every state and event that has more than one transition, and a check for exhaustiveness.
5. **Every event is used**, and every transition traces to a use case or requirement.
6. **Names match** the class model. If the Booking class stores `status`, its legal values are the seven state names, which a typed enumeration enforces better than a string.

The canonical machine passes. It also raises two observations worth recording. The guard `[never checked in]` on the NoShow transition cannot be false, because a booking that was checked in has already left Confirmed. A guard that cannot be false adds words and no rule. It is harmless, and it makes the diagram easier to read aloud. The case packet gives Elite members a priority waitlist, but the guard `[next in line]` does not say how priority orders the line. That is a gap in the models, not a defect to fix quietly. A design-model review in Week 8 returns to such gaps.

### UML discards, Lab 03 raises

In UML an event with no enabled transition is discarded. Lab 03's `fire` function does something stricter: it raises an error when no transition matches. Both are reasonable. UML describes what the model means. The lab engine is a testing tool, and loud failures show the bugs in the code that sent the event. A production system would typically log the event and carry on. Which you want is a design decision, and a machine is clearer when that decision is written down.

## Pulse Fitness worked example

The Membership object has a `status` attribute and four operations in the Assignment 4 solution key: `activate()`, `freeze()`, `cancel()` and `renew()`. The case packet describes membership signup, tier changes, freezes and cancellations (requirement FR-09), billing through an existing payment gateway, and the tiers Basic, Premium and Elite. It does not describe a life cycle, so we build one. The method has five steps, and the result must be consistent with the Booking machine of the previous section.

{{widget: membership-state-machine | Send events to a Pulse Fitness Membership and watch its state, event pool, attributes and log change; try the scenarios for a deferred tier change, a refused freeze and a payment failure}}

**Step 1, gather inputs.** The class model gives the attributes `tier`, `status`, `startDate` and `endDate`. The use cases give Purchase Membership, Renew Membership, Freeze Membership and Cancel Membership, and Verify Active Membership, which Book a Class and Schedule a Personal Training Session include. The Assignment 3 key says check-in is blocked when a membership is frozen or cancelled. The case packet says billing runs through the payment gateway.

**Step 2, choose the states with the response test.** A membership that has been bought but not yet paid for behaves differently from a paid one, so Pending is a state. A paid, in-date membership is Active. A paused one is Frozen. One whose latest charge failed is PastDue. A membership that has ended is Cancelled. The tier fails the response test and stays an attribute.

**Step 3, list the events by source.** The member sends `freezeRequested`, `unfreeze`, `changeTier` and `memberCancels`. The payment gateway sends `paymentApproved` and `paymentDeclined`. The clock sends `graceExpired`.

**Step 4, draw the transitions.** Pending becomes Active on `paymentApproved` and Cancelled on `paymentDeclined`. Active becomes Frozen on `freezeRequested [no bookings ahead]`, PastDue on `paymentDeclined` and Cancelled on `memberCancels`. Frozen returns to Active on `unfreeze` or becomes Cancelled on `memberCancels`. PastDue returns to Active on `paymentApproved` or becomes Cancelled on `graceExpired` or `memberCancels`.

**Step 5, add the internal activities.** Active enables booking on entry and disables it on exit. Frozen pauses billing on entry, shows a freeze notice while it lasts, logs the end of the freeze on exit, and defers `changeTier`. PastDue notifies the member on entry, retries the charge while it lasts, and stops retrying on exit. Cancelled sets `endDate` on entry. Active also holds three internal transitions: `changeTier / set tier`, `paymentApproved / extend endDate` for renewals, and `freezeRequested [bookings ahead] / refuse, list the bookings`.

{{svg: w07b-membership-state-machine.svg | The Pulse Fitness Membership state machine with five states: Pending, Active, Frozen, PastDue and Cancelled. Pending goes to Active on paymentApproved and to Cancelled on paymentDeclined. Active holds three internal transitions and goes to Frozen, PastDue and Cancelled. Frozen returns to Active on unfreeze, goes to Cancelled on memberCancels and defers changeTier. PastDue returns to Active on paymentApproved and goes to Cancelled on graceExpired or memberCancels. Cancelled is terminal with entry action set endDate | The Membership machine: nine arrows between five states (one arrow carries two triggers) and three internal transitions inside Active.}}

Now run the checks of the previous section. There is one initial state, and every non-terminal state has a way out. All five states are reachable from Pending. The only shared event with more than one transition in one state is `freezeRequested` in Active, and its two guards, `[no bookings ahead]` and `[bookings ahead]`, are exclusive and exhaustive. The statuses are the machine's states, so the class model's `status` should be typed as an enumeration of these five names. Every transition traces to a use case or to FR-09. In the widget, send `freezeRequested` with the bookings box ticked and unticked and see the two guards in action, then follow a `changeTier` through Frozen.

Then check the machine against its neighbours, because that is where the findings are. Four are worth writing down.

| Finding | Where it comes from | What the analyst does |
|---|---|---|
| The freeze guard, the grace period and the retry schedule are not in the case packet | No source states them | Mark them illustrative and ask studio managers and the bookkeeper |
| Pending discards `memberCancels` and `freezeRequested` | A member who cancels during payment authorization is ignored | Ask whether Pending should refuse with a message or defer the cancel |
| Cancelled is terminal, yet the Check In at Front Desk alternate flow sends a cancelled member to Renew Membership | The Member to Membership association allows many memberships over time | Treat renewal after cancellation as creating a new Membership, and record the assumption |
| Cancelling a membership with Confirmed bookings ahead has no rule | The Booking machine has no event for it | Ask for the rule, then add an event to the Booking machine or a guard to this one |

The last row is the most important. Both machines are internally correct, and the gap sits between them. The freeze guard avoided the problem for freezes by requiring that no bookings lie ahead, while cancellation has no such guard. A state machine is a model of one object, and it cannot see the other objects that its events affect. That is why the models are reviewed against each other.

## Common mistakes

- **Drawing actions as states.** A box named "Checking capacity" or "Sending confirmation" is an action from an activity diagram. A state is a condition that lasts, such as Requested. Ask what the object is, not what the system is doing to it.
- **Making an attribute into a state.** Splitting Active into ActiveBasic, ActivePremium and ActiveElite multiplies states without changing behavior. Apply the response test: if the same events get the same reactions, it is an attribute.
- **Overlapping or incomplete guards.** Two guards on one event that can both be true leave the machine ambiguous. Guards that miss a case silently discard the event. Test every guard pair at the edge cases, including a member who satisfies both conditions.
- **Treating discard, defer and error as the same thing.** An unhandled event is discarded. A deferred event waits in the pool. Neither is an error, although a test harness such as Lab 03's engine may report one. State on the diagram which one you mean.
- **Leaving dead ends and orphans.** A non-terminal state with no arrow out strands every object that reaches it, and a state with no arrow in can never be reached. Run the reachability and way-out checks before submitting.

## Check yourself

{{check
q: Which property of a Pulse Fitness Membership is best modeled as a state rather than an attribute?
a: The tier, which is Basic, Premium or Elite
b: The start date of the membership
a: Whether the membership is Frozen, which changes how it responds to booking and billing | correct
a: The email address of the member
why: A state is a condition in which the object reacts to events differently. A frozen membership refuses bookings and pauses billing, so it fails the response test as an attribute and passes it as a state. The tier, a date and an email address change data but not behavior.
}}

{{check
q: In the Active state, freezeRequested has two transitions: one guarded by [no bookings ahead] and one guarded by [freeze not yet used this year]. What is wrong with this design?
a: Both guards can be true for the same member, so the machine is ambiguous | correct
a: A guard may not use the word "not"
a: Two transitions cannot share an event
why: A member with no bookings ahead who has never frozen satisfies both guards, so two arrows are enabled for one event. Guards on a shared event must be mutually exclusive. Two transitions may share an event, and the wording of a guard is not the problem.
}}

{{check
q: Frozen defers changeTier. A member requests a tier change while frozen and then cancels. What happens to the tier-change request?
a: It is applied to the Cancelled membership
a: It is discarded when the pool is examined in Cancelled, because Cancelled has no transition for it | correct
a: It waits in the pool forever
a: It is turned into a memberCancels event
why: After the object enters Cancelled, the waiting event is offered to that state. No transition handles it and Cancelled does not defer it, so it is discarded. Deferral parks an event but never forces anything.
}}

{{check
q: A Pulse booking is Waitlisted and a checkIn event arrives. According to the Booking state machine, what happens?
a: The booking becomes CheckedIn
a: The booking becomes Confirmed and then CheckedIn
a: The event is discarded and the booking stays Waitlisted | correct
why: Waitlisted has transitions only for spotOpened and memberCancels. An event with no enabled transition is discarded and the state does not change. A waitlisted member holds no seat to check in to.
}}

{{check
q: Active receives changeTier. Why is an internal transition better than an arrow from Active back to Active?
a: An internal transition is drawn with fewer lines and nothing else differs
a: A self transition would run Active's exit and entry actions, briefly disabling and re-enabling booking | correct
a: Internal transitions are the only kind that may carry an effect
why: A self transition leaves and re-enters the state, so exit and entry run. For Active that disables and enables booking. An internal transition runs only its effect, and both kinds may carry effects.
}}

## In-class activity

This activity takes 30 minutes. Your team models the life of an Equipment item at Pulse Fitness. The class model from the Assignment 4 solution key gives Equipment a `status` attribute and the operations `markNeedsMaintenance()` and `markInService()`. The use case Log an Equipment Issue is extended by Update Equipment Status when the coordinator confirms severity. Each studio has about 35 major items, and corporate has no company-wide view of what is broken.

**Team size:** 3 to 4 students.

**Steps:**

1. (0 to 5 minutes) Read the Equipment class and the two use cases. List at least five candidate states or statuses, then apply the response test and cross out any that should be attributes. Keep at least InService and NeedsMaintenance and justify any you add, such as OutOfService or Retired, as labeled assumptions.
2. (5 to 12 minutes) List the events by source (members, coordinators, maintenance vendors, the clock). Draw the initial state, the states and the transitions, each labeled event [guard] / effect.
3. (12 to 18 minutes) Add at least one entry, do or exit action, and decide whether any state should defer an event. If none should, write one sentence explaining why not.
4. (18 to 24 minutes) Write the machine as a transition table. Run the checks: one initial state, reachability, no trap states, exclusive guards for every shared event.
5. (24 to 28 minutes) Trace one full life of an item through your machine, naming each event and each state. Name one event that is discarded in some state.
6. (28 to 30 minutes) Write two open questions for the studio manager or the equipment coordinator that your machine exposed.

**Deliverable:** one page with the state machine diagram, the transition table, the traced life, and the two open questions.

**Rubric:**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Notation is correct, there is one initial state, guards on any shared event are exclusive, entry, exit and defer are used the way UML defines them, and the traced life follows the diagram exactly | 10 |
| Pulse Fitness fit | States come from the Equipment status and the two use cases, at least one attribute is correctly rejected as a state, assumptions are labeled, and nothing contradicts the class model | 8 |
| Clarity | The diagram and table agree, names are consistent, and the open questions are specific and answerable by a stakeholder | 7 |

## Summary

A state machine diagram follows one object through its life. A state is a condition in which the object reacts to events in one consistent way, and the response test separates states from attributes. A transition carries a label in the form event [guard] / effect. Guards on a shared event must be exclusive, effects run between exit and entry, and an internal transition handles an event without leaving the state. A state may list entry, do, exit and defer activities. Events with no enabled transition are discarded, and deferred events wait in the event pool until a state can handle them. The canonical Pulse Fitness Booking machine has seven states, eight transitions and 35 state and event pairs, of which seven have a transition. The Membership machine, built from the class model and the use cases, shows how to find gaps between models. Lecture 8A, Moving to design, uses the analysis models to verify the design and introduces layers, coupling, cohesion and design strategies.

## What's next

Lecture 8A, Moving to design: verifying models, layers, coupling, cohesion and design strategies, begins the shift from analysis to design. You now have a use-case model, a class model and the three behavioral models, and the first design task is to verify that they agree with one another. Before the next lecture, finish the Lab 03 starter code if you have not yet done so, and reread the findings table in the worked example above. Each row is a kind of inconsistency the design review will ask you to find. In your discussion post this week, describe an object in your own life with a life cycle and list its states and one guarded transition.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, the course textbook. The week's reading, DWT Ch. 4 and Ch. 6, covers behavioral modeling and state machine diagrams. See the textbook for the exact UML notation for composite states, time events and change events.
- Pulse Fitness Case Packet v1.0, the Assignment 3 and Assignment 4 solution keys and Lab 03 (course materials): the company, the class model, the use cases, and the canonical Booking machine. Where this page adds a rule, such as the freeze guard or the login attempt limit, it is labeled an illustrative assumption.
- Agile Modeling (agilemodeling.com), its page on UML state machine diagrams: practical guidelines for drawing state machines. Further reading.
- uml-diagrams.org: worked UML state machine examples such as an automated teller. Further reading.
