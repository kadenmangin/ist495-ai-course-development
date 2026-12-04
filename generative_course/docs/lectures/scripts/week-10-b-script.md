# Week 10 · Lecture B script: Applying patterns and writing method specifications (workshop)

STATUS: gap-filled, review needed
WORDS: 8401
RUNTIME: 61:56

## SEGMENT 1 [cold-open]: The design review where nobody could say why
### Scene 1  ·  00:00 to 01:05  ·  65 sec  ·  ~156 words
VISUAL: [slide] A design review slide for the Pulse Fitness cancel feature lists six pattern names in a column: Singleton, Factory, Observer, Strategy, Facade, Adapter. A sponsor's speech bubble covers the column with one question. A small label reads "illustrative scenario".
MOTION: The six names stack in one by one on "six pattern names"; the speech bubble slides over them on "one question"; the column fades to grey on "nobody answered".
AVATAR: Full-screen presenter for the opening lines, then picture-in-picture bottom-right. Warm and a little wry.
CAPTION NOTES: Spell "Pulse Fitness" exactly. Expand PBMS as Pulse Booking and Membership System on first use. This story is invented for the course.
NARRATION: Picture a design review for the cancel button in the Pulse Booking and Membership System, the system we call PBMS. A developer puts up one slide with six pattern names on it. Singleton, Factory, Observer, Strategy, Facade and Adapter. She is proud of it, and every name is spelled correctly. The sponsor, who has a fixed budget and a deadline that does not move, asks one question. For each of these, what problem does it solve here, and what is the plain code we would write instead? The room goes quiet. Nobody answered, because nobody had started from a problem. They had started from a vocabulary. Lecture ten A gave you that vocabulary. Today is a workshop, and the skill we practice is the sponsor's question. We will choose patterns for real Pulse Fitness problems with reasons, decline some on purpose, and then write the method specifications that a programmer and a tester can both trust.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:05 to 02:00  ·  56 sec  ·  ~135 words
VISUAL: [slide] Five objectives build one at a time. A badge in the corner reads "Workshop" and a tag reads "Next: 11A data management layer".
MOTION: Each objective builds in on its number; the workshop badge pops on "workshop".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Spell "Factory, Strategy, Observer, Adapter, Facade, Singleton". Expand OCL as Object Constraint Language.
NARRATION: By the end of this workshop you should be able to do five things. First, choose a pattern, or no pattern, for a Pulse Fitness design problem by stating the force, comparing the pattern with the plainest alternative, and recording the decision. Second, apply Factory, Strategy, Observer, Adapter and Facade to the booking and membership design, and write a short code sketch that says the same thing as the diagram. Third, recognize misused Singleton, speculative generality and other anti patterns, and say what to do instead. Fourth, write a complete method specification for a booking operation, with events, messages from the sequence diagram, an algorithm from the activity diagram, and an error handling policy. Fifth, write preconditions, postconditions and invariants in Object Constraint Language style, and turn them into guard clauses, assertions and test cases.
TRANSITION: Cut.

## SEGMENT 3 [content]: Choosing patterns by reasoning
### Scene 3  ·  02:00 to 03:04  ·  63 sec  ·  ~153 words
VISUAL: [side-by-side] Two sticky notes. Left, crossed out: "We should use a factory." Right, kept: "Two places create reports, each kind needs different data, a fourth kind is likely." Under the right note, three tick marks labelled where, how often, evidence.
MOTION: The left note is struck through on "not a design statement"; the right note slides in on "Notice what it contains"; the three ticks land on "several places".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "Factory". Say "ten A" for the earlier lecture.
NARRATION: Lecture ten A described seven patterns, each with a problem it solves. The workshop habit runs that sentence in the other direction. You begin with a pressure on the design, which we call a force, and only then ask whether a known structure answers it. We should use a factory is not a design statement. Two different parts of the system create reports, each kind needs different data sources, and a fourth kind is likely, that is one. Notice what it contains. It says there are several places, that they must agree with each other, and that the list is about to grow. That is the evidence a factory might help. A good force statement names what varies or what hurts, where it happens and how often. A weak one names a solution. The difference matters, because a force can be argued with, checked against the code, and withdrawn if the facts change.
TRANSITION: Cut.

### Scene 4  ·  03:04 to 03:57  ·  53 sec  ·  ~128 words
VISUAL: [slide] A banner reads "Different problems on purpose". Left, a greyed list of the lecture ten A examples: membership, notification, booking, payment, booking facade. Right, the five workshop problems: reports, waitlist promotion, equipment status, ClassSpot import, check-in desk.
MOTION: The left list greys out on "already used"; the right list builds line by line on "different problems"; a pencil icon appears on "scenarios of your own".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "ten A" and "assignment five". Spell "ClassSpot".
NARRATION: One note before we start. Lecture ten A already used a membership factory, a notification strategy, a booking observer, a payment adapter and a booking facade. Today deliberately works on different problems. We will look at report creation, the waitlist promotion rule, equipment status changes, the import of ClassSpot data, and the check in desk. There is a reason for that. Assignment five asks you to apply patterns to scenarios of your own, drawn from the case packet. When you get there, do not reuse an example from either lecture. Pick your own, and use the reasoning in this workshop as the template. If you copy my scenario you will copy my conclusion, and the point of the exercise is the thinking that gets you to a conclusion.
TRANSITION: Dissolve.

### Scene 5  ·  03:57 to 04:50  ·  53 sec  ·  ~129 words
VISUAL: [chart] A five row table builds: question, what to look for, Pulse Fitness evidence. Rows: what varies and who says so; in how many places does it hurt; what is the plain alternative; what does the pattern cost; can the decision wait.
MOTION: Rows build in order on "first", "second" and "third"; the plain alternative row is highlighted on "before the cost of the pattern".
AVATAR: Picture-in-picture bottom-right, methodical.
CAPTION NOTES: None.
NARRATION: Take every candidate through five questions, in a fixed order. First, what varies, and who says so? You want a requirement, a stakeholder statement or a repeated change. A guess does not count. For Pulse Fitness the case packet gives real forces, such as cross studio reports, a priority waitlist for the top tier, and a legacy system whose data must be converted. Second, in how many places does it hurt? Count call sites, branches and copies. Third, what is the plain alternative? The simplest code that works, such as an if statement, a function, a dictionary or a direct method call. Notice that the plain alternative comes before the cost of the pattern. If you price the pattern first, you will always find a way to justify it.
TRANSITION: Cut.

### Scene 6  ·  04:50 to 05:49  ·  59 sec  ·  ~143 words
VISUAL: [diagram-build] The questions table stays at the left edge. At the right, a balance scale builds: one pan labelled "pain across several places and real change", the other "extra classes, indirection, learning time". A third card reads "Tie: choose the plain alternative".
MOTION: The left pan drops on "several places"; the right pan rises on "learning time"; the tie card stamps on "tie".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Fourth, what does the pattern cost? Extra classes, extra indirection, harder debugging, and learning time for new people. At Pulse that last cost is real, because front desk systems and part time developers turn over, so structure must be quick to learn. Fifth, can the decision wait? Ask whether adopting the pattern later would be cheap, and what evidence would trigger it. A second waitlist rule that nobody has requested is a hypothetical, so classes for it can wait for the second real rule. Now weigh. A pattern earns its place when question two shows several places, or question one shows real change, and when the cost in question four is smaller than the pain. If every answer is one place and no change expected, the plain alternative wins. Writing that down is a legitimate design result. A tie also goes to plain.
TRANSITION: Dissolve.

### Scene 7  ·  05:49 to 06:45  ·  55 sec  ·  ~134 words
VISUAL: [diagram-build] The site diagram w10b-pattern-map builds panel by panel: report factory, waitlist promotion on ClassSession, equipment observer, ClassSpot adapter, check-in desk facade, and a sixth panel listing what was declined or deferred.
MOTION: Panels appear one at a time on "reports are requested", "owns the waitlist", "status matters to several parties", "does not own the other side" and "front ends meet".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "ClassSession", "ClassSpot" and "CheckInDesk".
NARRATION: Here is the whole map before we visit each problem. The five patterns do not form a layer of their own. Each one attaches to a named relationship in the class model you already built. The factory sits where reports are requested. The waitlist promotion rule hangs off ClassSession, because ClassSession owns the waitlist. The observer hangs off Equipment, whose status matters to several parties. The adapter sits at the one boundary where Pulse deliberately does not own the other side, the ClassSpot export. And the facade sits where several front ends meet the same check in steps. The sixth panel is as important as the other five. It lists what was declined or deferred, because a good design review ends with a mix of adopted, deferred and rejected patterns, not a full set.
TRANSITION: Cut.

### Scene 8  ·  06:45 to 07:49  ·  64 sec  ·  ~155 words
VISUAL: [chart] A six field decision record table, filled in for the clock example. Fields: force, options, choice, why, cost accepted, revisit when. The choice cell reads "read the time once at the entry point and pass it down".
MOTION: Fields fill on "force", "options" and "choice"; a stamp reading "rejected: Singleton clock" lands on "documents a rejected pattern".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "requestedAt".
NARRATION: Write each decision down as a design decision record, which is only a few lines. Use the same six fields each time. The force. The options. The choice. Why. The cost you accept. And the condition under which you would revisit it. Here is one for a question that sounds boring and is not. Where does the current time come from? Cancel and check in both depend on it, and the boundary cases must be testable. The options are a global clock, passing the time into each method, or injecting a clock object deep inside. The choice is to read the system time once at the entry point and pass it down, because the contracts already take a requested at and an at. The cost is one more parameter. Notice this record documents a rejected pattern. Those are as valuable as adopted ones, because they stop the next person reopening the argument without new evidence.
TRANSITION: Dissolve.

### Scene 9  ·  07:49 to 08:03  ·  14 sec  ·  ~35 words
VISUAL: [slide] Recap card: "Force first. Five questions. Plain alternative before cost. Tie goes to plain. Write the decision, including the rejected ones."
MOTION: Five lines build in on "force", "five questions" and "tie"; a pencil underlines the last line on "rejected".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. Start from a force, not a pattern name. Ask five questions in order, with the plain alternative before the cost. A tie goes to plain. Then record the decision, including the patterns you rejected.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 4 [content]: Factory for reports and Strategy for the waitlist
### Scene 10  ·  08:03 to 09:00  ·  57 sec  ·  ~138 words
VISUAL: [side-by-side] Left: a code block with a three branch chain in reporting_screen and a note "monthly_job repeats this, the menu repeats the list". Right: the same chain with a fourth branch added, and three red markers on the three files that must change.
MOTION: The three branches highlight one by one on "fill rate", "no show" and "downtime"; red markers drop on "three places change"; a warning label appears on "cannot produce".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "reporting_screen". Say "illustrative assumption" when mentioning the monthly job.
NARRATION: Problem one is report creation. Corporate wants cross studio reports on class fill rates, no show rates and equipment downtime. That comes from the case packet. The screen is one place that creates reports. It is natural for a scheduled monthly job to produce the same reports, and that part is an illustrative assumption for the exercise. The three kinds need different collaborators. Fill rate reads sessions and bookings. No show reads bookings. Downtime reads maintenance records. A fourth kind, such as attendance by instructor, is likely within a year. Without a pattern, each caller knows every report class and how to wire it, with an if chain. Add the fourth report and three places change: the screen's chain, the job's chain and the menu text. Miss one, and the menu offers a report the job cannot produce.
TRANSITION: Cut.

### Scene 11  ·  09:00 to 09:57  ·  57 sec  ·  ~137 words
VISUAL: [diagram-build] A UML sketch builds: two callers with dashed arrows to ReportFactory; ReportFactory with dashed arrows to three concrete reports; each report realizing an interface Report with a hollow triangle. A code block beside it shows the table of makers.
MOTION: The caller arrows draw on "dependency arrow"; the hollow triangles appear on "realizes"; a new class slides in on "one new class and one line".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "ReportFactory". Say "kinds" as a method name.
NARRATION: The structure puts one class in charge of the wiring, and callers simply ask for a result. In the sketch, ReportFactory holds a table from a kind name to a maker. A method called create looks the kind up and builds the report. If the kind is unknown, it fails loudly and never guesses. Read the UML from the code. The screen and the job each have a dependency arrow to the factory. The factory has a dependency arrow to each concrete report. Each report realizes one interface, Report, and the callers hold only that. Adding a fourth kind means one new class and one line in the table. The menu updates itself, because it reads the list of kinds from the factory. That is the whole benefit, and it comes from one place knowing the wiring.
TRANSITION: Dissolve.

### Scene 12  ·  09:57 to 11:00  ·  63 sec  ·  ~153 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard grows a "design decisions" column. First entry: "Report creation: Factory, adopted". A margin note in red: "No-show rate needs a denominator. Ask the sponsor."
MOTION: The first entry writes itself on "the one place that knows"; the red note appears on "denominator"; a question mark circles it on "log it".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Spell "no-show rate" with a hyphen on screen.
NARRATION: Why a factory and not just a dictionary of classes? The deciding fact is the wiring. If each report needed no collaborators, a plain dictionary of classes would do, and a factory class would be speculative generality. Here the factory is the one place that knows which data sources each report needs, so callers never see the stores. That is a real job. And when is it the wrong call? If only the reporting screen ever created reports and no fourth kind were expected, a three branch if statement in that one place is easier to read. The pattern pays for the second call site and for growth, not for the first. One more thing, from writing the report class. A no show rate needs a denominator. Bookings that were confirmed when class ended, or every booking including cancellations? The state machine defines the numerator, not the denominator. Log it for the sponsor.
TRANSITION: Cut.

### Scene 13  ·  11:00 to 11:59  ·  59 sec  ·  ~142 words
VISUAL: [diagram-build] The Booking state machine fragment: Waitlisted to Confirmed on spotOpened with guard "next in line". A dotted question box beside it reads "Who answers: am I next?" Three arrows enter ClassSession from "member cancels", "membership ends" and "capacity raised".
MOTION: The transition is highlighted on "spot opened"; the question box appears on "cannot know"; the three triggers slide in on "All of those need the same answer".
AVATAR: Picture-in-picture bottom-right, investigative.
CAPTION NOTES: Spell "spotOpened". Say "Elite" with a capital E.
NARRATION: Problem two is the waitlist promotion rule. In the Booking state machine, a waitlisted booking becomes confirmed on the event spot opened, guarded by the condition next in line. Each waitlisted booking has its own copy of the machine, so when a seat opens, all of them are told, and only the one whose guard is true moves. But a single booking cannot know whether it is next in line. That depends on the other waitlisted bookings. Somebody else must answer the question. The case packet gives the rule. Elite members have priority on the waitlist, and within a priority level the earlier request wins. A seat can open for more than one reason. A confirmed member cancels, a membership is cancelled and its future bookings are cancelled, or a manager raises the class capacity. All of those need the same answer.
TRANSITION: Dissolve.

### Scene 14  ·  11:59 to 12:58  ·  59 sec  ·  ~142 words
VISUAL: [chart] A four row options table: A inline in each trigger, B one function with a sort key, C Strategy classes, D rules in configuration. Option B is highlighted and a short code block shows a key of priority and request time.
MOTION: Rows appear on "option A", "option B", "option C" and "option D"; option B is circled on "owned by the class that owns the waitlist".
AVATAR: Picture-in-picture bottom-right, analytical.
CAPTION NOTES: Spell "Comparator" and "nextInLine".
NARRATION: Work through four options, from the plainest to the heaviest. Option A puts an if chain inside cancel and another copy in the capacity change. That is the repeated rule problem again, so it fails here. Option B is one function on ClassSession, called nextInLine, that picks the minimum by a pair, priority first and request time second. It is one rule, owned by the class that owns the waitlist. Option C is Strategy classes, a promotion policy interface with an elite first policy and a first come policy. It is right when two or more rules must coexist and each needs its own tests. Option D reads rules from configuration, and is right when the sponsor wants to change the rule without a release. Pulse has one rule today, and it is already a sort key. Choose B, and record it.
TRANSITION: Cut.

### Scene 15  ·  12:58 to 14:10  ·  72 sec  ·  ~173 words
VISUAL: [side-by-side] Left: "Waitlist rule: one active, others imagined. Sort key." Right: "Report export: on-screen table, spreadsheet, printable document, chosen per request. Strategy." A line below reads "Somebody still has to choose".
MOTION: The left card slides in on "several variants coexist"; the right card slides in on "All three variants are live"; the closing line fades in on "moves it to one place".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "Comparator". Say "illustrative assumption" when mentioning export formats.
NARRATION: Here is a useful detail. The sort key is itself a strategy. A caller can pass any function that orders bookings, so in a language with first class functions you get the benefit of the pattern without the classes. In Java the idiom is a Comparator, the textbook Strategy that the standard library has shipped for years. Move to option C the day a real stakeholder requests a second rule. Because nextInLine already has one home, that refactoring is small. Compare report export. Suppose corporate wants every report as an on screen table, a spreadsheet file or a printable document, chosen per request. That is an illustrative assumption. All three variants are live at once, and the choice is data in each request. A report exporter interface with one class per format removes an if chain from every report. Strategy pays most when several variants coexist and are chosen at run time. And it still needs a chooser, a small lookup. A pattern rarely removes a decision. It moves it to one place.
TRANSITION: Dissolve.

### Scene 16  ·  14:10 to 14:29  ·  19 sec  ·  ~47 words
VISUAL: [slide] Recap card: "Factory: several callers, wiring knowledge, growing list. Strategy: variants coexist at run time. One rule: a sort key."
MOTION: Lines build in on "factory" and "strategy"; the last line underlines on "sort key".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. A factory earns its place when several callers need the same wiring and the list of kinds grows. Strategy earns its place when variants coexist and are chosen at run time. With one rule, a sort key on the class that owns the waitlist is enough.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 5 [pause]: Pause and try: which reactions are observers?
### Scene 17  ·  14:29 to 16:51  ·  142 sec  ·  ~54 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card showing Equipment with the operation markNeedsMaintenance. Four reactions are listed: message the studio equipment coordinator, refresh the corporate equipment dashboard, append a MaintenanceRecord, produce the downtime report. A countdown ring is visible.
MOTION: The question appears on "pause the video"; the four reactions list in on "four things"; the countdown ring fills over the pause on "two minutes".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "markNeedsMaintenance" and "MaintenanceRecord" as single words.
NARRATION: Pause the video and try this. A coordinator flags a treadmill as needing maintenance. Four things should follow. Message the coordinator, refresh the corporate dashboard, append a maintenance record, and produce downtime figures. Decide which would be observers, which should be explicit steps inside the operation, and which are neither. You have two minutes.
PAUSE: 120
QUESTION: A coordinator flags equipment as needing maintenance. Four things should follow: message the studio coordinator, refresh the corporate dashboard, append a MaintenanceRecord, and produce downtime figures for corporate. Which are observers, which should be explicit steps inside markNeedsMaintenance, and which are neither? Give a reason for each.
REVEAL: The coordinator message and the dashboard refresh are observers: they are side effects, and if one is late, nothing the business cares about is wrong. Appending the MaintenanceRecord is an explicit step inside the operation, because it is the business result and downtime is derived from it. The downtime report is neither: it is computed from the records whenever someone runs it, so it needs no notification at all.
TRANSITION: Dissolve.

## SEGMENT 6 [content]: Observer for equipment and Adapter for ClassSpot
### Scene 18  ·  16:51 to 17:57  ·  66 sec  ·  ~159 words
VISUAL: [diagram-build] The Equipment class box with operation markNeedsMaintenance. Three outputs fan out: a solid arrow to "MaintenanceRecord appended" labelled "business result", dashed arrows to "coordinator message" and "dashboard refresh" labelled "side effects", and a calculated badge on "downtime report" labelled "derived, no notification".
MOTION: The solid arrow draws on "business result"; the dashed arrows draw on "side effects"; the downtime badge pulses on "computed from the records".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "MaintenanceRecord", "reportedAt" and "resolvedAt".
NARRATION: Here is the answer to the pause, and it is problem three, equipment status changes. The class model has Equipment with a status, and an append only MaintenanceRecord. When a coordinator logs an issue, several reactions are wanted. Before you draw any observer, sort the reactions with one test. If this reaction fails or is missing, is the business result wrong? Appending the maintenance record passes that test, because downtime is derived from the time reported and the time resolved. Skip it and the system loses the fact that the equipment was broken. So it is an explicit step inside the operation. The coordinator message and the dashboard refresh are side effects. If one is late, nothing the business cares about is wrong. Those two are observers. The downtime report is not a reaction at all, because it is computed from the records whenever somebody runs it. Pushing derived data into a counter tends to drift out of step.
TRANSITION: Cut.

### Scene 19  ·  17:57 to 18:54  ·  57 sec  ·  ~137 words
VISUAL: [diagram-build] UML build: Equipment with a list of observers, an interface EquipmentObserver with onStatusChange, and two realizing classes CoordinatorNotifier and DashboardView. Beside it a code block of the change status loop with a try and catch around each observer.
MOTION: The interface appears on "one interface"; the realizing classes slide in on "implement"; the try and catch block is highlighted on "logged and ignored".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "EquipmentObserver", "CoordinatorNotifier" and "DashboardView".
NARRATION: The structure is the classic one. The subject keeps a list, and every observer implements one interface with a single method, on status change. In the code sketch, marking equipment as needing maintenance first refuses if it is already flagged. Then it appends the maintenance record, because that is the business result, and then changes status. The status change builds an event holding the old status, the new status and the time, and loops over the observers. Look at the loop. Each call sits inside a try block, and a failure is logged and ignored. That is deliberate. One failing observer must not undo the status change, and it must not stop the others from being told. In the diagram, Equipment holds zero or more observers through the interface, and neither concrete observer is visible to it.
TRANSITION: Dissolve.

### Scene 20  ·  18:54 to 20:08  ·  74 sec  ·  ~180 words
VISUAL: [chart] A hazards list with five icons: order, failure, speed, self trigger, never detached. Below it a timeline: change, save, publish, with the label "publish after the save".
MOTION: Hazards pop in on "no guaranteed order", "slow observer" and "never detached"; the timeline arrow draws on "after the change is saved".
AVATAR: Picture-in-picture bottom-right, cautionary.
CAPTION NOTES: Say "lecture eleven A" for the data lecture.
NARRATION: Observer has hazards, and each deserves a line in the specification. Observers run in no guaranteed order, so none may depend on another. A failing observer must be logged and must not undo the change. A slow observer, such as one that sends a message over a weak studio network, slows the subject when notification is synchronous, so it should hand the work to a queue and return. An observer must never change the subject it watches, or a change can trigger itself. And an observer that is attached and never detached keeps the subject alive in memory. Now the production shape. The textbook form attaches observers to each object. But in a real system the Equipment object is loaded from storage on each request and discarded, so there is nothing long lived to attach to. A shared publisher that observers subscribe to once at startup is common. The service publishes the event after the change is saved. After, because otherwise a coordinator gets a message about an issue that then fails to save. Lecture eleven A returns to why.
TRANSITION: Cut.

### Scene 21  ·  20:08 to 21:08  ·  60 sec  ·  ~145 words
VISUAL: [diagram-build] On the left a dashed boundary labelled "ClassSpot, not controlled by Pulse" containing rows with their own field names and state words. On the right the PBMS BookingDraft. A BookingSource interface sits between them with an adapter class. A label reads "field names are an illustrative assumption".
MOTION: The boundary draws on "wrong interface"; the adapter slides between on "one class knows the legacy format"; the label appears on "illustrative assumption".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "ClassSpot", "BookingSource", "BookingDraft" and "ClassSpotExportAdapter".
NARRATION: Problem four is reading the ClassSpot export. The case packet says that ClassSpot ends its small business tier on a fixed date, that no active booking may be lost at go live, and that conversion is phased or run in parallel. So booking history and active reservations must move into PBMS. The packet does not describe ClassSpot's export format, so the field names in our sketch are an illustrative assumption. The importer wants drafts shaped like PBMS bookings, with a member, a session, a status from the Booking state machine and a creation time. ClassSpot's rows use their own names and their own state words, and the whole format is temporary. This is the adapter problem. An existing thing has the wrong interface for the code that needs it. The importer depends on a BookingSource interface it likes, and one class knows the legacy format.
TRANSITION: Dissolve.

### Scene 22  ·  21:08 to 22:17  ·  69 sec  ·  ~166 words
VISUAL: [chart] A mapping table: ClassSpot state words to Booking states. "RESERVED" to Confirmed, "WAIT" to Waitlisted, "CXL" skipped as history, anything else to a rejects list for a person. Below, a second panel: "legacy_id" on every draft and the label "second run changes nothing".
MOTION: The mapping rows build on "A cancelled row is history", "wait" and "cancelled"; the rejects arrow draws on "A wrong guess"; a loop icon spins once on "idempotent".
AVATAR: Picture-in-picture bottom-right, careful.
CAPTION NOTES: Spell "idempotent" and "legacy_id".
NARRATION: The decisions hiding in the mapping are the interesting part. A cancelled row is history, not an active booking, so the adapter skips it. A row with a state the adapter does not know goes to a rejects list for a person to review. A wrong guess would put a member in the wrong state of the Booking machine. ClassSpot's waitlist has its own order, but PBMS orders by tier priority and then by request time. So the adapter keeps the original request time and does not copy a position, which lets Elite members land where the PBMS rule puts them. Finally, the import must be idempotent. During a parallel run the importer runs repeatedly, so each draft carries its legacy identifier, and the importer skips drafts it already created. A second run changes nothing. And is this an adapter or a facade? Both wrap something. An adapter makes one existing interface fit the shape the client expects. A facade gives many classes a simpler front.
TRANSITION: Cut.

### Scene 23  ·  22:17 to 22:34  ·  17 sec  ·  ~42 words
VISUAL: [slide] Recap card: "Observer: reactions that may fail without making the business wrong. Record and derived data are not observers. Publish after the save. Adapter: isolate a foreign, temporary format; never guess; be idempotent."
MOTION: Lines build in on "observer" and "adapter"; a tick appears on "idempotent".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. Make a reaction an observer only when its failure leaves the business result intact, keep the record explicit, and publish after the save. Use an adapter to isolate a foreign, temporary format, never guess a status, and make the import idempotent.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 7 [content]: Facade for check in, and the widget
### Scene 24  ·  22:34 to 23:34  ·  59 sec  ·  ~143 words
VISUAL: [diagram-build] Use case UC-06 Check In at Front Desk with a main flow line and two alternate flows: "2a no booking: offer walk-in" and "2b membership frozen or cancelled: blocked". Three front ends sit at the left: console, tablet, kiosk.
MOTION: The two alternates flag on "two alternates"; the three front ends slide in on "more than one front end"; a divergence arrow splits on "drift apart".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "UC-06" as "use case six" when spoken.
NARRATION: Problem five is the check in desk. Use case six, Check In at Front Desk, has a main flow and two alternates. A member with no booking is offered a walk in booking. A member whose membership is frozen or cancelled is blocked. Doing all of that touches the membership, the booking, the session and the booking service. The case packet budgets tablets and kiosks for the front desk, so more than one front end will call these steps. If each front end carries its own copy of the sequence, the copies will drift apart. The walk in rule will behave differently on the kiosk than at the console, and members will notice before the developers do. This is the facade problem. Several callers repeat the same sequence of calls over a group of collaborating classes, and the sequence has one right answer.
TRANSITION: Cut.

### Scene 25  ·  23:34 to 24:40  ·  67 sec  ·  ~161 words
VISUAL: [side-by-side] Left: the CheckInDesk code with a check in method returning results. Right: the same method annotated with a green bracket on "returns a result" for blocked and walk-in, and a red bracket on "raises an error" for a booking not in Confirmed.
MOTION: The green bracket draws on "expected alternates"; the red bracket draws on "unexpected breach"; a small label appears on "That stays in Booking and ClassSession".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "CheckInDesk", "CheckInResult" and "Booking".
NARRATION: The structure is one class with one operation per use case. In the sketch, CheckInDesk has a check in method. It opens a transaction, looks up the member and their active membership, and returns a blocked result if the membership is not active. It looks for the booking, and if there is none it returns a walk in offered result, saying whether the session has space. Otherwise it tells the booking to check in. Notice two choices. The expected alternates, blocked and walk in, come back as results and not exceptions. They are part of the normal use case, and every screen has a plan for each. An unexpected breach, such as checking in a booking that is not Confirmed, is a precondition failure inside the booking, and raises an error. And the facade owns the sequence but none of the rules. It does not know the check in window. That stays in Booking and ClassSession, which keeps the facade thin.
TRANSITION: Dissolve.

### Scene 26  ·  24:40 to 25:32  ·  52 sec  ·  ~126 words
VISUAL: [diagram-build] The CheckInDesk box swells as extra operations appear around it: take payment, edit schedule, print report. Arrows from it to everything multiply. Then it splits into two small facades: CheckInDesk and BookingService.
MOTION: Extra operations pop in on "took payments", "edits schedules" and "prints reports"; the box splits on "its own facade".
AVATAR: Picture-in-picture bottom-right, cautionary.
CAPTION NOTES: Say "lecture eight A" for coupling.
NARRATION: A facade invites growth, and that is its danger. If the check in desk also took payments, edited schedules and printed reports, every change to the system would touch it, and it would depend on everything. That is a god class wearing a facade's name. The remedy is to give each use case family its own facade, so the check in desk and the booking service stay separate and small. In review, count the facade's own dependencies. That count is the efferent coupling from lecture eight A, the number of other classes this one needs. A facade with four collaborators is doing its job. A facade with fifteen is a warning, and the review should ask which of its operations belong to a different use case.
TRANSITION: Cut.

### Scene 27  ·  25:32 to 26:37  ·  65 sec  ·  ~156 words
VISUAL: [screen-recording] The code-uml-sidebyside widget. The Factory problem is selected with the pattern on: UML at left, code at right. The viewer clicks the pattern button to turn it off, and the diagram turns into a tangle of arrows from callers to every report class.
MOTION: The pattern button is clicked on "Switch the pattern off"; the arrows multiply on "from every caller to every report class"; the code changes to repeated chains on "the same if chain repeated".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Name the widget "code UML side by side" in the caption. Say "touch points".
NARRATION: Now try it yourself in the widget on this page. It shows each of the five problems as a UML structure beside a code sketch. Choose the factory problem, and with the pattern on you see callers pointing at one factory, which points at the reports. Switch the pattern off. The diagram turns into arrows from every caller to every report class, and the code turns into the same if chain repeated in each caller. Tick add the next variant, and the diagram and the code highlight exactly what must change. With the pattern, one new class and one table line. Without it, one edit in every caller. The two sliders set how many places use the thing and how many variants exist, and a small cost model counts touch points, meaning places a developer must write or edit. The numbers are deliberately simple and illustrative, not measurements, but they show the shape of the argument.
TRANSITION: Cut.

### Scene 28  ·  26:37 to 27:45  ·  68 sec  ·  ~164 words
VISUAL: [screen-recording] The same widget on the Adapter problem with one place and one record shape. The verdict says plain code wins on touch points, and a caveat line below it is highlighted about isolation. Then the slider moves to three places and the verdict flips.
MOTION: The verdict is highlighted on "a tie goes to plain"; the caveat line is highlighted on "cannot see that ClassSpot is foreign"; the places slider moves on "three readers".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Spell "ClassSpot".
NARRATION: Spend a minute on the adapter problem, because it teaches the limit of any simple model. Leave the sliders at one place and one record shape. The cost model says plain code is cheaper today and only ties after the next variant, and a tie goes to plain. Read the caveat the widget prints under the verdict. The model counts edits. It cannot see that ClassSpot is foreign and ends on a known date. One class knowing the format, a fake booking source in tests, and one deletion at sunset are real benefits, and they appear nowhere in the arithmetic. So a verdict from a model is an input to the argument, never the whole of it. Now move the places slider to three readers, such as the importer, a parallel run check and a go live audit. The verdict flips, and the pattern wins on touch points as well. Try the other problems, and ask for each one what the model leaves out.
TRANSITION: Dissolve.

### Scene 29  ·  27:45 to 28:05  ·  20 sec  ·  ~49 words
VISUAL: [slide] Recap card: "Facade: one operation per use case family. Results for expected alternates, errors for breaches. Thin: sequence, no rules. Count its dependencies."
MOTION: Lines build in on "one facade per use case family", "results" and "thin".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. A facade owns the sequence and not the rules, returns results for expected alternates and raises errors for breaches, and stays small by being one facade per use case family. The widget turns each of these arguments into numbers, and its caveats remind you what numbers leave out.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 8 [content]: Singleton, Builder, anti patterns and a pattern budget
### Scene 30  ·  28:05 to 29:12  ·  67 sec  ·  ~161 words
VISUAL: [side-by-side] Left: a Booking cancel method that reads Clock get instance dot now, marked "hidden dependency". Right: a test that needs "exactly the start time" and has to change a global, marked "cannot test". A third card: "three servers, three singletons".
MOTION: The hidden dependency tag appears on "Nothing in the method signature"; the test card slides in on "exactly the start time"; the three server icons appear on "one per process".
AVATAR: Picture-in-picture bottom-right, a little wry.
CAPTION NOTES: Say "Singleton" and "lecture eight A". Spell "requestedAt".
NARRATION: Now Singleton, which deserves a few minutes because it is the pattern most often misused. A singleton guarantees one instance and a global way to reach it. The first half is occasionally a real rule. The second half is where trouble starts. Take the clock. Cancel needs to know whether the class has started, so a developer writes a call to the clock singleton, asking for the current time. Three costs follow. The dependency is invisible. Nothing in the method signature says it reads the time, which is the hidden common coupling of lecture eight A. The boundary cases cannot be tested, because a test that needs exactly the start time has to change a global. And one instance means one per process, not one for the system. When PBMS runs on several servers, as a cloud deployment for a growing chain may well do, each process gets its own singleton. The guarantee sounds strong and is weaker than it looks.
TRANSITION: Cut.

### Scene 31  ·  29:12 to 30:12  ·  60 sec  ·  ~146 words
VISUAL: [side-by-side] Left: the tempting clock call, crossed out. Right: cancel taking a requestedAt parameter, with the entry point reading the time once and passing it down. A third strip shows a small Clock object injected through a constructor.
MOTION: The left code is struck on "The preferred design"; the parameter highlights on "says what it needs"; the injected clock fades in on "a small Clock object".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "requestedAt". Expand "dependency injection" on first use.
NARRATION: The preferred design is almost embarrassingly simple. The cancel method takes the requested time as a parameter. At the entry point, you read the system time once and pass it down. Now the method says what it needs, the contract can mention the requested time, and a test can pass any instant it likes. This is dependency injection in its simplest form, which means giving an object its collaborators from outside, instead of letting it create them or look them up. If a deep class needs the time often, inject a small clock object through its constructor, still without any global. Reserve a true singleton for a resource that really is single within a process and is managed by the framework or container, not hand written. For nearly everything else, create it once and pass it in. You get the same single copy without the costs.
TRANSITION: Dissolve.

### Scene 32  ·  30:12 to 31:19  ·  67 sec  ·  ~163 words
VISUAL: [slide] A report request with five fields: kind, date range, studios, grouping, export format. Two cross field rules appear as red callouts: "start before end" and "no grouping by instructor for downtime". A wizard strip beneath shows one choice per screen.
MOTION: The five fields list in on "a date range"; the red callouts appear on "rules that span fields"; the wizard strip slides in on "assembled over time".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "ReportRequestBuilder".
NARRATION: Builder fits when construction happens in steps. A builder collects the parts of a complex object through named steps and validates them together when you ask it to build. Pulse has a good candidate in report requests. A report kind, a date range, a set of studios, a grouping and an export format, with rules that span fields. The start must come before the end, and a grouping by instructor makes no sense for a downtime report. Is it worth a class? That depends on the language and the flow. In Python or Kotlin, named arguments with defaults and a validation step in the constructor give you most of the benefit, and a builder would be overkill. A builder earns its place when the object is assembled over time, for example by a wizard that collects one choice per screen. The builder holds the half finished request, and validates only at the end. The object is then never visible in an invalid state.
TRANSITION: Cut.

### Scene 33  ·  31:19 to 32:12  ·  53 sec  ·  ~127 words
VISUAL: [chart] An anti pattern table builds: golden hammer, speculative generality, singleton as global variable, god facade. Each row has "what it looks like at Pulse" and "better move" columns.
MOTION: Rows build on "golden hammer", "speculative generality" and "god facade"; the better move cells highlight on "accept no pattern".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: Spell "speculative generality". Say "anti pattern" as two words.
NARRATION: Patterns fail in recognizable ways, and naming a problem in a review is half of fixing it. The golden hammer is answering every design question with Observer because it was the last pattern you learned. The better move is to run the five questions and accept no pattern. Speculative generality is structure for variation nobody asked for, like a promotion policy interface with one implementation and no second one requested. Write the plain function, and refactor when the second real variant arrives. Singleton as global variable is a clock or settings object reached from deep in the domain. Pass it in. And the god facade is a check in desk that also takes payments and prints reports. One facade per use case family, and count its dependencies.
TRANSITION: Dissolve.

### Scene 34  ·  32:12 to 33:23  ·  71 sec  ·  ~172 words
VISUAL: [chart] The remaining four rows: observer spiral, ceremony factory, leaky adapter, pattern names as class names. Below, two quoted heuristics: "rule of three" and "deletion test".
MOTION: Rows build on "observer spiral", "ceremony factory" and "leaky adapter"; the deletion test card flips on "Imagine removing the pattern".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "Fowler" and spell "Refactoring".
NARRATION: Four more. The observer spiral is an equipment observer that edits Equipment and triggers itself, so observers read and react but never change the subject. A ceremony factory has a create method that only calls a constructor with no choice, so call the constructor. A leaky adapter lets ClassSpot row types appear inside the Booking class, so convert at the boundary and let the domain see only its own types. And pattern names as class names, such as a report factory manager strategy factory. Name classes for their business meaning. Two heuristics help. Fowler's catalog of code smells names speculative generality, and a related guideline, the rule of three, says to tolerate duplication until the third occurrence and refactor then. These are heuristics, not laws. A force documented in the case packet, like the priority waitlist, lets you act on the second occurrence or even the first. And a deletion test is the last check. Imagine removing the pattern, and ask what gets worse. If nothing yet, you have found over engineering.
TRANSITION: Cut.

### Scene 35  ·  33:23 to 34:18  ·  55 sec  ·  ~132 words
VISUAL: [whiteboard] The Pulse whiteboard shows its completed "pattern budget": report creation, factory adopted; waitlist, sort key now and Strategy deferred; export formats, Strategy if requested; equipment, Observer for side effects only; ClassSpot, Adapter adopted; check in, Facade adopted; clock, Singleton rejected; report requests, Builder only with a wizard.
MOTION: Entries write in order on "adopted", "deferred" and "rejected"; the three words are colour coded on "Notice the mix".
AVATAR: Picture-in-picture bottom-right, summarizing.
CAPTION NOTES: Spell "Singleton" and "Builder".
NARRATION: Put the whole workshop into one table and you get the result a reviewer wants. Report creation, factory, adopted, with two call sites, wiring knowledge and a growing list. Waitlist promotion, a sort key now and Strategy classes deferred, because the second rule is hypothetical. Report export formats, Strategy if requested, because variants would coexist per request. Equipment status changes, Observer for the coordinator message and the dashboard only. The ClassSpot export, adapter, adopted. The check in console, a facade, one per use case family. The current time, Singleton rejected, so we pass the time in. Report requests, a builder only if a wizard is built. Notice the mix. Some adopted, some deferred, some rejected, each with a reason. A design that adopts everything has not been reviewed. It has been decorated.
TRANSITION: Dissolve.

### Scene 36  ·  34:18 to 34:36  ·  18 sec  ·  ~44 words
VISUAL: [slide] Recap card: "Singleton: pass it in. Builder: only for stepwise construction. Anti patterns: name them. Deletion test. Budget: adopted, deferred, rejected."
MOTION: Lines build in on "singleton", "builder" and "deletion test".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. Pass the time in instead of reaching for a singleton, use a builder only when construction happens in steps, learn the anti pattern names, and run the deletion test. A good pattern budget has adopted, deferred and rejected entries, each with a reason.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 9 [content]: Writing a method specification
### Scene 37  ·  34:36 to 35:34  ·  58 sec  ·  ~140 words
VISUAL: [chart] A seven row table: general information, triggering events, message passing, algorithm, contract, error handling, notes and open questions. Each row has a "where it comes from" cell: class diagram and use case, state machine events, sequence diagram, activity diagram, guards and business rules, alternate flows, model conflicts.
MOTION: Rows build top to bottom on "general information", "message passing" and "error handling"; the first four rows get a bracket on "four parts".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "ten A" and "D W T" as spelled out letters, then "the textbook". Expand DWT as the Dennis, Wixom and Tegarden textbook on first use.
NARRATION: Lecture ten A introduced the method specification as four parts. General information, events, message passing and algorithm. A specification that a tester and a reviewer can also use needs two more things written beside them, the contract and the error policy. So this workshop uses seven parts, and I have added a seventh for notes and open questions. Check the exact layout of the specification form in your edition of the Dennis, Wixom and Tegarden textbook, because it differs between editions. Part one is general information, the name, class, visibility, typed parameters, return type and the use case it serves. Part two is the triggering event. Part three is message passing. Part four is the algorithm. Part five is the contract. Part six is the error handling for each way the contract can fail. Part seven records assumptions and conflicts.
TRANSITION: Cut.

### Scene 38  ·  35:34 to 36:32  ·  58 sec  ·  ~141 words
VISUAL: [diagram-build] The site diagram w10b-spec-sources builds: left column of models, right column of the seven parts, arrows from each model to the parts it supplies. A reverse arrow labelled "consistency check" runs back.
MOTION: Arrows draw model by model on "class diagram", "sequence diagram" and "activity diagram"; the reverse arrow draws on "found in a model".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Here is the rule that makes this efficient. You should almost never invent content for a specification. You lift it from a model and check it. The class diagram and the use case supply part one. The state machine events and the screen design supply part two. The sequence diagram supplies the messages in part three. The activity diagram supplies the steps and decisions of part four. The state machine guards and the business rules supply the contract. The alternate flows and the violation policy supply the error table. Then the check runs the other way. Every line of the specification must be found in a model. If a message in part three does not appear on the sequence diagram, either the specification is wrong or the diagram is missing something. Both are findings, and both are cheap to fix now.
TRANSITION: Dissolve.

### Scene 39  ·  36:32 to 37:38  ·  66 sec  ·  ~159 words
VISUAL: [chart] The Booking.checkIn specification as a table, parts one to three filled in. Part one: plus checkIn at DateTime returns void, on Booking, serves use case six. Part two: front desk associate taps Check In, event checkIn on Confirmed to CheckedIn. Part three: received checkIn; sent isOnDay and hasEnded to ClassSession.
MOTION: Rows fill on "part one", "part two" and "part three"; the event name highlights on "Confirmed to CheckedIn".
AVATAR: Picture-in-picture bottom-right, methodical.
CAPTION NOTES: Spell "checkIn", "isOnDay", "hasEnded" and "NotCheckInable".
NARRATION: Start with a small operation, check in on Booking, called from the check in desk of problem five. Part one. A public check in, taking the time of the check in, returning nothing, on Booking. It serves use case six and the requirement for a real time, authoritative booking list at the front desk. It raises a not check inable error carrying a reason when the contract is broken. Part two. The trigger is a front desk associate selecting a member from today's roster and tapping Check In. That is a person's action, and in the Booking state machine it is the event check in on the transition from Confirmed to CheckedIn. The time event, class ends, is a separate trigger handled elsewhere. Part three. Received, check in from the desk. Sent, an is on day question and a has ended question to ClassSession, each returning true or false, and then the status change announcement to the booking's observers.
TRANSITION: Cut.

### Scene 40  ·  37:38 to 38:37  ·  59 sec  ·  ~142 words
VISUAL: [chart] The decision table builds: columns status is Confirmed, at is on class day, class has not ended, outcome. Four rows ending with "Status becomes CheckedIn". The numbered algorithm sits beside it.
MOTION: Rows build in order on "wrong state", "not class day" and "class ended"; the final row turns green on "set the status to CheckedIn".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "WRONG_STATE", "NOT_CLASS_DAY" and "CLASS_ENDED". Say them as separate words.
NARRATION: Part four is the algorithm, and here it is short enough for numbered steps. If the status is not Confirmed, refuse with wrong state. If the class is not on the day of the check in, refuse with not class day. If the class has ended at that time, refuse with class ended. Otherwise set the status to CheckedIn and announce the change. When there are several conditions, a decision table guarantees that no combination is forgotten, so lay it out as one. Evaluate the conditions in the order shown, and the first false one decides the outcome. Part six, error handling, is then nearly free. Three refusals, each leaving the booking unchanged and returning the reason to the check in desk, which shows it to the associate. Every cell of the table has an outcome, and every outcome has a test.
TRANSITION: Dissolve.

### Scene 41  ·  38:37 to 39:42  ·  65 sec  ·  ~157 words
VISUAL: [side-by-side] Left: the use case six step "class has not yet started". Right: the canonical state machine guard "on class day, before class end". A clock between them shows a member arriving five minutes after the start. Beneath, a boxed frame condition: "seats taken unchanged".
MOTION: The left card is highlighted on "has not yet started"; the right card on "before class end"; the clock pulses on "five minutes late"; the frame box appears on "one clause".
AVATAR: Picture-in-picture bottom-right, investigative.
CAPTION NOTES: Spell "CheckedIn". Say "assignment three".
NARRATION: Two reasoning steps deserve attention. First, the frame condition. Both Confirmed and CheckedIn bookings occupy a seat in the ClassSession invariant from lecture ten A, so moving from one to the other leaves the seat count unchanged. The postcondition says so in one clause. Second, a conflict, which goes into part seven. The use case written for assignment three says the system verifies that the class has not yet started. The canonical state machine allows check in on class day, before class end. A member who arrives five minutes late is refused under one reading and admitted under the other. That is a genuine inconsistency between models, found only because the specification forced a precise answer. The state machine is the canonical lifecycle, so the specification follows it, logs a change request to the use case, and asks the front desk stakeholders whether late arrival should be allowed. It does not quietly pick the answer it prefers.
TRANSITION: Cut.

### Scene 42  ·  39:42 to 40:38  ·  57 sec  ·  ~137 words
VISUAL: [whiteboard] On the running whiteboard, ClassSession gains two operations, isOnDay and hasEnded, and an end time derived from startTime plus durationMinutes. A green tick sits beside "sufficient".
MOTION: The two operations write in on "is on day question"; the derived attribute draws on "which it can derive"; the tick lands on "sufficiency check".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "durationMinutes", "startTime" and "ClassSession".
NARRATION: Finally, check how traceable the specification is. Every message in part three must appear on the sequence diagram, in the style of lecture seven A. And look at what the messages ask for. An is on day question and a has ended question mean ClassSession needs those two operations, and it needs an end time, which it can derive from its start time plus a duration. That is the sufficiency check from lecture ten A, applied from the other direction. In that lecture you walked a rule through the model to see where data ran out. Here, you walk a method specification through the model, and every message it sends has to land on an operation that exists. When it does not, you have found a missing operation while it is still a line on a whiteboard.
TRANSITION: Dissolve.

### Scene 43  ·  40:38 to 40:54  ·  15 sec  ·  ~37 words
VISUAL: [slide] Recap card: "Seven parts. Lift each from a model. Check each line in a model. Decision table for many conditions. Log conflicts, do not hide them."
MOTION: Lines build in on "seven parts", "lift" and "log conflicts".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. A method specification has seven parts. Lift each from a model, and check each line against a model. Use a decision table when several conditions combine, and log conflicts between models instead of resolving them silently.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 10 [content]: Contracts, OCL and error handling
### Scene 44  ·  40:54 to 41:54  ·  60 sec  ·  ~146 words
VISUAL: [chart] An OCL block builds: context Booking checkIn with named clauses inState, inWindow, checkedIn and seatsKept; then context ClassSession nextInLine with a postcondition that nobody on the waitlist outranks the result. A banner reads "OCL style, not run through a checker".
MOTION: Clauses build line by line on "named in state", "inWindow" and "seatsKept"; the nextInLine postcondition is highlighted on "nobody else on it outranks the result".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Expand OCL as Object Constraint Language. Spell "nextInLine" and "seatsKept". Say "at pre" for the suffix.
NARRATION: Now the contract, in Object Constraint Language style. The examples follow the syntax from lecture ten A, but they have not been run through an OCL checker, and they write Confirmed where strict OCL would spell out the full enumeration name. Verify the syntax with a tool before relying on it. For check in, the precondition named in state says the status is Confirmed. A second precondition, in window, says the session is on the day of the check in and has not ended. The postconditions are checked in, the status is CheckedIn, and seats kept, seats taken now equals seats taken at pre. Naming the clauses makes failure messages and tests readable. For next in line, the postcondition says exactly what the sort key did. The result is on the waitlist, and nobody else on it outranks the result. Ties go to the earlier request.
TRANSITION: Cut.

### Scene 45  ·  41:54 to 42:53  ·  58 sec  ·  ~141 words
VISUAL: [chart] Three ClassSession invariants: seats within capacity; waitlist only when full; one live booking per member. The third has an amber tag: "assumption to confirm with stakeholders".
MOTION: Invariants appear on "Seats taken never exceed capacity", "waitlist only when full" and "one live booking each"; the amber tag drops on "does not state outright".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "ClassSession". Expand "invariant" as a rule that holds before and after every operation.
NARRATION: The class invariants are the rules that must hold after every operation. Seats taken never exceed capacity. A waitlist exists only while the session is full, so waiting members never sit beside empty seats. And each member has at most one live booking per session, where live means not Cancelled and not NoShow. A word about that third one. It is a design rule that the case packet does not state outright, so it is an assumption to confirm with stakeholders, and the specification should label it as one. In the next clause, priority is a derived query that returns one for an Elite member and zero otherwise, and the waitlist is the Waitlisted bookings of the session as a sequence. Both are helper queries, and helper queries are exactly the kind of small operation the class model tends to lack.
TRANSITION: Dissolve.

### Scene 46  ·  42:53 to 43:57  ·  65 sec  ·  ~156 words
VISUAL: [flow-animation] A session box with capacity twenty and twenty Confirmed bookings plus five waitlisted. The capacity counter ticks to twenty three; a red banner reads "invariant broken: waitlist exists while seats are empty". A question mark floats over the class model where an operation should be.
MOTION: The counter ticks on "capacity increase"; the red banner drops on "Three seats are empty"; the question mark appears on "no operation in the class model promotes anyone".
AVATAR: Picture-in-picture bottom-right, investigative.
CAPTION NOTES: Spell "activeMembership". This scenario is illustrative.
NARRATION: Reading invariants as requirements finds work the models did not list. Take waitlist only when full. At rest, after every operation, it must hold. Trace what could break it. A cancellation frees a seat, but the cancel operation promotes the next booking, so it holds. A capacity increase also adds seats, and no operation in the class model promotes anyone when it happens. Say a manager raises a class from twenty to twenty three while five members wait. Three seats are empty, and five people are still waiting. Writing the invariant revealed a missing operation, which today's in class activity asks you to specify. Without the contract, the gap would surface as a member who stays on a waitlist while the class has empty seats. The next in line contract also calls a query for the member's active membership. The class model has none, because a member may hold several memberships over time. Small, and real.
TRANSITION: Cut.

### Scene 47  ·  43:57 to 44:58  ·  61 sec  ·  ~148 words
VISUAL: [side-by-side] Left: the check in method as guard clauses, one per refusal. Right: a mapping card. "Caller can break it: guard clause raising a specific error. Only a defect can break it: assertion. Every clause: at least one test."
MOTION: Guards highlight one by one on "refuses a booking that is not Confirmed", "first half" and "second half"; the assertion line highlights on "asserts afterward"; the mapping card builds on "three ways".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "NotCheckInable".
NARRATION: A contract becomes code in three ways, chosen by who can break it. A precondition that a person can break, such as checking in a late arrival, becomes a guard clause that raises a specific error. In the sketch, the first guard refuses a booking that is not Confirmed with wrong state. The next two refuse a check in outside the class day, or after the class ended, with their own reasons. A postcondition or invariant that only a defect can break becomes an assertion, because a failure means a bug in the supplier. The sketch notes the seat count before the change and asserts afterward that it is the same. And every clause becomes at least one test. One caution about assertions. Some languages, Python included, can disable them, so they catch bugs in development and testing. They are not the mechanism that protects members in production.
TRANSITION: Dissolve.

### Scene 48  ·  44:58 to 45:56  ·  58 sec  ·  ~139 words
VISUAL: [chart] A test list generated from the decision table: one minute before class end accepted; exactly the end time refused CLASS_ENDED; Waitlisted booking refused WRONG_STATE; the day before refused NOT_CLASS_DAY. A timeline marks the end instant.
MOTION: Test rows build on "one minute before", "exactly at the end" and "the day before"; the timeline marker lands on "the end instant counts as ended".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "CLASS_ENDED".
NARRATION: The tests come straight from the decision table and from the boundaries. Check in at one minute before the class ends, accepted. Check in at exactly the end time, refused, because the precondition says not ended and the end instant counts as ended. That is a choice the contract makes explicit and the code must honor, and a team that never wrote it down would have two kiosks that disagree about the last second. Check in a Waitlisted booking, refused with wrong state. Check in on the day before, refused with not class day. Five minutes of contract writing produced the whole test list. And because the time arrives as a parameter rather than from a global clock, each of these tests simply passes the instant it needs. This is the payoff of the decision record we wrote earlier.
TRANSITION: Cut.

### Scene 49  ·  45:56 to 47:00  ·  65 sec  ·  ~156 words
VISUAL: [chart] The error handling policy table builds with columns: failure, detected by, response, state afterward. Rows: booking not found; cancel after class start; cancel already cancelled; check in outside window; two requests for the last seat; observer fails; seat count exceeds capacity.
MOTION: Rows build on "not found", "double tap" and "last seat"; the last row turns red on "a defect, not a user error".
AVATAR: Picture-in-picture bottom-right, careful.
CAPTION NOTES: Spell "ALREADY_CANCELLED" and "NOT_FOUND".
NARRATION: Lecture ten A named three honest responses to a violation. Refuse the call, tell the person, or widen the contract. For booking operations, write the policy as a table with one row per way the contract can fail. A booking not found is refused with not found, and the screen offers a refresh. A cancel after the class started is refused, with no retry offered. A cancel on a booking already cancelled, say a double tap or two devices, is refused with already cancelled and shows the current status. Two requests for the last seat are decided by the transaction that checks and adds. One succeeds, and the other is waitlisted by the normal rule. A failing observer is logged and the others continue, so the business change stands. And a seat count above capacity is an invariant failure. Fail loudly, roll back and alert the team, because that is a defect, not a user error.
TRANSITION: Dissolve.

### Scene 50  ·  47:00 to 47:56  ·  55 sec  ·  ~134 words
VISUAL: [flow-animation] A timeline of one cancel: check, change, save, publish. A bracket labelled "one indivisible transaction" covers check and change. A second request tries to slip in between and is blocked. A message icon leaves only after the save.
MOTION: The bracket draws on "one indivisible unit"; the second request bounces on "both pass the check"; the message icon leaves on "after the change is saved".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "lecture eleven A".
NARRATION: A few rules sit behind that table. A check and the change it protects must happen as one indivisible unit, a transaction. Otherwise two requests for the last seat can both pass the check, and the invariant breaks. Notifications go out after the change is saved, so a rollback never leaves a message that describes something that did not happen. And retried operations should be idempotent where possible. For cancel, the second tap is refused with a clear reason and changes nothing. The mechanics of transactions belong to the data management layer, the topic of lecture eleven A. But the specification must state the requirement now, in the error table, so the people designing the data layer know what they have to provide. A contract that nobody downstream can read has not communicated anything.
TRANSITION: Cut.

### Scene 51  ·  47:56 to 48:15  ·  19 sec  ·  ~46 words
VISUAL: [slide] Recap card: "Contract in OCL style. Invariants reveal missing operations. Guard for people, assertion for defects, test for every clause. Error table. Transaction, then publish."
MOTION: Lines build in on "invariants", "guard" and "transaction".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. Write the contract in OCL style, and read the invariants as requirements, because they reveal missing operations. Guards handle what people can break, assertions catch defects, and every clause earns a test. Back it with an error table, a transaction, and publication after the save.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 11 [pause]: Pause and try: one cancel, one seat count
### Scene 52  ·  48:15 to 50:34  ·  139 sec  ·  ~45 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card showing a ClassSession with capacity twenty, twenty Confirmed bookings and three Waitlisted: an Elite member who requested at nine fifteen, a Basic member at nine ten and an Elite member at nine twenty. A countdown ring is visible.
MOTION: The question appears on "pause the video"; the three waitlisted bookings list in on "three members are waitlisted"; the countdown ring fills over the pause on "two minutes".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "ClassSession". The requests are illustrative.
NARRATION: Pause the video and try this. A session is full, with twenty confirmed bookings, and three members are waitlisted. One confirmed member cancels well before class. Say who is promoted, which transitions fire, and what the seats taken count is afterward. You have two minutes.
PAUSE: 120
QUESTION: A ClassSession has capacity twenty and twenty Confirmed bookings. Three members are waitlisted: an Elite member who requested at 9:15, a Basic member who requested at 9:10, and an Elite member who requested at 9:20. One Confirmed member cancels well before class. Who is promoted, which state machine transitions fire, and what is seats taken afterward?
REVEAL: The Elite member who requested at 9:15 is promoted, because Elite has priority and within a level the earlier request wins. Two transitions fire: Confirmed to Cancelled on memberCancels for the cancelling booking, and Waitlisted to Confirmed on spotOpened for the promoted booking. Seats taken is still twenty: one seat was freed and one was taken, so the net change is zero. The other two members stay waitlisted.
TRANSITION: Dissolve.

## SEGMENT 12 [example]: Pulse Fitness worked example: specifying cancelBooking
### Scene 53  ·  50:34 to 51:38  ·  65 sec  ·  ~156 words
VISUAL: [side-by-side] Left: the Booking state machine fragment with three highlighted transitions: Confirmed to Cancelled on memberCancels before class start, Waitlisted to Cancelled on memberCancels, Waitlisted to Confirmed on spotOpened. Right: the Cancel a Booking use case step "first waitlisted member is confirmed and told, the cancelling member gets a receipt".
MOTION: Transitions highlight on "before class start", "no guard" and "next in line"; the use case step slides in on "gets a receipt".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "memberCancels", "spotOpened" and "BookingService". Say "lecture seven A" and "lecture seven B".
NARRATION: Your pause question was this operation in miniature, so let's specify it in full. The operation is cancel booking on the booking service, the busiest of the booking operations. The sources are the Cancel a Booking use case with its diagrams from lecture seven A, the Booking state machine from lecture seven B, and the class model. The state machine allows Confirmed to Cancelled on member cancels only before class start. It allows Waitlisted to Cancelled on member cancels with no guard. And it allows Waitlisted to Confirmed on spot opened when the booking is next in line. The use case adds that when a seat is freed and a waitlist exists, the first waitlisted member is confirmed and told, and the cancelling member gets a receipt. Anything the case packet does not state, such as a waitlisted member cancelling after the class has started, is a design assumption, and we will mark it as one.
TRANSITION: Cut.

### Scene 54  ·  51:38 to 52:35  ·  57 sec  ·  ~138 words
VISUAL: [flow-animation] The site diagram w10b-cancel-sequence animates message by message: cancelBooking from MemberApp, isConfirmed, cancel, then two nested optional fragments with nextInLine and confirm, then "changes saved as one unit", then publish to BookingEvents, then the outcome back.
MOTION: Arrows animate in order on "is confirmed", "next in line" and "publish"; the two optional boxes outline on "optional fragments"; the save marker appears on "saved as one unit".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "BookingEvents", "nextInLine" and "cancelBooking".
NARRATION: The sequence diagram is the source for part three, the messages. The member app sends cancel booking to the booking service, with the booking identifier and the requested time. The service asks the booking whether it is confirmed, since only a confirmed booking holds a seat. It then sends cancel to the booking. There are two optional fragments. If the booking held a seat, the service asks the class session for the next in line, and gets a booking back or nothing. If there is one, the service sends confirm to it. Then the changes are saved as one unit. Only after the save does the service publish the events to the booking events lifeline, and finally the outcome goes back to the member app. The order matters, and the last two messages are the ones people reverse.
TRANSITION: Dissolve.

### Scene 55  ·  52:35 to 53:32  ·  57 sec  ·  ~138 words
VISUAL: [diagram-build] The site diagram w10b-cancel-activity builds: load booking, exists decision, cancellable decision, cancel, held a seat and waitlist exists decision, confirm next, merge, save, publish after the save, return outcome. Two refusal branches are coloured red.
MOTION: The two decisions are highlighted on "if the booking does not exist" and "is it cancellable"; the promote branch lights on "before the save"; the publish node lights on "after it".
AVATAR: Picture-in-picture bottom-right, methodical.
CAPTION NOTES: Spell "NotFound" and "NotCancellable".
NARRATION: The activity diagram is the source for part four, the algorithm. Seven numbered steps. One, load the booking and its session, and if the booking does not exist, refuse with not found. Two, note whether the booking is Confirmed, because only a Confirmed booking holds a seat. Three, cancel the booking, which refuses unless it is Waitlisted, or Confirmed with the class not yet started. Four, if it held a seat, ask the session for the next in line, and if there is one, confirm that booking. Five, save every change as one unit. Six, after the save, publish the status changes. That covers the cancelling member's receipt, the promoted member's seat opened message and the counters. Seven, return the outcome. The two refusals leave everything unchanged, the promotion happens before the save, and publishing happens after it.
TRANSITION: Cut.

### Scene 56  ·  53:32 to 54:34  ·  62 sec  ·  ~150 words
VISUAL: [chart] The specification table, parts one, two, six and seven. Part one shows the signature with requestedAt and CancelOutcome. Part six lists NOT_FOUND, CLASS_STARTED, ALREADY_CANCELLED, WRONG_STATE, and rollback on save failure. Part seven lists five new queries.
MOTION: Rows fill on "part one", "part six" and "part seven"; the five queries slide in on "five new queries".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "CancelOutcome", "isConfirmed", "nextInLine", "waitlist", "seatsTaken" and "activeMembership".
NARRATION: Now the table. Part one is a public cancel booking, taking a booking identifier and a requested time, and returning a cancel outcome. That holds the cancelled booking's identifier and, if someone was promoted, theirs. Part two, the trigger, is the member tapping Cancel on an upcoming booking, which raises member cancels on that booking and, if a seat is freed, spot opened on the next waitlisted one. Part six lists the refusals, and a rollback of everything if the save fails, so nobody is promoted by half a transaction, with a retryable error. A failing observer is logged and the cancellation stands. Part seven carries the notes. The use case checks the class start for every cancel, while the state machine applies that guard only to Confirmed bookings. We follow the state machine, and log it for the sponsor. It also lists five new queries the class model needs.
TRANSITION: Dissolve.

### Scene 57  ·  54:34 to 55:32  ·  58 sec  ·  ~140 words
VISUAL: [chart] The OCL contract for cancelBooking: precondition cancellable, postconditions cancelled, promoted and seatCount. Beneath it a three scenario strip with arrows showing the net seat change: promoted gives zero, nobody waiting gives minus one, waitlisted only gives zero.
MOTION: Clauses build on "cancellable", "promoted" and "seat count"; the three scenarios light up in order on "one seat was freed and one taken", "nobody waiting" and "only waitlisted".
AVATAR: Picture-in-picture bottom-right, careful.
CAPTION NOTES: Spell "seatCount". Say "at pre".
NARRATION: The contract has one precondition and three postconditions. The precondition, cancellable, says the booking is Waitlisted, or Confirmed with the session starting after the requested time. The postconditions say the booking is Cancelled, that if it held a seat and anyone was waiting the next in line is now Confirmed, and then the one to read slowly, seat count. If the cancelled booking held a seat and someone was promoted, one seat was freed and one taken, so the net change is zero. If it held a seat and nobody was waiting, the count falls by one. If it was only Waitlisted, the count does not change. A version of the code that frees the seat but forgets to promote fails the first scenario. A version that promotes without cancelling fails the second. That one clause catches the classic bugs.
TRANSITION: Cut.

### Scene 58  ·  55:32 to 56:34  ·  62 sec  ·  ~149 words
VISUAL: [side-by-side] Left: the implementation sketch inside a transaction block with numbered comments matching the algorithm. Right: the pattern decisions table: entry point facade; promotion an explicit step; receipts as observers after the save; no payment adapter; Singleton clock rejected; no Builder.
MOTION: Numbered comments highlight in order on "step for step"; table rows build on "explicit step", "observers" and "rejected".
AVATAR: Picture-in-picture bottom-right, summarizing.
CAPTION NOTES: Spell "BookingService". Say "assumption to confirm".
NARRATION: The code mirrors the algorithm, step for step. Inside one transaction it loads the booking, notes whether it held a seat, cancels, asks the session for the next in line, and confirms that booking if there is one. After the transaction closes, it publishes the events and returns the outcome. The specification is also the right place to record the pattern decisions. The entry point is the booking facade, because the member app and the front desk console both cancel. Promotion is an explicit step, not an observer, because if it were missed the business result would be wrong. Receipts, seat opened messages and counters are observers, published after the save. The payment adapter is not involved, since the case packet states no cancellation fee, which is an assumption to confirm. The clock singleton is rejected, because the requested time is a parameter. And no builder, for two parameters.
TRANSITION: Dissolve.

### Scene 59  ·  56:34 to 57:29  ·  55 sec  ·  ~132 words
VISUAL: [chart] A four row consistency check: state machine, sequence diagram, activity diagram, class model, each with its finding. A summary line reads "one conflict, five missing operations".
MOTION: Rows appear on "state machine", "sequence diagram" and "class model"; the summary line pops on "a normal and good result".
AVATAR: Picture-in-picture bottom-right, satisfied.
CAPTION NOTES: None.
NARRATION: Close the example with the five minute consistency check against the four models. The state machine. Every state change in the algorithm is a transition that exists, so no new state or transition is needed. The sequence diagram. Every message in part three is on the diagram, in order, and the publish message is last because it follows the save. The activity diagram. Every decision in part four is a decision node, and the refusals and the promotion test match. The class model. Every operation the specification calls must exist, and five of them do not, so they are logged for the class model owner. The check found one conflict between models, the start of class guard, and five missing operations. That is a normal and good result for a specification pass.
TRANSITION: Cut.

## SEGMENT 13 [mistakes]: Common mistakes
### Scene 60  ·  57:29 to 58:16  ·  48 sec  ·  ~115 words
VISUAL: [side-by-side] Two cards. Left: "Pattern first: a Strategy for one rule, a Singleton for the clock." Right: "Everything is an observer: the maintenance record and the promotion hidden behind notifications."
MOTION: The left card slides in on "choosing the pattern before the problem"; the right card slides in on "turning every reaction into an observer".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: None.
NARRATION: Let's finish with the mistakes that cost the most. First, choosing the pattern before the problem, and finding a problem for it afterward. Write the force in one sentence, count the places, and compare with the plain alternative before any class is drawn. Second, turning every reaction into an observer, including steps that are the business result. If the system is wrong when the reaction is missing, make it an explicit step. Derived values such as downtime should be computed from the records, not pushed into counters. Both mistakes have the same root. The pattern became the goal, when the goal was a design that a sponsor can afford and a new developer can read.
TRANSITION: Cut.

### Scene 61  ·  58:16 to 59:10  ·  53 sec  ·  ~129 words
VISUAL: [side-by-side] Left: a global clock call marked red. Right: a specification written from memory, with a sequence diagram beside it that does not match.
MOTION: The clock call is crossed out on "global clock"; the mismatch is circled on "from memory".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: Spell "Singleton".
NARRATION: Third, reaching for a Singleton, or a global clock or settings object, for convenience. The dependency becomes invisible, boundary cases become untestable, and one instance means one per process once the system runs on several servers. Fourth, writing a method specification from memory instead of lifting it from the models. Every message, decision and guard should be found in the sequence diagram, the activity diagram or the state machine. When you find a conflict between models, log it. Do not resolve it silently in your favorite direction. A specification that quietly disagrees with the diagrams is worse than none, because readers will trust it. The reviewer who reads it will assume it was checked, and the programmer will build exactly what it says, including the parts that are wrong.
TRANSITION: Cut.

### Scene 62  ·  59:10 to 60:03  ·  54 sec  ·  ~130 words
VISUAL: [slide] Final mistake card: "Missing failure paths: no error table; notifications before the save; a precondition the method quietly repairs." A green check beside "refuse, tell, or widen".
MOTION: The card slides in on "failure paths"; the check lands on "refuse".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: None.
NARRATION: Fifth, leaving out the failure paths. No error handling table. Notifications sent before the change is saved, so a rollback leaves a member holding a message about something that did not happen. Or a precondition that the method quietly repairs instead of refusing, so the caller never learns the contract was broken. If recovery is intended, widen the contract and say so. If it is not, refuse the call. The members who meet your error cases are the ones standing at a front desk with a queue behind them. Write the table before the code, because the table is where you find out what the code owes them. Each row of the table is a conversation you would otherwise have with an angry member, so have it on paper first.
TRANSITION: Dissolve.

## SEGMENT 14 [summary]: Summary and what comes next
### Scene 63  ·  60:03 to 61:00  ·  57 sec  ·  ~137 words
VISUAL: [slide] A one slide map of the workshop: left, "pattern budget" with adopted, deferred, rejected; centre, "seven part specification"; right, "contracts, tests and errors". A Pulse Fitness cancelBooking tag sits under the centre.
MOTION: The three regions fade in on "A pattern is a response to a force", "seven part" and "contracts"; the tag appears on "The cancel specification".
AVATAR: Picture-in-picture bottom-right, summarizing.
CAPTION NOTES: Spell "Factory, Strategy, Observer, Adapter, Facade, Singleton, Builder".
NARRATION: Here is the workshop in one minute. A pattern is a response to a force, so state the force, count the places it hurts, write the plain alternative and weigh the cost before drawing any class. For Pulse Fitness that gave a report factory that owns wiring, a waitlist rule that stays a sort key until a second rule is real, an equipment observer for side effects only, an idempotent ClassSpot adapter, and a check in facade that returns results for expected outcomes. Singleton was declined in favor of passing the time in, and Builder was reserved for step by step construction. A method specification has seven parts, each lifted from a model. Contracts in OCL style become guards, assertions and tests, and they reveal missing operations and conflicting models. The cancel specification showed the whole process.
TRANSITION: Cut.

### Scene 64  ·  61:00 to 61:56  ·  56 sec  ·  ~136 words
VISUAL: [slide] Next lecture card: "11A: Data management layer: persistence, files, relational and NoSQL databases." Beside it a note: "Store and transaction: from vague words to real choices". A tag reads "Assignment 5 Part B: your own two scenarios".
MOTION: The 11A card slides in on "eleven A"; the store and transaction note appears on "indivisible step"; the assignment tag pops on "scenarios of your own".
AVATAR: Picture-in-picture bottom-right, warm.
CAPTION NOTES: Say "eleven A". Spell "NoSQL".
NARRATION: Next time, lecture eleven A moves to the data management layer. We will look at persistence, files, and relational and NoSQL databases. The sketches today used a vague word, store, and a transaction. Lecture eleven A turns them into real choices. It also explains why an object loaded from storage on each request changes how Observer is wired, and why a check and a change must be one indivisible step. Assignment five is assigned in week eleven. Its pattern part asks you to apply two patterns to scenarios of your own, so choose them from the case packet. Do not use the ones from either lecture of this week. Write each answer the way we wrote today's problems. The force, the plain alternative, the structure with named classes, and one cost. See you in eleven A.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Applying patterns and writing method specifications (workshop)"
- Cold open: six pattern names and the sponsor's question "What problem does each solve, and what is the plain code instead?"
- Force statement versus pattern name; the five questions table; the tie rule "a tie goes to plain"
- Design decision record: force, options, choice, why, cost accepted, revisit when; example "where does now come from?"
- Pattern map of five Pulse Fitness problems: report factory, waitlist promotion, equipment observer, ClassSpot adapter, check in facade
- Four options for waitlist promotion: inline, sort key, Strategy classes, configuration
- Observer test: "if this reaction is missing, is the business result wrong?" and the five hazards
- Adapter mapping table: ClassSpot states to Booking states, rejects list, idempotent legacy_id
- Anti pattern table: golden hammer, speculative generality, singleton as global, god facade, observer spiral, ceremony factory, leaky adapter, pattern names as class names
- Pattern budget table with adopted, deferred and rejected decisions
- Seven part method specification and the Booking.checkIn decision table
- OCL style contracts for checkIn, nextInLine and ClassSession invariants, marked "not run through a checker"
- Error handling policy table and the cancelBooking specification, OCL contract and consistency check
- Next-lecture card: 11A data management layer; tag for Assignment 5 Part B

## ASSETS NEEDED
- Export diagram w10b-pattern-map.svg from the site (design map scenes)
- Export diagram w10b-spec-sources.svg from the site (specification sources scene)
- Export diagram w10b-cancel-sequence.svg and w10b-cancel-activity.svg from the site (worked example)
- Screen recording of the code-uml-sidebyside widget: Factory with the pattern on, then off, then the next variant ticked; then the Adapter problem at one place and at three places, showing the verdict and caveat lines
- Re-use of the Lecture 7B Booking state machine and the Lecture 7A Cancel a Booking use case for the worked example scenes
- B-roll ideas: a front desk kiosk scan, a coordinator tablet showing an equipment banner, a manager editing a class capacity, a design review whiteboard

## CHAPTER LIST
- 00:00 Cold open: The design review where nobody could say why
- 01:05 What you will be able to do
- 02:00 Choosing patterns by reasoning
- 08:03 Factory for reports and Strategy for the waitlist
- 14:29 Pause and try: which reactions are observers?
- 16:51 Observer for equipment and Adapter for ClassSpot
- 22:34 Facade for check in, and the widget
- 28:05 Singleton, Builder, anti patterns and a pattern budget
- 34:36 Writing a method specification
- 40:54 Contracts, OCL and error handling
- 48:15 Pause and try: one cancel, one seat count
- 50:34 Pulse Fitness worked example: specifying cancelBooking
- 57:29 Common mistakes
- 60:03 Summary and what comes next

