---
week: 7
lecture: a
title: Behavioral modelling: activity diagrams and sequence diagrams
status: deck-based
minutes: 60
objectives: CO-6, CO-4
---

## Overview

The use-case model from Week 5 says what the system does for its actors, and the class model from Week 6 says what the system is made of. Neither one says how the work unfolds: who does what, in which order, what can happen at the same time, and which objects must talk to each other to get one job done. Behavioral models fill that gap, and this lecture teaches two of the three in the Unified Modeling Language (UML), the standard family of software modeling diagrams. The activity diagram shows a process as a flow of actions with decisions, parallel work and a clear owner for each step. The sequence diagram shows which objects exchange which messages, in what order, to carry out one scenario of a use case. The third behavioral diagram, the state machine, follows in Lecture 7B. The running case is the Book a Class use case for Pulse Fitness and its Pulse Booking and Membership System (PBMS), including the waitlist alternate flow, drawn both ways and checked for consistency. Lab 03, the state machine engine, is assigned this week and builds on the same behavior.

## Why it matters

A use-case description is prose, and prose hides branches. Suppose the front desk says that when a class is full the member goes on the waitlist, and meanwhile the confirmation email goes out. A reader cannot tell from that sentence whether the email waits for the roster update, whether the waitlist is optional for the member, or which part of the system owns each step. An analyst who can draw the process answers all three questions on one page, and the stakeholders can point at the exact box they disagree with.

The two diagrams also feed the work that comes after analysis. The activity diagram is the version of the use case that a non-programmer can read in a review meeting, because it uses only a few symbols and shows every branch at once. The sequence diagram is the first place where the model says which class receives which request, so it is where missing operations and missing classes show up. A mismatch caught here costs one conversation. The same mismatch caught in construction costs rework, and a mismatch caught after go-live costs member complaints. The skill is not drawing pretty diagrams. It is keeping the use-case description and its diagrams telling the same story as the requirements change.

## Learning objectives

- Draw an activity diagram for a use case with initial and final nodes, actions, decisions with guards, merges, a fork and join, and swimlanes. (CO-6)
- Choose correctly between decision and merge on one side and fork and join on the other, and predict what happens to the flow at each. (CO-6)
- Draw a sequence diagram with lifelines, synchronous calls, replies, activation bars, object creation and alt, opt and loop fragments. (CO-6)
- Decide whether an activity diagram, a sequence diagram or a state machine is the right tool for a given question about the system. (CO-6)
- Check a use-case description, an activity diagram and a sequence diagram against each other and against the class diagram, and name each mismatch you find. (CO-4)

## Key terms

- **Behavioral model**: A model of how a system acts over time, such as the order of work, the exchange of messages or the changes of status, as opposed to the structure that a class diagram records.
- **Activity diagram**: A UML diagram that shows a process as a graph of actions connected by flows, including decisions, parallel work and the people or systems responsible.
- **Action**: One step of work in an activity diagram, drawn as a rounded rectangle; it starts when a token arrives and passes the token on when it finishes.
- **Decision and merge**: A decision is a diamond with one flow in and several guarded flows out, of which exactly one is taken. A merge is a diamond with several flows in and one out, and it does not wait.
- **Guard**: A condition in square brackets on a flow or an operand, such as [class full]; it must be true for that path to be taken.
- **Fork and join**: A fork is a bar that starts several flows at once. A join is a bar that waits until every incoming flow has arrived, then continues with one.
- **Swimlane**: A column or row in an activity diagram, also called a partition, that groups the actions performed by one actor, department or system.
- **Sequence diagram**: A UML diagram that shows the messages passed between participants, in time order from top to bottom, for one scenario.
- **Lifeline**: The vertical dashed line under a participant's box in a sequence diagram; it represents that participant over time.
- **Message**: An arrow between lifelines that stands for a request, a call to an operation, a signal or a reply.
- **Activation bar**: A thin rectangle on a lifeline showing the period during which that participant is executing.
- **Combined fragment**: A labeled box laid over part of a sequence diagram, such as alt, opt or loop, that says the enclosed messages happen conditionally or repeatedly.

## Behavior over time: why a second kind of model

### Structure, behavior and the five models

Every model in this course answers one question about the system, and a model that tries to answer two questions answers neither well. By now you have two models. The use-case diagram and its descriptions say what the system does for whom. The class diagram says what the business keeps information about and how those things are related. It is deliberately static, so it cannot show that the capacity check happens before the booking is confirmed, or that a booking passes through several statuses.

Order, interaction and life history are behavior, and UML gives each its own diagram.

| Model | The question it answers | Pulse Fitness example |
|---|---|---|
| Use-case model | What does the system do, and for whom? | A member books a class |
| Class diagram | What is the system made of, and how are the parts related? | One Member has many Bookings |
| Activity diagram | What is the flow of work, including branches and parallel steps? | Verify, create, check capacity, then confirm or waitlist |
| Sequence diagram | Which objects exchange which messages, in which order, in one scenario? | BookingService asks ClassSession to check capacity |
| State machine diagram | How does the status of one object change over its life? | A Booking moves from Requested to Confirmed |

This lecture covers the two middle rows of behavior. Lecture 7B takes the last row.

### Two diagrams, one use case

The activity diagram and the sequence diagram both describe a use case, but from different angles, and the difference decides when you use each one. An activity diagram looks at the whole process. It shows every path at once, who performs each step and which steps can run together, and it does not care which objects carry out the work. A sequence diagram looks at one scenario and cares about nothing else: which participants are involved, which one sends which message to which other, and in what order.

A useful way to hold the difference is by the question each one invites. Looking at an activity diagram you ask what could happen here and who is responsible. Looking at a sequence diagram you ask who calls whom. For Book a Class the activity diagram makes the waitlist branch and the parallel confirmation steps easy to see. The sequence diagram makes it easy to see that ClassSession is the object that answers the capacity question, and therefore that ClassSession needs a checkCapacity() operation.

### The description both diagrams must realize

Both diagrams are drawn from the same source, the use-case description. Here is the description we will model for the rest of the lecture. Its numbering is illustrative, and yours may differ so long as you keep it consistent. Lecture 6A used a condensed version in which the member accepts a waitlist offer. This version places the booking on the waitlist automatically, which matches the Booking state machine of Lecture 7B, and the change shows how a requirement decision ripples through the models later in this lecture.

> **UC-01: Book a Class.** Primary actor: Member. Precondition: the member is signed in.
> 1. The member selects a class session and requests a booking.
> 2. The system verifies that the member's membership is active.
> 3. The system creates a booking with status Requested and checks the session's capacity.
> 4. Seats are available, so the system confirms the booking, and its status becomes Confirmed.
> 5. The system adds the booking to the session's roster and sends a confirmation to the member. These two actions may happen in either order.
> 6. The member sees the outcome.
>
> **2a. Membership not active.** The system shows a renewal prompt. The use case ends and no booking is created.
> **3a. Class full.** The system places the booking on the waitlist, so its status becomes Waitlisted, and sends the member a waitlist notice with a position. The use case ends with the booking Waitlisted.
>
> **Postconditions:** the booking is Confirmed and on the roster, or Waitlisted, or no booking exists.

In the use-case model, 3a is the behavior that Join Waitlist adds to Book a Class at the extension point "class is full", and the membership check in step 2 is the included use case Verify Active Membership. Everything below is a different drawing of these same lines.

## Activity diagrams: actions, flow and decisions

### What an activity diagram is

An activity diagram models a process as a graph. The boxes are actions, the arrows are flows between them, and a few special nodes control where the flow goes. If you have drawn flowcharts, the idea is familiar, but the meaning is richer. The best mental model is a token. A token is created at the start, travels along the arrows, and each action runs when a token arrives and hands the token on when it finishes. A flowchart has one pointer moving through one path. An activity diagram can have several tokens moving at once, which is how it shows parallel work.

Activity diagrams are used at two scales. At the business scale they describe a workflow that spans several people, such as everything the front desk and the system do from a cancelled booking to a waitlisted member being notified. At the use-case scale they describe the flow of one use case, including its alternate flows. We use the second scale first, because it is the one you will draw for your own use cases.

{{svg: w07a-activity-notation.svg | Twelve small samples of UML activity diagram notation: initial node, activity final, flow final, action, decision with guards, merge, fork, join, swimlanes, accept time event, object node and control flow | The activity diagram symbols used in this lecture. Decision and merge share one diamond shape, and the number of arrows in and out tells them apart.}}

### The nodes you need first

| Node | How it is drawn | What it means |
|---|---|---|
| Initial node | Small filled circle | Where the flow starts. Exactly one token begins here. |
| Action | Rounded rectangle | One step of work. Name it with a verb and an object, such as Verify active membership. |
| Activity final node | Filled circle inside a ring | The whole activity ends, and any other tokens still moving are stopped. |
| Flow final node | Circle with a cross | Only the token that reaches it ends. Other flows carry on. |
| Control flow | Line with an open arrowhead | The order of execution. A token moves from one node to the next. |

The difference between the two kinds of end matters as soon as there is parallel work. In the Book a Class diagram the renewal path uses an activity final node, because once the member has been asked to renew, nothing else in the use case should continue. A flow final node would end that one path and leave the rest of the activity free to carry on, which is correct only when other paths are still doing useful work.

Name actions the way a stakeholder would say them, and keep them at the level of the use-case steps. Verify active membership is an action. Query the Membership table is not, because that is implementation, and click Book is not, because that is the screen. An action may also be drawn with a small rake symbol inside it, which says that it stands for a whole other activity. That is how an included use case such as Verify Active Membership can appear in many diagrams without being redrawn each time.

### Decisions, merges and guards

Branches in a process are drawn with a diamond. A **decision** has one flow coming in and two or more going out, and every outgoing flow carries a **guard**, a condition in square brackets. When a token reaches the decision, exactly one guard is true and the token leaves by that flow. The two guards on the capacity decision in Book a Class are [seats available] and [class full].

Guards have two rules, and breaking either is the most common source of confusing diagrams. They must not overlap, because two true guards would send a token in two directions and the diagram would no longer mean what the reader thinks. And together they must cover every case, because a token that meets no true guard is stuck. UML provides the guard [else] for the leftover case, which is a safe way to make a set of guards complete. Where you can, write real conditions instead, as in [class full], since a stakeholder understands them better than a bare else.

A **merge** is drawn with the same diamond but the reverse arrangement: several flows in and one out. It does not wait for anything. Whichever token arrives passes straight through. In Book a Class the confirmed path and the waitlisted path meet at a merge before the member reads the outcome. Because one diamond shape serves both purposes, the reader tells them apart by counting the arrows on each side.

One detail about the notation is worth knowing. The UML specification gives an action that has several incoming flows the behavior of a join, meaning it waits for all of them, which is not what most people expect when they draw two arrows into a box. So never rely on two arrows into a rounded rectangle to mean either. Draw an explicit merge or an explicit join, and the diagram says exactly what you intend.

### Object nodes and time

Two more symbols appear often enough to learn now. An **object node** is a plain rectangle that shows data passing between actions, and it can name the state of the object in square brackets, as in Booking [Requested]. This links the diagram to the state machine you will draw next lecture. A **time event** is drawn as an hourglass and models a flow that waits for a moment in time, such as a reminder that goes out the night before a class. Both are optional, and both are accurate UML. Use them when the point of the diagram depends on them and skip them otherwise.

## Activity diagrams: concurrency, swimlanes and when to use them

### Fork and join

A **fork** is a thick bar with one flow in and several out. When the token arrives, a token starts down every outgoing flow, and the actions on those flows are independent of each other. A **join** is the opposite bar: several flows in and one out, and it waits until a token has arrived on every incoming flow before it lets one token continue. The pair is how an activity diagram says that two things happen in parallel and that the process does not move on until both have finished.

In Book a Class, once the booking is confirmed, two actions have no reason to wait for each other. The system adds the booking to the session's roster, and the system sends the confirmation message. A fork starts both and a join waits for both. If the sponsor tomorrow asks that the email contain the roster position, the two actions would no longer be independent, and the fork would have to go. The diagram is a precise statement, and it is wrong the moment the statement stops being true.

The four control nodes are easy to mix up, so here is what each does with the tokens.

| Node | Tokens in | Tokens out | Waits? |
|---|---|---|---|
| Decision | One | One, on the single flow whose guard is true | No |
| Merge | One, from whichever branch arrives | One | No |
| Fork | One | One on every outgoing flow | No |
| Join | One on every incoming flow | One | Yes, for all of them |

Two classic errors follow from this table. If you put a join where two decision branches come together, the join waits for a token on both branches and only one will ever arrive, so the activity hangs forever. If you put a merge where two forked flows come together, the first token passes through and so does the second, so every action after the merge runs twice. When a diagram misbehaves when you trace a token through it, check the diamonds and bars first.

### Swimlanes

A **swimlane**, also called a partition, is a labeled column or row that groups actions by who performs them. Each action sits in exactly one lane. A flow that crosses a lane boundary is a hand-off, which is often the most interesting place in a process, because hand-offs are where information is lost and delays hide. Lanes can be actors, roles, departments or systems.

For Book a Class there are two lanes: the Member, who selects the class and reads the outcome, and the Booking system, which does everything in between. At Pulse you could add a front-desk lane the moment a flow involves an associate, such as a walk-in booking made at the desk. Keep the number of lanes small, three or four at most, and use the same names as the actors in your use-case diagram. If a lane has no actions in it, delete it. If an action seems to belong to two lanes, it is really two actions, and you should split it.

Putting everything the software does into one lane called System is the right level for analysis. It does not mean the system is one object. The sequence diagram you will draw next opens that lane up.

### Drawing one, step by step

A reliable procedure for turning a use-case description into an activity diagram has five steps.

1. List the actions. Take the verbs in the main flow, one per step, and phrase each as a short verb and object.
2. Assign each action to a performer and draw the lanes. Use the actors from the use case, plus the system.
3. Order the actions with flows, and turn each alternate flow into a guarded branch from the step where it starts. Give every decision guards that are exclusive and complete.
4. Look for independent actions. Where two steps do not depend on each other, replace the sequence with a fork and a join.
5. Check the ends. Every path must reach a final node, and the final nodes should match the postconditions in the description.

{{svg: w07a-book-class-activity.svg | UML activity diagram with Member and Booking system swimlanes for the Book a Class use case, with a membership decision, a capacity decision, a waitlist branch, a fork and join for adding to the roster and sending the confirmation, a merge, and two end points | Book a Class as an activity diagram. The renewal branch, the waitlist branch and the parallel confirmation steps are all visible at once.}}

### When to use an activity diagram

Reach for an activity diagram when the question is about the flow of work: a process with many branches, steps that can run in parallel, or hand-offs between people and systems. It is also the best diagram for showing a use case with several alternate flows to a stakeholder who will not read a numbered list, because every path is visible without jumping between step numbers. It suits business process analysis, where the process crosses departments and no single object owns it.

Leave it for another diagram when the question is about collaboration between objects, or about the lifetime of a single object. An activity diagram cannot tell you which class owns an operation, and it cannot tell you the legal statuses of a booking. Also keep it to a readable size. A diagram with more than about fifteen or twenty actions is trying to do too much, and a subprocess should become a rake action with its own diagram.

## Sequence diagrams: lifelines, messages and activations

### What a sequence diagram shows

A sequence diagram shows how a group of participants cooperates to complete one scenario, and it shows it in time order. Participants are laid out across the top. Time runs downward. Each message is an arrow between two participants, drawn at the height that places it in order relative to all the others. Read it like a script: the first message at the top happens first, and the next lower message happens next. How far apart the arrows are has no meaning, and there is no time scale. Only the vertical order counts.

Unlike the activity diagram, the sequence diagram is about objects. The participants are instances of the classes in your class diagram, plus the actors who start the interaction. That is exactly why it is useful: it tests the class model against a real scenario.

### Lifelines

Each participant is a rectangle at the top with a dashed vertical line below it, the **lifeline**. The label is written as an optional name, a colon and the class name, so :ClassSession means some object of the class ClassSession, and tueSpin : ClassSession would mean one particular session. An actor can be drawn as a stick figure or as a box with the stereotype «actor» above it. Arrange the participants so that the flow reads left to right: the actor on the left, then the first object it talks to, then the objects that object calls.

Book a Class has four participants: the :Member who requests the booking, a :BookingService that coordinates the work, a :ClassSession that knows its capacity, and a :Booking that is created during the scenario. A note on the coordinator is in order. The eleven classes of the Pulse class model do not include a BookingService. In analysis, a coordinating object like this is a common way to avoid deciding which domain class receives the first request. Treat it as a flag. Either the operation belongs on a domain class, such as the Member, or the class model needs a coordinator, and the consistency check later in this lecture is where you decide.

### Messages

A **message** is an arrow from the sender's lifeline to the receiver's. The arrow style tells the reader what kind of communication it is.

| Kind | How it is drawn | Meaning | Pulse example |
|---|---|---|---|
| Synchronous call | Solid line, filled arrowhead | The sender waits until the receiver finishes | requestBooking() from the member |
| Reply | Dashed line, open arrowhead | The value or result coming back to the caller | hasSpace from ClassSession |
| Asynchronous message | Solid line, open arrowhead | The sender continues without waiting | A confirmation email handed to a mail service |
| Self message | Arrow that loops back to the same lifeline | An object calls one of its own operations | isMembershipActive() on BookingService |
| Create message | Dashed line with an open arrowhead, ending at the new lifeline's box | A new object comes into existence | The Booking is created |
| Destroy | A large cross at the end of a lifeline | The object ceases to exist | A cancelled draft object is discarded |

Two more forms exist in the full notation. A found message starts from a small filled circle and arrives from somewhere outside the diagram, and a lost message ends at one and never arrives. You will rarely need either in analysis.

The label on a message is the operation being requested, with arguments if they help, such as addBooking(b). It names an operation of the receiver's class. This is the link to the class diagram, and it is the most important rule of the notation: if :ClassSession receives checkCapacity(), then ClassSession must have a checkCapacity() operation. Replies are labeled with what comes back, such as hasSpace, and are often left out when they carry nothing interesting. Show them when the next step depends on the answer.

### Activation bars

An **activation bar** is a thin rectangle on a lifeline that marks the time during which that participant is executing, from the moment a call arrives until the work and any reply are done. When an object calls itself, a second bar is drawn on top of the first, slightly offset, which shows that one operation is running inside another. Activation bars show at a glance which object is in control. In the Book a Class diagram the BookingService has a long bar because it orchestrates everything, while ClassSession has two short ones, one for the capacity check and one for adding the booking.

{{svg: w07a-sequence-notation.svg | Sequence diagram notation with two lifelines showing a found message, a synchronous call, a self call, a dashed reply, an asynchronous signal, a create message to a new lifeline, a destroy cross and a lost message, beside three combined fragments alt, opt and loop | Sequence diagram notation. Left: lifelines, messages and activation bars. Right: the three combined fragments used most often.}}

## Sequence diagrams: combined fragments and scope

### Combined fragments

A sequence diagram that could draw only one straight line of messages would be too weak, because use cases have alternate flows. UML handles that with **combined fragments**. A combined fragment is a rectangle drawn over the lifelines it affects, with a small tag at the upper left that names its operator. Fragments with several alternatives are divided into operands by dashed horizontal lines, and each operand has a guard in square brackets. At the survey level, you need to know five operators.

| Operator | What it means | Pulse example |
|---|---|---|
| alt | Alternatives. Exactly one operand runs, chosen by its guard. [else] covers the rest. | [seats available] confirms the booking, [class full] waitlists it |
| opt | One operand that runs only if its guard is true, otherwise the messages are skipped. | Send a receipt only if the member asked for one |
| loop | The operand repeats while its guard holds. It may state a minimum and maximum, as in loop(1,3). | Send a reminder for each Confirmed booking in tomorrow's classes, one after another |
| par | The operands run at the same time, with no ordering between them. | addBooking and notifyConfirmed run in parallel |
| ref | A reference to another sequence diagram, which is shown in its own place. | The included Verify Active Membership use case, drawn once and referred to |

Others exist, such as break, which exits the enclosing fragment, and operators for forbidden or critical regions. You will rarely need them in analysis. Notice how closely alt mirrors the decision node in an activity diagram, and how par mirrors fork and join. The same ideas appear in both diagrams, in two notations, which is part of why the consistency check works.

### Reading the Book a Class sequence diagram

Walk through the finished diagram from the top. The member sends requestBooking() to :BookingService, a synchronous call, so the service's bar begins. The service checks the membership with a self message. Then the outer alt fragment begins, with the operand [membership active] on top and [membership not active] at the bottom. In the first operand the service sends a create message, and the :Booking lifeline starts there, lower than the others, which tells the reader that the booking did not exist until now. The service asks :ClassSession to checkCapacity() and receives hasSpace back.

A second, nested alt then splits on that answer. If seats are available, the service sends confirm() to the booking, addBooking(b) to the session, and notifyConfirmed() to the member. If the class is full, it sends waitlist() to the booking, receives a position, and sends notifyWaitlisted() to the member. The bottom operand of the outer alt is the renewal path, and it contains no create message at all. That absence is meaningful: it is the diagram's way of saying that no booking exists in that scenario, which is exactly the postcondition of alternate flow 2a.

{{svg: w07a-book-class-sequence.svg | UML sequence diagram for Book a Class with lifelines for Member, BookingService, ClassSession and a Booking that is created inside an alt fragment on membership active, a nested alt on seats available and class full, and an outer second operand for membership not active | Book a Class as a sequence diagram. The create message starts the Booking lifeline, and two alt fragments hold the alternate flows.}}

### Scope: one scenario or one use case?

Strictly, a sequence diagram shows an interaction, and the cleanest way to draw one is a single scenario, one path through the use case from start to end. A use case with three flows then has three sequence diagrams, each short and easy to follow. Combined fragments let you fold the alternates into a single diagram, as the figure does. That is convenient for a use case with two or three alternates, and it keeps the three paths side by side. It stops being convenient when fragments nest deeper than two levels or when the diagram no longer fits on a page. At that point split the scenarios into separate diagrams, and use a ref fragment for any part that several diagrams share.

Two scope rules keep sequence diagrams honest. Draw one use case at a time, never the whole system, because a whole-system sequence diagram is unreadable and is not a real artifact. And in analysis, draw only the actors and the domain classes from your class diagram. Screens, controllers and database classes belong to design, where this diagram is refined with them.

### What the messages say about the class model

Every message is a small claim about the class diagram. When :BookingService sends checkCapacity() to :ClassSession, it claims that ClassSession has an operation named checkCapacity(). Walk down the arrows and check each claim against the model from Week 6. That check is the main way a sequence diagram improves a class model. It finds operations that the model forgot to list and classes that the model never created, and it finds the opposite problem too, an operation in the class model that no scenario ever calls, which makes you ask whether it is needed.

## Three artifacts, one use case

### The same story three ways

You now have three descriptions of Book a Class: the use-case description in prose, the activity diagram, and the sequence diagram. They are three views of one behavior. Each one is better than the other two at something. The prose carries the exact wording and the pre- and postconditions. The activity diagram shows every branch and every parallel step at a glance. The sequence diagram shows the objects and the order of their requests. The figure below shows how a single step in the description lands in each diagram. Step through the interactive element after it to watch the correspondence build, and switch between the two diagrams without losing your place.

{{svg: w07a-three-artifacts.svg | A three-column trace for Book a Class showing each use case step or alternate flow beside its activity diagram element and its sequence diagram messages, with the two alternate flows shaded | One use case in three artifacts. Each row is one idea, and the shaded rows are alternate flows that must appear in all three.}}

{{widget: activity-sequence-stepper | Walk Book a Class one step at a time as an activity diagram and as a sequence diagram, choose the main flow or either alternate flow, and turn on a draft with a gap to see how the consistency check catches an alternate flow that is missing from the sequence diagram.}}

### Six consistency checks

Models drift apart when requirements change and only one of them gets updated. The way to prevent it is a short, repeatable check, run whenever one artifact changes. Use the use-case description as the master and test the others against it.

1. **Steps.** Every step of the main flow appears as at least one action in the activity diagram and at least one message in the sequence diagram. A step with no counterpart is either missing from a diagram or not really a step.
2. **Alternate flows.** Every alternate flow in the description is a guarded branch in the activity diagram and an operand of an alt fragment, or a diagram of its own, in the sequence diagram. This is the check that finds the most defects, because alternates are what authors forget.
3. **Names and actors.** The actors in the use case are the swimlanes and the actor lifelines. The same verbs are used for the same step everywhere, so a reader can search for one phrase and find it in all three.
4. **Guards and ends.** The guards use the same wording in the two diagrams, they are exclusive and complete, and the final nodes match the postconditions in the description.
5. **Operations.** Every message arrives at an object whose class in the class diagram has that operation. Any operation that no message ever calls gets a question mark.
6. **Statuses.** Every message that changes a booking's status matches a transition in the Booking state machine, which Lecture 7B draws. For example, a confirm() that follows hasSpace corresponds to the transition from Requested to Confirmed.

Some differences between the diagrams are not inconsistencies. The sequence diagram has to draw addBooking() above notifyConfirmed(), because messages have an order, while the activity diagram says the two steps are independent. The activity diagram has no objects at all, while the sequence diagram names four. These are differences of detail, and each diagram is true to the use case. An inconsistency is when one diagram contradicts another: a path that exists in one and not the other, or a guard that says something different.

### Which diagram answers which question

| If the question is | Reach for |
|---|---|
| What can happen, in what order, and which steps run in parallel? | Activity diagram |
| Who is responsible for each step, and where are the hand-offs? | Activity diagram with swimlanes |
| Which object asks which other object, and which operation does each need? | Sequence diagram |
| What statuses can one object be in, and what moves it between them? | State machine diagram (Lecture 7B) |
| What does the system offer each actor? | Use-case diagram and descriptions |

### When a requirement changes

The reason to care about consistency is that requirements will change. Suppose the sponsor decides that a member who is offered a waitlist place must accept it. Trace the change. The use-case description gets a new step in 3a: the system offers the waitlist, and the member accepts or declines. The activity diagram gains a Member-lane action and a decision with the guards [accepts] and [declines], and the decline branch needs its own end. The sequence diagram gains an offer message to the member, a reply, and an alt on the answer. The Booking state machine may need a new event. Nothing is finished until all four have been touched, and the checks above are the way to know that nothing was forgotten.

## Pulse Fitness worked example

Here is a consistency audit of a first draft of Book a Class for Pulse Fitness, the kind of review a systems analyst does before a walkthrough with the studio managers. The draft was prepared from the use-case description above, and the audit found four issues. Each one is a different kind of mismatch, and each is fixed in the final diagrams you have seen.

| Check | What the draft showed | The defect | The fix |
|---|---|---|---|
| Alternate flows (check 2) | The activity diagram had a [class full] branch. The sequence diagram had no waitlist messages. | The sequence diagram silently dropped alternate flow 3a. | Add the second operand of the inner alt fragment, with waitlist() and notifyWaitlisted(). |
| Operations (check 5) | checkCapacity() was sent to :Booking. | In the class model, capacity belongs to ClassSession, which knows its own capacity and its bookings. | Send the message to :ClassSession, so the operation lives on the class that holds the knowledge. |
| Control nodes (check 1) | A join bar brought the confirmed and waitlisted paths together. | Only one of the two paths ever arrives, so the join waits forever. | Replace the join with a merge. |
| Operations (check 5) | isMembershipActive() on BookingService had no home in the class model. | Membership has a status attribute but no query operation, and BookingService is not one of the eleven classes. | Log it as an open question for the Assignment 4 owner. Either add isActive() to Membership or remove the coordinator. |

The last row is not a mistake to hide. It is exactly what the check is for. The behavioral model has found a place where the structural model is incomplete, and the right response is to record the question and take it to whoever owns the class diagram, not to quietly invent a class.

With the defects fixed, run the status check, which ties the sequence diagram to the Booking state machine that Lecture 7B draws.

| Message or step in the scenario | Booking status afterwards | Matching state machine transition |
|---|---|---|
| The create message makes the booking | Requested | The initial state |
| hasSpace is true, then confirm() | Confirmed | Requested to Confirmed on capacityChecked, guard [seats available] |
| The class is full, then waitlist() | Waitlisted | Requested to Waitlisted on capacityChecked, guard [class full] |
| Membership not active, so no create message | No booking exists | None, because no Booking object was ever created |

The last row repeats a point from Week 6 that is easy to miss. Not every alternate flow produces a state change. Alternate flow 2a ends before any booking exists, so it is handled entirely by the use-case description and the two diagrams, and the state machine has nothing to say about it. The two diagrams and the three transitions above all agree, which is what a consistent model looks like.

## Common mistakes

- Joining where a merge belongs, or merging where a join belongs. A join after a decision waits for a token that never comes, and a merge after a fork lets every later action run twice. Trace a token through every diamond and bar before you hand the diagram in.
- Writing decision guards that overlap or leave a case uncovered. A decision with the guards [seats available] and [capacity is below twenty] could send a token in two directions, and one with only [class full] leaves a token stranded when seats exist. Make guards exclusive and complete, and use [else] if you must.
- Drawing screens and code in an activity diagram, with actions such as click Book or query the table. Keep actions at the level of the use-case steps, in the words a stakeholder would use.
- Sending messages to the wrong lifeline or inventing operations. A message must name an operation that exists on the receiver's class. If the operation does not exist, either the diagram or the class diagram is wrong, and you must decide which.
- Letting the diagrams drift. Leaving an alternate flow out of the sequence diagram, nesting fragments until nobody can read them, or changing the use case without redrawing both diagrams. Run the six consistency checks after every change.

## Check yourself

{{check
q: In the Book a Class activity diagram, the confirmed path and the waitlisted path come together before the member reads the outcome. Which node belongs there?
a: A join bar, so that both paths must finish first
a: A fork bar, so that both paths start again
a: A merge diamond, because only one of the two paths is ever taken | correct
a: A decision diamond with two guards
why: Only one of the two branches ever carries a token, so the flow must continue when either one arrives. A merge does that. A join would wait for a second token that never comes.
}}

{{check
q: Which line and arrowhead show the reply to a synchronous call in a sequence diagram?
a: A solid line with a filled arrowhead
a: A dashed line with an open arrowhead | correct
a: A solid line with an open arrowhead
a: A dashed line with a filled arrowhead
why: A synchronous call is a solid line with a filled head. Its reply is dashed with an open head. A solid line with an open head is an asynchronous message.
}}

{{check
q: The activity diagram for Book a Class has a [class full] branch, but the sequence diagram contains no waitlist messages. What is the right conclusion?
a: Nothing is wrong, because sequence diagrams are not meant to show alternate flows
a: The activity diagram should delete the branch so the diagrams match
a: The models are consistent, because the sequence diagram only shows the main flow
a: The diagrams disagree, so the alternate flow needs an alt operand or a diagram of its own | correct
why: Every alternate flow in the use-case description must appear in both diagrams. The sequence diagram can hold it as an operand of an alt fragment or as a separate scenario diagram.
}}

{{check
q: Pulse Fitness wants a receipt sent only if the member asked for one. Which combined fragment fits best?
a: opt with the guard [receipt requested] | correct
a: loop with the guard [receipt requested]
a: par with two operands
a: ref pointing to another diagram
why: An opt fragment has a single operand that runs only if its guard is true and is skipped otherwise. A loop repeats, par runs operands at the same time, and ref points to another diagram.
}}

## In-class activity

**Team size:** 3 or 4 students. **Duration:** 30 minutes. You need paper or a whiteboard.

**Scenario.** The PBMS team has written the use case below. Your team will draw it as an activity diagram and a sequence diagram and then audit them against each other.

> **Cancel a Booking** (illustrative numbering). Primary actor: Member.
> 1. The member opens the list of upcoming bookings and selects one.
> 2. The system checks that the class session has not started.
> 3. The system sets the booking to Cancelled and frees the seat.
> 4. If the session has a waitlist, the system confirms the first waitlisted booking and emails that member to say a seat opened. At the same time, the system sends the cancelling member a cancellation receipt.
> 5. The member sees the outcome.
>
> **2a.** If the class session has already started, the system explains that the booking can no longer be cancelled, and the use case ends.

**Steps**

1. (0 to 5 minutes) List the actions from the main flow, one per step, and decide the lane for each: Member or Booking system. Circle every place where two actions are independent.
2. (5 to 13 minutes) Draw the activity diagram with two swimlanes, one decision for the started class, one decision for whether a waitlist exists, and a fork and join for the two things that happen at the same time. Label every guard.
3. (13 to 23 minutes) Draw the sequence diagram for the main flow with the lifelines :Member, :BookingService, :ClassSession and :Booking. Use an alt fragment for the started class and an opt fragment for the waitlist. Give every message an operation name.
4. (23 to 28 minutes) Audit your work with the six consistency checks. Name any operation you used that is missing from the Week 6 class model, and check which status transitions the use case causes in the Booking state machine.
5. (28 to 30 minutes) Swap diagrams with another team. Find one place where their two diagrams disagree and tell them which check caught it.

**Deliverable:** One sheet with the activity diagram, the sequence diagram and a short audit list naming each check you ran and each issue you found, handed in at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Notation is correct, guards are exclusive and complete, fork and join and merge are used properly, message styles are right, and each message names an operation of its receiver | 10 |
| Pulse Fitness fit | Both diagrams realize every step and the alternate flow of the Cancel a Booking description, and nothing contradicts the Booking state machine or class model | 8 |
| Clarity | The diagrams are legible, lanes and lifelines are labeled, and the audit names real issues | 7 |

## Summary

Behavioral models show how a system acts, which a class diagram cannot. An activity diagram models a process as tokens moving through actions. Decisions send one token down one guarded path and merges let any arriving token through, while a fork starts parallel flows and a join waits for all of them. Swimlanes show who is responsible for each action, and the diagram suits processes with many branches, parallel steps and hand-offs. A sequence diagram models one scenario as messages between lifelines in top-to-bottom order. Synchronous calls, dashed replies, asynchronous messages, self messages, creation and activation bars carry the detail, and alt, opt, loop, par and ref fragments carry the alternatives. Every message is a claim that the receiver's class has that operation. The use-case description, the activity diagram and the sequence diagram are three views of the same behavior, and six checks keep them consistent: steps, alternate flows, names, guards and ends, operations and statuses.

## What's next

Lecture 7B, State machine diagrams, takes the third behavioral view. Instead of following a flow of work or a conversation between objects, it follows one object through its life. You will meet states, events, guards, effects, entry, do and exit actions, and deferred events, and you will draw the Booking life cycle that this lecture has been pointing at, with the transitions Requested to Confirmed and Requested to Waitlisted. The statuses check from today's consistency list is the bridge. Lab 03, the state machine engine, is assigned this week, and its due date is on the week overview. Before the next lecture, reread your Assignment 3 alternate flows and ask which of them change the status of some object.

## Sources & further reading

- Dennis, Wixom and Tegarden, *Systems Analysis and Design: An Object-Oriented Approach with UML* (DWT): the behavioral modeling chapters for activity diagrams, sequence diagrams and the idea of keeping models consistent (confirm the chapter numbers and notation conventions against your edition).
- Object Management Group, *Unified Modeling Language Specification*: the authoritative definition of activity nodes, guards, fork, join, merge and partitions, and of lifelines, message kinds and combined fragments.
- Fowler, *UML Distilled*: a short, practical introduction to activity and sequence diagrams and to how much notation is worth using in everyday work.
- Pulse Fitness Case Packet v1.0, Assignment 3 (Use-Case Model) and Assignment 4 (Class Diagram): the facts behind the running example, including the use cases and the eleven-class model.
