# Week 07 · Lecture A script: Behavioral modelling: activity diagrams and sequence diagrams

STATUS: deck-based
WORDS: 7916
RUNTIME: 58:36

## SEGMENT 1 [cold-open]: Two questions the use case could not answer
### Scene 1  ·  00:00 to 01:13  ·  73 sec  ·  ~177 words
VISUAL: [slide] Title card "Behavioral modelling", then the finished Cancel a Booking use case on a clean page, with two sticky notes appearing beside it, one from a studio manager and one from a developer.
MOTION: Title builds in on "Pulse Fitness"; the first sticky note slides in on "studio manager"; the second slides in on "developer"; both notes pulse on "neither answers".
AVATAR: Full-screen presenter for the first sentences, then picture-in-picture bottom-right. Warm and direct.
CAPTION NOTES: Spell "Pulse Fitness" and "Harbor" exactly. No acronyms in this scene.
NARRATION: The Cancel a Booking use case is finished. It is numbered, it is tidy, and everyone has signed it off. Two people read it on the same afternoon. The studio manager at Harbor asks one question. When a member cancels and someone is waiting, does the waiting member hear about the seat before or after the cancelling member gets a receipt? Does one wait for the other? The developer asks something different. Which object actually decides that a booking can be cancelled? Is it the screen, the booking, or the class? You look back at the use case, and you look at the class diagram. Neither one answers either question. The use case tells you what the system does. The class diagram tells you what the system knows. Nothing you have drawn so far shows who does each step, what can happen at the same time, or which objects talk to which. Today you learn the two diagrams that answer exactly those questions, and by the end you will draw both for one Pulse Fitness use case.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:13 to 02:16  ·  63 sec  ·  ~152 words
VISUAL: [slide] Four objectives appear one at a time on a clean card, each with a small diagram icon beside it.
MOTION: Each objective builds in on its number; the activity icon glows on "activity diagram"; the sequence icon glows on "sequence diagram".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Spell "activity diagram" and "sequence diagram" as two words each. Expand UML as Unified Modeling Language on first use if not already expanded.
NARRATION: By the end of this lecture you should be able to do four things. First, draw an activity diagram for a use case, with actions, decisions, merges, forks, joins, final nodes and swimlanes, and use each of them correctly. Second, draw a sequence diagram for one scenario, with lifelines, activations and the different kinds of message, and with the alt, opt, loop and par fragments. Third, say when you would reach for an activity diagram, a sequence diagram, or the state machine diagram that comes next lecture, and what question each one answers. Fourth, derive both diagrams from the flows of one use case, and check that every action has messages behind it and every decision shows up in both. Both diagrams belong to the Unified Modeling Language, or UML, and both are the raw material that design work will use in a few weeks. Let us start with why they exist.
TRANSITION: Cut.

## SEGMENT 3 [content]: What behavioral models add
### Scene 3  ·  02:16 to 03:24  ·  68 sec  ·  ~164 words
VISUAL: [side-by-side] Left, the Pulse Fitness use-case diagram. Right, the class diagram with Booking and ClassSession. A question mark floats between the two.
MOTION: Left panel highlights on "who wants what"; right panel highlights on "what the system must know"; the question mark grows on "the order".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "ClassSession" and "Booking" as classes, one word each.
NARRATION: Take stock of what you have drawn so far. The use-case model says who wants what from the system. A member books a class, an associate checks someone in, a coordinator logs a fault. The class model says what the system must know. A Booking has a status, a ClassSession has a capacity, and one session has many bookings. Those are two good views, and they are still incomplete. Neither tells you the order in which things happen. Neither tells you which steps are done by a person and which by the system. Neither tells you which steps are independent, so they could run at the same time, and which must wait for each other. And neither tells you which objects pass information to which. A use case lists steps in prose, and prose hides all of that. It is easy to read a numbered list and feel that you understand it, when in fact three readers have three different pictures in their heads.
TRANSITION: Push.

### Scene 4  ·  03:24 to 04:30  ·  66 sec  ·  ~159 words
VISUAL: [slide] A three-row table that builds one row at a time: activity diagram, sequence diagram, state machine diagram, each with the question it answers.
MOTION: Row one builds on "the process"; row two builds on "one scenario"; row three builds on "one object" and gets a greyed Next lecture tag.
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "state machine diagram" as three words. No acronyms.
NARRATION: Behavioral models fill that gap. A behavioral model shows how a system acts over time, as opposed to what it contains. In the Unified Modeling Language there are three you need, and each answers a different question. The activity diagram answers, what are the steps of this process, who does each one, and what can happen at the same time? Its unit of attention is a process, usually one use case across several parties. The sequence diagram answers, which objects exchange which messages, in what order, in this scenario? Its unit of attention is one scenario, drawn as a conversation. The state machine diagram, which is next lecture, answers a third question. What can happen to this one object, given where it is in its life? Its unit of attention is a single object across many scenarios. Keep that table in your head, because choosing the right diagram is half of the skill. Today we cover the first two.
TRANSITION: Dissolve.

### Scene 5  ·  04:30 to 05:36  ·  66 sec  ·  ~159 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard begins. The Cancel a Booking use case is written out as a numbered list, with the alternate flow underneath in a different colour.
MOTION: Steps write themselves in on "chooses Cancel", "checks the booking" and "sets it to Cancelled"; a clock icon appears on "same time"; the alternate flow slides in on "already started".
AVATAR: Picture-in-picture bottom-right, narrating like reading aloud.
CAPTION NOTES: Spell "Cancel a Booking" with capital letters as a use case name. Spell "Waitlisted" and "Confirmed" as status values.
NARRATION: Every example today comes from one use case, Cancel a Booking, so let me read it to you. The member chooses Cancel on a booking. The system checks that the booking can be cancelled. The system sets the booking to Cancelled. If the booking held a seat and a waitlist exists, the system confirms the first waitlisted booking and tells that member. At the same time, the system sends the cancelling member a receipt. Then there is one alternate flow, labelled two a. If the booking is Confirmed and the class has already started, the system refuses, shows the reason, and changes nothing. This is a small use case, but it has everything we need. It has a decision, it has two things that could happen at the same time, it has three different parties, and it has a refusal path that must leave everything untouched. Keep this whiteboard in mind, because it will grow through the whole lecture.
TRANSITION: Push.

### Scene 6  ·  05:36 to 06:45  ·  69 sec  ·  ~167 words
VISUAL: [side-by-side] Left, a small Booking state machine excerpt with two transitions into Cancelled. Right, a yellow card listing two assumptions: the receipt and the seat-opened message.
MOTION: The left transitions glow on "before class start"; the second glows on "no time guard"; the yellow card slides in on "assumptions".
AVATAR: Picture-in-picture bottom-right, careful and honest.
CAPTION NOTES: Spell "Waitlisted", "Confirmed", "Cancelled". Say "memberCancels" as member cancels.
NARRATION: Where do those rules come from? From the canonical Booking state machine that the whole course shares. Two of its transitions matter here. A Confirmed booking becomes Cancelled when the member cancels, but only before the class starts. A Waitlisted booking becomes Cancelled when the member cancels, with no time guard at all. So the use case and the state machine agree that a confirmed booking has a deadline and a waitlisted one does not. Be honest about the edges of what we know, though. The case packet says nothing about notifications. The receipt and the seat-opened message are our assumptions for this exercise, and in a real project you would confirm them with the stakeholders. When a case leaves a gap, name the gap, label your assumption, and keep going. A diagram that hides an assumption is worse than a diagram that states it. Later in the lecture we will collect these assumptions in one list, so a reviewer can accept or reject each one separately.
TRANSITION: Dissolve.

### Scene 7  ·  06:45 to 07:48  ·  63 sec  ·  ~152 words
VISUAL: [flow-animation] One numbered step of the use case on the left splits into an action box on one side and two message arrows on the other, then the same happens for the next steps.
MOTION: The step number lifts out on "every numbered step"; the action box drops in on "an action"; the arrows draw on "one or more messages".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "Lecture eight A" for the balancing preview. Spell "balancing".
NARRATION: Here is a habit that will serve you for the rest of the course. Treat the use case as the source, and the two diagrams as views of it. Every numbered step in the main flow should show up as an action in the activity diagram, and as one or more messages in the sequence diagram. Every alternate flow that changes what happens next should show up as a decision in the activity diagram, and as a fragment in the sequence diagram. If a step appears in one place and not another, something is wrong, and it is much cheaper to find that now than after the code exists. In lecture eight A, this habit becomes a formal check called balancing, where you compare the models against each other and against the class diagram. Start building the habit today, and balancing will feel like a small step instead of a new technique.
TRANSITION: Cut.

### Scene 8  ·  07:48 to 08:12  ·  24 sec  ·  ~59 words
VISUAL: [slide] Recap card: "Behavioral models show how a system acts. Activity: process, who, parallel. Sequence: one scenario, messages in order. Use case is the source."
MOTION: Lines build on "process", "messages in order" and "source".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Keep the recap card words exactly as shown.
ROLE: recap
NARRATION: Quick recap. Use cases and class diagrams do not show who does a step, what runs together, or which objects talk. Behavioral models do. The activity diagram follows a process, and the sequence diagram follows the messages of one scenario. Treat the use case as the source, and make sure every step and every decision appears in both diagrams.
TRANSITION: Cut.

## SEGMENT 4 [content]: Activity diagrams: the notation
### Scene 9  ·  08:12 to 09:31  ·  79 sec  ·  ~192 words
VISUAL: [slide] A plain flowchart on the left, then the same chart redrawn as an activity diagram on the right with a fork bar and swimlane labels added.
MOTION: The flowchart fades in on "flowchart"; the fork bar draws on "at the same time"; lane labels slide in on "who is responsible".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "flowchart" as one word. No acronyms.
NARRATION: An activity diagram looks a lot like a flowchart, and it is fair to start there. It has a start, steps, decisions and an end. Business analysts use it for things like a passenger checking in for a flight, a customer withdrawing cash from a machine, or an application moving through an approval. Two features make it more useful than a flowchart for analysis. First, it can show steps that happen at the same time. A flowchart forces you into one line, and real processes are rarely one line. Second, it can show who is responsible for each step, by grouping the steps into lanes. Together those two features let the diagram describe a business process from the business point of view, without any mention of programs. It also scales well, because you can draw one diagram for a whole process and then zoom into any single action with a diagram of its own. A manager who has never seen a class diagram can still read it, check it, and tell you that the real process is different. That conversation, a stakeholder correcting a diagram, is the main reason the diagram exists.
TRANSITION: Push.

### Scene 10  ·  09:31 to 10:31  ·  60 sec  ·  ~145 words
VISUAL: [diagram-build] The activity notation sheet w07a-activity-notation builds in panel by panel. First panel one: the initial dot, an action, a final bullseye.
MOTION: The dot appears on "filled dot"; the action box draws on "rounded rectangle"; the bullseye appears on "activity final".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "w07a-activity-notation" only on the asset list, not in captions. Say "Check the booking" as the example action.
NARRATION: Let us build the vocabulary. The activity starts at the initial node, a filled dot, with one flow leaving it. A step of work is an action, drawn as a rounded rectangle. Name every action with a verb and an object, so Check the booking, not Booking check, and not just Booking. Arrows between nodes are control flows, and they move the process from one step to the next. There are two kinds of ending. The activity final node, a bullseye, ends the whole activity the moment a token reaches it, whatever else might still be running. The flow final node, a circle with a cross, ends only the path it sits on, and the others carry on. Most of the time you will use the bullseye. The flow final is for the rarer case where one parallel path is simply abandoned while another continues.
TRANSITION: Dissolve.

### Scene 11  ·  10:31 to 11:36  ·  64 sec  ·  ~155 words
VISUAL: [diagram-build] A decision diamond appears with two guarded arrows, seats available and class full, leading to Confirm booking and Join waitlist.
MOTION: The diamond draws on "one flow in"; the two guards appear on "square brackets"; a green check and a red cross flash on "exclusive" and "complete".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "seats available" and "class full" as written in the guards. Spell "Waitlisted".
NARRATION: Now the decision node. It is a diamond with one flow coming in and several going out, and each outgoing flow carries a guard in square brackets. Think of Book a Class. After the capacity check, one flow is labelled seats available and leads to confirming the booking. The other is labelled class full and leads to the waitlist. Exactly one of those is taken. That gives you two rules for guards. They must be exclusive, so two guards are never true together. And they must be complete, so every possible situation is covered and the process never gets stuck. If you have many cases, you can label one flow else, which means everything not covered above. Notice something nice here. Those two flows are exactly the Requested to Confirmed and Requested to Waitlisted transitions of the Booking state machine. The activity diagram and the state machine are describing the same rules from different angles.
TRANSITION: Push.

### Scene 12  ·  11:36 to 12:48  ·  72 sec  ·  ~174 words
VISUAL: [side-by-side] Left, a decision diamond with one flow in and two out. Right, a merge diamond with two flows in and one out, with a small token animation travelling through each.
MOTION: The left token splits to one side on "picks exactly one"; the right tokens enter and one leaves on "does not wait"; a stop sign is crossed out on the merge.
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "merge node". No acronyms.
NARRATION: The merge node is the mirror image of the decision, and it looks the same, a diamond. A decision has one flow in and several out. A merge has several flows in and one out. Its job is to bring alternative paths back together so the process can carry on in one line. And here is the property that you must remember. A merge does not wait. Whichever token arrives first goes straight through. That is exactly what you want after a decision, because only one of the alternative paths was ever taken, and there is nothing to wait for. If you ever feel the urge to make a merge wait, stop and ask whether you really have parallel paths, because then you want a join. In the Cancel a Booking diagram, the path that promotes a waiting member and the path that skips promotion are alternatives. Only one is ever taken, so they rejoin at a merge. If you put anything else there, the process would wait for a path that never ran.
TRANSITION: Dissolve.

### Scene 13  ·  12:48 to 13:54  ·  67 sec  ·  ~161 words
VISUAL: [flow-animation] A thick fork bar splits one token into two, labelled Send receipt and Decide on promotion, and a join bar below holds the first token until the second arrives.
MOTION: The token duplicates on "copies the token"; the first token stops at the join on "waits"; both release as one on "then continues".
AVATAR: Picture-in-picture bottom-right, clear and unhurried.
CAPTION NOTES: Spell "fork" and "join". Say "token" slowly.
NARRATION: Now the part students find hardest, fork and join. A fork is a thick bar with one flow in and several out, and it starts all of the outgoing flows at once. A join is a thick bar with several flows in and one out, and it waits until every incoming flow has arrived. The picture that helps is a token, a counter that moves along the arrows. A fork copies the token, one per outgoing flow. A decision sends the token down exactly one flow. A merge lets any token through. A join holds the first token until one has arrived on every incoming flow, and then releases a single token. In Cancel a Booking, sending the receipt and deciding about promotion are independent. Neither needs the other. So a fork starts both, and a join afterward waits until both are done. The diagram does not care which finishes first, and that freedom is exactly what a flowchart cannot express.
TRANSITION: Push.

### Scene 14  ·  13:54 to 14:17  ·  23 sec  ·  ~55 words
VISUAL: [slide] Recap card: "Decision: one in, pick one. Merge: never waits. Fork: start all. Join: wait for all. Activity final: ends everything."
MOTION: Lines build on "pick one", "never waits" and "wait for all".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Keep the recap card words exactly as shown.
ROLE: recap
NARRATION: Recap. An action is a verb and an object. A decision picks exactly one guarded flow, and guards must be exclusive and complete. A merge brings alternatives together and never waits. A fork starts every outgoing flow, and a join waits for all of its incoming flows. The activity final node ends the whole activity.
TRANSITION: Cut.

## SEGMENT 5 [content]: Swimlanes and building an activity diagram
### Scene 15  ·  14:17 to 15:19  ·  62 sec  ·  ~151 words
VISUAL: [diagram-build] Three empty vertical lanes appear, labelled Member, PBMS and Next in line. Two actions drop into the correct lanes.
MOTION: Lanes slide in on "three parties"; the receipt action drops into the PBMS lane on "performs it"; a red arrow marks a wrong placement on "benefits from it".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand PBMS as Pulse Booking and Membership System on first use. Spell "Next in line".
NARRATION: A swimlane answers the question, who is responsible? A lane is a party, which might be an actor, a department or a system. In our diagram there are three. The Member, the Pulse Booking and Membership System, which we call PBMS, and the waitlisted member, whom we label Next in line. Here is the placement rule. Put each action in the lane of the party that performs it, not the party that benefits from it. Send receipt to member is done by the system, so it sits in the PBMS lane, even though the member is the one who receives it. Read seat message is done by the waiting member, so that is a third lane. The member could not do the first and the system could not do the second. Placing actions by who does them, and not by who cares about them, keeps the diagram honest about real responsibility.
TRANSITION: Push.

### Scene 16  ·  15:19 to 16:25  ·  66 sec  ·  ~159 words
VISUAL: [whiteboard] The running whiteboard adds a lane view. Arrows crossing from the Member lane to the PBMS lane are highlighted in orange.
MOTION: The first crossing arrow glows on "hand-off"; the second glows on "crosses a lane"; a small clock icon shows on "delay".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "hand-off" with a hyphen. No acronyms.
NARRATION: Lanes do something subtle and valuable. Every flow that crosses a lane boundary is a hand-off, a moment when work passes from one party to another. And hand-offs are exactly where processes go wrong. A request waits in an inbox, a message is not seen, an assumption changes between two people. At Pulse Fitness, the first hand-off in Cancel a Booking is the member pressing Cancel, which hands control to the system. The second is the system telling a waiting member about a seat, which hands control to a person who may not be looking at their phone for an hour. When you review a swimlane diagram with a stakeholder, put your finger on each crossing arrow and ask, what happens if this takes a long time, or never happens? You will find requirements that nobody had written down. A hand-off with no owner is a requirement waiting to be discovered, and discovering it on paper costs almost nothing.
TRANSITION: Dissolve.

### Scene 17  ·  16:25 to 17:26  ·  61 sec  ·  ~148 words
VISUAL: [slide] A numbered recipe builds one line at a time: scope, list actions, identify parties, order, decisions and endings, check against the use case.
MOTION: Each line builds on its number; the sixth line gets a check mark on "check against the use case".
AVATAR: Picture-in-picture bottom-right, methodical.
CAPTION NOTES: Spell "use case" as two words.
NARRATION: Here is a recipe that works every time. One, scope. Choose a single use case, and write down the trigger and the possible endings. Two, list the actions. Walk through the main flow and each alternate flow, and write each step as a verb and an object. Three, identify the parties, because each party becomes a lane. Four, order the actions, and at every step ask whether this has to wait for the previous step, or could it happen at the same time. Independent steps get a fork. Five, turn each alternate flow into a decision with guards that are exclusive and complete, and make sure every path has an ending. Six, check the diagram against the use case. Every numbered step should be there, and nothing should be in the diagram that the use case never mentions. Follow those six steps and a diagram almost draws itself.
TRANSITION: Push.

### Scene 18  ·  17:26 to 18:26  ·  60 sec  ·  ~145 words
VISUAL: [side-by-side] Left, a small activity diagram of Book a Class with an action Verify active membership on the main path. Right, the same diagram with a decision after the capacity check leading to Join waitlist.
MOTION: The left action glows on "always on the path"; the right decision glows on "extension point"; an include arrow and an extend arrow fade in on "week five".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell «include» as include and «extend» as extend. Say "week five" in words.
NARRATION: Week five taught two use-case relationships, and you will meet them again here. An included use case is mandatory, reusable behavior of the base use case. In an activity diagram it appears as an action that is always on the path. In Book a Class, Verify active membership happens every single time, so it is a plain action in the main line. An extending use case is optional or conditional behavior added at an extension point. In an activity diagram it appears behind a decision. In Book a Class, Join waitlist happens only when the capacity check finds the class full, so it sits behind a guard. This is a good consistency check between your models. If the use case diagram says extend, and the activity diagram shows the behavior on the main path with no decision, then one of your two diagrams is wrong.
TRANSITION: Dissolve.

### Scene 19  ·  18:26 to 19:26  ·  59 sec  ·  ~143 words
VISUAL: [side-by-side] Left, an action reading Handle cancellation, marked too high. Right, an action reading Call UPDATE on the bookings table, marked too low. Centre, Set booking to Cancelled, marked right.
MOTION: The left action gets a red tag on "hides the decisions"; the right gets a red tag on "gone down to design"; the centre gets a green tag on "studio manager".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Set booking to Cancelled" exactly.
NARRATION: How much detail belongs in an analysis activity diagram? Use a simple test. Could the studio manager tell you whether this diagram is right? If an action says Call UPDATE on the bookings table, you have gone down into design, and the manager cannot judge it. If one action says Handle cancellation, you are too high, and you have hidden the decisions that the diagram exists to expose. Set booking to Cancelled is about right. It names a business fact that a manager recognises. One more reminder, which links to next lecture. Actions are verbs, because they are things somebody does. States are conditions that last for a while, like Confirmed, and they get adjectives or past participles. If you catch yourself drawing Check capacity as a state, you are really drawing an activity diagram, and it is better to know that early.
TRANSITION: Push.

### Scene 20  ·  19:26 to 19:54  ·  28 sec  ·  ~68 words
VISUAL: [slide] Recap card: "Lane: who does it. Hand-offs show risk. Six-step recipe. Include is an action, extend is behind a decision."
MOTION: Lines build on "who does it", "risk" and "behind a decision".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Keep the recap card words exactly as shown.
ROLE: recap
NARRATION: Recap. A lane holds the actions of the party that performs them. Every crossing between lanes is a hand-off, so review those first. Build the diagram in six steps, from scope to checking against the use case. An included use case is an action on the main path, an extending use case sits behind a decision, and the level of detail should be one a stakeholder can judge.
TRANSITION: Cut.

## SEGMENT 6 [pause]: Pause and try: a merge where a join belongs
### Scene 21  ·  19:54 to 22:15  ·  141 sec  ·  ~51 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A small activity diagram: after a fork, the receipt path and the promotion path flow into a merge diamond, then to the final node. A countdown clock sits in the corner.
MOTION: The diagram fades in on "merge diamond"; the clock starts on "pause the video".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "merge" and "join". No acronyms.
PAUSE: 120
QUESTION: A teammate draws the Cancel a Booking activity so that after the fork, the receipt path and the promotion path meet at a merge before the final node. What can go wrong, and what should replace the merge?
REVEAL: A merge never waits, so the activity can end or move on as soon as the first path arrives, before the other path has finished. If both paths arrive, the flow after the merge runs twice. Replace the merge with a join, which waits for both paths and then releases one flow.
NARRATION: Pause the video and try this. Your teammate has drawn Cancel a Booking so that, after the fork, the receipt path and the promotion path meet at a merge diamond before the final node. Think about the token. What goes wrong? And what should replace the merge? You have two minutes.
TRANSITION: Push.

## SEGMENT 7 [content]: Sequence diagrams: lifelines, messages and activations
### Scene 22  ·  22:15 to 23:26  ·  71 sec  ·  ~171 words
VISUAL: [side-by-side] Left, the pause diagram with the merge struck through and a join bar drawn in. Right, a token animation showing the first token passing a merge while the second is still working.
MOTION: The merge is struck through on "never waits"; the join bar draws on "waits for both"; the second token catches up on "runs twice".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "merge" and "join". No acronyms.
NARRATION: Here is the answer to the pause question. A merge never waits. With a merge before the final node, the first token to arrive goes straight through, and the activity reaches its final node while the other path is still working. In a diagram that ends the whole activity, so a receipt that has not been sent, or a seat that has not been given to the waiting member, could simply be abandoned. If both tokens do arrive, the flow after the merge runs once for each of them, so the end would be reached twice. What you want is a join, which holds the first token until the second arrives, and then releases exactly one. Notice the symmetry in the real diagram. Two alternative paths, promote or skip, rejoin at a merge, because only one of them ever ran. Two parallel paths, receipt and promotion, rejoin at a join, because both always run. Same shape of problem, opposite answer, and the question that decides it is whether both paths run.
TRANSITION: Dissolve.

### Scene 23  ·  23:26 to 24:27  ·  62 sec  ·  ~149 words
VISUAL: [diagram-build] The sequence diagram anatomy sheet builds in. First only the two head boxes and their dashed lifelines appear, with a downward arrow labelled time.
MOTION: Head boxes appear on "across the top"; lifelines draw down on "dashed line"; the time arrow draws on "runs down".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "lifeline" as one word. No acronyms.
NARRATION: Now the second diagram. A sequence diagram shows one scenario as a conversation. The participants are placed in a row across the top of the page, and each one hangs a dashed vertical line below its head box. That line is its lifeline, and it stands for that participant over time. Time runs down the page, so a message that is higher up happens earlier than one below it. Messages are horizontal arrows between lifelines. Say that again in your head, because a common slip is to get it backward. The participants are spread across the page, the lifelines run down the page, and the messages cross sideways. It is easy to remember if you think of a script for a play with the speakers in columns. The first line is at the top, the last is at the bottom, and each arrow says who is speaking to whom.
TRANSITION: Push.

### Scene 24  ·  24:27 to 25:43  ·  76 sec  ·  ~184 words
VISUAL: [diagram-build] An actor stick figure and three head boxes appear: colon MemberApp, b colon Booking, colon ClassSession. Labels point to the name and class parts.
MOTION: The stick figure draws on "outside the system"; the b colon Booking label splits on "name and class"; the colon ClassSession label glows on "no name".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "b colon Booking" and "colon ClassSession" in captions as typed. Spell "MemberApp".
NARRATION: There are two kinds of participant. An actor is outside the system. It might be a person, another system, or a device that sends or receives messages. The Member is an actor, and so would a payment gateway be. An object is something inside the system that takes part, like a Booking, a ClassSession, or a screen. The head box of an object is labelled with a name, a colon and a class. So in b colon Booking, b is the name of one particular booking and Booking is its class. In colon ClassSession, there is no name, because the diagram does not need to talk about that session by name. Analysis diagrams usually add a participant for the screen or service the actor deals with, such as the MemberApp. The member never speaks to a Booking directly. They press a button on a screen, and the screen speaks to the objects. Drawing that screen is honest about how the system will be used. It also gives the developers a place to hang the screen logic, apart from the business rules in the objects.
TRANSITION: Dissolve.

### Scene 25  ·  25:43 to 26:55  ·  72 sec  ·  ~174 words
VISUAL: [diagram-build] The six message kinds are drawn one after another between lifelines: synchronous call, asynchronous, reply, self message, create, destroy cross.
MOTION: Each arrow draws on "solid with a filled head", "open head", "dashed", "loops back", "new head box" and "cross"; the cross glows alone on "one object".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "synchronous" and "asynchronous". No acronyms.
NARRATION: Now the messages. A synchronous call is a solid line with a filled arrowhead, and it means the sender waits until the receiver has finished. An asynchronous message has an open arrowhead, and the sender carries on without waiting. A reply is a dashed line with an open arrowhead, and it carries a result back to the caller. A self message is an arrow that loops back to the same lifeline, and it means an object is calling one of its own operations. A create message is a dashed arrow that ends on a head box drawn lower down the page, because the new object only comes into existence at that moment. And the destroy symbol is a cross at the bottom of a lifeline. A word of warning about that last one. It ends the lifeline of one object. It does not end the whole interaction. The interaction simply stops when you stop drawing messages. Students sometimes put a destroy cross to mean the sequence is over, and that says something quite different.
TRANSITION: Push.

### Scene 26  ·  26:55 to 28:03  ·  67 sec  ·  ~163 words
VISUAL: [side-by-side] Left, a message labelled cancel now sent to b colon Booking. Right, the Booking class box with an operation cancel listed. A second pair shows holdSeat sent to ClassSession and the class box with no such operation, marked in red.
MOTION: The left arrow glows on "operation name"; the class box matches on "must exist"; the red box flashes on "one model is wrong".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Say "cancel now" for the call cancel with the argument now. Spell "holdSeat" as one word. Say "Lecture eight A".
NARRATION: Each message is labelled with an operation name and its arguments. In our diagram, the screen sends cancel with the argument now to the booking. That label is a promise about design. Whatever receives a message must have that operation on its class. If the sequence diagram sends holdSeat to a ClassSession, and the class diagram gives ClassSession no such operation, then one of your two models is wrong. Either the class is missing an operation, or the message is not what you meant. Lecture eight A calls this check balancing, and it is one of the main reasons to draw sequence diagrams at all. They are the bridge from the use case to the operations on classes. The thin rectangles you see on lifelines are activations, and they show when an object is busy. A call starts an activation, and the reply ends it. Draw them when they make clear who is waiting for whom, and do not agonise over them otherwise.
TRANSITION: Dissolve.

### Scene 27  ·  28:03 to 28:25  ·  22 sec  ·  ~53 words
VISUAL: [slide] Recap card: "Participants across, time down. Actor outside, object inside. Call, reply, self, create, destroy. Labels are operations."
MOTION: Lines build on "time down", "create" and "operations".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Keep the recap card words exactly as shown.
ROLE: recap
NARRATION: Recap. Lifelines run down the page and time runs downward with them. Actors are outside the system and objects are inside. Know the six message kinds, and remember that destroy ends one lifeline, not the interaction. Every message label should be an operation on the receiver's class, and activations show who is busy.
TRANSITION: Cut.

## SEGMENT 8 [content]: Fragments: decisions and repetition in a sequence diagram
### Scene 28  ·  28:25 to 29:28  ·  63 sec  ·  ~152 words
VISUAL: [diagram-build] A rectangle with a small tag appears over part of a sequence diagram. The tag reads alt, and a guard in brackets appears beside it.
MOTION: The box draws on "wraps part of the interaction"; the tag appears on "operator"; the guard fades in on "square brackets".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "combined fragment". Spell "alt", "opt", "loop" and "par" in lowercase.
NARRATION: A sequence diagram shows one scenario, but real use cases branch. A combined fragment is how a sequence diagram handles that. It is a labelled box drawn around part of the interaction, and it tells you how to read the messages inside it. The operator sits in a small tag at the top left corner. The guard is written in square brackets inside the box. When a fragment has several operands, a dashed horizontal line separates them. There are four operators you will use again and again in analysis. Alt means one of several paths. Opt means maybe. Loop means repeat. Par means no required order. Each answers a question that a plain list of messages cannot. A plain list says what happens, and a fragment says whether, how often, or in what order. And it keeps the whole thing on one page, so a reader sees the decision where it happens.
TRANSITION: Push.

### Scene 29  ·  29:28 to 30:37  ·  70 sec  ·  ~168 words
VISUAL: [diagram-build] The alt example from w07a-fragments builds in: b colon Booking calls takeSeat on s colon ClassSession in the first operand, and addToWaitlist in the else operand.
MOTION: The first operand highlights on "seats available"; the dashed line draws on "else"; the second operand highlights on "class full".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "takeSeat" and "addToWaitlist" as written. Spell "alt".
NARRATION: Start with alt, one of several paths. Exactly one operand runs, chosen by its guard, and the last operand may be labelled else. Here is a Pulse Fitness example right after the capacity check. In the first operand, guarded by seats available, the booking calls takeSeat on the class session. In the second, labelled else because the class is full, the booking calls addToWaitlist. Only one of those happens in any run. You have met this exact decision twice already. It was a decision diamond in the activity diagram, and it is the pair of transitions out of Requested in the Booking state machine. That repetition is a good sign. When three different diagrams say the same thing about the same rule, your model is probably coherent. If they disagree, you have just found a defect on paper, which is where defects are cheapest to fix. So when you draw a decision in one diagram, glance at the other two and ask whether they say the same thing.
TRANSITION: Push.

### Scene 30  ·  30:37 to 31:42  ·  65 sec  ·  ~156 words
VISUAL: [diagram-build] The Cancel a Booking sequence fragment area: an opt box inside an opt box, with ClassSession and next Booking lifelines.
MOTION: The outer opt draws on "held a seat"; the inner opt draws on "nested"; the guard on the inner box glows on "next booking exists".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "nextInLine" as one word. Spell "opt".
NARRATION: Opt means maybe. The contents run only if the guard is true, and otherwise nothing happens at all. It is an alt with one operand and no else. Fragments can be nested, and the Cancel a Booking diagram uses that. The outer opt is guarded by the booking having held a seat. Inside it, the screen asks the class session for nextInLine, and gets back the next booking or nothing. Then an inner opt, guarded by a next booking existing, sends confirm to that booking. Read it aloud. If the cancelled booking held a seat, find out who is next, and if someone is next, confirm them. Two questions, two boxes. Notice what the nesting prevents. A waitlisted member who cancels never reaches the outer box, so the class session is not even contacted. If the guard is false, the message is never sent, and a reader should be able to see that at a glance.
TRANSITION: Dissolve.

### Scene 31  ·  31:42 to 32:58  ·  76 sec  ·  ~184 words
VISUAL: [diagram-build] A loop box around two messages, confirm and confirmed, between s colon ClassSession and w colon Booking. A yellow tag reads Illustrative.
MOTION: The loop box draws on "repeat while true"; the two messages cycle once on "again and again"; the yellow tag appears on "illustrative".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "loop" lowercase. Say "illustrative" slowly.
NARRATION: Loop means repeat while the guard is true. Here is an illustrative example, so treat it as an exercise and not as part of the case packet. Suppose a studio manager adds several seats to a popular class. Several members may be waiting, so the system has to keep confirming the next waiting member for as long as there are seats free and members waiting. In the diagram, a loop box wraps the confirm message and its reply, with the guard seats free and waitlist not empty. Read it, and the repetition is obvious. The reason to draw a loop is to show that the repetition exists and what stops it. Without the guard, someone reading the diagram might think the confirm message is sent once, or forever. Be sparing with loops in analysis. They are most helpful when a use case really has a repeat, and the guard tells the developer exactly when to stop. If you cannot write a clear guard for a loop, that usually means the rule itself is not yet understood, and it is a question for the stakeholder.
TRANSITION: Push.

### Scene 32  ·  32:58 to 33:58  ·  60 sec  ·  ~144 words
VISUAL: [side-by-side] Left, an activity diagram fork with two paths. Right, a par fragment with two operands separated by a dashed line, labelled show receipt and confirm.
MOTION: The fork bar glows on "fork"; the par tag glows on "par"; a question mark appears over the dashed line on "which comes first".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "par" as three letters. No acronyms.
NARRATION: Par means no required order. Both operands happen, and their messages may interleave. This is the sequence diagram's version of the fork. In Cancel a Booking, showing the receipt and confirming the next member are independent, so a par fragment would have two operands, one for each. Now compare the two diagrams on this point. The activity diagram says, with a fork, that there is no order between the two paths. A sequence diagram has no fork bar. You can use par, or you can simply pick one order and draw the messages in that order. Our full diagram draws promotion first and the receipt last, because it is easier to read, and the reader should understand that the order is a drawing choice, not a rule. Whenever the activity diagram says no order, check that the sequence diagram does not accidentally claim one.
TRANSITION: Dissolve.

### Scene 33  ·  33:58 to 34:22  ·  24 sec  ·  ~58 words
VISUAL: [slide] Recap card: "alt: one of several. opt: maybe. loop: repeat while true. par: no required order."
MOTION: Lines build on "alt", "opt" and "par".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Keep the recap card words exactly as shown.
ROLE: recap
NARRATION: Recap. A combined fragment wraps part of a sequence diagram and says how to read it. Alt runs exactly one operand, opt runs its contents only if the guard is true, loop repeats while the guard is true, and par has no required order. Fragments can nest, and a sequence diagram should show only the decisions that matter.
TRANSITION: Cut.

## SEGMENT 9 [pause]: Pause and try: a waitlisted member cancels
### Scene 34  ·  34:22 to 36:36  ·  134 sec  ·  ~35 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] The Cancel a Booking sequence diagram with all message labels visible. A countdown clock sits in the corner and a sticky note reads Waitlisted member.
MOTION: The diagram fades in on "sequence diagram"; the sticky note appears on "waitlisted"; the clock starts on "pause the video".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Waitlisted" as the status value. Say "nextInLine" as written.
PAUSE: 120
QUESTION: A Waitlisted member cancels. List every message in the Cancel a Booking sequence diagram that is sent after cancel now, and say which fragments are skipped.
REVEAL: After cancel now: the self message that sets the status, the reply cancelled, and show receipt. The outer opt, guarded by the booking having held a seat, is skipped, so nextInLine and confirm are never sent. The else operand is also skipped, because the booking is cancellable.
NARRATION: Pause the video and try this. Look at the Cancel a Booking sequence diagram. A Waitlisted member cancels. List every message sent after cancel now, and say which fragments are skipped. You have two minutes.
TRANSITION: Push.

## SEGMENT 10 [content]: One use case, two diagrams
### Scene 35  ·  36:36 to 37:39  ·  63 sec  ·  ~152 words
VISUAL: [side-by-side] Left, the Cancel a Booking sequence diagram with the outer opt box greyed out. Right, a list of three messages lit up: the self message, cancelled, show receipt.
MOTION: The outer opt greys on "skipped"; the three messages light on "self message", "cancelled" and "show receipt"; a tick appears on "no class session".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "nextInLine" and "Waitlisted". Say "show receipt" as two words.
NARRATION: Here is the answer to the second pause. When a Waitlisted member cancels, the screen sends cancel now to the booking. The alt fragment takes its first operand, because a Waitlisted booking is always cancellable. The booking changes its own status with a self message, and replies cancelled. Then comes the interesting part. The outer opt is guarded by the booking having held a seat, and a Waitlisted booking never held one, so the whole box is skipped. Neither nextInLine nor confirm is sent, and the class session is never contacted. The last message is show receipt, and the else operand never runs. So the answer is three messages, the self message, the reply and show receipt, with both the opt and the else skipped. If you got there by reading the guards and not by guessing, you have understood fragments, and that is the real skill of reading any sequence diagram.
TRANSITION: Dissolve.

### Scene 36  ·  37:39 to 38:51  ·  72 sec  ·  ~174 words
VISUAL: [side-by-side] Left, a studio manager reading the activity diagram. Right, a developer reading the sequence diagram. Under each, one sentence about what they get out of it.
MOTION: The left figure highlights on "business stakeholders"; the right figure highlights on "developers"; arrows join the two on "both".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "studio manager" as two words. No acronyms.
NARRATION: When do you draw which? Use an activity diagram when your question is about the process. Who does what, what can run at the same time, where are the hand-offs? It reads well for business stakeholders, because it needs no knowledge of objects. The studio manager at Harbor can follow it with a pen in hand and say, no, the receipt does not wait for the waitlist. Use a sequence diagram when your question is about collaboration. Which object asks which, and with what information? It reads well for developers, because every message becomes an operation, and every lifeline becomes a class or a screen. For most use cases you will draw both. The activity diagram finds the steps and the decisions, and the sequence diagram assigns them to objects. If you have time for only one, ask who will read it. A stakeholder meeting wants the activity diagram. A design session wants the sequence diagram. When you need the life of a single object over time, you will want a state machine instead.
TRANSITION: Push.

### Scene 37  ·  38:51 to 40:00  ·  70 sec  ·  ~168 words
VISUAL: [flow-animation] A two-column table builds row by row, activity on the left and sequence on the right: action to messages, decision to alt or opt, fork and join to par, lane to lifeline, activity final to nothing.
MOTION: Each row slides in on "an action", "a decision", "a fork and join", "a swimlane" and "an activity final"; connecting arrows draw between the columns.
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "alt" and "opt" lowercase.
NARRATION: Here is how the two diagrams map onto each other. One action in the activity diagram becomes one or more messages in the sequence diagram, often a call and a reply. A decision with guards becomes an alt fragment, or an opt if there is only one branch, and the guards carry across unchanged. A fork and a join become a par fragment, or just one chosen order with the other path drawn later. A swimlane becomes an actor or a lifeline for the same party. A merge becomes the end of the fragment, where the alternatives rejoin. And the activity final node becomes nothing at all, because a sequence diagram simply ends when no more messages are drawn. Keep that mapping in front of you when you check your own work. If you find an action with no messages, or a guard in one diagram that you cannot find in the other, you have found something to fix. It takes a few minutes and saves hours later.
TRANSITION: Dissolve.

### Scene 38  ·  40:00 to 41:10  ·  70 sec  ·  ~168 words
VISUAL: [side-by-side] Left, the fork in the activity diagram with the words no order. Right, the sequence diagram with promotion first and the receipt last, and a small note saying one order chosen.
MOTION: The words appear on "no order"; the note appears on "one order chosen"; a thought bubble reads nextInLine on "fetch with a message".
AVATAR: Picture-in-picture bottom-right, careful.
CAPTION NOTES: Spell "nextInLine" as one word.
NARRATION: The two diagrams will not match line for line, and you should not expect them to. There are two reasons. First, the activity diagram can say no order, where the sequence diagram must pick one. After the fork, the receipt and the promotion are independent, but in the sequence diagram one of them has to be drawn first. That is a drawing choice, and not a rule of the system. Second, the activity diagram can use information that the sequence diagram has to fetch. The decision promote asks whether a waitlist exists. That is a single question on the activity diagram, but in the sequence diagram somebody has to find out, with a message called nextInLine to the class session, whose reply is the next booking or nothing. So what must match is the story. The same steps, the same decisions, the same outcomes. When two diagrams of one use case tell different stories, one of them is wrong, and the reader should not have to guess which.
TRANSITION: Push.

### Scene 39  ·  41:10 to 42:13  ·  63 sec  ·  ~153 words
VISUAL: [screen-recording] The activity-sequence-stepper widget on the lecture page, scenario one selected, showing both diagrams. Next step is pressed three times.
MOTION: The widget frame appears on "step through"; the first action lights on "Choose Cancel"; the matching message lights on "same moment".
AVATAR: Picture-in-picture bottom-right, relaxed.
CAPTION NOTES: Name the widget "activity sequence stepper". Say "scenario" as a word.
NARRATION: Let me show you a tool on the lecture page, the activity sequence stepper. It draws Cancel a Booking in both notations side by side. You pick a scenario from the list. The first is a confirmed booking, a full class, and a member waiting. You press Next step, and the same moment lights up in both diagrams. The member chooses Cancel, and the first action and the first message glow together. The system checks the booking, and the check action and the cancel now message glow together. Then the decision. You will see that the activity diagram lights a diamond, while the sequence diagram lights the alt fragment. That is the mapping from the previous scene, running in front of you. You can show only the activity diagram, only the sequence diagram, or both. A line of text under the diagrams tells you, in words, what each diagram says about the step.
TRANSITION: Dissolve.

### Scene 40  ·  42:13 to 43:19  ·  66 sec  ·  ~159 words
VISUAL: [screen-recording] The widget continues. The Predict box appears at the decision. Scenario four is then selected and stepped through to the refusal.
MOTION: The Predict box appears on "predict"; the wrong option flashes on "not quite"; the refusal path lights on "refusal".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "scenario four" in words. Spell "Predict".
NARRATION: At each decision the widget asks you to predict the branch before it shows it. Try it. Do not click Next first. Click your answer, and read why it was right or wrong. Then run all four scenarios. In scenario two nobody is waiting, so nextInLine returns nothing and the inner opt box is skipped. In scenario three a waitlisted booking is cancelled, so the outer opt is skipped. In scenario four the class has already started, so the decision takes the no flow, the alt takes its else operand, and the system refuses and shows the reason. Watch the faint parts of each diagram. At the end of any run, everything faint is a path that this scenario did not take. That is the main thing to take away. A diagram describes every path, but a single run follows one. When you design test cases later in the course, each path you saw light up is one test.
TRANSITION: Push.

### Scene 41  ·  43:19 to 43:42  ·  23 sec  ·  ~55 words
VISUAL: [slide] Recap card: "Activity for process and stakeholders. Sequence for collaboration and developers. Same story, same decisions."
MOTION: Lines build on "process", "collaboration" and "same decisions".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Keep the recap card words exactly as shown.
ROLE: recap
NARRATION: Recap. Use an activity diagram to settle process questions with stakeholders, and a sequence diagram to settle collaboration questions with developers. Map each action to messages and each decision to a fragment. The diagrams may differ in order or detail, but they must tell the same story, with the same decisions and the same outcomes.
TRANSITION: Cut.

## SEGMENT 11 [example]: Pulse Fitness worked example: documenting Cancel a Booking
### Scene 42  ·  43:42 to 44:46  ·  64 sec  ·  ~154 words
VISUAL: [whiteboard] The running whiteboard clears and shows the use case, the state machine excerpt, and an empty two-column area for the activity and sequence diagrams.
MOTION: The use case slides in on "main flow"; the state machine excerpt slides in on "Booking state machine"; the empty area pulses on "prove they agree".
AVATAR: Picture-in-picture bottom-right, focused.
CAPTION NOTES: Spell "Pulse Fitness" and "Cancel a Booking". Spell "PBMS" after expanding it.
NARRATION: Now put everything together on the Pulse Fitness worked example. We document Cancel a Booking in both notations, and then we prove that the diagrams agree with the use case, with the Booking state machine, and with the class model. Start from what we have. The main flow, four steps. The alternate flow for a class that has already started. The state machine, with Confirmed to Cancelled before class start, Waitlisted to Cancelled with no guard, and Waitlisted to Confirmed when a spot opens and the booking is next in line. And a short list of assumptions. The receipt and the seat-opened message are ours, the case packet is silent. The diagrams will be drawn from those inputs only. If we need a rule that none of them provides, we will log it as a gap and not decide silently, because a hidden decision in a diagram is exactly what stakeholders find months later.
TRANSITION: Dissolve.

### Scene 43  ·  44:46 to 45:53  ·  67 sec  ·  ~162 words
VISUAL: [diagram-build] The Cancel a Booking activity diagram w07a-cancel-activity builds in step by step, lane by lane, from the initial node to the join.
MOTION: Lanes slide in on "three lanes"; the decision appears on "cancellable"; the fork bar draws on "fork"; the join draws on "waits for both".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Next in line". Say "cancellable" slowly.
NARRATION: Here is the activity diagram. Three lanes, Member, PBMS and Next in line. The member chooses Cancel, and the flow crosses into the PBMS lane, our first hand-off. The system checks the booking, and a decision asks whether it is cancellable, meaning Waitlisted, or Confirmed with the class not yet started. On no, the system refuses and shows the reason, and an activity final node ends everything. On yes, the system sets the booking to Cancelled, and a fork starts two parallel paths. One sends the cancelling member a receipt. The other reaches a decision, promote, with the guard held a seat and waitlist exists. On yes, the system confirms the first waitlisted booking, and in the third lane the waiting member reads the seat message. On no, the flow skips straight to a merge. Those two promotion paths are alternatives, so they meet at a merge. Then a join waits for the receipt path and the merge, and the activity ends.
TRANSITION: Push.

### Scene 44  ·  45:53 to 46:55  ·  62 sec  ·  ~151 words
VISUAL: [diagram-build] The sequence diagram w07a-cancel-sequence builds in message by message: first cancel now, then the alt box, then the self message, then the opts.
MOTION: Lifelines appear on "five participants"; the alt box draws on "alt fragment"; the nested opts draw on "nested opt"; the else operand lights on "refused".
AVATAR: Picture-in-picture bottom-right, narrating the build.
CAPTION NOTES: Spell "MemberApp", "ClassSession", "nextInLine". Say "next colon Booking".
NARRATION: Now the same use case as a sequence diagram. There are five participants. The Member actor, the MemberApp screen, the booking being cancelled, the class session, and next colon Booking, the first waiting booking. The member asks the screen to cancel, and the screen sends cancel now to the booking. An alt fragment holds the decision. In its first operand, guarded by cancellable, the booking changes its own status with a self message, and replies cancelled. Then the opt guarded by held a seat asks the class session for nextInLine, and gets the next booking or none. Inside it, the nested opt guarded by a next booking existing sends confirm to that booking, and a note records that the seat-opened message goes out. After the fragment, the screen shows the receipt. In the else operand, the booking replies refused with a reason, and the screen shows the reason to the member.
TRANSITION: Dissolve.

### Scene 45  ·  46:55 to 48:12  ·  77 sec  ·  ~185 words
VISUAL: [side-by-side] Left, the mapping table with the columns step, messages and operation. Right, the class diagram excerpt of Booking and ClassSession with the operations highlighted as they are matched.
MOTION: Rows highlight on "Check the booking", "Promote" and "Confirm first waitlisted"; the class operations glow as matched; a red flag lands on "nextInLine" on "a gap".
AVATAR: Picture-in-picture bottom-right, methodical.
CAPTION NOTES: Spell "nextInLine" and "confirm". Say "the class model owner".
NARRATION: Now check the messages against the class model, because that is where diagrams get honest. The check booking action, and the self message that sets Cancelled, both land on a cancel operation of Booking, which checks its own status and the class start time, and then changes the status. That is a natural home. The confirm message goes to Booking, which already has confirm in the class model. The receipt and the reason are screen functions, so they are not domain operations. The decision promote needs a question to be asked of the class session, which of the waiting bookings is first. That is the message nextInLine, and the class model has no such operation. This is a real finding. It does not mean the diagram is wrong. It means the class model is incomplete, so log it for the owner of the class model. That is balancing in miniature, and you have just done it by hand. In a real project the check runs over every message in every diagram, and a short table like this one is the usual way to record it.
TRANSITION: Push.

### Scene 46  ·  48:12 to 49:13  ·  62 sec  ·  ~149 words
VISUAL: [flow-animation] A highlighted path runs through the activity diagram and the sequence diagram together for each of four scenarios, one after another, with a label for each.
MOTION: Path one lights on "confirmed, class full"; path two lights on "nobody waiting"; path three lights on "waitlisted"; path four lights on "class has started".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Waitlisted" and "Confirmed" as status values.
NARRATION: Trace four scenarios through both diagrams. First, a Confirmed booking, a full class, someone waiting. Every action fires, the alt takes its first operand, and both opt fragments run, so the next booking is confirmed and its member reads the message. Second, a Confirmed booking with nobody waiting. The question to the class session returns nothing, so the inner opt is skipped, and the seat simply goes back into the pool. Third, a Waitlisted booking is cancelled. The outer opt is skipped, because no seat was held, and the class session is never contacted. Fourth, a Confirmed booking after the class has started. The decision takes the no flow, the alt takes its else operand, and the system refuses, changing nothing. Four paths, and each one is a test you could write today. If a scenario exists that your diagrams cannot trace, then your diagrams are missing a decision.
TRANSITION: Dissolve.

### Scene 47  ·  49:13 to 50:20  ·  67 sec  ·  ~161 words
VISUAL: [side-by-side] Left, the Booking state machine excerpt with three transitions highlighted. Right, the activity diagram with the matching actions marked.
MOTION: The first transition glows on "Confirmed to Cancelled"; the second on "Waitlisted to Cancelled"; the third on "spotOpened".
AVATAR: Picture-in-picture bottom-right, careful.
CAPTION NOTES: Say "spotOpened" as spot opened. Spell the status names.
NARRATION: Now check against the Booking state machine. Three of its transitions appear in our diagrams. Confirmed to Cancelled, on member cancels, before class start. Waitlisted to Cancelled, on member cancels. And Waitlisted to Confirmed, on spot opened, when the booking is next in line. The first two are the set booking to Cancelled action, with the time guard inside the cancellable decision. The third is the confirm first waitlisted booking action. No new state was needed, and no new transition. That is exactly what you hope to see. The behavioral diagrams use the life of the Booking and do not change it. Now look the other way. Does the state machine contain a transition that none of our scenarios uses? Yes, many, like check in and no show, but those belong to other use cases. A transition that no use case ever fires deserves a question in review, because either a use case is missing or the transition is not needed.
TRANSITION: Push.

### Scene 48  ·  50:20 to 51:22  ·  62 sec  ·  ~150 words
VISUAL: [slide] A card of three yellow items, built one at a time: notification wording, waitlist order for Elite members, time guard for waitlisted cancellations.
MOTION: Items build on "notifications", "Elite" and "time guard"; a log icon stamps each on "log it".
AVATAR: Picture-in-picture bottom-right, honest.
CAPTION NOTES: Spell "Elite" and "Waitlisted". Say "case packet" as two words.
NARRATION: The example also exposed three gaps. We should log them and not settle them ourselves. First, notifications. The case packet describes none, so the receipt and the seat message are assumptions, and a stakeholder may want a text message, an email, or nothing. Second, waitlist order. The packet says Elite members have priority on the waitlist, but not how ties are broken, or whether an Elite member who joins later jumps ahead of someone who joined earlier. The words first waitlisted booking need a rule from the studio managers. Third, the time guard. The state machine places the before class start guard only on Confirmed bookings, so our diagrams let a Waitlisted booking be cancelled at any time. That is harmless, since it holds no seat, but it is a decision and the sponsor should confirm it. Naming these gaps is part of the work, not a failure of it.
TRANSITION: Dissolve.

### Scene 49  ·  51:22 to 52:22  ·  60 sec  ·  ~144 words
VISUAL: [side-by-side] The two sticky notes from the opening reappear, now each with an answer pinned on top, pointing at the matching diagram.
MOTION: The studio manager note flips on "at the same time"; the developer note flips on "the booking decides"; both notes glow on "answered".
AVATAR: Picture-in-picture bottom-right, warm.
CAPTION NOTES: Spell "Harbor". Say "cancel now" for the cancel call.
NARRATION: Remember the two questions from the start? The studio manager at Harbor asked whether the waiting member hears about the seat before or after the cancelling member gets a receipt, and whether one waits for the other. The activity diagram answers it. After the booking is set to Cancelled, a fork starts both paths. Neither waits, and neither comes first, and the join only makes the activity wait until both are done. The developer asked which object decides that a booking can be cancelled. The sequence diagram answers it. The screen sends cancel now to the booking, and the booking checks its own status and the class time, because it is the object that knows them. Two questions, two diagrams, and the stakeholders can check each answer with a pen. That is why you draw them, and not for the sake of the pictures.
TRANSITION: Dissolve.

## SEGMENT 12 [mistakes]: Common mistakes
### Scene 50  ·  52:22 to 53:30  ·  68 sec  ·  ~165 words
VISUAL: [side-by-side] Left, a diagram where two alternative paths rejoin at a join bar, marked with a clock stuck. Right, a diagram where two parallel paths rejoin at a merge, marked with a double arrow.
MOTION: The left clock sticks on "waits forever"; the right double arrow appears on "twice"; both are corrected on "the rule".
AVATAR: Picture-in-picture bottom-right, plain-spoken.
CAPTION NOTES: Spell "merge" and "join". No acronyms.
NARRATION: Let us finish with the mistakes that cost the most marks and the most meetings. The first is mixing up merge and join. Join two alternative paths, and the join waits forever for a path that was never taken. Merge two parallel paths, and the flow after the merge runs twice, or the activity ends early. The rule is simple. If both paths always run, use a join. If only one of them ever runs, use a merge. The second mistake is placing actions by who benefits instead of who performs them. Send receipt belongs to the system, not the member. Put it in the wrong lane, and the hand-offs you read from the diagram are wrong, and so are the requirements that come from them. This error is easy to make because the member is the star of the story, and the system is quiet in the background. Ask of every action, who actually does this, and put it in that lane every time.
TRANSITION: Cut.

### Scene 51  ·  53:30 to 54:29  ·  59 sec  ·  ~142 words
VISUAL: [slide] A decision diamond with overlapping guards seats left and class full or seats left, marked with a red cross, and a corrected version with seats available and class full, marked with a green tick.
MOTION: The red cross appears on "overlap"; the green tick appears on "exclusive and complete"; a third flow labelled else fades in on "else".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell the guard text exactly as shown on the slide.
NARRATION: The third mistake is writing guards that overlap, or that leave a case uncovered. Seats left, and class full or seats left, can both be true at once, so the diagram does not say which way to go. A guard that covers only the yes case leaves a missing flow, and a token that reaches that decision with no way out simply stops. Write guards that are exclusive and complete, and use else for everything else, so a reader can check them. The fourth mistake is hiding a decision. A message labelled confirm if waiting does the deciding inside its name, and no reviewer can see the branch. If a decision matters to the business, draw it as a fragment in the sequence diagram or a diamond in the activity diagram, where a stakeholder can point at it and argue with it.
TRANSITION: Cut.

### Scene 52  ·  54:29 to 55:40  ·  72 sec  ·  ~173 words
VISUAL: [side-by-side] Left, a sequence diagram with lifelines drawn as horizontal rows, marked wrong. Right, the correct vertical lifelines with a time arrow pointing down.
MOTION: The wrong layout gets a red cross on "horizontal"; the correct layout gets a green tick on "across the page"; the time arrow draws on "downward".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "lifeline" as one word. No acronyms.
NARRATION: The fifth mistake is getting the geometry of a sequence diagram backward. Some people draw lifelines as horizontal rows and read time from left to right. In the standard notation, the participants are spread across the page, each lifeline runs down the page, and time runs downward. Draw it that way, and anybody can read your diagram without a key. The sixth mistake is sending a message that nobody can receive. If the screen sends holdSeat to the class session and the class has no such operation, one of the two models is wrong. Do not ship both. Fix it, or log it for the owner of the class model, and say which. A last tip. Before you hand over any behavioral diagram, trace one scenario through it with your finger. If your finger gets lost, a reader's eyes will too, and it takes thirty seconds to find out. Do it with one scenario that passes through a decision, and one that does not, and you will catch most layout and logic slips.
TRANSITION: Cut.

### Scene 53  ·  55:40 to 56:31  ·  51 sec  ·  ~124 words
VISUAL: [slide] A checklist of six lines with check boxes: join versus merge, lanes by performer, exclusive guards, hidden decisions, vertical lifelines, messages are operations.
MOTION: Check boxes tick on "join versus merge", "guards" and "operations".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Keep the checklist words exactly as shown.
NARRATION: Here is the checklist on one slide, to take away. Did I use a join only where parallel paths wait? Is every action in the lane of the party that performs it? Are my guards exclusive and complete? Have I hidden a decision inside a message name or an action name? Do my lifelines run down the page, with time going down too? And is every message an operation on the receiver's class? Six questions, two minutes, and they catch most of what goes wrong in student diagrams and in professional ones. Put this checklist beside your in-class activity, because you will use it when you swap diagrams with your partner and compare the activity diagram against the sequence diagram for each use case.
TRANSITION: Cut.

## SEGMENT 13 [summary]: Summary and what comes next
### Scene 54  ·  56:31 to 57:31  ·  60 sec  ·  ~144 words
VISUAL: [slide] A summary card with five lines that build one at a time: behavioral models, activity diagram, sequence diagram, fragments, consistency. Beside it, the finished whiteboard with both Cancel a Booking diagrams.
MOTION: Lines build on "activity", "sequence", "fragments" and "same story".
AVATAR: Picture-in-picture bottom-right, warm.
CAPTION NOTES: Spell "alt", "opt", "loop" and "par" in lowercase. Spell "Cancel a Booking".
NARRATION: Here is what you can do now. A behavioral model shows how a system acts, and the use case is its source. An activity diagram traces a process with actions, decisions and merges, forks and joins, swimlanes and final nodes. A decision picks one flow, a merge never waits, a fork starts all flows, and a join waits for all of them. A sequence diagram traces one scenario, with participants across the page, time running down, and messages labelled with operations. Combined fragments show whether, how often and in what order. The alt fragment picks one operand, opt runs only if its guard is true, loop repeats, and par has no required order. Finally, the two diagrams are views of one use case, so every action and every decision should be traceable between them, and every message should be an operation on a class.
TRANSITION: Dissolve.

### Scene 55  ·  57:31 to 58:36  ·  65 sec  ·  ~156 words
VISUAL: [timeline] A timeline along the bottom for the next lecture: states, transitions, events, guards, effects, entry do and exit, deferred events. A Booking icon travels along it.
MOTION: Topics appear on "states", "guards", "entry, do and exit" and "deferred events"; the Booking icon moves on "one object".
AVATAR: Full-screen presenter, warm.
CAPTION NOTES: Say "lecture seven B" for the next lecture. Spell "state machine diagram" as three words.
NARRATION: Next time, in lecture seven B, we add the third behavioral model, the state machine diagram. Today's diagrams followed a process and one scenario. The state machine follows one object, like a Booking or a Membership, across all of its scenarios. You will learn states, and transitions labelled with an event, a guard and an effect. You will meet entry, do and exit activities, and deferred events that wait in a pool until a state can handle them. You will also meet the canonical Booking machine again, and see how it relates to the Cancel a Booking diagrams you have just drawn. For the in-class activity, work in pairs, draw the activity and sequence diagrams for two Pulse Fitness use cases, and swap to check that they tell the same story. For the discussion prompt, pick an object in your own life that has a lifecycle, and bring it to the next lecture. See you then.
TRANSITION: Fade out.

## ON-SCREEN TEXT INVENTORY
- Title card: "Behavioral modelling: activity diagrams and sequence diagrams" with the Pulse Fitness name.
- The Cancel a Booking main flow and the alternate flow two a, as written on the lecture page.
- The notation card for activity diagrams: initial, action, flow, decision, merge, fork, join, activity final, flow final, swimlane.
- The six-step recipe for building an activity diagram, and the rule "a join waits, a merge does not".
- The six message kinds of a sequence diagram and the four fragment operators: alt, opt, loop, par.
- The mapping table between the two diagrams, and the six-question review checklist.
- Pause questions and reveals exactly as written for the two pause segments.
- Recap cards at the end of each content segment, exactly as written in the script.

## ASSETS NEEDED
- Export diagrams w07a-activity-notation.svg, w07a-cancel-activity.svg, w07a-sequence-anatomy.svg, w07a-fragments.svg and w07a-cancel-sequence.svg from the site.
- Screen-record the activity-sequence-stepper widget: scenario one stepped to the end with both diagrams shown, a wrong prediction at the first decision, then scenarios two, three and four.
- B-roll: a Harbor front-desk screen with a cancel button; an animated token travelling through fork, decision, merge and join; a script-of-a-play graphic for the sequence diagram columns.
- The Booking state machine excerpt from the Week 7B diagrams for the consistency check in the worked example.

## CHAPTER LIST
- 00:00 Cold open: Two questions the use case could not answer
- 01:13 What you will be able to do
- 02:16 What behavioral models add
- 08:12 Activity diagrams: the notation
- 14:17 Swimlanes and building an activity diagram
- 19:54 Pause and try: a merge where a join belongs
- 22:15 Sequence diagrams: lifelines, messages and activations
- 28:25 Fragments: decisions and repetition in a sequence diagram
- 34:22 Pause and try: a waitlisted member cancels
- 36:36 One use case, two diagrams
- 43:42 Pulse Fitness worked example: documenting Cancel a Booking
- 52:22 Common mistakes
- 56:31 Summary and what comes next

