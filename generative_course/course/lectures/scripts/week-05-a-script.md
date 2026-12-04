# Week 05 · Lecture A script: Requirements follow-through: definition document, traceability and as-is vs to-be

STATUS: gap-filled, review needed
WORDS: 8123
RUNTIME: 59:21

## SEGMENT 1 [cold-open]: What else does that touch?
### Scene 1  ·  00:00 to 01:20  ·  80 sec  ·  ~193 words
VISUAL: [slide] Title card, then a forwarded message from the Harbor lead instructor sits beside a calm sponsor portrait placeholder with a speech bubble reading "If we say yes, what else changes?"
MOTION: Title builds in on "Requirements follow-through"; the forwarded message slides in on "first claim on any spot"; the speech bubble pops on "what else changes".
AVATAR: Full-screen presenter for the first two sentences, then picture-in-picture bottom-right. Warm, a little wry.
CAPTION NOTES: Spell "Pulse Fitness", "Renee Okafor" and "Harbor" exactly. Expand PBMS as "Pulse Booking and Membership System" on first use.
NARRATION: It is a Tuesday afternoon at Pulse Fitness, and the sponsor, Renee Okafor, forwards you a message from the lead instructor at the Harbor studio. The instructor wants her regular students to get first claim on any spot that opens up from a waitlist. It sounds small. Renee asks you one question. If we say yes, what else changes? You have two ways to answer. You can say, let me think and get back to you, and then spend two days rereading documents and cornering colleagues in hallways. Or you can open one table, find the requirement about promoting waitlisted members, and read across its row to see which use cases, which designs and which tests depend on it. The second answer takes five minutes, and it only exists if somebody built the links while the work was fresh. That is today's lecture. We will turn a list of requirements into a controlled, linked body of work for the Pulse Booking and Membership System, which we will call PBMS. Then we will look at the documents around it, and at how to compare the system Pulse has today with the one it needs.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:20 to 02:22  ·  62 sec  ·  ~151 words
VISUAL: [slide] Five objectives appear one at a time on a clean card, with a small badge reading "Assignment 2 due, Assignment 3 assigned".
MOTION: Each objective builds in on its number; the badge slides in on "assignment two".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Spell "as-is" and "to-be" with hyphens. Say "assignment two" and "assignment three" in words.
NARRATION: By the end of this lecture you should be able to do five things. First, assemble a requirements definition document from raw findings, giving every requirement an identifier, a type, a priority, a source and a status, and explain how change control protects the agreed version. Second, build a traceability matrix from requirements to use cases, and diagnose its gaps, orphans and overloaded rows. Third, tell the system request, the requirements definition and the system proposal apart by purpose, audience and the decision each one supports. Fourth, contrast the as-is and to-be systems, and choose between automation, improvement and reengineering with reasons drawn from the project. Fifth, carry your assignment two requirement identifiers into candidate use cases, and trace three of them back. Assignment two is due at the start of this lecture, and assignment three, the use-case model, is assigned this week, so this session is the bridge between them.
TRANSITION: Cut.

## SEGMENT 3 [content]: The requirements definition document
### Scene 3  ·  02:22 to 03:36  ·  73 sec  ·  ~177 words
VISUAL: [slide] Three reader cards, Sponsor, Designer and Tester, each pointing at one shared page labeled "Requirements definition".
MOTION: Cards slide in one at a time on "the sponsor", "the designer" and "the tester"; the shared page glows on "one document".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "requirements definition" as two words. No acronyms in this scene.
NARRATION: Last week ended with raw material. You had quotes, observations and a handful of requirement rows. The requirements definition is where that material becomes a controlled artifact. It is the written statement of what the system must do and how well it must do it, organized so that different readers can find what they need. Think about who opens it. The sponsor reads the business requirements and the priorities, because those decide where money goes. A designer reads the functional and non-functional statements, because those shape the models and screens. A tester reads for anything that could be checked, because every checkable statement is a future test. One document serves all three readers, which is why structure matters more than prose style here. That is also why the usual format is an outline of short numbered statements, not an essay. A statement you can number can be reviewed, ranked, counted and pointed at by other documents. A paragraph of flowing prose can be admired, but nobody can say which sentence a use case is supposed to satisfy.
TRANSITION: Push.

### Scene 4  ·  03:36 to 04:47  ·  72 sec  ·  ~173 words
VISUAL: [slide] An outline table builds row by row: Purpose and scope, Stakeholders and glossary, Business requirements, Functional requirements, Non-functional requirements, Constraints and assumptions, Out of scope, Open issues, each with a Pulse Fitness example.
MOTION: Rows appear on "purpose and scope", "constraints and assumptions" and "open issues"; the ClassSpot date highlights on "eight months".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "ClassSpot" and "FitBill" exactly. Say "non-functional" with the hyphen.
NARRATION: There is no single mandatory template, but a definition for a project like PBMS usually has the same bones. It opens with purpose and scope, one paragraph saying why the system exists and where this release stops. For PBMS, it replaces ClassSpot, FitBill and the paper equipment binder, while payment processing stays with the existing gateway. Next comes a stakeholder list and a glossary, so that booking, Confirmed and Waitlisted mean exactly one thing everywhere. Then the three requirement levels in turn. Business requirements say why. Functional requirements say what the system does or holds. Non-functional requirements say how well, with a measure. After those, constraints and assumptions record the fixed limits, such as the ClassSpot shutdown in eight months and the one-time budget ceiling. Out of scope lists what was heard and deliberately deferred. Open issues holds questions still waiting for an answer, for example whether a guest may book a first class without an account. A reader who finds an open issue knows not to treat the surrounding text as settled.
TRANSITION: Cut.

### Scene 5  ·  04:47 to 05:55  ·  68 sec  ·  ~165 words
VISUAL: [side-by-side] Left, a bare sentence "The system shall promote the next waitlisted member." Right, the same sentence as a table row with ID, Type, Priority, Source and Status columns filled in.
MOTION: The columns slide onto the right row on "identifier", "priority" and "source"; the status cell flips from Proposed to Agreed on "deferred or rejected".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "F R dash zero three" as written for the voice tool. Say "must, should, could, won't".
NARRATION: A statement alone is not enough. Each row carries attributes, and the attributes let you sort, filter and defend the document later. The identifier is a stable code, such as F R dash zero three. Never reuse a retired number, and never renumber to tidy up, because other documents already point at the old one. The type says business, functional or non-functional. The priority signals how badly the business needs it. A three-step scale of high, moderate and low works, and many teams use must, should, could and won't instead. The labels matter less than the habit of ranking, and the ranking is the sponsor's judgment, not the analyst's. At Pulse Fitness the fixed ClassSpot date gives a useful test. Anything without which booking cannot go live at all four studios on time is high. The source is the quote, document or meeting that produced the row. And the status says proposed, agreed, deferred or rejected, so the document records decisions and not just hopes.
TRANSITION: Dissolve.

### Scene 6  ·  05:55 to 07:05  ·  70 sec  ·  ~169 words
VISUAL: [diagram-build] A timeline bar labeled "Requirements definition" with a flag at the sponsor sign-off labeled "Baseline v1.0", then a change request card arriving after the flag and a review group stamping it Accepted, Deferred or Rejected.
MOTION: The flag drops on "sponsor reads the definition and signs it off"; the change request card slides in on "raise a change request"; the stamps appear on "accepts, defers or rejects".
AVATAR: Picture-in-picture bottom-right, serious but friendly.
CAPTION NOTES: Spell "baseline" and "change request". Say "version one point oh".
NARRATION: At some point the sponsor reads the definition and signs it off. That agreed version is called the baseline. After that, nobody simply edits a requirement. They raise a change request that says what should change, who asked, why, and what the change touches. A small review group accepts, defers or rejects it, and the document records the outcome under a new version number. This is not bureaucracy for its own sake. A project with a fixed date and a fixed budget cannot absorb every good idea, and the baseline is how the team stays honest about trade-offs. It also protects the analyst from quiet drift, where the system slowly stops matching the document and nobody can say when it happened. Notice the phrase, what the change touches. A request is not judged by how reasonable it sounds. It is judged by what it costs, and you cannot know the cost unless you can see what depends on the requirement. We will build that visibility in a few minutes.
TRANSITION: Cut.

### Scene 7  ·  07:05 to 08:16  ·  71 sec  ·  ~171 words
VISUAL: [whiteboard] The running Pulse whiteboard opens with the first requirement rows F R dash zero two and F R dash zero three, and the instructor's request appears as a sticky note aimed at F R dash zero three with a question mark.
MOTION: The sticky note lands on "regulars get first claim"; F R dash zero three is circled on "promotes the next member in line"; three question marks appear beside it on "use cases, designs and tests".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "waitlist" as one word. Say "F R zero three".
NARRATION: Let's put the opening story into the document. F R zero three says that when a spot opens, the system promotes the next waitlisted member automatically. The Harbor instructor wants a different rule, where her regulars jump the line. That is a legitimate wish. It also collides with the requirement as written, because next in line and regulars first are different rules. So the analyst writes a change request. Source, the Harbor instructor. Reason, protect regulars who built a following. Affected requirement, F R zero three. And then comes the line that most beginners cannot fill in, which is the affected use cases, designs and tests. Without links, that line says, unknown. A sponsor who reads unknown will either approve blindly or reject out of caution, and neither is a decision. Good change control makes the cost visible, so the sponsor can say yes with eyes open, or say not in this release and put the idea on the future list. Visibility needs a record of links, and that is traceability.
TRANSITION: Dissolve.

### Scene 8  ·  08:16 to 08:35  ·  19 sec  ·  ~46 words
VISUAL: [slide] Recap card: "Numbered statements. Five attributes. Baseline. Change request. Cost must be visible."
MOTION: Lines build on "numbered", "baseline" and "cost".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. A requirements definition is an outline of numbered statements that sponsor, designer and tester can all use. Every row carries an identifier, type, priority, source and status. The sponsor's sign-off creates the baseline, and later changes arrive as change requests judged by what they touch.
TRANSITION: Cut.

## SEGMENT 4 [content]: Traceability: following a requirement through the work
### Scene 9  ·  08:35 to 09:49  ·  74 sec  ·  ~179 words
VISUAL: [diagram-build] The diagram w05a-trace-chain.svg builds left to right: business need B R dash one, requirement F R dash twelve, use case U C dash zero six, then the design and test boxes appear greyed.
MOTION: Boxes draw one by one on "business need", "requirement" and "use case"; the last two boxes fade in on "added in later phases".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "B R dash one", "F R dash twelve" and "U C dash zero six" as identifiers. Say "checkIn operation" as two words.
NARRATION: Traceability is the ability to follow an item from where it came from to where it ends up. For requirements, the chain runs from a business need, to a requirement that expresses it, to a use case that delivers it to a user, to a design element that implements it, to a test that proves it. Here is one real Pulse thread. The business need, B R one, says members should start classes on time, so check-in must not create a queue. The requirement, F R twelve, says an associate can find a booking by typing the first letters of the member's name and check the member in. The use case, U C zero six, is Check In at Front Desk. Later, the design will include a check-in operation on the Booking class, and the test will search by first letters and check in under peak load. Each box keeps a stable identifier, so a link never depends on wording. This week you can build the first three links. The last two arrive in the design and testing phases.
TRANSITION: Push.

### Scene 10  ·  09:49 to 10:58  ·  68 sec  ·  ~165 words
VISUAL: [side-by-side] Left, a forward arrow from a need through to a test with a broken link marked "Gap". Right, a backward arrow from a use case toward its need ending in empty space marked "Orphan".
MOTION: The forward arrow draws on "forward traceability" and breaks on "a promise nobody will keep"; the backward arrow draws on "backward traceability" and fades on "gold plating".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "gold plating" as two words.
NARRATION: Traceability runs in two directions, and each direction answers a different question. Forward traceability starts at a need and asks whether it reaches the end. Does B R one have requirements? Does each requirement have a use case? Does each use case have a test? A break in that chain is a gap, which is a promise nobody will keep. Backward traceability starts at something built or planned and asks why it exists. Which requirement does U C zero six answer to? A use case or feature with no requirement behind it is an orphan. An orphan has exactly two possible explanations. Either it is gold plating, which is extra scope that nobody approved and somebody will pay for. Or it reveals that a real requirement is missing from the document, and the use case is the first sign. In both cases someone has to make a decision. That is why orphans are not harmless clutter. They are questions the document has not yet answered.
TRANSITION: Cut.

### Scene 11  ·  10:58 to 12:05  ·  67 sec  ·  ~163 words
VISUAL: [slide] Four numbered cards appear: Coverage, Justification, Impact analysis, Test planning, each with a one-line Pulse example.
MOTION: Cards build on "coverage", "justification", "impact analysis" and "test planning"; the third card is highlighted on "which use cases, designs and tests".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "impact analysis" as two words.
NARRATION: Four practical payoffs justify the effort. The first is coverage. Before design begins you can show the sponsor that every approved requirement is addressed by something in the model. The second is justification. Every use case, class and screen has a reason, so when a stakeholder asks why are we building this, the answer is a row, not an opinion. The third is impact analysis. When a requirement changes, the links tell you which use cases, designs and tests to revisit. The Harbor instructor's request would show up as F R zero three reaching the waitlist use case and the cancel-a-booking use case, and later the Booking class and its tests. The fourth is test planning and acceptance. Testers get a list of what must be demonstrated, and the sponsor can see which requirements have passed. Notice that the third payoff is the one that saves meetings. The other three make the document better. Impact analysis makes it answer questions on a deadline.
TRANSITION: Dissolve.

### Scene 12  ·  12:05 to 13:12  ·  67 sec  ·  ~161 words
VISUAL: [diagram-build] A small many-to-many graph: three requirements on the left, three use cases on the right, with crossing lines; one requirement has no line and one use case has no line, both highlighted.
MOTION: Lines draw on "many-to-many"; the lonely requirement pulses on "zero links"; the lonely use case pulses on "no requirement behind it".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "many-to-many" with hyphens.
NARRATION: The chain is not a straight line, and that surprises beginners. It is many-to-many. One requirement can need several use cases. At Pulse, a member always seeing whether a booking is Confirmed or Waitlisted touches booking, joining a waitlist and cancelling. And one use case can serve several requirements, as when check-in serves both the booking list and the speed target. That is normal and healthy. What is not normal is a requirement with zero links, or a use case with no requirement behind it. Another question is how far down the chain to go. For a project the size of PBMS, a spreadsheet with stable identifiers is plenty, and dedicated requirements tools do the same job with more automation when a team grows large. Whatever the tool, the principle holds. The effort belongs where a decision depends on the answer, so trace every requirement to a use case, and extend the chain to design and tests as those artifacts appear.
TRANSITION: Cut.

### Scene 13  ·  13:12 to 13:31  ·  19 sec  ·  ~46 words
VISUAL: [slide] Recap card: "Need to requirement to use case to design to test. Forward finds gaps. Backward finds orphans. Many-to-many is normal."
MOTION: Lines build on "forward", "backward" and "many-to-many".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Traceability follows an item from need to requirement to use case, then later to design and test. Forward tracing exposes gaps, backward tracing exposes orphans, and links are many-to-many. A requirement with no link and a use case with no requirement both demand a decision.
TRANSITION: Cut.

## SEGMENT 5 [content]: The traceability matrix
### Scene 14  ·  13:31 to 14:41  ·  70 sec  ·  ~169 words
VISUAL: [whiteboard] The Pulse whiteboard grows a grid: requirement IDs down the side, use case IDs across the top, and a dot dropped into the cell where F R dash twelve meets U C dash zero six.
MOTION: Rows appear on "requirements down the side"; columns appear on "use cases across the top"; the dot lands on "this use case delivers that requirement".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "traceability matrix". Say "U C dash zero six" as an identifier.
NARRATION: The simplest working tool is the traceability matrix. Put the requirements down the side and the use cases across the top, and mark a cell when the use case realizes the requirement. Look closely at that verb, because it is where most matrices go wrong. A mark means this use case delivers that requirement. It does not mean they both involve bookings, or both appear in the same meeting notes, or both feel related. If you cannot finish the sentence, U C zero six delivers F R twelve by, and say how, then the mark does not belong. A matrix that links everything to everything looks thorough and tells you nothing, in the same way that a map with every road highlighted tells you nothing. The test of a good matrix is that it can be wrong in visible ways. When it is wrong, the mistake has a shape you can see before you read a single word, and that shape is what the next few minutes are about.
TRANSITION: Push.

### Scene 15  ·  14:41 to 15:57  ·  76 sec  ·  ~184 words
VISUAL: [side-by-side] Two small matrices. Left, a row with no marks highlighted red and labeled "Gap". Right, a column with no marks highlighted amber and labeled "Orphan".
MOTION: The red row pulses on "a row with no marks"; the amber column pulses on "a column with no marks"; a decision arrow splits on "gold plating or a missing requirement".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "orphan" and "gap".
NARRATION: Start with the two defects that matter most. A row with no marks is a gap. It is a requirement that no use case delivers, so nothing will be built or tested for it. The repair is to write or find the use case, or to ask whether the requirement is real. Sometimes the answer is that the statement was a wish that never survived review. A column with no marks is an orphan. It is a use case that answers to no requirement. Here you have to decide between two readings. If the use case is something nobody approved, it is gold plating, and you drop it or log it as a future enhancement. If the use case describes something the business obviously needs, then the requirement list is missing a row, and the repair is to write it, with a source and a priority, before the use case gets any further. The point to remember is that a gap and an orphan often belong to each other. A use case with a slightly different name from a requirement is the classic case.
TRANSITION: Cut.

### Scene 16  ·  15:57 to 17:10  ·  73 sec  ·  ~176 words
VISUAL: [chart] A heat strip of mark counts per row and per column on the draft matrix, with FR-09 shown as a tall bar and NFR-02 as an empty bar labeled "cross-cutting".
MOTION: The FR-09 bar grows on "four marks"; the tall column bar grows on "a subsystem in disguise"; the NFR-02 bar gets a tag on "belongs to the architecture".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "F R dash zero nine" and "N F R dash zero two" as identifiers. Say "non-functional".
NARRATION: Crowded rows and columns are the other two patterns. A row with many marks is usually a compound requirement. At Pulse, F R zero nine says the system supports membership signup, tier changes, freezes and cancellations. It marks four use cases, because it bundles four behaviors. Split it into singular statements so each can be traced, prioritized and tested alone. A column with many marks signals an oversized use case, a whole subsystem hiding under one name. Manage memberships is the textbook example, and a use case an actor would not recognize as one goal should be split. Then there is a pattern that looks like a defect and is not. N F R zero two says a fifth studio can be added without redesigning the data model. It has no use case, and it should not have one, because scalability is a quality of the whole system, not a goal a user performs. Forcing a mark there would be false precision. You trace it later, to the architecture and data design, and to a test.
TRANSITION: Dissolve.

### Scene 17  ·  17:10 to 18:24  ·  75 sec  ·  ~181 words
VISUAL: [screen-recording] Screen recording of the traceability-matrix widget on the lecture page: the first-pass draft loads, gaps and orphans show in colour, then the trace menu and the Compare with reference button are used.
MOTION: The red GAP labels appear on "three gaps"; the trace menu opens on "pick an item"; the comparison list appears on "compare with the reference".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Spell "traceability-matrix" with the hyphen. Say "first-pass draft".
NARRATION: Now try it yourself with the traceability matrix widget on the lecture page. It starts from a deliberately rough first draft, with fifteen requirements against fourteen candidate use cases. The bottom line reports coverage, and the headers turn red or amber to flag trouble. You will find three red gaps and several amber orphans. Read each orphan's name beside the gaps, and the repairs often suggest themselves. Press a cell to link or unlink it. Then notice a quieter problem in the draft. Check-in has been linked to book a class as well as to the front-desk use case, only because both involve bookings. That is a mention, not a realization, so unlink it. Use the trace menu to pick one requirement and see which use cases it touches, or pick a use case and see what it serves. Try the checkbox that removes the loyalty points use case from the model. When you are done, press compare. It lists links in the reference you missed, and links of yours it would not make, which you must be able to defend.
TRANSITION: Dissolve.

### Scene 18  ·  18:24 to 19:36  ·  71 sec  ·  ~172 words
VISUAL: [slide] Five habit cards: Build as you go, Keep identifiers stable, Link to realize, Coverage is not quality, Extend the columns later.
MOTION: Cards slide in on "build as you go", "stable" and "coverage"; a fresh column labeled "Class" appears on "extend the columns later".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "stable identifiers".
NARRATION: A matrix built once at the end of a phase is a document nobody trusts. A few habits keep it alive. Build it as you go. Add the row when you write the requirement and the column when you name the use case, because reconstructing reasons from memory produces a record of what people think happened. Keep identifiers stable, since the matrix is only as good as its keys. Link to realize, not to mention, and remove any mark you cannot explain in a sentence. Treat a clean matrix as coverage, not quality. Full marks show that each requirement has a home. Whether the use case satisfies it completely is something you check by reading the use case and, later, by testing. And extend the columns as the project advances. The same matrix gains class, design and test columns, so a requirement can be traced all the way to the check that proves it. Used this way, the matrix stops being a deliverable and becomes the working index of the whole analysis.
TRANSITION: Cut.

### Scene 19  ·  19:36 to 19:56  ·  20 sec  ·  ~49 words
VISUAL: [slide] Recap card: "Mark means realizes. Empty row is a gap. Empty column is an orphan. Crowded row is compound. Quality needs a cross-cutting trace."
MOTION: Lines build on "realizes", "gap" and "orphan".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. A mark means the use case realizes the requirement. An empty row is a gap, an empty column is an orphan, and a crowded row is usually a compound requirement to split. Cross-cutting quality requirements trace to architecture and tests later. A clean matrix proves coverage, not quality.
TRANSITION: Dissolve.

## SEGMENT 6 [pause]: Pause and try: a matrix full of marks
### Scene 20  ·  19:56 to 21:55  ·  119 sec  ·  ~47 words  ·  includes 100 sec silent pause
VISUAL: [pause-card] A card with a matrix in which every requirement is marked against the Book a Class use case, and a countdown ring.
MOTION: Countdown ring fills over the pause on "ninety seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "Book a Class".
NARRATION: Pause the video and try this. A teammate hands you a matrix in which every functional requirement is marked against Book a Class, because every one of them mentions bookings. Name two problems with this matrix, and say how you would repair it. You have ninety seconds.
PAUSE: 100
QUESTION: A teammate's matrix marks every functional requirement against the use case Book a Class "because they all mention bookings." Name two problems this creates and how you would repair the matrix.
REVEAL: First, the marks mean "mentions", not "realizes", so real gaps hide: coverage looks complete when nothing has been checked. Second, Book a Class becomes an oversized column that looks like a whole subsystem and cannot be tested or changed alone. Repair: keep a mark only where you can finish the sentence "this use case delivers that requirement by...", then re-read the empty rows and columns that appear.
TRANSITION: Dissolve.

### Scene 21  ·  21:55 to 23:03  ·  68 sec  ·  ~164 words
VISUAL: [side-by-side] Left, the all-marked matrix with a solid block of dots. Right, the repaired matrix with a sparse pattern and two newly visible red rows.
MOTION: The dots drain from the left matrix on "mentions, not realizes"; two red rows appear on the right on "real gaps"; the column shrinks on "oversized".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Spell "realizes".
NARRATION: Here is how that comes apart. The first problem is that the marks changed meaning. Once a mark means mentions, it can no longer tell you anything, because everything mentions bookings. The most dangerous effect is a false sense of completeness. Every row has at least one mark, so the coverage figure reads one hundred percent, and the sponsor is told the model is complete when nobody has checked a single link. The gaps are still there. They are simply covered by noise. The second problem is the Book a Class column. With every requirement pointing at it, it looks as if the use case does everything, and any change to it appears to touch the whole project. The repair is mechanical and slightly tedious. Go through each mark and finish the sentence, this use case delivers that requirement by, and delete every mark you cannot complete. When you re-read the result, the empty rows will appear, and those are the findings that matter.
TRANSITION: Cut.

## SEGMENT 7 [content]: System request and system proposal: the two bookends
### Scene 22  ·  23:03 to 24:12  ·  69 sec  ·  ~166 words
VISUAL: [side-by-side] Three columns, System request, Requirements definition and System proposal, compared on phase, audience, altitude, contents and the decision each supports.
MOTION: Columns build on "system request", "requirements definition" and "system proposal"; the decision row highlights on "should we study this further".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "system request" and "system proposal" as two words each.
NARRATION: Two other documents frame the requirements definition, and students often blur all three together. They differ in purpose, altitude and audience. The system request belongs to planning. It is a page or two for an approval committee that is screening ideas, and the decision it supports is simple. Should we study this project further? The requirements definition belongs to analysis. It is detailed, dozens of numbered statements, written for analysts, designers, testers and the sponsor, and it answers a different question. What exactly must be built? The system proposal also belongs to analysis, but at the end of it. It is a package with an executive summary on top, written for the sponsor and senior decision makers, and it supports the biggest decision so far. Do we continue, reshape or stop? So the three are not versions of one document. They are three altitudes, written for three audiences, in service of three decisions, and a good analyst never hands the wrong one to the wrong reader.
TRANSITION: Push.

### Scene 23  ·  24:12 to 25:23  ·  72 sec  ·  ~173 words
VISUAL: [diagram-build] A tree grows from the system request: five root boxes, Membership, Booking with waitlists, Check-in, Equipment tracking and Reporting, then branches of F R rows under each, with one stray row hanging in space.
MOTION: Roots appear on "five business requirements"; branches grow on "growing detailed branches"; the stray row blinks on "a sixth need nobody has written down".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "business requirements". Mention "Lecture 3A" as "lecture three A".
NARRATION: Remember the system request from lecture three A. It named five business requirements for PBMS, membership management, class booking with real waitlists, front-desk check-in, equipment tracking and cross-studio reporting. Those five lines are the roots of a tree. Requirements determination is the process of growing detailed branches from them, so every functional requirement should trace back, through a business requirement, to a need stated in the request. That gives you a quick audit. Take any functional requirement and walk backward. If you can reach one of the five roots, the requirement belongs. If you cannot, one of two things is true. Either it belongs to a sixth need nobody has written down, in which case the system request and the sponsor need to hear about it, or it is out of scope and should go to the future enhancements list. Notice that the walk uses the same backward traceability we met earlier. Tracing does not stop at the use case. It reaches all the way back to the document that justified the project.
TRANSITION: Cut.

### Scene 24  ·  25:23 to 26:31  ·  68 sec  ·  ~164 words
VISUAL: [slide] A folder icon labeled "System proposal" opens to show six tabs: Executive summary, Revised system request, Work plan, Revised feasibility, Requirements definition, Analysis models.
MOTION: Tabs slide out on "executive summary", "work plan" and "revised feasibility"; the first tab glows on "recommendation and the key risk".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "feasibility". Say "executive summary".
NARRATION: The system proposal is not a pile of new facts. It repackages what the team has learned so that busy people can decide. A typical proposal holds an executive summary, the updated system request, a work plan for the remaining phases, a revised feasibility analysis, the requirements definition and the analysis models that describe how the business works now and how it would work with the new system. The revised feasibility matters because the project is better understood than it was at initiation. Costs, risks and the timeline can be restated with real detail, and sometimes the honest finding is that an assumption from the original business case did not survive contact with the stakeholders. The sponsor usually reads the summary first and the detail only where a question arises. So the summary has to state the recommendation and the key risk in plain words. A proposal whose summary says only that analysis is complete has described the effort and left out the point.
TRANSITION: Dissolve.

### Scene 25  ·  26:31 to 27:40  ·  69 sec  ·  ~167 words
VISUAL: [diagram-build] The diagram w05a-analysis-flow.svg builds: strategy, gather requirements, definition, models, proposal, then a decision diamond with revise scope looping back, approve moving to design, and stop ending the project.
MOTION: Boxes draw in sequence on "analysis strategy", "requirements definition" and "system proposal"; the diamond splits on "more outcomes than yes and no".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "month four". Say "build, buy or outsource".
NARRATION: The decision at the end has more outcomes than yes and no. The sponsor can approve and move to design, approve with reduced scope, send the team back to resolve open issues, or stop or defer the project. The flow on screen places these documents in the analysis phase. The system request is an input. The team chooses an analysis strategy, gathers requirements, writes the definition, builds the models, and assembles the proposal. Then the diamond. Revise scope loops back to the definition. Approve moves on to design. Stop ends the project, and that is a legitimate result, not a failure of analysis. For PBMS, the case packet places this decision around month four, just before the design-strategy decision about building, buying or outsourcing. The proposal can say what the requirements imply for that choice, such as how much the front-desk speed target narrows the options. But the formal choice is a later week's work, so a good proposal does not pretend the decision is already settled.
TRANSITION: Cut.

### Scene 26  ·  27:40 to 28:01  ·  20 sec  ·  ~49 words
VISUAL: [slide] Recap card: "Request screens. Definition details. Proposal decides. Every requirement walks back to a request root."
MOTION: Lines build on "screens", "details" and "decides".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. The system request screens an idea at a high altitude. The requirements definition holds the detail. The system proposal packages the lot, with a revised feasibility view, so the sponsor can continue, reshape or stop. Every functional requirement should trace back to a business requirement in the request.
TRANSITION: Dissolve.

## SEGMENT 8 [content]: As-is versus to-be, and gap analysis
### Scene 27  ·  28:01 to 29:16  ·  76 sec  ·  ~183 words
VISUAL: [side-by-side] Two panels labeled "As-is: how the work gets done today" and "To-be: how the work should get done", with an arrow between them labeled "Analysis".
MOTION: Panels slide in on "as-is" and "to-be"; the arrow draws on "sits between them"; five purpose chips build below on "five things".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "as-is" and "to-be" with hyphens.
NARRATION: The as-is system is how the work gets done today, including the tools, forms and workarounds nobody wrote down. The to-be system is how the work should get done once the new system exists. The analysis phase sits between them. It asks what is wrong with the first, what the second should look like, and how far apart they should be. You do not need a museum exhibit of the current system. You need enough of it to do five things. Understand the real process, including the workarounds, so you do not design them away by accident. Find the pain points and their causes. Establish a baseline of volumes and times, so that improvement can be measured later. Identify the data that must move, which feeds the conversion plan in the installation phase. And give stakeholders a shared picture they can correct. That last one is underrated. People who would never read a requirements table will happily point at a diagram of today's process and say, no, that step is wrong, and that correction is worth more than an hour of polite agreement.
TRANSITION: Push.

### Scene 28  ·  29:16 to 30:23  ·  66 sec  ·  ~160 words
VISUAL: [diagram-build] The diagram w05a-as-is-to-be.svg builds: the as-is panel with ClassSpot, FitBill and a paper binder and no links between them, then the to-be panel with one PBMS and a payment gateway connector.
MOTION: The three tools appear on "ClassSpot", "FitBill" and "paper binder"; the broken-link labels flash on "none of them talk"; the PBMS box draws on "one record per member".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "ClassSpot", "FitBill" and "payment gateway".
NARRATION: For Pulse Fitness, the as-is system is three tools that do not talk to each other. ClassSpot handles booking, and it has no real waitlist and no view across studios. FitBill handles membership billing. Equipment condition lives in a paper binder per studio, plus a spreadsheet that gets updated when someone remembers. Front-desk associates retype the same member details into two of them. Now picture the to-be side. Members, front-desk associates, instructors and coordinators all use one system, with one record per member, and it connects to the existing payment gateway instead of replacing it. How do you learn the as-is picture? Lecture four B already told you. Document analysis shows what each tool captures. Observation shows what people actually do around it, such as the associate who calls names across a busy lobby because the tablet is slow. That workaround is a requirement in disguise, and a team that only reads the manuals will design it away without noticing.
TRANSITION: Cut.

### Scene 29  ·  30:23 to 31:33  ·  71 sec  ·  ~171 words
VISUAL: [slide] A four-column gap table: As-is observation, Why it hurts, To-be intent, Requirements. First row highlighted: waitlist and overfill, F R dash zero two, F R dash zero three, F R dash zero seven.
MOTION: Columns appear on "as-is observation", "why it hurts" and "to-be intent"; the requirement IDs stamp in on "every gap names its requirements".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "about one hundred fifty complaints a month" and "roughly twelve percent no-shows", both from the case packet.
NARRATION: A gap analysis puts the as-is and to-be systems side by side and lists what has to change. Each gap becomes a requirement, or confirms one already in the definition. Take the first row. As-is observation, ClassSpot has no real waitlist, and popular classes silently overfill. Why it hurts, the case packet puts it at about one hundred fifty booking complaints a month, and a no-show rate near twelve percent, partly because nobody has a reliable cancellation and waitlist flow. To-be intent, enforced capacity, a waitlist and automatic promotion. And the requirements column names F R zero two, the waitlist, F R zero three, the automatic promotion, and F R zero seven, the member always sees whether a booking is Confirmed or Waitlisted. This is where the as-is work earns its keep, because the table converts an observed pain into rows that you can design, build and test. Notice that the first two figures are real case facts, not estimates, so they belong in the baseline you will measure against later.
TRANSITION: Dissolve.

### Scene 30  ·  31:33 to 32:45  ·  72 sec  ·  ~174 words
VISUAL: [slide] The same table scrolls to rows two and three: duplicate member entry, F R dash zero nine, F R dash one three; equipment in a paper binder, F R dash zero six, F R dash zero eight. Below, two warning chips: "Gap with no requirement" and "Requirement with no gap".
MOTION: Row two builds on "retype member details"; row three builds on "paper binder"; the chips flash on "a wish".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "F R dash zero six" and similar IDs as identifiers.
NARRATION: Row two. Associates retype member details into two tools, which wastes time and produces mismatched records. The to-be intent is one member record, with the phone number stored in its own field instead of buried in a notes box. Requirements, F R zero nine for the membership functions and F R thirteen for the phone field. Row three. Equipment condition sits in a paper binder, so corporate cannot see what is broken or under warranty. To-be, one shared status view and fast issue logging. Requirements, F R zero six and F R zero eight. Now apply the same two-way test we used on the matrix. A gap with no requirement is an observation you have not yet acted on. Either write the requirement, or record why not. And a requirement with no gap behind it deserves suspicion, because it may be a wish. Someone may want it, but the as-is evidence does not show that the business is hurting without it. Those requirements are the ones to rank lowest when the baseline gets squeezed.
TRANSITION: Cut.

### Scene 31  ·  32:45 to 33:04  ·  19 sec  ·  ~46 words
VISUAL: [slide] Recap card: "As-is: real process and workarounds. To-be: the target. Gap analysis turns pain into requirements."
MOTION: Lines build on "as-is", "to-be" and "gap analysis".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Study the as-is system enough to see the real process, its pain points, its volumes and its data. Compare it with the to-be vision in a gap analysis. Every gap should name its requirements, and every requirement should have evidence behind it in some gap.
TRANSITION: Dissolve.

## SEGMENT 9 [content]: Three analysis strategies and choosing one
### Scene 32  ·  33:04 to 34:13  ·  68 sec  ·  ~165 words
VISUAL: [chart] A horizontal spectrum with three labeled stops, Automation, Improvement and Reengineering, and three sliders beneath it for emphasis on the as-is system, risk and potential benefit.
MOTION: The stops appear on "automation", "improvement" and "reengineering"; the risk bar rises on "risk climbs"; the as-is emphasis bar shrinks on "light".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell out BPA, BPI and BPR as "business process automation", "business process improvement" and "business process reengineering".
NARRATION: How much should the to-be system differ from the as-is system? Textbooks describe three strategies, from cautious to bold. Business process automation computerizes the process largely as it is. You need to know the current process in heavy detail. The risk is low, and the benefit is modest, mostly speed. Business process improvement keeps the purpose of the process but makes it more efficient or more effective. You study it to find the waste, so the emphasis on the as-is system is moderate, with medium risk and moderate benefit. Business process reengineering redesigns the process from a clean sheet. The emphasis on the as-is system is light, deliberately, so that you are not anchored by it. The risk is high, and the benefit is potentially large. For Pulse Fitness, automation would move today's booking steps onto a new tool unchanged. Improvement would add a real waitlist and one shared member record. Reengineering would question the whole booking model, perhaps with open access or dynamic pricing.
TRANSITION: Push.

### Scene 33  ·  34:13 to 35:16  ·  63 sec  ·  ~152 words
VISUAL: [diagram-build] A root cause chain on the whiteboard: Members double-book, then Capacity not enforced across studios, then ClassSpot built for one location, ending in a boxed label "Tool-design mismatch".
MOTION: Boxes appear one by one on "members double-book", "capacity is not enforced" and "built for single-location use"; the last box is stamped on "not careless members".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "root cause analysis" and "problem analysis".
NARRATION: Each strategy brings its own techniques. These names follow the textbook, and you should confirm the exact grouping in your edition, so treat this as a map to check against the reading. For automation, the usual techniques are problem analysis and root cause analysis. Problem analysis asks stakeholders what is wrong and what they would like instead. Root cause analysis ranks the problems and digs underneath the symptom. Here is a Pulse chain. The symptom is that members double-book. Why? Because capacity is not enforced across studios. Why? Because ClassSpot was built for single-location use. So the root cause is a tool-design mismatch, not careless members, and a fix that reminds members to be careful would have done nothing. Digging below the symptom is the most valuable habit in this technique. It also matters for requirements, because the root cause, not the symptom, tells you what the new system must do differently.
TRANSITION: Cut.

### Scene 34  ·  35:16 to 36:21  ·  65 sec  ·  ~157 words
VISUAL: [chart] A simple stacked bar of one new-member sign-up broken into steps, with the duplicate data entry step highlighted and labeled "about two minutes, illustrative".
MOTION: Bar segments appear on "duration analysis"; the highlighted segment pulses on "retyping"; a second bar of ten sign-ups grows on "twenty minutes".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "illustrative assumption". Spell "activity-based costing" and "informal benchmarking".
NARRATION: For improvement, the textbook lists duration analysis, activity-based costing and informal benchmarking. Duration analysis measures how long each step takes and finds where the waiting hides. Activity-based costing attaches cost to each activity, so you can see which steps drive the expense. Informal benchmarking looks at how other organizations do the same thing, which is cheap and surprisingly revealing. Let's use a clearly labeled assumption. Suppose retyping one new member's details into the second tool takes about two minutes. That is an illustrative figure, not a measurement. An associate who signs up ten members in a shift would spend twenty minutes on duplicate work, and across four studios the waste is no longer small. You would not need a new idea to remove it, only one shared member record. That is the signature of improvement. The process purpose stays the same, the waste goes, and the measurement gives you a baseline you can compare against after go-live.
TRANSITION: Dissolve.

### Scene 35  ·  36:21 to 37:21  ·  61 sec  ·  ~147 words
VISUAL: [whiteboard] Three prompts on the Pulse whiteboard: "What outcome does the member really want?", "What does new technology allow?", "Which steps could vanish?", with the answer "a seat in the class I want, with certainty" written beside the first.
MOTION: Prompts appear on "outcome analysis", "technology analysis" and "activity elimination"; the answer is written on "certainty".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "outcome analysis", "technology analysis" and "activity elimination".
NARRATION: For reengineering, the techniques ask bigger questions. Outcome analysis asks what outcome the customer really wants. Technology analysis asks what new technology makes possible. Activity elimination asks which steps could vanish altogether. Try outcome analysis on a Pulse member. A member does not want to join a waitlist. A member wants a seat in the class they want, and certainty about it. That outcome questions every booking step, not just the waitlist. Why should a member have to check back at all? Perhaps the system could hold a place automatically for people whose habits are predictable. Perhaps some steps could vanish entirely. Whether any of these ideas is wise is another matter, and each one carries large risk. The value of the technique is that it breaks the anchor of the current process, and lets you consider ideas that no amount of studying ClassSpot would ever suggest.
TRANSITION: Cut.

### Scene 36  ·  37:21 to 38:28  ·  67 sec  ·  ~161 words
VISUAL: [side-by-side] Left, a column of Pulse constraints: eight-month deadline, one-time budget ceiling, no disruption of active bookings. Right, the three strategies with red, amber and green tags that update as each constraint lands.
MOTION: Constraints drop in on "hard deadline", "fixed budget" and "no disruption"; the reengineering tag turns red on "multiplies risk"; the improvement tag turns green on "improvement".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Spell "paving the cow path". Say "three hundred ten thousand dollars".
NARRATION: Now choose for Pulse Fitness, and say why. Choose from the context, not from taste. PBMS has a hard deadline eight months out, a one-time budget ceiling of three hundred ten thousand dollars, and a rule that active bookings must not be disrupted at go-live. Those constraints argue against bold reengineering, because a clean-sheet redesign multiplies risk when the date does not move. They also argue against pure automation, because copying ClassSpot's weaknesses into a new tool would waste the forced replacement. The best fit is improvement, with a deliberate boundary. Change how waitlists, member records and equipment status work, and leave class programming alone. Two traps await any strategy. One is spending months documenting the as-is system in detail that the to-be will throw away. The other is the reverse, paving the cow path, where you faithfully reproduce today's workarounds as requirements. Study what you need, challenge what you find, and write down which of the two you are doing.
TRANSITION: Dissolve.

### Scene 37  ·  38:28 to 38:48  ·  20 sec  ·  ~49 words
VISUAL: [slide] Recap card: "Automate, improve, reengineer. Match the strategy to deadline, budget and risk. Pulse: improvement."
MOTION: Lines build on "automate", "improve" and "reengineer".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Automation computerizes the current process, improvement fixes its waste while keeping its purpose, and reengineering redesigns it from scratch. Risk rises along that line. Each has its own techniques. Pulse Fitness has a fixed date, a fixed budget and a no-disruption rule, so improvement is the best fit.
TRANSITION: Dissolve.

## SEGMENT 10 [pause]: Pause and try: a different Pulse, a different strategy
### Scene 38  ·  38:48 to 40:49  ·  121 sec  ·  ~50 words  ·  includes 100 sec silent pause
VISUAL: [pause-card] A card describing a changed Pulse scenario with a two-year window, and a countdown ring.
MOTION: Countdown ring fills over the pause on "ninety seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "reengineering".
NARRATION: Pause the video and try this. Suppose the ClassSpot deadline were two years away, and Renee wanted to rethink how members get into classes at all. Name the strategy, the technique you would start with, and one thing you would still keep from an as-is study. You have ninety seconds.
PAUSE: 100
QUESTION: Suppose the ClassSpot deadline were two years away and the sponsor wanted to rethink how members get into classes at all. Which analysis strategy fits, which technique would you start with, and what would you still keep from the as-is study?
REVEAL: Reengineering fits a long window and a goal of redesign. Start with outcome analysis: what does the member actually want, such as a seat with certainty? Then technology analysis and activity elimination. Keep a light as-is study anyway: current volumes as a baseline, the data that must migrate, and the workarounds, and still pilot at one studio so active bookings are not disrupted.
TRANSITION: Dissolve.

### Scene 39  ·  40:49 to 42:00  ·  71 sec  ·  ~172 words
VISUAL: [side-by-side] Left, the two-year scenario with the reengineering stop lit. Right, a short list of what the light as-is study still captures: volumes, data to migrate, workarounds.
MOTION: The reengineering stop lights on "long window"; the list builds on "baseline", "migrate" and "workarounds".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Spell "outcome analysis".
NARRATION: Here is the reasoning. The thing that made reengineering a poor fit last time was the date. Take the date away, and add a sponsor who wants a bigger idea, and the balance tips. Time to absorb risk is exactly what reengineering needs. So you start where the technique starts, with outcome analysis. A member wants a seat with certainty, so what would give them that? Technology analysis then asks what is newly possible, and activity elimination asks which booking steps could vanish. But notice what a careful analyst still keeps. Even with a clean sheet, you need a light as-is study. The baseline of volumes, such as the check-ins per studio per day in the case packet, lets you prove the new design did better. The data from today's tools still has to migrate. And the workarounds tell you what real people do when the system lets them down. Finally, the rule about not disrupting active bookings still holds, so any bold new model should be piloted at one studio first.
TRANSITION: Cut.

## SEGMENT 11 [content]: From assignment two to assignment three
### Scene 40  ·  42:00 to 43:07  ·  67 sec  ·  ~162 words
VISUAL: [slide] Assignment 2 Part C table with columns ID, Requirement, Traces to, and a callout reading "backward trace to quotes". An arrow points right to a blank column headed "Satisfied by use case".
MOTION: The callout appears on "traces to"; the blank column slides in on "forward link".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "assignment two, part C" and "assignment three".
NARRATION: Let's connect all of this to the two assignments. Assignment two, part C, asked for a requirements table with an identifier, a statement and a traces to column. That table is already the first working version of a requirements definition, and the traces to column is backward traceability. It points from each requirement back to a quote or to the case packet. What you do not have yet is the forward link. Assignment three asks you to model the use cases, and then, in part C, to name which of your requirement identifiers three of those use cases satisfy. That means your assignment two table is not a finished piece of work you can file away. It is the key you will look up every time you write a description. If your identifiers change between the two assignments, every link breaks. So the first rule of this bridge is a boring one. Keep your assignment two identifiers exactly as you submitted them.
TRANSITION: Push.

### Scene 41  ·  43:07 to 44:15  ·  67 sec  ·  ~163 words
VISUAL: [whiteboard] The Pulse whiteboard groups functional requirements by actor goal: Member books a class, Associate checks in a member, Coordinator reports a fault, with candidate use case names circled under each group.
MOTION: Groups form on "the goal of an actor"; candidate names are circled on "a candidate use case"; the matrix grid appears on "draw a matrix".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "actor" and "use case". Say "lecture five B".
NARRATION: Here is a sensible workflow. After keeping your identifiers, read your functional requirements and group them by the goal of an actor. A member books a class. A front-desk associate checks in a member. A coordinator reports a fault. Each goal is a candidate use case, and the grouping gives you names to start with. The vocabulary of actors and the diagram notation come in lecture five B, so for now think of a use case as one complete goal that an actor can recognize as finished. Then draw a matrix of your requirements against your candidate use cases. Do this before you write a single description, and do it on paper if you like. The matrix costs minutes, and the descriptions cost hours, so you want the matrix to find the problems first. When a requirement has no use case, you have learned something about your model, and when a use case has no requirement, you have learned something about your table.
TRANSITION: Cut.

### Scene 42  ·  44:15 to 45:26  ·  72 sec  ·  ~173 words
VISUAL: [slide] A model Part C answer: a use case card for Check In at Front Desk with an arrow to F R dash zero four, "real-time, authoritative booking list at the front desk", and a short line "how it realizes it".
MOTION: The card slides in on "check in at the front desk"; the arrow draws on "real-time"; the sentence builds on "realizes".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "F R dash zero four" as an identifier.
NARRATION: Next, fix gaps, orphans and compound rows before you write descriptions. If a requirement has no use case, a use case is missing. If a use case has no requirement, a use case is invented, or your table is missing a row. If one row maps to four use cases, it bundles four behaviors, and splitting it now saves rework. Then use the matrix to fill in part C. You only need three traces, but if your whole matrix is clean, three credible ones are easy. Make each trace specific. For example, the use case Check In at Front Desk satisfies the requirement for a real-time, authoritative booking list at the front desk, because the associate selects the member from that list. Notice that the justification is a sentence about how the use case realizes the requirement, which is the same test we applied to marks in the matrix. A trace like this use case is related to bookings earns partial credit at best, because it is a mention and not a realization.
TRANSITION: Dissolve.

### Scene 43  ·  45:26 to 46:42  ·  75 sec  ·  ~182 words
VISUAL: [side-by-side] Left, a single oversized use case called "Manage memberships". Right, it splits into Purchase, Renew, Freeze and Cancel, each with its own requirement row.
MOTION: The oversized card cracks on "too big"; four cards slide out on "its own preconditions and flow"; a note appears on "illustrative" over the identifiers.
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "scoping". Say "include and extend" as separate words.
NARRATION: One more connection. Part C also asks for a short reflection on one use case you first scoped wrong, too big or too small, and how you fixed it. The matrix is where you will notice. A crowded column or a crowded row is the visible symptom of a scoping problem. Suppose you start with a single use case called manage memberships. It will attract the signup, tier change, freeze and cancellation requirements. But a freeze does not end a membership the way a cancellation does, so each has its own preconditions and flow, and the right answer is four use cases. A caution about identifiers. The numbers I used today, such as U C zero one for booking a class and U C zero six for check-in, are illustrative. Your numbering may differ, so long as it is consistent. And when lecture five B introduces include and extend, a use case like joining a waitlist may become an extension of booking. The trace to the waitlist requirement still holds. The relationship changes the diagram, not the reason the use case exists.
TRANSITION: Cut.

### Scene 44  ·  46:42 to 46:59  ·  18 sec  ·  ~43 words
VISUAL: [slide] Recap card: "Keep IDs. Group by actor goal. Matrix first. Fix gaps and orphans. Three specific traces."
MOTION: Lines build on "keep IDs", "matrix first" and "three specific traces".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Keep your assignment two identifiers unchanged. Group requirements by actor goals to find candidate use cases, then build the matrix before the descriptions. Fix gaps, orphans and bundled rows first. Write three traces that say how the use case realizes the requirement.
TRANSITION: Dissolve.

## SEGMENT 12 [example]: Pulse Fitness worked example: reading a draft matrix like a reviewer
### Scene 45  ·  46:59 to 48:07  ·  68 sec  ·  ~164 words
VISUAL: [screen-recording] Screen recording of the traceability-matrix widget with the first-pass draft loaded; the three red gap rows are circled.
MOTION: The widget loads on "first-pass draft"; circles appear on "F R zero five", "F R ten" and "F R eleven"; the coverage line is highlighted on "three requirements have no marks".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Spell "F R dash zero five", "F R dash ten" and "F R dash eleven" as identifiers. Say "personal training".
NARRATION: Let's run one full pass, the way a reviewer would. You are the Pulse analyst. You have your assignment two table, a first set of fourteen candidate use cases, and a draft matrix, the same one in the widget. You will read it in order, and every step uses something from today. Step one, read for gaps. Three requirements have no marks. F R zero five says an instructor sees a live class roster at least twenty-four hours before class. F R ten is the cross-studio utilization report. F R eleven says a member can book a personal training session without clashing with the trainer's schedule. Nothing in the draft delivers any of them. If the model went forward like this, the sponsor would approve a design with no roster for instructors, no report for corporate, and no way to book a personal trainer, and nobody would notice until the build was nearly finished. That is why you read for gaps before anything else.
TRANSITION: Push.

### Scene 46  ·  48:07 to 49:17  ·  70 sec  ·  ~168 words
VISUAL: [side-by-side] Left, four amber orphan columns with names. Right, the same names with arrows to the three red rows, one orphan left alone.
MOTION: Orphan names appear on "View Class Roster" and "Generate Utilization Report"; arrows draw on "link repairs, not new scope"; the last orphan stays lit on "one orphan is left".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Schedule a Personal Training Session" in full.
NARRATION: Step two, read for orphans. Four use cases have no requirement behind them. View Class Roster, Generate Utilization Report, Schedule a Personal Training Session, and Redeem Loyalty Points. Now read the names beside the gaps, and the pattern jumps out. View Class Roster is obviously what F R zero five was waiting for. Generate Utilization Report is exactly F R ten. And Schedule a Personal Training Session is what F R eleven describes. Three of the four orphans were simply missing links. Nobody invented new scope. The marks were never drawn. So the repair is three links, U C thirteen to F R zero five, U C zero eight to F R ten, and U C zero five to F R eleven. This is the shape you should expect. Gaps and orphans tend to appear in pairs, because a requirement and its use case were written by different people, on different days, with different words. One orphan is left, and that one needs a different kind of thinking.
TRANSITION: Cut.

### Scene 47  ·  49:17 to 50:26  ·  70 sec  ·  ~168 words
VISUAL: [slide] A card for "Redeem Loyalty Points" stamped "No requirement" beside a case packet excerpt reading "Out of scope: loyalty or rewards program", then a new line item "FE-01" in a future enhancements list.
MOTION: The stamp lands on "answers to no requirement"; the excerpt highlights on "out of scope"; the new item slides into the list on "who asked".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "F E dash zero one" as an identifier. Say "future enhancement".
NARRATION: Step three, judge the last orphan. Redeem Loyalty Points answers to no requirement. And the case packet is explicit that a loyalty or rewards program is out of scope. So this one is gold plating. Somebody liked the idea, perhaps the member who asked for points for attending classes, and a use case appeared in the model before anyone checked the charter. The analyst drops it from the model and logs the idea as future enhancement F E zero one, with the name of the person who asked. In the widget, that is the checkbox that removes the use case. Nothing was lost. The idea is still visible, and it can be revisited when the project reaches its next planning point. There is a quieter finding in the draft too. The check-in requirement, F R twelve, was linked to book a class as well as to check in at the front desk. Both involve bookings, but only one of them realizes the requirement, so the first mark goes.
TRANSITION: Dissolve.

### Scene 48  ·  50:26 to 51:37  ·  70 sec  ·  ~170 words
VISUAL: [diagram-build] F R dash zero nine on the left splits into four rows, each linked to Purchase, Renew, Freeze or Cancel Membership; N F R dash zero two sits below with an empty row and a tag "shapes architecture".
MOTION: The long row splits on "bundles four behaviors"; the four new IDs appear on "singular statements"; the tag appears on "correct".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "N F R dash zero two". Say "singular".
NARRATION: Step four, look for compounds and cross-cutting rows. F R zero nine maps to four use cases, purchase, renew, freeze and cancel a membership. That is a crowded row, and the explanation is that the requirement bundles four behaviors. It should be split into singular statements, so that each can be traced and tested alone. A signup and a freeze have different rules and different tests, and a combined row cannot be marked passed until all four pass. Then N F R zero two, the fifth-studio requirement, has no use case at all. And that is correct. Adding Northside without redesigning the data model is a quality of the architecture. No actor performs it as a goal. Forcing a mark would be false precision, so the analyst records that it traces to architecture and data design later. This is the difference between a defect and a pattern that only looks like one. An empty row is a gap for a functional requirement, and an expected state for a cross-cutting quality.
TRANSITION: Push.

### Scene 49  ·  51:37 to 52:51  ·  75 sec  ·  ~181 words
VISUAL: [slide] A four-column chain table: Business need, Requirement, Use case, Later link, with three rows for B R one, B R two and B R four.
MOTION: Row one builds on "check-in must not create a queue"; row two builds on "a real waitlist"; row three builds on "equipment condition is visible"; the Later link column fades in on "design and tests".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "MaintenanceRecord" as one word. Say "B R one", "B R two" and "B R four".
NARRATION: Step five, make the chain explicit. Row one starts at B R one, check-in must not create a queue. It is realized by F R twelve, find a booking by its first letters and check in, and by N F R zero one, the five second target. They are delivered by U C zero six, Check In at Front Desk, and later by the checkIn operation on Booking and a timed check-in test. Row two starts at B R two, booking is reliable, with a real waitlist. F R zero two and F R zero three are delivered by Join Waitlist and Cancel a Booking, and later by the Waitlisted to Confirmed transition and a spot-opened test. Row three starts at B R four, equipment condition is visible across studios. F R zero six and F R zero eight are delivered by Log an Equipment Issue and Update Equipment Status, and later by a MaintenanceRecord class and a logging-time test. Read any row left to right and you get a justification. Read it right to left and you get an audit.
TRANSITION: Cut.

### Scene 50  ·  52:51 to 54:01  ·  70 sec  ·  ~169 words
VISUAL: [whiteboard] The Pulse whiteboard returns to the sticky note about regulars. A highlighter follows F R zero three across to U C zero two and U C zero four, then down to the later links, while a "Cost" tag appears.
MOTION: The highlighter moves on "look up F R zero three"; the later links light on "waitlist transition and its tests"; the tag appears on "visible price".
AVATAR: Picture-in-picture bottom-right, satisfied.
CAPTION NOTES: Spell "Harbor". Say "F R zero three".
NARRATION: Step six, use the chain. Now go back to the Tuesday afternoon message. The Harbor instructor wants regulars to get first claim on freed spots. The analyst looks up F R zero three, and the matrix says it is delivered by Join Waitlist and Cancel a Booking. Behind those, once design exists, sit the transition from Waitlisted to Confirmed and a test for what happens when a spot opens. Notice what has changed about the request. It is no longer a vague favor. It has a visible price. Two use cases need new rules, one transition changes, and a test gets rewritten. It also raises a fairness question the matrix cannot answer, such as how a regular is defined and who maintains that list. The analyst can now go to Renee with a real choice. Accept it into this release, defer it to the future enhancements list, or reject it. And Renee decides with the cost in front of her, which was the whole point of building the links.
TRANSITION: Dissolve.

## SEGMENT 13 [mistakes]: Common mistakes
### Scene 51  ·  54:01 to 55:05  ·  64 sec  ·  ~154 words
VISUAL: [slide] Two cards side by side: "Built at the end, from memory" crossed out, and "Added as you write" ticked; below, a faded matrix full of marks labeled "Mentions".
MOTION: The first card is crossed out on "from memory"; the second ticks on "add rows and columns as you write"; the faded matrix darkens on "mentions".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: Spell "traceability matrix".
NARRATION: Five mistakes come up again and again. The first is building the traceability matrix at the end of a phase, from memory. It then records what people think happened, not what was decided, and the reasons behind links are lost. Add rows and columns as you write the requirements and name the use cases. The second is linking a requirement to every use case that mentions the same data. A link means the use case realizes the requirement. If mentioning were enough, every row would be full, every gap would hide, and the coverage figure would be a comforting lie. A matrix with a lot of marks is not more thorough, it is less informative. If someone shows you a matrix with no empty rows or columns, ask to see how they decided each mark. A good matrix often looks a little sparse, and it is honest about the empty spaces it still has.
TRANSITION: Cut.

### Scene 52  ·  55:05 to 56:10  ·  65 sec  ·  ~156 words
VISUAL: [side-by-side] Left, a requirements table where FR-04 has been renumbered and an arrow from a use case now points at the wrong row. Right, an orphan use case with a question mark and a dollar sign.
MOTION: The renumber flash appears on "renumbering"; the broken arrow shakes on "points at the old number"; the question mark appears on "unapproved scope".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "stable keys".
NARRATION: The third mistake is renumbering or reusing identifiers when tidying a document. It feels neat, and it quietly breaks every other artifact that points at the old number. Use cases, tests and change requests all hold a reference, and a renumbered row means they now point at the wrong requirement without any warning. Stable keys matter more than tidy ones. Retire a number and leave the hole. The fourth mistake is treating an orphan use case as harmless. It is either unapproved scope that will cost money to build and test, or it is a signal that a real requirement is missing from the document. In both cases, someone with authority has to decide, and the analyst's job is to make sure the decision happens while it is still cheap. An orphan that nobody questions today becomes a feature that everyone defends tomorrow, because by then it exists, and removing something always feels like a loss.
TRANSITION: Dissolve.

### Scene 53  ·  56:10 to 57:10  ·  61 sec  ·  ~147 words
VISUAL: [side-by-side] Left, a one-page system request stuffed with screens and database tables. Right, a sponsor holding the full definition instead of a proposal with a summary and decision box.
MOTION: Screens fall onto the request on "too far"; the decision box appears on the right on "clear summary and a decision".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "system request" and "system proposal".
NARRATION: The fifth mistake is blurring the three documents. One version stuffs screens and tables into the system request, which makes a screening document unreadable and commits to design before anyone has studied the problem. The other version hands the sponsor the whole requirements definition in place of a proposal. The sponsor then has to do the analyst's job, which is to find the recommendation, the risk and the decision hidden somewhere on page forty. Remember the three altitudes. The request screens an idea. The definition holds the detail. The proposal gives decision makers what they need to continue, reshape or stop. If a reader can't tell from the first page what they are being asked to decide, you have used the wrong document or buried the right one. Most of these mistakes have the same cure. Ask, who is this for, and what decision does it support?
TRANSITION: Cut.

## SEGMENT 14 [summary]: Summary and what comes next
### Scene 54  ·  57:10 to 58:15  ·  65 sec  ·  ~157 words
VISUAL: [slide] A single summary card with six lines: Definition, Traceability, Matrix, Documents, As-is to to-be, Strategy.
MOTION: Lines build on "definition", "matrix" and "strategy"; the strategy line lights on "improvement fits".
AVATAR: Picture-in-picture bottom-right, warm.
CAPTION NOTES: Spell "as-is" and "to-be" with hyphens.
NARRATION: Let's pull it together. The requirements definition turns gathered findings into a controlled document, with an identifier, type, priority, source and status for every row, and a baseline protected by change requests. Traceability links business needs to requirements to use cases, and later to design and tests, in both directions. A matrix makes the defects visible. An empty row is a gap, an empty column is an orphan, and a crowded row is usually a compound requirement to split. The system request opens the analysis story at a high altitude, the definition holds the detail, and the system proposal packages everything for a sponsor's decision to continue, reshape or stop. Comparing the as-is and to-be systems yields a gap analysis, and the size of the change is set by the analysis strategy. For Pulse Fitness, improvement fits a fixed deadline and a no-disruption rule. Keep your identifiers stable as you move from assignment two to assignment three.
TRANSITION: Cut.

### Scene 55  ·  58:15 to 59:21  ·  66 sec  ·  ~159 words
VISUAL: [slide] Preview card: "Next: Business modelling and UML: object-oriented ideas and use-case diagrams", with a small use-case diagram sketch showing a Member actor and a Book a Class oval.
MOTION: The preview card slides in on "lecture five B"; the sketch draws on "actors and relationships"; the words include and extend appear on "include and extend".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Spell "include" and "extend". Say "assignment three" in words.
NARRATION: Next time, in lecture five B, we turn the candidate use cases you found today into diagrams. The lecture is called business modelling and UML, which stands for Unified Modeling Language. We start with why we model at all, and then meet the families of UML diagrams and the core object-oriented ideas, encapsulation, abstraction, inheritance and polymorphism. After that we spend most of the time on use-case diagrams, with their actors and relationships, including the difference between include and extend, which trips up almost everyone the first time. Assignment three, the use-case model, uses both of this week's lectures. So before then, do three things. Keep your assignment two requirement table open and unchanged. Group its functional requirements by actor goal. And sketch a matrix against the candidate use cases you find, because the gaps it shows you now are cheaper to fix than the gaps you will find in a finished diagram. See you in lecture five B.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Requirements follow-through: definition document, traceability and as-is vs to-be" with the lecture and week identifiers
- Requirement row attributes: Identifier, Type, Priority, Source, Status
- Baseline and change request flow: baseline v1.0, change request, accepted, deferred or rejected
- Traceability chain: Business need, Requirement, Use case, Design, Test, with forward and backward arrows
- Matrix patterns: empty row is a gap, empty column is an orphan, crowded row is compound, quality rows are cross-cutting
- Three-document comparison: System request, Requirements definition, System proposal by phase, audience, altitude and decision
- As-is and to-be panels for Pulse Fitness with the three gap rows and their requirement IDs
- Strategy spectrum: Automation, Improvement, Reengineering with risk and as-is emphasis
- Worked example chain table: B R one, B R two, B R four with requirements, use cases and later links
- Assignment bridge checklist: keep IDs, group by actor goal, matrix first, fix defects, three traces

## ASSETS NEEDED
- Export the three diagrams from the site: w05a-trace-chain.svg, w05a-analysis-flow.svg and w05a-as-is-to-be.svg
- Screen-record the traceability-matrix widget: load the first-pass draft, repair the three gaps, remove the loyalty use case, use the trace menu on F R dash zero three, then press Compare with reference
- Build the running Pulse Fitness whiteboard that grows across the lecture: the instructor's sticky note, the requirement rows, the matrix grid and the actor-goal groups
- B-roll or illustrations: a sponsor reading a forwarded message, a spreadsheet matrix on a laptop, a folder of proposal tabs, a front desk with a tablet and a paper binder side by side
- Animated loop of the Pulse change request showing which links light up when F R dash zero three changes

## CHAPTER LIST
- 00:00 Cold open: What else does that touch?
- 01:20 What you will be able to do
- 02:22 The requirements definition document
- 08:35 Traceability: following a requirement through the work
- 13:31 The traceability matrix
- 19:56 Pause and try: a matrix full of marks
- 23:03 System request and system proposal: the two bookends
- 28:01 As-is versus to-be, and gap analysis
- 33:04 Three analysis strategies and choosing one
- 38:48 Pause and try: a different Pulse, a different strategy
- 42:00 From assignment two to assignment three
- 46:59 Pulse Fitness worked example: reading a draft matrix like a reviewer
- 54:01 Common mistakes
- 57:10 Summary and what comes next

