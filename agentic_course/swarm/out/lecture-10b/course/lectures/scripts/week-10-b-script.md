# Week 10 · Lecture B script: Applying patterns and writing method specifications (workshop)

STATUS: gap-filled, review needed
WORDS: 8152
RUNTIME: 60:43

## SEGMENT 1 [cold-open]: We should use a factory
### Scene 1  ·  00:00 to 01:16  ·  76 sec  ·  ~183 words
VISUAL: [slide] A meeting-room card at Pulse Fitness. A speech bubble reads "Let's use a factory." A second bubble reads "For what?" followed by an empty third bubble. A small label says "illustrative scenario".
MOTION: The first bubble pops in on "use a factory"; the second on "For what"; the third stays empty and pulses once on "silence".
AVATAR: Full-screen presenter at first, then picture-in-picture bottom-right. Warm, a little wry.
CAPTION NOTES: Spell "Pulse Fitness" exactly. Say "ten A" and "ten B". This story is invented for the course.
NARRATION: Picture a design review at Pulse Fitness. A developer says, let's use a factory. Someone asks, for what? And the room goes quiet. Nobody has a problem yet. They have a pattern, and they are looking for somewhere to put it. That is the most common way patterns go wrong. In lecture ten A you collected seven of them, along with the contract forms and the method specification. Today is a workshop, so today we train something different. We train judgment. You will learn one repeatable method that starts from a problem and ends with a written decision. We will run it on three new Pulse Fitness cases. One of them will end with the decision to do nothing yet, and I will argue that is a good result. Then we will turn the models you already drew into a method specification, and into test cases. I should say how this lecture is built. There is no slide deck behind it, so it is drafted from the course notes and from the models you have already drawn, and your instructor may adjust it.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:16 to 02:21  ·  65 sec  ·  ~157 words
VISUAL: [slide] Five objective lines build one at a time, with a small badge reading "gap-filled, review needed" in the corner.
MOTION: Each objective builds in on its number; the badge slides in on "no slide deck".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Expand OCL as Object Constraint Language. Spell "Factory, Adapter, Builder".
NARRATION: By the end of this lecture you should be able to do five things. First, apply a seven step workshop method to a Pulse Fitness problem and justify the result, including a decision of no pattern yet, with a written trigger for revisiting it. Second, sketch UML and a code skeleton side by side for a Factory, an Adapter and a Builder, and name the UML element behind each line of code. Third, use edit counts, a data versus behavior test and a contract check to decide whether a pattern pays for its extra structure. Fourth, derive a method specification from a sequence diagram, an activity diagram, a state machine and a class model, and balance it against all four. Fifth, turn contract clauses into guard clauses, assertions and invariant checks, and derive boundary tests and state and event tests from them. This lecture has no slide deck behind it, so it is marked gap-filled for review.
TRANSITION: Cut.

## SEGMENT 3 [content]: The workshop method
### Scene 3  ·  02:21 to 03:17  ·  57 sec  ·  ~137 words
VISUAL: [diagram-build] The seven step loop from the lecture page builds box by box across two rows: problem, candidates, UML sketch, code sketch, contract, check and test, decision record.
MOTION: The boxes appear one at a time on each step name; the dashed return arrow draws on "sends you back"; steps three and four glow together on "side by side".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "ten A". Expand OCL on first use as Object Constraint Language.
NARRATION: The seven patterns from lecture ten A are answers. A workshop starts from the other end, with a problem, and treats a pattern as one candidate among several. The method has seven steps, and every step leaves behind something you can look at. Step one, a problem sentence. Step two, a short list of candidates, always including no pattern. Step three, a UML sketch. Step four, a code sketch drawn beside it. Step five, a contract for the key operation. Step six, a check against your existing models, plus test cases. And step seven, a decision record. If the check in step six fails, you do not patch the code. You go back to the sketch, because a failed check usually means the design is wrong, not the typing. Let's take the steps one at a time.
TRANSITION: Push.

### Scene 4  ·  03:17 to 04:14  ·  57 sec  ·  ~138 words
VISUAL: [side-by-side] Two sentence cards. Left, crossed out: "We need a factory." Right, ticked: "Corporate wants one report, but studios that have not converted still keep their bookings in the old system."
MOTION: The left card is struck through on "not a problem sentence"; the right card slides in on "pressure"; the words "what is hard" and "what is changing" underline in turn on those phrases.
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "problem sentence".
NARRATION: Step one is the problem sentence. One plain sentence that says what is hard and what is changing, written without naming any pattern. We need a factory is not a problem sentence. It is a solution wearing a problem's coat. Here is a real one. Corporate wants one report, but studios that have not converted still keep their bookings in the old system. Look at what that sentence contains. There is a pressure, which is that two systems must be read at once. There is something changing, which is the conversion, studio by studio. And there is no pattern name anywhere in it. This matters because the sentence is what you will test every candidate against later. If a design does not make that sentence easier, it is not a solution, however elegant it looks on a diagram.
TRANSITION: Cut.

### Scene 5  ·  04:14 to 05:34  ·  79 sec  ·  ~191 words
VISUAL: [whiteboard] A running Pulse Fitness whiteboard begins. Three index cards under the heading "Candidates": "Plainest code that works", "Candidate pattern A", "Candidate pattern B", each with a cost line.
MOTION: The three cards drop onto the board on "two or three"; the first card is circled on "no pattern"; a cost line writes itself under each on "what it costs".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: None.
NARRATION: Step two is the candidates. List two or three designs, and always list no pattern, by which I mean the plainest code that works. Give every candidate one sentence on what it costs. This habit does two jobs. First, it stops you falling in love with the first idea. Second, it makes the cost of structure visible, because every pattern you add is more types to read, more files to change and more to explain to the next person. The plainest code is usually the cheapest today. The question the workshop asks is whether tomorrow's pressure is going to make that cheapness expensive. Sometimes it will. Sometimes the honest answer is that nothing is coming, and then the plain code wins. We will see both outcomes before the hour is over. Here is a Pulse Fitness way to feel it. Suppose the front desk wants a printed roster. The plainest code is a loop that prints names. A pattern might offer pluggable formats, but if there is exactly one format and nobody has asked for another, the loop is the right answer today, and you simply note what would change that.
TRANSITION: Cut.

### Scene 6  ·  05:34 to 06:40  ·  66 sec  ·  ~160 words
VISUAL: [side-by-side] A UML class box on the left and a code panel on the right. Lines connect each UML member to the code line that realizes it. One code line has no connector and is highlighted amber.
MOTION: Connectors draw one by one on "every UML element"; the amber line pulses on "no UML parent"; the two panels swap sides briefly on "either direction".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Expand UML as Unified Modeling Language on first use.
NARRATION: Steps three and four go together. Draw the Unified Modeling Language sketch, which we call UML, and write the code skeleton right beside it. In the UML, show only the roles that matter. Who is the client, which type is the interface, which classes vary. In the code, write class headers, fields and one key method. Now do the check that gives this lecture its signature. Every UML element should map to lines of code, and every line of code should map back to a UML element. A line with no UML parent is a hidden design decision. Somebody made a choice and the diagram does not show it. Walk the mapping in both directions. A design is only trustworthy when you can go from either view to the other. In practice this takes ten minutes on a whiteboard. The sketch is not for the archive. It is a thinking tool, and the mapping check is what makes it useful.
TRANSITION: Push.

### Scene 7  ·  06:40 to 07:49  ·  70 sec  ·  ~168 words
VISUAL: [slide] Two cards. "Step five: contract" with the three words precondition, postcondition and invariant. "Step six: check and test" with a balance scale between "sketch" and "existing models", and a small test table below.
MOTION: The contract card builds in on "contract"; the scale tips level on "balance"; a red return arrow flicks back toward step three on "go back".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "Object Constraint Language" in full the first time.
NARRATION: Step five is the contract. For the key operation, write the precondition, the postcondition and the invariant, first in plain language and then in the Object Constraint Language from lecture ten A. You will see that writing the postcondition is where designs get honest, because it forces you to say what you can really promise. Step six is the check. Balance the sketch against the models you already have, the class diagram, the sequence diagram and the state machine. Ask whether every name exists, whether every rule has the data it needs, whether every guard agrees. Then derive test cases from the contract. If the check fails, go back to step three. A contract that cannot be written, or tests that cannot be derived, are the earliest warning a design can give you. People skip the contract because it feels like paperwork. In a workshop it is the quickest honest test of a design, because it takes a few lines and it surfaces missing data and impossible promises.
TRANSITION: Cut.

### Scene 8  ·  07:49 to 08:46  ·  56 sec  ·  ~136 words
VISUAL: [slide] The decision record table for the waitlist case with fields Problem, Chosen, Rejected, Cost accepted, Tripwire, filled in one row at a time.
MOTION: Rows fill in on "problem", "chosen" and "rejected"; the Tripwire row gets an amber border on "tripwire"; a small footnote about illustrative names fades in on "illustrations".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: Spell "tripwire". Say "Pulse Fitness" exactly.
NARRATION: Step seven is the decision record, and it is short. The problem, what you chose, what you rejected, the cost you accept, and a tripwire. The tripwire is a concrete, observable event that tells you to revisit the decision. For example, a studio manager asks for a different waitlist order. Without a tripwire, a decision is just a mood. With one, even a no pattern decision can be reviewed. One note before we start the cases. All the class and method names you will see today are illustrations. The Pulse Fitness case packet fixes the business facts, such as four studios, a phased conversion, and the booking states. It names nothing beyond the eleven classes in the Assignment four key. Where the packet is silent, I will say so out loud, and label what I assume.
TRANSITION: Cut.

### Scene 9  ·  08:46 to 09:12  ·  26 sec  ·  ~64 words
VISUAL: [slide] Recap card: "Seven steps: problem, candidates, UML, code, contract, check and test, decision record. A failed check goes back to the sketch."
MOTION: Seven chips build in on "seven steps"; the return arrow flashes on "goes back".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Quick recap. Start from a problem sentence with no pattern name in it. List candidates, and always include no pattern. Sketch UML and code side by side and map every element in both directions. Write the contract, check it against your models and derive tests. If the check fails, go back to the sketch. And finish with a decision record that includes a tripwire.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 4 [content]: Workshop one, a report that reads two systems
### Scene 10  ·  09:12 to 10:06  ·  54 sec  ·  ~130 words
VISUAL: [timeline] A conversion timeline for the four studios, Riverside, Uptown, Harbor and Eastgate, with cutover markers at different points, and a ClassSpot sunset marker at the far right. A corporate report icon sits above, with arrows pointing down to both systems.
MOTION: The cutover markers appear one by one on "studio by studio"; the report icon drops in on "one report"; a warning badge reading "overfills" lands on ClassSpot on "silently overfill".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "ClassSpot", "PBMS", "Riverside, Uptown, Harbor, Eastgate". Expand PBMS as Pulse Booking and Membership System.
NARRATION: Workshop one. Here are the facts from the case packet. Pulse is converting from ClassSpot to the Pulse Booking and Membership System, which we call PBMS, and the conversion must be phased or parallel run, studio by studio. ClassSpot has no real waitlist, and it lets popular classes silently overfill. Corporate wants cross studio utilization reporting. Put those together and a gap appears. For the weeks while some studios have cut over and others have not, one report has to read from both systems. The packet does not say how ClassSpot data can be read. Its migration budget implies booking history can be extracted, so I assume ClassSpot can give us, per class, a capacity, a booked count and an attended count. Every name from here on is an illustration.
TRANSITION: Push.

### Scene 11  ·  10:06 to 11:10  ·  65 sec  ·  ~156 words
VISUAL: [slide] The problem sentence at the top, then the candidates table with three rows: no pattern, Adapter, Adapter plus Factory, each with its cost.
MOTION: The sentence types in on "one utilization report"; the table rows appear on "no pattern", "Adapter" and "plus Factory"; the cost column highlights on "costs".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Adapter" and "Factory".
NARRATION: Step one, the problem sentence. Corporate wants one utilization report, but a studio that has not cut over still keeps its bookings in ClassSpot. Step two, candidates. Candidate one, no pattern. An if and else in the report code. Before the cutover date, read ClassSpot, otherwise read PBMS. It is the cheapest today, but the branch, and ClassSpot's data shape, get copied into every report. Candidate two, an Adapter. A usage source interface that a PBMS reader and a ClassSpot wrapper both implement. Three new types, but ClassSpot's shape stays inside one class. Candidate three, the Adapter plus a small Factory that picks the source for a studio and a day. One more class, but the cutover decision lives in one place. Notice that these are not ranked yet. At step two you only want the honest list and the honest costs. The choosing comes after we have sketched them, because sketching often changes the costs.
TRANSITION: Cut.

### Scene 12  ·  11:10 to 12:14  ·  63 sec  ·  ~153 words
VISUAL: [diagram-build] The diagram w10b-usage-adapter builds up: ReportRunner and the UsageSource interface first, then the two implementers, then ClassSpotClient marked vendor, then the factory with dashed create arrows.
MOTION: ReportRunner and the interface appear on "runner"; the two realization arrows draw on "both implement"; ClassSpotClient slides in on "vendor class"; the dashed arrows draw on "factory".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "UsageSource", "ClassSpotUsageAdapter", "UsageSourceFactory".
NARRATION: We choose the third candidate, and here is why. The report will be run from several screens and exports during the conversion. And the vendor's data shape is the thing most likely to change, or to vanish entirely, when ClassSpot is switched off. So let's draw it. ReportRunner is the client. It uses an interface called UsageSource, with one operation, usageFor, taking a studio and a date range. Two classes realize that interface, drawn with the dashed line and hollow triangle. PbmsUsageSource reads the new system. ClassSpotUsageAdapter holds a ClassSpotClient, the vendor class, and translates. Finally UsageSourceFactory creates one or the other. Notice that the runner depends on the interface and the factory, and never on ClassSpot. I also like to ask what happens if ClassSpot changes a field name, or adds a second kind of record. If the answer is that only the adapter changes, then the design is doing its job.
TRANSITION: Cut.

### Scene 13  ·  12:14 to 13:24  ·  70 sec  ·  ~169 words
VISUAL: [side-by-side] The UML diagram on the left, a Java style code sketch on the right. Five connector lines tie UML elements to code lines: the interface, the realization, the vendor field, the factory return, the runner call.
MOTION: Each connector draws on the matching phrase: "interface", "implements", "private field", "factory", "runner"; the matching code line highlights as its connector arrives.
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "fetch stats" for fetchStats.
NARRATION: Now step four, the code beside the UML. The interface in the diagram becomes an interface declaration with one method. The realization arrow becomes the words implements UsageSource on the adapter class. The association from adapter to ClassSpotClient becomes one private field, and one call to fetch stats inside the method. The dashed create arrows from the factory become a single return statement that chooses the adapter when the day is before the studio's cutover date, and the PBMS source otherwise. And the runner becomes two lines, ask the factory for a source, then call usage for. Read that last pair slowly. It contains no mention of ClassSpot anywhere. That absence is the whole point of the design, and you can verify it by reading the code. One more thing. The factory holds a single ClassSpotClient, created once at startup and passed in. Nothing here needs a Singleton. Passing the one object in gives us one copy without a hidden global, and a test can pass in a fake.
TRANSITION: Cut.

### Scene 14  ·  13:24 to 14:21  ·  58 sec  ·  ~139 words
VISUAL: [whiteboard] The Pulse whiteboard grows. The Studio class from the Assignment four key is drawn with studioId, name and address, and a new amber attribute cutoverDate is added. Below it a date range bar is split by a cutover marker into a ClassSpot part and a PBMS part.
MOTION: The amber attribute writes itself in on "cutover date"; the range bar splits on "crosses"; two calls label themselves on "two calls".
AVATAR: Picture-in-picture bottom-right, a small smile of discovery.
CAPTION NOTES: Spell "cutoverDate". Say "necessary and sufficient".
NARRATION: Now look at what the factory's rule needs. It needs a cutover date for each studio. The Assignment four key gives Studio an id, a name and an address, and nothing about conversion. This is the sufficient check from lecture ten A doing real work. A rule in the sketch refers to data the class model does not hold, so the model needs a new attribute, or a separate cutover table. The same sketch exposes a second problem. Suppose a report covers the whole month, and Harbor cuts over on the fifteenth. Then the early days must come from ClassSpot and the later days from PBMS. The factory cannot return one source for that range. So the runner must split the range at the cutover date and make two calls. Neither problem showed up until we drew the code.
TRANSITION: Cut.

### Scene 15  ·  14:21 to 15:19  ·  58 sec  ·  ~141 words
VISUAL: [slide] The OCL block for usageFor with three clauses, and below it a ClassSpot data row where booked is twenty-three and capacity is twenty, stamped in amber.
MOTION: The precondition line types in on "precondition"; the first postcondition is crossed out on "silently overfill"; the overbooked flag clause replaces it on "flag".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Say "booked at most capacity". Expand OCL on first use if not yet expanded.
NARRATION: Step five, the contract. For usageFor the precondition is easy. The start must not be after the end. The postcondition is where the lesson lives. The natural promise is that every row returned has booked no greater than capacity. But the case packet says ClassSpot lets popular classes silently overfill. So a ClassSpot row can show twenty three booked in a class of twenty, and the adapter cannot truthfully promise otherwise. You have three honest choices. Clamp the number and lose information. Throw the row away and understate demand. Or let the row through with an overbooked flag. We choose the flag, because the report can then show overfilled classes as a finding instead of hiding them. An adapter must keep the same contract as its interface. Writing the contract is how you find out what that contract can honestly say.
TRANSITION: Cut.

### Scene 16  ·  15:19 to 16:29  ·  69 sec  ·  ~167 words
VISUAL: [chart] A two column bar chart of dependencies for ReportRunner. Without the pattern: two bars, both labelled concrete, one marked vendor. With the pattern: two bars labelled interface and factory. A caption reads "same count, different kind".
MOTION: The left bars rise on "without the pattern"; the right bars rise on "with the pattern"; the caption fades in on "same count".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Mention "lecture eight A" for the dependency counts.
NARRATION: Step six, the check. Count dependencies the way lecture eight A did. Without the pattern, ReportRunner depends on two concrete classes, and one of them is a vendor class. With the pattern, it depends on an interface and a factory, and only the adapter depends on ClassSpot. Notice that the number did not fall. It was two and it is still two. I want to say that out loud, because people expect patterns to reduce counts. What changed is what kind of thing the runner depends on, and where the vendor dependency sits. Then derive tests from the contract. A row where booked equals capacity. A row where booked is one above. A range where the start is after the end. And a range that crosses the cutover date. If you want a rule of thumb, count what a change touches, not how many things there are. A good seam does not reduce the number of boxes. It reduces the number of boxes that must change together.
TRANSITION: Cut.

### Scene 17  ·  16:29 to 17:27  ·  58 sec  ·  ~141 words
VISUAL: [slide] The decision record for workshop one: Chosen adapter plus factory; Rejected if and else in each report; Cost accepted three new types and a cutover attribute; Tripwire when ClassSpot is switched off for the last studio, delete the adapter.
MOTION: The four rows fill in on "chosen", "rejected", "cost" and "tripwire"; the last row gets a small trash icon on "delete the adapter".
AVATAR: Picture-in-picture bottom-right, summarizing.
CAPTION NOTES: Spell "ClassSpot".
NARRATION: Step seven, the decision record. Chosen, an adapter plus a factory. Rejected, an if and else copied into each report. The cost we accept is three new types, and a cutover date attribute on Studio. And the tripwire is my favorite part of this one. When ClassSpot is switched off for the last studio, delete the adapter and the factory's second branch. This pattern has a built in end date. Its job is to carry us through the conversion, and when the conversion is over, the structure should go away. Designers rarely talk about removing a pattern, but a decision record that includes the exit makes that conversation easy, and it keeps the code base honest. Write that exit into the record on the day you make the choice, while everyone remembers why the pattern exists. A year later nobody will.
TRANSITION: Dissolve.

### Scene 18  ·  17:27 to 17:55  ·  28 sec  ·  ~67 words
VISUAL: [slide] Recap card: "Adapter hides ClassSpot. Factory decides by studio and day. Missing data found: cutover date. Contract finding: overfill flag. Same dependency count, different kind."
MOTION: Five lines build in on "adapter", "factory", "missing data", "contract" and "same count".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. The adapter hides ClassSpot's shape and the factory picks a source for a studio and a day. Drawing the code exposed a missing attribute, the cutover date, and a range that crosses it. Writing the contract exposed that ClassSpot can overfill, so we added a flag. The dependency count stayed the same, but its kind changed. And the decision record ends with the pattern's own exit.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 5 [content]: Workshop two, a request with many options
### Scene 19  ·  17:55 to 18:47  ·  53 sec  ·  ~127 words
VISUAL: [slide] A mock report form with fields: date range, studios, metrics for fill rate, no-show rate and equipment downtime, grouping by studio or by week. The problem sentence sits above it.
MOTION: Form fields appear in turn on "date range", "studios", "metrics" and "grouping"; the problem sentence underlines on "some or all studios".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "fill rate", "no-show rate", "equipment downtime".
NARRATION: Workshop two uses the same report, from the other side. The corporate operations lead wants fill rate, no show rate and equipment downtime, those three are named in the case packet, for some or all studios, over a date range, grouped by studio or by week. That is the problem sentence, nearly word for word. Notice what is hard here. It is not that the report is complicated. It is that the request has many parts, most of them optional, and each screen or export wants a different mixture. Somebody has to hand that mixture to the report code. How you hand it over decides whether the call sites stay readable, and whether adding an option next month breaks every caller that does not care about it.
TRANSITION: Push.

### Scene 20  ·  18:47 to 19:39  ·  52 sec  ·  ~125 words
VISUAL: [slide] The candidates table: seven parameter constructor, builder, plain object with public fields, and a fourth card marked "language features: named arguments or a parameter object", each with a one line cost.
MOTION: The three cards appear on "constructor", "builder" and "public fields"; the fourth card slides in on "named arguments" with an amber note "check the language".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "named arguments".
NARRATION: Candidates. One, a constructor with every option. Short to write, but a call with seven positional values is a trap. Two, a builder. A small class that collects the options through named steps and then creates the request. Three, no pattern in its plainest form, a plain object whose fields anyone can set. That is simple, but nothing stops a half filled request from being used. And there is a fourth candidate that belongs on any list like this one. Does your language already have named arguments or a parameter object? Several modern languages do, and when they do, a builder may add very little. For this workshop we assume a language without named arguments, such as the Java style we use in the sketches.
TRANSITION: Cut.

### Scene 21  ·  19:39 to 20:28  ·  49 sec  ·  ~118 words
VISUAL: [diagram-build] A UML sketch builds: ReportScreen on the left, UtilizationReportBuilder with four chained operations in the middle, an immutable ReportRequest on the right, a dashed create arrow from builder to request, and an invariant note under the request.
MOTION: The screen and builder appear on "chained setters"; the create arrow draws on "build"; the invariant note slides in on "immutable".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "UtilizationReportBuilder", "ReportRequest".
NARRATION: Our sketch. A UtilizationReportBuilder has chained setters, each returning the builder, so calls read like a sentence. It has defaults, all studios and grouped by studio. And it has a build operation that returns an immutable ReportRequest. The screen names only the options it cares about. Compare this with the ClassSessionBuilder in lecture ten A. That builder produced a domain entity that lives in the database. This one produces a short lived request object, and the value is different. It keeps call sites readable, and it keeps them from breaking when an option is added. A new setter edits none of the callers that do not care about it. A new constructor parameter edits every one of them.
TRANSITION: Cut.

### Scene 22  ·  20:28 to 21:21  ·  53 sec  ·  ~128 words
VISUAL: [side-by-side] Plain code on the left, a seven argument constructor call with two nulls and a true. Builder code on the right, chained named calls. Amber circles mark each null on the left.
MOTION: The amber circles pop on "which null"; the left panel greys out on "swap two arguments"; the right panel steadies with a tick on "reads like a sentence".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "connascence of position" and "connascence of meaning".
NARRATION: Look at the plain version. A request with seven positional values, a null in the studios slot, another null in the metrics slot, and a true at the end. Which null means all studios? Which means none? Only the author knows. That is connascence of meaning, from lecture eight A, because every caller must agree on what a null stands for. And if two arguments of the same type are swapped, the code still compiles and quietly asks the wrong question. That is connascence of position. Now the builder version. Date range, then metrics, then group by, then build. Each option has a name. Anything not mentioned takes its default. A reader can see what the call asks for, and a reviewer can see what it leaves alone.
TRANSITION: Cut.

### Scene 23  ·  21:21 to 22:11  ·  50 sec  ·  ~122 words
VISUAL: [slide] The OCL invariant for ReportRequest, from less than or equal to the end, metrics not empty, studios not empty. Beside it a three item list showing where checks could go: each setter, build only, nowhere.
MOTION: The invariant types in on "invariant"; setter and nowhere are crossed out on "cannot know" and "nowhere"; build is ticked on "all problems at once".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "notEmpty" as "not empty".
NARRATION: Step five, the contract. The invariant of the request is the interesting part. The start is not after the end, at least one metric is chosen, and at least one studio is included. The question is where to check. Not in each setter. A date range setter cannot know whether the range is valid, because it does not yet know the other end. Put the checks in build. There, all the values are known, and one failure message can list every problem together, so the person fixes the report form once instead of three times. And because the request has no setters, once build returns, the invariant holds for the object's whole life. That is the strongest guarantee a class can give.
TRANSITION: Cut.

### Scene 24  ·  22:11 to 23:16  ·  65 sec  ·  ~156 words
VISUAL: [slide] The decision record for workshop two, with Chosen builder, Rejected seven parameter constructor, Cost accepted one extra class, Tripwire no more options and a language with named arguments.
MOTION: Rows fill in on "chosen", "rejected", "cost" and "tripwire"; the last row gets a dotted outline on "named arguments".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: None.
NARRATION: The decision record. Chosen, a builder. Rejected, the seven parameter constructor. The cost we accept is one extra class that mirrors the product. And the tripwire has two halves. If the report stops growing, and the language offers named arguments, the builder can be replaced by a plain constructor. So this pattern, like the last one, comes with a way to retire it. Step six checks passed. The request is always valid, call sites are readable, and the tests write themselves. One with the end before the start, one with no metric, one with every option omitted that should produce the defaults, and one with all options given. One more honesty check on the builder. For an object with two or three simple fields, skip it and use a plain constructor. A builder earns its extra class only when there are many parts, most of them optional, and several callers who each want a different mixture.
TRANSITION: Dissolve.

### Scene 25  ·  23:16 to 23:38  ·  22 sec  ·  ~53 words
VISUAL: [slide] Recap card: "Builder for many optional parts. Checks live in build. Immutable product keeps the invariant. Check for language features first."
MOTION: Four lines build in on "builder", "build", "immutable" and "language features".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. A builder fits a request with many mostly optional parts. Validity checks belong in build, where every value is known and every problem can be reported together. An immutable product keeps the invariant true for its whole life. And before you build one, check whether your language already gives you named arguments.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 6 [content]: Workshop three, who is next on the waitlist
### Scene 26  ·  23:38 to 24:34  ·  56 sec  ·  ~135 words
VISUAL: [flow-animation] The Booking state machine excerpt: Waitlisted to Confirmed on spotOpened with the guard "next in line". A cancelled Confirmed booking sends a pulse labelled spotOpened toward a queue of three waiting members, one marked Elite.
MOTION: The pulse travels along the arrow on "seat opens"; the Elite badge glows on "priority waitlist"; a question mark appears over the queue on "does not say".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "spotOpened", "Elite", "Waitlisted". Say "next in line".
NARRATION: Workshop three starts with a gap in the case. The Booking state machine moves a booking from Waitlisted to Confirmed on spotOpened, guarded by next in line. The case packet adds that Elite members get priority on the waitlist, and says nothing more. It does not say whether priority is absolute, so that an Elite member who joins today passes a Basic member who has waited two weeks, or limited in some way. I cannot design the operation without choosing, so I assume the simplest reading. Order by tier rank, with Elite first, then by arrival time. I label that an assumption to confirm with the sponsor. Good analysts do exactly this. They do not invent a rule silently, and they do not stop. They write the assumption down where the sponsor will see it.
TRANSITION: Cut.

### Scene 27  ·  24:34 to 25:28  ·  54 sec  ·  ~131 words
VISUAL: [diagram-build] A waitlist of three people with position numbers one, two and three. A new Elite member joins and slots in at the top, and the old numbers update to two, three and four.
MOTION: The new Elite chip slides in on "late Elite member"; the old position numbers change on "changes whenever"; a slash appears before the word position on "derived".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "derived attribute". Mention "lecture ten A".
NARRATION: There is a consequence, and it is easy to miss. If a late Elite member can jump the line, then a waitlist position cannot be a stored number. Watch. Three people wait, at positions one, two and three. An Elite member joins and takes position one, and every other number changes. Anything that saved those numbers is now wrong. So position is a derived value, computed from the order whenever it is needed. This is the derived attribute idea from lecture ten A, drawn with a leading slash in the class diagram. The waitlist operation can still tell a member their position at the moment they ask. But nothing should store that number and trust it later. A small piece of design came straight out of one sentence of business rule.
TRANSITION: Cut.

### Scene 28  ·  25:28 to 26:34  ·  66 sec  ·  ~160 words
VISUAL: [slide] The problem sentence "When a seat opens, the system must promote the next waitlisted member, and the order is a business rule." with three candidate cards: Strategy interface, one private method, a rule engine marked "far too heavy".
MOTION: The sentence appears on "business rule"; the cards drop in on each name; the rule engine card is greyed on "far too heavy".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "PromotionOrder", "Strategy".
NARRATION: Step one, the problem sentence. When a seat opens, the system must promote the next waitlisted member, and the order is a business rule. Step two, candidates. Candidate one, a Strategy. An interface called PromotionOrder, with a first implementation, tier then time. Candidate two, no pattern. One private method that holds the comparison. Candidate three, a general rule engine, where the order is configured outside the code. I will dismiss that one quickly. For a single rule with two sort keys it is enormous overkill, and I mention it only because it is the kind of idea that sounds sophisticated in a meeting. Now we have a real choice between Strategy and the plain method, and the next scene gives you three questions that settle it. Whenever I hear an idea like a rule engine, I ask who would configure it and who would test it. If the answer is nobody yet, it is a solution waiting for a problem.
TRANSITION: Cut.

### Scene 29  ·  26:34 to 27:31  ·  57 sec  ·  ~137 words
VISUAL: [slide] Three question cards. "1 Behavior or data?" with a small example of two studios and two thresholds. "2 How many variants exist, and who asked for the next?" "3 How cheap is it to add structure later?"
MOTION: Each card flips in on its number; the example under card one writes "fifty percent" and "forty percent" on those phrases; a tick lands on card three on "one named method".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "Harbor" and "Eastgate". Say "fifty percent" and "forty percent".
NARRATION: Three questions, and they apply far beyond this case. Question one. Is the variation behavior, or is it data? Suppose Harbor wanted a low attendance alert at fifty percent fill and Eastgate at forty percent. Those differ by a number, so the design is a stored value for each studio, not two classes. A Strategy is for variants that differ in logic. Question two. How many variants exist today, and who has asked for the next one? Here there is one, and nobody has asked for a second. Question three. How cheap would it be to add the structure later? If the rule sits in one named method, extracting an interface later is a small, local change. So even when you choose no pattern, you can keep the option cheap by isolating the rule in one place.
TRANSITION: Cut.

### Scene 30  ·  27:31 to 28:26  ·  55 sec  ·  ~134 words
VISUAL: [side-by-side] Left, the plain operation ClassSession nextInLine with a comparator on tier rank then created time. Right, the Strategy version with the interface, two implementers and a registration line. A banner across the middle reads "Tripwire: a second ordering requested".
MOTION: The left code builds on "one operation"; the right code builds on "interface"; the banner slides in on "tripwire" and points at the left panel.
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "nextInLine" and "ClassSession". Say "tier rank".
NARRATION: Here is the decision. No Strategy now. One operation on ClassSession, called nextInLine, holds the comparison inside its body. It sorts the waiting bookings by tier rank, so Elite first, and then by the time each booking was created, earliest first. It is a handful of lines. Compare the Strategy version beside it. An interface, a first implementation, a second implementation that nobody has asked for, and a line at startup that picks which one to use. That is more code to read, to test and to explain, for a variation that does not exist. So we write the tripwire into the decision record. When a studio manager asks for a different ordering, extract the interface. Until then the pattern is a cost with no benefit, and the plain code is the better design.
TRANSITION: Cut.

### Scene 31  ·  28:26 to 29:19  ·  53 sec  ·  ~128 words
VISUAL: [screen-recording] The code-uml-sidebyside widget. Case three is open in plain view, then switched to the pattern. The slider is dragged from two places up to five, and the new variant button is pressed three times while the edit counts update.
MOTION: The widget case selector opens on "pick a case"; the slider drags on "five places"; the cost line turns green on "pattern is ahead".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Name the widget "code-uml-sidebyside". Say "edit counts".
NARRATION: Now try the widget on this page, code uml sidebyside. Pick case three and read the plain version. Click the part called tripwire, and notice it lights up code comments, and no UML box. Now switch to the pattern view and see the interface, the orders and the registration. Then use the edit model. Leave the slider at two places that need the choice and press a new variant. By hand that costs two edits. With the pattern it also costs two, so the extra structure has bought nothing. Now slide to five places and press again. Now the pattern is ahead. The model is deliberately crude. It ignores readability and testing, which matter too. Treat its answer as one input to your decision, not the decision itself.
TRANSITION: Cut.

### Scene 32  ·  29:19 to 29:41  ·  22 sec  ·  ~54 words
VISUAL: [slide] Recap card: "Gap found: Elite priority is unclear. Position is derived. Three questions: data or behavior, how many variants, how cheap later. Decision: no pattern yet, with a tripwire."
MOTION: Four lines build in on "gap", "derived", "three questions" and "tripwire".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. The packet is silent on how absolute Elite priority is, so we recorded an assumption. Waitlist position is derived, not stored. Three questions decide a pattern, is it data or behavior, how many variants exist, and how cheap is it to add structure later. We chose no pattern yet, with a written tripwire.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 7 [pause]: Pause and try: pattern or none
### Scene 33  ·  29:41 to 32:19  ·  157 sec  ·  ~54 words  ·  includes 135 sec silent pause
VISUAL: [pause-card] A card showing three Pulse screens, member app, front desk console and corporate dashboard, each with a red box reading "check that membership is Active", and a countdown ring.
MOTION: The three red boxes appear on "three screens"; the countdown ring fills on "two minutes".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "problem sentence". None else.
NARRATION: Pause the video and try this. Here is a problem sentence. Three screens each check that the member's membership is Active before they allow an action, and the check has been copied three times. Run steps one and two. List your candidates, including no pattern, and decide. You have two minutes and fifteen seconds.
PAUSE: 135
QUESTION: Three screens each check that the member's membership is Active before they allow an action, and the check has been copied three times. List two candidates, including no pattern, and decide. Which would you choose, and what is the tripwire?
REVEAL: No pattern is needed. The repair is factoring: put one isActive operation on Membership and have all three screens call it. This is the same factoring that the include relationship did at the requirements level in Week 5 and that Lecture 8A applied to design. A Strategy would be wrong because nothing varies, and a Factory would be wrong because nothing is being created. A reasonable tripwire: if the meaning of active ever differs by tier, revisit with a Strategy.
TRANSITION: Dissolve.

## SEGMENT 8 [content]: From diagrams to a method specification
### Scene 34  ·  32:19 to 33:11  ·  53 sec  ·  ~127 words
VISUAL: [slide] The pause answer: "One isActive operation on Membership, called by all three screens." Then a bridge line "Same discipline for specifications" and a fade into a four row table titled "Where each part comes from".
MOTION: The answer appears on "no pattern"; the word "factoring" underlines on "factoring"; the table fades in on "four parts".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "isActive". Mention "week five" and "lecture eight A".
NARRATION: Here is the answer to the pause. No pattern. The repair is factoring. Put one isActive operation on Membership and have all three screens call it. It is the same move the include relationship made at the requirements level in week five, and that lecture eight A applied to design. A Strategy would be wrong, because nothing varies. A Factory would be wrong, because nothing is being created. Copy and paste was the real problem, and a method fixes it. Notice how much of that answer came from asking what the problem really was. Now we take the same discipline to method specifications. Lecture ten A named four parts, general information, events, message passing and the algorithm. Today the question is where each part is read from.
TRANSITION: Push.

### Scene 35  ·  33:11 to 34:04  ·  53 sec  ·  ~128 words
VISUAL: [slide] A four row table: General information from class diagram, use case and contract; Events from state machine, use case trigger and screen design; Message passing from the sequence diagram; Algorithm from the activity diagram and state machine guards. A question column sits at the right.
MOTION: Rows appear on each part name; the question column fills on "question to ask"; an arrow joins the two diagrams on "balance".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "message passing". Expand UML if not yet used.
NARRATION: Each part has a home. General information comes from the class diagram, the use case and the contract. The question is, is the class right, and does every parameter and return value have a source? Events come from the state machine, the use case trigger and the screen design. Which event starts this method, and from which states is it handled? Message passing comes from the sequence diagram. Does every message sent exist as an operation on the receiver? And the algorithm comes from the activity diagram and the state machine guards. Does every decision node appear, and does every branch end in a defined outcome? Writing the specification is therefore mostly reading and checking, and the writing itself is the balancing step that lecture eight A taught.
TRANSITION: Cut.

### Scene 36  ·  34:04 to 35:03  ·  59 sec  ·  ~142 words
VISUAL: [slide] A complete specification table for Booking.checkIn with rows General information, Events, Messages sent, Algorithm and Errors, filling in one at a time.
MOTION: Rows fill in on "general information", "events", "messages", "algorithm" and "errors"; the use case name appears on "check in at front desk".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "isOpenForCheckIn" and "durationMinutes". Say "lecture seven A".
NARRATION: A small complete example. Booking dot checkIn serves the Check In at Front Desk use case from lecture seven A. General information. It takes a time called at and returns nothing. The precondition is that the booking is Confirmed and the session is open for check in at that time. The postcondition is that status is CheckedIn and nothing else changed. Events. The associate selects the member on today's roster, which is the checkIn event in the Booking state machine. Messages. It asks ClassSession, is open for check in at this time, and gets a Boolean. ClassSession works out the end time from its start and a duration. Lecture ten A noticed that the model stores only a start time and a capacity, so a duration attribute is added first. Errors. A refusal changes nothing and returns a reason to the screen.
TRANSITION: Cut.

### Scene 37  ·  35:03 to 35:56  ·  53 sec  ·  ~128 words
VISUAL: [chart] A four row decision table: Confirmed yes or no against session open yes or no, with outcomes Check in, Refuse outside the window, Refuse not confirmed, Refuse not confirmed.
MOTION: The four rows appear on "four combinations"; the last row is highlighted on "outranks"; a numbered list of the algorithm steps appears beside the table on "algorithm".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "decision table".
NARRATION: The algorithm for checkIn can be written as steps. If the status is not Confirmed, refuse, with the reason not confirmed. If the session is not open at that time, refuse, with the reason outside the check in window. Otherwise set the status to CheckedIn. But a decision table is better at one thing. It cannot skip a case. Two conditions give four rows. Both true, check in. Confirmed but the window is closed, refuse for the window. Not confirmed and window open, refuse as not confirmed. And the fourth row, neither, which the steps already settled. When two conditions combine, ask whether one outranks the other. Here not confirmed is reported first, because the window question is meaningless for a booking that could not check in anyway.
TRANSITION: Cut.

### Scene 38  ·  35:56 to 36:59  ·  63 sec  ·  ~153 words
VISUAL: [side-by-side] Two documents. Left, the sample Check In at Front Desk description from lecture seven A, step two: the class has not yet started. Right, the Booking state machine guard: on class day, before class end. A red double arrow sits between them.
MOTION: The left card slides in on "has not yet started"; the right card slides in on "before the class ends"; the red arrow flashes on "disagree".
AVATAR: Picture-in-picture bottom-right, a raised eyebrow.
CAPTION NOTES: Say "lecture seven B". Spell "Lab 03".
NARRATION: Writing this specification found a contradiction. The sample check in description in lecture seven A says the system verifies that the class has not yet started. The canonical Booking machine says check in is allowed on the class day, before the class ends. The machine is the one that Lab 03 implements, so a specification writer follows the machine, and adds a note. Reconcile with the sponsor, because a member arriving five minutes late either checks in or does not. The point is not who is right. A method specification forces one of the two documents to give way. A team that never writes one ships both, and the front desk finds out on a Saturday morning. In practice you raise it at the next review, with both sentences on one slide, and ask the sponsor to choose. The answer takes thirty seconds, and the cost of not asking is a defect report.
TRANSITION: Cut.

### Scene 39  ·  36:59 to 37:55  ·  56 sec  ·  ~135 words
VISUAL: [chart] A seven by five grid of states against events from the Booking machine, with seven cells shaded as transitions and the other twenty-eight left empty. The checkIn column is highlighted.
MOTION: The grid draws on "seven states and five events"; the seven shaded cells fill on "seven pairs"; the checkIn column highlights on "six of the seven".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "thirty-five", "twenty-eight" and "seven".
NARRATION: The state machine is also a source of events, and it can tell you how many cases to cover. The Booking machine has seven states and five events, so there are thirty five state and event pairs. Seven pairs have a transition. You may have counted eight transitions on the diagram, and that is right, because the capacity checked event from Requested has two arrows separated by guards, and they share one pair. The other twenty eight pairs have no transition, and the rule from lecture seven B applies. An event that nothing handles, and the state does not defer, is discarded, which means the request is refused. So a specification for checkIn should say what the refusal looks like for six of the seven states, instead of leaving it to whoever codes the screen.
TRANSITION: Cut.

### Scene 40  ·  37:55 to 38:50  ·  55 sec  ·  ~133 words
VISUAL: [slide] Two lists. A five item checklist on the left titled "Balance it". A short list of smells on the right: "language specific pseudo code", "the word etcetera", "a hidden clock".
MOTION: Checklist items tick on "message", "decision", "data", "failure" and "time"; the three smells drop in on "smells".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: None.
NARRATION: Here is a checklist for any specification. One, every message the method sends appears in the sequence diagram, and the receiver has that operation. Two, every decision appears in the activity diagram, and every guard agrees with the state machine. Three, every piece of data the algorithm reads is held by a class in the model, or is a parameter. Four, every failure has a stated outcome, and the object is unchanged when the method refuses. Five, time and other hidden inputs are parameters, not calls to a clock. And watch for the smells. A specification written as pseudo code for one language will outlive neither the language nor the design. One with etcetera in it has an undecided case. One that reads the system clock cannot be tested the same way twice.
TRANSITION: Cut.

### Scene 41  ·  38:50 to 39:12  ·  22 sec  ·  ~52 words
VISUAL: [slide] Recap card: "Four parts, four homes. Decision table cannot skip a case. A spec forces documents to agree. Thirty-five pairs: seven transitions, twenty-eight refusals."
MOTION: Four lines build in on "four homes", "decision table", "agree" and "thirty five".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. Each part of a specification is read from a particular model. A decision table cannot skip a case. Writing the specification forces conflicting documents to agree, as we saw with check in. And the Booking machine has thirty five pairs, seven with a transition and twenty eight that must be refused.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 9 [pause]: Pause and try: a decision table for cancel
### Scene 42  ·  39:12 to 41:47  ·  155 sec  ·  ~49 words  ·  includes 135 sec silent pause
VISUAL: [pause-card] A blank decision table with a header for status, with options Waitlisted, Confirmed and any other, and a header for class started, yes or no, plus a blank outcome column, and a countdown ring.
MOTION: The table appears on "decision table"; the countdown ring fills on "two minutes and fifteen seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "Waitlisted" and "Confirmed".
NARRATION: Pause the video and try this. Booking dot cancel takes the time of the request. From the Booking state machine, build a decision table with two conditions, the status and whether the class has started, and give the outcome of every combination. You have two minutes and fifteen seconds.
PAUSE: 135
QUESTION: Using the canonical Booking state machine, write a decision table for Booking.cancel(requestedAt). Conditions: status is Waitlisted, Confirmed or anything else, and the class has started or has not. Give the outcome for each combination.
REVEAL: Waitlisted, started or not: cancel, because Waitlisted to Cancelled on memberCancels has no time guard. Confirmed, class not started: cancel, and the seat is released. Confirmed, class started: refuse, because the guard is before class start. Any other status, started or not: refuse and leave the booking unchanged, because no other state has a memberCancels transition. That is six combinations in total.
TRANSITION: Dissolve.

## SEGMENT 10 [content]: From contract to code and tests
### Scene 43  ·  41:47 to 42:39  ·  52 sec  ·  ~125 words
VISUAL: [diagram-build] The diagram w10b-contract-to-tests builds row by row: contract box, code box, test box, with arrows between them. The cancel decision table answer sits in a small inset at the top right.
MOTION: The inset appears on "answer to the pause"; row one builds on "precondition"; row two on "postcondition"; row three on "invariant".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "Waitlisted" and "Confirmed". Say "six combinations".
NARRATION: First the answer to the pause. There are six combinations. A Waitlisted booking cancels whether or not the class has started, because that transition has no time guard. A Confirmed booking cancels before class start, and the seat is released. A Confirmed booking after class start is refused. And any other status, in either case, is refused and left unchanged, because no other state handles memberCancels. Notice that this table is already most of your test list. That is the theme of this segment. A contract is only useful if it reaches the code and the tests, and the translation is almost mechanical. Each part of the contract has its own code form and its own kind of test. We will take them in turn.
TRANSITION: Push.

### Scene 44  ·  42:39 to 43:44  ·  66 sec  ·  ~159 words
VISUAL: [side-by-side] Contract on the left: "pre: status is Waitlisted, or Confirmed and class not started". Code on the right: a guard clause at the top of cancel that returns refused with a reason before changing anything. Below, a warning card about assertions.
MOTION: The guard clause draws on "first lines"; the state label "unchanged" appears on "before anything changes"; the warning card slides in on "switched off".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "guard clause".
NARRATION: Start with the precondition. It becomes a guard clause. The first lines of the method check it, and refuse before anything changes. A refusal is a normal return path with a reason, or an exception, depending on the language and the layer. The guidance from lecture ten A still holds. When a person's input is wrong, validate it, explain it and offer another choice. When another part of the program breaks a precondition, treat it as a bug and expose it. One point of care. In many languages an assertion can be switched off in production. So never rely on an assertion alone to protect against a bad request from a member. The guard clause must always run, and it must leave the booking exactly as it found it. For example, a member tapping cancel after the class started should see a clear message, this class has already started, and be offered the front desk, not a technical error.
TRANSITION: Cut.

### Scene 45  ·  43:44 to 44:49  ·  65 sec  ·  ~156 words
VISUAL: [side-by-side] Two stacked pairs. Top: postcondition "status is Cancelled and a seat is released" beside two assertion lines. Bottom: invariant "seats taken never exceed capacity" beside a checkInvariant call as the last line of every public operation.
MOTION: Top pair builds on "postcondition"; bottom pair builds on "invariant"; a small red bell rings on "fail loudly".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "checkInvariant".
NARRATION: The postcondition becomes assertions at the end of the method. After cancel, the status is Cancelled, and if the booking had been Confirmed, the seat count went down by one. In tests those assertions run on every call, and they are the cheapest oracle you will ever have, because the expected answer is written once and checked everywhere. The invariant becomes a check. A private method, call it checkInvariant, runs as the last line of every public operation that changes state. For ClassSession it says that seats taken is never more than capacity. If it ever fails, the class has a defect, and it should fail loudly, with enough information to find the operation that broke it, rather than limp along and corrupt a report tomorrow. It also gives later maintainers a safety net. When somebody adds a new operation next year and forgets the invariant, the check catches it the first time a test runs.
TRANSITION: Cut.

### Scene 46  ·  44:49 to 45:44  ·  55 sec  ·  ~132 words
VISUAL: [slide] Three columns titled Preconditions, Postconditions, Invariants, each with a one line test recipe: "one test per violated clause", "boundary examples nineteen, twenty, twenty-one", "sequences, not single calls".
MOTION: Columns appear on each title; the three boundary numbers pop on "nineteen, twenty and twenty one"; a sequence arrow draws across the third column on "sequences".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "lecture fourteen A". Say "nineteen, twenty and twenty-one".
NARRATION: Each clause suggests its own tests. For preconditions, write one test per clause that violates it, and expect a refusal and an unchanged object. For cancel, that is a Confirmed booking after class start, and a CheckedIn booking. For postconditions, write examples at the boundaries. The case packet gives an average capacity of twenty, so test with nineteen, twenty and twenty one bookings. That is one seat left, exactly full, and one over. Lecture fourteen A explains why those boundaries find bugs that a test at ten never will. For invariants, test sequences instead of single calls. Fill a class, cancel a booking, promote a waiting member, and check at every step that seats taken never exceeds capacity. An invariant is a promise across time, so only a sequence can test it.
TRANSITION: Cut.

### Scene 47  ·  45:44 to 46:41  ·  57 sec  ·  ~138 words
VISUAL: [chart] The seven by five Booking grid again, now as a test table. Seven rows labelled "expect transition", twenty-eight rows labelled "expect refusal and no change", with a loop arrow around the whole table labelled "table-driven test".
MOTION: The seven shaded rows appear on "seven"; the twenty-eight rows fade in on "twenty eight"; the loop arrow draws on "one loop".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "table-driven". Say "Lab 03".
NARRATION: The strongest test you can derive from a state machine is a table driven test. Make a table of all thirty five state and event pairs. For each pair, put the booking in that state, fire that event, and check the result. Seven rows expect the listed transition, with the right new state. Twenty eight rows expect a refusal and an unchanged state. One loop runs the whole table. That is a few lines of test code that check an entire diagram, and it is the shape of the tests in Lab 03's state machine engine. It also catches the bug that humans find hardest to notice, which is a transition that exists in the code but not in the diagram. The table has no row for it until you add one, and adding one forces the conversation.
TRANSITION: Cut.

### Scene 48  ·  46:41 to 47:32  ·  51 sec  ·  ~123 words
VISUAL: [side-by-side] Two method headers. Left: cancel taking requestedAt as a parameter, with three test calls at different times. Right: cancel reading the system clock, with a padlock over the test calls.
MOTION: The left tests run in turn on "any moment"; the padlock closes on "cannot be tested"; a green tick appears beside the left panel on "pass the time in".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: None.
NARRATION: Last, make the code testable by what you pass in. A method that takes the time as a parameter can be tested at any moment, including the awkward minute before class starts, and including a class that began ten minutes ago. A method that reads the clock cannot be tested the same way twice, and its contract cannot even be written without mentioning the clock. This is why lecture ten A passed the request time into cancel. It is a tiny design choice with a large payoff, because every time based rule in Pulse, the check in window, the cancellation cutoff, the freeze rule, becomes something you can test in a unit test, without waiting for a real Saturday morning class to arrive.
TRANSITION: Cut.

### Scene 49  ·  47:32 to 47:56  ·  25 sec  ·  ~60 words
VISUAL: [slide] Recap card: "Precondition becomes a guard clause. Postcondition becomes assertions. Invariant becomes a check. Tests: per clause, boundaries, sequences, thirty-five pairs. Pass the time in."
MOTION: Five lines build in on "guard clause", "assertions", "check", "thirty five pairs" and "time".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. A precondition becomes a guard clause that always runs. A postcondition becomes assertions. An invariant becomes a check at the end of every public operation. Tests come from each clause, with boundaries at nineteen, twenty and twenty one, sequences for invariants, and a table over all thirty five state and event pairs. And pass time in as a parameter.
ROLE: recap
TRANSITION: Dissolve.

## SEGMENT 11 [example]: Pulse Fitness worked example, promoting a waitlisted member
### Scene 50  ·  47:56 to 49:02  ·  66 sec  ·  ~159 words
VISUAL: [whiteboard] The Pulse whiteboard shows the Booking machine excerpt, a cancelled Confirmed booking, and the lecture seven A cancel sequence with MemberApp asking ClassSession for nextInLine. A red label reads "no such operation" and a second red label reads "rule in a screen".
MOTION: The first red label appears on "no operation"; the second on "business rule in a screen"; the problem sentence writes itself on "problem sentence".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "promoteNext", "nextInLine" and "BookingService". Say "lecture seven A".
NARRATION: Now the whole method on one operation, promoteNext on BookingService. Step one, the problem. When a Confirmed booking is cancelled before class start, the Booking machine says the first waitlisted booking is promoted, and step four of the cancel use case in lecture seven A says the same. But look for an operation in the class model that does it. There is none. The lecture seven A sequence has the member app asking ClassSession for nextInLine and then confirming the next booking, and lecture seven A itself flags nextInLine as missing. That is the sufficient check from lecture ten A, and it finds a second problem too. The sequence puts a business rule in a screen. All the names that follow are design illustrations, not facts from the case packet. You can run this test on any model. List the behaviors the state machine promises, then look for who delivers each one. The ones nobody owns are your defects.
TRANSITION: Push.

### Scene 51  ·  49:02 to 49:56  ·  54 sec  ·  ~131 words
VISUAL: [slide] Three candidate cards: promotion in the screen, in ClassSession, in BookingService the facade. The last card is ticked, with a note "screens hold no business rules".
MOTION: Cards appear on each location; the last one is ticked on "facade"; a small no pattern badge lands on "no pattern".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "ClassSession", "BookingService".
NARRATION: Step two, candidates. Where should the promotion live? In the screen, as the analysis sequence drew it. In ClassSession, because it knows its bookings. Or in BookingService, the facade from lecture eight A. The screen is out, because in design screens call one operation and hold no business rules. ClassSession should own the ordering rule, as a query called nextInLine, but the sequencing of check, ask, confirm belongs in one place that the member app and the front desk console both share. So BookingService it is. And patterns? None added. The order is one rule, as in workshop three, and the member's notice goes out through the booking's observers from lecture ten A, so promoteNext does not even name a notifier. This time the answer was a placement, not a pattern.
TRANSITION: Cut.

### Scene 52  ·  49:56 to 50:56  ·  60 sec  ·  ~144 words
VISUAL: [diagram-build] The diagram w10b-promote-sequence builds message by message: promoteNext arrives, checkCapacity and its reply, the first opt fragment, nextInLine and its reply, the second opt fragment, confirm, the booking announcing to its observer, and the final return.
MOTION: Messages draw one at a time on "checkCapacity", "nextInLine", "confirm" and "announces"; the two fragment frames draw on "two decisions".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "checkCapacity", "nextInLine", "BookingObserver", "statusChanged".
NARRATION: Step three, the sequence, which is the spine of the specification. A found message, promoteNext, arrives at BookingService. It asks ClassSession, check capacity, and gets back whether there is space. Inside an opt fragment, because it only continues if there is space, it asks ClassSession for the next in line, and gets a booking back, or nothing. Inside a second opt fragment, because it only continues if someone was found, it sends confirm to that Booking. The Booking then announces its status change to its observer, and that is where the member's notice comes from. Finally the method returns the booking. The two opt fragments are the two decisions in the algorithm. Notice the capacity check even though a seat has just opened. The lecture seven A sequence leaves it out, but it protects against two cancellations racing, which we will come back to.
TRANSITION: Cut.

### Scene 53  ·  50:56 to 52:02  ·  66 sec  ·  ~159 words
VISUAL: [slide] The method specification table for promoteNext with rows General information, Events, Messages received, Messages sent, Algorithm, Errors, Notes, filling in row by row.
MOTION: Rows fill in on "general information", "events", "messages", "algorithm" and "errors"; the Notes row gets an amber border on "indivisible".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "spot opened" for spotOpened.
NARRATION: Step four, the specification. General information. It takes a session and a time, and returns a Booking or nothing. Events. It is triggered by the spot opened event, raised after a Confirmed booking is cancelled before class start, and only Waitlisted bookings handle it. Messages received, one, from the cancellation flow. Messages sent, check capacity and next in line to the session, and confirm to the booking, which then announces its own change to its observers. The algorithm. Refuse if the time is not before the start. If no seat is free, return nothing. Ask for the next in line, by tier rank and then arrival time, and return nothing if there is none. Confirm it and return it. Errors. If an observer fails, the promotion stands, because an observer must never be able to undo a booking. Notes. Steps two to four must be one indivisible step per session, or two simultaneous cancellations could promote into one seat.
TRANSITION: Cut.

### Scene 54  ·  52:02 to 53:05  ·  63 sec  ·  ~152 words
VISUAL: [slide] The OCL contract for promoteNext in three clauses and the ClassSession invariant, with the ordering clause shown as a plain language line in an amber note.
MOTION: The precondition types in on "precondition"; the two postconditions on "when nothing is promoted" and "when someone is promoted"; the amber note slides in on "plain language".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "oclIsUndefined" as "O C L is undefined". Say "at pre" for the @pre marker.
NARRATION: Step five, the contract. The precondition is that the time is before the session start. Two postconditions. If the result is undefined, meaning nothing was promoted, then every booking in the session has the same status as before. If a booking was promoted, then it was Waitlisted before and is Confirmed now, seats taken went up by exactly one, and every other booking is unchanged. The invariant on ClassSession is that seats taken never exceeds capacity. One clause stays in plain language, that the promoted booking was first in promotion order. OCL has no simple way to sort by two keys. That is fine. A reviewer turns that sentence into a test, and a clause that becomes a test has done its job. Writing it this way also shows you which clauses are only talk. If a clause cannot be checked by a test or a reviewer, delete it or sharpen it.
TRANSITION: Cut.

### Scene 55  ·  53:05 to 54:00  ·  55 sec  ·  ~133 words
VISUAL: [side-by-side] The sequence diagram on the left, a short Java style promoteNext method on the right. Each message connects to its code line.
MOTION: Connectors draw on "require", "check capacity", "next in line", "confirm" and "return"; an amber bracket closes around three lines on "one indivisible step".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "promoteNext".
NARRATION: Step six, the code beside the sequence. The method starts with a require, the guard clause for the precondition. Then, if check capacity says no, return nothing. Ask the session for the next in line, and if there is none, return nothing. Confirm it. The booking announces its own change to its observers, so the member is told only after the status really changed, and never about a promotion that did not happen. Return the booking. Now the bracket. The capacity check, the lookup and the confirm have to be one indivisible step for each session. Without that, two cancellations at the same moment could each see one free seat and each promote someone. How to make a step indivisible belongs to the data layer, and we meet transactions in lecture eleven A.
TRANSITION: Cut.

### Scene 56  ·  54:00 to 55:04  ·  64 sec  ·  ~155 words
VISUAL: [chart] A six row test table: Elite versus Basic, a full class, nobody waiting, time after start, two Elites, an observer failure. Each row has a capacity of twenty and an expected result.
MOTION: Rows appear on each test number; the first row's Elite chip wins on "tier rank"; the last row gets a small bell on "failure is logged".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "capacity twenty".
NARRATION: Step six also gives us tests, straight from the contract. One. Capacity twenty, nineteen Confirmed, a Basic member waiting since Monday and an Elite member who joined on Tuesday. The Elite member is confirmed and seats taken is twenty. Two. Twenty Confirmed because the cancellation has not been applied. Return nothing, change nothing. Three. Nobody waiting. Return nothing. Four. The time is after the start. Refused, no change. Five. Two Elite members waiting. The one with the earlier arrival time is confirmed. Six. An observer, such as the notifier, fails. The booking is still Confirmed and the notifier logs the failure. Six tests, and each traces to a clause or a decision we made on the way. That traceability is what makes them worth having. Notice the chosen numbers. Capacity twenty is the average from the case packet, and nineteen Confirmed is one below it, which is exactly where an off by one mistake hides.
TRANSITION: Cut.

### Scene 57  ·  55:04 to 55:56  ·  52 sec  ·  ~126 words
VISUAL: [slide] Four gap cards: Elite priority is unclear; no cutoff for late promotion; addBooking requires a Requested booking; the lecture seven A sequence skips the capacity check. The final step reads "Step seven: decision record" with the placement and the tripwire.
MOTION: Cards appear on "first", "second", "third" and "fourth"; the decision record line slides in on "step seven".
AVATAR: Picture-in-picture bottom-right, summarizing.
CAPTION NOTES: Spell "addBooking", "checkCapacity", "seatsTaken".
NARRATION: Step seven is the decision record, and here it also lists the gaps this exercise found. First, the packet does not say how absolute Elite priority is, so the order is an assumption. Second, nothing says how late a promotion may happen. A cancellation two minutes before class promotes someone who cannot arrive. A cutoff window is a policy question for the sponsor. Third, the addBooking contract in lecture ten A requires a Requested booking, and the promotion path in lecture seven A only confirms the next booking, so a promoted booking never passes through addBooking. That works only because seats taken counts Confirmed and CheckedIn bookings by status. Fourth, the lecture seven A sequence does not re-check capacity before promoting, so we added the check.
TRANSITION: Dissolve.

## SEGMENT 12 [mistakes]: Common mistakes
### Scene 58  ·  55:56 to 56:47  ·  50 sec  ·  ~122 words
VISUAL: [slide] Two mistake cards. "Pattern first, problem later." "Treating no pattern as failure."
MOTION: The first card appears on "pattern first"; the second on "no pattern"; a small ticked decision record appears on "tripwire".
AVATAR: Picture-in-picture bottom-right, direct, a little wry.
CAPTION NOTES: None.
NARRATION: Five common mistakes, in three groups. The first group is about choosing. Choosing the pattern first and then looking for a problem to hang it on. You can spot this in a design review when the first thing anyone says is a pattern name. Write the problem sentence without one, and always list no pattern as a candidate. And its mirror image, treating no pattern as a failure. A decision record with a tripwire is a design decision. It says what you chose, what you rejected and what would change your mind, and it keeps the option open by isolating the rule in one named place. If nobody can say what would trigger a revisit, the decision has not really been made.
TRANSITION: Cut.

### Scene 59  ·  56:47 to 57:46  ·  59 sec  ·  ~143 words
VISUAL: [slide] Two mistake cards. "A postcondition the weakest implementation cannot keep." "Specification as language specific pseudo code, with a hidden clock and no failure path."
MOTION: The first card appears on "weakest implementation"; the second on "hidden clock"; a tick lands on "every refusal".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: The second group is about contracts and specifications. Writing a postcondition that the weakest implementation cannot keep. Our adapter had to honor the interface's contract, and ClassSpot could not promise that booked never exceeds capacity. Write the contract to what every implementation can honestly promise, and flag the rest. And writing a specification as pseudo code for one language, hiding the clock, or leaving the failure path out. Describe behavior, not syntax. Pass time in as a parameter. And give every refusal an outcome, including the statement that the object is unchanged. A specification that only describes the sunny day is half of one. A simple habit helps. After you write any specification, read it as if you were the programmer on a deadline and ask what you would have to guess. Every guess you find is a missing sentence in the specification.
TRANSITION: Cut.

### Scene 60  ·  57:46 to 58:47  ·  61 sec  ·  ~147 words
VISUAL: [slide] One mistake card. "Testing only the happy path." Below it, four tick items: one per precondition clause, boundaries nineteen, twenty, twenty-one, an invariant sequence, and a table over thirty-five pairs.
MOTION: The card appears on "only the happy path"; the four items tick on "per clause", "boundaries", "sequence" and "every pair".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: None.
NARRATION: The last mistake is testing only the happy path. A confirmed booking cancels before class, and the test passes, and the team moves on. But the contract told you more. At least one test for each precondition clause, expecting a refusal and an unchanged object. Boundary examples at nineteen, twenty and twenty one. An invariant test across a sequence of operations. And a table driven test over every state and event pair of the Booking machine. If you cannot derive these tests from your contract, the contract is probably vague. And if you can derive them but never write them, the contract is decoration. Contracts earn their place by becoming code and tests. A good question to ask in a review is, which test would have caught the last bug we shipped? If the answer is none of ours, the test list is the thing to fix.
TRANSITION: Dissolve.

## SEGMENT 13 [summary]: Summary and what comes next
### Scene 61  ·  58:47 to 59:40  ·  54 sec  ·  ~130 words
VISUAL: [slide] A one slide map of the lecture. Left: the seven step method with three workshops under it. Right: specification and contract to code and tests. Bottom: the promoteNext example.
MOTION: The regions fade in on "method", "workshops" and "specification"; the workshop outcomes tick on "adapter and factory", "builder" and "no pattern yet".
AVATAR: Picture-in-picture bottom-right, summarizing.
CAPTION NOTES: Spell the three outcomes.
NARRATION: Here is the lecture in one minute. The workshop method has seven steps, a problem sentence, candidates including no pattern, a UML sketch, a code sketch beside it, a contract, a check with tests, and a decision record with a tripwire. Workshop one chose an adapter and a factory to serve one report from two systems, and writing the contract revealed that ClassSpot can overfill. Workshop two chose a builder, with its checks in build. Workshop three chose no pattern yet, with a written tripwire. A method specification is read from the class model, state machine, sequence diagram and activity diagram, and writing one exposes disagreements. A contract becomes guard clauses, assertions and invariant checks, and yields boundary tests and a table over all thirty five state and event pairs.
TRANSITION: Cut.

### Scene 62  ·  59:40 to 60:43  ·  63 sec  ·  ~152 words
VISUAL: [slide] Next lecture card: "11A: Data management layer: persistence, files, relational and NoSQL databases." Beside it, three loose-end chips: a transaction for the check and promote step, a home for cutoverDate, and a stored seat count with its invariant. A tag reads "Assignment 5, assigned in Week 11".
MOTION: The 11A card slides in on "lecture eleven A"; the three chips pop on "transaction", "cutover date" and "seat count"; the assignment tag appears on "assignment five".
AVATAR: Picture-in-picture bottom-right, warm.
CAPTION NOTES: Say "eleven A" and "assignment five". Spell "NoSQL". Expand SQL is not needed.
NARRATION: Next time, lecture eleven A moves down a layer to the data management layer. How objects persist, how files, relational databases and NoSQL databases differ, and how to choose between them. Several loose ends from today lead straight there. The check and promote step needs a transaction. The new cutover date needs a place to live. And a stored seat count would need the invariant that guards it. Assignment five is assigned in week eleven. Its part B asks you to apply patterns to scenarios that were not the lecture's examples. The scenarios in lectures ten A and ten B are now lecture examples, so do not use the usage report, the report request, the waitlist order, or the examples from lecture ten A: the membership factory, the class session builder, the settings singleton, the booking facade, the payment adapter, the notification strategy and the booking observer. See you in eleven A.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Applying patterns and writing method specifications (workshop)", with a "gap-filled, review needed" badge
- Seven step workshop loop: problem sentence, candidates, UML sketch, code sketch, contract, check and test, decision record
- Decision record table: Problem, Chosen, Rejected, Cost accepted, Tripwire
- Workshop one: UsageSource interface, PbmsUsageSource, ClassSpotUsageAdapter, ClassSpotClient (vendor), UsageSourceFactory, cutoverDate attribute, overbooked flag clause
- Workshop two: UtilizationReportBuilder, ReportRequest invariant, "checks live in build", named arguments note
- Workshop three: Elite priority assumption, derived waitlist position, three deciding questions, tripwire banner
- Pause one problem sentence about three copies of the active membership check, and pause two decision table for cancel
- Method specification table for Booking.checkIn, decision table, and the check-in rule versus Booking machine contradiction
- Booking machine grid: seven states, five events, thirty-five pairs, seven transitions, twenty-eight refusals
- Contract to code to tests rows with the boundaries nineteen, twenty and twenty-one
- promoteNext specification, OCL contract, code sketch, six-row test table and four gaps, with nextInLine and BookingObserver
- Next-lecture card: 11A Data management layer, and the Assignment 5 Part B reminder

## ASSETS NEEDED
- Export diagram w10b-workshop-loop.svg from the site (method overview and step scenes)
- Export diagram w10b-usage-adapter.svg from the site (workshop one build-up)
- Export diagram w10b-promote-sequence.svg from the site (worked example, message by message)
- Export diagram w10b-contract-to-tests.svg from the site (contract to code to tests build)
- Screen recording of the code-uml-sidebyside widget: case one with the Contract chip selected, case two in plain view, case three in both views with the slider moved from two to five places and the new variant button pressed three times
- Re-use of the Booking state machine from Lecture 7B and the Book a Class sequence from Lecture 7A for the specification scenes
- B-roll ideas: a front-desk tablet scanning a member code, two developers at a whiteboard, a studio schedule board, a stopwatch beside a class clock

## CHAPTER LIST
- 00:00 Cold open: We should use a factory
- 01:16 What you will be able to do
- 02:21 The workshop method
- 09:12 Workshop one, a report that reads two systems
- 17:55 Workshop two, a request with many options
- 23:38 Workshop three, who is next on the waitlist
- 29:41 Pause and try: pattern or none
- 32:19 From diagrams to a method specification
- 39:12 Pause and try: a decision table for cancel
- 41:47 From contract to code and tests
- 47:56 Pulse Fitness worked example, promoting a waitlisted member
- 55:56 Common mistakes
- 58:47 Summary and what comes next

