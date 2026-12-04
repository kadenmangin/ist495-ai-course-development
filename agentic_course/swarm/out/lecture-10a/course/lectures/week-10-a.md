---
week: 10
lecture: a
title: Class and method design: specifications, patterns, contracts
status: deck-based
minutes: 60
objectives: CO-8, CO-5
---

## Overview

Your analysis models say what Pulse Fitness needs, but a programmer cannot yet code from them. Class and method design closes that gap by turning each class and each operation into a specification precise enough to implement and to test. You work at several levels of abstraction, from the whole system down to one method, and you check that the classes are both necessary and sufficient before you add detail. You then fix visibility, write method signatures and state constraints as preconditions, postconditions and invariants, which together form a contract between a caller and a supplier. Next you look for reuse: seven design patterns from the Gang of Four (GoF) catalog, plus libraries, frameworks and components. You finish with six ways to optimize a design and with the method specification, the document a programmer works from. This lecture follows the midterm and begins the design-detail half of the course.

## Why it matters

Models that leave details open do not stay open. Two developers read "Booking has a cancel operation," each fills the gap with a private assumption, and the disagreement surfaces in production as a member who cancels after class has started and sends a waitlisted member to a class already under way. Nobody wrote a bug, exactly: the specification was silent. A systems analyst is the person who finds those silences while fixing them is still a conversation. Asking "what must be true before this operation runs, what does it promise afterward, and what happens when the first part is false?" costs minutes at a whiteboard and saves days of defect hunting. Patterns and reuse matter for the opposite reason. Pulse has a fixed budget and a deadline that does not move, so a team that can recognize a known solution to a known problem, and can say what it costs, builds faster and with fewer surprises.

## Learning objectives

- Check a class model for necessary and sufficient classes, attributes and operations against a use case, then set visibility and write signatures for the operations you keep. (CO-5)
- Write preconditions, postconditions and invariants for a Pulse Fitness operation in Object Constraint Language (OCL) style, say which party is at fault when each is violated, and choose a violation policy. (CO-8)
- Match a design problem to one of seven GoF patterns by naming the problem, the structure and the cost, and say when plain code is the better answer. (CO-8)
- Distinguish a library, a framework and a component, and apply six optimizations to a design while naming the trade-off each one makes. (CO-8)
- Assemble a method specification from the class, sequence and activity models, with general information, events, message passing and an algorithm. (CO-8)

## Key terms

- **Signature**: The name of a method plus its parameter list (how many parameters, in what order, of what types); the return type is not part of it in Java.
- **Visibility**: Who may use an attribute or method: public (any class), private (only its own class), protected (its own class and subclasses) and, in UML, package.
- **Precondition**: A condition that must be true when a method is called; the caller is responsible for it.
- **Postcondition**: A condition the method guarantees will be true when it finishes, provided the precondition held.
- **Invariant**: A constraint on an object's state that must be true whenever no operation is in progress, before and after every call.
- **Contract**: The set of preconditions, postconditions and invariants that formalizes what a client object may expect from a supplier object.
- **Object Constraint Language (OCL)**: A formal, side-effect-free language for writing constraints on UML models, with comparison, logical, math and collection operators.
- **Design pattern**: A named, reusable solution to a general design problem in a particular context; the GoF catalog describes 23.
- **Framework**: A reusable skeleton of classes that calls your code at defined points, so the framework controls the flow.
- **Component**: A self-contained, replaceable piece of software that offers its services through a published application programming interface (API).
- **Fan-out**: The number of messages a method sends; direct fan-out counts its own messages, and indirect fan-out adds those sent by the methods it calls.
- **Method specification**: A written description of one method that a programmer can implement and a tester can check.

## Levels of abstraction and the first three passes

### Why design adds detail in passes

An object-oriented system can be described at several levels of abstraction, each hiding detail that the next level down reveals. From coarse to fine they are the whole system, the packages that group related classes, the classes and objects, and the attributes and methods inside them. Libraries sit beside this ladder, because a library is ready-made code that a system, a package or a class may call. The figure shows the ladder for Pulse Fitness. Class and method design works at the lower rungs. The question changes at each rung: for a package you ask what belongs together, for a class you ask what it knows and does, and for a method you ask exactly what it takes in, what it promises and how it behaves. See the course textbook for its own version of the levels.

{{svg: w10a-abstraction-levels.svg | A ladder of five levels of abstraction for Pulse Fitness: system PBMS, packages such as Booking and Membership, classes such as ClassSession, attributes and methods such as capacity and addBooking, with a side box for libraries that any level may call, and an arrow showing that specification detail increases going down | Levels of abstraction for the Pulse Booking and Membership System (PBMS). Class and method design adds specification at the bottom three rungs.}}

Design then happens in four passes over the problem-domain classes. The first three are covered here and the fourth, constraints, gets its own section.

### Pass 1: necessary and sufficient

The first pass asks whether the classes are **necessary**, meaning each one earns its place, and **sufficient**, meaning together they hold every fact and every behavior the use cases need. The same test applies inside each class: no missing attribute or method, and no extra one that nothing uses. The method is a trace. Walk through one use case step by step and, for each step, point to the class, attribute or operation that supports it. A step with nothing to point to is a gap. A class member that no step ever uses is a candidate for removal.

Run it on the Book a Class use case from Lecture 7A. Step 2 verifies an active membership, and Membership has a status, so that is supported. Step 3 creates a Booking and checks capacity, and the class model has `ClassSession.checkCapacity()`. Step 5 adds the booking to the roster, which `addBooking()` covers. The trace also finds four things. The sequence diagram in Lecture 7A has a coordinating `BookingService`, and the eleven-class model has none, so design must either add it or move its work onto a domain class. The invariant we will write later needs the number of seats taken, so ClassSession needs a query, `seatsTaken()`, that counts Confirmed and CheckedIn bookings. The case packet says members double-book, yet no step of the use case checks whether two sessions overlap, and an overlap test needs each session's end time, which the model cannot supply because ClassSession stores only a start time and a capacity. That last finding is a gap in the requirement itself, not only in the class, and it should go back to the stakeholders. Finally, `Member.freezeMembership()` and `Membership.freeze()` could each hold the freeze rule. Decide which class owns the rule and let the other delegate or drop the operation.

The same pass also covers the models' health. Check that the evolving models have been factored, abstracted and refined, which means shared features were pulled into superclasses, subclasses were identified where kinds really differ, and the classes were grouped into sensible packages with clear collaborations. Lecture 8A gave the tests for this, such as cohesion and coupling.

### Pass 2: visibility

The second pass sets the **visibility** of every attribute and method, and the rule that serves almost every design is to start hidden and open only what a collaborator needs. UML marks visibility with a symbol in front of the member: `+` public, `-` private, `#` protected and `~` package. Languages differ. C++ and Java both offer public, private and protected, where protected means visible inside the class and its subclasses (Java also allows access from the same package). Other languages use conventions instead of keywords, so choose the symbols your implementation language can honor.

For Pulse, `Booking.status` should be private. If any class could write the status directly, nothing would enforce the Booking state machine, and the rule "Confirmed to Cancelled only before class start" could be bypassed. Instead, public operations such as `confirm()` and `cancel()` change the status, and each one checks its own guard. That is encapsulation doing real work: the operation is the single gate, so the rule lives in one place.

### Pass 3: signatures

The third pass fixes the **signature** of every method: its name, then its parameter list with the number of parameters, their order and the type of each. Several methods in one class may share a name if their signatures differ, which is called overloading. In Java the return type is not part of the signature, so two methods cannot differ only by return type.

```java
// Illustrative sketch, not production code.
public class Membership {
    private String status;                     // hidden: only Membership changes it
    public void renew() { /* same tier */ }
    public void renew(String tier) { /* renew and change tier */ }   // overload: new signature
    protected void recordPayment(double amount) { /* subclasses may call */ }
}
```

Types deserve the same care as names. The Assignment 4 key stores `Booking.status` as a String. Design should replace it with an enumerated type, `BookingStatus`, whose seven values are the seven states of the Booking state machine. A String lets a typo such as "Confirmd" compile, and every class that compares the text depends on everyone spelling it identically, the connascence of meaning from Lecture 8A. An enumeration turns that into connascence of name, which a compiler checks. In UML a complete operation reads `+ requestBooking(memberId : String, sessionId : String, requestedAt : DateTime) : BookingOutcome`. Pass the time in as a parameter instead of reading a clock inside the method, so that boundary cases can be tested. Also check your language: Python has no overloading by parameter list, so it uses default values instead.

## Constraints: preconditions, postconditions and invariants

### The fourth pass

The fourth pass designs the **constraints** that objects must preserve, such as an attribute that may only hold values in a range. There are three kinds, and they differ in when they are checked.

| Kind | Must be true | Whose duty | Pulse Fitness example |
|---|---|---|---|
| Precondition | When the method is called | The caller | The booking passed to `addBooking` has status Requested and the session has a free seat |
| Postcondition | When the method returns | The method (the supplier) | The booking is Confirmed and one more seat is taken |
| Invariant | Whenever no operation is running | Every operation of the class | Seats taken never exceed capacity |

A precondition protects the supplier: it states what the method assumes so that the method does not have to guess. A postcondition protects the caller: it states what the caller can rely on without checking. An invariant protects the object itself. It may be broken for a moment inside an operation, for example while a seat is being moved from one booking to another, but every operation must restore it before it returns.

A useful source of constraints is the state machine. In the canonical Booking machine, the five events are `capacityChecked`, `spotOpened`, `memberCancels`, `checkIn` and `classEnds`, and there are seven states, so 35 state and event pairs exist. Only seven of those pairs have a transition, which leaves 28 with none. Every pair with no transition is a precondition waiting to be written: `checkIn` is meaningful only in Confirmed, and calling it on a Waitlisted booking is a violation, not a feature. Each guard in brackets, such as `[before class start]`, is a precondition too.

### Handling violations

The designer must also decide what the system does when a constraint is violated, because errors the system is expected to handle are part of the design. First decide who is at fault. A broken precondition is the caller's fault. A broken postcondition or invariant is the supplier's, which means a defect. Then choose one of three honest responses.

1. **Refuse the call.** The method detects that the precondition is false, changes nothing and reports why, either by raising an error or by returning a result.
2. **Tell the person and let them decide.** The screen explains the problem and offers a way forward, such as asking a member who wants to freeze a membership to cancel their upcoming bookings first.
3. **Widen the contract.** If the situation is ordinary, stop treating it as a violation. Allow the freeze to take effect after the last booked class, so that the case belongs to the postcondition instead.

Expected situations belong in the contract. A member whose membership has lapsed trying to book a class is not a surprise, so the Book a Class use case already has a flow for it, and the operation should return a result for that case instead of failing with an exception. Unexpected breaches, such as a call that skips a state, deserve a loud failure. Aborting the whole run is rarely right for a booking system, which is why refusing one call is the usual choice.

## Contracts and the Object Constraint Language

### A contract between client and supplier

A **contract** formalizes the interaction between two objects. The client (consumer) object sends a message, and the supplier (server) object runs one of its methods in response. The contract is the pair of promises: the client promises the preconditions, and the supplier promises the postconditions and keeps the invariants. The figure shows the timeline for one call.

{{svg: w10a-contract-timeline.svg | A timeline for one call from BookingService to ClassSession.addBooking. Before the call the invariant seatsTaken is at most capacity holds. At the call the precondition is checked and is the caller's duty. After the call the postcondition is checked and is the supplier's duty and the invariant holds again | A contract on a time line. The caller owes the precondition, the supplier owes the postcondition, and the invariant holds before the call and after it.}}

A subclass inherits its parent's contract, so it may accept more than the parent accepts (a weaker precondition) and may promise more (a stronger postcondition), but never the reverse. Otherwise code written against the parent would fail when it is handed the subclass.

### Writing constraints in OCL

The Object Constraint Language (OCL) is a formal language for these constraints, with four families of operators, and every constraint is attached to a model element through a `context`.

| Family | Operators | Pulse Fitness use |
|---|---|---|
| Comparison | `=` `<` `<=` `>` `>=` `<>` | `seatsTaken() <= capacity` |
| Logical | `and` `or` `not` `implies`, and `if ... then ... else ... endif` | `if membership.tier = 'Elite' then 1 else 0 endif` |
| Math | `+` `-` `*` `/` | `seatsTaken@pre() + 1` |
| Collection | `size()` `includes()` `isEmpty()` `notEmpty()` `sum()` `select()` `forAll()`, reached with an arrow | `bookings->select(status = Confirmed)->size()` |

Three details trip people up. A dot reaches an object's property and an arrow reaches an operation on a collection. A name followed by `@pre` means the value before the operation ran. And `result` names the returned value. Here are the contracts for the operation that places a Requested booking into a free seat, written the way this course writes them. They use the bare word `Confirmed` where strict OCL spells the enumeration `BookingStatus::Confirmed`, and they have not been run through an OCL tool, so check the exact syntax with a tool before you rely on it.

```
context ClassSession::addBooking(b : Booking)
pre  requested:   b.status = Requested
pre  hasRoom:     seatsTaken() < capacity
post confirmed:   b.status = Confirmed
post oneMoreSeat: seatsTaken() = seatsTaken@pre() + 1

context ClassSession
inv withinCapacity: seatsTaken() <= capacity
inv sensibleSize:   capacity > 0
```

Here `seatsTaken()` counts the bookings that are Confirmed or CheckedIn, because both occupy a seat. The precondition `hasRoom` is exactly the guard `[seats available]` on the transition from Requested to Confirmed. The class-full case, where the booking goes to Waitlisted, is deliberately a different operation. An operation whose postcondition says "either Confirmed or Waitlisted, depending on room" is hard to test and hides a decision that belongs to the caller. Naming the clauses makes failure messages readable. OCL has no built-in date type, so date comparisons assume the date type your modeling tool supplies.

The widget in the next section has a second tab, the contract builder. Pick an operation, choose clauses from a list that includes weak, over-strong and wrong ones, and see which test calls your contract admits, refuses or lets slip through.

## Reuse and creational patterns

### Reuse starts with patterns

Design patterns solve a general design problem in a particular context. They are proven designs for problems that recur on every project, whatever the language or platform. The Gang of Four catalog (Gamma, Helm, Johnson and Vlissides, 1994) describes 23 and sorts them into three families: **creational** patterns, which control how objects are created, **structural** patterns, which control how objects relate to each other, and **behavioral** patterns, which control how objects communicate. This lecture covers seven. A pattern is a named idea with a known cost, not code to paste, and the same idea can be small in a language with functions as values. Lecture 10B practices deciding when a pattern is worth its cost and when plain code wins, so treat each pattern below as vocabulary.

{{svg: w10a-pattern-families.svg | Three columns for the three pattern families. Creational: Singleton, Builder and Factory with the Pulse Fitness examples settings holder, class session wizard and membership creator. Structural: Facade and Adapter with the booking service and the payment gateway wrapper. Behavioral: Strategy and Observer with the notification channel choice and the booking status announcements | The seven patterns in this lecture by family, each tied to one Pulse Fitness problem.}}

### Singleton

A **Singleton** guarantees that a class has exactly one instance and gives everyone a way to reach it. Its structure is a private constructor and a static accessor, usually named `getInstance()`. Pulse could use it for a settings holder, `PulseSettings`, loaded once at startup with values such as the payment gateway address. Singleton is the most overused pattern, because the global accessor hides a dependency: no method signature says that it reads the settings, and tests cannot easily substitute a different copy. "One instance" also means one per running process, which is weaker than it sounds when a system runs on several servers. Often the better move is to create the object once and pass it to whoever needs it. Lecture 10B returns to this.

### Builder

A **Builder** assembles a complex object step by step and checks it at the end. Without it, a class with many optional parts gets a constructor with a long list of positional parameters that nobody can read. Pulse has a good case in the manager's schedule view: a ClassSession needs a studio, an instructor, a topic, a start time and a capacity, and perhaps a repeat rule. A `ClassSessionBuilder` offers steps such as `atStudio()`, `taughtBy()`, `startingAt()` and `withCapacity()`, and `build()` verifies the invariants before returning the session, so an invalid ClassSession can never exist. It pays off when construction happens over several screens or has many optional parts. For two or three parameters, a plain constructor is simpler.

### Factory

A **Factory** hides which concrete class or configuration is created, so callers ask for what they need and not how to build it. In Pulse, `MembershipFactory.create(tier, member, startDate)` returns a Membership already wired with the rules of Basic, Premium or Elite: class access, waitlist priority and the personal training discount. Callers never branch on tier, and an unknown tier fails loudly in one place. The GoF catalog names two variants, Factory Method and Abstract Factory, and everyday speech also calls a simple creating function a factory, so see the course textbook for how it presents them.

## Structural and behavioral patterns

### Facade and Adapter

A **Facade** offers one simple operation in front of several classes. Booking a class touches Member, Membership, ClassSession and Booking, and both the member app and the front-desk console need the same sequence. A `BookingService` facade with `requestBooking(...)` holds that sequence once, so the two front ends cannot drift apart. Watch its size: a facade that accumulates every rule becomes a god class that depends on everything. It should sequence work and leave the rules inside the domain classes.

An **Adapter** converts an interface that exists into the interface your code expects. The case packet says PBMS integrates with Pulse's existing payment gateway. The gateway has its own method names and data shapes, which are outside Pulse's control. PBMS defines the interface it wants, such as `PaymentPort.charge(memberId, amount)`, and a `GatewayAdapter` translates each call to the provider's real API. When the gateway changes or is replaced, only the adapter changes. The gateway's method names here are an assumption, since the case does not name them.

### Strategy and Observer

A **Strategy** puts interchangeable ways of doing one job behind a single interface so the choice can be made while the program runs. Suppose each member can choose email, text message or push notices (an illustrative assumption: the case packet does not specify channels). A `NotificationStrategy` interface with one class per channel lets the booking code say `strategy.send(message)` without knowing which channel is behind it, and adding a channel adds one class. Strategy pays when variants really coexist and are chosen at run time.

An **Observer** lets one object announce a change to others it does not know. When a Booking moves from Waitlisted to Confirmed, the member should be told, the front-desk console should refresh and reporting should count it. The Booking keeps a list of observers and notifies each one, so it does not name the notifier, the console or the reporting module. This is loose coupling from Lecture 8A applied to behavior. The cost is that notification order is not guaranteed and a failing observer must not undo the booking.

{{widget: pattern-cards | Two tabs. Pattern cards: flip through the seven patterns to see the problem, a small structure drawing, the Pulse Fitness example and the cost, then take the quiz that gives a Pulse problem and asks you to pick the pattern. Contract builder: pick an operation, choose preconditions, postconditions and an invariant, and watch which test calls your contract admits or refuses.}}

## Libraries, frameworks, components and optimization

### Three kinds of reusable code

Most languages ship with libraries of classes for common work such as statistics, file handling and user-interface drawing, and you can add third-party ones. A **library** is code you call: you stay in control and use what you need. A **framework** inverts that. It provides a skeleton and a flow, and your classes plug in where the framework calls them, so the framework is in charge. A web framework receiving a booking request and handing it to your `BookingService` is the usual case. A **component** is a self-contained, replaceable unit that offers its services through a published API, a set of operations you can call without seeing inside. A screen calendar widget and the payment gateway integration are both components.

| Kind | Who calls whom | Pulse Fitness illustration |
|---|---|---|
| Library | Your code calls it | A date and time library used to compute class end times |
| Framework | It calls your code | A web framework that routes a request to `BookingService.requestBooking` |
| Component | Both sides use a published API | The payment gateway, reached through the `GatewayAdapter` |

Reuse is not free. You pay in learning time, in fit (the part you need may arrive with parts you do not), and in dependence on someone else's release schedule. Week 8's build, buy or outsource decision is the same trade-off at a larger scale. Wrapping an outside component behind an adapter keeps that dependence in one place.

### Six ways to optimize a design

Optimization trades clarity or flexibility for speed or size, so do it deliberately, measure first where you can, and write down what you changed. The six reviews below come from the design checklist in the course textbook.

1. **Access paths.** If a frequent request must follow a long chain, such as Booking to ClassSession to Instructor, consider a direct association that shortens it. The price is two links that must stay consistent.
2. **Attribute placement.** For each attribute, find which methods use it and which objects call those methods. Data used almost entirely by another class may belong there, which cuts messages. Moving it also changes what each class knows, so check cohesion.
3. **Fan-out.** Count the messages each method sends. Direct fan-out counts its own, and indirect fan-out adds the messages sent by the methods it calls. A method with high indirect fan-out is slow to run and fragile to change. Illustrative numbers: if `requestBooking` sends 4 messages itself and its four helpers send 1, 2, 1 and 3, direct fan-out is 4 and indirect fan-out is 11.
4. **Execution order.** In methods that run often, reorder independent steps so cheap tests come first. Check that membership status, which is in memory, before counting seats, which may need storage. Reordering is safe only when the steps are independent.
5. **Derived attributes.** Do not recompute a value that is costly and stable between changes. Store it, and recompute only when its inputs change. In analysis, a stored `bookedCount` was a defect (the class fixer widget in Week 6). In design it can be a deliberate cache, provided an invariant says it equals the real count and every operation that changes bookings updates it.
6. **One-to-one associations.** If each object of class A always has exactly one B and each B belongs to exactly one A, consider merging them, because the link then costs a lookup for no gain. A `NotificationPreference` held one-to-one by Member might simply become attributes of Member, unless it grows rules of its own.

## Method specification

### From models to a document for the programmer

A **method specification** describes how to implement one method. The deck-based form has four parts, and each is lifted from a model you already built.

| Part | What it records | Source model |
|---|---|---|
| General information | Method name, class, visibility, parameters with types, return type, the use case it serves | Class diagram, use case |
| Events | What triggers the method: nearly always something a person does, such as tapping Book, or a message from another object | Use case flows, screens, state machine events |
| Message passing | The messages the method receives and sends, with arguments and returns, in order | Sequence diagram |
| Algorithm | The steps, decisions and loops, in numbered structured English | Activity diagram, state machine guards |

Write the preconditions, postconditions and error responses next to these four parts, so the programmer, the tester and the reviewer all read one page. Lecture 10B extends the form to seven parts and works through more of them. The rule that makes this efficient is that you almost never invent content: each message must appear on the sequence diagram, each step on the activity diagram and each guard on the state machine. A line you cannot find in a model is either an error or evidence that a model is missing something.

## Pulse Fitness worked example

This Pulse Fitness example specifies the operation that members use most: requesting a booking. It builds on the Book a Class use case, its activity diagram and its sequence diagram from Lecture 7A.

**Pass 1, sufficiency.** The trace of the use case found that BookingService must be added to the design as the facade, ClassSession needs `seatsTaken()`, the freeze rule needs one owner, and the use case lacks any overlap check even though the case packet says members double-book. That last gap is logged for the sponsor, and until it is answered ClassSession needs no end time for this operation.

**Passes 2 and 3, visibility and signatures.**

| Member | Specification | Reason |
|---|---|---|
| `Booking.status` | `- status : BookingStatus` | Only Booking's own operations change it |
| `Booking.confirm()` | `+ confirm() : void` | Called by the service when seats are available |
| `ClassSession.capacity` | `- capacity : Integer` | Read through operations |
| `ClassSession.seatsTaken()` | `+ seatsTaken() : Integer` | The query the invariant uses |
| `ClassSession.addBooking(b)` | `+ addBooking(b : Booking) : void` | Contract above |
| `BookingService.requestBooking` | `+ requestBooking(memberId : String, sessionId : String, requestedAt : DateTime) : BookingOutcome` | The facade entry point |

**Pass 4, constraints.** The facade's own contract returns a result for each expected outcome, because the use case defines all three.

```
context BookingService::requestBooking(memberId : String, sessionId : String, requestedAt : DateTime) : BookingOutcome
pre  known:        memberExists(memberId) and sessionExists(sessionId)
post lapsed:       result.kind = MembershipNotActive implies bookingCountFor(memberId, sessionId) = 0
post confirmed:    result.kind = Confirmed implies bookingStatusOf(result.bookingId) = Confirmed
post waitlisted:   result.kind = Waitlisted implies bookingStatusOf(result.bookingId) = Waitlisted
post seatsKept:    seatsTaken(sessionId) <= capacityOf(sessionId)
```

Helper queries such as `memberExists` are shorthand for lookups the design would define. An inactive membership is a normal outcome (alternate flow 2a) and not an exception. A full class is also normal (3a), which is where the Join Waitlist extension attaches. Unknown identifiers are a real violation of the precondition, so they are refused.

**The patterns used.** BookingService is a Facade, so the member app and the front-desk console share one sequence. Confirmation and waitlist notices go out through Observer, so the booking does not name its notifier. The channel is chosen by Strategy if members really can pick one.

**The four-part specification.**

| Part | `BookingService.requestBooking` |
|---|---|
| General information | `+ requestBooking(...)` on BookingService, described above. Serves Book a Class. Returns `BookingOutcome` with a kind, and a booking identifier when one exists. |
| Events | The member selects a session and taps Book (a person's action). The Booking machine then receives `capacityChecked`. |
| Message passing | Received: `requestBooking` from the member app. Sent, in order: the membership check to Membership; `create` for a Booking; `checkCapacity()` to ClassSession; then `confirm()` to the booking and `addBooking(b)` to the session, or `waitlist()` to the booking; then the notices. |
| Algorithm | 1. If the member or session is unknown, refuse. 2. If the membership is not Active, return MembershipNotActive and create nothing. 3. Create the booking in Requested. 4. If seats are available, confirm it, add it to the session and return Confirmed. 5. Otherwise waitlist it and return Waitlisted. 6. Announce the status change. |

Cross-check against the models. The only transitions used are Requested to Confirmed and Requested to Waitlisted on `capacityChecked`, both of which exist, so no state or transition was added. The sequence diagram sends the same messages in the same order. The activity diagram has the same two decisions. The one finding to log is the missing overlap check.

## Common mistakes

- Adding detail before checking sufficiency. A beautifully specified method on a class that should not exist, or a missing query that the contract needs, wastes the specification. Trace one use case through the classes first.
- Making everything public, or storing a status as a String. Without a gate and a type, no rule can be enforced in one place and a typo becomes a valid state.
- Writing a precondition and then handling the violation silently inside the method, such as quietly clamping a bad value. A silent repair hides the caller's defect and makes behavior depend on luck. Refuse the call, tell the person or widen the contract, and say which.
- Choosing a pattern first and looking for a problem afterward. Name the problem, the structure and the cost, and accept plain code when no recurring problem exists.
- Optimizing by habit. Each of the six reviews trades clarity or flexibility for speed, and a stored derived value that nothing keeps correct is simply a defect.

## Check yourself

{{check
q: Which pair of operations can sit side by side in one Java class because their signatures differ?
a: renew() : void and renew() : Boolean
a: renew(tier : String) and renew(plan : String)
a: renew() and renew(tier : String) | correct
a: renew(tier : String) : void and renew(tier : String) : Boolean
why: A signature is the name plus the parameter list. Differing only by return type or only by a parameter's name does not make a new signature, but adding a String parameter does.
}}

{{check
q: ClassSession.addBooking has the precondition that the session has a free seat. A caller invokes it on a full session. Who is at fault, and what is the right response?
a: The caller is at fault, and the method should refuse the call without changing anything | correct
a: The method is at fault, because it should have made room
a: The invariant is at fault, because it allowed a full session
a: Nobody is at fault, because the method should add the booking anyway
why: A broken precondition is the caller's responsibility. The supplier refuses the call and leaves its state unchanged, so the invariant on seats taken still holds.
}}

{{check
q: Which statement is an invariant of ClassSession?
a: The booking passed in has status Requested
a: The booking has status Confirmed after the call
a: Seats taken is one more after the call than before it
a: Seats taken never exceeds capacity whenever no operation is running | correct
why: An invariant describes the object's state at rest, before and after every call. The other three are a precondition and two postconditions, each tied to a single call.
}}

{{check
q: Pulse wants PBMS to call a payment gateway whose method names and data shapes it does not control, and to replace the gateway later without touching booking code. Which pattern fits?
a: Singleton
a: Observer
a: Builder
a: Adapter | correct
why: An Adapter converts an existing interface into the one the client expects, so only the adapter changes when the gateway does. The others solve creation or notification problems.
}}

{{check
q: A team stores seatsTaken as a derived attribute so session lists load faster. What must the design add to keep it trustworthy?
a: A rule that every operation changing bookings updates it, stated as an invariant that it equals the count | correct
a: A public setter so any class can correct it
a: Nothing, because derived values are always correct
a: A second stored copy for safety
why: A cached value can drift from the truth. An invariant that it equals the real count, enforced by every operation that changes bookings, makes the optimization safe.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 2 students.

**Scenario.** Pulse trainers want clients to book personal training without clashing with class bookings. Use the Schedule a Personal Training Session use case and the classes Member, PersonalTrainer and PersonalTrainingSession from the Assignment 4 key. Do not reuse the booking examples from this lecture.

**Steps**

1. (0 to 7 minutes) Trace the use case through the three classes. List at least three findings: something missing, something extra or something too vague (look at what the model knows about a session's length and status).
2. (7 to 13 minutes) Choose visibility and write full signatures for `PersonalTrainingSession.confirm()` and for one new query you need. Give one example of an overload that would be reasonable.
3. (13 to 20 minutes) For `PersonalTrainer.bookSession`, write two preconditions, two postconditions and one invariant in OCL style. For one precondition, state who is at fault and choose a response: refuse, tell the person or widen the contract.
4. (20 to 27 minutes) Choose one pattern from each family (creational, structural, behavioral) for a Pulse problem of your own and fill a three-row table: problem, pattern, one cost. If a family has no honest fit, say so and explain.
5. (27 to 30 minutes) Swap pages with another team and write one question about their contract.

**Deliverable:** One page per team with the findings list, the signatures, the contract with the violation policy, the pattern table and the other team's question.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Findings are real gaps traced to the use case, signatures are complete, each constraint is the right kind and fault is assigned correctly | 10 |
| Pulse Fitness fit | Uses the actual classes, avoids this lecture's examples, and ties constraints to case rules or marks them as assumptions | 8 |
| Clarity | Clauses are named and readable, patterns come with a problem and a cost, the page can be followed without help | 7 |

## Summary

Class and method design turns analysis models into specifications a programmer can code from and a tester can check. Four passes add the detail: check that the classes are necessary and sufficient, set visibility, write signatures and design constraints. Preconditions, postconditions and invariants form a contract in which the caller owes the first, the supplier owes the second and every operation preserves the third, and a violation is answered by refusing the call, telling the person or widening the contract. OCL writes those constraints precisely. Seven GoF patterns offer vocabulary for recurring problems: Singleton, Builder and Factory for creation, Facade and Adapter for structure, and Strategy and Observer for behavior. Libraries, frameworks and components give further reuse at a price, and six optimization reviews trade clarity for speed. A method specification gathers general information, events, messages and an algorithm from the models you already have, and it exposes gaps in those models. The next lecture, 10B, is a workshop that applies patterns and writes full method specifications for Pulse Fitness.

## What's next

Lecture 10B is a workshop. You will decide, for new Pulse Fitness problems, whether a pattern earns its place or plain code wins, write the code beside the UML, and write a full method specification with contracts for booking operations. Bring your contract for `addBooking` and the findings from this lecture's activity, because the workshop builds on both. Assignment 5 asks you to apply patterns to scenarios of your own, so start noticing good candidates in the case packet now.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, Chapter 8: the specification passes, design patterns, contracts, optimization and the method specification. Check the form of the method specification in your edition.
- Gamma, Helm, Johnson and Vlissides (1994), *Design Patterns*: the Gang of Four catalog of 23 patterns, including the seven used here.
- Meyer (1992), "Applying Design by Contract," *IEEE Computer*: preconditions, postconditions and invariants as a contract between caller and supplier.
- Warmer and Kleppe, *The Object Constraint Language*, and the Object Management Group's OCL specification: the reference for the constraint syntax.
- Pulse Fitness Case Packet v1.0, the Assignment 3 and Assignment 4 solution keys, and Lectures 6B, 7A, 7B and 8A: the use cases, class model, state machines and coupling ideas this lecture builds on.
