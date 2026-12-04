# Week 03 · Lecture A script: SDLC context: planning, project initiation, feasibility and the business case

STATUS: gap-filled, review needed
WORDS: 7877
RUNTIME: 57:59

## SEGMENT 1 [cold-open]: One email, eight months

### Scene 1  ·  00:00 to 01:13  ·  73 sec  ·  ~177 words
VISUAL: [slide] Title card "Planning, feasibility and the business case", then a mock email banner from ClassSpot reading "Small-business tier ends in 8 months" over a Pulse Fitness studio photo placeholder.
MOTION: Title builds in on "Pulse Fitness"; the email banner slides in on "eight months"; a large question mark appears on "What should we do".
AVATAR: Full-screen presenter at the start, warm and direct, then picture-in-picture bottom-right once the email banner appears.
CAPTION NOTES: Spell "Pulse Fitness" and "ClassSpot" exactly. Expand "systems development life cycle" on first use. Spell "Renee Okafor".
NARRATION: It is a Monday morning at Pulse Fitness, and Renee Okafor, the owner, has just read a message from ClassSpot. The booking app that all four studios depend on will stop supporting small businesses in eight months. Nobody on her team chose that date, and nobody can move it. Renee turns to you, the systems analyst, and asks a deceptively simple question. What should we do? Notice what she did not ask for. She did not ask for a database design or a screen layout. She asked for a decision. Before anyone writes a single requirement, someone has to work out whether to do nothing, patch the problem, or commit to a full new system, and how much money and trust each choice will consume. That work is called planning, and it is the first phase of the systems development life cycle. Over the next hour you will learn how a vague pressure becomes a system request, how three feasibility lenses test it, and how a business case and a charter turn it into an authorized project.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do

### Scene 2  ·  01:13 to 02:06  ·  53 sec  ·  ~128 words
VISUAL: [slide] Five numbered objectives appear one at a time beside a small Assignment 1 badge.
MOTION: Each objective builds in on its first verb: "Describe", "Complete", "Assess", "Compute", "Write"; the Assignment 1 badge pulses on "Week Four".
AVATAR: Picture-in-picture bottom-right, calm and encouraging.
CAPTION NOTES: Expand "return on investment" on first use. Write "Assignment 1" as "Assignment One" in captions.
NARRATION: By the end of this lecture you should be able to do five things. Describe the two steps of the planning phase and what each one produces. Complete a system request, and explain how an approval committee screens projects. Assess technical, economic and organizational feasibility using evidence that is specific to Pulse Fitness. Compute a payback period and a return on investment from a simple table, and find the assumption that drives the answer. And write a business case with at least three options, including do nothing, together with charter objectives that you could actually measure. Assignment One, the feasibility analysis and project charter, is assigned this week and is due at the start of Week Four. So treat everything you hear today as direct preparation for it.
TRANSITION: Cut.

## SEGMENT 3 [content]: The planning phase: why and how

### Scene 3  ·  02:06 to 03:12  ·  66 sec  ·  ~160 words
VISUAL: [slide] A four-box ribbon of the systems development life cycle phases, planning highlighted, with the two questions "Why build it?" and "How will we build it?" beneath it.
MOTION: The ribbon draws left to right on "four phases"; the planning box lights up on "first phase"; the two questions fade in on "why" and then on "how".
AVATAR: Picture-in-picture bottom-right, explaining with open gestures.
CAPTION NOTES: Expand "SDLC" as "systems development life cycle". Four phases: planning, analysis, design, implementation.
NARRATION: Let's place planning on the map. The systems development life cycle has four phases: planning, analysis, design and implementation. Lecture three B, this week's partner to this one, tours all four in detail. Here we stay inside the first. The planning phase exists to answer two linked questions. The first is why. Is there real business value in building a system, and is that value worth pursuing now? The second is how. If the answer to the first question is yes, who will do the work, in what order, with which resources, and under whose authority? Those two questions are handled by two steps. Project initiation answers why. Project management answers how, and it only begins once the project has been approved. Think of it as a gate. A great deal of effort can go into the first step and end with a polite no, and that is a successful outcome, because the organization avoided spending on the wrong thing.
TRANSITION: Push.

### Scene 4  ·  03:12 to 04:15  ·  62 sec  ·  ~151 words
VISUAL: [diagram-build] Build the planning flow diagram w03a-planning-flow.svg: initial node, need identified, system request, committee screens, feasibility analysis, decision diamond, workplan, and the shelved branch.
MOTION: Nodes appear one by one on "trigger", "system request", "committee" and "feasibility"; the decision diamond splits on "approved"; the shelved branch draws on "deferred".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "workplan" as one word. Terms: system request, approval committee, feasibility analysis.
NARRATION: Here is the whole planning phase as one flow, drawn as a UML activity diagram. It starts with a need or opportunity being identified. The business sponsor captures it in a document called a system request, which we will dissect shortly. An approval committee screens that request and, if it looks worth studying, commissions a feasibility analysis. When the analysis comes back, there is a decision. Notice the diamond. If the answer is approved, the project passes through the gate into project management, where the workplan, the staffing and a baseline project plan are produced. If the answer is declined or deferred, the idea is shelved, or it goes back to be reworked. Both exits are legitimate outcomes. What you should not do is let a project drift past this diamond without ever making a decision, because a project that was never formally approved is a project nobody is accountable for.
TRANSITION: Cut.

### Scene 5  ·  04:15 to 05:26  ·  72 sec  ·  ~173 words
VISUAL: [side-by-side] Four cards titled Forced event, Operational pain, Opportunity and Risk, each with a one-line example; the three that apply to Pulse Fitness are highlighted with the case facts.
MOTION: Cards flip in on "forced event", "operational pain" and "opportunity"; the Pulse badges stamp onto three cards on "three at once".
AVATAR: Picture-in-picture bottom-right, brisk.
CAPTION NOTES: Numbers: eight months, one hundred fifty complaints, twelve percent, Northside.
NARRATION: Where do projects come from? They almost never arrive as a tidy proposal. They arrive as pressure, and the pressure usually has one of four faces. A forced event comes from outside, like a vendor retiring a product or a rule taking effect. Operational pain is a recurring problem that staff already complain about. An opportunity is a chance to grow or to do something competitors cannot. And a risk trigger is the chance that something goes wrong, such as a security gap. Pulse Fitness is unusual because it has three of these at the same time. ClassSpot ending its small-business tier is the forced event. The front desk absorbing an estimated one hundred fifty or more booking complaints a month, with about twelve percent of booked seats going unused, is the operational pain. And the planned Northside studio, which cannot launch on today's patchwork of tools, is the opportunity. When pressures stack up like that, the analyst's job is to keep them distinct, because each one implies a different kind of answer.
TRANSITION: Cut.

### Scene 6  ·  05:26 to 06:29  ·  62 sec  ·  ~150 words
VISUAL: [whiteboard] Running Pulse Fitness planning board begins: a box labeled "Analyst" between "Owner and studio managers" on the left and "Technology options" on the right, with arrows both ways.
MOTION: The analyst box draws in on "translator"; the left arrows label on "revenue, retention and risk"; the right arrows label on "components and effort"; a ranges bar appears on "ranges".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Keep "systems analyst" consistent. The whiteboard is the running Pulse Fitness planning board used through the lecture.
NARRATION: So where does the analyst fit? During planning, the analyst is mainly a translator. Executives speak in revenue, retention and risk. Developers speak in components and effort. If nobody translates, the owner hears jargon and the developers hear a complaint. The analyst takes a vague pressure, like booking is a mess, and turns it into a specific, quantified proposal that both sides can judge. In a large company, the business analyst, the systems analyst and the project manager might be three different people. At Pulse you will wear all of those hats, and you report to the owner. Two warnings about this phase. First, it is rough on purpose. Nobody has gathered requirements yet, so every estimate is a range, and the goal is a decision good enough to authorize the next step, not a perfect forecast. Second, later phases will refine your numbers, so write your assumptions down now.
TRANSITION: Cut.

### Scene 7  ·  06:29 to 06:52  ·  24 sec  ·  ~57 words
ROLE: recap
VISUAL: [slide] Three-line recap card: Why and how; Gate; Translator.
MOTION: Lines appear on "why", "gate" and "translator".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None beyond standard terms.
NARRATION: To recap. Planning answers why and how, through initiation and then project management. The approval decision is a real gate, and no is an acceptable result. Pressures arrive as forced events, pain, opportunities or risks, and Pulse has three at once. In planning, the analyst translates between business pressure and technology, using ranges instead of false precision.
TRANSITION: Dissolve.

## SEGMENT 4 [content]: Project initiation and the system request

### Scene 8  ·  06:52 to 07:57  ·  65 sec  ·  ~156 words
VISUAL: [slide] The five elements of a system request listed as a column: sponsor, business need, business requirements, business value, special issues or constraints, with a "one to two pages" tag.
MOTION: Elements stack in on "sponsor", "need", "requirements", "value" and "constraints"; the page-length tag stamps on "one or two pages".
AVATAR: Picture-in-picture bottom-right, clear and measured.
CAPTION NOTES: Terms: system request, project sponsor, business need, business requirements, business value.
NARRATION: Project initiation begins by writing the idea down in a system request. The request is deliberately short, one or two pages, because the people who read it are busy and will not read twenty. It has five elements. The project sponsor is the business person who asks for the system and is accountable for the value it delivers. A sponsor is not the analyst and not the vendor. The business need is the problem or opportunity that justifies attention. The business requirements are what the system must do, described in business terms. The business value is the benefit the organization expects, split into what can be measured in dollars and what cannot. And special issues or constraints are anything reviewers should know right now, such as a hard deadline or a regulation. Each element answers a question the committee will ask anyway, so a request that answers them up front saves everyone a round of emails.
TRANSITION: Cut.

### Scene 9  ·  07:57 to 08:57  ·  60 sec  ·  ~145 words
VISUAL: [whiteboard] On the running Pulse Fitness board, a system request card is filled in row by row with the Pulse values.
MOTION: Rows write in on "Renee Okafor", "one hundred fifty complaints", "waitlists", "retention" and "three hundred ten thousand dollars"; a margin note underlines "constraints" on "does not move".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Numbers: eight months, one hundred fifty, twelve percent, three hundred ten thousand dollars. Spell "PBMS" as the Pulse Booking and Membership System on first use.
NARRATION: Let's fill one in for the Pulse Booking and Membership System, which we will call PBMS. The sponsor is Renee Okafor, owner and general manager. The business need has numbers in it: ClassSpot ends its small-business tier in eight months, booking errors and the lack of a real waitlist drive about one hundred fifty complaints a month, and roughly twelve percent of booked seats are no-shows. The business requirements stay at a high altitude: membership management, class booking with real waitlists, front-desk check-in, equipment tracking and cross-studio reporting. The business value splits in two. Tangible: members who stay instead of leaving, and seats that get refilled. Intangible: goodwill from staff and members, and the freedom to open Northside. Special issues: a deadline that does not move, a one-time budget ceiling of three hundred ten thousand dollars, and no disruption to bookings that members already hold.
TRANSITION: Cut.

### Scene 10  ·  08:57 to 09:49  ·  53 sec  ·  ~127 words
VISUAL: [slide] Two flawed requests shown side by side as callouts, "Improve booking" and a wall of screen mockups, with the Pulse request between them marked "right altitude".
MOTION: The two flawed callouts shake on "too vague" and "too detailed"; the Pulse request slides in and glows on "right altitude".
AVATAR: Picture-in-picture bottom-right, a slight smile.
CAPTION NOTES: Terms: approval committee, steering group, requirements.
NARRATION: Notice how little detail the requirements carry. Detailed requirements come from techniques you will study in Week Four: interviews, joint sessions, observation and more. A system request that already specifies screens and database tables has gone too far, because nothing has been investigated yet. But a request that says only, improve booking, has not gone far enough, because nobody can judge it. The right altitude is capabilities. Once written, the request goes to an approval committee. This is the group with authority over which projects the organization pursues. It reads the request, decides whether it deserves a feasibility study, and later decides whether to approve, defer or decline the project. At Pulse, the steering group, which is the owner plus the four studio managers, plays that role.
TRANSITION: Cut.

### Scene 11  ·  09:49 to 10:50  ·  61 sec  ·  ~147 words
VISUAL: [side-by-side] Left panel lists five selection criteria, strategic alignment, value, urgency and obligation, risk and capacity. Right panel contrasts "must-do" and "should-do" projects with the ClassSpot sunset and a loyalty program as examples.
MOTION: Criteria highlight one at a time on "strategic alignment", "urgency" and "capacity"; the right panel divides on "must-do" and "should-do".
AVATAR: Picture-in-picture bottom-right, explaining.
CAPTION NOTES: Terms: project selection, strategic alignment, must-do, should-do.
NARRATION: Now the harder question. Organizations always have more good ideas than capacity, so something has to choose. That is project selection. Committees tend to weigh the same families of criteria. Strategic alignment: does this advance where the company is heading, for example growth to a fifth studio? Value: how large are the benefits compared with the cost? Urgency and obligation: is there a deadline or a duty that makes this mandatory? Risk: how likely is failure, and how costly? And capacity: do we have the people and the money to do this now, alongside everything else? Out of those criteria comes a useful distinction. A must-do project has a forcing reason, like the ClassSpot sunset. A should-do project is discretionary, like a loyalty rewards program, which the Pulse case explicitly leaves out. Be careful, though. A must-do forces a response. It does not force a particular solution.
TRANSITION: Cut.

### Scene 12  ·  10:50 to 11:47  ·  57 sec  ·  ~137 words
VISUAL: [slide] A small weighted-scoring table with three candidate projects and four criteria, weights row at the top locked with a padlock icon before the scores are revealed.
MOTION: Weights row fills in first on "weights"; the padlock closes on "before"; the score cells then populate on "scores".
AVATAR: Picture-in-picture bottom-right, serious.
CAPTION NOTES: Term: weighted scoring.
NARRATION: One common selection technique is weighted scoring. You rate each candidate against each criterion, multiply by a weight that says how much the criterion matters, and add up. It is simple, and it forces the committee to say out loud what it values. Its weakness is that the weights are opinions. If the committee sees the scores first, the weights quietly drift toward whatever justifies the project somebody already wanted. So the discipline is to agree on the weights before anyone sees a score. You will feel exactly why in the interactive scorecard later in this lecture, where moving one weight can flip the winner. Notice what the technique does and does not do. It structures a conversation. It does not remove judgment, and it should never be presented as if a decimal place made it objective.
TRANSITION: Cut.

### Scene 13  ·  11:47 to 12:49  ·  62 sec  ·  ~150 words
VISUAL: [side-by-side] Left panel shows an instructor's wearable-sync request as a one-page draft with a checklist of screening questions; right panel shows four possible outcomes: approve, defer, return for rework, decline.
MOTION: Checklist items tick on "sponsor", "evidence" and "portfolio"; the outcome tiles light on "defer" and "return for rework".
AVATAR: Picture-in-picture bottom-right, storytelling.
CAPTION NOTES: Terms: approval committee, screening. Spell "wearable".
NARRATION: Let's watch a request go through screening. Suppose an instructor writes a one-page request: add wearable-device sync, so members see heart-rate data after a class. The steering group asks four plain questions. Is there a sponsor who will own the value? The instructor is enthusiastic, but not accountable for budget. Is the need supported by evidence, or by an impression? No count of members asking is attached. Does it fit the portfolio, or does it collide with a must-do? PBMS already consumes the whole ceiling and the whole timeline. And does it duplicate something? Wellness tracking is excluded from PBMS, so no. Committees usually have four outcomes available: approve, defer, return for rework, or decline. Here the sensible outcome is return for rework or defer until booking is live. Neither is an insult to the instructor. A clear outcome with reasons teaches people how to write the next request better.
TRANSITION: Cut.

### Scene 14  ·  12:49 to 13:10  ·  22 sec  ·  ~52 words
ROLE: recap
VISUAL: [slide] Recap card: Five elements; Right altitude; Criteria; Weights first.
MOTION: Lines appear on "five elements", "altitude", "must-do" and "weights".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None beyond standard terms.
NARRATION: To recap. A system request has five elements and stays at the level of capabilities. The approval committee screens, commissions studies and decides. Selection weighs alignment, value, urgency, risk and capacity. A must-do forces a response, not a solution. And weights are opinions, so agree on them before you see the scores.
TRANSITION: Dissolve.

## SEGMENT 5 [pause]: Pause and try: must-do or should-do

### Scene 15  ·  13:10 to 15:12  ·  122 sec  ·  ~52 words  ·  includes 100 sec silent pause
VISUAL: [pause-card] A countdown card with the question text and a Pulse Fitness logo placeholder.
MOTION: The countdown ring drains over the pause; the question text holds still on "Pause the video".
AVATAR: Voice-only over visuals, friendly.
CAPTION NOTES: Spell "loyalty rewards program".
PAUSE: 100
QUESTION: Renee has one budget and two requests: replace booking before ClassSpot ends, and add a loyalty rewards program. Classify each as must-do or should-do, name two selection criteria that separate them, and say what the must-do request still needs before money is approved.
REVEAL: Replacing booking is a must-do, driven by a forced event and a hard deadline. The loyalty program is a should-do, discretionary and outside the PBMS scope. Urgency and obligation, plus strategic alignment, separate them. The must-do still needs a business case that compares options, including do nothing and a stopgap, because a forced response is not a forced solution.
NARRATION: Pause the video and try this. Renee has one budget and two requests in front of her. Decide which is a must-do and which is a should-do, name two criteria that separate them, and say what the must-do still needs before anyone approves money. Take your time and write your answer down.
TRANSITION: Cut.

### Scene 16  ·  15:12 to 16:14  ·  62 sec  ·  ~149 words
VISUAL: [slide] The question card returns with the answers stamped on: must-do, should-do, two criteria, and "business case still required".
MOTION: Stamps land on "must-do", "should-do" and "business case".
AVATAR: Picture-in-picture bottom-right, nodding.
CAPTION NOTES: Terms: must-do, should-do, business case.
NARRATION: Here is the reasoning. Replacing booking is a must-do. A forced event, the vendor sunset, creates a deadline that does not move, and the Pulse studios cannot operate bookings without a system. The loyalty program is a should-do. Nobody is forced to build it, it is discretionary, and the case lists it as out of scope for now. The two criteria that separate them most clearly are urgency and obligation, and strategic alignment, although value, risk and capacity all matter too. Now the part many people miss. Calling booking a must-do does not tell you what to buy. Pulse could do nothing and accept the cliff, patch the problem with a stopgap, or commit to the full program. A forced response still needs a justified solution, and that justification is a business case. We will build one, but first we need to learn the three lenses it rests on.
TRANSITION: Cut.

## SEGMENT 6 [content]: Feasibility analysis and technical feasibility

### Scene 17  ·  16:14 to 17:14  ·  61 sec  ·  ~147 words
VISUAL: [diagram-build] Build w03a-feasibility-lenses.svg: a candidate option enters a fork into technical, economic and organizational feasibility, then a join and a decision.
MOTION: The fork bar draws on "three questions"; each lens box lights up on "can we", "should we" and "will they"; the decision diamond appears on "fatal gap".
AVATAR: Picture-in-picture bottom-right, building the argument step by step.
CAPTION NOTES: Terms: feasibility analysis, technical, economic, organizational feasibility. Diagram is a UML activity diagram with a fork and join.
NARRATION: Feasibility analysis asks three different questions about a candidate, and the candidate must pass all three. Technical feasibility asks, can we build or acquire it? Economic feasibility asks, should we, given the money? Organizational feasibility asks, will the people affected actually use it? This diagram shows them running in parallel, with a fork at the left and a join at the right. The parallel shape is on purpose. The three lenses fail independently. A system can be easy to build, profitable on paper, and still ignored by the staff it was built for. Or it can be loved by users and impossible to deliver by the deadline. After the join, the decision is not an average. If any one lens has a fatal gap, the option goes back to be rescoped or rejected. A strong score on one lens cannot buy back a fatal gap on another.
TRANSITION: Cut.

### Scene 18  ·  17:14 to 18:15  ·  60 sec  ·  ~146 words
VISUAL: [slide] Four risk factors on technical feasibility as quadrants: familiarity with the application, familiarity with the technology, project size, compatibility.
MOTION: Quadrants fill in on "application", "technology", "size" and "compatibility"; a small dial for risk level swings on "risk".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Terms: technical feasibility, compatibility. Expand "API" later in scene 18.
NARRATION: Let's take technical feasibility first. It is not a yes or no question about whether the technology exists. For almost any business system, it exists. The real question is whether this team, with this schedule, can deliver this system. Four risk factors shape the answer. First, familiarity with the application: does the team understand the business area? An analyst new to multi-studio fitness will not see at once why waitlist rules should differ by membership tier. Second, familiarity with the technology: has the team used the platform before? New technology adds learning time and hidden defects. Third, project size: more people, more months and more departments raise coordination work faster than they raise output. Fourth, compatibility: how well must the new system fit the old data, the other systems and the network? A project is riskier when it scores poorly on several of these at once.
TRANSITION: Cut.

### Scene 19  ·  18:15 to 19:12  ·  57 sec  ·  ~138 words
VISUAL: [side-by-side] Four rows mapping each risk factor to the Pulse Fitness facts with a low, medium or high risk marker.
MOTION: Rows build on "application familiarity", "technology familiarity", "size" and "compatibility"; the gateway row flashes on "payment gateway".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand "API" as application programming interface. Spell "Wi-Fi" with a hyphen.
NARRATION: Now apply the four factors to PBMS. Application familiarity is moderate. The case gives rich detail, and you can observe the front desk directly. Technology familiarity is the open question, because the choice among building, buying or outsourcing is deliberately postponed until Week Nine, and the payment gateway, which PBMS must talk to through an application programming interface, is assumed usable but unproven. That is a real risk. Size is moderate: four studios, five capabilities and about twenty front-desk associates. Compatibility is demanding. Membership, booking and equipment data live in three disconnected tools, and the studios' Wi-Fi was never designed to carry a business-critical system. Add the deadline and you get a fifth consideration, timeline realism. Eight months is tight, but not obviously impossible if the design strategy is settled promptly. Overall: moderate risk, concentrated in two places.
TRANSITION: Cut.

### Scene 20  ·  19:12 to 20:12  ·  60 sec  ·  ~145 words
VISUAL: [whiteboard] On the running board, two technical reads are written side by side: a weak one "It could be risky" crossed out, and a strong one naming the risk, the evidence and the response.
MOTION: The weak sentence strikes through on "could be risky"; the strong sentence writes in on "first month" and "Month Four".
AVATAR: Picture-in-picture bottom-right, emphatic.
CAPTION NOTES: Numbers: Month Four. Spell "build-or-buy".
NARRATION: What does a good technical read sound like? Not a verdict. A good read names the risk, cites evidence, and proposes a response. Compare two sentences. The weak one says, the technology could be risky. It gives the reader nothing to check and nothing to do. The strong one says, moderate risk, concentrated in the payment gateway integration and the open build-or-buy decision. Reduce it by testing the gateway interface in the first month and settling the acquisition decision by Month Four. You can disagree with the strong sentence, and that is the point. It is specific enough to be wrong, and specific enough to be acted on. This habit will matter in Assignment One, where each of your three lens paragraphs has to be specific to Pulse. A paragraph that could be pasted into any company's report is a paragraph that will lose points.
TRANSITION: Cut.

### Scene 21  ·  20:12 to 21:18  ·  66 sec  ·  ~159 words
VISUAL: [slide] Four evidence-gathering moves as icons: skills inventory, vendor reference calls, early interface test, data sample check.
MOTION: Icons appear on "inventory", "reference customers", "test" and "sample"; a check mark lands on each as it is described.
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Terms: reference customer, data quality. Expand "ClassSpot export" only as spoken.
NARRATION: How do you gather evidence for a technical read before any design exists? With four practical moves. First, inventory skills: list what the team can already do and what has to be hired, contracted or learned, phase by phase. Second, if packaged products are candidates, ask vendors for reference customers of a similar size, preferably multi-site businesses, and ask what went wrong in their rollouts, not only what went right. Third, test the riskiest interface early with a small experiment. If the payment gateway provider offers a test environment, spend a few days pushing sample transactions through it before the schedule depends on the answer. Fourth, look at real data. Pull a sample of the ClassSpot records and check for duplicates, missing fields and inconsistent names, because that quality shapes the thirty thousand dollar migration line. An analyst who has done these four things can write a technical read with evidence behind it. One who has not is guessing.
TRANSITION: Cut.

### Scene 22  ·  21:18 to 21:40  ·  23 sec  ·  ~55 words
ROLE: recap
VISUAL: [slide] Recap card: Three questions; Fails independently; Four risk factors; Risk plus response.
MOTION: Lines appear on "three questions", "independently", "four" and "response".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None beyond standard terms.
NARRATION: To recap. Feasibility asks can we, should we and will they. The lenses fail independently, so a fatal gap in one is not rescued by strength in another. Technical risk comes from application, technology, size and compatibility. And a good technical read ends with a specific risk and a specific response, never a vague worry.
TRANSITION: Dissolve.

## SEGMENT 7 [content]: Economic feasibility and cost-benefit analysis

### Scene 23  ·  21:40 to 22:41  ·  60 sec  ·  ~146 words
VISUAL: [slide] Four steps in a row: list costs, list benefits, put them on one timeline, compute a measure. Costs split into two columns, one-time and recurring.
MOTION: Steps arrive on "list the costs", "list the benefits", "common timeline" and "measure"; the cost column splits on "development" and "operational".
AVATAR: Picture-in-picture bottom-right, steady pace.
CAPTION NOTES: Terms: cost-benefit analysis, development costs, operational costs.
NARRATION: Economic feasibility asks whether the benefits justify the costs. The tool is a cost-benefit analysis, and it moves in four steps. List the costs. List the benefits. Put both on a common timeline. Then compute a measure that decision makers recognize. Costs come in two groups. Development costs happen once: analysis and design effort, the build or the license, moving the data, hardware, testing, training and project management. Operational costs recur: hosting, subscriptions, support and upgrades. Beginners often stop at the first group, because it gets the budget conversation. But a system that is cheap to build and expensive to run can fail the economic lens two years after launch, when the monthly bill keeps arriving and nobody budgeted for it. The Pulse case helps here by keeping hosting and subscriptions on a separate operating line, outside the one-time ceiling. Keep that line in your analysis.
TRANSITION: Cut.

### Scene 24  ·  22:41 to 23:52  ·  71 sec  ·  ~172 words
VISUAL: [chart] A horizontal stacked bar of the one-time cost picture from the case: fifty-five thousand analysis and design, one hundred forty thousand build or license, thirty thousand migration, eighteen thousand hardware, twenty-five thousand testing, twenty thousand training, twenty-two thousand project management and contingency, summing to three hundred ten thousand.
MOTION: Bar segments grow in on "analysis and design", "build or license", "migration" and "training"; the total label lands on "three hundred ten thousand".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Numbers to show exactly: $55,000, $140,000, $30,000, $18,000, $25,000, $20,000, $22,000, $310,000.
NARRATION: Here is the one-time cost picture from the case packet. Analysis and design effort is fifty-five thousand dollars. The core build or license is one hundred forty thousand, and it is the biggest bar because the build-buy-outsource decision is still open. Data migration is thirty thousand. Front-desk tablets and kiosks for the four studios are eighteen thousand. Testing and quality assurance is twenty-five thousand. Training and change management is twenty thousand. And project management plus contingency is twenty-two thousand. Add them up and you land on about three hundred ten thousand dollars, which is exactly the budget ceiling. Two observations. First, the build line is not the whole story. More than half the money, about one hundred seventy thousand dollars, is spent on everything other than the core build or license: moving data, equipment, testing, project management and getting people ready. Second, the total sits right at the ceiling, so there is no slack. Any overrun has to come from somewhere, and that is a risk the charter will need to name.
TRANSITION: Cut.

### Scene 25  ·  23:52 to 24:57  ·  65 sec  ·  ~156 words
VISUAL: [side-by-side] Two columns, Tangible benefits with dollar figures possible and Intangible benefits listed without prices, each with Pulse examples.
MOTION: Left column items build on "dues from members who stay", "refilled seats" and "front-desk hours"; right column items build on "goodwill", "confidence" and "Northside".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Terms: tangible benefit, intangible benefit, retention.
NARRATION: Now the benefits, which are harder. A tangible benefit is one you can put a dollar figure on. For Pulse, there are three main candidates. Dues from members who stay instead of leaving, because booking stopped failing them. Class seats refilled by a working waitlist, so a cancellation becomes a filled place instead of an empty one. And front-desk hours no longer spent re-entering the same member in two systems or handling complaints. An intangible benefit is real but hard to price: instructor confidence, member goodwill, a better reputation, and the freedom to open Northside on schedule. The discipline is simple. Price what you honestly can, show how you priced it, and list the rest as unquantified. Do not inflate the tangible numbers to make up for the intangibles you cannot count. If a benefit matters, say so in words. A feasibility report that reads like a sales brochure will not survive its first skeptical reader.
TRANSITION: Cut.

### Scene 26  ·  24:57 to 26:03  ·  67 sec  ·  ~161 words
VISUAL: [slide] Three measure cards: Payback period, Return on investment with its formula, Net present value with a small discounting example showing one hundred dollars in a year worth about ninety-two dollars and fifty-nine cents today at eight percent.
MOTION: Cards flip in on "payback", "return on investment" and "net present value"; the discount arrow draws on "time value of money".
AVATAR: Picture-in-picture bottom-right, careful with the numbers.
CAPTION NOTES: Expand "ROI" as return on investment and "NPV" as net present value on first use. The eight percent discount rate is illustrative.
NARRATION: Three measures turn a cost-benefit table into a decision. The payback period is the month when cumulative net benefits first cover the money invested. It is simple and intuitive, but it ignores what happens afterward. Return on investment, or ROI, is total benefits minus total costs, divided by total costs, over a stated horizon. Net present value, or NPV, adds up future net benefits after discounting each one for the time value of money, then subtracts the initial cost. A dollar next year is worth less than a dollar today. At an illustrative discount rate of eight percent, one hundred dollars received in a year is worth about ninety-two dollars and fifty-nine cents today. At the planning stage, a payback view is usually enough, and heavier financial modeling belongs to a finance course. But you should recognize all three terms, because the steering group may use them. Whichever measure you use, state the horizon, and state when the benefit clock starts.
TRANSITION: Cut.

### Scene 27  ·  26:03 to 27:08  ·  65 sec  ·  ~156 words
VISUAL: [chart] Show w03a-payback-chart.svg: a base-case line from minus three hundred ten thousand crossing zero near sixteen months, and a weak-case dashed line crossing near thirty months, with an illustrative note.
MOTION: The base line draws on "nineteen thousand", the crossing dot lands on "sixteen months"; the dashed line draws on "sixty percent" and its dot lands on "thirty months".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say clearly that every benefit figure is illustrative; only the three hundred ten thousand cost is from the case packet. Numbers: $22,310, $3,000, $19,310.
NARRATION: Let's run the numbers, with a big warning. The case packet gives costs, but it gives no benefit estimates, so every benefit figure here is an assumption invented for this exercise. Suppose keeping one hundred fifty members who would otherwise leave is worth about fourteen thousand dollars a month in dues. Refilled seats add roughly four thousand, and saved desk time about four thousand. Gross benefit is about twenty-two thousand three hundred dollars a month. Subtract three thousand a month for hosting and you net about nineteen thousand three hundred. Divide the three hundred ten thousand investment by that, and payback is about sixteen months after go-live. Now the part that matters. About sixty-four percent of that benefit comes from one assumption, members kept. If only sixty percent of the benefits arrive, payback stretches to about thirty months. The honest conclusion is not a payback number. It is a statement of which assumption carries the case.
TRANSITION: Cut.

### Scene 28  ·  27:08 to 28:11  ·  63 sec  ·  ~152 words
VISUAL: [slide] A "where costs and benefits hide" slide with two lists: hidden costs (unbilled staff time, parallel running, training hours) and benefit traps (double counting, untraceable benefits, early start dates).
MOTION: Hidden-cost items build on "unbilled staff time", "parallel running" and "training hours"; benefit traps flag on "double counting" and "start date".
AVATAR: Picture-in-picture bottom-right, cautionary.
CAPTION NOTES: Terms: parallel running, double counting, contingency.
NARRATION: Cost-benefit tables fail in predictable places, so look there first. Costs hide in existing staff time that nobody invoices, such as managers sitting in workshops. They hide in training hours, because roughly thirty-five instructors and twenty front-desk associates have to learn a new tool, and their time has a price even when it is not on a bill. They hide in parallel running, because a phased conversion means two systems operate side by side for a while. Benefits fail differently. The classic trap is double counting: if you count a retained member as dues and also count that same member's refilled seat, you have counted one benefit twice. Another trap is a benefit nobody could ever measure, which turns a table into a wish list. And a third is the start date. Benefits begin at go-live, not at kickoff. Use ranges, not single numbers, and keep contingency visible instead of burying it.
TRANSITION: Cut.

### Scene 29  ·  28:11 to 28:31  ·  20 sec  ·  ~49 words
ROLE: recap
VISUAL: [slide] Recap card: Costs both kinds; Price what you can; Payback, ROI, NPV; Name the assumption.
MOTION: Lines appear on "both kinds", "price", "payback" and "assumption".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None beyond standard terms.
NARRATION: To recap. Count development and operational costs. Price tangible benefits honestly and describe intangible ones in words. Payback, return on investment and net present value are three ways to summarize a cost-benefit table. And the most valuable output is the biggest assumption, shown with what happens if it fails.
TRANSITION: Dissolve.

## SEGMENT 8 [pause]: Pause and try: the payback arithmetic

### Scene 30  ·  28:31 to 30:51  ·  140 sec  ·  ~49 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] Countdown card showing the figures: one-time cost three hundred ten thousand dollars, gross benefit twenty-two thousand three hundred ten dollars a month, hosting three thousand dollars a month.
MOTION: The countdown ring drains over the pause; the figures hold on screen on "Pause the video".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Numbers: $310,000, $22,310, $3,000. Remind viewers these are illustrative figures.
PAUSE: 120
QUESTION: Using one-time cost of $310,000, gross benefit of $22,310 a month and hosting of $3,000 a month, compute the payback period in months. Then recompute it if only 60% of the gross benefit arrives and hosting stays at $3,000.
REVEAL: Base case: $22,310 minus $3,000 is $19,310 net a month, and $310,000 divided by $19,310 is about 16 months. Weak case: 60% of $22,310 is $13,386, minus $3,000 is $10,386 net a month, and $310,000 divided by $10,386 is about 30 months (29.8).
NARRATION: Pause the video and try this. Using the illustrative figures on screen, compute the payback period in months. Then recompute it for the case where only sixty percent of the gross benefit arrives, while hosting stays the same. Work through it on paper before you let the video continue.
TRANSITION: Cut.

### Scene 31  ·  30:51 to 31:52  ·  60 sec  ·  ~146 words
VISUAL: [whiteboard] On the running board, the two calculations are written line by line, with hosting highlighted as a cost that does not shrink when benefits do.
MOTION: Numbers write in on "nineteen thousand three hundred ten", "sixteen" and "ten thousand three hundred eighty-six"; the hosting line is circled on "does not shrink".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Numbers: $19,310, $13,386, $10,386, 16.1, 29.8.
NARRATION: Let's check the arithmetic. In the base case, twenty-two thousand three hundred ten minus three thousand gives net benefits of nineteen thousand three hundred ten dollars a month. Three hundred ten thousand divided by that is sixteen point one months. In the weak case, sixty percent of twenty-two thousand three hundred ten is thirteen thousand three hundred eighty-six. Subtract the same three thousand for hosting and you net ten thousand three hundred eighty-six. Three hundred ten thousand divided by that is twenty-nine point eight months. Look at what happened. Benefits fell by forty percent, but payback nearly doubled. Why? Because hosting does not shrink when benefits disappoint. It is a fixed drag, and it takes a bigger share of a smaller number. That is why operational costs matter in the analysis, and why a good business case shows the weak case, not just the hopeful one.
TRANSITION: Cut.

## SEGMENT 9 [content]: Organizational feasibility

### Scene 32  ·  31:52 to 32:49  ·  58 sec  ·  ~139 words
VISUAL: [slide] A split image: a polished new system on one side, a front desk using a paper binder on the other, captioned "Installed, paid for, bypassed".
MOTION: The two panels slide together on "installed"; the caption stamps on "bypassed"; a sponsor and champion definition appears on "sponsor" and "champion".
AVATAR: Picture-in-picture bottom-right, serious.
CAPTION NOTES: Terms: organizational feasibility, project sponsor, champion.
NARRATION: The third lens is organizational feasibility, and it is the one most often underweighted. The reason is plain. Its evidence is conversation and observation, not a spreadsheet, so it feels softer. But a system that passes the other two lenses and fails this one gets installed, paid for and quietly bypassed. The first question is sponsorship. Is there a senior person who wants the project, will defend its budget when things get hard, and will stay visible after kickoff? It helps to separate two roles. The sponsor holds the authority and the money. A champion is an influential supporter who argues for the project among peers. Pulse has a sponsor in Renee Okafor. The risk is not her commitment today. It is whether she stays engaged in month five, when the work is tedious and the excitement is gone.
TRANSITION: Cut.

### Scene 33  ·  32:49 to 33:47  ·  58 sec  ·  ~140 words
VISUAL: [whiteboard] Stakeholder grid on the running board with interest on one axis and influence on the other; Pulse stakeholders are placed one by one.
MOTION: Dots drop on "instructors", "front-desk associates", "studio managers" and "members"; an arrow marks the instructors dot on "informal power".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Numbers: thirty-five instructors, twenty front-desk associates, nine thousand members. Terms: stakeholder map.
NARRATION: The second question is stakeholder acceptance: who gains, who loses, and who can slow things down? A stakeholder map plots interest against influence, so let's place the Pulse groups. The studio managers want cross-studio visibility, so they are likely allies, and they have real authority. Front-desk associates, about twenty of them, have very high interest and little formal power, but they turn over often, so the system's learnability is a requirement, not a nicety. Members, about nine thousand, have no formal power at all, but they vote with their memberships. And the roughly thirty-five instructors are the interesting case. Most are part-time, and several built personal followings on ClassSpot. Their formal power is low, but their informal power over member loyalty is large. A map drawn from the org chart would miss that. A map drawn from conversations will not.
TRANSITION: Cut.

### Scene 34  ·  33:47 to 34:50  ·  63 sec  ·  ~152 words
VISUAL: [slide] A three-column slide: strategic alignment, fit with culture, capacity for change, each with a Pulse sentence; a small TOE triangle labeled technology, organization, environment in the corner.
MOTION: Columns build on "strategic alignment", "culture" and "capacity for change"; the triangle's organization corner glows on "Week Two".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand "TOE" as technology, organization, environment. Cite Tornatzky and Fleischer, 1990.
NARRATION: Next, strategic alignment. Does the project fit where the organization is going? Replacing three disconnected tools with one system supports a fifth studio and a sixth, so alignment is strong. Then fit with culture and capacity for change. Pulse is a company where instructors are loyal to the brand but skeptical of corporate software, and where the front desk is staffed by students who need to learn the tool fast. Those are facts about the organization, not the technology. If you remember the technology, organization and environment framework from Week Two, by Tornatzky and Fleischer, this is its organization branch at work: structure, culture, size and slack resources shape whether an innovation is adopted. How do you assess all this honestly? Talk to the people. Watch what they do today. Ask what they will do if the new tool slows them down, because that behavior, the workaround, is the real adoption test.
TRANSITION: Cut.

### Scene 35  ·  34:50 to 35:52  ·  62 sec  ·  ~149 words
VISUAL: [flow-animation] A small loop animates: a slow check-in screen leads to a paper note, then to missing data, then to lost trust, then back to another paper note; a break in the loop is added labeled "training, early involvement, phased rollout".
MOTION: The loop advances one node per beat on "slow check-in", "paper note", "missing data" and "lost trust"; the break draws on "phased".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Numbers: twenty thousand dollars. Terms: change management, phased conversion.
NARRATION: Here is how organizational failure actually looks. Imagine the new check-in screen takes four extra seconds on a Saturday morning, with a line at the desk. The associate scribbles the name on paper to keep the line moving, intending to enter it later. Later never comes. Now the attendance data has holes, the studio manager stops trusting the reports, and instructors conclude the new system is worse than ClassSpot. Nothing technical broke. The loop fed itself. How do you break it? You respond in the plan. Involve instructors and front-desk staff early, so the design reflects their reality. Protect the training and change-management line, which the case sizes at twenty thousand dollars. And convert studio by studio instead of in a single flip, which the case also requires so that nobody loses an existing booking. An organizational read should end with responses like these, tied to a specific group.
TRANSITION: Cut.

### Scene 36  ·  35:52 to 36:51  ·  59 sec  ·  ~143 words
VISUAL: [chart] A small dashboard mock-up with four adoption indicators for Pulse: share of check-ins through the console, share of bookings made by members themselves, training completion, complaints per month.
MOTION: Indicator tiles fill on "check-ins", "bookings", "training" and "complaints"; a threshold line draws on "first week".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Numbers: about one hundred eighty check-ins per weekday per studio. Terms: leading indicator, adoption.
NARRATION: One more habit makes this lens far more useful. Decide now what adoption evidence you will accept later. Organizational feasibility is a prediction, and predictions should come with a way to check them. Choose a few indicators that move quickly. What share of check-ins goes through the console instead of a paper note? A studio handles about one hundred eighty check-ins on a weekday, so you can see the answer within days. What share of bookings do members make themselves instead of asking the desk? How many associates have completed training before their studio goes live? And are complaints falling toward the target? These are leading indicators. They tell you in week one whether the prediction is holding, when there is still time to fix the training or the screen. Writing them into the charter turns a soft worry into a measurable commitment.
TRANSITION: Cut.

### Scene 37  ·  36:51 to 37:13  ·  22 sec  ·  ~53 words
ROLE: recap
VISUAL: [slide] Recap card: Sponsor and champion; Interest and influence; Alignment and culture; Break the bypass loop.
MOTION: Lines appear on "sponsor", "influence", "culture" and "bypass".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None beyond standard terms.
NARRATION: To recap. Organizational feasibility asks whether people will use the system. Check sponsorship, map stakeholders by interest and influence, and look for informal power, like the instructors. Test alignment, culture and capacity for change by listening and watching. And answer the risk in the plan with early involvement, training and a phased rollout.
TRANSITION: Dissolve.

## SEGMENT 10 [content]: The business case: comparing real options

### Scene 38  ·  37:13 to 38:15  ·  62 sec  ·  ~150 words
VISUAL: [slide] The five parts of a business case as a numbered list: quantified problem, options including do-nothing, feasibility read on each, recommendation, assumptions and constraints; each part carries a small "failure mode" tag.
MOTION: Parts arrive on "quantified problem", "options", "feasibility read", "recommendation" and "assumptions"; failure tags flip on "adjectives" and "baseline".
AVATAR: Picture-in-picture bottom-right, summarizing.
CAPTION NOTES: Terms: business case, do-nothing, baseline.
NARRATION: Now we pull the three lenses into a single argument. A business case has five parts. First, a quantified problem or opportunity. Second, the options considered, always including do nothing. Third, a feasibility read on each surviving option. Fourth, a recommendation with its rationale. And fifth, the assumptions and constraints behind it all. Each part has a typical failure. A problem statement made of adjectives instead of numbers invites argument and gets no traction. An option list that leaves out do nothing hides the baseline, so nobody can see what is being rejected. A set of options that differ only in price is not really a set of options. And a recommendation without a named assumption pretends to a certainty that nobody has. If you check your own business case against these five parts and their failure modes, you will catch most of the problems a skeptical committee would find.
TRANSITION: Cut.

### Scene 39  ·  38:15 to 39:14  ·  59 sec  ·  ~143 words
VISUAL: [side-by-side] Three option columns for Pulse: Do nothing, Stopgap booking swap, Full PBMS, each with a rough cost, a one-line read on each lens, and a verdict tag.
MOTION: Columns slide in on "do nothing", "stopgap" and "full PBMS"; cost labels land on "twenty to thirty thousand" and "three hundred ten thousand".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Numbers: $20,000 to $30,000, $310,000. The stopgap range is an assumption within the case.
NARRATION: Here are the three options for Pulse. Do nothing costs about zero now. Technically it is trivial, economically it looks free, and organizationally it collapses the moment ClassSpot switches off, because front desk, instructors and members have no way to book. Scoring that badly in front of the steering group, with reasons, is part of the argument. The stopgap migrates only booking to another off-the-shelf consumer app, for roughly twenty to thirty thousand dollars plus subscription fees. It is technically easy and disruption is low, but it fixes neither equipment visibility nor the three-tool problem, and Pulse will likely need to replace it as the chain grows. The cost is deferred, not avoided. The full PBMS program costs about three hundred ten thousand dollars one time, addresses all four problems, and carries real technical and organizational risk that the plan has to manage.
TRANSITION: Cut.

### Scene 40  ·  39:14 to 40:18  ·  64 sec  ·  ~154 words
VISUAL: [screen-recording] Screen recording of the feasibility-scorecard widget, first tab: four criteria, three options, weight sliders, a preset menu, the screening checkbox and the bar chart of weighted scores.
MOTION: The cursor moves the weight sliders on "weights"; the preset menu opens on "technical-first"; the screening checkbox ticks on "score of one".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Name the widget "feasibility scorecard". Terms: weighted score, screening rule.
NARRATION: Now let's put the options into the feasibility scorecard on the lecture page. Each option is scored from one to five on three lenses, plus a fourth criterion, fit with the problems. That fourth one is a project selection consideration, not a fourth feasibility lens. With equal weights, the full program leads, the stopgap follows, and do nothing is last. Now change the preset to technical-first. The stopgap wins, and even do nothing climbs above the full program. Switch to problem-fit-first and the full program wins by a wide margin. Same scores, different weights, different winner. Then tick the screening rule, which eliminates any option that scores a one on any criterion. Do nothing drops out, because it scores a one on organizational feasibility and on fit. The lesson is that the weights are a decision. Make that decision openly, before looking at the scores, and show the committee how fragile your recommendation is.
TRANSITION: Cut.

### Scene 41  ·  40:18 to 41:20  ·  62 sec  ·  ~150 words
VISUAL: [screen-recording] Screen recording of the widget's second tab, the business case model: seven sliders, the cumulative cash chart, and the payback result line, with the illustrative warning banner visible.
MOTION: The retention slider drags on "members kept"; the chart line pivots on "payback"; the benefits-arrive slider drops on "sixty percent".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Name the tab "business case model". Remind viewers that benefit figures are illustrative.
NARRATION: Switch to the second tab, the business case model. Notice the banner first. The cost, the no-show rate and the member count come from the case packet. Dues, the value of a refilled seat and the desk labor rate are assumptions made up for the exercise. Start at the defaults and read the result line: payback about sixteen months after go-live. Now drag members kept down toward fifty and watch the curve flatten. Drag the share of benefits that arrive to sixty percent and payback jumps toward thirty months. Add a twenty percent cost overrun and see what a squeezed budget does. The result line also reminds you what share of the roughly nine thousand members your retention assumption represents, so you can judge whether it is believable. Use this tab to find the assumption you would be most nervous about, because that is the one your recommendation must name.
TRANSITION: Cut.

### Scene 42  ·  41:20 to 41:40  ·  20 sec  ·  ~48 words
ROLE: recap
VISUAL: [slide] Recap card: Five parts; Do nothing is the baseline; Weights are a decision; One named assumption.
MOTION: Lines appear on "five parts", "baseline", "weights" and "assumption".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None beyond standard terms.
NARRATION: To recap. A business case has five parts, and each has a failure mode to avoid. Do nothing is the baseline every option is justified against. Weights are a decision, so make them before the scores. And the recommendation must name the one assumption it depends on most.
TRANSITION: Dissolve.

## SEGMENT 11 [content]: The project charter, assumptions and constraints

### Scene 43  ·  41:40 to 42:39  ·  59 sec  ·  ~143 words
VISUAL: [slide] A one-page charter outline with eight labeled blocks: purpose, objectives, scope, risks, timeline and budget, stakeholders, project lead and authority, signature. A ruler beside it reads "one to three pages".
MOTION: Blocks fill in on "purpose", "objectives", "scope" and "authority"; the ruler slides in on "one to three pages"; a no-entry icon covers diagram thumbnails on "no use-case diagrams".
AVATAR: Picture-in-picture bottom-right, clear.
CAPTION NOTES: Terms: project charter, sponsor signature, altitude. The charter comes from project management practice.
NARRATION: Once the committee accepts a recommendation, the project needs formal authorization. That is the job of the project charter. It is short, usually one to three pages, and it is written at a high altitude. It states the purpose and justification, tied to the business case. It lists measurable objectives and success criteria. It describes the high-level scope, including what is excluded. It names the main risks, a summary timeline and budget, the key stakeholders, the project lead and that lead's authority, and it carries the sponsor's signature. What it does not contain is just as important. No use-case diagrams, no class diagrams, no detailed schedule. Those are the products of Weeks Four through Twelve, and putting them in a charter means you are modeling before anyone has agreed that the project exists. The charter authorizes, directs and limits. It does not design.
TRANSITION: Cut.

### Scene 44  ·  42:39 to 43:42  ·  64 sec  ·  ~154 words
VISUAL: [side-by-side] Left column shows vague objectives such as "Reduce booking complaints" and "Launch on time"; right column shows rewritten versions with baseline, target and deadline highlighted in three colors.
MOTION: The vague lines fade on "wish"; the rewritten lines build on "baseline", "target" and "deadline"; the highlights appear on "one hundred fifty" and "under forty".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Numbers: one hundred fifty, forty, ninety days, Month Eight. Terms: measurable, time-bound.
NARRATION: Most charters go soft at the objectives. An objective is useful only if someone could tell, on a particular date, whether it was met. Reduce booking complaints is a wish. Compare it with this: reduce booking-related complaints from about one hundred fifty a month to under forty a month within ninety days of each studio's go-live. That sentence has a baseline, a target and a deadline. Anyone can check it. Likewise, launch before the deadline becomes: all four studios live on PBMS booking by Month Eight, the ClassSpot sunset date. For Assignment One you need at least four objectives like this, touching the hard deadline, the budget, a booking-experience measure and equipment visibility. Try this test on each one you write. Ask, what number would I look at, on what date, to decide if this succeeded? If you cannot answer, rewrite it. Notice that the case packet already gives you most of the baselines.
TRANSITION: Cut.

### Scene 45  ·  43:42 to 44:45  ·  62 sec  ·  ~150 words
VISUAL: [slide] Two-column slide, Constraints and Assumptions, each with Pulse examples; a small arrow from each assumption points to a "risk register" box.
MOTION: Constraint items stamp in on "deadline", "ceiling" and "active bookings"; assumption items fade in on "payment gateway" and "turnover"; arrows draw on "candidate risk".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Terms: constraint, assumption. Numbers: eight months, three hundred ten thousand dollars.
NARRATION: Charters also separate constraints from assumptions, and students mix them up all the time. A constraint is a hard limit that holds unless someone with authority formally changes it. For Pulse, three of them: bookings must be live at all studios before the ClassSpot tier ends in eight months, one-time spending is held to three hundred ten thousand dollars, and active bookings must not be disrupted at go-live. An assumption is something you treat as true for planning that might turn out false. The payment gateway has a usable interface. Front-desk turnover does not spike during rollout. Studio Wi-Fi is good enough for check-in. Here is the useful habit. Every assumption is a candidate risk. If you write an assumption in a form that you can check later, then when it fails you have already told the sponsor it might. That is far better than discovering it in month six.
TRANSITION: Cut.

### Scene 46  ·  44:45 to 45:43  ·  59 sec  ·  ~142 words
VISUAL: [whiteboard] On the running Pulse board, a scope paragraph is written, an exclusion list is added, and a small decision table shows who approves what.
MOTION: The scope paragraph writes in on "membership management"; the exclusion list builds on "payment processing", "marketing site", "loyalty" and "franchise"; the decision table fills on "project lead" and "steering group".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Terms: scope, exclusions, governance, steering group.
NARRATION: Two more charter pieces. Scope, at charter altitude, is a paragraph and an exclusion list, not a diagram. For Pulse: PBMS covers membership management, class scheduling and booking with waitlists, front-desk check-in, equipment tracking and cross-studio reporting, including the planned fifth studio. Out of scope: payment processing itself, a public marketing website, a loyalty program, franchise support, and nutrition tracking. Exclusions protect you, because in month four someone will ask for one of them, and you will be able to point to what was agreed. The second piece is governance, which just means answering in advance who decides what. A reasonable pattern is that the project lead approves changes with no schedule or budget impact, while anything touching the deadline, the three hundred ten thousand dollar ceiling, or scope across studios goes to the steering group. A signature block makes it real.
TRANSITION: Cut.

### Scene 47  ·  45:43 to 46:42  ·  58 sec  ·  ~141 words
VISUAL: [timeline] A phase-level timeline from Month One to Month Eight with six milestones marked: feasibility approved, requirements signed off, design strategy decided, architecture and design approved, construction complete, all studios converted. A side panel maps lecture sections to Assignment 1 parts.
MOTION: Milestones drop onto the timeline on "feasibility approved", "design strategy" and "all studios converted"; the side panel lines connect on "Part A" and "Part B".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Terms: baseline project plan, milestone. Show target months only as indicative; the case timeline is indicative, not a schedule.
NARRATION: What does the analyst contribute to the baseline plan? Not a full schedule. That is a project-management artifact. You contribute planning inputs: a phase-level timeline tied to the life cycle, the skills needed in each phase, the top risks to the schedule, and the milestones a steering group will actually track. For Pulse, those milestones are feasibility approved, requirements signed off, design strategy decided, architecture and design approved, construction complete, and each studio converted, all before Month Eight. Notice how one risk dominates: if the build-or-buy decision slips past Month Four, architecture and construction get squeezed against a fixed deadline. Finally, here is how today maps to Assignment One. Part A uses initiation, the three feasibility lenses and the business case. Part B uses the charter ideas from this segment. Build on the case packet, and label any assumption you add.
TRANSITION: Cut.

### Scene 48  ·  46:42 to 47:05  ·  23 sec  ·  ~56 words
ROLE: recap
VISUAL: [slide] Recap card: Charter authorizes; Measurable means checkable; Constraint versus assumption; Who decides what.
MOTION: Lines appear on "authorizes", "checkable", "assumption" and "decides".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None beyond standard terms.
NARRATION: To recap. The charter authorizes a project at a high altitude and leaves modeling for later. A measurable objective has a baseline, a target and a deadline. Constraints are hard limits, and assumptions are beliefs that could be wrong, so treat them as candidate risks. And state who decides what before the first change request arrives.
TRANSITION: Dissolve.

## SEGMENT 12 [example]: Pulse Fitness worked example: the business case on one page

### Scene 49  ·  47:05 to 48:03  ·  58 sec  ·  ~140 words
VISUAL: [whiteboard] Running Pulse board reaches its final stage: a quantified problem statement is written beside the case-packet data points, each tagged with its source in the packet.
MOTION: Data points write in on "eight months", "one hundred fifty", "twelve percent" and "equipment"; a cost-of-inaction arrow draws on "cost of inaction".
AVATAR: Picture-in-picture bottom-right, working through the board.
CAPTION NOTES: Numbers: eight months, one hundred fifty, twelve percent, thirty-five equipment items per studio. Terms: cost of inaction.
NARRATION: Let's assemble a compact business case for the steering group, from start to finish, and watch the reasoning at each step. Start with the problem, quantified. ClassSpot's small-business tier ends in eight months. Today, booking problems generate about one hundred fifty or more complaints a month. About twelve percent of booked seats are no-shows, partly because there is no reliable cancellation and waitlist flow. Equipment condition lives in paper binders, so corporate cannot see what is broken, and members sometimes find broken equipment before staff do. Three tools, which are ClassSpot, FitBill and paper, do not talk to each other. And Northside cannot launch on this patchwork. Now the cost of inaction. If Pulse does nothing, booking stops at Month Eight. That is not a gradual decline. It is a cliff, and it lands on all four studios at once.
TRANSITION: Cut.

### Scene 50  ·  48:03 to 49:02  ·  59 sec  ·  ~142 words
VISUAL: [side-by-side] Option columns for do nothing and the stopgap with each lens read as a short sentence and a verdict tag; the full PBMS column is covered by a card reading "next".
MOTION: Do-nothing cells fill on "technically trivial"; stopgap cells fill on "little integration" and "deferred"; verdict tags stamp on "reject" and "fallback".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Numbers: $20,000 to $30,000. Terms: stopgap, fallback.
NARRATION: Option one, do nothing. Cost near zero today. Technical feasibility is trivial, because there is nothing to build. Economic feasibility looks free but ignores the cliff. Organizational feasibility fails the moment ClassSpot switches off, because nobody can book. Verdict: reject, with that reasoning on the page so the committee sees what it is declining. Option two, the stopgap. Migrate only booking to another off-the-shelf consumer app, for roughly twenty to thirty thousand dollars plus subscription fees. Technical feasibility is high because little integration is needed. Economically it is cheap now, but it leaves equipment visibility and the three-tool problem untouched, and the chain will probably outgrow it, so the cost is deferred rather than avoided. Organizationally it is low disruption, yet front-desk staff still juggle several tools. Verdict: feasible, but it does not solve the real problem. Keep it as a fallback.
TRANSITION: Cut.

### Scene 51  ·  49:02 to 49:59  ·  57 sec  ·  ~138 words
VISUAL: [side-by-side] The full PBMS column is revealed with the three lens reads and a risk marker per lens; beside it a list of mitigations tied to each risk.
MOTION: The column slides in on "full PBMS"; risk markers pulse on "gateway", "payback" and "instructors"; mitigations connect on "phased rollout".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Numbers: three hundred ten thousand dollars, Month Four, twenty thousand dollars. Terms: phased conversion.
NARRATION: Option three, the full PBMS program at about three hundred ten thousand dollars one time, plus hosting. Technically, there is real but manageable risk, concentrated in the payment gateway integration and the open build-or-buy decision. The mitigation is to test the gateway interface early and settle the acquisition choice by Month Four. Economically, payback looks plausible in our illustrative model, but it depends on benefits the case does not quantify. Organizationally, the risk is real. Instructors are attached to ClassSpot, and front-desk turnover makes training a constant cost. The mitigation is a protected change-management line, which the case sizes at twenty thousand dollars, plus a phased studio-by-studio conversion so no existing booking is lost. Notice that every risk in this paragraph has a response attached. That is what makes it a feasibility read instead of a worry list.
TRANSITION: Cut.

### Scene 52  ·  49:59 to 50:55  ·  56 sec  ·  ~136 words
VISUAL: [chart] The w03a-payback-chart.svg returns with a callout comparing the sixteen-month and thirty-month break-even points, and a bar showing the share of benefit that comes from retained members.
MOTION: Lines redraw on "sixteen months" and "thirty months"; a pie wedge grows on "sixty-four percent"; a flag lands on "illustrative".
AVATAR: Voice-only over visuals.
CAPTION NOTES: State again that benefit figures are illustrative. Numbers: sixteen months, thirty months, sixty-four percent.
NARRATION: Now the economics, with its caveat. Using our illustrative assumptions, payback is about sixteen months after go-live. Over thirty-six months, the net is about three hundred eighty-five thousand dollars, which is a return of about ninety-two percent on total costs of four hundred eighteen thousand. Measured from kickoff, with eight months of building, that puts break-even around month twenty-four. Those figures are illustrations. The thing to carry into the steering meeting is the sensitivity. About sixty-four percent of the benefit rests on members kept. If only sixty percent of benefits arrive, payback moves to about thirty months from go-live. So the economic read does not say, this will pay back in sixteen months. It says, this pays back in a reasonable time if retention improves as estimated, and here is how we will find out early.
TRANSITION: Cut.

### Scene 53  ·  50:55 to 51:52  ·  58 sec  ·  ~139 words
VISUAL: [slide] A recommendation card: "Approve full PBMS with phased conversion", a key-assumption callout, and a fallback trigger "Build-or-buy not decided by Month Four".
MOTION: The recommendation stamps on "approve"; the assumption callout appears on "key assumption"; the trigger card slides in on "fallback trigger".
AVATAR: Picture-in-picture bottom-right, decisive.
CAPTION NOTES: Terms: key assumption, fallback trigger.
NARRATION: Now the recommendation. Approve the full PBMS program, with a phased studio-by-studio conversion. The reasoning is short. The stopgap is a deferred cost, not an avoided one, and do nothing ends bookings at Month Eight. The key assumption goes right on the page: the retention and no-show benefits arrive roughly as estimated. Because that assumption carries so much weight, the steering group should track two measures from the first studio's go-live, the complaint count and the no-show rate. Then add one more sentence that most business cases lack, a fallback trigger. If the build-or-buy decision has not been made by Month Four, the steering group reconsiders the stopgap for booking only. A recommendation with a named assumption and a trigger is not weaker for admitting what could go wrong. It is the only kind a careful committee will trust.
TRANSITION: Cut.

### Scene 54  ·  51:52 to 52:54  ·  62 sec  ·  ~150 words
VISUAL: [avatar-only] Presenter full screen, with a two-column overlay appearing at the end: "Generic" and "Pulse-specific" example sentences.
MOTION: The overlay slides up on "generic"; the two sentence pairs appear on "could be risky" and "gateway".
AVATAR: Full-screen presenter, direct and candid.
CAPTION NOTES: None beyond standard terms.
NARRATION: Before we move on, let me show you what the weak version of this document sounds like, because it is the version I see most often. The weak problem statement says, booking is frustrating for members and staff. The strong one gives the eight months, the one hundred fifty complaints and the twelve percent. The weak feasibility read says, the project could be risky and may cost a lot. The strong one says, moderate technical risk in the gateway integration, reduced by an early test. The weak option list has one real option and two decoys. The strong one has do nothing, a stopgap and the full program, each fairly described. And the weak recommendation says, we should proceed. The strong one says, proceed, because of these reasons, resting on this assumption, with this trigger. If you can write the strong column for Pulse, you are ready for Assignment One.
TRANSITION: Dissolve.

## SEGMENT 13 [mistakes]: Common mistakes

### Scene 55  ·  52:54 to 53:54  ·  60 sec  ·  ~144 words
VISUAL: [slide] Two mistake cards, "One-word feasibility" and "Missing do-nothing", each with a corrected sentence.
MOTION: Cards slide in on "one verdict" and "do nothing"; corrections appear on "evidence" and "baseline".
AVATAR: Picture-in-picture bottom-right, candid.
CAPTION NOTES: Terms: feasibility analysis, do-nothing option.
NARRATION: Let's finish with the mistakes that cost points, and cost projects. The first is treating feasibility as one verdict. Writing, this will be hard, tells the reader nothing. Say which of the four technical risk factors is high, cite the evidence from the case, and propose a response. The second mistake is leaving out do nothing, or listing options that differ only in price. Leaving it out is an easy slip, and it costs real points in Assignment One. It is not decoration. It is the baseline against which every other option is justified, and it shows the committee exactly what the cost of inaction is. Genuinely different options are a stopgap, a full program and a deliberate decision to wait. Three prices for the same plan are not three options. A reader who sees them will conclude you did not look for alternatives.
TRANSITION: Cut.

### Scene 56  ·  53:54 to 54:56  ·  62 sec  ·  ~149 words
VISUAL: [slide] Two mistake cards, "Affordable is not feasible" and "Soft lens skipped", with a small calculator and a stakeholder map as icons.
MOTION: Cards slide in on "affordable" and "organizational"; the calculator icon blinks on "assumptions".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Terms: economic feasibility, organizational feasibility.
NARRATION: The third mistake is equating economic feasibility with affordability. Having the money is not the same as benefits justifying the cost. A payback number resting on unstated assumptions is a guess dressed as a result, so name the assumptions and test the weak case. The fourth mistake is underweighting organizational feasibility because it will not fit in a spreadsheet. Leaders reach for the numbers they can compute, and the people factors get a sentence at the end. But adoption failures are among the most common reasons good systems go unused. At Pulse, that means instructors and a rotating front desk. A reasonable cure is to give the organizational lens as much space on the page as the economic one, and to tie each risk to a named group and a response. If a paragraph on this lens could describe any company, rewrite it until it could only describe Pulse.
TRANSITION: Cut.

### Scene 57  ·  54:56 to 55:57  ·  61 sec  ·  ~147 words
VISUAL: [slide] A final mistake card, "Charter that models or wishes", showing a charter page overflowing with diagrams on one side and a vague objective on the other.
MOTION: The overflowing diagrams stack on "diagram"; the vague objective fades on "wish"; a checklist builds on "baseline", "target" and "deadline".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Terms: charter, measurable objective.
NARRATION: The fifth mistake comes in two flavors, both in the charter. Some students let it grow into a design document, with use cases, class models and a detailed schedule. That is the wrong altitude, and it loses credit, because the charter is a short authorization, not a model. Others write objectives that are wishes, like improve the booking experience. Fix those with the three-part test. Is there a baseline, a target and a deadline? Is there a number someone could check? Before you submit, run a quick pass. Do you have a quantified problem with at least three case-packet data points? Do you have all three lenses, specific to Pulse? Do you have do nothing plus two real alternatives? Do you have one recommendation with its key assumption, at least four measurable objectives, explicit exclusions, risks, milestones and named authority? If so, you are in good shape.
TRANSITION: Dissolve.

## SEGMENT 14 [summary]: Summary and what comes next

### Scene 58  ·  55:57 to 56:56  ·  59 sec  ·  ~143 words
VISUAL: [slide] Summary board with six lines: Planning gate, System request, Three lenses, Cost-benefit, Business case, Charter; each line lights up in sequence over the running Pulse board.
MOTION: Lines light up on "gate", "system request", "three lenses", "cost-benefit", "business case" and "charter".
AVATAR: Picture-in-picture bottom-right, warm.
CAPTION NOTES: Terms to spell: system request, feasibility, business case, charter.
NARRATION: Let's pull it together. The planning phase decides why a system is worth building and how the project will be run. Initiation turns a trigger into a system request, and an approval committee screens it against alignment, value, urgency, risk and capacity. Feasibility analysis asks three independent questions: can we build it, should we, and will they use it. Economic feasibility rests on a cost-benefit view whose best output is not the payback figure but the assumption that drives it. A business case compares genuinely different options, always including do nothing, and ends with a recommendation that names its key assumption. Then a project charter authorizes the work at a high altitude, with measurable objectives, explicit exclusions, stated assumptions and constraints, and a clear decision authority. For Pulse, that chain turns one email from ClassSpot into a decision the steering group can defend.
TRANSITION: Cut.

### Scene 59  ·  56:56 to 57:59  ·  64 sec  ·  ~154 words
VISUAL: [slide] Preview card for Lecture 3B: the four SDLC phases in a loop with five analyst role icons around it; a reminder banner for Assignment 1 due at the start of Week Four.
MOTION: The loop spins one notch per phase on "four phases"; role icons pop in on "five roles"; the banner slides in on "Week Four".
AVATAR: Full-screen presenter, upbeat.
CAPTION NOTES: Title of next lecture: Introduction to systems analysis and design, the SDLC and analyst roles.
NARRATION: Next up is Lecture three B, Introduction to systems analysis and design: the SDLC and analyst roles. Today you worked inside one phase. Next time we step back and look at the whole life cycle: what each of the four phases produces, how the deliverables hand off from one phase to the next, and who does the work. You will meet the five analyst roles, from the business analyst to the project manager, and you will examine a point that sounds odd at first. The analyst's goal is not to build a wonderful system. The goal is to deliver value to the business that pays for it. Today's planning work is the first place you will see that idea in action. Meanwhile, start Assignment One. Open the case packet, pull out your data points, and draft your problem statement. It is due at the start of Week Four. See you in the next lecture.
TRANSITION: Fade out.

## ON-SCREEN TEXT INVENTORY
- Title card: "Planning, feasibility and the business case" with the Pulse Fitness name.
- ClassSpot banner: "Small-business tier ends in 8 months".
- Objective list: five objectives and an Assignment 1 badge.
- System request five-element table with Pulse values.
- Selection criteria list: strategic alignment, value, urgency and obligation, risk, capacity.
- Pause cards for the must-do question and the payback arithmetic question, each with a countdown.
- Four technical risk factors: application, technology, size, compatibility.
- Cost bars: $55,000, $140,000, $30,000, $18,000, $25,000, $20,000, $22,000 and the $310,000 total.
- Illustrative model lines: $14,250, $4,160, $3,900, $22,310 gross, $3,000 hosting, $19,310 net, about 16 months.
- Three-option comparison: Do nothing, Stopgap, Full PBMS with verdict tags.
- Charter outline and a milestone timeline from Month 1 to Month 8.
- Closing card: Lecture 3B preview and "Assignment 1 due at the start of Week 4".

## ASSETS NEEDED
- Export diagrams from the site: w03a-planning-flow.svg, w03a-feasibility-lenses.svg and w03a-payback-chart.svg.
- Screen-record the feasibility-scorecard widget: both tabs, including the technical-first preset, the screening checkbox, the members-kept slider and the benefits-arrive slider.
- A running Pulse Fitness whiteboard graphic that grows across scenes 6, 9, 19, 28, 30, 42 and 45.
- Photo or illustration placeholders: studio front desk, an email notification banner, a paper equipment binder.
- A countdown ring animation for the two pause cards.
- A stacked bar chart of the case-packet one-time costs, built from the case packet table.

## CHAPTER LIST
- 00:00 Cold open: One email, eight months
- 01:13 What you will be able to do
- 02:06 The planning phase: why and how
- 06:52 Project initiation and the system request
- 13:10 Pause and try: must-do or should-do
- 16:14 Feasibility analysis and technical feasibility
- 21:40 Economic feasibility and cost-benefit analysis
- 28:31 Pause and try: the payback arithmetic
- 31:52 Organizational feasibility
- 37:13 The business case: comparing real options
- 41:40 The project charter, assumptions and constraints
- 47:05 Pulse Fitness worked example: the business case on one page
- 52:54 Common mistakes
- 55:57 Summary and what comes next

