---
week: 10
lecture: b
title: Applying patterns and writing method specifications (workshop)
status: gap-filled
minutes: 60
objectives: CO-8, CO-6, CO-5
---

## Overview

Lecture 10A gave you the vocabulary: seven design patterns, the contract forms and the four parts of a method specification. This lecture is a workshop, so the skill it trains is judgment, not vocabulary. You will follow one repeatable method that runs from a one-sentence problem to a recorded decision, and you will use it on three new Pulse Fitness cases: a report that reads from two booking systems, a report request with many options, and the question of who is next on a waitlist. Two of the cases end in a pattern and one ends in a deliberate "no pattern yet," with a written trigger for revisiting it. Then you will derive a complete method specification from the diagrams you already drew in Weeks 6 and 7, and turn contracts into guard clauses, assertions and test cases. A single worked example, the promotion of a waitlisted member when a seat opens, carries the whole method from start to finish. This page is marked gap-filled because the class has no slide deck for it, so check the instructor's version for differences.

## Why it matters

On a real project the question is rarely "which pattern is this?" It is "should we add structure here, and what will it cost us?" A systems analyst or designer who can only name patterns will over-apply them, because every problem starts to look like one of the seven. A designer who has practiced the whole loop, including the step where you list "no pattern" as a candidate, spends the project's fixed budget on structure that earns its keep. The second half of the lecture matters for a different reason. A method specification and its contract are the handover to the programmer and to the tester, and a test case written from a contract clause finds disagreements before the code exists. Finding that two models disagree costs a conversation with the sponsor. Finding it after go-live costs members their reservations.

## Learning objectives

- Apply the seven-step workshop method to a Pulse Fitness problem and justify the result, including a choice of "no pattern yet" with a written tripwire. (CO-8)
- Sketch UML and a code skeleton side by side for a Factory, an Adapter and a Builder, and name the UML element that each line of code realizes. (CO-5)
- Use edit counts, the data-versus-behavior test and a contract check to decide whether a pattern pays for its extra structure. (CO-8)
- Derive a method specification from a sequence diagram, an activity diagram, a state machine and a class model, and balance it against all four. (CO-6)
- Turn contract clauses into guard clauses, assertions and invariant checks, and derive boundary and state-and-event test cases from them. (CO-8)

## Key terms

- **Problem sentence**: One plain sentence that states a design problem and the pressure on it, written without naming any pattern.
- **Decision record**: A short note that states the choice made, the main alternative rejected, the cost accepted and the condition for revisiting it.
- **Tripwire**: A concrete, observable event, such as a second stakeholder-requested variant, that triggers a revisit of a decision.
- **Seam**: A place in the design where one part can be replaced without changing its callers, usually an interface or a factory.
- **Adaptee**: The existing class with the wrong interface that an adapter wraps and translates for.
- **Guard clause**: A check at the top of a method that refuses the call when a precondition is false, before any state changes.
- **Assertion**: A statement in code that a condition holds, used to check postconditions and invariants during testing.
- **Boundary value**: An input at or next to the edge of a valid range, such as 19, 20 and 21 bookings for a class of capacity 20.
- **Table-driven test**: A test that loops over a table of inputs and expected results, such as every state and event pair of a state machine.
- **Decision table**: A grid that lists every combination of conditions and the action for each, used to specify an algorithm without gaps.

## The workshop method

The seven patterns of Lecture 10A are answers. A workshop starts from the other end, with a problem, and treats a pattern as one candidate among several. The method has seven steps, and each step produces something you can look at.

1. **Problem sentence.** Write one sentence that states what is hard and what is changing. "We need a factory" is not a problem sentence. "Corporate wants one report, but studios that have not converted still keep their bookings in the old system" is.
2. **Candidates.** List two or three designs, and always list "no pattern," meaning the plainest code that works. Give each one a sentence on what it costs.
3. **UML sketch.** Draw only the roles that matter: who is the client, which type is the interface, which classes vary.
4. **Code sketch, beside the UML.** Write class headers, fields and one key method. Every UML element should map to lines of code, and every line should map back to a UML element. Lines with no UML parent are hidden design decisions.
5. **Contract.** Write the precondition, postcondition and invariant for the key operation, in plain language and then in the Object Constraint Language (OCL, Lecture 10A).
6. **Check and test.** Balance the sketch against the models you already have, and derive test cases from the contract. When this step fails, return to step 3.
7. **Decision record.** Write the choice, the rejected alternative, the cost you accept and the tripwire.

{{svg: w10b-workshop-loop.svg | Seven steps in two rows: problem sentence, candidates including no pattern, UML sketch, code sketch, contract, check and test, and decision record, with a dashed return arrow from check and test back to the UML sketch | The workshop method. Steps 3 and 4 are done side by side on one page, and a failed check sends you back to the sketch.}}

Step 4 is the signature of this lecture, and it is more useful than it first looks. UML and code are two views of one design, and a design is only trustworthy when you can walk from either one to the other. The widget later on this page lets you click a UML box and see its code lines light up, or click a code line and see its box. If a line of code lights up nothing, either the UML is missing something or the code is doing something the design never decided.

A decision record can be very short. The following one is for Workshop 3 below.

| Field | Entry |
|---|---|
| Problem | Choose the next waitlisted member when a seat opens |
| Chosen | One operation, `nextInLine`, that holds the comparison: tier rank then arrival time |
| Rejected | A strategy interface with several orders |
| Cost accepted | If a second order is ever needed, a small refactoring |
| Tripwire | A studio manager asks for a different order |

All class names and method names in this workshop are illustrations. The Pulse Fitness case packet fixes the business facts (four studios, a phased conversion, the Booking states, average capacity of 20, Elite priority on the waitlist) but it names no classes beyond the eleven in the Assignment 4 key. Where the packet is silent, the page says so and labels the choice as an assumption.

## Workshop 1: one report, two systems (Factory and Adapter)

**The facts.** The case packet says conversion must be phased or parallel-run, studio by studio, and that ClassSpot, the current booking app, has no real waitlist and lets popular classes silently overfill. It also says corporate wants cross-studio utilization reporting. Put those together and a gap appears: for the weeks while some studios have cut over to the Pulse Booking and Membership System (PBMS) and others have not, one report has to read from both systems. The packet does not say how ClassSpot data can be read. Its migration budget implies booking history can be extracted, so this workshop assumes ClassSpot can supply, per class, a capacity, a booked count and an attended count. Treat the names below as illustrations.

**Step 1, problem sentence.** "Corporate wants one utilization report, but a studio that has not cut over still keeps its bookings in ClassSpot."

**Step 2, candidates.**

| Candidate | What it looks like | Cost |
|---|---|---|
| No pattern | An if and else in the report code: before the cutover date read ClassSpot, otherwise read PBMS | Cheapest today. The branch and the ClassSpot data shape are copied into every report that needs them |
| Adapter | A `UsageSource` interface that the PBMS reader and a ClassSpot wrapper both implement | Three new types. ClassSpot's shape stays inside one class |
| Adapter plus Factory | The adapter, and a small factory that picks the source for a studio and a day | One more class. The cutover decision lives in one place |

The report is going to be run by several screens and exports during the conversion, and the vendor's shape is the thing most likely to change or vanish when ClassSpot is switched off, so the third candidate is chosen.

{{svg: w10b-usage-adapter.svg | UML class diagram. ReportRunner uses the UsageSource interface and asks UsageSourceFactory. PbmsUsageSource and ClassSpotUsageAdapter realize UsageSource, the adapter holds a ClassSpotClient marked vendor, and the factory creates either source | Workshop 1: the adapter hides ClassSpot's shape, and the factory decides which source a studio and day need.}}

**Steps 3 and 4, UML beside code.** The mapping is worth reading line by line.

| UML element | Code that realizes it |
|---|---|
| Interface `UsageSource` with `usageFor(s, from, to)` | `interface UsageSource { List<ClassUsage> usageFor(Studio s, DateTime from, DateTime to); }` |
| Realization arrow from the adapter | `class ClassSpotUsageAdapter implements UsageSource` |
| Association from adapter to `ClassSpotClient` | A private field `ClassSpotClient client`, and one call to `client.fetchStats(...)` |
| Dashed «create» arrows from the factory | `return day.isBefore(s.cutoverDate()) ? new ClassSpotUsageAdapter(client) : pbms;` |
| Runner's use of the interface | `factory.forStudio(s, day).usageFor(s, from, to)` and no mention of ClassSpot |

Notice also that the factory holds one `ClassSpotClient`, created once at startup and passed in. Nothing here needs a Singleton, which Lecture 10A warned about: passing the one object in gives "one copy" without a hidden global, and a test can pass a fake client.

Notice what the factory's rule needs: `Studio.cutoverDate`. The Assignment 4 key gives Studio a `studioId`, a `name` and an `address`, and nothing about conversion. This is the "sufficient" check of Lecture 10A doing real work: a rule in the sketch refers to data the class model does not hold, so the model needs a new attribute or a separate cutover table. The same sketch exposes a second problem. A report range that crosses a studio's cutover date needs ClassSpot data for the early days and PBMS data for the later days, so the runner must split the range at the cutover date and make two calls.

**Step 5, contract.** For `usageFor`, the precondition is easy: `from <= to`. The postcondition is where the lesson is. The natural promise is that every returned row has `booked <= capacity`. The case packet says ClassSpot lets popular classes silently overfill, so a ClassSpot row can break that promise, and an adapter cannot truthfully make it. Three honest options exist: clamp the number and lose information, throw the row away and understate demand, or let the row through with an `overbooked` flag. The workshop picks the third.

```
context UsageSource::usageFor(s : Studio, from : DateTime, to : DateTime) : List(ClassUsage)
pre:  from <= to
post: result->forAll(u | u.studioId = s.studioId and u.capacity > 0)
post: result->forAll(u | u.overbooked = (u.booked > u.capacity))
```

The interface now states what both sources can honor, and the report can show overfilled classes as a finding instead of hiding them. An adapter must keep the same contract as the interface it implements, and writing the contract is how you discover what that contract can honestly say.

**Step 6, check.** Count dependencies with the measures of Lecture 8A. Without the pattern, ReportRunner depends on two concrete classes, one of them a vendor class. With the pattern it depends on the interface and the factory, and only the adapter depends on ClassSpot. The number of dependencies did not fall, and that is worth saying aloud: the pattern changed what kind of thing the runner depends on, and where the vendor dependency sits. Test cases come from the contract. One row has booked equal to capacity, one has booked one above capacity, one has from after to, and one range crosses the cutover date.

**Step 7, decision record.** Chosen: adapter plus factory. Rejected: an if and else in each report. Cost accepted: three new types and a `cutoverDate` attribute. Tripwire: when ClassSpot is switched off for the last studio, delete the adapter and the factory's second branch, because the pattern's job is finished.

## Workshop 2: a request with many options (Builder)

**Problem sentence.** "The corporate operations lead wants fill rate, no-show rate and equipment downtime, for some or all studios, over a date range, grouped by studio or by week."

**Candidates.** A constructor with every option, a builder, or no pattern in the form of a plain object with public fields. A fourth candidate belongs on any list like this: the language's own named arguments or a parameter object, if it has them. Several modern languages do, and when they do, a builder may add little. The workshop assumes a language without named arguments, such as the Java style used in the sketches.

**Sketch.** A `UtilizationReportBuilder` has chained setters that return the builder, a set of defaults (all studios, grouped by studio), and a `build()` operation that returns an immutable `ReportRequest`. The screen names the options it cares about and omits the rest.

Compare this with the `ClassSessionBuilder` of Lecture 10A. That builder produced a domain entity that lives in the database. This one produces a short-lived request object, and its value is different: it makes the callers readable and keeps a call from breaking when an option is added. A constructor with seven positional parameters has connascence of position and of meaning (Lecture 8A): which null means "all studios"? Adding an eighth parameter edits every call site. A new builder setter edits none of the callers that do not care.

**Contract.** The invariant of `ReportRequest` is the interesting part, and it justifies where the checks go.

```
context ReportRequest
inv: from <= to and metrics->notEmpty() and studios->notEmpty()

context UtilizationReportBuilder::build() : ReportRequest
pre:  from <> null and to <> null
post: result.from = self.from and result.to = self.to
```

Put the validity checks in `build()` and not in each setter. A setter cannot know whether the range is valid because it does not yet know the other end, and a single `build()` can report every problem at once, so the user fixes the report form once. The product has no setters, so once `build()` returns, the invariant holds for the object's whole life, which is the strongest guarantee a class can give.

**Decision record.** Chosen: builder. Rejected: a seven-parameter constructor. Cost accepted: one extra class that mirrors the product. Tripwire: if the report grows no more options, and the language offers named arguments, the builder can be replaced by a plain constructor.

## Workshop 3: who is next on the waitlist (a pattern you may not need)

**The facts, and a gap.** The Booking state machine moves a booking from Waitlisted to Confirmed on `spotOpened [next in line]`. The case packet adds that Elite members get "priority waitlist" and says nothing else about it. The packet does not say whether priority is absolute (an Elite member who joins later passes a Basic member who has waited two weeks) or limited in some way. The workshop must choose to continue, so it assumes the simplest reading: order by tier rank, with Elite first, then by arrival time, and it marks this as a point to confirm with the sponsor.

A consequence follows at once. If a late Elite member can jump the line, then a waitlist position cannot be a stored number, because it changes whenever someone joins. It is a derived value, computed from the order, as Lecture 10A taught for derived attributes. The `waitlist()` operation can still return a position at the moment it is called, but nothing should save that number and trust it later.

**Problem sentence.** "When a seat opens, the system must promote the next waitlisted member, and the order is a business rule."

**Candidates.** A strategy interface `PromotionOrder` with `TierThenTime` as its first implementation, or one operation, `ClassSession.nextInLine()`, that holds the comparison in its body, or a general rule engine, which can be dismissed at once as far too heavy.

**The deciding questions.** There are three, and they apply well beyond this case.

1. *Is the variation behavior or data?* Suppose Harbor wanted a low-attendance alert at 50 percent fill and Eastgate at 40 percent. Those differ by a number, so the right design is a stored value per studio, not two classes. A strategy is for variants that differ in logic.
2. *How many variants exist today, and who has asked for the next one?* Here there is one, and no stakeholder has asked for a second.
3. *How cheap is it to add the structure later?* If the rule sits in one named method, extracting an interface later is a small, local change. That is why isolating the rule is worth doing even when no pattern is chosen.

**Decision.** No Strategy now. One operation, `ClassSession.nextInLine()`, holds the comparison inside its body. The tripwire is explicit: when a studio manager asks for a second ordering, extract the interface. The widget below shows both versions side by side, and its edit counter makes the economics visible: with two places that need the choice, one new order costs two edits by hand and two edits with the pattern, so the pattern has bought nothing until the second order or the third call site arrives.

{{widget: code-uml-sidebyside | Choose a workshop case, then select parts, UML boxes or code lines to match them up. Switch between the pattern and the plain code, and press the new variant button to compare edit counts with and without the pattern.}}

Try three things with the widget. In case 1, select "Contract" and read the explanation. In case 2, switch to plain code and find the null that has no meaning without its author. In case 3, raise the slider to five places and press the variant button, and notice at what point the Strategy becomes cheaper. The edit model is simple on purpose: it ignores readability and testing, which matter too, so treat its output as one input to the decision and not the decision itself.

## From diagrams to a method specification

Lecture 10A named the four parts of a method specification: general information, events, message passing and the algorithm. Here is the working recipe, which shows where each part is read from.

| Part | Read it from | Question to ask |
|---|---|---|
| General information | Class diagram, use case, contract | Is the class right, and does every parameter and return value have a source? |
| Events | State machine, use case trigger, screen design | Which event starts this method, and from which states is it handled? |
| Message passing | Sequence diagram | Does each message sent exist as an operation on its receiver? |
| Algorithm | Activity diagram, state machine guards | Does every decision node appear, and does every branch end in a defined outcome? |

**A small, complete example.** `Booking.checkIn(at : DateTime)` serves the Check In at Front Desk use case of Lecture 7A.

| Part | `Booking.checkIn` |
|---|---|
| General information | `+ checkIn(at : DateTime) : void`. Pre: status is Confirmed and the session is open for check-in at `at`. Post: status is CheckedIn and nothing else changed |
| Events | The associate selects the member on today's roster. In the Booking state machine this is the `checkIn` event, which is handled only in Confirmed |
| Messages sent | `isOpenForCheckIn(at)` to ClassSession, which returns Boolean. ClassSession computes the end time from its start time and a duration. Lecture 10A found that the class model stores only a start time and a capacity, so a `durationMinutes` attribute must be added first |
| Algorithm | 1. If status is not Confirmed, refuse with the reason "not confirmed." 2. If the session is not open at `at`, refuse with "outside the check-in window." 3. Set status to CheckedIn |
| Errors | A refusal changes nothing and returns the reason to the screen |

The algorithm could also be a decision table, which cannot skip a case.

| Status is Confirmed | Session open at `at` | Outcome |
|---|---|---|
| Yes | Yes | Check in |
| Yes | No | Refuse: outside the check-in window |
| No | Yes | Refuse: not confirmed |
| No | No | Refuse: not confirmed |

The fourth row shows a useful habit: when two conditions combine, ask whether one outranks the other. Here "not confirmed" is reported first, because the second condition is meaningless for a booking that cannot check in at all.

**A contradiction found by writing the spec.** The sample Check In at Front Desk description in Lecture 7A says the system verifies that the class has not yet started. The canonical Booking machine of Lecture 7B says check-in is allowed on the class day, before the class ends. The machine is the one that Lab 03 implements, so a specification writer follows the machine and also adds a note: "reconcile with the sponsor, because a member arriving five minutes late either checks in or does not." The point is not who is right. A method specification forces one of the two documents to give way, and a team that never writes one ships both.

**The state machine as a source of events.** The Booking machine has seven states and five events, so there are 35 state and event pairs. Seven pairs have a transition, because the eight transitions include two for `capacityChecked` from Requested, separated by guards. The other 28 pairs have no transition, and Lecture 7B's rule applies to them: an event that nothing handles is discarded, meaning the request is refused. A method specification for `checkIn` should therefore say what the refusal looks like for six of the seven states, rather than leaving the answer to whoever codes the screen.

**A quality checklist.**

1. Every message the method sends appears in the sequence diagram, and every operation it calls exists on the receiver's class.
2. Every decision in the algorithm appears in the activity diagram, and every guard agrees with the state machine.
3. Every piece of data the algorithm reads is held by a class in the model, or is a parameter.
4. Every failure has a stated outcome, and the object is unchanged when the method refuses.
5. Time and other hidden inputs are parameters, not calls to a clock.

Specifications fail in recognizable ways. A spec that is pseudo-code for a particular language ("call the setter inside an if block") will outlive neither the language nor the design. A spec with "etc." in it has an undecided case. A spec that reads the system clock cannot be tested the same way twice.

## From contract to code and tests

A contract is only useful if it reaches the code and the tests. The translation is mechanical, which is why it is worth practicing.

**Precondition to guard clause.** The first lines of the method check the precondition and refuse before anything changes. A refusal is a normal return path with a reason, or an exception, depending on the language and the layer. The Lecture 10A guidance holds: input from a person is validated and explained, and a call from another part of the program that breaks a precondition is a bug to expose. One point of care: an assertion can be switched off in production in many languages, so never use an assertion alone to protect against a bad request from a member.

**Postcondition to assertion.** At the end of the method, assertions state the promises. In tests they run on every call, and they are the cheapest oracle you will ever have, because the expected answer is written once and checked everywhere.

**Invariant to a check.** A private `checkInvariant()` runs as the last line of every public operation that changes state. If it ever fails, it is a defect in the class and should fail loudly.

{{svg: w10b-contract-to-tests.svg | Three rows mapping a precondition to a guard clause and refusal tests, a postcondition to assertions and boundary tests with capacity 20 at 19, 20 and 21, and an invariant to a check run after every operation and sequence tests | From contract to code to test cases. Each contract part has its own code form and its own kind of test.}}

**Deriving test cases.** Each clause suggests its own tests.

- *Preconditions*: one test per clause that violates it, expecting a refusal and an unchanged object. For `cancel`, that means a Confirmed booking after class start and a CheckedIn booking.
- *Postconditions*: examples at the boundaries. The case packet gives an average capacity of 20, so tests use 19, 20 and 21 bookings: one seat left, exactly full, and one over (Lecture 14A explains why these boundaries find bugs that a test at 10 does not).
- *Invariants*: sequences, not single calls. Fill a class, cancel, promote, and check that seats taken never exceeds capacity at any step.
- *State and event pairs*: a table-driven test that loops over all 35 pairs of the Booking machine. Seven expect the listed transition, and 28 expect a refusal and an unchanged state. That is a short test table that checks a whole diagram, and it is the shape of Lab 03's engine tests.

Last, make the code testable by what you pass in. A method that takes `at : DateTime` can be tested at any moment, including the awkward minute before class starts. A method that reads the clock cannot.

## Pulse Fitness worked example

This Pulse Fitness example runs the seven steps on one operation: `BookingService.promoteNext`, which fills a seat that has just opened. Names, the tier-then-time order and the seat-release flow are design illustrations, not facts from the case packet.

**1. Problem sentence.** When a Confirmed booking is cancelled before class start, the Booking machine says the first waitlisted booking is promoted, and step 4 of the Cancel a Booking use case in Lecture 7A says the same. But no operation in the class model does the promoting. The Lecture 7A sequence diagram shows MemberApp asking ClassSession for `nextInLine()` and then confirming the next booking, and Lecture 7A itself flags `nextInLine()` as missing from the class model. That is the "sufficient" check of Lecture 10A finding a hole, and it also finds a second problem: the sequence puts a business rule in a screen.

**2. Candidates.** Put the promotion in the screen, as the analysis sequence does, in `ClassSession` (it knows its bookings), or in `BookingService`, the facade of Lecture 8A. Screens call one operation and hold no business rules, so the screen is out. `BookingService` is chosen, so the sequencing sits in one place that the member app and the front-desk console share, while the ordering rule stays inside `ClassSession.nextInLine()`. No pattern is added: the order is one rule (Workshop 3), and the notice goes out through the Booking's observers from Lecture 10A, so `promoteNext` does not name a notifier.

**3. Diagrams.** The sequence below is the spine of the specification.

{{svg: w10b-promote-sequence.svg | UML sequence diagram. A found message promoteNext reaches BookingService, which sends checkCapacity to ClassSession and receives hasSpace, then inside an opt fragment sends nextInLine and receives a booking, then sends confirm to the booking, which announces its status change to a BookingObserver, and returns the booking | The promoteNext sequence. The two opt fragments are the two decisions in the algorithm.}}

**4. Method specification.**

| Part | `BookingService.promoteNext` |
|---|---|
| General information | `+ promoteNext(session : ClassSession, at : DateTime) : Booking [0..1]`. Serves the cancellation flow. Returns the promoted booking, or nothing |
| Events | The state machine event `spotOpened`, raised after a Confirmed booking is cancelled before class start. Only Waitlisted bookings handle it |
| Messages received | `promoteNext(session, at)` from the cancellation flow |
| Messages sent | `checkCapacity()` to ClassSession, returns Boolean. `nextInLine()` to ClassSession, returns a Booking or nothing. `confirm()` to that Booking, which then announces its own status change to its observers |
| Algorithm | 1. Refuse if `at` is not before the session start. 2. If the session has no free seat, return nothing. 3. Ask for the next waiting booking, by tier rank then arrival time. If there is none, return nothing. 4. Confirm it. 5. Return the booking. The member's notice is sent by the observers that react to the status change |
| Errors | If an observer fails, the promotion stands. An observer must not be able to undo the booking, and its failure is logged by the notifier |
| Notes | Steps 2 to 4 must be one indivisible step per session, or two simultaneous cancellations can promote into one seat |

**5. Contract.**

```
context BookingService::promoteNext(session : ClassSession, at : DateTime) : Booking
pre:  at < session.startTime
post: result.oclIsUndefined() implies
        session.bookings->forAll(b | b.status = b.status@pre)
post: not result.oclIsUndefined() implies
        (result.status@pre = Waitlisted and result.status = Confirmed
         and session.seatsTaken() = session.seatsTaken@pre() + 1
         and session.bookings->excluding(result)->forAll(b | b.status = b.status@pre))

context ClassSession
inv:  seatsTaken() <= capacity
```

The ordering clause, that the result was the first waiting booking in promotion order, is written in plain language here because OCL has no simple way to sort by two keys. A reviewer turns it into test 5 below.

**6. Code beside the sequence.**

```java
Booking promoteNext(ClassSession session, DateTime at) {
    require(at.isBefore(session.startTime()));      // precondition
    if (!session.checkCapacity()) return null;      // no free seat
    Booking w = session.nextInLine();               // null if nobody waits
    if (w == null) return null;
    w.confirm();                                    // Waitlisted to Confirmed; Booking tells its observers
    return w;
}
```

**7. Tests, from the contract.**

| # | Setup (capacity 20) | Expected |
|---|---|---|
| 1 | 19 Confirmed, one Basic waiting since Monday, one Elite who joined Tuesday | The Elite member is confirmed, seats taken is 20 |
| 2 | 20 Confirmed (cancellation not yet applied) | Returns nothing, no state change |
| 3 | Nobody waiting | Returns nothing |
| 4 | `at` after the start time | Refused, no state change |
| 5 | Two Elite members waiting | The one with the earlier arrival time is confirmed |
| 6 | An observer, such as the notifier, fails | Booking is still Confirmed, failure logged by the notifier |

**Gaps this exercise found.** First, the packet does not say how absolute Elite priority is, so the order is an assumption. Second, nothing says how late a promotion may happen: a cancellation two minutes before class promotes someone who cannot arrive. A cutoff window is a policy question for the sponsor. Third, the `addBooking` contract in Lecture 10A requires a Requested booking, and the Lecture 7A promotion path calls only `confirm()` on the next booking, so a promoted booking never passes through `addBooking`. That works only because `seatsTaken()` counts Confirmed and CheckedIn bookings by status, as Lecture 10A defines it, so a stored seat list would break here. Fourth, the Lecture 7A sequence does not re-check capacity before promoting, because it assumes the cancelled booking held a seat. This page adds the `checkCapacity()` call so that two cancellations arriving together cannot promote into one seat.

## Common mistakes

- Choosing the pattern first and then looking for a problem to hang it on. Write the problem sentence without a pattern name, and always list "no pattern" as a candidate.
- Treating "no pattern" as a failure. A decision record with a tripwire is a design decision, and it keeps the option open by isolating the rule in one named place.
- Writing a postcondition the weakest implementation cannot keep. An adapter has to honor the interface's contract, so write it to what every source can honestly promise, and flag the rest.
- Writing a method specification as language-specific pseudo-code, hiding the clock, or leaving a failure path out. Describe behavior, pass time in, and give every refusal an outcome.
- Testing only the happy path. Derive at least one test per precondition clause, boundary examples at 19, 20 and 21, an invariant test across a sequence, and a table-driven test over every state and event pair.

## Check yourself

{{check
q: In Workshop 1, why can the UsageSource postcondition not promise that every row has booked no greater than capacity?
a: Because the PBMS source cannot count bookings correctly
a: Because ClassSpot can silently overfill classes, so its adapter could not keep that promise | correct
a: Because an interface may not have a postcondition
a: Because the cutover date changes the capacity of a class
why: The case packet says ClassSpot lets popular classes overfill. An adapter must keep the interface's contract, so the contract has to say how an over-capacity row is reported, for example with a flag.
}}

{{check
q: Where should a report request builder check that the start date is not after the end date?
a: In the start-date setter, as soon as the value arrives
a: In the end-date setter only, because it runs last
a: In build(), where all values are known and all problems can be reported together | correct
a: Nowhere, because callers always pass valid dates
why: A setter does not yet know the other end of the range, and build() can report every problem at once. Because the product has no setters, the invariant then holds for its whole life.
}}

{{check
q: Harbor wants a low-attendance alert at 50 percent fill and Eastgate at 40 percent. Which design fits best?
a: A Strategy class for each studio
a: A Singleton that holds both numbers
a: A Factory that creates one alert class per studio
a: A stored threshold value for each studio, and no pattern | correct
why: The two studios differ by a number, not by logic. Variation in data is stored as data. A Strategy is for variants that differ in behavior.
}}

{{check
q: A booking in the CheckedIn state receives a second checkIn event from the front desk. What should the specification say?
a: The event is refused, because checkIn has no transition from CheckedIn, and the state is unchanged | correct
a: The booking moves to Completed
a: The booking returns to Confirmed and is checked in again
a: The event is deferred until the class ends
why: Of the 35 state and event pairs in the Booking machine, only seven have a transition, and checkIn from CheckedIn is not one of them. An unhandled event that the state does not defer is discarded, which means the request is refused.
}}

{{check
q: Which test case comes from an invariant rather than from a precondition or postcondition?
a: Cancelling a Confirmed booking after the class has started is refused
a: After cancelling a booking and promoting a waiting member, seats taken is still no more than capacity | correct
a: Cancelling a Waitlisted booking leaves the seat count unchanged
a: Confirming the 20th booking in a class of capacity 20 returns Confirmed
why: An invariant holds before and after every operation, so it is tested across sequences of operations. The other options test one call against its precondition or postcondition.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 3 to 4 students.

**Scenario.** A member asks to freeze a membership. The Membership state machine from Lecture 7B allows `freezeRequested [no bookings ahead] / log the request` from Active to Frozen, refuses the request when the member has bookings ahead, and on entering Frozen pauses billing. Billing talks to the payment gateway, and the front-desk console should stop offering check-in for a frozen member.

**Steps**

1. (0 to 5 minutes) Write the problem sentence for the "pause billing and update the front desk" behavior, without naming a pattern. List two candidate designs, one of which is "no pattern."
2. (5 to 12 minutes) Sketch the UML and the code skeleton beside each other for your chosen design. Mark which code lines belong to which UML element and find any line with no UML parent.
3. (12 to 20 minutes) Write the method specification for `Membership.freeze(at : DateTime)`: general information, events, messages and an algorithm, plus a decision table for the guard. Say which data the method needs that the class model may not hold.
4. (20 to 26 minutes) Write the contract in plain language and in OCL. Then derive four test cases: one per violated precondition clause, one boundary case and one invariant sequence.
5. (26 to 30 minutes) Write the decision record, including the rejected option, the cost you accept and the tripwire.

**Deliverable:** One page per team with the problem sentence, the side-by-side sketch, the specification, the contract with four test cases and the decision record, submitted at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | The specification matches the Lecture 7B Membership machine, the contract is correct OCL, tests come from the contract, and the pattern choice has a stated reason | 10 |
| Pulse Fitness fit | The work uses the Membership states, the billing pause and the front-desk console, not a generic example | 8 |
| Clarity | The sketch is readable, each decision has a one-line reason, and the tripwire is observable | 7 |

## Summary

The workshop method turns a design question into seven steps: a problem sentence, candidates that include "no pattern," a UML sketch, a code sketch beside it, a contract, a check with tests, and a decision record with a tripwire. Workshop 1 chose an adapter and a factory to serve one report from two systems, and writing the contract revealed that ClassSpot can overfill a class, so the interface must say how such a row is reported. Workshop 2 chose a builder, and put its validity checks in `build()` so the request object is always valid. Workshop 3 chose no pattern yet, because the waitlist order is one rule that is easy to isolate, and recorded a tripwire. A method specification is read off the class model, the state machine, the sequence diagram and the activity diagram, and writing one exposes disagreements such as the check-in window. A contract becomes guard clauses, assertions and invariant checks, and it yields boundary tests and a table-driven test over all 35 state and event pairs of the Booking machine.

## What's next

Lecture 11A moves down a layer to the data management layer: how objects persist, how files and relational and NoSQL databases differ, and how to choose between them. Several loose ends from today lead there. The check-and-add step in `promoteNext` needs a transaction, the new `cutoverDate` attribute needs a place to live, and a stored seat count would need the invariant that guards it. Assignment 5 is assigned in Week 11, and its Part B asks you to apply patterns to PBMS scenarios that were not the lecture's examples. The scenarios in Lectures 10A and 10B are now lecture examples, so do not use the usage report, the report request, the waitlist order, or the examples of Lecture 10A: the membership factory, the class session builder, the settings singleton, the booking facade, the payment adapter, the notification strategy and the booking observer. The week overview shows the exact dates for Lab 04 and for the assignment.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, Chapter 8: class and method design, reuse, contracts and the method specification. Check the form of the method specification in your edition.
- Gamma, Helm, Johnson and Vlissides (1994), *Design Patterns*: the Gang of Four catalog, including the Adapter, Factory and Builder patterns and their stated consequences.
- Meyer (1992), "Applying Design by Contract," *IEEE Computer*: the origin of preconditions, postconditions and invariants as obligations between a client and a supplier.
- Warmer and Kleppe, *The Object Constraint Language*, and the Object Management Group's OCL specification: the syntax used in the contracts above, including `@pre` and `oclIsUndefined`.
- Pulse Fitness Case Packet v1.0, the Assignment 3 and Assignment 4 solution keys, and Lectures 7A, 7B and 10A: the Booking machine, the Membership machine, the class model and the sequence used throughout.
