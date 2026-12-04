# Week 09 · Lecture A script: Midterm review: Weeks 1 to 8

STATUS: gap-filled, review needed
WORDS: 8402
RUNTIME: 61:27

## SEGMENT 1 [cold-open]: Three messages from the sponsor
### Scene 1  ·  00:00 to 01:10  ·  70 sec  ·  ~169 words
VISUAL: [slide] Title card "Midterm review", then a phone screen with three message bubbles from the sponsor, arriving one after another, each with a small icon: a calculator, a diamond-ended line, and a booking card.
MOTION: The title builds in on "Pulse Fitness"; the three bubbles slide in one at a time on "first message", "second message" and "third message".
AVATAR: Full-screen presenter for the opening, then picture-in-picture bottom-right. Warm, a little playful.
CAPTION NOTES: Spell "Pulse Fitness" exactly. Spell "Renee Okafor". Spell "ClassSpot".
NARRATION: Imagine you are the systems analyst at Pulse Fitness, and your phone buzzes three times before breakfast. The first message is from Renee Okafor, the owner. Someone proposed a phone check-in add-on. Is it worth doing? The second is from a teammate. Her class diagram has a filled diamond between Studio and Equipment, and she wants to know what that claims. The third is from a studio manager. Can a booking that was cancelled ever become checked in? Look at what just happened. Three messages, and each one needs a different tool from the first half of this course. The first needs a feasibility judgment. The second needs the rules of class diagram notation. The third needs the Booking state machine. Nobody told you which tool to reach for. That is the skill this review is built to sharpen. Today is not new material. It is a map of everything so far, and then worked problems, set at Pulse Fitness, of the kinds you will meet on the midterm.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:10 to 02:14  ·  64 sec  ·  ~155 words
VISUAL: [slide] Five numbered objectives on a clean card, each with a small icon: scales for choosing, a sorting tray for requirements, a wrench for repairing diagrams, a signpost for choosing a diagram, and a calculator for design numbers.
MOTION: Each objective builds in on its number; the icons pop on "choose", "sort", "repair", "signpost" and "calculate".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Expand UML as Unified Modeling Language on first use. Spell "instability".
NARRATION: By the end of this review you should be able to do five things. First, choose and justify a methodology for a Pulse Fitness scenario, name what the choice costs, and judge a proposal on the technical, economic and organizational lenses, with a payback check. Second, classify requirement statements, rewrite weak ones so they can be tested, match gathering techniques to situations, and read a traceability matrix for gaps and orphans. Third, repair a flawed use-case diagram and a flawed class diagram. Fourth, choose the Unified Modeling Language diagram that a question calls for, trace events through the Booking state machine, and catch guards that overlap. Fifth, compute instability from a table of counts, and run a weighted decision matrix in which a hard constraint is applied before the scores. The midterm itself is described on the exam page, so for format and rules, go there. Nothing in this video is an actual exam item.
TRANSITION: Cut.

## SEGMENT 3 [content]: The concept map of Weeks 1 to 8
### Scene 3  ·  02:14 to 03:46  ·  91 sec  ·  ~221 words
VISUAL: [diagram-build] The concept map figure builds box by box: Foundations, Planning and SDLC, Methodologies, Requirements across the top row, then Use cases, Class diagrams, Behavior models and Moving to design below, connected by arrows.
MOTION: The top row builds on "technology lives in a society"; the second row builds on "what the system does for whom"; the last box lights on "start turning the models into a design".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "SDLC" as S, D, L, C after saying systems development life cycle. Say "weeks one to eight".
NARRATION: Here is the whole first half as one storyline. A technology lives in a society and inside an organization. That is weeks one and two. The organization decides whether a system is worth building and how to run the work. That is week three, and it introduces the systems development life cycle, which we will call the S D L C. Then the team chooses how it will work. That is week four. It finds out what the system must do, in weeks four and five. It models what the system does for whom with use cases, what it must know with a class diagram, and how it behaves over time with activity, sequence and state machine diagrams. Those are weeks five, six and seven. And in week eight it starts turning the models into a design. Notice the shape of the story. Each stage hands something to the next, and each one answers a different question. Foundations ask, what is this system? Planning asks, should we build it? Methodology asks, how will we work? Requirements ask, what must it do? Use cases, class diagrams and behavior models ask who does what, what does it know and how does it act. Design asks, how is it built? On the exam, name the question first, and the stage and the tool follow.
TRANSITION: Push.

### Scene 4  ·  03:46 to 04:52  ·  67 sec  ·  ~161 words
VISUAL: [timeline] A horizontal arrow runs under the map: need, requirement, use case, class, behavior model, design element, test. A reverse arrow below it runs from test back to need. A requirement card and a use case card are linked by a thread.
MOTION: The forward arrow draws on "forward"; the reverse arrow draws on "backward"; an orphan card flashes red on "no reason to exist".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "traceability" and "orphan".
NARRATION: Underneath the map runs one thread, and it is traceability. A business need leads to a requirement. A requirement leads to a use case, a use case to classes and behavior, those to design elements, and design elements to tests. You should be able to walk that chain in both directions. Forward, you ask, what satisfies this requirement? Backward, you ask, why does this class exist? If a requirement has nothing downstream, that is a gap. If a use case or class has nothing upstream, that is an orphan, and orphans are how scope creeps in quietly. Many exam questions are traceability questions in disguise. Which model is missing here? Which element has no reason to exist? Those are the same question asked from two ends. Keep that thread in your head, because in the worked example near the end we will push one change request along it, from a sentence in a requirement all the way to a sourcing decision.
TRANSITION: Dissolve.

### Scene 5  ·  04:52 to 05:57  ·  65 sec  ·  ~156 words
VISUAL: [slide] Two columns. Left: "Week one": system, boundary, inputs and outputs, form and function, socio-technical. Right: "Week two": mutual shaping, S-curve, TOE, hype cycle with the five phases in a row, winners and losers.
MOTION: The left column builds on "boundary"; the hype cycle phases appear left to right on "Trough of Disillusionment"; the TOE triangle draws on "technology, organization and environment".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "T, O, E" for the framework after saying technology, organization, environment. Spell "Trough".
NARRATION: Weeks one and two give you vocabulary that every later model assumes. A system is interacting elements treated as one whole with a purpose. The boundary is a line someone chose, and inputs and outputs are the flows that cross it, each one matter, energy or information. An information system is socio-technical, meaning the technical and social sides emerge together. Week two added the context. Technology and society shape each other, so a design is never value-neutral. Adoption spreads along an S-curve, and the technology, organization, environment framework sorts adoption factors into those three contexts. The hype cycle has five phases: Innovation Trigger, Peak of Inflated Expectations, Trough of Disillusionment, Slope of Enlightenment and Plateau of Productivity. Notice it is Trough, not Through. Try three quick self-tests. Where is the P B M S boundary, and what crosses it when a membership renews? The gateway sits outside, so a charge request leaves and a confirmation returns.
TRANSITION: Cut.

### Scene 6  ·  05:57 to 06:59  ·  62 sec  ·  ~151 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard begins. Three labelled boxes sit under a "TOE" header: "instructors loyal to the old app", "vendor ends the small-business tier", "gateway programming interface". Arrows drop each into a column.
MOTION: Each box is dropped into its column on "organization", "environment" and "technology"; a winners and losers panel opens on "who loses".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "mitigation". Say "ClassSpot" as one word.
NARRATION: Second self-test. Which context holds each of these: instructors who are loyal to the old booking app, the date on which that app's vendor ends the small-business tier, and the gateway's programming interface? The first is organization, because it is about people and culture. The second is environment, because it is a supplier's decision. The third is technology. Third self-test. Who loses when waitlist promotion becomes automatic, and what would you do about it? Instructors who used to manage their regulars informally lose some control. A rule that lets an instructor hold a few spots for regulars, approved by the studio manager, is one mitigation. Notice the shape of a good answer. It names a group and a specific change to the design or the plan. Saying, some people might be unhappy, earns nothing. Naming a group, a loss and a fix is exactly what social informatics asks of an analyst.
TRANSITION: Dissolve.

### Scene 7  ·  06:59 to 08:07  ·  68 sec  ·  ~164 words
VISUAL: [slide] The four SDLC phases as four columns, each with its question and its deliverable: planning, project plan; analysis, system proposal; design, system specification; implementation, working system and support plan. Below, three feasibility lenses as three icons.
MOTION: The four columns build on "planning", "analysis", "design" and "implementation"; the three lens icons light on "can we", "should we" and "will they".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "S D L C" if abbreviated. Spell "feasibility".
NARRATION: Week three is the planning stage, and the life cycle is its frame. Four phases, four questions. Planning asks why build this and how to organize the work, and produces the project plan. Analysis asks who uses it and what it must do, and produces the system proposal. Design asks how it will work, and produces the system specification. Implementation builds, delivers and supports, and produces working software and a support plan. Planning starts with a system request, naming the sponsor, the business need, the requirements, the value and any special issues. Feasibility then asks three separate questions. Technical: can we build or buy it? Economic: should we, do the benefits justify the costs? Organizational: will the people affected accept it? A business case compares real options, always including do nothing, and ends in a recommendation that names its key assumption. The charter then authorizes the work, with exclusions, assumptions and constraints. An assumption is believed but unconfirmed. A constraint holds until formally changed.
TRANSITION: Cut.

### Scene 8  ·  08:07 to 09:04  ·  57 sec  ·  ~138 words
VISUAL: [slide] A study card with three numbered passes: "Cold recall", "Cold problems", "Cross-links". Each has a small icon: a blank page, a covered solution, and two linked boxes.
MOTION: The three passes appear one at a time on "recall", "problems" and "cross-links".
AVATAR: Picture-in-picture bottom-right, direct and friendly.
CAPTION NOTES: Say "exam page".
NARRATION: A word about studying before we start the problems. Rereading is the weakest way to prepare. Use the map in three passes instead. First, cold recall. Close everything, redraw the map from memory, and add each stage's question, one artifact and one common error. The gaps show you where to read. Second, cold problems. Redo each worked problem in this lecture with the solution covered, and write a full answer as you would on the exam. A correct answer with no reasoning earns less than a reasoned answer with a small slip. Third, cross-links. Pick any two stages that touch, and write a sentence about how a change in one reaches the other. For what the exam looks like, how long it runs and what you may bring, see the exam page. Do not rely on a classmate.
TRANSITION: Dissolve.

### Scene 9  ·  09:04 to 09:23  ·  19 sec  ·  ~46 words
ROLE: recap
VISUAL: [slide] Recap card: "One storyline. Each stage has a question. Traceability links them. Study by recall."
MOTION: The four lines build on "storyline", "question", "traceability" and "recall".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Recap. The first half is one storyline, and each stage answers a question you can name. Traceability is the thread, followed in both directions, and it turns gaps and orphans into things you can spot. And you prepare by recall and cold problems, not by rereading.
TRANSITION: Dissolve.

## SEGMENT 4 [content]: Worked problems: choosing a methodology and judging feasibility
### Scene 10  ·  09:23 to 10:24  ·  60 sec  ·  ~146 words
VISUAL: [side-by-side] Left: Scenario A card "Payroll export for instructor fees: pay rules in signed contracts, bookkeeper reviews once a week, auditors want signed specifications, two developers". Right: Scenario B card "Find-a-class screen: nobody knows what works, prototype in the lobby every few days, firm date".
MOTION: Card A slides in on "payroll export"; card B slides in on "find a class"; a question mark appears between them on "which methodology".
AVATAR: Picture-in-picture bottom-right, setting the scene.
CAPTION NOTES: Spell "payroll". Say "Scenario A" and "Scenario B".
NARRATION: Problem one. Two Pulse scenarios, and you must choose a methodology for each. Scenario A is a payroll export. Pulse needs a list of every class each instructor taught in a month, so the bookkeeper can pay per-class fees. The pay rules are written in signed contracts and will not change this year. The bookkeeper can review once a week, the auditors expect signed specifications, and two developers will build it. Scenario B is a redesigned find-a-class screen for members. Nobody can say which layout members will respond to. The team can show a prototype to members at the front desk every few days, and the date set by the vendor's sunset does not move. Pause on that for a moment and decide your instinct for each. Then we will build the answer the way a grader wants to see it, from factors, not from slogans.
TRANSITION: Dissolve.

### Scene 11  ·  10:24 to 11:26  ·  62 sec  ·  ~150 words
VISUAL: [chart] A factor table builds with two scenario columns: requirements clarity, risk and novelty, schedule pressure, team size, user availability, documentation duty. Each cell is shaded from low to high. The bottom row shows "plan-driven" for A and "adaptive" for B.
MOTION: Rows fill one by one on "clarity", "risk", "schedule", "team size", "users" and "documentation"; the bottom row lands on "what it points to".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "plan-driven" and "adaptive".
NARRATION: Rate the five factors, plus the documentation duty, and let the ratings point. For A, clarity is high, because the rules sit in contracts. Risk is low, because it is a routine calculation. Schedule pressure is moderate. The team is two developers, so coordination is light. The users are available only once a week, and there is a documentation duty, because auditors want signed specifications. That all points to a plan-driven method. For B, clarity is low, because nobody knows what works. Risk is medium, because member behavior is unknown. The date is firm, so schedule pressure is high. And users are reachable every few days, with no signed documents required. That points to an adaptive method, with an early throwaway prototype of the screen to settle the biggest unknown before the first sprint. Notice that the table does the thinking. You are not guessing. You are reading your ratings.
TRANSITION: Cut.

### Scene 12  ·  11:26 to 12:29  ·  64 sec  ·  ~154 words
VISUAL: [slide] A four-part answer template builds on screen: "Claim", "Evidence", "Cost", "Mitigation", filled in for Scenario A, then Scenario B.
MOTION: The four boxes appear in order on "claim", "evidence", "cost" and "mitigation"; the filled text for A appears on "plan-driven", then for B on "adaptive".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Product Owner" with capital letters. Spell "backlog".
NARRATION: A strong answer has four parts: claim, evidence, cost and mitigation. For A: use a plan-driven approach, because clarity is high, risk is low and the auditors need signed documents, so specifying up front is cheap and has value. The cost is that a change to the contract rules would go through formal change control and take longer. The mitigation is to keep the rate table in one place, so a change touches one place. For B: use an adaptive approach, starting with a throwaway prototype, because clarity is low, users are available and the date is fixed. The cost is that scope becomes less predictable. With time and money fixed, the team must flex scope. The mitigation is a prioritized backlog, so the must-haves ship first, and a named Product Owner who can decide quickly. The cost and mitigation parts are the ones students skip, and they are where the extra points live.
TRANSITION: Dissolve.

### Scene 13  ·  12:29 to 13:29  ·  59 sec  ·  ~143 words
VISUAL: [side-by-side] Left: three slogans crossed out: "Agile means no documents", "Waterfall cannot change", "X is best". Right: a PBMS program diagram with three workstreams, each labelled with a method, joined by a seam bar.
MOTION: The slogans are crossed out one at a time on "slogans"; the seam bar highlights on "shared Member and Booking records".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "hybrid" and "seam".
NARRATION: Now notice what a weak answer does. It declares one method best. It says agile means no documents. It says waterfall cannot change. Those are slogans. Plan-driven methods favor stable, documented, contract-driven work. Adaptive methods favor fuzzy requirements and ready users. Each can be bent when the situation demands it, so say favors, not must. And remember that a whole program is often a reasoned hybrid. In week four, billing ran plan-driven while the member experience ran agile. A hybrid works only if the seams are agreed early. The seam here is the shared Member and Booking records, which every workstream touches. If the seam is vague, each method will produce a part that does not fit its neighbor. So when an exam item says choose a method for the whole program, a good answer can split it, and then name the seam.
TRANSITION: Cut.

### Scene 14  ·  13:29 to 14:26  ·  57 sec  ·  ~138 words
VISUAL: [chart] A feasibility table builds: one-time cost forty-eight thousand, gross monthly benefit thirty-five hundred, running cost five hundred, rule of thumb payback within twenty-four months. A banner reads "illustrative assumptions".
MOTION: The four rows build on "forty-eight thousand", "thirty-five hundred", "five hundred" and "twenty-four months"; the banner flashes on "illustrative".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say amounts in words. Say "Q R check-in". Say "payback" and "R O I".
NARRATION: Problem two, a feasibility judgment. After the system is live, the steering group considers a Q R check-in add-on. A member shows a code on a phone, and the front-desk tablet scans it. Only two facts come from the case packet. Studio Wi-Fi was not built for a business-critical system, and front-desk staff turn over often. Everything else here is an illustrative assumption. One-time cost, forty-eight thousand dollars. Gross monthly benefit, thirty-five hundred dollars, from front-desk time saved at peak and fewer abandoned queues. Running cost, five hundred dollars a month. And the steering group's rule of thumb is payback within twenty-four months of go-live. Judge it on all three lenses, compute payback and R O I, test the main assumption, and recommend. Take the economic lens first, because the arithmetic is what students get wrong under pressure.
TRANSITION: Dissolve.

### Scene 15  ·  14:26 to 15:23  ·  58 sec  ·  ~139 words
VISUAL: [chart] Two bars. Base case: net three thousand per month, payback sixteen months, with a line at twenty-four. Weak case: sixty percent of gross, net sixteen hundred, payback thirty months, bar passes the line.
MOTION: The base bar fills on "sixteen months"; the weak bar fills on "sixty percent"; the twenty-four month line flashes on "rule is broken".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "ROI" as R O I, about ninety-one percent.
NARRATION: Net benefit is thirty-five hundred minus five hundred, which is three thousand dollars a month. Payback is forty-eight thousand divided by three thousand, which is sixteen months, inside the rule. Over thirty-six months, benefits are one hundred twenty-six thousand. Costs are forty-eight thousand plus eighteen thousand of running cost, which is sixty-six thousand. So R O I is sixty thousand divided by sixty-six thousand, about ninety-one percent. Remember the clock starts at go-live, not kickoff. Now stress the assumption. Suppose only sixty percent of the gross benefit arrives. Gross becomes twenty-one hundred, net becomes sixteen hundred, and payback is forty-eight thousand divided by sixteen hundred, which is thirty months. The rule is broken. So the honest answer to, is it economically feasible, is yes, if the time saving is real. Naming that one assumption is the step that matters.
TRANSITION: Cut.

### Scene 16  ·  15:23 to 16:31  ·  67 sec  ·  ~163 words
VISUAL: [side-by-side] Left: three lens cards, technical, organizational and economic, with verdicts "moderate risk", "low to moderate" and "conditional". Right: a pilot card "one studio, manual lookup kept, pass mark: gross benefit at least twenty-five hundred, seventy-one percent of assumed".
MOTION: The lens cards flip on "technical", "organizational" and "economic"; the pilot card slides in on "pilot at one studio".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "seventy-one percent". Spell "organizational".
NARRATION: Now the other two lenses and the recommendation. Technically, scanning needs a camera on the tablet and a live check of the booking. Because the Wi-Fi is unreliable, the design needs a fallback, such as a local copy of today's roster. That is moderate risk, not a blocker. Organizationally, high turnover argues for something quick to learn, and a scan may help. But some members will not have a working phone, so manual lookup must stay. Acceptance risk is low to moderate. So the recommendation is conditional. Approve a pilot at one studio, keep manual lookup, and set the pass mark where the rule of thumb breaks. Payback in twenty-four months needs a net of two thousand dollars a month, so a gross benefit of twenty-five hundred, about seventy-one percent of the assumption. Roll out if the pilot clears it. Stop if it does not. A recommendation that names its own test is worth far more than one that says it looks good.
TRANSITION: Dissolve.

### Scene 17  ·  16:31 to 16:49  ·  18 sec  ·  ~44 words
ROLE: recap
VISUAL: [slide] Recap card: "Factors, then claim, evidence, cost, mitigation. Three lenses. Name the assumption. Pilot with a pass mark."
MOTION: The lines build on "factors", "lenses" and "pass mark".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Recap. Choose a method from rated factors, and give claim, evidence, cost and mitigation. Judge feasibility on three lenses, compute payback, and stress the one assumption that drives it. Then recommend something with a test attached, such as a pilot with a pass mark.
TRANSITION: Dissolve.

## SEGMENT 5 [content]: Classifying requirements and following them through
### Scene 18  ·  16:49 to 17:48  ·  59 sec  ·  ~143 words
VISUAL: [slide] A sorting tray with four bins labelled "Business", "Functional", "Non-functional" and "Not a requirement". Six Pulse statements wait in a stack above it.
MOTION: The stack appears on "six statements"; the first bin lights on "verb"; the second habit appears on "demand a number".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "functional" and "non-functional" clearly.
NARRATION: Problem three is about requirements. You get six statements about Pulse Fitness. Classify each as a business, functional or non-functional requirement, or as something that is not a requirement at all, and rewrite any that fail the quality tests. Those tests are that a requirement is singular, verifiable and free of design. Two habits make this fast. The first is to look for the verb. If the statement describes something the system does or holds, it is functional. If it describes how well, or under what condition, it is non-functional. A single sentence that contains both is two requirements. The second habit is to demand a number from any quality word. Fast, easy, secure and reliable are feelings until somebody writes a measure next to them. A statement you cannot test is a wish, and a wish cannot be traced to a test.
TRANSITION: Cut.

### Scene 19  ·  17:48 to 18:51  ·  63 sec  ·  ~152 words
VISUAL: [chart] A table builds on screen, statement by statement, with three columns: statement, classification, repair. Rows one to three appear: the complaints statement, the promotion statement, the sixty-second notification statement.
MOTION: Row one appears on "rarely be surprised"; row two on "promotes the next member"; row three on "sixty seconds".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "ninety-five percent" and "one hundred fifty". Say "illustrative".
NARRATION: Statement one. Members should rarely be surprised by a full class. That is a business requirement, because it states why, not what. But it is vague and cannot be checked. Anchor it to a measure from the case packet. Booking complaints fall from about one hundred fifty a month to under forty. Statement two. When a Confirmed booking is cancelled and the class has a waitlist, the system promotes the next member and notifies them. That is functional. You could demonstrate it by walking someone through the system, and it is singular enough to test. Statement three. Waitlist notifications reach the member within sixty seconds for ninety-five percent of promotions. That is non-functional, a performance requirement. It says how well, with a number and a condition. The target is illustrative. Notice that statements two and three are about the same event, and they are still two requirements, each traced and tested separately.
TRANSITION: Dissolve.

### Scene 20  ·  18:51 to 19:58  ·  67 sec  ·  ~162 words
VISUAL: [chart] The same table continues with rows four to six: the blue header statement, the easy-and-quick statement split into two, and the card number statement.
MOTION: Row four appears on "blue header"; the split arrow divides row five on "two statements"; row six lights on "payment gateway".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "thirty minutes" and "two seconds".
NARRATION: Statement four. The roster screen uses a blue header and a drop-down for class type. That is not a requirement. It is a design decision wearing a requirement's clothes. The need behind it is that the front desk can find a class on the roster by type, and that is what you write. Statement five. The system must be easy to use and the check-in screen must load quickly. That is two non-functional statements, and both are unverifiable. Split and measure. A new associate completes check-in unaided after thirty minutes of training. The check-in screen loads within two seconds for ninety-five percent of requests at peak. Statement six. The system stores card numbers securely. This is a security statement, but it is vague, and it quietly contradicts the scope. Payment processing stays with the existing gateway. So the repair is, PBMS does not store card numbers, and the gateway holds them. That one repair uses the case packet, not just the wording.
TRANSITION: Cut.

### Scene 21  ·  19:58 to 21:06  ·  68 sec  ·  ~164 words
VISUAL: [chart] A technique-to-situation table builds: observation, questionnaire, JAD session, document analysis, interview, each with a situation and a named risk.
MOTION: Rows appear on "Saturday queue", "nine thousand members", "disagree about waitlist rules", "forms and exports" and "studio manager".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand JAD as Joint Application Development on first use. Spell "Hawthorne".
NARRATION: Now matching techniques to situations. You want to learn what the Saturday check-in queue is really like, including workarounds nobody wrote down. That is observation, and the risk to name is the Hawthorne effect, because people behave differently when watched. You want to know how many of roughly nine thousand members want text alerts for waitlist offers. That is a questionnaire, with the risk of self-selection and shallow answers. Instructors and front-desk staff disagree about waitlist rules. That calls for a Joint Application Development session, with the risk of facilitator dependence and dominant voices. You need to understand the as-is booking process from forms and exports. That is document analysis, and documents show designed behavior, not actual behavior. And you want a studio manager's reasons for cross-studio reports. That is an interview, with hierarchy bias as the risk. If an item asks you to order the techniques, justify each position by cost, depth, breadth and what it feeds next. Documents first is usually cheapest.
TRANSITION: Dissolve.

### Scene 22  ·  21:06 to 22:17  ·  72 sec  ·  ~173 words
VISUAL: [chart] A traceability matrix with four requirement rows and four use case columns. Marks appear. Row FR-04 is empty and glows; column UC-05 is empty and glows; row FR-03 has three marks and is outlined.
MOTION: The empty row glows on "gap"; the empty column glows on "orphan"; the crowded row is outlined on "compound".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "F R zero four", "U C zero five" and "F R zero three". Spell "loyalty".
NARRATION: Last in this segment, a traceability matrix. Requirements run down the side and use cases across the top. F R zero one maps to Book a Class. F R zero two maps to Join Waitlist. F R zero three says the front desk can check in a member, and the system emails a receipt and updates the trainer's calendar, and it is marked against three use cases. F R zero four, a cross-studio utilization report, has no mark at all. And U C zero five, Redeem Loyalty Points, has no requirement behind it. Three readings. F R zero four has an empty row, so it is a gap. U C zero five has an empty column, so it is an orphan, and a doubly suspect one, because the case packet lists a loyalty program as out of scope. F R zero three is crowded because it hides several functions in one sentence, so it should be split. Repair means adding the link, deleting the item, or splitting the row, and then saying which.
TRANSITION: Cut.

### Scene 23  ·  22:17 to 22:37  ·  20 sec  ·  ~48 words
ROLE: recap
VISUAL: [slide] Recap card: "Verb test. Number test. Match technique to situation. Empty row, gap. Empty column, orphan. Crowded row, split."
MOTION: The lines build on "verb", "number" and "orphan".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Recap. Classify by the verb, and demand a number from every quality word. Match each technique to a situation and name its risk. In a traceability matrix, an empty row is a gap, an empty column is an orphan, and a crowded row is a requirement to split.
TRANSITION: Dissolve.

## SEGMENT 6 [pause]: Pause and try: classify and repair three statements
### Scene 24  ·  22:37 to 24:34  ·  117 sec  ·  ~65 words  ·  includes 90 sec silent pause
VISUAL: [pause-card] A card with three Pulse statements and a countdown ring. Statement A: the waitlist screen looks modern and has a green Join button. Statement B: equipment coordinators can mark a treadmill out of service and add a note. Statement C: the system should be secure and reliable.
MOTION: The three statements appear one at a time on "three statements"; the countdown ring fills on "ninety seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Say "ninety seconds".
NARRATION: Pause the video and try this. Here are three statements. A, the waitlist screen looks modern and has a green Join button. B, equipment coordinators can mark a treadmill out of service and add a note. C, the system should be secure and reliable. For each one, say what kind of statement it is, and rewrite it if it needs repair. You have ninety seconds.
PAUSE: 90
QUESTION: Classify each statement and repair it if needed. A: "The waitlist screen looks modern and has a green Join button." B: "Equipment coordinators can mark a treadmill out of service and add a note." C: "The system should be secure and reliable."
REVEAL: A is a design statement, not a requirement. Repair: a member can join the waitlist for a full class. B is a functional requirement and is already singular and testable. C is two vague non-functional statements. Split and measure, for example: booking is available 99.9 percent of studio opening hours (illustrative target), and only authorized staff can view member contact details.
TRANSITION: Dissolve.

### Scene 25  ·  24:34 to 25:37  ·  63 sec  ·  ~152 words
VISUAL: [side-by-side] Left: the three statements with verdict stamps "Design", "Functional", "Two vague NFRs". Right: the repaired versions in a clean table.
MOTION: Stamps drop on "design", "functional" and "two"; the repaired table fills on "split and measure".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "ninety-nine point nine percent". Say "illustrative".
NARRATION: Here is how that comes apart. Statement A, looks modern with a green Join button, is a design statement, not a requirement. Modern and green describe a screen. The need underneath is that a member can join the waitlist for a full class. Write that, and leave the colors for design. Statement B is a good functional requirement. It names an actor, an action and the information involved, and you could test it by trying it. Statement C is the trap, because it sounds professional. Secure and reliable are two qualities, so it is two requirements, and neither can be checked. Split them and measure each. For reliability, booking is available ninety-nine point nine percent of studio opening hours. That figure is an illustrative target, not Pulse policy. For security, only authorized staff can view member contact details. Did you notice the pattern? Every repair either removed design or added a measure.
TRANSITION: Cut.

## SEGMENT 7 [content]: Worked problem: fixing a flawed use-case diagram
### Scene 26  ·  25:37 to 26:39  ·  62 sec  ·  ~150 words
VISUAL: [slide] A table of five models and their UML diagrams: structure with class, functions with use case, process with activity, life cycle with state machine, information flow with sequence. Below, four boxes: encapsulation, abstraction, inheritance, polymorphism.
MOTION: The five rows build on "five business models"; the four boxes pop on "encapsulation", "abstraction", "inheritance" and "polymorphism".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "UML" as U, M, L. Spell "polymorphism".
NARRATION: Before the problem, the vocabulary it relies on. Week five gave you five business models, each with its diagram. The class diagram shows structure. The use-case diagram shows functions. The activity diagram shows a process. The state machine diagram shows the life cycle of one object. The sequence diagram shows information flows. Separately, structure shows what a system is made of and behavior shows what happens over time. A black-box view shows a system only from outside, so a use-case diagram is behavioral and black-box. Object-oriented thinking adds four ideas. Encapsulation bundles data with its operations and protects it. Abstraction exposes what a user needs and hides how. Inheritance lets a subclass reuse and extend a superclass. Polymorphism lets different classes answer the same message in their own way. A Booking that exposes check-in and keeps its status private shows the first two. Instructor inheriting from StaffMember shows the third.
TRANSITION: Cut.

### Scene 27  ·  26:39 to 27:45  ·  66 sec  ·  ~159 words
VISUAL: [diagram-build] The flawed use-case diagram appears with five numbered badges. First the system boundary and actors, then the arrows. Badge one on the actor Maria, badge two on the Payment Gateway inside the boundary.
MOTION: The boundary draws on "boundary"; badge one appears on "Maria"; badge two appears on "inside the boundary".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Maria". Say "defect one" and "defect two".
NARRATION: Problem four. A teammate drew this use-case diagram for the Pulse booking area, and it has five planted defects. Run the checklist in order: actors, boundary, then each dashed arrow. Defect one. There is an actor named Maria. An actor is a role, not an individual. Maria plays the role of Member, and a role can be played by many people. Rename the actor Member. Defect two. The Payment Gateway is drawn inside the system boundary. Actors are outside the system, and the case packet says Pulse integrates with its gateway and does not replace it. Move the gateway outside the boundary, on the supporting-actor side. Notice that both of these defects can be found without reading a single arrow. That is why the checklist starts with actors and boundary. Cheap checks first, then the harder ones. And when you explain a repair, say what the diagram claimed, then what the business really means. A grader wants both halves.
TRANSITION: Dissolve.

### Scene 28  ·  27:45 to 28:47  ·  62 sec  ·  ~149 words
VISUAL: [side-by-side] Left: the flawed arrows highlighted: include from Verify Active Membership to Book a Class, include from Book a Class to Join Waitlist, extend from Check In to Book a Class. Right: the corrected arrows.
MOTION: Badge three flashes on "reversed"; badge four on "mandatory"; badge five on "happens afterward"; the corrected arrows replace the flawed ones on "the repair".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say «include» as "include" and «extend» as "extend".
NARRATION: Defect three. The include arrow runs from Verify Active Membership to Book a Class. It is reversed. The base reaches out to what it always needs, so an include runs from the base to the included use case. Book a Class includes Verify Active Membership. Defect four. Book a Class includes Join Waitlist. Include means mandatory, and most bookings never join a waitlist. This is optional, conditional behavior. So Join Waitlist extends Book a Class, at the extension point class is full, with the arrow from Join Waitlist to Book a Class. Defect five. Check In at Front Desk extends Book a Class. Extend is not a way to say happens afterward. Check-in is a separate goal, usually days later, for a different actor. Delete the arrow. The link between booking and check-in is the Booking's life cycle, which belongs on a state machine, not on a use-case diagram.
TRANSITION: Cut.

### Scene 29  ·  28:47 to 30:04  ·  77 sec  ·  ~187 words
VISUAL: [slide] A two-row decision card. Row one: "Can the base finish without it?" with No leading to include and Yes leading to extend. Row two: "Which way does the arrow point?" with include from base, extend toward base.
MOTION: Row one builds on "can the base finish"; row two builds on "which way"; a crossed-out "Click the Book button" appears on "step".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Two tests settle almost every include and extend question. The first asks whether the base use case can reach its goal without the second one. If it cannot, and the behavior is shared, it is an include. If it can, and the behavior runs only when a condition holds, it is an extend. The second asks which way the arrow points. Include points from the base to the included use case. Extend points from the extension to the base. The directions are opposite on purpose, so a reversed arrow says the opposite thing. That is why defect three is a real error and not a typo. And one last check. Ask whether each use case is a goal an actor cares about. Click the Book button is a step. Choose a tier is a step inside Purchase Membership. After repair, the diagram says four things you can read aloud. A Member books a class. Booking always verifies the membership. A full class optionally leads to the waitlist. And the gateway is an outside actor that helps only when money moves. Each one is true to the business.
TRANSITION: Dissolve.

### Scene 30  ·  30:04 to 30:21  ·  17 sec  ·  ~41 words
ROLE: recap
VISUAL: [slide] Recap card: "Actors are roles, outside the boundary. Include: mandatory, from base. Extend: optional, toward base. Not an order."
MOTION: The lines build on "roles", "include", "extend" and "order".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Recap. Actors are roles and sit outside the boundary. Include is mandatory and runs from the base. Extend is optional and runs toward the base. And neither one means happens afterward, because order across use cases belongs to the life cycle.
TRANSITION: Dissolve.

## SEGMENT 8 [content]: Worked problem: reading and fixing a class diagram
### Scene 31  ·  30:21 to 31:21  ·  60 sec  ·  ~146 words
VISUAL: [slide] Four numbered steps on a card: "Read multiplicity both ways", "Check each symbol", "Run the lifetime test", "Hunt for hidden classes and derived values".
MOTION: The four steps appear one at a time on "multiplicity", "symbol", "lifetime" and "hidden classes".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "multiplicity" and "aggregation".
NARRATION: A class diagram carries more claims per square inch than any other diagram, so use a fixed routine. First, read every multiplicity aloud, in both directions. The number beside a class counts the objects of that class for one object at the other end. Second, check each symbol. The diamond goes at the whole's end, filled for composition and hollow for aggregation. The generalization triangle goes at the superclass end. Third, apply the lifetime test to any diamond. Does the part have a life of its own? Can it be moved or shared? Should it be deleted with the whole? Fourth, look for attributes that are really classes, and for stored values that could be computed. This is a routine, not a talent. If you read every end aloud, and you always ask the three lifetime questions, you will find most defects a grader has planted.
TRANSITION: Cut.

### Scene 32  ·  31:21 to 32:24  ·  63 sec  ·  ~152 words
VISUAL: [diagram-build] The flawed class diagram appears with badges. Zoom on Member and Booking with numbers swapped; then zoom on Studio and Equipment with a filled diamond.
MOTION: Badge one flashes on "backwards"; badge two flashes on "filled diamond"; a hollow diamond replaces it on "aggregation".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "zero or more". Say "defect one" and "defect two".
NARRATION: Problem five. This fragment of the Pulse model has five planted defects. Defect one. Zero or more sits at the Member end of the line to Booking, and one sits at the Booking end. Read it aloud. A booking belongs to many members, and a member has exactly one booking. That is backwards. Put one beside Member and zero or more beside Booking. Defect two. A filled diamond at Studio on the line to Equipment. Composition claims a piece of equipment belongs to one studio and is deleted with it. But the scenario says equipment can be moved between studios or sold. The part has a life of its own, so use aggregation, with a hollow diamond at Studio, one at the Studio end and zero or more at the Equipment end. Whenever you draw a diamond, write one sentence naming the whole and what happens to the parts when it disappears.
TRANSITION: Dissolve.

### Scene 33  ·  32:24 to 33:42  ·  78 sec  ·  ~189 words
VISUAL: [side-by-side] Left: MaintenanceRecord with a triangle to Equipment, crossed out, and "instructor : String" and "bookedCount : Integer" highlighted on ClassSession. Right: the corrected versions, a plain association, an Instructor class, and a slash on /bookedCount.
MOTION: The triangle is crossed out on "is-a"; the Instructor class slides in on "class"; the slash appears on "derived".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "bookedCount" as one word.
NARRATION: Defect three. A generalization triangle between MaintenanceRecord and Equipment. Say the sentence in both directions. A record is not a kind of equipment, and equipment is not a kind of record. The real relationship is has-a, so use a plain association, one beside Equipment and zero or more beside MaintenanceRecord. Defect four. Instructor is stored as a String on ClassSession. An instructor has attributes and relationships of its own and teaches many sessions, so Instructor is a class. Add it, with one Instructor to zero or more ClassSessions. Defect five. A stored booked count on ClassSession. It can be computed from the confirmed bookings, and a stored copy drifts whenever a cancellation forgets to update it. Delete it, or mark it as derived with a leading slash. Notice what is not a defect. Booking to ClassSession, zero or more to one, is the one correct line in the picture. And if you wanted to draw the maintenance records as composition, that is defensible only with a reason. Pulse keeps repair history after a machine is retired, so deleted with the whole is false, and the plain association reads better.
TRANSITION: Cut.

### Scene 34  ·  33:42 to 34:42  ·  60 sec  ·  ~144 words
VISUAL: [side-by-side] Left: Basic, Premium, Elite as three subclasses of Membership, crossed out, with a tier attribute instead. Right: Instructor and PersonalTrainer under StaffMember with their different attributes, ticked.
MOTION: The three subclasses collapse into one attribute on "tier attribute"; the StaffMember tree ticks on "earns its triangle".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "StaffMember", "PersonalTrainer" and "Membership".
NARRATION: Two more decisions, because the exam loves them. First, generalization or attribute? A teammate proposes BasicMembership, PremiumMembership and EliteMembership as three subclasses of Membership. Ask whether they are truly different kinds, with attributes and operations the others lack. If they differ only in a tier name and a price, a tier attribute does the same job with less machinery, and rules like waitlist priority can simply read it. Compare Instructor and PersonalTrainer under StaffMember. Each adds attributes and operations the other lacks, certifications and teaching for one, an hourly rate and booking sessions for the other, and both really are staff members. That hierarchy earns its triangle. A hierarchy is justified by real differences and substitutability, not by similar names. Second, when many-to-many appears, ask whether the link needs a home for its own facts. That is why Booking sits between Member and ClassSession.
TRANSITION: Dissolve.

### Scene 35  ·  34:42 to 34:59  ·  17 sec  ·  ~41 words
ROLE: recap
VISUAL: [slide] Recap card: "Read both ends. Diamond at the whole. Triangle at the superclass. Is-a, both ways. Class, not String. Compute, do not store."
MOTION: The lines build on "both ends", "whole", "superclass" and "compute".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Recap. Read every multiplicity from both ends. Put the diamond at the whole and the triangle at the superclass, and state the reason for each. Test is-a in both directions. Promote hidden classes, and compute derived values instead of storing them.
TRANSITION: Dissolve.

## SEGMENT 9 [content]: Which diagram, and tracing a state machine
### Scene 36  ·  34:59 to 36:07  ·  68 sec  ·  ~165 words
VISUAL: [screen-recording] The which-diagram widget on the site. A Pulse question about hand-offs between member, associate and system appears, the learner clicks Activity, and the reasoning panel opens beside the score.
MOTION: The question card appears on "Pulse Fitness question"; the Activity button highlights on "hand-offs"; the reasoning panel opens on "why the tempting answer fails".
AVATAR: Picture-in-picture bottom-right, as if narrating a demo.
CAPTION NOTES: Name the widget: which-diagram. Say "state machine" as two words.
NARRATION: Now the skill that ties the diagram weeks together. Ignore the topic. Read the question. If it asks what can happen, in what order, which steps run in parallel, or where the hand-offs fall, that is an activity diagram. If it asks which object sends which message to which other object, in one scenario, that is a sequence diagram. If it asks which states one object can be in, and which events move it, that is a state machine. What is kept and how many is a class diagram. Which group of classes depends on which is a package diagram. What the system offers each role is a use-case diagram, and where software runs on hardware is a deployment diagram, which the course only previews. On the screen is the which-diagram widget. It shows a Pulse question, you choose, and it explains why the tempting wrong answer fails. Use it until you can say the reason aloud, because the reason is what the exam rewards.
TRANSITION: Cut.

### Scene 37  ·  36:07 to 37:08  ·  61 sec  ·  ~148 words
VISUAL: [diagram-build] An activity fragment builds twice. Top: two decision branches flowing into a join, with a hang symbol. Bottom: two forked flows flowing into a merge, with a doubled-run symbol. A sequence fragment with one message arrow and a note: "claims ClassSession has checkCapacity".
MOTION: The top fragment hangs on "waits for a token on both"; the bottom fragment doubles on "runs twice"; the note appears on "claim".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "join" and "merge" slowly.
NARRATION: Two activity-diagram traps are classics. Put a join where two decision branches come together, and the join waits for a token on both branches. Only one will ever arrive, so the process hangs. Put a merge where two forked flows come together, and the first token passes through, and then the second, so every action after the merge runs twice. Memorize it this way. Decision and merge never wait. A fork starts everything. A join waits for everything. When a diagram misbehaves as you trace a token through it, check the diamonds and bars first. In a sequence diagram, remember that every message is a claim. If the booking service sends check capacity to a class session, you are claiming the ClassSession class has that operation. That is how a sequence diagram tests your class model, and it is why balancing the two diagrams is a design-phase check.
TRANSITION: Dissolve.

### Scene 38  ·  37:08 to 38:12  ·  63 sec  ·  ~153 words
VISUAL: [flow-animation] The Booking state machine with seven states. A token starts at the initial dot and moves: Requested to Waitlisted, to Confirmed, to CheckedIn, to Completed, with numbered badges one to four and the guard labels lighting up.
MOTION: The token moves to Waitlisted on "class is full"; to Confirmed on "next in line"; to CheckedIn on "class day"; to Completed on "class ends".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "capacityChecked", "spotOpened", "checkIn" and "classEnds" as written.
NARRATION: Problem six, and it comes with a story. A member books a class that is full. Later a spot opens, the member checks in on class day, and the class ends. Trace it through the canonical Booking machine, which has seven states, with Requested as the initial one. Step one. In Requested, the event capacityChecked arrives. The guard seats available is false and class full is true, so the booking moves to Waitlisted. Step two. In Waitlisted, spotOpened arrives. Every waitlisted booking gets the event, but only the one that is next in line has a true guard, so this booking moves to Confirmed. Step three. In Confirmed, checkIn arrives on class day, before class end. The guard is true, and the booking moves to CheckedIn. Step four. In CheckedIn, classEnds arrives, with no guard, and the booking moves to Completed, an ending state. Four events, four moves, each justified by a guard.
TRANSITION: Cut.

### Scene 39  ·  38:12 to 39:16  ·  64 sec  ·  ~154 words
VISUAL: [side-by-side] Left: a note box "Discarded, no move" listing four events and the states in which they arrive. Right: the Membership Frozen state with an event pool holding changeTier, then moving to Active on unfreeze.
MOTION: Each discarded event drops into the bin on "memberCancels while CheckedIn", "checkIn while Waitlisted" and "after class start"; the pool releases on "unfreeze".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "discarded" and "deferred" distinctly.
NARRATION: Now the harder skill, which is saying what does not happen. An event that finds no enabled transition in the current state is discarded, and the state does not change. So memberCancels while CheckedIn is discarded, because the only memberCancels transitions leave Waitlisted and Confirmed. CheckIn while Waitlisted is discarded. And memberCancels on a Confirmed booking after the class has started has a guard that is false, so it is discarded too. If that booking was never checked in, classEnds then moves it to NoShow. Completed, Cancelled and NoShow have no way out, so every event is discarded there. Deferral is the other fate. In the Membership machine, Frozen defers changeTier. A tier-change request arriving while Frozen is not discarded. It waits in the event pool, and is handled once the membership reaches a state that can handle it, such as Active after unfreeze. If the membership is cancelled first, the request is discarded.
TRANSITION: Dissolve.

### Scene 40  ·  39:16 to 40:23  ·  67 sec  ·  ~162 words
VISUAL: [side-by-side] Left: two transitions from Confirmed on memberCancels with guards "two hours or more" and "two hours or less" and a red overlap at exactly two hours. Right: the repaired guards "more than two hours" and "two hours or less".
MOTION: The overlap glows on "exactly two hours"; the repaired guards replace the old ones on "belong to one side".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "illustrative" about the two-hour threshold. Spell "LateCancelled".
NARRATION: Finally, overlapping guards. When two transitions leave one state on the same event, their guards must be mutually exclusive. The canonical machine passes. From Requested, capacityChecked has seats available and class full, which cannot both be true. Now a hypothetical change. A team adds a late-cancellation rule, with a two-hour threshold that is illustrative, not Pulse policy. From Confirmed, memberCancels goes to Cancelled when it is two hours or more before start, and to a new state, LateCancelled, when it is two hours or less before start. At exactly two hours, both guards are true. The machine does not say which fires, and two teams build two behaviors. Make the boundary belong to one side. More than two hours, and two hours or less. The same defect hides in softer wording, like class is popular beside seats available. Test every guard pair at the boundary value. Guards must be exclusive, not complete, because an event with no true guard is simply discarded.
TRANSITION: Cut.

### Scene 41  ·  40:23 to 40:41  ·  18 sec  ·  ~44 words
ROLE: recap
VISUAL: [slide] Recap card: "Question picks the diagram. Decision and merge never wait. Trace, then say what is discarded. Test guards at the boundary."
MOTION: The lines build on "question", "never wait", "discarded" and "boundary".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Recap. Choose the diagram by the question being asked, not by the topic. Fork starts everything and join waits for everything. When you trace a state machine, say what moves and what is discarded. And test every pair of guards at the boundary value.
TRANSITION: Dissolve.

## SEGMENT 10 [pause]: Pause and try: a Membership freeze with two guards
### Scene 42  ·  40:41 to 43:13  ·  152 sec  ·  ~78 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card with two small questions and a countdown ring. Question one: the Membership machine has two transitions from Active on freezeRequested, guarded by "no bookings ahead" and "fewer than three bookings ahead". Question two: a Waitlisted booking receives checkIn.
MOTION: The two questions appear one at a time on "two questions"; the countdown ring fills on "one hundred twenty seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Say "one hundred twenty seconds".
NARRATION: Pause the video and try this. A team draws two transitions out of Active, both on the event freezeRequested. One has the guard, no bookings ahead. The other has the guard, fewer than three bookings ahead. Question one. Are these guards safe, and if not, which member of the pair breaks it, and how do you repair it? Question two. A Waitlisted booking receives the event checkIn. What happens to the booking? You have one hundred twenty seconds.
PAUSE: 120
QUESTION: (1) From Active, freezeRequested has two transitions guarded [no bookings ahead] and [fewer than three bookings ahead]. Are the guards exclusive? How would you repair them? (2) A Waitlisted booking receives checkIn. What happens?
REVEAL: (1) Not exclusive: a member with no bookings ahead satisfies both guards. Repair so each case belongs to one side, for example [no bookings ahead] and [one or two bookings ahead], or [no bookings ahead] and [bookings ahead]. (2) Waitlisted has no checkIn transition and does not defer it, so the event is discarded and the booking stays Waitlisted.
TRANSITION: Dissolve.

### Scene 43  ·  43:13 to 44:18  ·  65 sec  ·  ~156 words
VISUAL: [whiteboard] On the running Pulse whiteboard, the two freeze guards are drawn as overlapping ranges on a number line from zero to four bookings, with the overlap shaded. Beside it, the Waitlisted state with a checkIn arrow bouncing off.
MOTION: The shaded overlap appears on "zero bookings"; the checkIn arrow bounces off Waitlisted on "no transition".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "freezeRequested". Spell "Waitlisted".
NARRATION: Here is how that comes apart. Draw the number of bookings ahead on a line from zero upward. No bookings ahead covers just zero. Fewer than three covers zero, one and two. They overlap at zero, so a member with no bookings ahead satisfies both guards, and the machine cannot say which transition fires. Repair it so every case belongs to exactly one side. No bookings ahead, and one or two bookings ahead, works. Even simpler, no bookings ahead against bookings ahead, which is exactly how the canonical Membership machine does it. Question two is the discarded-event rule. Waitlisted has transitions for spotOpened and memberCancels, but none for checkIn, and it does not defer checkIn, so the event is discarded. The booking stays Waitlisted. A member cannot check in to a class they do not yet have a seat in. The model agrees with the real world, which is the best sign a model is right.
TRANSITION: Cut.

## SEGMENT 11 [content]: Design: layers, instability and the strategy matrix
### Scene 44  ·  44:18 to 45:25  ·  68 sec  ·  ~164 words
VISUAL: [diagram-build] The package diagram of five layers builds: Problem domain in the center, with HCI, Data management and Physical architecture pointing toward it with dashed arrows, and Foundation below. A wrong arrow pointing out of the domain toward a screen flashes red.
MOTION: The three outer packages appear on "screens, storage and gateways"; the dashed arrows draw on "depend on"; the red arrow flashes on "upside down".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand HCI as human-computer interaction. Spell "foundation".
NARRATION: Week eight turned the analysis models into a design. Design begins by verifying that the models agree, which is fidelity, and that behavior and structure match message by message, which is balancing. The architecture is then drawn in layers: foundation, problem domain, data management, human-computer interaction and physical architecture. On a package diagram, a dashed arrow from A to B means A depends on B. The rule to remember is that the screens, the storage and the gateways depend on the problem domain, never the reverse. A new screen or a new database then leaves the booking rules alone. An arrow pointing out of the problem domain toward a screen means the architecture is upside down. Coupling is how strongly modules depend on each other, and the goal is low. Cohesion is how closely the parts of one module belong together, and the goal is high. Merge everything into one class and coupling is zero, but cohesion is ruined. Neither is a goal alone.
TRANSITION: Cut.

### Scene 45  ·  45:25 to 46:32  ·  66 sec  ·  ~160 words
VISUAL: [slide] A connascence card: a definition, three properties strength, locality and degree, and a before-and-after pair: "status code three" becoming "Waitlisted". Then the instability formula.
MOTION: The three properties appear on "strength", "locality" and "degree"; the code three becomes Waitlisted on "weaker form"; the formula builds on "Ce divided by".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "I equals Ce divided by Ca plus Ce". Say "efferent" and "afferent".
NARRATION: Connascence compares dependencies. Two components are connascent if a change to one requires a change to the other to keep the system correct. Describe it by strength, how hard the dependency is to find and change, locality, how close the components are, and degree, how many are involved. Stronger forms across larger distances are worse, and the fix is usually to turn a strong form into a weaker one, like replacing status code three with a named value, Waitlisted. Now a simple number for how exposed a module is to change. Ce, the efferent count, is the number of modules it depends on, the outgoing arrows. Ca, the afferent count, is the number of modules that depend on it, the incoming arrows. Instability is Ce divided by Ca plus Ce, and it runs from zero to one. Zero means stable, and hard to change because many modules feel it. One means unstable, easy to change because nobody depends on it.
TRANSITION: Dissolve.

### Scene 46  ·  46:32 to 47:41  ·  69 sec  ·  ~167 words
VISUAL: [chart] The instability dependency graph of seven modules builds, then a table fills with Ce, Ca and I for each module. One arrow, from ScheduleService to WaitlistService, is flagged with a warning badge.
MOTION: The graph builds on "seven modules"; the table rows fill on "Dashboard", "ScheduleService" and "BookingStore"; the warning badge pulses on "less stable".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say each module name as one word. Say "point six seven", "point four zero" and "point five zero".
NARRATION: Problem seven. Seven Pulse modules, with arrows running from a module to the module it depends on. DashboardUI depends on ReportingService and ScheduleService, and nothing depends on it. So Ce is two, Ca is zero, and instability is one. FrontDeskApp is the same. ReportingService depends on ScheduleService and BookingStore, and DashboardUI depends on it. Ce two, Ca one, so two divided by three, about point six seven. ScheduleService depends on WaitlistService and BookingStore, and three modules depend on it. Ce two, Ca three, so two divided by five, point four zero. WaitlistService has Ce two, Ca two, point five zero. BookingStore and NotifyGateway depend on nothing, so both are zero. Now the judgment. Instability is not a grade. Screens at one point zero are natural. The warning is an arrow pointing toward a less stable module. Exactly one does, ScheduleService at point four toward WaitlistService at point five, and the gap is small. So it is a mild finding, worth a sentence and a narrow, stable interface.
TRANSITION: Cut.

### Scene 47  ·  47:41 to 48:45  ·  64 sec  ·  ~155 words
VISUAL: [chart] A weighted matrix: criteria fit, time, cost, risk with weights five, three, four, three. Columns Build, Buy cloud-only, Outsource, with scores and totals fifty-two, sixty-seven and forty-six. A bar chart beside it shows Buy leading.
MOTION: The weights appear on "weights"; the totals fill on "fifty-two", "sixty-seven" and "forty-six"; the Buy bar leads on "wins by a mile".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say scores as numbers in words. Spell "cloud-only". Say "illustrative".
NARRATION: Problem eight, and it is the one where a constraint overrides the score. Pulse is choosing how to get the front-desk check-in console. The case packet warns that studio Wi-Fi was not built for a business-critical system. So, as an exercise rule, the console must keep checking members in for at least thirty minutes with no network. The options are build in-house, buy a cloud-only product, or outsource. Weights and scores are illustrative. Fit, weight five. Time to value, three. Total cost, four, where a high score means cheap. Delivery risk, three, where a high score means safe. Build scores five, two, three, three, a weighted sum of fifty-two, which is three point four seven out of five. The cloud-only product scores four, five, five, four, a sum of sixty-seven, which is four point four seven. Outsource sums to forty-six, three point oh seven. On the matrix alone, the cloud-only product wins by a mile.
TRANSITION: Dissolve.

### Scene 48  ·  48:45 to 49:56  ·  72 sec  ·  ~173 words
VISUAL: [side-by-side] Left: the cloud-only product passes through a gate labelled "works offline for thirty minutes" and is stopped. Right: the matrix with "offline" added as a fifth row with weight three; Buy still on top at three point eight nine against Build at three point seven two.
MOTION: The gate drops on "screen it out"; the fifth row slides in on "add offline as a criterion"; the Buy bar stays on top on "buy back".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "compensatory". Say "three point eight nine" and "three point seven two".
NARRATION: Now apply the hard constraint as a screen. A cloud-only product cannot check anyone in without a network, so it fails the offline rule and is removed before scoring. The survivors are Build at three point four seven and Outsource at three point oh seven, so the recommendation is Build, and the matrix does its honest job of ranking what remains. Why not just add offline operation as a fifth criterion? Try it, with weight three. Build scores five, Buy scores one, Outsource scores three. The total weight is now eighteen. Build rises to sixty-seven over eighteen, three point seven two. Buy rises to seventy over eighteen, three point eight nine. Buy still wins. A weighted sum is compensatory, so strong scores on time and cost buy back a failure that cannot be traded. Hard constraints are pass or fail. Test them first. Then say how far the scores can move before the ranking flips. And if every option fails a screen, go back to the sponsor and ask which constraint can change.
TRANSITION: Cut.

### Scene 49  ·  49:56 to 50:18  ·  22 sec  ·  ~53 words
ROLE: recap
VISUAL: [slide] Recap card: "Arrows toward the domain. I equals Ce over Ca plus Ce. Instability is not a grade. Screens first, scores second."
MOTION: The lines build on "domain", "Ce", "grade" and "screens".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Recap. Dependencies point toward the problem domain. Instability is Ce over Ca plus Ce, and it is a measure, not a grade. Read it for arrows that point toward less stable modules. And apply a hard constraint as a screen before you score, because a weighted sum lets strengths buy back a failure.
TRANSITION: Dissolve.

## SEGMENT 12 [example]: Pulse Fitness worked example: one change request through the first half
### Scene 50  ·  50:18 to 51:20  ·  62 sec  ·  ~149 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard shows a single sticky note from Renee Okafor: "Elite members on the waitlist go first when a spot opens." Beside it, nine stage labels wait in a column, from social context at the top to design strategy at the bottom.
MOTION: The sticky note lands on "Renee Okafor"; the nine labels appear on "nine stages"; a thread draws from the note down the column on "follow the change".
AVATAR: Picture-in-picture bottom-right, as the narrator of a case.
CAPTION NOTES: Spell "Renee Okafor". Say "F R zero three".
NARRATION: Let us finish with the best proof that the first half hangs together. We push one change request through every stage. The sponsor, Renee Okafor, asks that when a spot opens in a full class, Elite members on the waitlist be promoted ahead of other tiers. The case packet already lists a priority waitlist among the Elite benefits, so this is not a new idea. It is a refinement of requirement F R zero three, which says the system promotes the first waitlisted member and notifies them. The word first is doing a lot of quiet work in that sentence. Watch what happens when it gets a definition. The change will touch almost every model we have studied, and yet it will add no new use case and no new state. That surprise is worth noticing, and I want you to be able to predict it before the end.
TRANSITION: Dissolve.

### Scene 51  ·  51:20 to 52:21  ·  61 sec  ·  ~148 words
VISUAL: [chart] The first three rows of the nine-row trace table appear: social context, feasibility and methodology, requirement. The right-hand column shows the check to run.
MOTION: Row one appears on "winners and losers"; row two on "organizational lens"; row three on "singular, verifiable".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "organizational". Spell "Premium".
NARRATION: Stage one, social context. Elite members gain a faster route to a seat. Premium and Basic members on the same waitlist lose some chances. Name the winners and losers, and mitigate the heaviest loss, for example by publishing the rule at sign-up so it is not a surprise. Stage two, feasibility and methodology. It is a small change with low cost and low technical risk, handled inside the adaptive booking workstream. All three lenses still apply, and the organizational one matters most, because Premium members vote with their feet. Stage three, the requirement itself. F R zero three must now say what first means. Elite members before others, and within a tier, the earliest to join. Check that it is singular, verifiable and free of design. Keep the identifier, rewrite the statement, and update the traceability matrix so that every downstream item still points at the right text.
TRANSITION: Cut.

### Scene 52  ·  52:21 to 53:23  ·  62 sec  ·  ~150 words
VISUAL: [side-by-side] Left: the Join Waitlist use case with its extend arrow unchanged and a new description line. Right: the class model fragment, Membership with tier and Booking with createdAt, an empty slot labelled "position" crossed out and replaced with an operation.
MOTION: The extend arrow stays on "unchanged"; the position slot is crossed out on "derived"; the operation appears on "an operation computes it".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "createdAt" as created at. Say "tier".
NARRATION: Stage four, the use case. Join Waitlist and the promotion steps gain a rule. The diagram is unchanged. Join Waitlist still extends Book a Class at class is full. An extend arrow is not a place for ordering rules, so you update the description text, not the arrows. Stage five, the class model. Membership already has a tier, and Booking already has a creation time. Together they are enough to compute the order. So do not add a position attribute. A stored position is a derived value, and it would drift the first time somebody cancels. Let an operation compute the order when it is needed. Notice how this connects two lectures. The rule you learned in week six, compute derived values instead of storing them, is exactly what protects this change. If a teammate proposes a stored waitlist position, you already know which defect from the catalogue it is.
TRANSITION: Dissolve.

### Scene 53  ·  53:23 to 54:28  ·  64 sec  ·  ~155 words
VISUAL: [flow-animation] A short sequence diagram: BookingService sends nextWaitlisted to ClassSession, which replies with a booking. A balancing arrow points from the message to the ClassSession class box, which gains an operation. Then the Waitlisted to Confirmed transition with its guard.
MOTION: The message draws on "nextWaitlisted"; the class box gains the operation on "balancing"; the guard label glows on "exactly one".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "balancing". Say "nextWaitlisted" as next waitlisted.
NARRATION: Stage six, activity and sequence. The promotion flow gains an action that chooses the next waitlisted booking, and a message from the booking service to the class session asking for it. Now the balancing check. Whichever class receives that message must own the operation, so ClassSession gains it in the class model. Every message is a claim, and the class diagram must back it up. Stage seven, the state machine. No new states, no new transitions. The guard next in line, on the move from Waitlisted to Confirmed, now depends on the ordering rule. When a spot opens, every waitlisted booking receives the event, but exactly one has a true guard, so the guards stay exclusive across bookings. The state machine did not change shape. Only the meaning of one guard became precise. That is the usual story of a good change, and it is why guards deserve more attention than their small size suggests.
TRANSITION: Cut.

### Scene 54  ·  54:28 to 55:25  ·  58 sec  ·  ~140 words
VISUAL: [diagram-build] The package diagram: Booking now depends on Membership for the tier, and Membership already depends on Booking for the freeze check, a two-headed pair of dashed arrows flashing as a cycle. Then a one-way arrow with a membership-frozen event replaces it.
MOTION: The new arrow draws on "Booking now reads Membership"; the cycle flashes on "depend on each other"; the event replaces the arrow on "one-way dependency".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "cycle". Say "problem domain".
NARRATION: Stage eight, design. The ordering rule belongs in the problem domain, not in a screen or a database query. Now check dependency direction. Booking reads Membership for the tier. But Membership already consults bookings when a freeze is requested. So two packages may now depend on each other, a cycle, and a cycle means a change in either one can force a change in the other. Break it with a one-way dependency, for example a membership-frozen event that Booking listens for, instead of Membership calling Booking. Stage nine, design strategy. If the platform is bought, it must support tier-based waitlist order. That requirement does not go into a weighted score as a nice-to-have. It goes into the scripted vendor demonstration, as a screen. A vendor who cannot show the Elite priority waitlist working fails that screen, however attractive its price.
TRANSITION: Dissolve.

### Scene 55  ·  55:25 to 56:22  ·  56 sec  ·  ~136 words
VISUAL: [slide] The completed nine-row table with the right-hand column highlighted, and the concept map thread shown beneath with the sentence "One new sentence reached nine places".
MOTION: The right-hand column highlights on "specific check"; the thread underlines on "one new sentence".
AVATAR: Picture-in-picture bottom-right, satisfied.
CAPTION NOTES: None.
NARRATION: Read down the right-hand column and you will see the thread from the concept map in action. One new sentence in a requirement reached the use-case text, the class model, two behavior diagrams, a state machine guard, the layer assignment and the sourcing decision. And each reach had a specific check. Singular and verifiable. Compute, do not store. Balance the message against the class. Keep guards exclusive. Check the dependency direction. Put the hard requirement in a screen. A student who can run those checks on a change request has exactly the skill the midterm is trying to measure, whichever form the question takes. Questions will be dressed differently. A diagram might be shown, or a scenario described. But underneath, the question is almost always one of these checks. Name the check, and the answer follows.
TRANSITION: Dissolve.

## SEGMENT 13 [mistakes]: Common mistakes and traps
### Scene 56  ·  56:22 to 57:25  ·  63 sec  ·  ~152 words
VISUAL: [side-by-side] Left: a diagram with arrows labelled with wrong directions: include from the wrong end, diamond at the part, triangle at the subclass. Right: the same diagram corrected. Below, a reminder card: "Read every end aloud".
MOTION: The wrong marks flash on "wrong end"; the corrections appear on "include from the base", "diamond at the whole" and "triangle at the superclass".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: Say "multiplicity".
NARRATION: Let us close with the traps. First, reading a diagram's symbols from the wrong end. The include arrow runs from the base. The extend arrow runs from the extension. Diamonds sit at the whole's end, and the triangle sits at the superclass end. Multiplicity counts the objects next to the number for one object at the other end. Read every end aloud before you judge a diagram. Second, answering a choose-and-justify question with a claim and no cost. For a methodology, a feasibility call or a sourcing decision, name the evidence from the scenario, then say what the choice gives up, and how you would reduce that loss. A grader reads the cost sentence as proof that you understood the trade-off. Third, letting a score or a payback figure hide its weakness. A payback number is only as good as the one assumption that drives it, so name it and stress it.
TRANSITION: Push.

### Scene 57  ·  57:25 to 58:27  ·  62 sec  ·  ~151 words
VISUAL: [side-by-side] Left: a matrix with a deadline row given a weight, crossed out and replaced by a gate. Right: a state machine with an event bouncing off a state labelled "discarded" and another waiting in a pool labelled "deferred".
MOTION: The deadline row becomes a gate on "pass or fail"; the bounce and the pool appear on "discarded" and "deferred".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "compensatory". Say "ambiguous machine".
NARRATION: Fourth, treating a hard constraint as one more criterion. A weighted sum is compensatory, so a strong score elsewhere can hide a failure that cannot be offset. Constraints are gates. Fifth, choosing a diagram by topic instead of by question, and mishandling events. A question about statuses is a state machine question even when the word booking appears. And an event with no enabled transition is discarded, which is different from a deferred event waiting in the pool. Deferral parks an event. It never triggers anything on its own. Sixth, guards that can both be true at a boundary value make a machine ambiguous. Test the boundary. Seventh, writing a diamond or a triangle with no reason. Even when the symbol is defensible, the sentence that names the whole and the fate of the parts is where the credit is. Eighth, answering a feasibility question with a verdict and no assumption.
TRANSITION: Dissolve.

### Scene 58  ·  58:27 to 59:25  ·  58 sec  ·  ~141 words
VISUAL: [chart] A module graph with two arrows highlighted. A card reads "Ce counts what I depend on. Ca counts what depends on me." A study timeline below shows three short sessions on separate days, labelled recall, problems, cross-links.
MOTION: The Ce and Ca labels appear on "outgoing" and "incoming"; the study sessions appear one at a time on "separate days".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Ce" and "Ca" as C, E and C, A. Say "undefined".
NARRATION: Ninth, reading instability as a grade, or counting it backwards. Ce counts what a module depends on, the outgoing arrows. Ca counts what depends on the module, the incoming arrows. A value of one is not bad, and a value of zero is not good. The warning is a dependency pointing toward a less stable module. When both counts are zero, the ratio is undefined, so say that instead of writing zero. One last trap is about preparation, not content. Cramming the night before feels productive, because the notes look familiar. Familiar is not the same as recalled. Spread your recall, your cold problems and your cross-links over separate days, and use the which-diagram widget until you can explain every answer without a hint. You are not trying to remember pages. You are trying to become fast at naming the question.
TRANSITION: Dissolve.

## SEGMENT 14 [summary]: Summary and what comes next
### Scene 59  ·  59:25 to 60:30  ·  64 sec  ·  ~155 words
VISUAL: [slide] A summary card with six lines: one storyline, choose and justify, feasibility with an assumption, requirements and diagrams repaired, state machine traced, design numbers and screens.
MOTION: Lines build one at a time on "storyline", "justify", "assumption", "repaired", "traced" and "screens".
AVATAR: Full-screen presenter, steady and encouraging.
CAPTION NOTES: Spell "traceability".
NARRATION: Let us pull it together. The first half of the course is one connected storyline. A technology in its social context, a decision to build and a way to work, an account of the required behavior, models of what the system does, knows and how it acts, and the first steps of design. Each stage answers a question and produces an artifact, and traceability links the artifacts in both directions. The worked problems showed the recurring moves. Choose a method from named factors and state its cost. Judge feasibility on three lenses and name the assumption that drives payback. Classify requirements by verb and demand numbers from quality words. Repair use-case diagrams by checking actors, boundary and arrow direction, and class diagrams by reading multiplicity both ways. Choose a diagram by its question, trace events, and keep guards exclusive. In design, read dependency direction, compute instability, and apply hard constraints as screens before any score.
TRANSITION: Dissolve.

### Scene 60  ·  60:30 to 61:27  ·  57 sec  ·  ~138 words
VISUAL: [slide] Preview card for Lecture 9B, "Midterm exam session", showing a page icon labelled "exam page" and a calendar badge reading "Midterm, week nine".
MOTION: The page icon slides in on "exam page"; the calendar badge appears on "week".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Say "lecture nine B". Say the midterm week as a spoken number.
NARRATION: Next is lecture nine B, the midterm exam session. There is no lecture video for it. It is an information page that gives the format, the allowed materials and the link to the exam, so read it before the day, and do not rely on anything you heard from someone else. The midterm covers weeks one to eight and takes place in week [[plan:midterm_week_word]]. Between now and then, redo the worked problems from this lecture with the solutions covered, and practice the which-diagram widget until the reasons come out of your mouth without hints. After the exam, the course moves on to class and method design, where the layers from week eight get filled in with specifications, patterns and contracts. Good luck, and remember the habit that connects everything today. Name the question first, then pick the tool.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Midterm review: Weeks 1 to 8", Week 9 Lecture A
- The concept map: eight boxes, each with the question it answers (what is a system, should we build it, how do we work, what must it do, who does what, what does it know, how does it act, how is it built), and the traceability band
- Table of stages with the artifact each produces and the typical exam move
- Problem 1 factor table: clarity, risk, schedule pressure, team size, user availability, documentation duty, for the payroll export and the find-a-class screen, with the claim, evidence, cost, mitigation template
- Problem 2 feasibility table: one-time cost, gross monthly benefit, running cost, payback rule, with the banner "illustrative assumptions", and the payback bars at sixteen and thirty months
- Six requirement statements with classification and repair, the technique-to-situation table, and the traceability matrix with a gap, an orphan and a compound requirement
- The flawed use-case diagram with five badges, and the include and extend decision card
- The flawed class diagram with five badges, and the four-step reading routine
- The Booking state machine trace table, the discarded-events note and the overlapping-guards number line
- The seven-module instability table with Ce, Ca and I, and the weighted matrix with the hard-constraint screen and the offline row
- The nine-row change-request trace table
- Pause cards: classify and repair three statements; freeze guards and a discarded event

## ASSETS NEEDED
- Export the diagrams from the site: w09a-concept-map.svg, w09a-flawed-use-case.svg, w09a-flawed-class.svg, w09a-which-diagram.svg, w09a-booking-trace.svg and w09a-instability-graph.svg
- Screen-record the which-diagram widget: answer an activity question correctly, answer a state machine question wrongly to show the reasoning panel, press Hint, and finish with the end screen listing mix-ups
- Build the running Pulse Fitness whiteboard: the TOE columns, the overlapping guard ranges, the change request sticky note and the nine-stage trace column
- Chart builds for the payback bars, the weighted matrix with the offline row, the traceability matrix and the instability table
- Animated flows for the token tracing the Booking machine, the join and merge traps, and the package cycle being broken by an event
- B-roll or illustrations: a steering group around a table, a front-desk tablet scanning a phone code, an equipment binder, a student with flashcards the night before an exam

## CHAPTER LIST
- 00:00 Cold open: Three messages from the sponsor
- 01:10 What you will be able to do
- 02:14 The concept map of Weeks 1 to 8
- 09:23 Worked problems: choosing a methodology and judging feasibility
- 16:49 Classifying requirements and following them through
- 22:37 Pause and try: classify and repair three statements
- 25:37 Worked problem: fixing a flawed use-case diagram
- 30:21 Worked problem: reading and fixing a class diagram
- 34:59 Which diagram, and tracing a state machine
- 40:41 Pause and try: a Membership freeze with two guards
- 44:18 Design: layers, instability and the strategy matrix
- 50:18 Pulse Fitness worked example: one change request through the first half
- 56:22 Common mistakes and traps
- 59:25 Summary and what comes next

