---
week: 7
lecture: a
title: Behavioral modelling: activity diagrams and sequence diagrams
status: deck-based
minutes: 60
objectives: CO-6, CO-4
---

## Overview

A use case says what the system does for an actor, but it does not say who does each step, which steps can happen at the same time, or which objects pass information to which. Behavioral models answer those questions. This lecture teaches two of them from the Unified Modeling Language (UML): the activity diagram, which traces a process across people and systems, and the sequence diagram, which traces the messages that objects exchange during one scenario. You will learn the notation for each, including decisions, merges, forks, joins, swimlanes, lifelines, activations and combined fragments. You will then draw both diagrams for one Pulse Fitness use case, Cancel a Booking, and check that they tell the same story. Next lecture adds the third behavioral model, the state machine diagram, which follows one object across many scenarios.

## Why it matters

A systems analyst is often handed a use case that reads well and still hides disagreements. The studio manager assumes the receipt goes out at once, the developer assumes it waits for the waitlist to be updated, and the tester has no idea what should happen if two things finish in a different order. An activity diagram forces the team to say who does each step and what can run in parallel. A sequence diagram forces it to say which object asks which, and in what order. Both are cheap to draw and review, and they are the raw material for the design work that follows: every message becomes an operation on a class, and every action becomes a step in an algorithm.

## Learning objectives

- Draw an activity diagram for a use case, using actions, decisions, merges, forks, joins, final nodes and swimlanes correctly. (CO-6)
- Draw a sequence diagram for one scenario, using lifelines, activations, synchronous, return, self, create and destroy messages, and the alt, opt, loop and par fragments. (CO-6)
- Explain when to use an activity diagram, a sequence diagram or a state machine diagram, and what question each one answers. (CO-6)
- Derive both diagrams from the flows of a use case description and check that each action has matching messages and that each decision appears in both. (CO-4)

## Key terms

- **Behavioral model**: a model that shows how a system acts over time, by describing processes, interactions or the changes in an object's condition, as opposed to what the system contains.
- **Activity diagram**: a UML diagram that shows the actions of a process, the order or parallelism between them, the decisions, and who is responsible for each action.
- **Action**: one step of work in an activity diagram, drawn as a rounded rectangle and named with a verb and an object.
- **Decision node and merge node**: a diamond with one flow in and several guarded flows out, where exactly one is taken (decision), or a diamond that brings several flows back into one without waiting (merge).
- **Fork and join**: a bar that splits one flow into parallel flows (fork), or a bar that waits for every incoming flow before continuing (join).
- **Swimlane**: a column or row of an activity diagram that groups the actions done by one actor, department or system.
- **Sequence diagram**: a UML diagram that shows the messages passed between actors and objects, in time order, during one scenario of a use case.
- **Lifeline**: the vertical dashed line under a head box (name:Class) that represents one participant over time.
- **Message**: an arrow between lifelines that stands for a call, a reply, a signal, a creation or a destruction.
- **Activation**: a thin rectangle on a lifeline that shows the period during which the participant is executing.
- **Combined fragment**: a labelled box on a sequence diagram, such as alt, opt, loop or par, that says whether, how often or in what order the messages inside it happen.

## What behavioral models add

### Structure, function and behavior

By this week you have three views of Pulse Fitness. The use-case model says who wants what from the system. The class model says what the system must know. Neither says how the work unfolds. When a member cancels a booking, the use case lists steps in prose, and the class diagram shows a Booking with a status and a ClassSession with a capacity, but nothing on either page tells you the order in which the objects talk to each other, or which steps belong to a person and which to the system.

Behavioral models fill that gap. The course textbook (the weekly reading names the chapters) groups them as the models that describe how the system acts. This lecture covers two, and each answers a different question.

| Diagram | Question it answers | Unit of attention |
|---|---|---|
| Activity diagram | What are the steps of this process, who does each, and what can happen at the same time? | A process or one use case across several parties |
| Sequence diagram | Which objects exchange which messages, in what order, in this scenario? | One scenario, as a conversation |
| State machine diagram (next lecture) | What can happen to this one object, given where it is in its life? | One object across many scenarios |

### The running use case: Cancel a Booking

All the examples in this lecture come from one use case. The wording below is the lecture's own, written to be consistent with the Pulse Fitness case packet and the canonical Booking state machine (Requested, Confirmed, Waitlisted, CheckedIn, Completed, Cancelled, NoShow).

> **Cancel a Booking.** *Primary actor:* Member. *Trigger:* the member chooses Cancel on an upcoming booking.
> **Main flow:**
> 1. The member chooses Cancel on a booking.
> 2. The system checks that the booking can be cancelled.
> 3. The system sets the booking to Cancelled.
> 4. If the booking held a seat and a waitlist exists, the system confirms the first Waitlisted booking and tells that member. At the same time, the system sends the cancelling member a receipt.
> **Alternate flow 2a:** the booking is Confirmed and the class has already started. The system refuses, shows the reason and changes nothing.

Two rules come straight from the Booking state machine. A Confirmed booking can be cancelled only before the class starts. A Waitlisted booking can be cancelled with no time guard. The receipt and the seat-opened message are illustrative assumptions for this exercise: the case packet does not describe notifications, so a real project would confirm them with the stakeholders.

### How the diagrams relate to each other

A good habit is to treat the use case as the source and the two diagrams as views of it. Every numbered step in the main flow should appear as an action in the activity diagram and as one or more messages in the sequence diagram. Every alternate flow that changes what happens next should appear as a decision in the activity diagram and as a fragment in the sequence diagram. Lecture 8A turns this habit into a formal check, called balancing, so it is worth building now.

## Activity diagrams: the notation

### A flowchart with parallelism

An activity diagram looks like a flowchart, and it is fair to start there. It has a start, steps, decisions and an end. Two features make it more useful than a flowchart for analysis. It can show steps that happen at the same time, and it can show who is responsible for each step. Examples in business analysis include a passenger checking in, a customer withdrawing cash and an application being approved. In each, the diagram shows the process from the point of view of the business, not the program.

### The building blocks

{{svg: w07a-activity-notation.svg | Five panels showing activity diagram symbols. One: an initial node, an action named Check the booking and an activity final node. Two: a decision node with yes and no flows and a merge node. Three: a fork bar starting two actions and a join bar waiting for both. Four: the activity final node and the flow final node. Five: two swimlanes, Member and PBMS, each with an action | The activity diagram building blocks, with the reading rules on the right. The Pulse Booking and Membership System (PBMS) is the system under study.}}

| Element | Drawn as | What it means |
|---|---|---|
| Initial node | Filled dot | Where the activity starts. One per activity, with one flow out. |
| Action | Rounded rectangle | One step of work, named with a verb and an object: Check the booking. |
| Control flow | Arrow | Moves the process from one node to the next. |
| Decision node | Diamond, one flow in, several out | Chooses one outgoing flow. Each flow carries a guard in brackets. |
| Merge node | Diamond, several flows in, one out | Brings alternative flows back together. It does not wait. |
| Fork | Thick bar, one flow in, several out | Starts all outgoing flows at once. |
| Join | Thick bar, several flows in, one out | Waits until every incoming flow has arrived, then continues. |
| Activity final | Bullseye | Ends the whole activity, whatever else is still running. |
| Flow final | Circle with a cross | Ends one path only. The others continue. |
| Swimlane | Column or row with a label | Groups the actions done by one actor, department or system. |

Time events, such as "wait one day", and object flows, which show data or documents moving between actions, also exist. You will meet them in the textbook. The ten elements above are enough for nearly every analysis diagram.

### Decisions and merges

A decision is a question with exclusive answers. After "Check the booking can be cancelled", the process either continues (yes) or refuses (no). The guards on the outgoing flows must not overlap, so that only one can be true, and they must cover every case, so that the process never gets stuck. The guard `[else]` is a convenient way to say "everything not covered above". A merge is the opposite shape: several paths rejoin and one path leaves. A merge does not wait for anything. Whichever flow arrives first goes through.

### Forks and joins

A fork says that several things happen, and the diagram does not care about their order. In Cancel a Booking, sending the receipt and deciding whether to promote a waiting member are independent, so a fork starts both. A join is the point where the process waits for all of them. This is the most common source of mistakes, so keep this rule: a join waits, a merge does not. If you bring two alternative paths together with a join, the process waits forever for a path that was never taken. If you bring two parallel paths together with a merge, the process continues twice.

The mental model that helps is a token. Imagine a counter placed on the initial node that moves along the flows. A fork copies the token, one per outgoing flow. A decision sends the token down exactly one flow. A merge lets any arriving token through. A join holds the first tokens until one has arrived on every incoming flow, then releases a single token. The activity final node ends the activity as soon as any token reaches it. The flow final node discards only the token that reaches it.

### Activity diagram and state machine: do not confuse them

Actions are things the system or a person does, so their names are verbs. States, covered next lecture, are conditions that last for a while, so their names are adjectives or past participles such as Confirmed. If you find yourself drawing "Check capacity" as a state, you are drawing an activity diagram.

## Swimlanes and building an activity diagram

### Who does it

Swimlanes answer the question "who is responsible?" A lane is a party: an actor, a department or a system. Put each action in the lane of the party that performs it, not the party that benefits from it. "Send receipt to member" is done by the system, so it sits in the PBMS lane even though the member receives it. "Read seat-opened message" is done by the waitlisted member, so it sits in a third lane. Lanes expose hand-offs: every flow that crosses a lane boundary is a moment when work passes from one party to another, and that is where delays and misunderstandings tend to appear.

### A recipe

1. **Scope.** Choose one use case, and write down the trigger and the possible endings.
2. **List the actions.** Walk through the main flow and each alternate flow and write each step as a verb and an object.
3. **Identify the parties.** Decide who performs each action. Each party becomes a lane.
4. **Order the actions.** Draw the flows. Ask at every step: does this have to wait for the previous step, or can it happen at the same time? Independent steps get a fork.
5. **Add decisions and endings.** Turn each alternate flow into a decision with guards that are exclusive and complete. Give every path an ending.
6. **Check against the use case.** Every numbered step should be in the diagram, and nothing should appear in the diagram that the use case does not mention.

### How include and extend show up

Week 5 distinguished two use-case relationships. An *included* use case is mandatory, reusable behavior of the base use case, so in an activity diagram it shows up as an action that is always on the path, for example "Verify active membership" in Book a Class. An *extending* use case is optional or conditional behavior added at an extension point, so it shows up behind a decision, for example "Join waitlist" after the check finds the class full. Seeing these two patterns again in the activity diagram is a sign that the use-case model and the behavioral model agree.

### How much detail

An analysis activity diagram should stay at the level a stakeholder can read. A good test: could the studio manager tell you whether the diagram is right? If the actions say "Call UPDATE on the bookings table", you have gone down to design. If one action says "Handle cancellation", you have gone too high and hidden the decisions.

## Sequence diagrams: lifelines, messages and activations

### Reading the page

A sequence diagram shows one scenario as a conversation. The participants are placed in a row across the top. Each one hangs a dashed vertical line, its lifeline, below its head box. Time runs down the page, so a message that is higher up happens earlier. Messages are horizontal arrows between lifelines. A common slip is to say that lifelines run horizontally and messages vertically. It is the other way round: participants are spread across the page, and the vertical direction is time.

{{svg: w07a-sequence-anatomy.svg | A small sequence diagram with an actor Member, a MemberApp lifeline, a Booking named b and a Receipt named r created part way down. Eight numbered callouts name the head box, lifeline, activation, synchronous call, reply, self message, create message and destroy cross | The parts of a sequence diagram. The head box carries the name and class (name:Class), and a cross at the bottom of a lifeline means that object is destroyed.}}

### Participants

An *actor* is outside the system: a person, another system or a device that sends or receives messages. An *object* or *lifeline* is something inside the system that takes part: a Booking, a ClassSession, or a screen. A head box is labelled `name:Class`, where either part may be left out. In `b:Booking`, b is the name of one particular booking, and Booking is its class. In `:ClassSession` the object has no name, because the diagram does not need to refer to it by name. Analysis diagrams usually also include a lifeline for the screen or service that the actor talks to, such as `:MemberApp`, since the actor never speaks to a Booking directly.

### Messages

| Message | Drawn as | Meaning |
|---|---|---|
| Synchronous call | Solid line, filled arrowhead | The sender waits until the receiver is finished, and usually gets a reply. |
| Asynchronous message | Solid line, open arrowhead | The sender continues without waiting. |
| Reply (return) | Dashed line, open arrowhead | The result going back to the caller. Optional when obvious, but useful when the answer drives a later decision. |
| Self message | Arrow looping back to the same lifeline | An object calls one of its own operations. |
| Create message | Dashed arrow to a head box placed lower on the page | A new object comes into existence. |
| Destroy | A cross at the end of a lifeline | One object's life ends there. |

A note on the destroy symbol: it ends the lifeline of one object, not the whole interaction. The interaction simply stops when no more messages are drawn.

A message label is an operation name with arguments, such as `cancel(now)`. This matters for design. Whatever the receiver is asked to do must be an operation on the receiver's class. If the sequence diagram sends `holdSeat()` to a ClassSession and the class diagram has no such operation, one of the two models is wrong. Lecture 8A calls the check balancing.

### Activations

A thin rectangle on a lifeline shows when the object is busy. It starts when a call arrives and ends when the reply leaves. Nested calls produce nested activations, and a self message produces a small overlapping bar. Activations make the call stack visible, but do not obsess over them in analysis. Draw them when they clarify who is waiting for whom.

## Fragments: decisions and repetition in a sequence diagram

### Combined fragments

A sequence diagram shows one scenario, but real use cases have branches. A combined fragment is a labelled box that wraps part of the interaction and says how to read it. The operator sits in a small tag at the top left. Guards are written in square brackets inside the box. Operands of an alt or par are separated by a dashed horizontal line.

{{svg: w07a-fragments.svg | Four small sequence diagrams. Alt: a Booking calls takeSeat on a ClassSession if seats are available, else addToWaitlist. Opt: ClassSession sends confirm to a waitlisted Booking only if the waitlist is not empty. Loop: confirm repeats while seats are free and the waitlist is not empty. Par: show receipt and confirm happen in either order | Four combined fragments, each with a Pulse Fitness example. The loop example is illustrative.}}

| Fragment | Reading | Pulse Fitness example |
|---|---|---|
| `alt` | Exactly one operand runs, chosen by its guard. The last operand may be `[else]`. | After the capacity check: take the seat if seats are available, else add to the waitlist. |
| `opt` | The contents run only if the guard is true. It is an alt with one operand and no else. | Confirm the next member only if the waitlist is not empty. |
| `loop` | The contents repeat while the guard is true. | If a class gains several seats, keep confirming the next waiting member while seats are free and members are waiting. |
| `par` | The operands happen with no required order between them. | Show the receipt and confirm the next member, in either order. |

Fragments can be nested, as the opt inside an opt in the Cancel a Booking sequence diagram below. A fragment is the sequence diagram's way of showing a decision, and the `par` fragment is its way of showing what a fork shows in an activity diagram. If you have several alternate flows, resist the urge to draw all of them in one huge diagram. Draw the main flow, then one diagram per important alternate, or use the alt fragment for the one or two decisions that matter.

### What a sequence diagram should not try to do

The standard advice is that a sequence diagram does not show every event with all its branches and parallelism. It shows the information exchanged between the parties for one scenario. If you need every branch, the activity diagram is the better tool. If you need the life of one object across scenarios, you need a state machine. Keeping each diagram to its job keeps it readable.

## One use case, two diagrams

### Choosing between them

Use an activity diagram when the question is about the process: who does what, what can be parallel, where the hand-offs are. It reads well for business stakeholders because it needs no knowledge of objects. Use a sequence diagram when the question is about collaboration: which object asks which, and with what information. It reads well for developers, because messages become operations. For most use cases you will draw both, since the first finds the steps and the second assigns them to objects.

### Mapping one to the other

| In the activity diagram | In the sequence diagram |
|---|---|
| One action | One or more messages, often a call and a reply |
| A decision with guards | An alt (or opt) fragment with the same guards |
| A fork and join | A par fragment, or one chosen order with the other path drawn later |
| A swimlane | An actor or a lifeline for the party |
| A merge | The end of the fragment, where flows rejoin |
| An activity final | Nothing: the interaction ends when no more messages are drawn |

The two diagrams will not match line for line, and that is fine. The activity diagram can say "no order" where the sequence diagram must pick one. The activity diagram can use information, such as whether a waitlist exists, that the sequence diagram must fetch with a message such as `nextInLine()`. What must match is the story: the same steps, the same decisions and the same outcomes.

### Step through it

The widget below draws Cancel a Booking in both notations. Pick a scenario, press Next step and watch the same moment light up in both diagrams. At each decision you can predict the branch before you see it. Parts that stay faint are paths this scenario never takes: the diagram describes every path, but a single run follows one.

{{widget: activity-sequence-stepper | Step through four Cancel a Booking scenarios and watch each action in the activity diagram light up together with the messages behind it in the sequence diagram}}

## Pulse Fitness worked example

This Pulse Fitness worked example documents the Cancel a Booking use case in both notations, using the main flow and the alternate flow given earlier. The aim is not just to draw two pictures but to prove that they agree with the use case, with the Booking state machine and with the class model.

**The activity diagram.** Three lanes separate the parties: Member, the Pulse Booking and Membership System (PBMS) and Next in line (the member on the waitlist). The member chooses Cancel, and the system checks the booking. A decision asks whether it is cancellable, meaning Waitlisted, or Confirmed with the class not yet started. On no, the system refuses and shows the reason, and the activity ends. On yes, the system sets the booking to Cancelled, and a fork starts two parallel paths. One sends the cancelling member a receipt. The other asks whether a seat was held and a waitlist exists. If yes, the system confirms the first waitlisted booking and the waiting member reads the seat-opened message. If no, the path skips to a merge. The join waits for both paths, then the activity ends.

{{svg: w07a-cancel-activity.svg | UML activity diagram with swimlanes Member, PBMS and Next in line. After choosing Cancel and checking the booking, a decision cancellable leads to a refusal and an activity final on no, or to setting the booking to Cancelled on yes. A fork starts sending a receipt and a promote decision. Promote yes confirms the first waitlisted booking and the waitlisted member reads the message, then both promote paths meet at a merge. A join waits for the receipt and the merge, then the activity ends | Cancel a Booking as an activity diagram. The fork and join show that the receipt and the promotion are independent, and the merge brings the two promote paths together without waiting.}}

**The sequence diagram.** Five participants appear: the Member actor, the MemberApp screen, the Booking being cancelled (b), the ClassSession and the next Booking on the waitlist. MemberApp sends `cancel(now)` to b. An alt fragment holds the decision. In its first operand, guarded by cancellable, b changes its own status with a self message and replies. An opt fragment guarded by the booking having held a seat asks the ClassSession for `nextInLine()`. Inside it, a nested opt guarded by a next booking existing sends `confirm()` to the next Booking, and a note records the seat-opened message. After the fragment, MemberApp shows the receipt. In the else operand, b replies `refused(reason)` and the screen shows the reason.

{{svg: w07a-cancel-sequence.svg | UML sequence diagram with lifelines Member, MemberApp, b Booking, ClassSession and next Booking. MemberApp sends cancel(now) to b. An alt fragment contains a first operand where b sets its status, replies, and an opt fragment asks ClassSession for nextInLine and a nested opt sends confirm to the next Booking, followed by show receipt. The else operand has b reply refused(reason) and show reason | Cancel a Booking as a sequence diagram. The alt is the decision, the two opts are the promotion, and the receipt is drawn last because a sequence diagram must choose an order.}}

**The mapping.**

| Use case step or activity action | Messages in the sequence diagram | Operation needed on a class |
|---|---|---|
| Choose Cancel on a booking | Member to MemberApp: Cancel booking | A screen function, not a domain operation |
| Check the booking can be cancelled | MemberApp to b: `cancel(now)`, and the alt guard | `Booking.cancel(at)`, which checks its own status and the class start |
| Set booking to Cancelled | Self message on b, reply `cancelled` | `Booking.cancel(at)` changes the status attribute |
| Promote? | `nextInLine()` to ClassSession, reply with the next booking or none | `ClassSession.nextInLine()` (a new query for the class model) |
| Confirm first waitlisted booking | `confirm()` to the next Booking | `Booking.confirm()`, already in the class model |
| Send receipt to member | `show receipt` to the actor | A screen function |
| Refuse and show reason | `refused(reason)` and `show reason` | Part of `Booking.cancel(at)`'s result |

**Three scenarios, traced.** *Confirmed, class full, someone waiting:* every action fires, the alt takes its first operand and both opt fragments run. *Confirmed, nobody waiting:* `nextInLine()` returns none, so the inner opt is skipped and the seat simply returns to the pool. *Waitlisted booking cancelled:* the first opt is skipped, since a Waitlisted booking holds no seat, and no message reaches the ClassSession. A fourth scenario, Confirmed after the class started, takes the else operand and the refusal path. The widget above walks through all four.

**Consistency check.** Run the diagrams against the other models. The Booking state machine has transitions Confirmed to Cancelled on `memberCancels` [before class start], Waitlisted to Cancelled on `memberCancels`, and Waitlisted to Confirmed on `spotOpened` [next in line]. All three appear: the first two in the cancel step, the third in the confirm step. No new state or transition was needed. The class model provides Booking and ClassSession with the operations used, except `nextInLine()`, which is a gap to report to the class model owner.

**Gaps and assumptions to log, not to decide silently.** The case packet does not describe notifications, so the receipt and the seat-opened message are assumptions. It does not state how to order the waitlist when several members wait: it says only that Elite members have priority waitlist, so "first waitlisted" needs a tie rule from the stakeholders. And the state machine puts the before-class-start guard only on Confirmed bookings, so this lecture lets a Waitlisted booking be cancelled at any time. Confirm that with the sponsor.

## Common mistakes

- Using a join where alternative paths meet, or a merge where parallel paths meet. A join waits for every incoming flow, so joining alternatives deadlocks. A merge never waits, so merging parallel paths lets the process continue twice.
- Putting an action in the lane of the party that benefits instead of the party that performs it. "Send receipt" is the system's action, even though the member receives the receipt.
- Writing overlapping or incomplete guards on a decision, such as `[seats left]` and `[class full or seats left]`, or covering only the yes case. Guards must be exclusive and cover every case.
- Drawing the lifelines horizontally or reading time left to right in a sequence diagram. Participants are spread across the page, lifelines run down it, and time runs downward.
- Sending a message that the receiver's class has no operation for, or hiding a decision in a message label such as `confirmIfWaiting()`. If a decision matters, show it as a fragment, and if a message has no operation behind it, one model is wrong.

## Check yourself

{{check
q: In the Cancel a Booking activity diagram, the receipt path and the promotion path both finish before the activity ends. Which node waits for both?
a: A merge node
a: A decision node
a: A join node | correct
a: An activity final node
why: A join waits until every incoming flow has arrived. A merge lets any single flow through, and a decision picks one path, so neither can wait for two parallel paths.
}}

{{check
q: A sequence diagram message `confirm()` is sent to a Booking, but the class model gives Booking no operation of that kind. What does this show?
a: The diagrams are consistent, because messages need not match operations
a: One of the two models is wrong and must be corrected | correct
a: The Booking is destroyed after the message
a: The message should be drawn as an asynchronous message
why: Every message must be an operation on the receiver's class. A mismatch means the sequence diagram or the class diagram is missing something.
}}

{{check
q: A waitlisted member cancels. In the sequence diagram, no message goes to ClassSession. Which fragment explains this?
a: An opt fragment guarded by the booking having held a seat, which is false | correct
a: A loop fragment that runs zero times because the class is empty
a: A par fragment with only one operand
a: A destroy message that ends the ClassSession lifeline
why: A Waitlisted booking never held a seat, so the opt guard is false and its contents, including nextInLine(), are skipped.
}}

{{check
q: Which statement about swimlanes is correct?
a: Each action goes in the lane of the party that benefits from it
a: Each action goes in the lane of the party that performs it | correct
a: Lanes show the order of actions from left to right
a: Lanes are required whenever a diagram has a fork
why: A swimlane answers who is responsible. Flows crossing a lane boundary are hand-offs, which is why lanes help find delays.
}}

## In-class activity

**Team size:** 2 students. Use the Pulse Fitness case packet and the descriptions below. This activity is 30 minutes and counts toward the in-class participation component.

**Use cases.**

*Check In at Front Desk.* The associate selects the member from today's class roster. The system verifies that the booking is Confirmed and the class has not yet started, marks the booking CheckedIn and shows a confirmation. Alternate 2a: the member has no booking for today, so the system offers a walk-in booking, or informs the associate if there is no capacity. Alternate 2b: the membership is frozen or cancelled, so the system informs the associate and blocks the check-in.

*Log an Equipment Issue.* The coordinator selects an equipment item, enters a description, and the system appends a maintenance record. Only if the coordinator confirms that the fault is serious does the system also set the item's status to needs maintenance (an illustrative detail for this exercise).

**Steps**

1. (0 to 3 minutes) Read both use cases. Agree on the lanes for the activity diagrams and the lifelines for the sequence diagrams.
2. (3 to 12 minutes) For Check In at Front Desk, one student draws the activity diagram and the other draws the sequence diagram, working separately.
3. (12 to 21 minutes) For Log an Equipment Issue, swap roles: the student who drew the sequence diagram now draws the activity diagram, and the other draws the sequence diagram.
4. (21 to 27 minutes) For each use case, put the two diagrams side by side. Check that every action has messages behind it and that every decision appears in both. List each mismatch.
5. (27 to 30 minutes) Choose the most important mismatch and write one sentence about how to fix it. The Check In use case says the class must not have started, while the Booking state machine allows check-in on class day before class end. Log that difference as a finding instead of choosing silently.

**Deliverable:** Four diagrams on paper (two activity, two sequence), the list of mismatches, and the one-sentence fix, handed in at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Notation is correct (guards, fork and join, merge, lifelines, message kinds, fragments), flows are exclusive and complete, and the two diagrams of each use case agree | 10 |
| Pulse Fitness fit | Lanes and lifelines match the case, alternate flows are covered, and the class and state names match the canonical models | 8 |
| Clarity | Diagrams are readable, actions are verbs and objects, and the mismatch list names a specific gap | 7 |

## Summary

Behavioral models show how a system acts. An activity diagram traces a process: actions, decisions and merges, forks and joins, swimlanes and final nodes. The key rules are that a decision chooses one flow and a merge does not wait, while a fork starts all flows and a join waits for all. A sequence diagram traces one scenario as a conversation between actors and objects. Lifelines run down the page, time runs downward, and messages are labelled with operations. Activations show who is busy. Combined fragments, alt, opt, loop and par, show decisions, optional steps, repetition and unordered parts. The two diagrams are views of the same use case, so each action should have messages behind it and each decision should appear in both. The messages become operations, which is what Lecture 8A checks when it verifies that the models agree.

## What's next

Lecture 7B, State machine diagrams, adds the third behavioral model. Where an activity diagram follows a process and a sequence diagram follows one scenario, a state machine follows a single object, such as a Booking or a Membership, across all of its scenarios. You will learn states, transitions with events, guards and effects, entry, do and exit activities, and deferred events, and you will see how the canonical Booking machine relates to the Cancel a Booking diagrams you drew today.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*: the weekly reading, Ch. 4 and Ch. 6, which cover business process and behavioral modeling with activity and sequence diagrams. Confirm section details in your edition.
- Object Management Group, *Unified Modeling Language (UML) specification*: the authoritative definitions of activity nodes, tokens, lifelines, message kinds and combined fragments.
- Pulse Fitness Case Packet and the canonical Booking state machine: the source for the Cancel a Booking rules and for the class names used in the diagrams.
