---
week: 10
lecture: b
title: Applying patterns and writing method specifications (workshop)
status: gap-filled
minutes: 60
objectives: CO-8, CO-6
---

## Overview

Lecture 10A gave you the vocabulary of class and method design: specifications, seven design patterns, contracts and the method specification. This lecture is a workshop that puts that vocabulary to work on Pulse Fitness. We take five design problems from the Pulse Booking and Membership System (PBMS), decide which pattern fits each one and why, and write a short code sketch beside the Unified Modeling Language (UML) structure so you can see that the diagram and the code say the same thing. We then look at Singleton and Builder, and at the anti-patterns that appear when patterns are applied by habit instead of by need. The second half teaches you to write a complete method specification for the booking operations, with triggering events, message passing from the sequence diagram, an algorithm from the activity diagram, preconditions, postconditions, invariants and error handling, and to state the contracts in Object Constraint Language (OCL) style. Everything rests on the canonical Pulse class model and the Booking state machine, and the worked example is a full specification of the cancel operation. Assignment 5 asks you to apply two patterns of your own, so treat this lecture as a model of how to reason, not as a list of answers to copy.

## Why it matters

Pattern names are cheap and judgment is expensive. A team that knows the word Observer but cannot say when not to use it will route a simple message through six classes on a project that has a fixed budget and a deadline that does not move. A systems analyst is often the person in the design review who has to decide whether a proposed class structure earns its place, and the analyst who asks "which problem does this solve, what is the plain alternative, and what does it cost?" saves the team weeks. Method specifications matter for the mirror-image reason. A specification is the one document that the programmer, the tester and the reviewer all read, so an error case left out of it becomes a defect at a front desk with a queue of members waiting. Writing contracts also exposes gaps in the models while a correction is still a conversation, and this lecture shows it twice: the check-in specification finds a disagreement between a use case and the Booking state machine, and an invariant about the waitlist finds an operation that nobody had listed.

## Learning objectives

- Choose a pattern, or no pattern, for a Pulse Fitness design problem by stating the force, naming what varies, and comparing the pattern with the simplest plain alternative, then record the decision. (CO-8)
- Apply Factory, Strategy, Observer, Adapter and Facade to the booking and membership design and write a short code sketch that matches the UML structure. (CO-8)
- Recognize Singleton misuse, speculative generality and other anti-patterns in a proposed design, and say what to do instead. (CO-8)
- Write a complete method specification for a booking operation: general information, triggering events, message passing from the sequence diagram, an algorithm from the activity diagram, and an error handling policy. (CO-6)
- Write preconditions, postconditions and invariants for booking operations in OCL style, and turn them into guard clauses, assertions and test cases. (CO-8)

## Key terms

- **Force**: A pressure on a design, such as a rule that changes often, a part that is repeated in many places, or a dependency on something outside your control; a pattern is only justified by a force that is actually present.
- **Design decision record**: A short written note of a design choice that states the force, the options considered, the choice, the cost accepted and the condition under which to revisit it.
- **Anti-pattern**: A common response to a design problem that looks helpful but reliably causes more harm than good, such as using Singleton as a global variable.
- **Speculative generality**: Structure added for variation that nobody has asked for, such as an interface with a single implementation and no second one planned.
- **Dependency injection**: Giving an object its collaborators from outside, usually as constructor arguments, instead of letting it create them or look them up itself.
- **Triggering event**: The thing that causes a method to run: a person's action, a message from another object, or the passage of time.
- **Method specification**: A written description of one method that a programmer can implement and a tester can check; here it covers general information, events, message passing, algorithm, contract and error handling.
- **Guard clause**: A check at the top of a method that refuses the call when a precondition is false, so the rest of the method can assume the precondition holds.
- **Frame condition**: A postcondition clause that states what the method does not change, such as the number of seats taken.
- **Idempotent operation**: An operation that leaves the system in the same state whether it is performed once or several times, which makes retries safe.
- **Decision table**: A table that lists every combination of conditions with its outcome, used to specify an algorithm so that no combination is forgotten.

## Choosing patterns by reasoning

### Start from the force, not the pattern name

Lecture 10A described seven patterns, each with a problem it solves. The workshop habit is to run that sentence in the other direction. You begin with a pressure on the design, which we call a **force**, and only then ask whether a known structure answers it. "We should use a factory" is not a design statement. "Two different parts of the system create reports, each report kind needs different data sources, and a fourth kind is likely" is one, and it contains the evidence that a factory might help: there are several places, they must agree, and the list is about to grow.

A good force statement names what varies or what hurts, where it happens and how often. A weak one names a solution. Compare "we need an observer on Equipment" with "when equipment changes status, unrelated parts of the system need to react, and we expect more of them." The second can be argued with, tested against the code and, if the facts change, withdrawn.

One note about scenarios before we start. Lecture 10A already used a membership factory, a notification strategy, a booking observer, a payment adapter, a booking facade, a settings singleton and a class-session builder. This lecture deliberately works on different problems, and Assignment 5 will ask you to find your own. When you reach that assignment, choose your own scenarios from the case packet instead of reusing any example from either lecture, and use the reasoning below as the template.

### Five questions before any pattern

Take each candidate through the same five questions, in this order. The order matters, because the plain alternative comes before the cost of the pattern.

| Question | What you look for | Pulse Fitness source of evidence |
|---|---|---|
| 1. What varies, and who says so? | A requirement, a stakeholder statement or a repeated change, not a guess | The case packet: cross-studio reports on fill rate, no-shows and equipment downtime; a priority waitlist for the top tier; ClassSpot data that must be converted |
| 2. In how many places does it hurt? | A count of call sites, branches or copies | The corporate reporting screen and any scheduled report both need to create reports |
| 3. What is the plain alternative? | The simplest code that works, such as an if statement, a function or a dictionary | A dictionary from report kind to report; a sort key; a direct method call |
| 4. What does the pattern cost? | Extra classes, indirection, debugging effort, learning time for new people | Front-desk staff and part-time developers turn over, so structure must be quick to learn |
| 5. Can the decision wait? | Whether adopting the pattern later is cheap and what evidence would trigger it | A second waitlist rule is hypothetical, so Strategy classes can wait for the second real rule |

A pattern earns its place when question 2 shows several places or question 1 shows real change, and when question 4 is smaller than the pain in question 2. If every answer is "one place, no change expected," the plain alternative wins, and writing that down is a legitimate design result.

### Where the patterns land in the Pulse model

Before the individual problems, it helps to see the whole map. The five patterns we work through do not form a layer of their own. Each one attaches to a specific, named relationship in the class model you already built.

{{svg: w10b-pattern-map.svg | A Pulse Fitness design map. A reporting screen and a scheduled job ask a report factory for reports. ClassSession uses a promotion rule to pick the next waitlisted booking. Equipment announces status changes to a coordinator notifier and a dashboard view. A ClassSpot import adapter converts the legacy export for the importer. The front desk console and a kiosk call one check-in desk facade over Member, Membership, ClassSession and Booking | Where five patterns attach to the canonical Pulse class model. Each label names the force that justified it, and the dashed boundary marks the legacy system that Pulse does not control.}}

The map shows a pattern for each of the places where the case packet created a force. The factory sits where reports are requested. The promotion rule hangs off ClassSession, which owns the waitlist. The observer hangs off Equipment, whose status matters to several parties. The adapter sits at the one boundary where Pulse deliberately does not own the other side, the ClassSpot export. The facade sits where several front ends meet the check-in steps.

### Record the decision

A design decision record is a few lines, and writing it forces the reasoning that a diagram leaves out. Use the same six fields each time.

| Field | Example: where does "now" come from? |
|---|---|
| Force | Cancel and check-in both depend on the current time, and the boundary cases must be testable |
| Options | A Singleton clock with a global accessor; pass the time into each method; inject a clock object where needed deep inside |
| Choice | Read the system time once at the entry point and pass it down as a parameter |
| Why | The contracts already take `requestedAt` and `at`, so tests can supply any instant |
| Cost accepted | One more parameter on a few methods |
| Revisit when | Deep code needs the time in many places, and threading the parameter becomes the main pain |

Notice that the example records a pattern that was rejected. Records of rejected patterns are as valuable as records of adopted ones, because they stop the next person from reopening the same argument without new evidence.

## Workshop problems 1 and 2: Factory and Strategy

### Problem 1: creating reports (Factory)

*The force.* Corporate wants cross-studio reporting on class fill rates, no-show rates and equipment downtime (case packet). Reports will be requested from the corporate reporting screen, and it is natural for the same reports to be produced by a scheduled monthly job, which is an illustrative assumption for this exercise. The three kinds need different collaborators: a fill rate report reads class sessions and bookings, a no-show report reads bookings, and a downtime report reads maintenance records. A fourth kind, such as attendance by instructor, is likely within a year.

*Without a pattern.* Each caller knows every report class and how to wire it.

```python
# Illustrative sketch, not production code.
# reporting_screen.py
if kind == "FILL_RATE":
    report = FillRateReport(session_store, booking_store)
elif kind == "NO_SHOW_RATE":
    report = NoShowRateReport(booking_store)
elif kind == "EQUIPMENT_DOWNTIME":
    report = DowntimeReport(maintenance_store)
# monthly_job.py repeats the same chain, and the menu repeats the list of kinds
```

Add a fourth report and three places change: the screen's chain, the job's chain and the menu text. Miss one and the menu offers a report the job cannot produce.

*The structure.* One class owns the wiring, and the callers ask for a result.

```python
# Illustrative sketch, not production code.
class Report(Protocol):
    title: str
    def run(self, period: "DateRange") -> "ReportTable": ...

class ReportFactory:
    def __init__(self, sessions, bookings, maintenance):
        self._makers = {
            "FILL_RATE":          lambda: FillRateReport(sessions, bookings),
            "NO_SHOW_RATE":       lambda: NoShowRateReport(bookings),
            "EQUIPMENT_DOWNTIME": lambda: DowntimeReport(maintenance),
        }

    def kinds(self) -> list[str]:            # the menu reads this list
        return list(self._makers)

    def create(self, kind: str) -> Report:
        try:
            return self._makers[kind]()
        except KeyError:
            raise UnknownReportKind(kind)    # fail loudly, never guess
```

*Reading the UML from the code.* The screen and the job each have a dependency arrow to `ReportFactory`. The factory has a dependency arrow to each concrete report, and each concrete report realizes the `Report` interface. Callers hold only `Report`. Adding a fourth kind means one new class and one line in the table, and the menu updates itself because it reads `kinds()`. The lecture widget draws exactly this picture and lets you switch it off.

*Why a factory and not just a dictionary?* The deciding fact is the wiring. If each report needed no collaborators, a module-level dictionary of classes would be enough and a factory class would be speculative generality. Here the factory is the one place that knows which data sources each report needs, so callers never see the stores. That is a real job.

*When it is the wrong call.* If only the reporting screen ever created reports and no fourth kind were expected, a three-branch if statement in that one place is easier to read than a factory. The pattern pays for the second call site and for expected growth, not for the first.

*A definition to confirm.* "No-show rate" needs a denominator: bookings that were Confirmed when the class ended, or all bookings, including cancellations. The Booking state machine makes the numerator clear (bookings that reach NoShow), but not the denominator. Writing the report class forces that question to the surface, so log it for the sponsor instead of choosing silently.

### Problem 2: the waitlist promotion rule (Strategy)

*The force.* The Booking state machine has a transition from Waitlisted to Confirmed on the event `spotOpened`, guarded by `[next in line]`. Each waitlisted booking has its own copy of the machine, so when a seat opens every waitlisted booking is told, and only the one whose guard is true moves. But a single Booking cannot know whether it is next, because that depends on the other waitlisted bookings. Somebody else must answer the question "who is next in line for this session?" The case packet gives the rule: Elite members have priority on the waitlist, and within a priority level the earlier request wins. A seat can open for more than one reason: a confirmed member cancels, a membership is cancelled and sends `memberCancels` to its future bookings, or a manager raises a class capacity. All of them need the same answer.

*Four options.* Work from the plainest to the heaviest.

| Option | Sketch | When it is right |
|---|---|---|
| A. Inline in each trigger | An if-chain inside `cancel`, another copy in the capacity change | Not for this problem: there are several triggers, so it recreates the repeated-rule problem |
| B. One function with a sort key | `ClassSession.next_in_line()` picks the minimum by (priority, request time) | One rule, owned by the class that owns the waitlist |
| C. Strategy classes | A `PromotionPolicy` interface with `ElitePriorityThenFirstCome` and `FirstComeFirstServed` | Two or more rules need to coexist or be swapped, and each needs its own tests |
| D. Rules in configuration | A table of weights read at run time | The sponsor wants to change the rule without a release |

```python
# Option B. Illustrative sketch, not production code.
def promotion_key(b: "Booking") -> tuple:
    elite = b.member.active_membership().rules.waitlist_priority
    return (0 if elite else 1, b.created_at)     # lower sorts first

class ClassSession:
    def next_in_line(self) -> "Booking | None":
        return min(self.waitlist(), key=promotion_key, default=None)
```

```python
# Option C, if a second rule ever becomes real. Illustrative sketch.
class PromotionPolicy(Protocol):
    def next_in_line(self, waitlist: list["Booking"]) -> "Booking | None": ...

class ElitePriorityThenFirstCome:
    def next_in_line(self, waitlist):
        return min(waitlist, key=lambda b: (0 if b.priority() else 1, b.created_at), default=None)

class FirstComeFirstServed:
    def next_in_line(self, waitlist):
        return min(waitlist, key=lambda b: b.created_at, default=None)
```

*The decision.* Pulse has one rule today, and the rule is already a sort key. Choose option B and record it. The sort key function is itself a strategy, since a caller can pass any function that orders bookings, so in a language with first-class functions you get the benefit of the pattern without the classes. In Java the idiom is a `Comparator`, the textbook Strategy that the standard library has shipped for years. Move to option C at the moment a second rule is requested by a real stakeholder, for instance if a new studio wants a different rule at launch, which is a hypothetical that nobody has asked for. The refactoring is small because `next_in_line` already has one home.

*Where Strategy is clearly right.* Compare this with report export. Suppose corporate asks for every report as an on-screen table, a spreadsheet file or a printable document, chosen per request (an illustrative assumption). All three variants are live at once, and the choice is data in each request. A `ReportExporter` interface with one class per format removes an if-chain from every report. The distinction is useful in general: Strategy pays most when several variants coexist and are chosen at run time, and least when one variant is active at a time and the others are only imagined.

*What a Strategy still needs.* Somebody has to choose the strategy. For exporters that is a small lookup from the requested format, much like the report factory's table. A pattern rarely removes a decision. It moves the decision to one place.

## Workshop problems 3 to 5: Observer, Adapter and Facade

### Problem 3: equipment status changes (Observer)

*The force.* The class model has Equipment with `status`, `markNeedsMaintenance()` and `markInService()`, and MaintenanceRecord, which is append-only. When a coordinator logs an issue, three kinds of reaction are wanted. The studio's equipment coordinator should be told. The corporate equipment dashboard, which replaces the paper binder, should refresh. And corporate wants downtime figures. More reactions are plausible later, such as a message to a vendor under warranty.

*A trap in the force.* Before drawing any observer, sort the reactions with a test: if this reaction fails or is missing, is the business result wrong? Appending the MaintenanceRecord is the business result, because the downtime interval is derived from `reportedAt` and `resolvedAt`. If it were skipped, the system would lose the fact that the equipment was broken. So the record is created inside `markNeedsMaintenance` as an explicit step. The coordinator message and the dashboard refresh are side effects: if one is late, nothing the business cares about is wrong. Those two are observers. The downtime report is not a reaction at all. It is computed from the records whenever someone runs it, so it needs no notification. Pushing derived data from a subject into a counter is a design that tends to drift out of step with the records.

*The structure.* The subject keeps a list, and observers implement one interface.

```python
# Illustrative sketch, not production code.
class EquipmentObserver(Protocol):
    def on_status_change(self, event: "EquipmentStatusChanged") -> None: ...

class Equipment:
    def __init__(self, equipment_id, name):
        self.equipment_id, self.name = equipment_id, name
        self._status = Status.IN_SERVICE
        self._records: list[MaintenanceRecord] = []
        self._observers: list[EquipmentObserver] = []

    def attach(self, o: EquipmentObserver) -> None:
        self._observers.append(o)

    def mark_needs_maintenance(self, description: str, reported_at: datetime) -> None:
        if self._status is Status.NEEDS_MAINTENANCE:
            raise AlreadyFlagged(self.equipment_id)
        self._records.append(MaintenanceRecord(description, reported_at))   # the business result
        self._change_status(Status.NEEDS_MAINTENANCE, reported_at)

    def _change_status(self, new: "Status", at: datetime) -> None:
        old, self._status = self._status, new
        event = EquipmentStatusChanged(self.equipment_id, old, new, at)
        for o in list(self._observers):
            try:
                o.on_status_change(event)
            except Exception:
                log.exception("observer failed; the status change stands")
```

*Hazards that deserve a line each in the specification.* Observers are called in no guaranteed order, so none may depend on another. One failing observer must not undo the status change or stop the others, which is why the loop catches and logs. A slow observer, such as one that sends a message over a weak studio network, slows the subject when notification is synchronous, so the observer should hand the work to a queue and return. An observer must not change the subject it is watching, or a change can trigger itself. And an observer that is attached and never detached keeps the subject alive in memory.

*Production shape.* The textbook form attaches observers to each object. In a real system the Equipment object is loaded from storage on each request and discarded, so there is no long-lived object to attach to. A common variant keeps one shared publisher that observers subscribe to once at startup. The subject records an event, and the service publishes it after the change is saved. Publishing after the save matters: otherwise a coordinator gets a message about an issue that then fails to save. The next lecture on the data layer returns to why.

### Problem 4: reading the ClassSpot export (Adapter)

*The force.* The case packet says ClassSpot ends its small-business tier in a fixed number of months, that no active booking may be lost at go-live, and that conversion is phased or run in parallel. Booking history and active reservations must therefore move into PBMS. The case does not describe ClassSpot's export format, so the field names below are an illustrative assumption. The importer wants drafts shaped like PBMS bookings (member, session, a status from the Booking state machine, a creation time). ClassSpot's rows use their own names and their own state words, and the whole format is temporary.

*Why an adapter.* The importer should depend on an interface it likes, `BookingSource`, and one class should know the legacy format. When ClassSpot is gone, that class is deleted and nothing else changes. Tests can use a fake source. This is the Adapter problem: an existing thing has the wrong interface for the code that needs it.

```python
# Illustrative sketch, not production code. The ClassSpot field names are assumed.
class BookingSource(Protocol):
    def active_bookings(self) -> Iterable["BookingDraft"]: ...

_STATE_MAP = {"RESERVED": Status.CONFIRMED, "WAIT": Status.WAITLISTED}

class ClassSpotExportAdapter:
    def __init__(self, rows: Iterable[dict], rejects: list):
        self._rows, self._rejects = rows, rejects

    def active_bookings(self):
        for row in self._rows:
            if row["state"] == "CXL":
                continue                                   # history, not an active booking
            status = _STATE_MAP.get(row["state"])
            if status is None:                             # never guess a status
                self._rejects.append((row["res_id"], "unknown state " + row["state"]))
                continue
            yield BookingDraft(legacy_id=row["res_id"],
                               member_email=row["cust_email"].strip().lower(),
                               session_key=row["class_ref"],
                               status=status,
                               created_at=parse_time(row["booked_on"]))
```

*Decisions hiding in the mapping.* A ClassSpot waitlist has its own order, but PBMS orders by tier priority and then by request time. The adapter therefore keeps the original request time in `created_at` and does not copy a position, so Elite members land where the PBMS rule puts them. Rows with a state the adapter does not know go to a rejects list for a person to review, because a wrong guess would put a member in the wrong state of the Booking machine. And the import must be **idempotent**. During a parallel run the importer will be run repeatedly, so each draft carries `legacy_id` and the importer skips drafts it has already created. A second run then changes nothing.

*Adapter or facade?* Both wrap something. An adapter makes one existing interface fit the shape the client expects, which is the job here. A facade, next, gives many classes a simpler front.

### Problem 5: the check-in desk (Facade)

*The force.* Use case UC-06, Check In at Front Desk, has a main flow and two alternates: a member with no booking is offered a walk-in booking, and a member whose membership is frozen or cancelled is blocked. Doing all of that needs the membership, the booking, the session and the booking service. The case packet budgets tablets and kiosks for the front desk, so more than one front end will call these steps. If each front end carries its own copy of the sequence, they will drift apart, and the walk-in rule will behave differently on the kiosk.

*The structure.* One class offers one operation per use case and returns a result for the expected outcomes.

```python
# Illustrative sketch, not production code.
class CheckInDesk:                       # the facade over the check-in steps
    def __init__(self, store, bookings: "BookingService", transaction):
        self._store, self._bookings, self._tx = store, bookings, transaction

    def check_in(self, member_id: str, session_id: str, at: datetime) -> "CheckInResult":
        with self._tx():
            member = self._store.member(member_id)
            membership = member.active_membership()
            if not membership.is_active():                       # alternate flow 2b
                return CheckInResult.blocked(membership.status)
            booking = self._store.booking_for(member_id, session_id)
            if booking is None:                                  # alternate flow 2a
                session = self._store.session(session_id)
                return CheckInResult.walk_in_offered(session.has_space())
            booking.check_in(at)                                 # the rule lives in Booking
            return CheckInResult.checked_in(booking.booking_id)
```

*Design choices to notice.* The expected alternates, blocked and walk-in, come back as results, not exceptions, because they are part of the normal use case and the screen has a plan for each (Lecture 10A: expected situations belong in the contract). An unexpected breach, such as checking in a booking that is not Confirmed, is a precondition failure inside `Booking.check_in` and raises an error. The facade owns the sequence but none of the rules: it does not know the check-in window, which stays in `Booking` and `ClassSession`. That keeps it thin.

*The god-class risk.* A facade invites growth. If `CheckInDesk` also took payments, edited schedules and printed reports, every change to the system would touch it and it would depend on everything. The remedy is to give each use case family its own facade, so the check-in desk and the booking service stay separate and small. Count the facade's own dependencies in the review, which is the efferent coupling of Lecture 8A.

### Try it: switch the pattern on and off

The widget shows each of the five problems as a UML structure beside a code sketch. Toggle the pattern, and the structure and the code both change. Use the sliders to set how many places care and how many variants exist, and read the verdict. The numbers are a deliberately simple, illustrative cost model, not measurements, but they show the shape of the argument: the same pattern that saves several edits in one setting is pure overhead in another.

{{widget: code-uml-sidebyside | Pick one of five Pulse Fitness problems, then toggle the pattern on and off to see the UML structure and the code sketch change together. Tick the box to highlight what must change when you add the next variant, and use the two sliders to find where the pattern starts to pay.}}

## Singleton, Builder and the cost of patterns

### Singleton, and why to use it sparingly

Singleton guarantees one instance and a global way to reach it. The first half is occasionally a real rule. The second half is where the trouble starts. Take the clock. Cancel needs to know whether the class has started, and check-in needs to know whether it has ended, so a developer reaches for `Clock.get_instance().now()`.

```python
# Tempting. Illustrative sketch.
class Booking:
    def cancel(self):
        if self._session.start_time <= Clock.get_instance().now():
            raise NotCancellable("CLASS_STARTED")
```

Three costs follow. The dependency on the clock is invisible: nothing in the signature says the method reads the time, which is the hidden "common" coupling of Lecture 8A. The boundary cases cannot be tested, because a test that needs "exactly the start time" has to change a global. And "one instance" means one per process, not one for the system: when PBMS runs on several servers, as a cloud deployment for a growing chain may well do, each process gets its own singleton, so the guarantee that sounded strong is weaker than it looks.

```python
# Preferred. Illustrative sketch.
class Booking:
    def cancel(self, requested_at: datetime) -> None:
        if self._session.start_time <= requested_at:
            raise NotCancellable("CLASS_STARTED")

# At the entry point, read the time once and pass it down:
service.cancel_booking(booking_id, requested_at=datetime.now(timezone.utc))
```

Now the method says what it needs, the contract can mention `requestedAt`, and the test can pass any instant. This is dependency injection in its simplest form. If a deep class needs the time often, inject a small `Clock` object through its constructor, still without any global. Reserve a true singleton for a resource that really is single within a process and is managed by the framework or the container, not written by hand. For nearly everything else, "create it once and pass it in" gives the same single copy with none of the costs.

### Builder, when construction happens in steps

A builder collects the parts of a complex object through named steps and validates them together in `build()`. Pulse has a good candidate in report requests: a report kind, a date range, a set of studios, a grouping and an export format, with rules that span fields (the start must come before the end, and a grouping by instructor makes no sense for a downtime report).

```python
# Illustrative sketch, not production code.
class ReportRequestBuilder:
    def __init__(self, kind: str):
        self._kind, self._studios, self._group, self._range = kind, None, None, None

    def between(self, start: date, end: date): self._range = (start, end); return self
    def studios(self, *names: str):             self._studios = list(names); return self
    def group_by(self, grouping: "Grouping"):   self._group = grouping; return self

    def build(self) -> "ReportRequest":
        if self._range is None or self._range[0] > self._range[1]:
            raise InvalidRequest("a date range with start before end is required")
        if self._kind == "EQUIPMENT_DOWNTIME" and self._group is Grouping.INSTRUCTOR:
            raise InvalidRequest("downtime cannot be grouped by instructor")
        return ReportRequest(self._kind, self._range, self._studios or ALL_STUDIOS, self._group)
```

Whether this is worth it depends on the language and the flow. In Python or Kotlin, named arguments with defaults and a validation step in the constructor give you most of the benefit with no extra class, and a builder would be overkill. The builder earns its place when the object is assembled over time, for example by a report wizard that collects one choice per screen, because the builder can hold the half-finished request and validate only at the end. The object is then never visible in an invalid state, which makes the builder a natural home for cross-field invariants.

### Anti-patterns and over-engineering

Patterns fail in recognizable ways. Learn the names, because naming a problem in a review is half of fixing it.

| Anti-pattern | What it looks like at Pulse | Better move |
|---|---|---|
| Golden hammer | Every design question is answered with Observer, because it was the last pattern learned | Run the five questions; accept "no pattern" |
| Speculative generality | `PromotionPolicy` with one implementation and no second one requested | Write the plain function; refactor at the second real variant |
| Singleton as global variable | A `Clock` or `Settings` reached from deep in the domain | Pass it in or inject it |
| God facade | `CheckInDesk` also takes payments and prints reports | One facade per use case family; count its dependencies |
| Observer spiral | An equipment observer that edits Equipment, triggering itself | Observers read and react; they never change the subject |
| Ceremony factory | A factory whose `create` only calls a constructor with no choice | Call the constructor |
| Leaky adapter | `ClassSpotRow` types visible in the Booking class | Convert at the boundary; the domain sees only its own types |
| Pattern names as class names | `ReportFactoryManagerStrategyFactory` | Name classes for the business meaning |

Speculative generality is the term Martin Fowler's catalog of code smells gives to structure built for needs that never arrive, and a related guideline, the rule of three, says to tolerate duplication until the third occurrence and refactor then, when the real shape of the variation is visible. They are heuristics, not laws. Where a force is documented in the case packet, as with the priority waitlist, you may act on the second occurrence or even the first. The deletion test is a useful final check on any pattern: imagine removing it, and ask what gets worse. If the answer is "nothing yet," you have found over-engineering.

### A pattern budget for the Pulse booking core

Putting the whole workshop into one table shows the result a reviewer wants to see, which is a mix of adopted, deferred and rejected.

| Problem | Decision | Reason |
|---|---|---|
| Report creation | Factory, adopted | Two call sites, wiring knowledge, growing list |
| Waitlist promotion | Sort key now, Strategy classes deferred | One rule; the second is hypothetical |
| Report export formats | Strategy, adopt if requested | Variants would coexist per request |
| Equipment status changes | Observer for the coordinator message and the dashboard; record and downtime report not observers | Side effects versus business result and derived data |
| ClassSpot export | Adapter, adopted | Foreign format, temporary, must be isolated |
| Check-in console | Facade, adopted, one per use case family | More than one front end |
| Current time | Singleton rejected; pass the time in | Testability and honesty of signatures |
| Report requests | Builder only if a wizard is built | Otherwise named arguments and a constructor check |

## Writing a method specification

### The parts of the specification

Lecture 10A introduced the method specification as four parts: general information, events, message passing and algorithm. A specification that a tester and a reviewer can also use needs the contract and the error policy written next to them, so this workshop uses seven parts. Check the exact form of the specification in your edition of the textbook (DWT), because the layout differs between editions. The seven parts below contain the four that the deck names, plus the three the lecture asks the designer to decide.

| Part | What it records | Where it comes from |
|---|---|---|
| 1. General information | Name, class, visibility, parameters with types, return type, the use case or requirement it serves | Class diagram and use case |
| 2. Triggering events | What starts the method: a person's action, a message, or the passage of time | Use case flow, state machine events, screen design |
| 3. Message passing | Messages received and messages sent, with arguments and returns, in order | Sequence diagram |
| 4. Algorithm | Numbered steps, decisions and loops in structured English or a decision table | Activity diagram and the guards of the state machine |
| 5. Contract | Preconditions, postconditions and the class invariants the method must preserve | State machine guards, use case alternates, business rules |
| 6. Error handling | For each way the contract can fail: who detects it, the response and the state afterward | Alternate flows and the violation policy of Lecture 10A |
| 7. Notes and open questions | Assumptions, conflicts between models, decisions needing a stakeholder | The consistency check against the other models |

{{svg: w10b-spec-sources.svg | A two-column diagram. On the left are the models you already have: class diagram, use case and state machine, sequence diagram, activity diagram, and contract with the violation policy. On the right are the seven parts of a method specification, with arrows from each model to the parts it supplies | Each part of a method specification is lifted from a model you already built. The consistency check runs the other way: every line of the specification must be found in a model.}}

The rule that makes this efficient is that you should almost never invent content for a specification. You lift it from a model and check it. If a message in part 3 does not appear in the sequence diagram, either the specification is wrong or the diagram is missing something. The same holds for each step in part 4 against the activity diagram and each guard in part 5 against the state machine.

### A complete example: Booking.checkIn

Start with a small operation so that the form is clear. The operation is `Booking.checkIn(at : DateTime)`, called from the check-in desk of Problem 5.

| Part | `Booking.checkIn` |
|---|---|
| 1. General information | `+ checkIn(at : DateTime) : void` on Booking. Serves UC-06, Check In at Front Desk, and the requirement for a real-time authoritative booking list at the front desk. Raises `NotCheckInable(reason)` when the contract is broken. |
| 2. Triggering events | The front-desk associate selects a member from today's roster and taps Check In (a person's action). In the Booking state machine this is the event `checkIn` on the transition Confirmed to CheckedIn. The time event `classEnds` is a separate trigger handled elsewhere. |
| 3. Message passing | Received: `checkIn(at)` from the check-in desk. Sent: `isOnDay(at)` to ClassSession, returns Boolean; `hasEnded(at)` to ClassSession, returns Boolean; then the status-change announcement to the booking's observers. |
| 4. Algorithm | 1. If the status is not Confirmed, refuse with WRONG_STATE. 2. If the class is not on the day of `at`, refuse with NOT_CLASS_DAY. 3. If the class has ended at `at`, refuse with CLASS_ENDED. 4. Set the status to CheckedIn. 5. Announce the change. |
| 5. Contract | Pre: status is Confirmed, and `at` is on the class day and before the class ends. Post: status is CheckedIn, and the seats taken by the session are unchanged. Invariant preserved: seats taken never exceed capacity. |
| 6. Error handling | Three refusals as in the algorithm. Each leaves the booking unchanged and returns the reason to the check-in desk, which shows it to the associate. |
| 7. Notes | Open question: UC-06 step 2 says the class must not have started, but the state machine says before class end. See below. |

The algorithm in the table is short enough for numbered steps. When there are several conditions, a **decision table** guarantees that no combination is forgotten. Evaluate the conditions in the order shown, since the first false one decides the outcome.

| Status is Confirmed | At is on class day | Class has not ended | Outcome |
|---|---|---|---|
| No | any | any | Refuse WRONG_STATE |
| Yes | No | any | Refuse NOT_CLASS_DAY |
| Yes | Yes | No | Refuse CLASS_ENDED |
| Yes | Yes | Yes | Status becomes CheckedIn |

Two reasoning steps in the table deserve attention. First, the frame condition. Both Confirmed and CheckedIn bookings occupy a seat in the ClassSession invariant of Lecture 10A, so moving from one to the other leaves the seat count unchanged, and the postcondition says so in one clause. Second, the conflict in part 7. The use case written for Assignment 3 says the system verifies that the class "has not yet started," while the canonical state machine allows check-in "on class day, before class end." A member who arrives five minutes late is refused under one reading and admitted under the other. This is a genuine inconsistency between models, found only because the specification forced a precise answer. The state machine is the canonical lifecycle, so the specification follows it and logs a change request to the use case, plus a question for the front-desk stakeholders about whether late arrival should be allowed. The spec does not quietly pick the answer it prefers.

Check how well the specification is traceable. Every message in part 3 must appear in the Lecture 7A style of sequence diagram, and `isOnDay` and `hasEnded` mean ClassSession needs those two operations and an end time, which it can derive from `startTime` and a duration. That is the sufficiency check of Lecture 10A, applied from the other direction.

## Contracts, OCL and error handling for booking operations

### Contracts in OCL style

Lecture 10A introduced the Object Constraint Language and its operator families. Here we apply it to the booking operations and read what it reveals. The examples follow OCL's syntax but, as in Lecture 10A, write `Confirmed` for what strict OCL spells `BookingStatus::Confirmed`, and they have not been run through an OCL checker. Verify the exact syntax with a tool before relying on it.

```
context Booking::checkIn(at : DateTime)
pre  inState:   status = Confirmed
pre  inWindow:  session.isOnDay(at) and not session.hasEnded(at)
post checkedIn: status = CheckedIn
post seatsKept: session.seatsTaken() = session.seatsTaken@pre()

context ClassSession::nextInLine() : Booking
pre:  waitlist()->notEmpty()
post: waitlist()->includes(result)
post: waitlist()->forAll(w | w <> result implies
        (result.priority() > w.priority() or
         (result.priority() = w.priority() and result.createdAt <= w.createdAt)))

context ClassSession
inv seatsWithinCapacity: seatsTaken() <= capacity
inv waitlistOnlyWhenFull: waitlist()->notEmpty() implies seatsTaken() = capacity
inv oneLiveBookingEach:  bookings->select(b | b.status <> Cancelled and b.status <> NoShow)
                                 ->isUnique(b | b.member)
```

Naming the clauses, as in `inWindow`, makes failure messages and tests easier to read. In `nextInLine`, `priority()` is a derived query that returns 1 for an Elite member and 0 otherwise, and `waitlist()` returns the Waitlisted bookings of the session as a sequence. The postcondition says exactly what the sort key did: nobody on the waitlist outranks the result, and ties go to the earlier request. The third invariant is a design rule, one live booking per member per session, that the case packet does not state outright, so it is an assumption to confirm with stakeholders.

### What the contracts reveal

Reading the invariants as requirements finds work that the models did not list.

The invariant `waitlistOnlyWhenFull` says a session never has waiting members while a seat is empty. At rest, after every operation, that must hold. Trace what could break it. A cancellation frees a seat, but the cancel operation promotes the next booking, so it holds. A capacity increase also adds seats, and no operation in the class model promotes anyone when it happens. Writing the invariant therefore reveals a missing operation, which the in-class activity asks you to specify. Without the contract, the gap would surface as a member who stays on a waitlist while the class has empty seats.

The `nextInLine` contract calls `member.activeMembership()`. The class model has Member and Membership but no query for the current one, because a member may hold several over time. The specification found a small missing operation, exactly as the sufficiency pass of Lecture 10A predicts.

### From contract to code and tests

A contract becomes code in three ways, chosen by who can break it. A precondition that a person can break, such as checking in a late arrival, becomes a guard clause that raises a specific error. A postcondition or invariant that only a defect can break becomes an assertion, because a failure means a bug in the supplier. And every clause becomes at least one test.

```python
# Illustrative sketch, not production code.
def check_in(self, at: datetime) -> None:
    if self._status is not Status.CONFIRMED:                 # pre inState
        raise NotCheckInable("WRONG_STATE", self._status)
    if not self._session.is_on_day(at):                      # pre inWindow, first half
        raise NotCheckInable("NOT_CLASS_DAY")
    if self._session.has_ended(at):                          # pre inWindow, second half
        raise NotCheckInable("CLASS_ENDED")
    seats_before = self._session.seats_taken()
    self._change_status(Status.CHECKED_IN, at)               # post checkedIn
    assert self._session.seats_taken() == seats_before       # post seatsKept
```

The tests come straight from the decision table and from the boundaries. Check in at one minute before the class ends: accepted. Check in at exactly the end time: refused, because the precondition says "not ended" and the end instant counts as ended, a choice the contract makes explicit and the code must honor. Check in a Waitlisted booking: refused with WRONG_STATE. Check in on the day before: refused with NOT_CLASS_DAY. Five minutes of contract writing produced the whole test list. One caution about assertions: some languages, Python included, can disable them, so they catch bugs during development and testing and are not the mechanism that protects members in production.

### The error handling policy

Lecture 10A named three honest responses to a violation: refuse the call, tell the person, or widen the contract so the case is no longer a violation. For booking operations, write the policy as a table, with one row per way the contract can fail.

| Failure | Detected by | Response | State afterward |
|---|---|---|---|
| Booking not found | Facade, on lookup | Refuse with NOT_FOUND; the screen offers to refresh the list | Nothing changed |
| Cancel after the class has started | `Booking.cancel` precondition | Refuse with CLASS_STARTED; the screen explains and offers no retry | Booking unchanged |
| Cancel a booking already cancelled (double tap, or two devices) | `Booking.cancel` precondition | Refuse with ALREADY_CANCELLED and show the current status | Booking unchanged |
| Check in outside the window | `Booking.checkIn` precondition | Refuse with the reason; the associate decides what to do | Booking unchanged |
| Two requests for the last seat | The transaction that checks and adds | One succeeds; the other is waitlisted by the normal rule | Invariant intact |
| Observer fails during notification | The publishing loop | Log it, continue with the others, never undo the business change | Business change stands |
| Seat count exceeds capacity | Invariant assertion | Fail loudly, roll back, alert the team | Defect, not user error |

A few rules sit behind the table. A check and the change it protects must happen as one indivisible unit, a transaction, otherwise two requests can both pass the check. Notifications go out after the change is saved, so a rollback never leaves a message that describes something that did not happen. Retried operations should be idempotent where possible: for cancel, the second tap is refused with a clear reason instead of changing anything. The details of transactions belong to the data management layer, the topic of the next lecture, but the specification must state the requirement now so the data designers know it.

## Pulse Fitness worked example

This Pulse Fitness example writes the full specification for the cancel operation, the busiest of the booking operations, and records the pattern decisions behind it. The source models are the Cancel a Booking use case and its activity and sequence diagrams from Lecture 7A, the Booking state machine, and the class model. Any behavior that the case packet does not state, such as the rule that a waitlisted member may cancel after the class has started, is a design assumption and is marked as one.

**The models it must agree with.** The Booking state machine allows Confirmed to Cancelled on `memberCancels` only before class start, Waitlisted to Cancelled on `memberCancels` with no guard, and Waitlisted to Confirmed on `spotOpened` when the booking is next in line. The use case adds that when a seat is freed and a waitlist exists, the first waitlisted member is confirmed and told, and the cancelling member gets a receipt at the same time.

**The sequence of messages.** The sequence diagram below is the source for part 3 of the specification.

{{svg: w10b-cancel-sequence.svg | UML sequence diagram with lifelines MemberApp, BookingService, the cancelled Booking, ClassSession, the next waitlisted Booking and BookingEvents. MemberApp sends cancelBooking. BookingService asks the booking isConfirmed, sends cancel, then in an optional fragment guarded by the booking having held a seat asks ClassSession for nextInLine and, in a nested optional fragment guarded by a next booking existing, sends confirm to it. After the changes are saved BookingService publishes the events to BookingEvents and returns the outcome to MemberApp | The message passing for BookingService.cancelBooking. The two optional fragments are the waitlist promotion, and the publish message comes last, after the changes are saved.}}

**The algorithm.** The activity diagram is the source for part 4. Its decisions are the guards of the state machine, and its last two actions are the ones that people forget.

{{svg: w10b-cancel-activity.svg | UML activity diagram for cancelling a booking. After loading the booking there is a decision on whether it exists, then a decision on whether it is cancellable, each with a refusal branch. The booking is cancelled, then a decision on whether it held a seat and a waitlist exists leads to confirming the next in line, a merge, saving the changes as one unit, publishing events after the save, and returning the outcome | The algorithm for cancelBooking. The refusals leave everything unchanged, the promotion happens before the save, and publishing happens after it.}}

**The specification.**

| Part | `BookingService.cancelBooking` |
|---|---|
| 1. General information | `+ cancelBooking(bookingId : String, requestedAt : DateTime) : CancelOutcome` on BookingService, the facade over booking steps. `CancelOutcome` holds the cancelled booking's identifier and, if a waitlisted member was promoted, that booking's identifier. Serves the Cancel a Booking use case. Raises `NotFound` and `NotCancellable(reason)`. |
| 2. Triggering events | The member taps Cancel on an upcoming booking in the member app (a person's action). In the Booking state machine this raises `memberCancels` on the cancelled booking and, if a seat is freed, `spotOpened` on the next waitlisted booking. |
| 3. Message passing | Received: `cancelBooking(bookingId, requestedAt)` from MemberApp. Sent, in order: `isConfirmed()` to the booking, returns Boolean; `cancel(requestedAt)` to the booking; if it held a seat, `nextInLine()` to the ClassSession, returns a Booking or nothing; if there is one, `confirm()` to it; after the save, `publish(events)` to BookingEvents; the outcome back to MemberApp. |
| 4. Algorithm | 1. Load the booking and its session; if the booking does not exist, refuse with NOT_FOUND. 2. Note whether the booking is Confirmed, since only a Confirmed booking holds a seat. 3. Cancel the booking; it refuses unless it is Waitlisted, or Confirmed with the class not yet started. 4. If it held a seat, ask the session for the next in line, and if there is one, confirm that booking. 5. Save every change as one unit. 6. After the save, publish the status changes: the cancelling member's receipt, the promoted member's seat-opened message, and the counters. 7. Return the outcome. |
| 5. Contract | See the OCL below. Invariants preserved: seats taken never exceed capacity; a waitlist exists only while the session is full. |
| 6. Error handling | Booking not found: refuse NOT_FOUND. Cancel after class start, or a booking already Cancelled or in any other state: refuse with CLASS_STARTED, ALREADY_CANCELLED or WRONG_STATE, changing nothing. A failure while saving: roll back everything, so no one is promoted by half a transaction, and report a retryable error. A failing observer: log it and continue, since the cancellation stands. |
| 7. Notes | The use case checks the class start for every cancel, while the state machine applies that guard only to Confirmed bookings. The specification follows the state machine, so a Waitlisted booking may be cancelled after the class starts, which is harmless because it holds no seat. Log it for the sponsor. Requires new queries on the class model: `Booking.isConfirmed()`, `ClassSession.nextInLine()`, `ClassSession.waitlist()`, `ClassSession.seatsTaken()` and `Member.activeMembership()`. |

```
context BookingService::cancelBooking(b : Booking, requestedAt : DateTime) : CancelOutcome
pre  cancellable: b.status = Waitlisted
                  or (b.status = Confirmed and b.session.startTime > requestedAt)
post cancelled:   b.status = Cancelled
post promoted:    (b.status@pre = Confirmed and b.session.waitlist()@pre->notEmpty())
                  implies b.session.nextInLine@pre().status = Confirmed
post seatCount:   b.session.seatsTaken() =
                    b.session.seatsTaken@pre()
                    - (if b.status@pre = Confirmed and b.session.waitlist()@pre->isEmpty()
                       then 1 else 0 endif)
```

Read `seatCount` slowly, because it is the clause that catches the classic bug. If the cancelled booking held a seat and someone was promoted, one seat was freed and one was taken, so the net change is zero. If it held a seat and nobody was waiting, the count falls by one. If it was only Waitlisted, the count does not change. A version of the code that frees the seat but forgets to promote would fail this postcondition in the first scenario, and a version that promotes without cancelling would fail it in the second.

**The implementation sketch.** The code mirrors the algorithm, step for step.

```python
# Illustrative sketch, not production code.
def cancel_booking(self, booking_id: str, requested_at: datetime) -> "CancelOutcome":
    with self._transaction():
        booking = self._store.booking(booking_id)        # raises NotFound
        session = booking.session
        held_seat = booking.is_confirmed()               # step 2
        booking.cancel(requested_at)                     # step 3, may raise NotCancellable
        promoted = None
        if held_seat:                                    # step 4
            promoted = session.next_in_line()
            if promoted is not None:
                promoted.confirm()                       # Waitlisted to Confirmed on spotOpened
        events = booking.drain_events() + (promoted.drain_events() if promoted else [])
    self._events.publish(events)                         # step 6, after the save
    return CancelOutcome(booking_id, promoted.booking_id if promoted else None)
```

**The pattern decisions.** The specification is also the right place to record which patterns the design uses and which it declines.

| Decision | Choice | Reason |
|---|---|---|
| Entry point | The booking facade, `BookingService` | The member app and the front-desk console both cancel; one sequence, one place |
| Waitlist promotion | An explicit step using `nextInLine()`, not an observer | If promotion were missed, the business result would be wrong, so it cannot be an optional reaction |
| Receipts, seat-opened messages and counters | Observers, published after the save | Side effects; their failure must not undo the cancellation |
| Payment adapter | Not involved | The case packet states no cancellation fee, so cancelling touches no money (an assumption to confirm) |
| Singleton clock | Rejected | `requestedAt` is a parameter, so the boundary at the exact start time can be tested |
| Builder | Not used | Two parameters and no options |

**The consistency check.** Run the specification against the four models in five minutes.

| Model | Check | Finding |
|---|---|---|
| State machine | Every state change in the algorithm is a transition that exists | Confirmed to Cancelled, Waitlisted to Cancelled and Waitlisted to Confirmed all exist; no new state or transition is needed |
| Sequence diagram | Every message in part 3 is on the diagram, in order | They match; the publish message is last because it follows the save |
| Activity diagram | Every decision in part 4 is a decision node | The refusals and the promotion test match |
| Class model | Every operation called exists | Five queries are new and are logged for the class model owner |

The check found one conflict between models, the start-of-class guard, and five operations the class model lacked. That is a normal and good result for a specification pass.

## Common mistakes

- Choosing the pattern first and finding a problem for it afterward. Write the force in one sentence, count the places, and compare with the plain alternative before any class is drawn.
- Turning every reaction into an observer, including steps that are the business result. If the system is wrong when the reaction is missing, make it an explicit step. Derived values such as downtime should be computed from the records, not pushed into counters.
- Reaching for a Singleton, or a global clock or settings object, for convenience. The dependency becomes invisible, boundary cases become untestable, and "one instance" means one per process once the system runs on several servers.
- Writing a method specification from memory instead of lifting it from the models. Every message, decision and guard should be found in the sequence diagram, the activity diagram or the state machine, and conflicts between models should be logged, not silently resolved.
- Leaving out the failure paths: no error handling table, notifications sent before the change is saved, or a precondition that the method quietly repairs instead of refusing.

## Check yourself

{{check
q: The corporate reporting screen and a monthly report job both need to create one of three report kinds, each wired to different data sources, and a fourth kind is expected. Which pattern fits best?
a: Singleton, to hold the single list of report kinds
a: Factory, so one class owns the wiring and both callers ask for a report by kind | correct
a: Adapter, to convert the reports to a common interface
a: Observer, so the reports notify the screen when created
why: Several callers choose among kinds, each needing different collaborators, and the list is growing. That is the Factory problem. Nothing here has an incompatible interface, and nothing needs to react to a change.
}}

{{check
q: When equipment is flagged as needing maintenance, which of these should be an explicit step inside markNeedsMaintenance and not an observer?
a: Sending the coordinator a message
a: Refreshing the corporate equipment dashboard
a: Appending the MaintenanceRecord | correct
a: Updating a banner on the coordinator's tablet
why: The record is the business result, since downtime is derived from it. If it were missing, the system would be wrong. The message, the dashboard and the banner are side effects that can fail without making the stored facts wrong.
}}

{{check
q: Booking.checkIn has the precondition "the class has not ended at the time at". A member is checked in at exactly the class end time. What does the contract say?
a: The call is refused, because the end instant counts as ended | correct
a: The call is accepted, because the class has not yet finished
a: The call is accepted and the booking becomes NoShow
a: The contract does not say, so the code may choose
why: The contract treats the end instant as ended, so the precondition is false and the guard clause refuses with CLASS_ENDED. Stating the boundary in the contract is what makes the behavior testable and the same on every front end.
}}

{{check
q: A team makes AppClock a Singleton and says it guarantees one clock for the whole of PBMS. PBMS later runs on three servers. What is actually guaranteed?
a: One clock for the entire system, because the pattern forces it
a: One clock per database, because data is shared
a: Nothing, because Singleton stops working on more than one server
a: One clock per server process, so each server has its own | correct
why: A singleton is one instance within a process. Several processes each create their own, so the guarantee is weaker than it sounds. Passing the time in as a parameter avoids the question.
}}

{{check
q: Which part of a method specification is lifted mainly from the sequence diagram?
a: The algorithm steps and decisions
a: The messages received and sent, with arguments and returns | correct
a: The preconditions
a: The error handling table
why: The arrows into and out of the method's lifeline are the message passing. The algorithm comes mainly from the activity diagram, the contract from guards and business rules, and the error table from alternate flows and the violation policy.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 3 or 4 students.

**Scenario.** A Pulse studio manager raises the capacity of an upcoming yoga session from 20 to 23 while 5 members are on the waitlist. The invariant "a waitlist exists only while the session is full" says those members should now be confirmed, but no operation in the class model does this. Your team specifies the missing operation, `ClassSession.raiseCapacity(newCapacity : Integer, requestedAt : DateTime)`, called through the booking facade. Use the Booking state machine, the `nextInLine()` contract and the cancel specification as your models.

**Steps**

1. (0 to 5 minutes) State the force in one sentence and run the five questions: what varies, where it hurts, the plain alternative, the cost, and whether a pattern is needed. Decide whether this operation needs any new pattern, and say so even if the answer is no.
2. (5 to 12 minutes) Fill in parts 1 to 3 of the specification: general information, the triggering event and the ordered messages sent. Decide which messages are explicit steps and which reactions are observers.
3. (12 to 19 minutes) Write part 4 as numbered steps with the repetition made explicit, because 3 seats can free at once and 5 are waiting. Check that each promotion is a transition that exists in the state machine.
4. (19 to 25 minutes) Write the contract in OCL style: a precondition (decide what happens when `newCapacity` is not higher than the current one), a postcondition that says how many bookings are promoted, and the invariant that must hold afterward. Then write a three-row error handling table.
5. (25 to 30 minutes) Swap pages with another team. Find one gap or conflict in their page and write it in part 7 as an open question.

**Deliverable:** One to two pages per team: the force sentence and pattern decision, the seven-part specification, and the error handling table, with the other team's open question added at the end.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | The messages, algorithm and OCL agree with each other and with the state machine; promotions follow `nextInLine()`; the postcondition counts correctly | 10 |
| Pulse Fitness fit | The page uses the real session, the Elite priority rule and the case packet constraints, and records a pattern decision with a reason | 8 |
| Clarity | Parts are complete and readable, each error has a response and a final state, and the open question is specific | 7 |

## Summary

A pattern is a response to a force, so the workshop method is to state the force, count the places it hurts, write the plain alternative and weigh the cost before drawing any class. Applied to Pulse Fitness, that reasoning produced a report factory that owns data wiring, a waitlist rule that stays a sort key until a second rule is real, an equipment observer that reacts through side effects while the maintenance record stays an explicit step, a ClassSpot adapter that is idempotent and isolates a temporary format, and a check-in facade that returns results for expected outcomes. Singleton was declined in favor of passing the time in, Builder was reserved for step-by-step construction, and a list of anti-patterns shows how each good idea goes wrong. A method specification has seven parts, each lifted from a model: general information, events, message passing, algorithm, contract, error handling and open questions. Contracts in OCL style turn into guard clauses, assertions and tests, and they reveal missing operations and conflicting models. The cancel specification shows the whole process on the busiest booking operation.

## What's next

Lecture 11A moves to the data management layer: persistence, files, and relational and NoSQL databases. The sketches in this lecture used a vague `store` and a `transaction`, and Lecture 11A turns them into real choices. It also explains why an object loaded from storage on each request changes how Observer is wired, and why a check and a change must be one indivisible step. Assignment 5 is assigned in Week 11, and its pattern part asks you to apply two patterns to scenarios of your own. Choose your own scenarios from the case packet instead of reusing the ones from either lecture of this week: not the membership factory, notification channels, booking observer, payment adapter or booking facade of Lecture 10A, and not the report factory, waitlist promotion rule, equipment observer, ClassSpot adapter or check-in desk of this lecture. Write each answer the way this lecture wrote its problems: the force, the plain alternative, the structure with named classes, and one cost. Read the assignment page ahead of time so you notice good scenarios as you work.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, the chapter on class and method design: the specification steps, design patterns, contracts and the method specification. Check the layout of the method specification form in your edition.
- Gamma, Helm, Johnson and Vlissides (1994), *Design Patterns*: the Gang of Four catalog that defines the Factory, Singleton, Builder, Facade, Adapter, Strategy and Observer patterns used here.
- Fowler, *Refactoring*: the catalog of code smells, including speculative generality, and the rule of three for deciding when duplication has earned a refactoring.
- Brown, Malveau, McCormick and Mowbray (1998), *AntiPatterns*: the source of named bad solutions such as the golden hammer.
- Meyer (1992), "Applying Design by Contract," *IEEE Computer*: preconditions, postconditions and invariants as a contract between caller and supplier.
- Warmer and Kleppe, *The Object Constraint Language*, and the Object Management Group's OCL specification: the reference for the constraint syntax.
- Pulse Fitness Case Packet v1.0, the Assignment 3 and Assignment 4 solution keys, Lectures 7A and 7B, Lecture 10A and the Assignment 5 page: the use cases, class model, state machines and the pattern-application task that this lecture prepares for.
