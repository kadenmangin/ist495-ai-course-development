---
week: 10
lecture: a
title: Class and method design: specifications, patterns, contracts
status: deck-based
minutes: 60
objectives: CO-8, CO-5, CO-6
---

## Overview

Class and method design is the last modeling step before programmers start writing code. It takes the class model from analysis and adds enough detail that two developers reading it would build the same thing. We begin with levels of abstraction, then add four kinds of specification: checking that the classes are necessary and sufficient, setting visibility, fixing every method signature, and stating constraints. Next comes reuse, through seven design patterns (Singleton, Builder, Factory, Facade, Adapter, Strategy and Observer) and through libraries, frameworks and components. We then look at six ways to optimize a design, and at why you should hold back until you have evidence. The last two topics are contracts written in the Object Constraint Language (OCL) and the method specification, which turns a sequence diagram and an activity diagram into instructions for a programmer. Every example comes from the Pulse Booking and Membership System (PBMS), and Lecture 10B is a workshop in which you apply all of it.

## Why it matters

A class diagram says that Booking has a `cancel` operation, and nothing more. It does not say who may call it, what must be true when they do, what the caller can rely on afterward, or what happens when the rules are broken. Programmers fill those gaps by guessing, and two programmers guess differently, so the member app and the front-desk console end up treating the same booking in different ways. A systems analyst who writes the specifications closes that gap on paper, where a correction costs a conversation instead of a release. Pattern vocabulary matters for a related reason: when a designer says "put a facade in front of booking," a whole team understands the structure, its purpose and its price. And the habit of asking "is this optimization justified?" protects a project with a fixed deadline and a fixed budget from spending effort on speed that nobody needs.

## Learning objectives

- Review a class model for necessary and sufficient classes, attributes and methods, then finalize visibility and the signature of each method. (CO-5)
- Write preconditions, postconditions and invariants for an operation in plain language and in basic Object Constraint Language, and choose how a violation is handled. (CO-8)
- Choose among Singleton, Builder, Factory, Facade, Adapter, Strategy and Observer from a problem description, and state the structure and one trade-off of each. (CO-8)
- Distinguish a library, a framework and a component, and apply six design optimization checks without optimizing too early. (CO-8)
- Write a method specification from a sequence diagram and an activity diagram, covering general information, events, message passing and the algorithm. (CO-6)

## Key terms

- **Signature**: The name of a method plus its parameter list, meaning the number of parameters, their order and their types.
- **Visibility**: The rule for which other code may use an attribute or method: private, protected, public (and package in some languages).
- **Precondition**: A condition that must be true when a method is called; the caller's obligation.
- **Postcondition**: A condition that the method guarantees is true when it finishes, provided the precondition held; the supplier's obligation.
- **Invariant**: A condition about an object's state that must be true whenever no operation on it is running, before and after every call.
- **Contract**: The set of preconditions, postconditions and invariants that formalizes what a client and a supplier owe each other.
- **Object Constraint Language (OCL)**: A formal, side-effect-free language, part of the Unified Modeling Language (UML) family, for writing constraints on model elements.
- **Design pattern**: A named, reusable solution to a general design problem in a context, described by its problem, structure and consequences.
- **Framework**: A reusable skeleton of classes that runs the application and calls your code at defined points, unlike a library, which your code calls.
- **Component and API**: A self-contained, replaceable unit of software used through an application programming interface (API), the set of operations it offers.
- **Fan-out**: The number of messages a method sends, directly, and indirectly through the methods it calls.
- **Method specification**: A written description of one method that a programmer can implement: general information, events, message passing and algorithm.

## Levels of abstraction and the first three specifications

### Levels of abstraction

An object-oriented system can be described at several levels, and each level answers a different question. The system is the whole. It divides into packages, the groups of related classes that Lecture 8A called partitions and layers. Packages hold classes, and a class describes the objects that will exist at run time. Inside a class sit its attributes, which hold data, and its methods, which hold behavior. A library is a package that somebody else wrote and you reuse. Design effort moves down this ladder. Lecture 8A worked at the package level (which classes belong together, which layers depend on which). This lecture works at the two lowest levels: what exactly each class, attribute and method must look like, and what each one promises. UML has notation for all of it, and you already use some in the class diagrams from Week 6.

### Pass 1: are the classes necessary and sufficient?

The first specification pass is a review, and it asks two questions in opposite directions. *Necessary*: does every class, attribute and method exist because some use case step, message or requirement needs it? *Sufficient*: does every use case step, message and event have a home in the model? You met the same two directions in Lecture 6B and in the balancing checks of Lecture 8A. Here you apply them at the finest grain, class by class.

| Question | A defect looks like | Pulse Fitness illustration |
|---|---|---|
| Does each attribute have a user? | An attribute no method reads or writes and no report needs | A draft that adds `Member.favoriteInstructor` when no use case uses it (a hypothetical addition) |
| Does each method have a caller? | An operation that no sequence diagram message or use case step ever invokes | A hypothetical `Studio.closeForHoliday()` that no scenario calls |
| Does each rule have the data it needs? | A guard or event that mentions a fact the class does not store | The Booking state machine says check-in is allowed "before class end," but ClassSession stores only `startTime`, so it needs an end time or a duration |
| Is each fact in the right class? | An attribute that belongs to a different class | `capacity` belongs to ClassSession, not to each Booking |
| Does each method receive only what it needs? | Parameters that the method never uses | `cancel(requestedAt, member, session)` when the booking already knows its member and session |

Every row ends in a decision, not a feeling: add, remove, move, or keep with a stated reason. The goal is a model that is not larger than the problem. Extra attributes get implemented, tested, stored and migrated, so each one has a running cost.

### Pass 2: visibility

Visibility decides which other code may touch an attribute or call a method. UML marks it with a symbol in front of each member: plus for public, minus for private, number sign for protected, and tilde for package. The meanings differ across languages, which is why the design records the intent and the programmer maps it.

| Language | What it offers |
|---|---|
| Java | private (the class only), package-private by default, protected (subclasses and the same package), public |
| C++ | private, protected (subclasses and declared friends), public |
| C# | private, protected, internal (the same assembly), public, and combinations |
| Python | No enforcement; a leading underscore means "internal, please do not touch," and a double underscore mangles the name |

Notice that protected is not identical everywhere. In Java it also opens the member to every class in the same package, so "visible only to subclasses" is the C++ and C# meaning, not a universal one. A good default is the least visibility that works: attributes private, and operations public only when they are part of the contract that other classes may rely on. In Pulse Fitness, `Booking.status` is private so that nothing outside the class can skip the state machine; `confirm()`, `waitlist()`, `cancel()` and `checkIn()` are public because they are the legal ways to change it; `StaffMember.contactInfo` could be protected so that Instructor and PersonalTrainer can use it; and a helper that recomputes seat counts is private. A caution: making every attribute private and then adding a public getter and setter for each one is public visibility in disguise. Prefer operations that mean something in the business, such as `confirm()`, over `setStatus()`.

### Pass 3: method signatures

A method's **signature** is its name plus its parameter list: how many parameters, in what order, and of what types. In Java and C++, parameter names and the return type are not part of the signature that the compiler uses to tell methods apart. UML still writes both, in the form `name(parameter : Type, ...) : ReturnType`, because a human reader needs them.

Two methods in one class may share a name if their signatures differ. That is **overloading**. `cancel(requestedAt : DateTime)` and `cancel(requestedAt : DateTime, reason : String)` can coexist, since the parameter lists differ. Overloading is different from overriding, where a subclass redefines a method with the same signature, and different from two unrelated classes using the same name. Use overloading when the versions do the same conceptual job. Python does not overload by signature, so the same intent is written with a default value.

Signature design is also dependency design. A method with five positional parameters of similar types, such as `book(String, String, String, Integer, Integer)`, is a trap, because swapping two arguments compiles and misbehaves. That is the connascence of position from Lecture 8A. Fewer parameters, distinct types, or a builder repair it.

{{svg: w10a-class-specified.svg | UML class Booking with three private typed attributes and four public operations, numbered callouts for visibility and for the signature of cancel, and a note holding an OCL precondition and postcondition for cancel and an invariant for ClassSession | One class after the first three specification passes and the first constraints. Callouts 1 to 3 show visibility and signature; callout 4 is the constraint note.}}

## Constraints: preconditions, postconditions and invariants

### Three kinds of constraint

The fourth specification pass records the rules an object must keep. There are three kinds, and the difference is about timing.

- A **precondition** must be true when a method is called. It restricts what callers may do. `Booking.cancel` requires that the booking is Waitlisted, or Confirmed with the class not yet started. That is the same pair of guards as the Booking state machine, written as a condition.
- A **postcondition** is what the method guarantees when it returns, assuming its precondition held. After `cancel`, the status is Cancelled, and if the booking had been Confirmed, the class has one more free seat.
- An **invariant** is a condition about an object that holds whenever no operation on it is mid-flight: before every call and after every return. For ClassSession, the number of Confirmed and CheckedIn bookings never exceeds the capacity. Invariants may be briefly false inside a method while it works, but never when it finishes.

A constraint is also a way to catch the missing attributes from Pass 1. If you cannot write the postcondition because the data does not exist, the model is not sufficient yet.

### Who is responsible

Think of each call as a contract between a client (the caller) and a supplier (the object whose method runs). The precondition is the client's obligation and the supplier's protection: if the client breaks it, the supplier owes nothing. The postcondition is the supplier's obligation and the client's protection. The invariant is the class's promise to itself. This idea, called design by contract, comes from Bertrand Meyer's work. It makes blame precise. A failed precondition is a bug in the caller or bad input from a person. A failed postcondition is a bug in the supplier. A failed invariant is a bug in the class. A subclass that overrides a method must keep the parent's contract, so it may accept more than the parent did (a weaker precondition) and promise at least as much (an equal or stronger postcondition).

{{svg: w10a-contract.svg | A client MemberApp calls cancel on a supplier Booking, and three cards beneath describe the precondition owed by the caller, the postcondition owed by the supplier and the invariant owed by the class, each with a Pulse Fitness wording and what a violation means | A contract in three parts. Each part names who owes it, and a violation points at a different party.}}

### Handling a violation

The designer must also decide what the system does when a constraint fails, because that is part of the specification. Three honest options exist.

1. **Refuse the call.** The method stops, raises an error or returns a failure, and leaves the object exactly as it was. This is right when the caller is another part of the program, because it exposes the bug near its source.
2. **Tell the person and let them fix it.** Input from people is often wrong, and that is normal, not exceptional. The screen checks the condition at the boundary, explains it ("this class has already started"), and offers another choice. The human-computer interaction (HCI) work of Week 12 builds on this.
3. **Recover by a documented rule.** The contract is widened so that the situation is no longer a violation. Booking a full class is the example: instead of failing, `requestBooking` puts the member on the waitlist, and the postcondition says "Confirmed or Waitlisted."

What you should not do is carry on silently as though the constraint held, because the next failure appears far from its cause. Choose by asking whether the situation is expected. A full class is expected, so it belongs in the contract. A cancellation after class start is a predictable user error, so the screen explains it. A class with 21 confirmed seats out of 20 is a defect, so the system should fail loudly and log it.

## Design patterns: the creational three

### What a pattern is

A **design pattern** is a reusable solution to a general design problem in a context. It is not a library you import or code you copy. It is a named description of a problem, a structure of collaborating classes that solves it, and the consequences of choosing it. The best-known catalog is the 1994 book *Design Patterns* by Gamma, Helm, Johnson and Vlissides, nicknamed the Gang of Four book, with twenty-three patterns sorted into three families:

- **Creational** patterns are about how objects get made. Today: Singleton, Builder and Factory.
- **Structural** patterns are about how classes and objects are put together. Today: Facade and Adapter.
- **Behavioral** patterns are about how objects communicate and share work. Today: Strategy and Observer.

Each pattern below follows the same format: the problem, the structure, a Pulse Fitness example and the trade-offs. Patterns have costs, so the trade-offs are not optional reading. A pattern applied to a problem you do not have is just extra code.

### Singleton

*Problem.* Exactly one object of a class must exist, and every part of the system has to reach that same object.

*Structure.* The class has a private constructor, so nobody can write `new`. It keeps its one instance in a private static attribute and hands it out through a public static `getInstance()` operation. In UML, static members are underlined.

*Pulse example.* An `AppSettings` object holds the payment gateway address and the timeouts, loaded once at startup. Every module calls `AppSettings.getInstance()` and sees the same values, so there is no second copy that could drift out of step.

*Trade-offs.* Singleton is the most overused pattern, because it is the easiest to misuse. It creates a hidden global: callers depend on it without saying so, which is the "common" coupling from Lecture 8A. Tests have trouble swapping in a fake, and in a multithreaded program two threads can race to create the instance. If the only requirement is "one copy," the better design is often to create the object once at startup and pass it to the classes that need it. Use a singleton only when the single instance is a real rule of the problem.

### Builder

*Problem.* An object has many parts or optional settings, and a constructor with a long parameter list invites mistakes.

*Structure.* A builder class collects the parts through named steps and finishes with `build()`, which creates the product. The Gang of Four form adds a director and a builder interface so that different builders can produce different products. The common modern form, drawn here, is a fluent builder in which each setter returns the builder so calls chain.

*Pulse example.* A studio manager schedules a class. Studio, topic and start time are required; instructor, capacity and a repeat pattern are optional. `ClassSessionBuilder` collects them, applies defaults such as the average capacity of twenty from the case packet, and its `build()` refuses a capacity of zero. The object is therefore created only in a valid state, which makes the builder a natural place to enforce an invariant.

*Trade-offs.* Construction becomes readable and null arguments disappear. The cost is an extra class that mirrors the product. For an object with two or three simple fields, a plain constructor is better.

### Factory

*Problem.* Callers should not decide which concrete class or configuration to create, and that decision keeps changing.

*Structure.* A factory has a creation operation, often static, that returns the product. Callers depend on the product type and never name the concrete class. The Gang of Four catalog has two formal variants, Factory Method (a subclass decides what to create) and Abstract Factory (a family of related products). The form used in practice and in this lecture is the simple factory, a single class with a `create` operation.

*Pulse example.* Pulse sells Basic, Premium and Elite tiers, and the tiers differ in which classes a member may book and whether the waitlist gives priority. If the sign-up screen, the data import from ClassSpot and the upgrade flow each contain their own if-else on the tier code, a change to Elite means three edits and one missed edit. `MembershipFactory.create(tier, member)` returns a Membership with the right tier rules attached, and the three callers each make one call. Because a member can change tier, the factory attaches the rules to a Membership rather than making a different class per tier, since an existing object cannot change its class.

*Trade-offs.* Creation logic lives in one place, callers depend only on the result type, and a new tier changes one file. The cost is one more class between caller and product, and a simple factory can grow a long if-else chain if nobody splits it. Builder and Factory are different tools: a builder assembles one object from many optional parts in several steps, and a factory makes one choice among kinds in a single call.

{{svg: w10a-patterns-creational.svg | Three UML sketches. Singleton: SettingsScreen depends on AppSettings, which has a private static instance, a private constructor and a static getInstance. Builder: ScheduleScreen depends on ClassSessionBuilder, which has setters and build and creates a ClassSession. Factory: SignUpScreen depends on MembershipFactory, whose static create operation creates a Membership with TierRules | The creational patterns for Pulse Fitness. Underlined members are static; the dashed arrows are dependencies.}}

## Structural and behavioral patterns

### Facade

*Problem.* A group of collaborating classes is hard to use correctly, and many callers repeat the same sequence of calls.

*Structure.* A facade class offers a few simple operations and calls the classes behind it. Callers depend on the facade only. The dependency arrows run from the facade to the subsystem classes.

*Pulse example.* Booking a class involves checking the membership, checking capacity, creating the booking, confirming or waitlisting it, and sending a message, in that order. `BookingFacade.bookClass(member, session)` does the whole sequence, so the member app and the front-desk console each make one call. The `BookingService` of Lecture 8A plays this role.

*Trade-offs.* Each caller has fewer dependencies, and the classes behind the facade can change. But a facade can swell into a god class that does everything, which destroys cohesion. It also hides the subsystem without preventing direct access, so discipline is still needed.

### Adapter

*Problem.* Code you want to reuse has the wrong interface for the code that needs to call it.

*Structure.* The client depends on an interface it likes, here `PaymentPort`. The adapter implements that interface (a hollow-triangle realization arrow) and holds the incompatible class, the adaptee. When called, it translates and delegates.

*Pulse example.* The case packet says Pulse keeps its existing payment gateway and that PBMS integrates with it. Billing code wants `charge(member, money)`, while the vendor's software development kit (SDK) wants `createCharge(cents, token)`. `PaymentGatewayAdapter` converts money to cents, finds the card token and maps the vendor's error codes into the errors the domain understands. If Pulse changes gateway, only the adapter changes, and tests can use a fake `PaymentPort`.

*Trade-offs.* Vendor types stay out of the problem domain, which is the physical architecture layer of Lecture 8A doing its job. The cost is another layer and mapping code. Differences that do not map neatly, such as timeouts and partial failures, still need decisions. Adapter and Facade are easy to confuse: an adapter makes one interface fit another, while a facade offers a simpler front to many classes.

{{svg: w10a-patterns-structural.svg | Two UML sketches. Adapter: BillingService uses the PaymentPort interface, PaymentGatewayAdapter realizes it and uses GatewaySdk, whose createCharge takes cents and a token. Facade: MemberApp and FrontDeskConsole use BookingFacade, which depends on Membership, ClassSession, Booking and NotificationGateway | The structural patterns for Pulse Fitness. The adapter converts one interface; the facade simplifies many.}}

### Strategy

*Problem.* A behavior has several interchangeable versions, and the choice must be made at run time without conditional code in the caller.

*Structure.* An interface declares the operation, here `NotificationStrategy.send`. Each version is a class that implements it. The context class, here `Notifier`, holds a reference to the interface and calls it.

*Pulse example.* Members choose email, SMS (short message service) or push messages for reminders. `Notifier` holds a `NotificationStrategy` chosen from the member's preference. A chat channel next year is a new class and no change to the reminder code. The waitlist promotion order is another candidate: if studio managers want to try different orders each season, each order becomes a strategy.

*Trade-offs.* The design stays open to new variants, each variant can be tested alone, and long if-else chains disappear. The cost is more classes, and somebody, often a factory, must still pick the strategy. For two stable variants, a plain if statement is simpler and clearer. Strategy is not Observer: a strategy is one chosen worker, while observers are many listeners.

### Observer

*Problem.* When one object changes, several others must react, and the changing object should not know who they are.

*Structure.* The subject keeps a list of observers and offers `attach` and `detach`. Observers implement an interface with one operation, here `onChange`. When the subject's state changes it calls `onChange` on every observer in its list, passing an event object that describes the change. In the diagram the subject points to the interface with multiplicity 0..*.

*Pulse example.* When a Booking changes status, three things must happen: `MemberNotifier` sends the member a message, `RosterView` refreshes the front-desk list, and `FillRateCounter` updates the utilization figure that corporate reads. Without the pattern, `Booking` would call all three directly, and its efferent coupling from Lecture 8A would rise by three. With it, Booking depends on one interface. Adding a fourth observer, such as an equipment dashboard, edits no existing class.

*Trade-offs.* The subject depends only on the interface, and observers come and go freely. The costs are real. The order of updates is not guaranteed, a slow observer slows a subject that notifies synchronously, a forgotten `detach` leaks memory, and a chain of observers that trigger more changes is hard to trace in a debugger.

{{svg: w10a-patterns-behavioral.svg | Two UML sketches. Strategy: Notifier holds a NotificationStrategy interface with a send operation, realized by EmailNotification, SmsNotification and PushNotification. Observer: Booking has attach, detach and a status, and points with multiplicity 0..* to the BookingObserver interface, realized by MemberNotifier, RosterView and FillRateCounter | The behavioral patterns for Pulse Fitness. In both, the caller depends on an interface, never on a concrete class.}}

### Choosing a pattern

Start from the problem sentence, not the pattern name. These are the tell-tale phrases.

| If the problem says... | Think about | And watch out for |
|---|---|---|
| "exactly one, reachable from everywhere" | Singleton | A hidden global; passing the object in may be better |
| "many optional parts, long constructor" | Builder | Overkill for a small object |
| "callers keep deciding which kind to create" | Factory | A growing if-else chain |
| "everyone repeats the same sequence of calls" | Facade | A god class |
| "the interface does not match the one we use" | Adapter | Hiding differences that need real decisions |
| "several interchangeable ways to do one job" | Strategy | Needless classes for two stable variants |
| "when X changes, many things must react" | Observer | Order, cascades and leaks |

A fair answer to a design problem is sometimes "no pattern." A stateless helper does not need a singleton, and a late-fee rule with one version does not need a strategy. Use the widget to practice. Its pattern cards show the problem, UML structure, Pulse example and trade-offs for each of the seven patterns, and its "which pattern fits?" mode gives you ten Pulse Fitness problems to match, including two where the right answer is no pattern. The same widget holds the contract builder that you will use after the section on contracts.

{{widget: pattern-cards | Open a pattern card for each pattern, then switch to Which pattern fits? to match ten Pulse Fitness problems to patterns (two need no pattern). The Contract builder tab, used after the contracts section, lets you sort clauses into preconditions, postconditions and invariants for three operations and then call each operation to see who broke the contract.}}

## Libraries, frameworks and components, and optimizing the design

### Reuse beyond patterns

A pattern reuses a design idea. Software can also be reused as working code, and three kinds of reusable code differ in who is in charge.

| Kind | What it is | Who calls whom | Pulse Fitness example |
|---|---|---|---|
| Library | A collection of ready-made classes and functions for a job such as date handling, money, file management or statistics | Your code calls the library | A date-time library in the foundation layer so that Pulse does not write its own calendar arithmetic |
| Framework | A skeleton that provides the structure of an application and calls your code at defined points | The framework calls your code | A web application framework that receives requests and calls your booking logic |
| Component | A self-contained, encapsulated unit that can be plugged into a system and used only through its interface | You call its API | The payment gateway's SDK, or a calendar widget on the schedule screen |

The idea that a framework calls you is called inversion of control, and it is the quickest way to tell a framework from a library. A component's **API** is its contract: the set of operations you may call, with what each requires and promises. That means everything about contracts in this lecture applies to the API of every library and component you adopt. When a vendor changes an API, your contract changes.

Reuse is valuable, since it saves effort and often brings code more tested than yours would be. It also adds an efferent dependency, a learning cost, license terms, a stream of security updates, and the risk of lock-in. The defense is one you have already seen: put the vendor's interface behind your own, as the payment adapter does, so that the dependency sits in one class.

### Optimizing the design

Optimization here means improving the design for speed or simplicity of operation, usually by trading away some structure. Six checks come up.

| Check | The question | Typical move | What it costs |
|---|---|---|---|
| Access paths | Does a frequent message travel a long way through several objects to reach its target? | Add a direct association or shortcut | A redundant link that must be kept consistent |
| Attributes | Which methods use this attribute, and which objects call those methods? | Move the attribute or method next to its main user | May break the class's focus if done blindly |
| Fan-out | How many messages does this method send, directly and through the methods it calls? | Delegate, introduce a facade, or publish an event instead of calling each listener | A new indirection |
| Execution order | In a heavily used method, can cheap tests run before expensive ones? | Reorder the statements | Readability, if the order hides the intent |
| Derived attributes | Is the same value recomputed again and again? | Store it, keep it up to date, and mark it with a slash | Stale values if updates are missed |
| One-to-one associations | Do two classes always exist together and always get used together? | Merge them into one class | A larger class with weaker cohesion if they are not really one thing |

Several of these deserve a Pulse Fitness reading. *Fan-out* of a method is the number of messages it sends. The draft `requestBooking` of Lecture 7A sends six on the confirm path: `isActive`, create, `checkCapacity`, `confirm`, `addBooking` and `notifyConfirmed`. If three observers are attached to Booking, `confirm` adds three more messages that the caller never sees, which is why you count indirect fan-out too. *Derived attribute*: ClassSession could store `/seatsTaken : Integer`, drawn with a leading slash, and update it on every confirm and cancel, rather than counting bookings each time. The stored value then needs an invariant, `seatsTaken = bookings->select(...)->size()`, so that a missed update is a detectable defect. *Execution order*: in `checkIn`, test the cheap local conditions (status is Confirmed, class is today) before the step that reads from storage. *One-to-one*: if every Booking had exactly one `CheckInRecord` that could not exist without it, and was always read together with it, merging the record's fields into Booking would remove a message. That applies only to a true one-to-one. If the second object is optional (0..1), merging leaves empty fields.

The restraint matters as much as the checks. Every optimization above buys speed by adding redundancy, coupling or complexity. Do them only for a path that is measured to be slow and that people notice. The case packet gives the scale: about 180 check-ins per studio on a weekday and 250 on a weekend. As an extreme and purely illustrative case, if a whole weekday's check-ins arrived within one hour, that is one request every twenty seconds. A well-designed method will not strain at that rate, and the front-desk delay that members actually feel comes from weak Wi-Fi and from people, not from method call counts. Good design first, measured optimization second.

## Contracts and OCL

A contract formalizes what a client object may count on from a supplier object, in three kinds of statement: preconditions, postconditions and invariants. English is fine for a first draft, but English leaves room for doubt. The **Object Constraint Language** removes it. OCL is part of the UML family and was standardized by the Object Management Group. It is declarative, so an expression says what holds without saying how to compute it, and expressions never change the model.

### The skeleton

Every constraint hangs on a context, the class or operation it describes, and has a keyword. Inside an expression, `self` is the object, `result` is the returned value, and a name followed by `@pre` means the value before the operation ran.

```
context Booking::cancel(requestedAt : DateTime)
pre:  status = Waitlisted or (status = Confirmed and session.startTime > requestedAt)
post: status = Cancelled
post: status@pre = Confirmed implies session.seatsTaken() = session.seatsTaken@pre() - 1

context ClassSession
inv:  bookings->select(b | b.status = Confirmed or b.status = CheckedIn)->size() <= capacity
```

To keep lines short, the examples write `Confirmed` where strict OCL writes `BookingStatus::Confirmed`. Notice that `cancel` takes the request time as a parameter. OCL has no built-in clock, and a method that reads the system clock hides a dependency, so passing the time in makes the contract testable.

### The four families of operator

| Family | Operators | A Pulse Fitness use |
|---|---|---|
| Comparison | `=`  `<>`  `<`  `<=`  `>`  `>=` | `capacity > 0`. Equality is a single `=`, and not-equal is `<>` |
| Logical | `and`  `or`  `not`  `xor`  `implies`  `if ... then ... else ... endif` | `status = Confirmed implies session.seatsTaken() > 0` |
| Arithmetic | `+`  `-`  `*`  `/` | `balanceOwed * 0.01` |
| Collection | `size()`  `isEmpty()`  `includes()`  `sum()`  `select()`  `forAll()`, applied with an arrow `->` | `charges->collect(amount)->sum()` |

The deck's list of comparison operators writes "greater than or equal" as `=>`. The correct OCL symbol is `>=`. The arrow `->` is what marks a collection operation as opposed to an ordinary property access with a dot.

### A worked rule: the late fee

Here is a business rule in plain English: if the balance owed is 100.00 or less, the late fee is 1 percent. As OCL:

```
context Membership::lateFee() : Money
pre:  balanceOwed >= 0
post: balanceOwed <= 100.00 implies result = balanceOwed * 0.01
post: balanceOwed = balanceOwed@pre
```

Three things are worth seeing. First, the `implies` operator means that if the left side is false, the clause is true no matter what the result is. So for a balance of 250.00 this contract says nothing about the fee. The contract is incomplete, and the writer must decide on purpose whether that is acceptable or whether a clause for larger balances is missing. The case packet gives no late-fee policy, so this is an illustrative exercise and not a Pulse rule. Second, `<=` makes the boundary explicit: a balance of exactly 100.00 gets the fee. The wrong operator would change the answer for one value only, which is exactly the kind of bug a contract exists to expose. Third, the last clause is a frame condition. A query that computes a fee must not change the balance, and saying so costs one line.

Open the contract builder in the widget above. For three operations you sort candidate clauses into precondition, postcondition, invariant, or "not part of the contract," watch the OCL assemble, and then call the operation in several situations to see which party broke the contract and how the system should respond.

In practice, if a team does not have a tool that checks OCL, the same clauses are written as plain sentences and turned into assertions and tests. The gain comes from writing the clause, because writing it exposes the missing data and the missing cases.

## Method specification

A class diagram and a contract describe what a method promises. The **method specification** describes what a programmer must build, and it is written for each method that is not obvious. It has four parts, and every part can be taken from a model you already have.

| Part | What it records | Where it comes from |
|---|---|---|
| General information | Method name, class, visibility, parameters and return type, the use case or requirement it serves, and its contract | The class diagram, the use case, and the contract from the previous section |
| Events | What triggers the method: a person's action (a tap, a form submission), a message from another object, or the passage of time | The use case flow, the state machine events, and the user interface design |
| Message passing | The messages the method receives and the messages it sends, with their arguments and return values | The sequence diagram: arrows into and out of the method's lifeline |
| Algorithm specification | The steps, decisions and loops the method follows, written in pseudocode, structured English or a decision table | The activity diagram: actions become statements and decision nodes become conditions |

*Verify against DWT:* the exact fields of the method specification form in the course textbook (Dennis, Wixom and Tegarden, DWT) differ between editions, so check the layout your edition uses. The four parts above are the ones this lecture's deck lists.

Two habits keep the specification useful. Describe behavior, not syntax: the algorithm says "if the class has space, confirm the booking," not "call `booking.confirm()` inside an `if` block." And keep it consistent with the other models. Each message in the specification should appear in the sequence diagram, each decision in the activity diagram, and each guard in the state machine, which is the balancing from Lecture 8A applied once more at the finest level. The worked example below writes one in full, and Lecture 10B is a workshop in which you write several.

## Pulse Fitness worked example

This Pulse Fitness example puts one class pair, Booking and ClassSession, through the whole lecture. The names, the late-fee rule and the counts that are not in the case packet are design illustrations, not measured facts.

**Step 1: necessary and sufficient.** Walking the Booking state machine against ClassSession shows that the guard "before class end" and the event `classEnds` need an end time, and the class stores only `startTime`. Add `durationMinutes : Integer`, or `endTime : DateTime`. The waitlist position is already derivable from `createdAt`, and Elite priority is reachable through Booking, Member and Membership, so no new attribute is needed there. Nothing is removed in this pair.

**Step 2: visibility and signatures.**

| Class | Member | Visibility and signature | Reason |
|---|---|---|---|
| Booking | status | `- status : BookingStatus` | Only Booking may change it, so the state machine cannot be bypassed |
| Booking | confirm, waitlist, cancel, checkIn | `+ confirm() : void`, `+ waitlist() : Integer`, `+ cancel(requestedAt : DateTime) : void`, `+ checkIn(at : DateTime) : void` | The legal transitions; time is passed in, not read from a clock |
| ClassSession | capacity, startTime, durationMinutes | all private | Changed only through the session's own operations |
| ClassSession | hasSpace, addBooking | `+ hasSpace() : Boolean`, `+ addBooking(b : Booking) : void` | Used by the booking flow |
| ClassSession | seatsTaken | `+ seatsTaken() : Integer`, derived | Counted from bookings (see step 5) |

**Step 3: contracts.** The `cancel` contract is the OCL block from the contracts section. For `addBooking`, the precondition is `hasSpace()` and the postcondition is that `seatsTaken()` grew by one. The class invariant says seats taken never exceed capacity. The specification adds one note: when two members tap Book for the last seat at once, the capacity check and the add must happen as one indivisible step, otherwise the invariant can break.

**Step 4: patterns, including the ones not used.** The team applies Observer to Booking status changes, with `MemberNotifier`, `RosterView` and `FillRateCounter` as observers. It puts a `PaymentPort` adapter around the payment gateway for renewal billing. It writes a `BookingFacade` over the booking steps. It uses a factory for Membership creation, and it does not use a builder for Booking, because creating a Booking takes three required values and no options. It does not use a singleton for settings: the settings object is created at startup and passed in. A strategy is held back until a second notification channel is requested.

**Step 5: optimization, with restraint.** The team keeps `seatsTaken` derived and uncached for now, because a class has about twenty bookings and counting is cheap. It records a note: if roster screens prove slow in testing, store `/seatsTaken` and add the invariant that ties it to the count. No access path or ordering change is made.

**Step 6: a method specification.**

| Part | `BookingService.requestBooking` |
|---|---|
| General information | `+ requestBooking(memberId : String, sessionId : String) : Booking`. Serves Book a Class, main flow and waitlist alternate. Pre: the member and the session exist. Post: if the membership is active, one new Booking exists for this member and session, with status Confirmed or Waitlisted; otherwise no booking is created and the caller is told the membership is inactive. |
| Events | The member taps Book in the member app. |
| Messages received | `requestBooking(memberId, sessionId)` from MemberApp. |
| Messages sent | `isActive()` to Membership, returns Boolean. Create a Booking. `hasSpace()` to ClassSession, returns Boolean. `confirm()` to Booking, then `addBooking(b)` to ClassSession, then `notifyConfirmed()`. Or `waitlist()` to Booking, returns a position, then `notifyWaitlisted()`. |
| Algorithm | 1. Load the member and the session. 2. If the membership is not active, report it and stop. 3. Create a Booking in the Requested state. 4. If the session has space, confirm the booking, add it to the session and send the confirmation. 5. Otherwise waitlist the booking and send the waitlist message with its position. 6. Return the booking. |
| Notes | Direct fan-out is six on the confirm path. Steps 4 and 5 must be indivisible. A status change publishes the event to Booking's observers. |

Each message in the table can be found in the Lecture 7A sequence diagram, and each step in the activity diagram. That is the consistency check, and it takes minutes.

## Common mistakes

- Making every attribute private and then adding a public getter and setter for each, or leaving visibility out of the specification. Decide visibility on purpose, and prefer business operations such as `confirm()` to a bare `setStatus()`.
- Treating the return type or the parameter names as part of the signature, or confusing overloading (same name, different parameter lists in one class) with overriding (a subclass redefines the same signature).
- Mixing up the three constraints, for example writing "status is Cancelled" as a precondition of `cancel`, or letting a method silently repair its own violated precondition. Ask who owes it and when it must be true.
- Applying a pattern by name instead of by problem: Singleton for a stateless helper, Strategy for one rule that never varies, or Facade where an Adapter is needed. Start from the problem sentence and accept that "no pattern" is sometimes the right answer.
- Optimizing early. Caching, shortcuts and merged classes add redundancy and coupling, so use them only for a path that is measured to be slow, and protect any redundant value with an invariant.

## Check yourself

{{check
q: In Java, which of these helps the compiler tell two overloaded versions of a method apart?
a: The return type
a: The names of the parameters
a: The number and types of the parameters, in order | correct
a: Whether the method is public or private
why: A signature is the name plus the ordered list of parameter types. Return type, parameter names and visibility do not distinguish overloads, even though UML records the return type and the parameter names for readers.
}}

{{check
q: A member asks to cancel a Confirmed booking ten minutes after the class started, and Booking.cancel refuses the call. Whose obligation was broken?
a: The supplier's postcondition, because cancel did not return Cancelled
a: The caller's precondition, because cancelling is only allowed before class start | correct
a: The class invariant, because seats taken now exceeds capacity
a: Nobody's, because a refusal is always a design defect
why: The state machine allows Confirmed to Cancelled only before class start, so the precondition was false when the call was made. The caller broke the contract, the operation owes nothing, and the screen should explain this to the member.
}}

{{check
q: Billing code calls charge(member, money), but the payment vendor's SDK offers only createCharge(cents, token). Which pattern fits best?
a: Facade, to simplify many classes behind one operation
a: Observer, to announce the payment to listeners
a: Strategy, to swap the payment algorithm at run time
a: Adapter, to make the vendor interface fit the one the billing code expects | correct
why: One existing interface must be converted into another, which is the Adapter problem. A facade simplifies several classes, and neither Observer nor Strategy addresses a mismatch of interfaces.
}}

{{check
q: Which OCL clause states that if the balance owed is 100.00 or less, the late fee is 1 percent of the balance?
a: post: balanceOwed <= 100.00 implies result = balanceOwed * 0.01 | correct
a: pre: balanceOwed <= 100.00 and result = balanceOwed * 0.01
a: inv: result = balanceOwed * 0.01
a: post: balanceOwed => 100.00 implies result = balanceOwed * 0.01
why: A promise about the returned value is a postcondition, and the rule is a conditional, which `implies` expresses. A precondition cannot mention the result, the unconditional invariant ignores the 100.00 limit, and `=>` is not an OCL comparison.
}}

{{check
q: Pulse sees about 180 check-ins per studio on a weekday. A teammate wants to restructure the check-in classes with several cached values for speed. What should happen first?
a: Add the caches now, because redundancy is always cheap
a: Merge the classes involved, since fewer objects are always faster
a: Measure where the time goes, then change only the path that is shown to be slow | correct
a: Skip optimization entirely and never revisit it
why: Optimizations add redundancy and coupling, so they need evidence. At this volume the delay members feel is more likely to come from the network and from people than from method calls. If a path is shown to be slow, a derived attribute guarded by an invariant is a sensible fix.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 3 to 4 students.

**Scenario.** The Pulse Fitness equipment team is specifying the Equipment and MaintenanceRecord classes from the Assignment 4 key. Equipment has `equipmentId`, `name`, `status` and `purchaseDate`, and the operations `markNeedsMaintenance()` and `markInService()`. MaintenanceRecord has `recordId`, `description`, `reportedAt` and `resolvedAt`, and it is append-only. When a coordinator logs an issue, the coordinator must be told, the equipment dashboard must refresh, and the downtime report must be updated.

**Steps**

1. (0 to 6 minutes) Audit the two classes for necessary and sufficient. Name one attribute or operation you would add and one you would question, with the use case step or report that justifies each.
2. (6 to 12 minutes) Write a table of visibility and signature for the four operations you will keep, in UML form (`name(param : Type) : Return`). Say which members are private and why.
3. (12 to 20 minutes) For `markNeedsMaintenance(description : String, reportedAt : DateTime)`, write one precondition, one postcondition and one invariant in plain language, then in OCL. Decide how a violation of the precondition is handled and by whom.
4. (20 to 26 minutes) Take the three notification needs in the scenario and choose one pattern for the main problem. Then pick one pattern from each family (creational, structural, behavioral) and write a one-line problem and one trade-off for each, in a table.
5. (26 to 30 minutes) Name one place in this design where you would deliberately not use a pattern, and say why. Lecture 10B applies patterns and method specifications in depth, so stop at the decision.

**Deliverable:** One page per team with the audit, the signature table, the contract in plain language and OCL with the violation decision, the three-row pattern table and the "no pattern here" note, submitted at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Signatures, visibility and OCL are correct; each constraint is filed under the right kind; the patterns match their problems | 10 |
| Pulse Fitness fit | The audit, contract and patterns use the equipment classes and the case packet, not generic examples | 8 |
| Clarity | The table and the contract are readable, and each decision has a one-line reason | 7 |

## Summary

Class and method design adds the detail that makes a model buildable. Levels of abstraction run from system to package to class to attribute and method, and this lecture works at the lowest two. The first specification pass checks that classes are necessary and sufficient, the second sets visibility, the third fixes signatures by name, parameter count, order and type, and the fourth records constraints: preconditions owed by callers, postconditions owed by suppliers, and invariants owed by the class, along with a decision about what happens when one fails. Design patterns reuse proven structures: Singleton, Builder and Factory for creation, Facade and Adapter for structure, Strategy and Observer for behavior. Each has a problem, a structure and a cost, and sometimes no pattern is the right call. Libraries, frameworks and components reuse code, and their APIs are contracts. Six optimization checks can improve a design, but only measured problems justify them. Contracts become precise in OCL, and the method specification turns the sequence diagram and the activity diagram into instructions for a programmer.

## What's next

Lecture 10B is a workshop that applies this lecture to Pulse Fitness: you place patterns into the booking and membership design and write method specifications from the models you have built. Lab 04, the coupling and cohesion analyzer, is due this week, and the week overview shows the exact date. Assignment 5 is assigned in Week 11, and its Part B asks you to apply two patterns to PBMS scenarios that are not the ones used in these lectures, so do not reuse the membership factory, the notification strategy, the booking observer, the payment adapter or the booking facade from here. Read the assignment page ahead of time so that you notice good scenarios as we go.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, the chapter on class and method design: levels of abstraction, the four specification steps, reuse and patterns, optimization, contracts and the method specification. Check the method specification form in your edition.
- Gamma, Helm, Johnson and Vlissides (1994), *Design Patterns* (subtitle: elements of reusable object-oriented software): the Gang of Four catalog of twenty-three patterns in creational, structural and behavioral families, including the Factory Method and Abstract Factory variants mentioned above.
- Meyer (1992), "Applying Design by Contract," *IEEE Computer*: the origin of preconditions, postconditions and invariants as a contract between client and supplier.
- Warmer and Kleppe, *The Object Constraint Language*, and the Object Management Group's OCL specification: the language reference for the constraint syntax used here.
- Refactoring Guru's online design pattern catalog: free descriptions and diagrams of each pattern, useful for the activity and for Assignment 5.
- Pulse Fitness Case Packet v1.0, the Assignment 4 solution key, the Assignment 5 page and Lecture 7A: the class model, the Booking state machine, the check-in volumes and the Book a Class sequence used throughout.
