# Week 04 · Lecture A script: Systems development methodologies

STATUS: deck-based
WORDS: 8312
RUNTIME: 61:19

## SEGMENT 1 [cold-open]: How are we going to build this?
### Scene 1  ·  00:00 to 01:12  ·  72 sec  ·  ~174 words
VISUAL: [slide] Title card "Systems development methodologies", then a conference table with a calendar and one circled date, and three speech bubbles that appear one at a time.
MOTION: Title builds in on "Systems development methodologies"; the circled date pulses on "eight months from now"; the three bubbles pop up on "complete plan", "rough check-in screen" and "sprints".
AVATAR: Full-screen presenter for the first sentence, then picture-in-picture bottom-right. Warm and a little wry.
CAPTION NOTES: Spell "Pulse Fitness", "Renee Okafor" and "ClassSpot" exactly. Say "three hundred ten thousand dollars".
NARRATION: It is the first Monday after kickoff at Pulse Fitness, and Renee Okafor has gathered the studio managers around a table. She slides a calendar across it with one date circled. That is the day ClassSpot shuts off its small business tier, eight months from now. The date does not move, she says, and the budget is three hundred ten thousand dollars, one time. So how exactly are we going to build this? One manager wants a complete plan written and approved before anyone touches a screen. Another wants a rough check-in screen on the front desk by Friday, so the associates can tell us what is wrong with it. A third has been reading about sprints and daily meetings and thinks that is the answer. Each of them is describing a real methodology. Each would work well on some project and fail badly on another. Today you learn the main families, what each one assumes about the world, and how a systems analyst chooses among them, with Pulse Fitness as the test case.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:12 to 02:11  ·  59 sec  ·  ~142 words
VISUAL: [slide] Five numbered objectives build in one at a time on a clean card, with a small methodology picker icon in the corner.
MOTION: Each objective builds in on its number; the picker icon pulses on "interactive picker".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Spell "Agile Manifesto", "Extreme Programming", "Scrum" and "DevOps" exactly. Expand "Unified Process" on first use.
NARRATION: By the end of this lecture you should be able to do five things. First, tell process-centered, data-centered and object-oriented decomposition apart, and explain why that choice is separate from how the work is arranged in time. Second, describe waterfall, parallel development, phased development and the two kinds of prototyping, with one strength and one weakness for each. Third, state the four values of the Agile Manifesto, summarize its twelve principles, and compare Extreme Programming, Scrum and DevOps. Fourth, describe the phases and workflows of the Unified Process, and say why real teams build custom methodologies. Fifth, justify a method for a described project by asking five questions about clarity, uncertainty, schedule, team size and users. There is an interactive picker on the lecture page that lets you practice that last skill, and you will use it again in the in-class activity.
TRANSITION: Cut.

## SEGMENT 3 [content]: Methodologies and three ways to decompose a problem
### Scene 3  ·  02:11 to 03:19  ·  69 sec  ·  ~166 words
VISUAL: [slide] Two-column card: "Systems development life cycle: the ingredients" on the left, "Methodology: the recipe" on the right, with the four phase names under the left column.
MOTION: Left column builds on "planning, analysis, design and implementation"; right column builds on "order, size and rhythm"; a recipe card icon flips in on "same ingredients".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Expand "SDLC" as "systems development life cycle" on first use. Say "life cycle" as two words.
NARRATION: In the last lecture you met the systems development life cycle, which says that every project needs planning, analysis, design and implementation. That list tells you what kinds of work have to happen. It does not tell you how a particular team will do the work. That is the job of a methodology. A methodology is a formalized, repeatable approach that says which work happens in what order, in what size of pieces, who does it, and what each step produces. Here is a helpful way to hold this. The life cycle is the list of ingredients that every meal needs. A methodology is a recipe that fixes the order, the quantities and the timing. Two recipes can use exactly the same ingredients and still give the people waiting to eat a very different experience. One serves nothing until the whole meal is ready. Another puts a small plate on the table every few minutes. As an analyst, you will be asked to choose the recipe.
TRANSITION: Dissolve.

### Scene 4  ·  03:19 to 04:22  ·  62 sec  ·  ~151 words
VISUAL: [diagram-build] The diagram w04a-three-decompositions.svg builds its first two columns: a chain of three process steps, then three data entities joined by one-to-many lines.
MOTION: The process chain draws on "check capacity, confirm or waitlist, notify"; the entity boxes appear on "Member, ClassSession and Booking"; the lines draw on "one member has many bookings".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "ClassSession" as one word with a capital S. Say "process-centered" and "data-centered" with the hyphen.
NARRATION: Methodologies differ on two separate questions. The first is how you break the problem into parts. Take the Pulse Fitness booking problem. A process-centered methodology starts from what the business does. You list the steps: check whether the class has room, confirm the booking or place the member on a waitlist, then notify the member. The system is designed as a set of procedures that turn inputs into outputs, and the stored information is something those procedures read and write. A data-centered methodology starts from what the business needs to remember. You identify Member, ClassSession and Booking, the facts kept about each, and the relationships. One member has many bookings, and one class session has many bookings. You design around that stable data model, and the processes fall out of how the data must change. Both styles are legitimate. Both also keep the data and the behavior in two separate places.
TRANSITION: Push.

### Scene 5  ·  04:22 to 05:24  ·  62 sec  ·  ~149 words
VISUAL: [diagram-build] The third column of w04a-three-decompositions.svg builds: a UML class box named Booking with two attributes and four operations, then the bottom strip appears.
MOTION: The class box slides in on "a Booking object"; the four operations highlight one by one on "confirm, waitlist, cancel and check itself in"; the bottom strip fades in on "separate choices".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "object-oriented" with the hyphen. Say "U M L" only if the class box is named; no acronym is needed here.
NARRATION: An object-oriented methodology starts from objects that keep data and behavior together. A Booking object knows its own status and which member and class session it belongs to. It also knows how to confirm itself, join a waitlist, cancel and check in. The system becomes a society of cooperating objects, and that is the style this course uses for its models. Notice what the three columns share. They describe the same studio, the same members and the same classes. They only differ in the first thing the analyst draws. That choice matters because the first model shapes everything after it. If you start with processes, the data tends to look like an afterthought. If you start with data, behavior tends to look like an afterthought. Starting with objects tries to give both equal weight. None of these three is a schedule, and that brings us to the second question.
TRANSITION: Dissolve.

### Scene 6  ·  05:24 to 06:33  ·  69 sec  ·  ~167 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard begins: a two-axis grid with "What we model first" on one axis and "How we arrange the work in time" on the other. Process, data and object sit on the first axis.
MOTION: The grid draws on "two separate questions"; the labels "predictive" and "adaptive" appear on "plan the whole project" and "plan the next slice"; a question mark lands on "what we model first".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "predictive" and "adaptive". Keep "Pulse Fitness" as two words.
NARRATION: The second question is how you arrange the work in time. Here the useful words are predictive and adaptive. A predictive approach plans the whole project up front and then carries out the plan, trusting that requirements and technology will hold still. An adaptive approach plans the next slice, builds it, watches what users do with it, and adjusts the plan. Neither word is a compliment. Predictive work is efficient when the future is knowable. Adaptive work is efficient when it is not. Textbooks sometimes line the families up by era, with structured methods tied to process thinking, rapid application development tied to data thinking, and object-oriented methods as a later wave. That is a good memory aid about history, but it is not a rule. An object-oriented team can run a rigid sequence. A process-centered team can iterate. So whenever you describe a method, say both things. What does it model first, and how does it arrange the phases? This whiteboard will grow as we go.
TRANSITION: Cut.

### Scene 7  ·  06:33 to 06:51  ·  19 sec  ·  ~45 words
VISUAL: [slide] Three-line recap card: "Methodology = recipe for the life cycle. Process, data or object first. Predictive or adaptive in time."
MOTION: Lines build on "recipe", "first" and "in time".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling "methodology".
ROLE: recap
NARRATION: Quick recap. A methodology is a recipe for carrying out the life cycle. It answers two questions. What do we model first, processes, data or objects? And do we plan everything up front, or plan the next slice and adapt? Keep those two questions separate.
TRANSITION: Dissolve.

## SEGMENT 4 [content]: Structured methodologies: waterfall and parallel development
### Scene 8  ·  06:51 to 07:53  ·  62 sec  ·  ~149 words
VISUAL: [timeline] A waterfall staircase builds across eight months: Plan, Analysis, Design, Build and test, Install. A document icon with an approval stamp sits between each pair of steps.
MOTION: Each step slides in on "planning, then analysis, then design"; the approval stamps land on "approved by the sponsors"; a locked gate icon closes behind each step on "going back is hard".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "waterfall" in lower case. Say "sponsors" not "sponsers".
NARRATION: Let's start with the oldest family, the structured methodologies. They replaced ad hoc, undisciplined development with a formal path in which each phase follows logically from the one before. The best known is waterfall. In a waterfall project the work moves from planning to analysis to design to implementation, one phase after another, like water dropping down a staircase. Each phase ends with a deliverable, often a long document, and the sponsors review and approve it before the next phase begins. Notice what that approval does. It turns the analysis into a baseline. Going back is difficult by design, because changing an approved baseline means reopening documents and collecting approvals again. That is not an accident or a flaw in the people. It is the point of the method. Waterfall is predictive through and through. It assumes you can know enough at the start to plan everything that follows.
TRANSITION: Push.

### Scene 9  ·  07:53 to 08:58  ·  65 sec  ·  ~156 words
VISUAL: [side-by-side] Left: a green card "Strengths" with two items. Right: a red card "Weaknesses" with three items. Each item is a short phrase.
MOTION: Strengths appear on "identifies requirements long before programming" and "holds them steady"; weaknesses appear on "nothing usable", "paper before software" and "discourages change".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Waterfall has two real strengths. It identifies requirements long before programming begins, and it holds them steady as the project proceeds, which makes cost and schedule much easier to estimate. When the problem is well understood, the technology is familiar and the business will not change its mind, those strengths are exactly right. The weaknesses appear when those conditions fail. Design has to be fully specified on paper before anyone sees working software, so a misunderstanding made in analysis may not surface until the build, or even the launch. Users wait a long time with nothing usable. And because change is expensive, the process quietly discourages the business from changing its mind, even when the business has legitimately learned something new. Think of it like building a house from blueprints. If the blueprints are right, you will build efficiently. If the family discovers after the walls are up that they hate the kitchen layout, everyone pays.
TRANSITION: Cut.

### Scene 10  ·  08:58 to 10:00  ·  62 sec  ·  ~151 words
VISUAL: [whiteboard] On the running Pulse whiteboard, a single eight-month bar is drawn across the top. A dot appears only at the far right, labeled "first working software for members".
MOTION: The bar stretches on "eight months"; the dot lands on "the very end"; a speech bubble from an instructor appears on "Elite priority".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Elite" with a capital E. Say "waitlist" as one word.
NARRATION: Now imagine Pulse ran all of the booking and membership project as one big waterfall over the eight months before the ClassSpot cut-off. Working software would first reach members at the very end. Suppose the analysis said that Elite members get priority on the waitlist. It sounds sensible on paper. Then in month seven, in a pilot at one studio, instructors notice that their regular attendees keep losing seats to Elite members who book late. The instructors are loyal to the brand, and some of them have personal followings, so they push back hard. Under waterfall that is a change to an approved baseline. Rework goes back through analysis and design, the documents are reapproved, and the deadline is a month away. The method did exactly what it was designed to do. The trouble is that its design assumed the rule was right in month one, and nobody could test it.
TRANSITION: Dissolve.

### Scene 11  ·  10:00 to 11:02  ·  62 sec  ·  ~149 words
VISUAL: [diagram-build] A general design box splits into three parallel tracks labeled A, B and C that run side by side, then join at an integration box near the end of the timeline.
MOTION: The general design box appears on "one general design"; the tracks fan out on "at the same time"; the integration box lands on "at the end".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "parallel development" in lower case.
NARRATION: Parallel development tries to fix the long wait. The team first produces one general design that covers the whole system. Then it divides the project into distinct subprojects and builds them at the same time, integrating the pieces at the end. The main advantage is a shorter calendar. There is also less chance that the business changes enough during the project to force rework, simply because the project finishes sooner. The weakness hides in the word distinct. Subprojects are only independent if the pieces have narrow, well understood interfaces. When they do not, each team makes its own assumptions, and the incompatibilities surface at integration, which is the last step and the worst time for surprises. You can picture three crews building three rooms of a house at once. It is fast, as long as everyone agreed exactly where the doors, pipes and wires between the rooms would go.
TRANSITION: Push.

### Scene 12  ·  11:02 to 12:03  ·  61 sec  ·  ~148 words
VISUAL: [side-by-side] Left: "Equipment tracking" as a nearly separate track. Right: "Booking, membership, check-in" as three boxes tangled with many connecting lines.
MOTION: The left track appears alone on "hardly touches booking"; lines draw between the right-hand boxes on "check-in needs a booking"; a red lock icon appears on "frozen membership".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "equipment coordinator" and "check-in" with the hyphen.
NARRATION: Pulse gives us a clean test of that idea. Equipment tracking is an inventory of about thirty five major items at each studio, with condition and maintenance history. It hardly touches class booking, so it could run as a parallel track with a narrow interface. Booking, membership and the check-in console are different. Check-in needs a booking. A booking may depend on a member's tier. A frozen membership can block a check-in at the desk. If three crews built those pieces in parallel from one general design, any wrong assumption about what a member record contains would hit all three at integration. So parallel development can be a good fit for some parts of a system and a poor fit for others. The skill is looking at the interfaces. Where they are narrow, parallel work saves time. Where they are tangled, it moves the pain to the end.
TRANSITION: Dissolve.

### Scene 13  ·  12:03 to 12:24  ·  21 sec  ·  ~51 words
VISUAL: [slide] Recap card: "Waterfall: phases once, approved baselines. Parallel: split after a general design, integrate at the end. Both are predictive."
MOTION: Lines build on "waterfall", "parallel" and "predictive".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Waterfall runs the phases once, with approved baselines, and is strong when requirements are clear and stable. Parallel development splits the build after a general design and integrates at the end, and it works only where interfaces are narrow. Both are predictive, so both suffer when the future surprises you.
TRANSITION: Dissolve.

## SEGMENT 5 [content]: Rapid application development: phased, prototyping and throwaway
### Scene 14  ·  12:24 to 13:32  ·  68 sec  ·  ~165 words
VISUAL: [slide] Heading "Rapid application development" with a calendar showing "1990s", then three toolbox icons labeled "CASE tools", "JAD workshops" and "Expectations" with a warning triangle on the last.
MOTION: The calendar flips in on "nineteen nineties"; the toolbox icons appear on "CASE tools" and "workshops"; the warning triangle flashes on "nearly finished".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Expand "RAD" as "rapid application development", "CASE" as "computer-aided software engineering" and "JAD" as "Joint Application Development" on first use.
NARRATION: In the nineteen nineties a new family appeared as a reaction to how slow the structured methods felt. Rapid application development, or RAD, aims to put working software in the customer's hands quickly, so that people react to something real instead of to documents. RAD-based methods often use computer-aided software engineering tools, called CASE tools, which automate parts of modeling and code generation. They also use Joint Application Development workshops, called JAD, where stakeholders gather in one room to settle requirements fast. Lecture 4B covers JAD in detail. RAD has a characteristic pitfall, and it is about managing expectations. When someone sees a working screen, they tend to assume the system is nearly finished, even when that screen has no real data behind it, no security and no way to handle a failure. A good analyst says out loud what is real and what is a model. RAD comes in three variants, and they differ in what is built early and what happens to it.
TRANSITION: Dissolve.

### Scene 15  ·  13:32 to 14:31  ·  59 sec  ·  ~143 words
VISUAL: [diagram-build] Three stacked versions appear on a timeline: Version 1 booking and waitlist, Version 2 membership, Version 3 equipment and reports. A dot marks each release.
MOTION: Version 1 slides in on "booking and waitlist first"; Versions 2 and 3 follow on "membership" and "equipment and reports"; a dotted arrow loops from Version 3 back to Version 1 on "rework".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "phased development" in lower case.
NARRATION: The first variant is phased development. The team analyzes the system at a general level, ranks the features by priority, and then carries version one all the way through design, build and delivery before it starts version two, and then version three. Users get a useful, if partial, system early, and each version teaches the team something that improves the next. The cost is that early versions are built from an incomplete picture of the whole. If version three reveals that a basic decision in version one was wrong, the team must rework something that people are already using. For Pulse, a natural split follows the case. Booking and waitlist come first, because ClassSpot is the system with the deadline. Membership management comes second. Equipment tracking and reporting come third. Notice that this ordering follows the case's hard constraint, not an engineer's taste.
TRANSITION: Push.

### Scene 16  ·  14:31 to 15:36  ·  65 sec  ·  ~156 words
VISUAL: [flow-animation] A looping circle of four small arrows labeled Analyze, Design, Build, Try, spinning around a small prototype screen that grows more detailed on each lap.
MOTION: The circle draws on "all at the same time"; the prototype gains a new feature on "refined"; the circle slows and a warning label appears on "weak foundation".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "evolutionary prototyping". Mention the textbook calls it "prototyping".
NARRATION: The second variant is evolutionary prototyping. The textbook simply calls it prototyping. Here analysis, design and implementation happen together and repeat in a cycle. The team builds a rough prototype that contains only the most important features, users try it, and the team refines it again and again until the prototype becomes the final system. The great advantage is speed. Users have something to touch very early, and their reactions steer the work. The disadvantage is that the fast pace makes careful, methodical design difficult. A prototype that grows by accretion can end up with a weak foundation, like a shed that kept getting rooms added until someone asked it to be a house. If the thing you are prototyping will eventually carry nine thousand members and four studios, you need to decide early when the rough design stops and the solid design starts. Evolutionary prototyping suits fuzzy requirements and reachable users, and it needs discipline.
TRANSITION: Cut.

### Scene 17  ·  15:36 to 16:38  ·  62 sec  ·  ~150 words
VISUAL: [side-by-side] Left: three paper check-in screen sketches and a pair of front-desk associates pointing at them. Right: a trash can receiving the sketches, then a clean build plan appears.
MOTION: The sketches appear on "three screens on paper"; the associates' speech bubbles pop on "tell us what is wrong"; the trash can lid opens on "thrown away".
AVATAR: Picture-in-picture bottom-right, warm.
CAPTION NOTES: Spell "throwaway prototyping" as two words in running text and one word as an adjective. Say "front-desk" with the hyphen.
NARRATION: The third variant is throwaway prototyping, and it uses prototypes for a different purpose. These prototypes are small, disposable models built during analysis and design to explore ideas, test a risky function or clarify requirements. Once they have taught the team what it needed to learn, they are thrown away, and the real system is built with a careful, structured process. It balances the thinking of structured analysis with the learning power of prototypes. The price is extra time before the real build starts. Here is a Pulse example. Nobody knows what a front-desk associate wants to see at nine fifteen on a Saturday, when two cycling classes start in ten minutes. Sketch three check-in screens on paper, put them in front of two associates for an afternoon, then throw the sketches away. That costs far less than building the wrong check-in console and training twenty associates to use it.
TRANSITION: Dissolve.

### Scene 18  ·  16:38 to 17:40  ·  62 sec  ·  ~149 words
VISUAL: [side-by-side] A three-column table: Phased, Evolutionary prototyping, Throwaway prototyping. Rows: what is built early, what happens to it, main risk.
MOTION: Columns appear on "phased", "evolutionary" and "throwaway"; the "what happens to it" row highlights on "stays, becomes the system, or is discarded".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Let's put the three side by side, because the difference is easy to blur. The question to ask is what happens to the thing you built early. In phased development, the first version is a real, complete slice. It stays, and later versions add to it. The risk is that it rests on an incomplete picture. In evolutionary prototyping, the rough prototype is refined until it becomes the system. The risk is that speed erodes design quality. In throwaway prototyping, the models are discarded after the team has learned from them. The risk is the extra time before the real build starts. You can also ask which problem each one attacks. Phased development attacks long waits for anything useful. Evolutionary prototyping attacks unclear requirements by letting users react to working software. Throwaway prototyping attacks risk and confusion in a particular part of the design, before anyone commits to it.
TRANSITION: Cut.

### Scene 19  ·  17:40 to 18:01  ·  22 sec  ·  ~52 words
VISUAL: [slide] Recap card: "Phased: real slices, in order. Evolutionary: refine one prototype into the system. Throwaway: learn, then discard. RAD risk: expectations."
MOTION: Lines build on "phased", "evolutionary" and "throwaway".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Rapid application development gets something real to users sooner. Phased development delivers real slices in priority order. Evolutionary prototyping refines one prototype until it becomes the system. Throwaway prototyping builds models to learn and then discards them. The shared pitfall is expectations, so say what is real and what is not.
TRANSITION: Dissolve.

## SEGMENT 6 [pause]: Pause and try: which variant fits?
### Scene 20  ·  18:01 to 20:33  ·  151 sec  ·  ~76 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card with three Pulse Fitness situations labeled A, B and C and a countdown ring.
MOTION: The three situations appear one by one on "A", "B" and "C"; the countdown ring fills over the pause on "one hundred twenty seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "phased", "evolutionary" and "throwaway". Say "one hundred twenty seconds".
NARRATION: Pause the video and try this. Three Pulse Fitness situations. A, a check-in screen nobody has designed, used by busy desk staff. B, booking and waitlist must be live by the deadline, while other features can come later. C, a small team builds a member-facing class feed that grows with weekly feedback and keeps growing into the live product. Name the best RAD variant for each, and say what is built early. You have two minutes.
PAUSE: 120
QUESTION: Pulse Fitness situations. A: a check-in screen nobody has designed, used by busy desk staff. B: booking and waitlist must be live by the deadline, while other features can wait. C: a small team grows a member-facing class feed from weekly feedback into the live product. Name the best RAD variant for each and say what is built early.
REVEAL: A: throwaway prototyping. Build paper or clickable models of the check-in screen, test them with associates, then discard them. B: phased development. Version 1 is a real slice with booking and waitlist, and later versions add membership and equipment. C: evolutionary prototyping. A rough prototype is refined each week until it becomes the system, so the team must decide early when the design becomes solid.
TRANSITION: Dissolve.

### Scene 21  ·  20:33 to 21:35  ·  62 sec  ·  ~150 words
VISUAL: [side-by-side] The three situations on the left, each linked by an arrow to its variant on the right, with a one-line reason under each arrow.
MOTION: Arrows draw on "throwaway", "phased" and "evolutionary"; a caution tag appears on "decide early" beside the third.
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Spell "class feed" as two words.
NARRATION: Here is the reasoning. In situation A, the unknown is what the desk staff need to see. The cheapest way to learn is to show them something they can react to and then throw it away. That is throwaway prototyping. If you answered evolutionary prototyping, notice the risk. You would be growing the real check-in console from an experiment nobody has validated. In situation B, the deadline is hard and something real has to exist. Version one is a true slice of the system, with booking and waitlist, and it stays. That is phased development. In situation C, the feed has no fixed end state and users give feedback every week. Each cycle refines the same product, so this is evolutionary prototyping. The warning is that someone must decide early when the quick design stops and the sound design starts. Otherwise the feed becomes a house built from shed parts.
TRANSITION: Cut.

## SEGMENT 7 [content]: Object-oriented analysis and design
### Scene 22  ·  21:35 to 22:39  ·  65 sec  ·  ~156 words
VISUAL: [diagram-build] A Pulse Booking object appears as a class box, with a speech bubble: "I know my status. I know my member and my session. I can confirm, waitlist, cancel and check in."
MOTION: The class box builds on "a Booking is not just a row of fields"; the speech bubble appears on "knows how to confirm"; the box is labeled "object plus class" on "objects and classes".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "Booking" with a capital B when it is the class. Say "object-oriented analysis and design".
NARRATION: The third family is object-oriented analysis and design. It arose as a way to give process and data equal weight. Instead of breaking the world into processes, or into data, it breaks it into objects and classes. Each one contains both the data and the behavior that acts on that data. A Booking is not just a row of fields. It is also not just a verb. It is a thing that has a status, that belongs to one member and one class session, and that knows how to confirm itself, move to a waitlist, cancel, and check in. You will meet the Booking class again when we model the case in the coming weeks. What matters today is the idea. The model of the system is built from the same kinds of things a studio manager already talks about, such as members, sessions, bookings and equipment, and each of those things carries its own rules.
TRANSITION: Dissolve.

### Scene 23  ·  22:39 to 23:43  ·  64 sec  ·  ~154 words
VISUAL: [slide] Three cards for the traits: "Use-case driven", "Architecture-centric" and "Iterative and incremental". The second card expands to show three views: functional, structural and behavioral.
MOTION: Cards appear on "use-case driven", "architecture-centric" and "iterative and incremental"; the second card expands on "three views"; each view lights up on "what users see and do", "classes and relationships" and "messages and state changes".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "use-case driven" with hyphens. Say "architecture-centric".
NARRATION: Object-oriented methods share three traits. First, they are use-case driven. A use case describes how a user interacts with the system to get something done, such as booking a class. Use cases are the primary tool for describing behavior, and they carry requirements from the analysts to the people who build. Second, they are architecture-centric. The structure of the evolving system drives how it is specified, built and documented, and the system is described through three views. The functional view shows what users see and do. The structural view shows classes, attributes, operations and relationships. The behavioral view shows messages passed among objects and the state changes inside the system. In later weeks you will draw use case diagrams, class diagrams, and the behavioral diagrams that correspond to those three views. Third, they are iterative and incremental, which means the system grows in repeating rounds, with testing and refinement continuing through the whole project.
TRANSITION: Push.

### Scene 24  ·  23:43 to 24:45  ·  62 sec  ·  ~150 words
VISUAL: [slide] A list of four benefits builds one at a time: "Smaller modules", "Matches real situations", "Easier to communicate", "Reusable parts". A studio manager silhouette points at a model.
MOTION: Benefits appear on "smaller modules", "matches real situations", "easier to communicate" and "reusable parts"; the silhouette nods on "recognize a ClassSession".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "ClassSession". Say "reusable".
NARRATION: Why do teams choose this approach? The benefits are practical. First, complex problems break into smaller, more manageable modules, which can be built separately and integrated later. Second, the decomposition matches real situations. A studio manager can look at a model and recognize a ClassSession and a Booking, which makes review conversations much easier than a page of data tables or a tangle of procedures. Third, a modular design is easier to communicate, because each piece has a name and a clear responsibility. Fourth, well-built modules can be reused in other systems. Think of a notification component that sends a message to a member. If it was designed to stand alone, the same component could announce a waitlist offer, a class cancellation and a payment reminder. If it was welded into the booking code, it cannot. The benefits are real, and they depend on skill and care in the design.
TRANSITION: Dissolve.

### Scene 25  ·  24:45 to 25:44  ·  59 sec  ·  ~143 words
VISUAL: [whiteboard] On the running Pulse whiteboard, the Booking class sits at the center. Seven small state names appear around it: Requested, Confirmed, Waitlisted, CheckedIn, Completed, Cancelled, NoShow. Two red cautions sit below.
MOTION: States appear on "Requested" through "NoShow"; the first caution appears on "not a schedule"; the second on "possibility, not a guarantee".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Spell "CheckedIn" and "NoShow" as the state names. Say "Requested, Confirmed, Waitlisted, Checked in, Completed, Cancelled, No show".
NARRATION: Two cautions keep this honest. First, object-oriented work is a way of modeling, not a schedule. It still needs a methodology to say when each model is built, how it is reviewed, and how requirement changes are handled. Second, reuse is a possibility, not a guarantee. A Booking class is reusable at Pulse only if it was designed with reuse in mind. Now look at the whiteboard. The Booking object has a lifecycle with seven states: Requested, Confirmed, Waitlisted, Checked in, Completed, Cancelled and No show. That lifecycle is a behavioral model. The methodology you choose decides whether you build it carefully before any code exists, as a waterfall team would, or refine it iteration by iteration as you learn, as an agile team would. The object-oriented part of the answer is the same either way. The arrangement in time is what changes.
TRANSITION: Cut.

### Scene 26  ·  25:44 to 26:04  ·  19 sec  ·  ~47 words
VISUAL: [slide] Recap card: "Objects hold data and behavior. Use-case driven. Architecture-centric. Iterative and incremental. A style of modeling, not a schedule."
MOTION: Lines build on "objects", "three traits" and "not a schedule".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Object-oriented analysis and design decomposes a problem into objects that hold data and behavior. It is use-case driven, architecture-centric, and iterative and incremental. Its benefits include modularity, a natural match to real situations, easier communication and reuse. It is a style of modeling, not a schedule.
TRANSITION: Dissolve.

## SEGMENT 8 [content]: Agile development: the manifesto and its principles
### Scene 27  ·  26:04 to 27:02  ·  58 sec  ·  ~141 words
VISUAL: [slide] Title "Agile" with a small cross-functional team icon (analyst, designer, developer, tester) around a short cycle arrow ending in a box labeled "working software".
MOTION: The four team icons appear on "cross-functional"; the cycle arrow draws on "short iterations"; the box appears on "ends with working software".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "Agile Manifesto" with capitals. Say "cross-functional" with the hyphen.
NARRATION: Now to the family that dominates modern software work. Agile is a flexible approach to managing and building systems that breaks a big project into small, manageable pieces and completes them in short iterations. Each iteration is handled by a cross-functional team, which means people with analysis, design, build and test skills work side by side, and each iteration ends with working software. Teams that work this way adapt to change and complexity, and they finish work collaboratively and quickly. Every agile method traces back to one short document, the Agile Manifesto, written in two thousand one by a group of software practitioners who were tired of heavy processes that did not deliver. It contains four values, and each one is phrased the same way. The item on the right still has value. The item on the left is valued more.
TRANSITION: Dissolve.

### Scene 28  ·  27:02 to 28:02  ·  60 sec  ·  ~144 words
VISUAL: [side-by-side] Two value rows, each with a left phrase in bold and a right phrase greyed out. Under each row, a Pulse Fitness illustration and a red "common misreading" tag.
MOTION: Row one builds on "individuals and interactions"; row two builds on "working software"; the red tags appear on "no documentation" and "tools do not matter".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Quote the values exactly: "Individuals and interactions over processes and tools" and "Working software over comprehensive documentation".
NARRATION: Value one is individuals and interactions over processes and tools. Conversation and collaboration usually solve problems faster than a tool or a procedure does. At Pulse, a front-desk associate and a developer sitting together for one Saturday rush will learn more than a month of questionnaires. The misreading is that tools and processes do not matter. They do matter, just less than the people using them. Value two is working software over comprehensive documentation. A running feature is the best evidence of progress. So a team demonstrates the waitlist offer on a real screen and keeps a one page summary of the waitlist rules instead of a hundred page specification. The misreading here is that agile teams do not document. They do. The goal is lean documents that a reader will actually use, and nobody should write a page that no one will open.
TRANSITION: Cut.

### Scene 29  ·  28:02 to 29:09  ·  67 sec  ·  ~162 words
VISUAL: [side-by-side] Rows three and four in the same format. Row three has a handshake icon; row four has a compass that swings to a new heading.
MOTION: Row three builds on "customer collaboration"; row four builds on "responding to change"; the compass swings on "instructors react to a demo".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Quote "Customer collaboration over contract negotiation" and "Responding to change over following a plan" exactly.
NARRATION: Value three is customer collaboration over contract negotiation. The customer takes part throughout the project, and the relationship is a partnership instead of a dispute over contract wording. At Pulse, a studio manager would review each increment and reorder priorities, rather than waiting to see whether the final system matched a specification written eight months earlier. The misreading is that agile has no contracts. Contracts still exist. The point is that the relationship does not live or die by arguing about them. Value four is responding to change over following a plan. Change is expected and welcomed, because change means someone learned something. Imagine instructors react to a demo and say that Elite priority should not apply in the last hour before a class. In a predictive plan, that is a change request. In an agile team, it is a good morning's work. The misreading is that agile has no plan. It has a plan, and the plan expects to be revised.
TRANSITION: Push.

### Scene 30  ·  29:09 to 30:09  ·  60 sec  ·  ~145 words
VISUAL: [slide] A card titled "Principles: delivering value" with four numbered lines in our own words, numbered 1, 2, 3 and 7, in the order of the manifesto.
MOTION: Lines build on "early and continuously", "welcome change", "weeks, not months" and "main measure of progress".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "principle seven" when numbers are used. Keep the paraphrases; do not quote the manifesto text.
NARRATION: The twelve principles turn the values into daily behavior, and they cluster into four themes. The first theme is delivering value. Principle one says to satisfy the customer by delivering valuable software early and continuously. Principle two says to welcome changing requirements, even late in development, because change can give the customer an advantage. Principle three says to deliver working software often, in cycles of a few weeks up to a few months, and to prefer the shorter end. Principle seven says that working software is the main measure of progress. Not the percent of the plan that is complete, and not the pile of documents. Think about what that means for a status meeting. When Renee Okafor asks where the project stands, the honest answer is a demonstration of what members and associates could use today, not a green traffic light on a slide.
TRANSITION: Dissolve.

### Scene 31  ·  30:09 to 31:20  ·  72 sec  ·  ~173 words
VISUAL: [slide] Three cards build in sequence: "People and communication" with five lines for principles 4, 5, 6, 8 and 11; "Craft and simplicity" for 9 and 10; "Learning" for 12.
MOTION: The first card builds on "every day"; the second on "technical quality" and "work not done"; the third on "steps back".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "self-organizing" with the hyphen.
NARRATION: The second theme is people and communication. Principle four says business people and developers work together every day. Principle five says to build projects around motivated people, give them what they need and trust them to do the job. Principle six favors face-to-face conversation as the most efficient way to share information. It was written when most teams shared an office, and distributed teams meet its intent today with frequent video conversation instead of long email threads. Principle eight asks for a pace that sponsors, developers and users could sustain indefinitely, and principle eleven says the best architectures, requirements and designs come from self-organizing teams. The third theme is craft and simplicity. Principle nine says to keep paying attention to technical quality and sound design, because they make later change cheaper. Principle ten says to keep things simple and to maximize the work that is not done. The last theme is learning. Principle twelve says that at regular intervals the team steps back, asks how it could work better, and changes its habits.
TRANSITION: Cut.

### Scene 32  ·  31:20 to 32:24  ·  64 sec  ·  ~155 words
VISUAL: [timeline] The diagram w04a-waterfall-vs-iterative.svg builds: a waterfall lane on top, an iterative lane with four two-month iterations on the bottom, working-software dots at the end of each iteration.
MOTION: The top lane builds on "scope is fixed and the date flexes"; the bottom lane builds on "the date is fixed and the scope flexes"; the dots light up on "working increment".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "ClassSpot". Say "three hundred ten thousand dollars".
NARRATION: An iteration, which Scrum calls a sprint, is a short cycle of fixed length. In it the team picks a small slice of the highest value work, analyzes, designs, builds and tests it, shows the result to users, and then reflects on what to change. The length is fixed, so the date does not move. What flexes is the scope of the slice. That is a very different bargain from a predictive plan, where scope is fixed and the date flexes. Look at the timeline. The top lane is waterfall, and members see nothing until month eight. The bottom lane is iterative, with a working increment every two months. For PBMS, with a cut-off date that does not move and a one-time budget of three hundred ten thousand dollars, a method that holds time and cost steady while the scope adapts is a strong match, as long as the most valuable features are done first.
TRANSITION: Dissolve.

### Scene 33  ·  32:24 to 32:46  ·  21 sec  ·  ~51 words
VISUAL: [slide] Recap card: "Agile: four values, twelve principles. Short iterations, working software, change welcomed. Not no planning, not no documentation."
MOTION: Lines build on "four values", "twelve principles" and "not no planning".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Agile rests on four values and twelve principles. Teams work in short iterations that end with working software, and they welcome change because change means learning. Agile does not mean no planning, no documentation and no design. It means planning in layers, documenting what readers will use and designing deliberately.
TRANSITION: Dissolve.

## SEGMENT 9 [content]: Extreme Programming, Scrum and DevOps
### Scene 34  ·  32:46 to 33:45  ·  59 sec  ·  ~143 words
VISUAL: [slide] Title "Extreme Programming". Four value badges: communication, simplicity, feedback, courage. Below, a row of six practice icons: pair programming, test first, continuous integration, small releases, refactoring, customer on the team.
MOTION: Badges appear on "communication, simplicity, feedback and courage"; the practice icons fill in on "two developers at one workstation" and "refactoring".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Expand "XP" as "Extreme Programming" on first use. Say "test-first".
NARRATION: Agile is an umbrella, and three specific approaches sit under it. They govern different things, so it helps to know which is which. Extreme Programming, or XP, is a programming-centered method built around four values: communication, simplicity, feedback and courage. Some later descriptions add respect as a fifth. XP asks developers to give users rapid, continuous feedback, to keep designs as simple as the current need allows, to grow the system in small increments, and to embrace change. Quality comes first. Typical practices include pair programming, where two developers share a workstation, writing automated tests before the code they check, integrating and testing the whole system many times a day, releasing small increments often, and refactoring, which means improving the structure of working code without changing what it does. XP works best with small, motivated teams working closely with stakeholders on new applications.
TRANSITION: Dissolve.

### Scene 35  ·  33:45 to 34:41  ·  56 sec  ·  ~136 words
VISUAL: [screen-recording] A short pseudocode test appears line by line: given a class with capacity one, one Confirmed and two Waitlisted bookings; when the Confirmed member cancels before class start; then the first Waitlisted becomes Confirmed and the second stays Waitlisted.
MOTION: The "given" line appears on "capacity one"; the "when" line on "cancels before class start"; the "then" lines on "first waitlisted booking becomes confirmed"; a red failing mark turns green on "until the promotion logic is written".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Spell "Confirmed" and "Waitlisted" with capitals as booking states.
NARRATION: Here is test-first thinking at Pulse. Before any promotion logic exists, a developer writes a check. Given a class with capacity of one, one Confirmed booking and two Waitlisted bookings. When the Confirmed member cancels before the class starts. Then the first Waitlisted booking becomes Confirmed, and the second Waitlisted booking stays Waitlisted. That test is a precise restatement of the waitlist rule. It fails until the promotion logic is written, and it keeps passing as the code is improved. Notice how this serves the agile values. The test is working software in miniature. It can be run by anyone. It is also a conversation tool, because you can show it to a studio manager and ask whether that is what she meant. XP teams treat tests as the specification that never goes out of date.
TRANSITION: Push.

### Scene 36  ·  34:41 to 35:44  ·  63 sec  ·  ~153 words
VISUAL: [diagram-build] Three role cards appear around a central "Product backlog" list: Product Owner, Scrum Master, Developers. Each card has a one-line responsibility.
MOTION: The Product Owner card appears on "accountable for the value"; the Scrum Master card on "removes obstacles"; the Developers card on "build a usable increment".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Scrum Master" with both capitals. Say "product owner" in lower case in running text.
NARRATION: Scrum is a lightweight framework rather than a complete methodology. It defines a small number of roles, events and artifacts and leaves the rest to the team. There are three roles. The product owner is accountable for the value of the product and for ordering the work. The Scrum Master helps the team use Scrum well and removes obstacles in its way. The developers do the work of building a usable increment. The team is self-managing, which means it decides how to do its work instead of having tasks assigned by a manager. At Pulse, a product owner could be the corporate operations lead, who can speak for the four studio managers and is the person asking for cross-studio reporting. That is one defensible choice, not something stated in the case packet. A product owner who cannot decide, or who must ask permission for everything, is the most common way Scrum quietly fails.
TRANSITION: Dissolve.

### Scene 37  ·  35:44 to 36:51  ·  67 sec  ·  ~162 words
VISUAL: [flow-animation] A sprint loop animates: product backlog to sprint planning to a two-week sprint with a daily meeting to sprint review to retrospective and back. A usable increment drops out of the sprint at the end.
MOTION: The backlog list appears on "ordered list of everything that might be needed"; the loop draws on "sprint planning, the daily meeting, review and retrospective"; the increment drops on "usable result".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "retrospective". Spell "sprint backlog" as two words.
NARRATION: Scrum's events and artifacts fit one loop. The sprint is a fixed-length cycle of one month or less, often two weeks. It starts with sprint planning, where the team picks work from the product backlog, the ordered list of everything that might be needed. That chosen work becomes the sprint backlog. During the sprint the team meets briefly every day. At the end, a sprint review shows the usable increment to stakeholders, and a retrospective lets the team reflect on how it worked. Pulse backlog items would read as outcomes. A member can join a waitlist for a full class. The next member is offered a freed seat. The desk can find a booking by name. Some summaries call Scrum the most chaotic approach, with no leader. That is an opinion, and it is wrong about the framework. Scrum has more defined roles and events than most informal ways of working. The real challenges are scaling and keeping the product owner empowered.
TRANSITION: Cut.

### Scene 38  ·  36:51 to 37:56  ·  65 sec  ·  ~156 words
VISUAL: [diagram-build] A pipeline diagram builds left to right: Code, Merge with automated build and tests, Release candidate, Deploy, Monitor, with a feedback arrow from Monitor back to Code. Five practice labels attach below.
MOTION: The pipeline stages appear on "merge", "automated tests" and "monitor"; the feedback arrow draws on "found by the team before users"; the five labels attach on "infrastructure as code".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "DevOps" as one word with capital D and O. Explain it as "development and operations".
NARRATION: DevOps, short for development and operations, rests on a simple premise. A feature is not valuable until it is running safely in front of users, so the people who build the software and the people who run it should work as one team with shared automation. It draws on lean manufacturing ideas as well as agile and object-oriented practice. Five practices matter most. Continuous integration means developers merge changes into a shared code base often, and an automated build and test checks every merge. Continuous delivery means every change that passes is kept ready to release at any moment. Continuous deployment goes one step further and releases each passing change automatically. Monitoring and logging let the running system report its own health, so problems are found by the team before they are found by users. And infrastructure as code means servers and settings are described in versioned files and created by automation, so environments are repeatable.
TRANSITION: Dissolve.

### Scene 39  ·  37:56 to 38:58  ·  62 sec  ·  ~151 words
VISUAL: [side-by-side] A four-row comparison table: Agile, XP, Scrum, DevOps, with columns "What it governs", "Unit of work" and "Signature practices". A Pulse note sits beside the DevOps row.
MOTION: Rows appear on "agile", "XP", "Scrum" and "DevOps"; the Pulse note appears on "roll back in minutes".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand "DAD" as "Disciplined Agile Delivery" and "SAFe" as "Scaled Agile Framework" once.
NARRATION: Pulse needs DevOps thinking after launch more than before it. Studio wifi was not built for a business-critical system, and members must not lose reservations when a change goes out. A small automated test suite over booking data, a release that can be rolled back in minutes, and monitoring of booking errors at each studio make weekly improvements safe. You may also see Disciplined Agile Delivery and the Scaled Agile Framework mentioned next to DevOps. They are frameworks for applying agile ideas across large organizations, including operations. They are not the only two forms of DevOps, and the course textbook explains how it places them. Here is the comparison to keep. Agile is the umbrella of values. XP governs engineering practice. Scrum governs how the team organizes its work. DevOps governs how software reaches and runs in production. They combine easily, and a real team often uses all four ideas together.
TRANSITION: Dissolve.

### Scene 40  ·  38:58 to 39:19  ·  20 sec  ·  ~49 words
VISUAL: [slide] Recap card: "XP: engineering practice. Scrum: roles, sprints, backlog. DevOps: build, release, run. All sit under agile."
MOTION: Lines build on "XP", "Scrum" and "DevOps".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Extreme Programming governs engineering practice with test-first work, pair programming and small releases. Scrum governs the team with a product owner, a Scrum Master, developers, sprints and a product backlog. DevOps governs delivery and operation with continuous integration, monitoring and automation. All three sit under the agile umbrella.
TRANSITION: Dissolve.

## SEGMENT 10 [content]: Custom methodologies, the Unified Process and choosing a method
### Scene 41  ·  39:19 to 40:20  ·  62 sec  ·  ~149 words
VISUAL: [whiteboard] On the running Pulse whiteboard, a mixing bowl appears with four labeled ingredients dropping in: "phased versions", "prototypes", "iterations" and "release automation". The bowl is labeled "custom methodology".
MOTION: Ingredients drop in on "phased versions", "prototypes", "iterations" and "release automation"; the bowl label appears on "tailors the approach".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "custom methodology". No acronyms.
NARRATION: Real organizations rarely adopt a method exactly as written. A custom methodology applies agile and object-oriented ideas, but tailors the approach to the context, the system and the team. It usually starts from a high-level framework and adds or drops practices. A sensible team asks what it actually needs. How much documentation does this sponsor require? How often can users give feedback? How risky is the technology? How large is the team? For Pulse, the honest answer is that different parts of the project have different needs, so one method for everything would fit badly. Later in this lecture you will see a mix that uses phased versions for the deadline, throwaway prototypes for the desk screens, short iterations inside each version, and release automation after launch. That mix is not an exotic exception. It is what most working teams end up doing, whether they admit it or not.
TRANSITION: Dissolve.

### Scene 42  ·  40:20 to 41:24  ·  64 sec  ·  ~154 words
VISUAL: [slide] Title "The Unified Process" with three portrait silhouettes labeled Booch, Jacobson and Rumbaugh, and a two-dimensional grid icon with phases across and workflows down.
MOTION: Silhouettes appear on "Booch, Jacobson and Rumbaugh"; the grid draws on "phases run across time"; the second axis draws on "workflows run across the phases".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Expand "UP" as "Unified Process" and "UML" as "Unified Modeling Language" on first use. Spell the three surnames exactly.
NARRATION: The best known object-oriented methodology is the Unified Process, called UP. It is associated with Grady Booch, Ivar Jacobson and James Rumbaugh, the people behind the Unified Modeling Language, or UML. It lays out when and how to apply the UML techniques within object-oriented analysis and design. The key idea is that the process has two dimensions. Phases run across time, from the start of the project to the end. Workflows run across the phases, as kinds of work that happen repeatedly. That is different from waterfall, where a single kind of work occupies a single stretch of time. In UP, you might do requirements work in every phase, with more of it early and less of it late. UP is use-case driven, architecture-centric, and iterative and incremental, so it sits between the traditional and the agile styles. It has more structure and documentation than Scrum, and it is much more adaptive than waterfall.
TRANSITION: Push.

### Scene 43  ·  41:24 to 42:23  ·  59 sec  ·  ~142 words
VISUAL: [diagram-build] The top row of w04a-unified-process.svg builds: four phase headers, Inception, Elaboration, Construction, Transition, each with a Pulse Fitness caption beneath.
MOTION: Headers appear on "inception", "elaboration", "construction" and "transition"; the Pulse captions appear on "ClassSpot sunset", "payment gateway", "booking and waitlist" and "studio by studio".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Inception", "Elaboration", "Construction" and "Transition". Say "ClassSpot".
NARRATION: UP has four phases, and each answers a question. Inception makes the business case. It looks at technical, economic and organizational feasibility and asks whether the project is worth doing. For Pulse, that is Renee Okafor's problem statement and the ClassSpot sunset. Elaboration details the vision, the business case, the risk assessment and the project plans, and it settles the architecture. It asks whether we understand the risky parts. For Pulse, that means use cases and a class model, and a real test of the payment gateway connection. Construction is where programming dominates. It runs in iterations, with configuration and change management. For Pulse, booking, waitlist and check-in are built here. Transition focuses on testing and deployment, and for Pulse that means phased conversion studio by studio, so that no member loses an active booking. Each phase holds one or more iterations.
TRANSITION: Dissolve.

### Scene 44  ·  42:23 to 43:19  ·  57 sec  ·  ~137 words
VISUAL: [chart] The full grid of w04a-unified-process.svg appears: workflows down the side, shading showing emphasis per phase. A dashed line separates engineering workflows from supporting workflows.
MOTION: The engineering rows fill in on "business modeling, requirements, analysis, design, implementation, testing and deployment"; the dashed line draws on "supporting workflows"; the darkest cells pulse on "relative emphasis".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "configuration and change management". Mention the shading is relative emphasis, not a measurement.
NARRATION: Now the workflows. The engineering workflows are business modeling, requirements, analysis, design, implementation, testing and deployment. The supporting workflows are project management, configuration and change management, and environment. Look at how the shading shifts. Requirements and analysis dominate early. Design peaks in elaboration. Implementation is darkest in construction. Testing and deployment dominate toward the end. Every iteration touches several workflows, so no phase is a single kind of work. A caution about this picture. The shading shows relative emphasis, a way of seeing the pattern, not a measurement from any real project. The textbook also presents an enhanced version of UP, and the course textbook explains what it adds. For our purposes, the important idea is that UP gives a project checkpoints at phase boundaries, which sponsors like, while allowing iteration inside the phases, which teams like.
TRANSITION: Cut.

### Scene 45  ·  43:19 to 44:26  ·  67 sec  ·  ~162 words
VISUAL: [slide] A numbered list of five questions builds: Clarity, Uncertainty, Schedule, Team size, Users. Two smaller notes appear below: "Frequent live releases" and "Signed-off documents".
MOTION: Questions appear on "how clear", "how uncertain", "how hard is the schedule", "how large" and "how available"; the two notes appear on "two adjustments".
AVATAR: Picture-in-picture bottom-right, steady.
CAPTION NOTES: None.
NARRATION: How do you choose? No method wins on every project, but five questions do most of the work. One, how clear and stable are the requirements? Clear and stable favors predictive approaches. Fuzzy and shifting favors prototyping and agile. Two, how uncertain is the technology or the solution? High uncertainty favors approaches that test ideas early, such as throwaway prototypes, short iterations and the elaboration phase of UP. Three, how hard is the schedule, and does anything have to ship early? A hard date with value needed early favors phased and iterative delivery. Four, how large is the team? Small teams suit XP and Scrum. Large efforts need more coordination, through parallel tracks, UP, or a scaling framework. Five, how available are the users? Prototyping and agile need frequent feedback. Two adjustments finish the picture. Frequent releases to a live system favor DevOps practices. And a contract or regulator that demands signed documents at each phase favors structured, phased or UP-style gates.
TRANSITION: Dissolve.

### Scene 46  ·  44:26 to 45:36  ·  69 sec  ·  ~167 words
VISUAL: [screen-recording] Screen recording of the methodology-picker widget: the situation menu set to the PBMS booking core, the five sliders, the ranked bars, then the timeline with the month-5 change switched on.
MOTION: The sliders sweep on "move the sliders"; the bars re-sort on "re-ranks every approach"; the rework band appears on "a requirement changes in month five".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Spell "methodology picker" as two words. Say "month five".
NARRATION: Let's use the picker on the lecture page. Pick a Pulse situation from the menu, or move the five sliders yourself. The picker scores eight approaches and re-ranks them every time you move a slider. It lists reasons that fit, strains that hurt, and warnings, such as a fixed date combined with fuzzy requirements. Then the timeline compares a plain waterfall plan with the top pick over eight months. Switch on the change in month five and watch. Waterfall gets a rework band, because approved analysis and design must be reopened. A phased plan absorbs the change into a later version. Be clear about what this tool is. It is a teaching model. It scores each approach by how far each slider sits from the value that approach works best at, weighted by how much that factor matters. It is not the textbook's own table and the numbers are not measurements. If you disagree with a recommendation, find the slider you would set differently, and say why.
TRANSITION: Dissolve.

### Scene 47  ·  45:36 to 45:55  ·  19 sec  ·  ~47 words
VISUAL: [slide] Recap card: "Custom: tailor to the context. UP: four phases, ten workflows. Choose with five questions plus two adjustments."
MOTION: Lines build on "custom", "UP" and "five questions".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Custom methodologies tailor an approach to the context. The Unified Process has four phases and ten workflows, with checkpoints between phases and iterations inside them. To choose, ask five questions about clarity, uncertainty, schedule, team size and users, then adjust for live releases and signed documents.
TRANSITION: Dissolve.

## SEGMENT 11 [pause]: Pause and try: choose a method for weekly improvements
### Scene 48  ·  45:55 to 48:21  ·  146 sec  ·  ~62 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card with a Pulse Fitness scenario and a countdown ring.
MOTION: The scenario text builds on "after launch"; the ring fills over the pause on "one hundred twenty seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Say "one hundred twenty seconds". Spell "waitlist".
NARRATION: Pause the video and try this. After launch, Pulse wants to improve the waitlist prompts every week. Requirements are fuzzy, users are reachable every day, the team has five people, and releases to the live system must be frequent. Set the five sliders in your head, name the method, and name one practice that makes weekly releases safe. You have two minutes.
PAUSE: 120
QUESTION: After launch, Pulse wants to improve the waitlist prompts every week. Requirements are fuzzy, users are reachable daily, the team has five people and releases must be frequent. Which method fits, and which practice makes weekly releases safe?
REVEAL: Agile iterations (Scrum or XP style) with DevOps practices. Suggested sliders: clarity 2, uncertainty 3, schedule 4, team 2, users 5, with the frequent-release switch on. Safe weekly releases come from continuous integration with automated tests over booking data, a release that can be rolled back in minutes, and monitoring of booking errors at each studio.
TRANSITION: Dissolve.

### Scene 49  ·  48:21 to 49:24  ·  63 sec  ·  ~152 words
VISUAL: [side-by-side] Left: the five sliders with the suggested positions. Right: three safety practices as icons: automated tests, rollback, monitoring.
MOTION: Sliders settle on "fuzzy", "reachable every day" and "five people"; the three icons appear on "automated tests", "roll back" and "monitor".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Say "roll back" as two words when it is a verb.
NARRATION: Here is how that comes apart. Requirements are fuzzy, because nobody knows which prompts members will actually respond to, so clarity is low. Users are reachable daily, so feedback is cheap. The team is small, which suits Scrum or XP. The need for frequent releases points straight at DevOps practices. Now the safety question, which is the part people skip. Weekly releases to a system that holds real reservations can go badly if each release is a leap of faith. Automated tests over booking data catch a broken waitlist rule before members do. A release that can be rolled back in minutes limits the damage of a bad one. Monitoring of booking errors at each studio tells the team within minutes, not days. If your answer named only the method and not a safety practice, remember that speed without a safety net is not agility. It is gambling with other people's bookings.
TRANSITION: Cut.

## SEGMENT 12 [example]: Pulse Fitness worked example: choosing methods for PBMS
### Scene 50  ·  49:24 to 50:24  ·  61 sec  ·  ~147 words
VISUAL: [whiteboard] The running Pulse whiteboard shows four constraint cards: "ClassSpot cut-off, eight months", "Budget ceiling", "No lost bookings", "Add Northside later". A fifth card is dashed and labeled "Build, buy or outsource: open".
MOTION: Cards appear on "cut-off", "budget ceiling", "no lost bookings" and "Northside"; the dashed card pulses on "provisional".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Northside". Expand "PBMS" as "Pulse Booking and Membership System" on first use in this segment.
NARRATION: Now let's choose methods for the Pulse Booking and Membership System, called PBMS, and let's do it the way an analyst would. The case packet fixes four things any method must respect. Booking must be live at all four studios before the ClassSpot cut-off, eight months from kickoff. The one-time budget ceiling is three hundred ten thousand dollars. There must be no disruption to active bookings during go live. And the design must let the Northside studio be added later without a redesign. The packet also leaves one decision open. Whether PBMS is built, bought or outsourced is a design strategy decision, and it is scheduled for the design phase, with the full discussion in week eight. So everything we choose today is provisional, and a good plan says so. The analyst's first move is to stop treating PBMS as one project and look at its parts.
TRANSITION: Dissolve.

### Scene 51  ·  50:24 to 51:24  ·  59 sec  ·  ~143 words
VISUAL: [whiteboard] A five-row table grows on the whiteboard: Booking and waitlist, Check-in console, Equipment tracking, Payment gateway integration, Operations after launch. Columns: clarity, uncertainty, schedule, users.
MOTION: Rows appear on "booking and waitlist", "check-in console" and "equipment tracking"; the clarity cells fill on "partly clear", "fuzzy" and "clear".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "check-in console". Say "Elite priority".
NARRATION: Look at the first three rows. Booking and waitlist is partly clear. The Booking lifecycle is defined, but rules such as Elite priority still need confirming with instructors and managers. Uncertainty is moderate, the cut-off is hard, and studio managers and desk staff are available. The front-desk check-in console is fuzzy. Nobody has watched in detail what associates need at the peak of a Saturday rush, and the associates are available but very busy at exactly that moment. Equipment tracking is clear, because it is an inventory with condition and maintenance history. Uncertainty is low, the schedule is less urgent than booking, and equipment coordinators are available. These three parts have three different profiles, and that is the central point of this example. A single method for the whole project would be right for one of them and wrong for the other two.
TRANSITION: Push.

### Scene 52  ·  51:24 to 52:23  ·  60 sec  ·  ~144 words
VISUAL: [screen-recording] The methodology picker with the PBMS booking core situation loaded. The bars show Phased development at the top, Evolutionary prototyping and Agile close behind.
MOTION: The preset loads on "booking core"; the top bar highlights on "phased development scores eighty five"; the small-gap note appears on "the gap is small".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Say "eighty five", "eighty" and "seventy nine".
NARRATION: Run the picker's first situation, which describes the booking core. Requirements partly clear, some unknowns, a hard date, a team of six to ten, and users reachable several times a week. In the teaching model, phased development scores eighty five, evolutionary prototyping eighty, and agile seventy nine. The picker also notes that the gap at the top is small, which is its way of saying a mix is reasonable. That matches how an analyst would reason. Phased delivery supplies the date-driven structure, because version one has to be a real slice that exists before the cut-off. Short agile iterations inside each version supply the adaptation, because the waitlist rules will be corrected by real feedback. Version one is booking, waitlist and check-in. Version two is membership management. Version three is equipment tracking and reporting. That follows the case's hard constraint, not anyone's favorite technology.
TRANSITION: Cut.

### Scene 53  ·  52:23 to 53:22  ·  59 sec  ·  ~143 words
VISUAL: [side-by-side] Left: the check-in console row with a paper sketch icon and an arrow to "then build". Right: the equipment tracking row with a short waterfall staircase labeled "parallel track".
MOTION: The sketch icon appears on "throwaway prototyping first"; the arrow on "then build"; the staircase on "short waterfall".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "equipment coordinators".
NARRATION: Now the other two parts. For the check-in console, requirements are fuzzy and the cost of a wrong screen is high, because desk staff turn over often and need software that is fast to learn. So use throwaway prototyping first. Put paper or clickable models in front of two or three associates, learn from them, discard the models, and then build the real console from what you learned. For equipment tracking, the requirements are clear, the technology is familiar, and the part barely touches booking. A short waterfall on its own track is efficient here. It can even run in parallel with booking, with a narrow interface, because it records condition and maintenance history and does not depend on who is booked into which class. Coordinators want less paperwork, so the analyst should make sure the design is checked with them before construction.
TRANSITION: Dissolve.

### Scene 54  ·  53:22 to 54:21  ·  58 sec  ·  ~141 words
VISUAL: [slide] Two rows continue the whiteboard table: "Payment gateway integration: a technical prototype early" and "Operations after launch: agile with DevOps practices". A risk flag sits on the gateway row.
MOTION: The risk flag appears on "assumption"; the first row highlights on "test it early"; the second row on "small, safe, frequent releases".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "payment gateway". No acronyms.
NARRATION: Two parts remain. The payment gateway connection has a risky assumption in the case packet, which is that the provider has a usable interface and that PBMS can connect to it. If that is wrong, membership billing is in trouble. So treat it as a throwaway technical prototype early. A small experiment against the provider's test environment answers the question cheaply, and then the real integration is built normally. For operations after launch, the system will keep changing as members use it. That is the pause exercise we just did. Agile iterations with DevOps practices give small, safe, frequent releases, with automated tests, rollback and monitoring. Notice the pattern across all five rows. We did not ask which method is best. We asked what each part of the project is uncertain about, and picked the arrangement that attacks that uncertainty soonest.
TRANSITION: Push.

### Scene 55  ·  54:21 to 55:21  ·  60 sec  ·  ~145 words
VISUAL: [timeline] The picker's timeline view shows plain waterfall on top and phased development below, with the month-five change marker on both. A cursor sweeps from month zero to month eight.
MOTION: The cursor sweeps on "month five"; the red rework band grows on the waterfall lane on "reopen approved analysis and design"; the green "absorbed" tag appears on the phased lane on "a later version".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Say "month five". Spell "rework".
NARRATION: Back to the timeline, because it shows what the plan buys. Suppose that in month five instructors tell the team that Elite priority should not apply in the final hour before class. In a plain waterfall plan, that is a change to approved analysis and design. The documents must be reopened and reapproved, and the rework band on the timeline shows the cost. In the phased plan, version one has already gone to a pilot studio, and the change is a new item for a later version. The current version is only disturbed if the change is critical. That does not make change free. Someone still has to decide whether the change is worth doing, and the sponsor must still watch the budget. What it does is turn a crisis into a prioritization conversation. That is exactly what we want when the date cannot move.
TRANSITION: Dissolve.

### Scene 56  ·  55:21 to 56:20  ·  59 sec  ·  ~143 words
VISUAL: [whiteboard] The Pulse whiteboard shows a flag on the Elite priority rule with two arrows: "tier read from an imported list in version one" and "membership moves into version one". Below, a UP-style phase strip: Inception, Elaboration, Construction, Transition, with versions inside.
MOTION: The flag drops on "Elite members get priority"; the two arrows appear on "a simple imported list" and "membership moves"; the phase strip draws on "custom methodology".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Spell "Elite". Say "custom methodology".
NARRATION: The reasoning also exposed a dependency, and a good analyst writes it down. Elite members get priority on the waitlist. That means version one of booking needs to know a member's tier, even though membership management is a later version. The team has two options. Version one could read the tier from a simple imported list. Or membership management could move into version one and push something else back. The case packet does not settle this, and neither can the analyst alone. It is a gap to raise with the sponsor, with the cost of each option beside it. The plan that results is a custom methodology. Unified Process style phases give the sponsor checkpoints at inception, elaboration, construction and transition. Versions deliver booking first. Each version runs in short iterations. And conversion proceeds studio by studio, so no active booking is lost.
TRANSITION: Dissolve.

## SEGMENT 13 [mistakes]: Common mistakes
### Scene 57  ·  56:20 to 57:17  ·  57 sec  ·  ~137 words
VISUAL: [slide] A "Mistake one" card showing a two-axis grid with a red circle around a mix-up, and "Mistake two" showing a brand logo placeholder labeled "we are an agile shop".
MOTION: The mix-up circle appears on "same axis"; the placeholder appears on "by fashion or habit".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: Say "process-centered", "waterfall" and "iterative".
NARRATION: Let's finish with the mistakes that cost students the most points, and projects the most money. Mistake one is mixing up the two axes. Object-oriented, data-centered and process-centered describe what you model first. Waterfall, phased and iterative describe how the work is arranged in time. If you say that object-oriented means iterative, or that waterfall means process-centered, you have merged two questions. A team can combine any decomposition with several arrangements. Mistake two is choosing a method by fashion or habit. We are an agile shop, or we have always used waterfall, is not a justification. State the project's clarity, uncertainty, schedule, team size and user availability, and show how your choice follows. When an exam question or a sponsor asks why, the reasons are the answer, and the name of the method is only the label.
TRANSITION: Cut.

### Scene 58  ·  57:17 to 58:17  ·  61 sec  ·  ~147 words
VISUAL: [side-by-side] Left: a speech bubble "Agile means no planning, no documents, no design" crossed out. Right: three corrected cards: "Plan every iteration", "Document what readers use", "Design deliberately".
MOTION: The crossed-out bubble appears on "no planning"; the three corrected cards appear on "plan", "document" and "design".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Quote "working software over comprehensive documentation".
NARRATION: Mistake three is reading agile as no planning, no documentation and no design. The manifesto says working software is valued more than comprehensive documentation. It does not say documentation has no value. Agile teams plan every iteration, document what readers will actually use, and design deliberately, keeping the design simple and refining it as they learn. Imagine telling the Pulse sponsor that the team has no plan because it is agile. That would be a quick way to lose a project. The honest statement is that the team plans in layers, with a rough view of the whole project and a detailed view of the next iteration. A related error is thinking agile removes roles. Agile teams need clear, well understood roles, even when nobody dictates tasks, because people must know who decides what to build next, who clears obstacles, and who writes and tests the code.
TRANSITION: Dissolve.

### Scene 59  ·  58:17 to 59:22  ·  64 sec  ·  ~155 words
VISUAL: [side-by-side] Left: two prototypes, one labeled "throwaway" with a trash can, one labeled "evolutionary" growing into a building. Right: two myth cards crossed out: "Scrum has no roles" and "DevOps is one tool".
MOTION: The trash can appears on "discarded after it has taught the team"; the building on "becomes the system"; the myth cards on "no roles" and "one tool".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "product owner", "Scrum Master" and "developers". Spell out "Disciplined Agile Delivery" and "Scaled Agile Framework" if mentioned.
NARRATION: Mistake four is confusing the two kinds of prototype. A throwaway prototype is discarded after it has taught the team something. An evolutionary prototype becomes the system. If you show a throwaway model without saying so, stakeholders end up believing the system is almost finished, and that is the expectations pitfall of rapid application development. Mistake five is repeating myths about Scrum and DevOps. Scrum has defined roles, the product owner, the Scrum Master and the developers, and a self-managing team. It does not mean no leader and no structure. DevOps is a set of practices that join development and operations. It is not a single tool, and scaling frameworks such as Disciplined Agile Delivery and the Scaled Agile Framework are not its only forms. If you only remember one habit from this segment, make it this. When you name a method, say what it assumes, what it costs, and what it protects you from.
TRANSITION: Dissolve.

## SEGMENT 14 [summary]: Summary and what comes next
### Scene 60  ·  59:22 to 60:20  ·  59 sec  ·  ~142 words
VISUAL: [timeline] A summary timeline across the lecture: three decompositions, structured, RAD, object-oriented, agile, XP Scrum DevOps, custom and UP, choosing.
MOTION: Each stop lights up on "decomposition", "structured", "agile" and "choosing"; the Pulse whiteboard shrinks into the corner on "five questions".
AVATAR: Full-screen presenter, warm and direct.
CAPTION NOTES: Spell "Agile Manifesto" and "Unified Process".
NARRATION: Let's pull it together. A methodology is a recipe for carrying out the life cycle, and methodologies differ in two independent ways. What do they model first, processes, data or objects? And how do they arrange the work in time? Structured methods such as waterfall and parallel development are predictive, and they shine when requirements and technology are stable. Rapid application development, with phased delivery and two kinds of prototype, gets something real to users sooner. Object-oriented analysis and design models objects that hold data and behavior. Agile methods rest on four values and twelve principles, and Extreme Programming, Scrum and DevOps govern engineering practice, team organization and delivery. Custom methodologies mix and adapt, and the Unified Process offers four phases and ten workflows. To choose, ask the five questions about clarity, uncertainty, schedule, team size and users, and show your reasoning.
TRANSITION: Dissolve.

### Scene 61  ·  60:20 to 61:19  ·  59 sec  ·  ~143 words
VISUAL: [slide] Preview card for Lecture 4B "Requirements determination" with five technique icons: interview, workshop, questionnaire, document, observation.
MOTION: The 4B card slides in on "requirements determination"; the five icons appear on "interviews", "workshops", "questionnaires", "documents" and "observation".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Say "Lecture four B". Expand "JAD" as "Joint Application Development" if mentioned.
NARRATION: Next time, in lecture four B, we go deep on the step that every method depends on. Requirements determination is the work of finding out what a system must do and how well it must do it, then writing that down so a team can build and test against it. You will learn the difference between functional and non-functional requirements, how to write requirements that can be tested, and five ways of gathering them. Those are interviews, Joint Application Development workshops, questionnaires, reading existing documents, and observation. We will also look at storyboarding, prototyping, and where artificial intelligence tools help and where they quietly hurt. Before then, open the methodology picker and try it on a project idea of your own. Whatever method you choose, you will still need to know what to build, and that is the question lecture four B answers.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Systems development methodologies" with the lecture and week identifiers
- Recipe analogy card: "Life cycle = ingredients. Methodology = recipe."
- Three decompositions: "Process-centered: processes", "Data-centered: data", "Object-oriented: objects with data and behavior"
- Two axes on the Pulse whiteboard: "What we model first" and "How we arrange the work in time", with "predictive" and "adaptive"
- Structured methods: "Waterfall: phases once, approved baselines" and "Parallel: general design, subprojects, integration"
- RAD comparison: "Phased", "Evolutionary prototyping", "Throwaway prototyping", with "what is built early" and "what happens to it"
- Object-oriented traits: "Use-case driven", "Architecture-centric: functional, structural, behavioral views", "Iterative and incremental"
- Agile Manifesto values, quoted exactly, and the twelve principles grouped into four themes in our own words
- XP values: communication, simplicity, feedback, courage; Scrum roles: product owner, Scrum Master, developers
- DevOps practices: continuous integration, continuous delivery, continuous deployment, monitoring and logging, infrastructure as code
- UP phases: Inception, Elaboration, Construction, Transition; engineering and supporting workflows
- Five choosing questions: clarity, uncertainty, schedule, team size, users; two adjustments: live releases, signed-off documents
- Worked example table: five PBMS workstreams with their method and reason
- Common mistakes: two axes mixed up, choice by fashion, agile means no planning, prototype confusion, Scrum and DevOps myths

## ASSETS NEEDED
- Export the diagrams from the site: w04a-three-decompositions.svg, w04a-waterfall-vs-iterative.svg and w04a-unified-process.svg
- Screen-record the methodology-picker widget: load the PBMS booking core situation, move each slider, show the re-ranked bars, then switch on the month-five change and play the timeline
- Build the running Pulse Fitness whiteboard that grows across the lecture: the two axes, the Booking class with its seven states, the constraint cards and the five-row workstream table
- B-roll or illustrations: a conference table with a circled calendar date, a front-desk associate looking at paper check-in sketches, a sprint board, a delivery pipeline with an automated test gate
- A short animation of a pseudocode test failing and then passing, for the test-first scene
- A looping animation of a Scrum sprint: backlog, planning, daily meeting, review and retrospective

## CHAPTER LIST
- 00:00 Cold open: How are we going to build this?
- 01:12 What you will be able to do
- 02:11 Methodologies and three ways to decompose a problem
- 06:51 Structured methodologies: waterfall and parallel development
- 12:24 Rapid application development: phased, prototyping and throwaway
- 18:01 Pause and try: which variant fits?
- 21:35 Object-oriented analysis and design
- 26:04 Agile development: the manifesto and its principles
- 32:46 Extreme Programming, Scrum and DevOps
- 39:19 Custom methodologies, the Unified Process and choosing a method
- 45:55 Pause and try: choose a method for weekly improvements
- 49:24 Pulse Fitness worked example: choosing methods for PBMS
- 56:20 Common mistakes
- 59:22 Summary and what comes next

