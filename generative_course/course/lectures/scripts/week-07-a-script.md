# Week 07 · Lecture A script: Behavioral modelling: activity diagrams and sequence diagrams

STATUS: deck-based
WORDS: 8152
RUNTIME: 59:43

## SEGMENT 1 [cold-open]: Two questions the use case cannot answer
### Scene 1  ·  00:00 to 01:07  ·  67 sec  ·  ~162 words
VISUAL: [slide] Title card "Behavioral modelling", then the Book a Class description appears on a card with two sticky notes stuck to it, one from a studio manager and one from a developer, each ending in a question mark.
MOTION: Title builds in on "behavioral modelling"; the first sticky note drops in on "studio manager"; the second drops in on "developer"; the card dims on "neither".
AVATAR: Full-screen presenter for the first sentence, then picture-in-picture bottom-right. Warm and direct.
CAPTION NOTES: Spell "Pulse Fitness" and "Book a Class" exactly. Spell "BookingService" as one word if shown. Say "Unified Modeling Language" in full on first use.
NARRATION: The Book a Class use case is finished. It is numbered, it is tidy, and the class model behind it is signed off. Two people read it on the same afternoon. The studio manager at Harbor asks one question. When a class is full and a member lands on the waitlist, does the member get told before or after the system has put them on the list? And does the confirmation wait for anything? The developer asks a different one. Which object actually checks whether there is room? Look back at the use case and the class diagram. Neither one answers either question. The use case tells you what the system does. The class diagram tells you what it is made of. Neither tells you how the work unfolds, who does which step, what can happen at once, or which objects talk to which. That is behavior, and today we learn to model it, with two diagrams from the Unified Modeling Language.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:07 to 02:10  ·  63 sec  ·  ~152 words
VISUAL: [slide] Five numbered objectives appear one at a time on a clean card, with a small badge for lab three in the corner.
MOTION: Each objective builds in on its number; the badge slides in on "lab three".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Say "lab three". Spell "swimlane", "lifeline" and "fragment".
NARRATION: By the end of this lecture you should be able to do five things. First, draw an activity diagram for a use case, with its start and end nodes, actions, decisions with guards, merges, a fork and join, and swimlanes. Second, choose correctly between a decision and a merge on one side, and a fork and a join on the other, and say what happens to the flow at each. Third, draw a sequence diagram with lifelines, calls, replies, activation bars, object creation, and alternative, optional and loop fragments. Fourth, decide whether a given question calls for an activity diagram, a sequence diagram or a state machine. And fifth, check a use-case description and both diagrams against each other and against the class diagram, and name every mismatch you find. Lab three, the state machine engine, is assigned this week. It builds on the same ideas, and the next lecture goes deeper.
TRANSITION: Cut.

## SEGMENT 3 [content]: Behavior over time: why a second kind of model
### Scene 3  ·  02:10 to 03:13  ·  63 sec  ·  ~153 words
VISUAL: [side-by-side] Left: the sentence "When a class is full the member goes on the waitlist, and meanwhile the confirmation goes out." Right: three question cards that unfold from it, one about order, one about ownership, one about waiting.
MOTION: The sentence types in on "goes on the waitlist"; the three question cards unfold one after another on "order", "ownership" and "waiting".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "Pulse Fitness" exactly.
NARRATION: Take one sentence a front-desk associate might say. When a class is full, the member goes on the waitlist, and meanwhile the confirmation goes out. It sounds clear. Now pull on it. Does the confirmation wait until the member is on the waitlist, or can it go out first? That is a question about order. Who sends the confirmation, the system or the associate? That is a question about ownership. And must the process wait for the confirmation before it finishes? That is a question about waiting. Prose hides all three, because a sentence can only say one thing after another, and real processes branch and overlap. An analyst who can draw the process answers all three questions on one page, and a stakeholder can put a finger on the exact box they disagree with. That is the first reason behavioral models exist. They make hidden disagreements visible while they are still cheap.
TRANSITION: Push.

### Scene 4  ·  03:13 to 04:17  ·  64 sec  ·  ~154 words
VISUAL: [slide] A five-row table builds: use case, class diagram, activity diagram, sequence diagram, state machine, each with the question it answers and a Pulse Fitness example.
MOTION: Rows build one at a time on "use-case model", "class diagram" and "state machine"; the two middle rows glow on "two middle rows".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "state machine diagram" in full. Spell "Booking".
NARRATION: Every model in this course answers exactly one question, and a model that tries to answer two answers neither well. The use-case model asks what the system does, and for whom. The class diagram asks what the system is made of, and how the parts relate. It is deliberately static, so it cannot say that the capacity check happens before the booking is confirmed, or that a booking passes through several statuses. For those you need behavior, and the language gives each kind its own diagram. The activity diagram asks what the flow of work is, including branches and parallel steps. The sequence diagram asks which objects exchange which messages, in which order, in one scenario. And the state machine diagram asks how the status of one object changes over its life, for example a Booking moving from Requested to Confirmed. Today is the two middle rows. The last row is the next lecture.
TRANSITION: Cut.

### Scene 5  ·  04:17 to 05:21  ·  64 sec  ·  ~154 words
VISUAL: [side-by-side] Left: a wide aerial view of a process with branches and two parallel lanes, labelled "activity diagram". Right: a narrow vertical strip of lifelines and arrows, labelled "sequence diagram". Underneath each, one question.
MOTION: The left panel highlights on "whole process"; the right panel highlights on "one scenario"; the two questions slide in on "who is responsible" and "who calls whom".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "ClassSession" as one word.
NARRATION: These two diagrams describe the same use case from different angles, and the difference tells you when to use each. An activity diagram looks at the whole process. It shows every path at once, who performs each step, and which steps can run together. It does not care which objects do the work. A sequence diagram looks at one scenario and cares about nothing else. Which participants take part, which one sends which message to which other, and in what order. So here is a handy way to hold them. With an activity diagram you ask, what could happen here, and who is responsible? With a sequence diagram you ask, who calls whom? For Book a Class, the activity diagram makes the waitlist branch and the parallel confirmation steps easy to see. The sequence diagram makes it easy to see that the ClassSession answers the capacity question, so ClassSession needs a check capacity operation.
TRANSITION: Dissolve.

### Scene 6  ·  05:21 to 06:20  ·  60 sec  ·  ~144 words
VISUAL: [slide] The Book a Class description appears as a numbered list, steps one to six, on a card, with the precondition above it. The extension and include notes sit in the margin.
MOTION: Steps appear one by one on "selects", "verifies", "creates a booking", "confirms" and "adds the booking to the roster"; a small label "Requested" tags step three on "status Requested".
AVATAR: Picture-in-picture bottom-right, reading along.
CAPTION NOTES: Spell "Requested" and "Confirmed" with capital letters. Say "use case one", not "U C zero one".
NARRATION: Both diagrams are drawn from the same source, the use-case description, so let's read it together. The precondition is that the member is signed in. Step one, the member selects a class session and requests a booking. Step two, the system verifies that the membership is active. Step three, the system creates a booking with the status Requested, and checks the session's capacity. Step four, seats are available, so the system confirms the booking, and its status becomes Confirmed. Step five, the system adds the booking to the session's roster and sends a confirmation to the member. Notice the last sentence of that step. These two actions may happen in either order. That one sentence is what makes a fork possible later. Step six, the member sees the outcome. The numbering here is illustrative, so use your own as long as you stay consistent.
TRANSITION: Cut.

### Scene 7  ·  06:20 to 07:30  ·  70 sec  ·  ~168 words
VISUAL: [slide] The two alternate flows appear below the main steps, shaded: "2a membership not active" and "3a class full". A postconditions line closes the card.
MOTION: The shaded 2a block builds on "renewal prompt"; the shaded 3a block builds on "waitlist"; the postconditions line types in on "no booking exists".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "Waitlisted" with a capital W. Say "alternate two a" and "alternate three a".
NARRATION: Now the alternate flows. Alternate two a, the membership is not active. The system shows a renewal prompt, the use case ends, and no booking is created. Alternate three a, the class is full. The system places the booking on the waitlist, so its status becomes Waitlisted, and sends the member a waitlist notice with a position. The use case ends with the booking waitlisted. So there are three possible postconditions. The booking is Confirmed and on the roster, or Waitlisted, or no booking exists at all. Two connections back to Week five. Alternate three a is the behavior that Join Waitlist extends onto Book a Class, at the extension point class is full. And the membership check in step two is the included use case, Verify Active Membership. One more note. Lecture six A used a condensed version where the member accepts a waitlist offer. We simplify here, and we will come back to that choice, because it shows how a requirement change ripples through every model.
TRANSITION: Dissolve.

### Scene 8  ·  07:30 to 07:56  ·  26 sec  ·  ~63 words
VISUAL: [slide] Recap card: "Behavior is order, interaction and life history. Activity: the process. Sequence: one scenario. Both come from the use case."
MOTION: Lines build on "activity", "sequence" and "use case".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Quick recap. Behavior is order, interaction and life history, and a class diagram cannot show it. An activity diagram models the whole process, with every branch and every parallel step. A sequence diagram models one scenario as messages between objects. And both are drawn from the same source, the use-case description, which is why they must agree with it and with each other.
TRANSITION: Cut.

## SEGMENT 4 [content]: Activity diagrams: actions, flow and decisions
### Scene 9  ·  07:56 to 09:03  ·  67 sec  ·  ~163 words
VISUAL: [diagram-build] A single token, a small bright dot, travels along a simple chain of three actions between an initial node and a final node.
MOTION: The token appears on "token"; it moves from node to node on "arrives" and "hands it on"; a second token splits off briefly on "several tokens at once".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "activity diagram". Say "flowchart" as one word.
NARRATION: An activity diagram models a process as a graph. The boxes are actions, the arrows are flows between them, and a few special nodes decide where the flow goes. If you have drawn flowcharts, the idea is familiar, but the meaning is richer, and the best way to grasp it is to think of a token. A token is created at the start and travels along the arrows. An action runs when a token arrives, and hands the token on when it finishes. A flowchart has one pointer moving through one path. An activity diagram can have several tokens moving at once, and that is how it shows parallel work. Activity diagrams are used at two scales. At the business scale they describe a workflow across several people, like everything the front desk and the system do from a cancellation to a waitlisted member being told. At the use-case scale they describe one use case with its alternates. We start with the second.
TRANSITION: Push.

### Scene 10  ·  09:03 to 10:09  ·  65 sec  ·  ~158 words
VISUAL: [diagram-build] The activity notation figure builds node by node: initial node, action, activity final node, flow final node.
MOTION: The initial node appears on "small filled circle"; the activity final appears on "ring"; the flow final, a circle with a cross, appears on "only that one token".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "activity final node" and "flow final node" in full.
NARRATION: Start with the nodes you need first. The initial node is a small filled circle. It is where the first token begins. An action is a rounded rectangle, one step of work, and you name it with a verb and an object, like Verify active membership. There are two ways for a flow to end, and they are not the same. The activity final node is a filled circle inside a ring. When a token reaches it, the whole activity ends, and any other tokens still moving are stopped. The flow final node is a circle with a cross. When a token reaches it, only that token ends, and the other flows carry on. In Book a Class, the renewal path uses an activity final node, because once the member has been asked to renew, nothing else in the use case should continue. A flow final would be right only when other paths are still doing useful work.
TRANSITION: Cut.

### Scene 11  ·  10:09 to 11:09  ·  60 sec  ·  ~146 words
VISUAL: [side-by-side] Left, three action labels with green ticks: "Verify active membership", "Create booking", "Check class capacity". Right, three with red crosses: "Query the Membership table", "Click Book", "Do stuff". A rake symbol example below.
MOTION: Left labels get ticks on "verb and an object"; right labels get crosses on "implementation" and "screen"; the rake symbol appears on "small rake".
AVATAR: Picture-in-picture bottom-right, a little wry.
CAPTION NOTES: Say "rake" as the everyday word. Spell "Verify Active Membership".
NARRATION: Name actions the way a stakeholder would say them, at the level of the use-case steps. Verify active membership is an action. Query the Membership table is not. That is implementation, and it belongs to design. Click Book is not either, because that is the screen, not the business. Two small notes on notation. First, the arrows between nodes are control flows, drawn with open arrowheads, and they say only one thing, the order of execution. Label a flow only when it carries a guard. Second, an action can be drawn with a small rake symbol inside it. The rake says that this one box stands for a whole other activity. That is how an included use case, such as Verify Active Membership, can appear in many diagrams without being redrawn every time. It is the activity diagram's version of drawing something once and reusing it.
TRANSITION: Dissolve.

### Scene 12  ·  11:09 to 12:13  ·  64 sec  ·  ~154 words
VISUAL: [diagram-build] A decision diamond on the capacity check, one flow in, two flows out labelled "class full" and "seats available" in square brackets. Tokens approach and one takes a branch.
MOTION: The diamond appears on "diamond"; the two guards appear on "square brackets"; a token chooses one branch on "exactly one"; a stuck token with a question mark appears on "stranded".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "guard". Say "else" as a plain word.
NARRATION: Branches in a process are drawn with a diamond. A decision has one flow coming in and two or more going out, and every outgoing flow carries a guard, a condition in square brackets. When a token reaches the decision, exactly one guard is true, and the token leaves by that flow. The capacity decision in Book a Class has two guards, seats available, and class full. Guards follow two rules, and breaking either one is the most common source of confusing diagrams. They must not overlap, because two true guards would send a token in two directions. And together they must cover every case, because a token that meets no true guard is stranded. The language gives you the guard else for the leftover case, which is a safe way to make a set complete. But where you can, write the real condition. A stakeholder understands class full better than a bare else.
TRANSITION: Cut.

### Scene 13  ·  12:13 to 13:22  ·  69 sec  ·  ~166 words
VISUAL: [diagram-build] The same diamond shape drawn twice: a decision with one arrow in and two out, a merge with two in and one out. Then the Book a Class confirmed and waitlisted paths feeding into a merge. A small hourglass and an object rectangle appear last.
MOTION: The merge appears on "reverse arrangement"; the two paths flow into it on "whichever token arrives"; the hourglass appears on "time event"; the object box labelled Booking Requested appears on "object node".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "Booking in the Requested state". Spell "merge".
NARRATION: A merge is the same diamond with the reverse arrangement. Several flows in, one flow out, and it never waits. Whichever token arrives passes straight through. In Book a Class, the confirmed path and the waitlisted path meet at a merge before the member reads the outcome. One diamond serves two purposes, so you tell them apart by counting the arrows on each side. There is a trap here. The specification gives an action with several incoming flows the behavior of a join, which means it waits for all of them. That is not what most people expect when they draw two arrows into a box. So never rely on that. Draw an explicit merge or an explicit join. Two optional symbols finish the notation. An object node is a rectangle showing data passing between actions, and it can name a state, like Booking Requested. A time event is an hourglass, for something that waits for a moment, like a reminder the night before a class.
TRANSITION: Dissolve.

### Scene 14  ·  13:22 to 13:50  ·  29 sec  ·  ~70 words
VISUAL: [slide] Recap card: "Tokens. Initial, action, two kinds of end. Decision: guards exclusive and complete. Merge: never waits."
MOTION: Lines build on "tokens", "exclusive and complete" and "never waits".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Quick recap. Think in tokens. A diagram starts at one initial node and can end with an activity final, which stops everything, or a flow final, which stops one path. A decision sends the token down exactly one guarded path, so guards must be exclusive and complete. A merge brings paths back together and never waits. And always draw merges and joins explicitly, never as bare arrows into a box.
TRANSITION: Cut.

## SEGMENT 5 [content]: Activity diagrams: concurrency, swimlanes and when to use them
### Scene 15  ·  13:50 to 15:02  ·  72 sec  ·  ~174 words
VISUAL: [flow-animation] The Book a Class fork: one token reaches a thick bar and splits into two tokens that travel down two actions, "Add booking to the roster" and "Send confirmation", then both arrive at a second bar.
MOTION: The token splits on "fork"; the two tokens travel on "at once"; the second bar holds the first token on "waits for both" and releases a single token when the second arrives.
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "fork" and "join". Spell "roster".
NARRATION: Now concurrency. A fork is a thick bar with one flow coming in and several going out. When the token arrives, a token starts down every outgoing flow, and the actions on those flows are independent of each other. A join is the opposite bar. Several flows in and one out, and it waits until a token has arrived on every incoming flow before it lets one token continue. Together they say that two things happen in parallel and the process does not move on until both are done. In Book a Class, once the booking is confirmed, the system adds it to the session's roster and sends the confirmation. Neither needs the other, so a fork starts both and a join waits for both. And be honest about what you are claiming. If the sponsor asks tomorrow that the email show the roster position, the two actions are no longer independent. The fork has to go. A diagram is a precise statement, and it is wrong the moment the statement stops being true.
TRANSITION: Push.

### Scene 16  ·  15:02 to 16:10  ·  67 sec  ·  ~162 words
VISUAL: [chart] A four-row table of control nodes with columns tokens in, tokens out and waits, then two small animations: a join stuck with one token, and a merge letting two tokens through.
MOTION: Rows build on "decision", "merge", "fork" and "join"; the stuck join shows a clock on "waits forever"; the doubled token appears on "twice".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "decision", "merge", "fork", "join" clearly.
NARRATION: The four control nodes are easy to mix up, so here is what each one does with tokens. A decision takes one token in and sends one out, down the single flow whose guard is true. It does not wait. A merge takes one token in from whichever branch arrives and passes it on. It does not wait either. A fork takes one token in and sends one out on every outgoing flow. And only the join waits, for a token on every incoming flow. Two classic errors follow. Put a join where two decision branches come together, and the join waits for a token on both branches. Only one will ever come. The activity hangs forever. Put a merge where two forked flows come together, and the first token passes through, and so does the second, so everything after the merge runs twice. When a diagram misbehaves as you trace a token through it, check the diamonds and the bars first.
TRANSITION: Cut.

### Scene 17  ·  16:10 to 17:16  ·  66 sec  ·  ~160 words
VISUAL: [diagram-build] Two swimlanes labelled Member and Booking system; actions drop into lanes; a flow crosses the boundary and a hand-off marker appears.
MOTION: The lanes appear on "labeled column"; actions drop into place on "exactly one lane"; the hand-off marker flashes on "hand-off"; a third lane, Front Desk, slides in and out on "front-desk lane".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "swimlane". Say "partition" once as a synonym.
NARRATION: Next, who does what. A swimlane, also called a partition, is a labeled column or row that groups actions by who performs them. Each action sits in exactly one lane. A flow that crosses a lane boundary is a hand-off, and hand-offs are often the most interesting part of a process, because that is where information gets lost and delays hide. Lanes can be actors, roles, departments or systems. Book a Class has two lanes, the Member, who selects the class and reads the outcome, and the Booking system, which does everything between. At Pulse Fitness you would add a front-desk lane the moment a flow involves an associate, such as a walk-in booking made at the desk. Keep the lanes few, three or four at most, and use the same names as the actors in your use-case diagram. An empty lane should be deleted. And if an action seems to belong to two lanes, it is really two actions.
TRANSITION: Dissolve.

### Scene 18  ·  17:16 to 18:18  ·  62 sec  ·  ~150 words
VISUAL: [slide] A five-step numbered procedure builds: list the actions, assign performers, order and branch, look for independent actions, check the ends.
MOTION: Steps build one at a time on "list the actions", "assign each action", "turn each alternate flow", "independent" and "check the ends".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "alternate flow" as two words.
NARRATION: Here is a reliable five-step procedure for turning a use-case description into an activity diagram. One, list the actions. Take the verbs in the main flow, one per step, and phrase each as a short verb and object. Two, assign each action to a performer and draw the lanes, using the actors from the use case plus the system. Three, order the actions with flows, and turn each alternate flow into a guarded branch from the step where it starts. Every decision gets guards that are exclusive and complete. Four, look for independent actions. Where two steps do not depend on each other, replace the sequence with a fork and a join. And five, check the ends. Every path must reach a final node, and the final nodes should match the postconditions in the description. Notice what step three says. Alternate flows are not an afterthought. They become the decisions.
TRANSITION: Cut.

### Scene 19  ·  18:18 to 19:24  ·  67 sec  ·  ~161 words
VISUAL: [diagram-build] The finished Book a Class activity diagram builds in stages: the Member lane, the membership decision and renewal end, the capacity decision, the fork and join, then the merge and final.
MOTION: Stages build on "membership decision", "waitlist branch", "fork and join" and "merge".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "PBMS" and expand it as "Pulse Booking and Membership System" on first mention.
NARRATION: Here is the finished diagram for Book a Class in the Pulse Booking and Membership System. The Member lane has the first action, select a class and request a booking, and the last, read the outcome. The system lane verifies the membership, and a decision sends a membership that is not active to a renewal prompt and an activity final. Otherwise the system creates a booking in the Requested state and checks capacity. A second decision sends a full class to the waitlist, with a waitlist notice, and sends a class with seats to the confirm action. After confirming, the fork and join handle the roster and the confirmation. The two paths meet at a merge, and the member reads the outcome. Read it once from top to bottom, then trace each of the three endings with your finger, the renewal, the waitlist and the confirmation. If a finger gets stuck, or two fingers are needed, the diagram has a bug.
TRANSITION: Dissolve.

### Scene 20  ·  19:24 to 20:43  ·  79 sec  ·  ~190 words
VISUAL: [side-by-side] Left: "Use it for" with branches, parallel steps, hand-offs, business processes. Right: "Leave it for another diagram when" with object collaboration, the life of one object, and a size warning of about fifteen to twenty actions.
MOTION: Left bullets appear on "branches", "hand-offs" and "business processes"; right bullets appear on "which class owns an operation" and "legal statuses"; a size gauge fills on "too much".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: So when do you reach for an activity diagram, and when do you not? Reach for it when the question is about the flow of work, with many branches, parallel steps or hand-offs. It is also the best diagram for showing a stakeholder every alternate flow without making them hop between step numbers. Now when not to. An activity diagram An activity diagram cannot tell you which class owns an operation, because it has no objects. And it cannot tell you the legal statuses of a booking, because it follows a flow, not a life. Those jobs belong to the sequence diagram and the state machine. Also keep it to a readable size. A diagram with more than about fifteen or twenty actions is trying to do too much. When a part of the process has grown its own complexity, do not cram it in. Turn it into a rake action and give it a diagram of its own. That keeps each page one idea. Reviewers read the top-level diagram in a minute, and open the subprocess only if they want to know more. Good analysts draw fewer, clearer diagrams.
TRANSITION: Cut.

### Scene 21  ·  20:43 to 21:09  ·  26 sec  ·  ~62 words
VISUAL: [slide] Recap card: "Fork starts all. Join waits for all. Merge for alternatives. Lanes show who. Five steps."
MOTION: Lines build on "fork", "join and merge" and "lanes".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Quick recap. A fork starts every outgoing flow, and a join waits for every incoming one. A merge is for alternatives, where only one path arrives. Swimlanes put every action in exactly one lane and show hand-offs. Build the diagram in five steps, with alternate flows becoming decisions. And use it for flows of work, not for object collaboration or object lifecycles.
TRANSITION: Dissolve.

## SEGMENT 6 [pause]: Pause and try: draw the check-in flow
### Scene 22  ·  21:09 to 23:39  ·  150 sec  ·  ~73 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card showing the Check In at Front Desk steps and its two alternate flows, with a countdown ring.
MOTION: The steps appear one at a time on "selects the member"; the alternates appear on "no booking today" and "frozen or cancelled"; the countdown ring fills over the pause on "two minutes".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "CheckedIn" as one word with a capital C and a capital I. Spell "walk-in".
NARRATION: Pause the video and try this. In the check-in use case, the associate selects the member from today's roster. The system verifies the booking is Confirmed and the class has not started, marks it CheckedIn, and shows a confirmation. Alternate two a, no booking today, so the system offers a walk-in booking. Alternate two b, the membership is frozen or cancelled, so check-in is blocked. Sketch the activity diagram. You have two minutes.
PAUSE: 120
QUESTION: Check In at Front Desk. Main flow: the associate selects the member from today's roster; the system verifies the booking is Confirmed and the class has not started; the system marks the booking CheckedIn; the system shows a confirmation. 2a: the member has no booking today, so the system offers a walk-in booking. 2b: the membership is frozen or cancelled, so check-in is blocked. Which flows become decisions, with what guards? Do you need a fork?
REVEAL: One decision, after the member is selected, with three guards: [membership frozen or cancelled] leads to a blocked message and an end; [no booking today] leads to a rake action for Book a Class and an end; [booking Confirmed and class not started] leads to Mark booking CheckedIn, then Show confirmation, then the activity final. No fork, because every step needs the one before it. A booking that exists but is not Confirmed, or is for a class that has already started, is not covered by any guard, which is a gap to raise with stakeholders.
TRANSITION: Dissolve.

## SEGMENT 7 [content]: Sequence diagrams: lifelines, messages and activations
### Scene 23  ·  23:39 to 24:42  ·  63 sec  ·  ~152 words
VISUAL: [diagram-build] The check-in activity diagram assembles with the three guards on one decision, the rake action and the single path to the final node; a big red cross crosses out an imaginary fork.
MOTION: The decision appears on "one decision"; the three guards appear on "membership", "booking" and "no booking today"; a gap marker lights up on "has already started"; the crossed-out fork appears on "no fork".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Spell "CheckedIn". Say "rake action".
NARRATION: Let's check your work. There is one decision after the member is selected, with three guards. Membership frozen or cancelled leads to a blocked message and an end. No booking today leads to a rake action for Book a Class, the walk-in, and an end. And booking Confirmed with the class not started leads to marking the booking CheckedIn and showing the confirmation. Did you need a fork? No. Every step needs the one before it, and a fork would be a false claim of independence. Not every diagram needs concurrency. Here is the bonus. Try the exclusive and complete rule on those guards. A booking that exists but is for a class that has already started fits none of them. The description is silent, so the guards exposed a gap to take to stakeholders. That is the notation doing its job. Now the same use case as a conversation between objects.
TRANSITION: Push.

### Scene 24  ·  24:42 to 25:41  ·  60 sec  ·  ~144 words
VISUAL: [diagram-build] A blank sequence diagram frame: participants across the top, a downward time arrow on the left, and the first message arrows appearing in order.
MOTION: The participants appear on "across the top"; the time arrow draws on "time runs downward"; two arrows of different spacing appear on "no meaning" with a cross over a ruler icon.
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "sequence diagram".
NARRATION: A sequence diagram shows how a group of participants cooperates to complete one scenario, in time order. Participants are laid out across the top. Time runs downward. Each message is an arrow between two participants, drawn at the height that places it in order relative to all the others. Read it like a script. The first message at the top happens first, the next one down happens next. How far apart the arrows are has no meaning, and there is no time scale. Only the vertical order counts. Unlike the activity diagram, the sequence diagram is about objects. The participants are instances of the classes in your class diagram, plus the actors who start things off. That is exactly why it is so useful. It tests the class model against a real scenario, and it tells you quickly if the model is missing something.
TRANSITION: Cut.

### Scene 25  ·  25:41 to 26:46  ·  64 sec  ·  ~155 words
VISUAL: [diagram-build] Four lifeline boxes appear across the top of the Book a Class sequence diagram: Member, BookingService, ClassSession, Booking. A flag marks BookingService with a question mark and the eleven-class list next to it.
MOTION: The four boxes appear one by one on "Member", "BookingService", "ClassSession" and "Booking"; the dashed lines draw down on "dashed vertical line"; the flag appears on "not one of the eleven classes".
AVATAR: Picture-in-picture bottom-right, a little cautionary.
CAPTION NOTES: Spell "BookingService", "ClassSession" and "Booking" as single words. Say "colon" when reading the label notation.
NARRATION: Each participant is a rectangle at the top with a dashed vertical line below it. That line is the lifeline. The label is an optional name, a colon, and the class name. So colon ClassSession means some object of the class ClassSession, while tueSpin colon ClassSession would mean one particular session. An actor can be a stick figure, or a box with the stereotype actor above it. Arrange the participants so the flow reads left to right, the actor first, then the first object it talks to, then the objects that one calls. Book a Class has four, the Member, a BookingService that coordinates the work, a ClassSession that knows its capacity, and a Booking created along the way. Now notice a flag on the BookingService. The eleven classes of the Pulse model do not include one. A coordinator like this is a common shortcut in analysis. Treat it as a question to settle later.
TRANSITION: Dissolve.

### Scene 26  ·  26:46 to 27:52  ·  66 sec  ·  ~160 words
VISUAL: [chart] A six-row table of message kinds builds: synchronous call, reply, asynchronous, self, create, destroy. Each row shows a tiny line sample and a Pulse Fitness example.
MOTION: Rows build on "synchronous", "reply", "asynchronous", "self message", "create" and "destroy"; the line samples draw in each row as it is named.
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "synchronous" clearly. Spell "asynchronous".
NARRATION: A message is an arrow from the sender's lifeline to the receiver's, and the arrow style tells you what kind of communication it is. A synchronous call is a solid line with a filled arrowhead. The sender waits until the receiver finishes. A reply is a dashed line with an open arrowhead, the result coming back. An asynchronous message is a solid line with an open arrowhead, and the sender carries on without waiting, like handing a confirmation email to a mail service. A self message loops back to the same lifeline, an object calling one of its own operations. A create message is a dashed line with an open arrowhead that ends at the box of the new lifeline, and a destroy is a large cross at the end of a lifeline. Two more forms exist. A found message starts from a small filled dot, a lost one ends at a dot. You will rarely need either in analysis.
TRANSITION: Cut.

### Scene 27  ·  27:52 to 28:55  ·  64 sec  ·  ~154 words
VISUAL: [side-by-side] Left: the arrow "checkCapacity" from BookingService to ClassSession. Right: the ClassSession class box from the class diagram with an operation list; a link line joins the arrow label to the matching operation.
MOTION: The arrow draws on "checkCapacity"; the link line draws on "must have an operation"; a red question mark flashes on an operation with no match on "no such operation".
AVATAR: Picture-in-picture bottom-right, emphatic.
CAPTION NOTES: Spell "checkCapacity" and say "check capacity". Spell "addBooking".
NARRATION: Now the most important rule of the notation. The label on a message is the operation being requested, with arguments if they help, such as add booking with a booking. It names an operation of the receiver's class. If a ClassSession receives check capacity, then the ClassSession class must have a check capacity operation. That is the link between the two models. Replies are labeled with what comes back, like has space, and are often left out when they carry nothing interesting. Show them when the next step depends on the answer, as it does here, because the answer decides which branch runs. And the arrow's direction means something. It points at the object that will carry out the operation, which is not always the object that seems to be in charge. If the arrow points at the wrong lifeline, the operation lands on the wrong class, and the mistake spreads into the code.
TRANSITION: Dissolve.

### Scene 28  ·  28:55 to 29:52  ·  56 sec  ·  ~136 words
VISUAL: [diagram-build] Activation bars grow on the BookingService, ClassSession and Booking lifelines in the Book a Class sequence diagram; a nested bar appears for the self call.
MOTION: The long bar grows on "long bar"; the two short bars appear on "two short ones"; the nested bar offsets on "on top of the first".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "activation bar".
NARRATION: An activation bar is a thin rectangle on a lifeline marking the time when that participant is executing, from the moment a call arrives until its work and any reply are done. When an object calls itself, a second bar is drawn on top of the first, slightly offset, which shows one operation running inside another. Activation bars show at a glance which object is in control. In the Book a Class diagram the BookingService has a long bar, because it orchestrates everything. The ClassSession has two short ones, one for the capacity check, and one for adding the booking. The Booking has short ones for confirming or waitlisting itself. If you are drawing by hand, activations are optional, but they make long diagrams much easier to read, especially for people who did not draw them.
TRANSITION: Cut.

### Scene 29  ·  29:52 to 30:19  ·  27 sec  ·  ~65 words
VISUAL: [slide] Recap card: "Time runs down. Lifelines are objects. Arrow styles: call, reply, async, self, create. Labels are operations. Bars show who is working."
MOTION: Lines build on "time runs down", "arrow styles" and "operations".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Quick recap. A sequence diagram reads like a script, from top to bottom, with only the order of arrows mattering. Lifelines are objects from the class diagram, plus the actor. Solid filled arrows are calls, dashed open arrows are replies, and creation ends at a new lifeline. Every message label is an operation on the receiver's class. And activation bars show which object is working.
TRANSITION: Dissolve.

## SEGMENT 8 [content]: Sequence diagrams: combined fragments and scope
### Scene 30  ·  30:19 to 31:17  ·  59 sec  ·  ~142 words
VISUAL: [diagram-build] A rectangle labelled alt is laid over two lifelines; a tag appears at the upper left, a dashed line splits it into two operands, and a guard appears in each.
MOTION: The rectangle appears on "rectangle"; the tag appears on "operator"; the dashed line draws on "operands"; the guards appear on "square brackets".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "combined fragment". Say "alt" as "alt".
NARRATION: A sequence diagram that could only draw one straight line of messages would be too weak, because use cases have alternate flows. The language solves that with combined fragments. A combined fragment is a rectangle drawn over the lifelines it affects, with a small tag at the upper left naming its operator. A fragment with several alternatives is split into operands by dashed horizontal lines, and each operand has a guard in square brackets. At the survey level you need five operators. They are alt, opt, loop, par and ref. Notice how familiar they are. Alt is the decision node of the activity diagram, wearing a box. Par is the fork and join. Ref reaches across to another diagram, much as the rake did. The same ideas appear in both notations, which is part of why checking one against the other works.
TRANSITION: Push.

### Scene 31  ·  31:17 to 32:18  ·  61 sec  ·  ~147 words
VISUAL: [side-by-side] Left: an alt fragment with seats available and class full operands. Right: an opt fragment with the guard receipt requested around a single message.
MOTION: The alt operands highlight in turn on "exactly one operand"; the opt box appears on "single operand"; the opt contents fade out on "skipped".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "opt" and "alt". Say "receipt requested".
NARRATION: Alt means alternatives. Exactly one operand runs, chosen by its guard, and else covers the rest. In Book a Class, the guard seats available sends the booking to confirm, and the guard class full sends it to the waitlist. The same rules as for decision guards apply. They should be exclusive and complete. Opt is the small cousin. It has a single operand that runs only if its guard is true, and otherwise the messages are skipped. Think of it as an alt with only one operand. At Pulse Fitness, send a receipt only if the member asked for one is an opt, with the guard receipt requested. When you are choosing between them, ask whether something happens in the other case. If the other case does something too, such as waitlisting, it is an alt. If the other case is simply nothing, it is an opt.
TRANSITION: Cut.

### Scene 32  ·  32:18 to 33:23  ·  65 sec  ·  ~157 words
VISUAL: [side-by-side] Three panels: a loop fragment around a reminder message with "each Confirmed booking"; a par fragment with two operands; a ref box labelled Verify Active Membership.
MOTION: The loop arrow circles on "repeats"; the par operands slide in together on "at the same time"; the ref box appears on "drawn once".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "loop", "par" and "ref". Spell "Verify Active Membership".
NARRATION: Loop repeats its operand while its guard holds, and it can state a minimum and a maximum. Send a reminder for each Confirmed booking in tomorrow's classes, one after another, is a loop. Par runs its operands at the same time, with no ordering between them. In Book a Class, adding the booking to the roster and sending the confirmation can sit in a par, which is the sequence diagram's way of saying what the fork said in the activity diagram. Ref is a reference to another sequence diagram, drawn in its own place. The included use case, Verify Active Membership, can be drawn once and referred to from every diagram that needs it. Other operators exist, such as break, which exits the enclosing fragment, and some for forbidden or critical regions. In analysis you will rarely need them, so do not memorize them. Know the five, and look up the rest when you have a reason.
TRANSITION: Dissolve.

### Scene 33  ·  33:23 to 34:18  ·  55 sec  ·  ~133 words
VISUAL: [flow-animation] The finished Book a Class sequence diagram plays message by message, from the first request to the checkCapacity reply, with the outer alt box and the Booking lifeline starting at the create message.
MOTION: The request arrow plays on "requestBooking"; the self message loops on "checks the membership"; the Booking box drops into place on "did not exist until now"; the reply arrow returns on "hasSpace".
AVATAR: Picture-in-picture bottom-right, narrating the walk-through.
CAPTION NOTES: Spell "requestBooking", "isMembershipActive", "checkCapacity", "hasSpace".
NARRATION: Now walk through the finished diagram from the top. The member sends request booking to the BookingService, a synchronous call, so the service's activation bar begins. The service checks the membership with a self message. Then the outer alt fragment begins, with the operand membership active on top and membership not active at the bottom. In the first operand, the service sends a create message, and the Booking lifeline starts there, lower than the others. That placement tells the reader that the booking did not exist until now. Then the service asks the ClassSession to check capacity and receives has space back. Everything so far is common to the main flow and to the waitlist alternate. The diagram divides only when the answer comes back, and that is where the next fragment begins.
TRANSITION: Cut.

### Scene 34  ·  34:18 to 35:18  ·  60 sec  ·  ~145 words
VISUAL: [flow-animation] The second half of the diagram plays: the nested alt splits on seats available and class full, messages appear in each operand, then the outer renewal operand appears with only one message and no create message.
MOTION: The first operand plays on "confirm"; the second operand plays on "waitlist"; a highlight circles the empty space where a create message would be on "no create message at all".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "notifyConfirmed" and "notifyWaitlisted". Say "alternate two a".
NARRATION: A second, nested alt now splits on that answer. If seats are available, the service sends confirm to the booking, add booking to the session, and notify confirmed to the member. If the class is full, it sends waitlist to the booking, receives a position, and sends notify waitlisted to the member. Then the bottom operand of the outer alt, the renewal path. It contains a single message, the prompt renewal to the member. It contains no create message at all. That absence is meaningful. It is the diagram's way of saying that no booking exists in that scenario, which is exactly the postcondition of alternate two a. A careful reader should be able to find every postcondition of the use case in the diagram, including the ones that say nothing happened. If a postcondition has no visible home in the diagram, something is missing.
TRANSITION: Dissolve.

### Scene 35  ·  35:18 to 36:22  ·  64 sec  ·  ~154 words
VISUAL: [side-by-side] Left: a tidy single-scenario diagram. Right: a sprawling diagram with fragments nested four deep, crossed out. A ref box offered as the fix.
MOTION: The tidy diagram appears on "single scenario"; the sprawling diagram appears on "deeper than two levels"; the ref box slides in on "separate diagrams".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Say "one scenario" and "ref".
NARRATION: How much should one sequence diagram hold? Strictly, a sequence diagram shows an interaction, and the cleanest way to draw one is a single scenario, one path from start to end. A use case with three flows then has three short diagrams. Fragments let you fold the alternates into one, as our figure does. That is convenient for two or three alternates. It stops being convenient when fragments nest deeper than two levels, or the diagram no longer fits on a page. Then split the scenarios into separate diagrams, and use a ref for any part that several of them share. Two scope rules keep you honest. Draw one use case at a time, never the whole system, because a whole-system sequence diagram is unreadable and is not a real artifact. And in analysis, draw only the actors and the domain classes from your class diagram. Screens, controllers and database classes belong to design.
TRANSITION: Cut.

### Scene 36  ·  36:22 to 37:22  ·  60 sec  ·  ~145 words
VISUAL: [diagram-build] A checklist beside the sequence diagram: each arrow turns green if the receiver's class has the operation, amber if it needs a decision, red if it is missing. A forgotten operation on the class side is circled.
MOTION: Arrows turn green one by one on "walk down the arrows"; one turns amber on "BookingService"; the unused operation circles on "no scenario ever calls".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "ClassSession" and "BookingService".
NARRATION: Every message is a small claim about the class diagram. When the BookingService sends check capacity to the ClassSession, it claims that ClassSession has that operation. So walk down the arrows and check each claim against the model from Week six. That check is the main way a sequence diagram improves a class model. It finds operations the model forgot to list, and classes it never created. And it finds the opposite problem too, an operation in the class model that no scenario ever calls, which makes you ask whether it is needed. In our diagram, check capacity, add booking, confirm and waitlist all land on classes that own them. But the self message on the BookingService is a question, and so are the notification messages. We will settle those in the worked example. For now, remember the habit. One arrow, one operation, one class.
TRANSITION: Dissolve.

### Scene 37  ·  37:22 to 37:52  ·  30 sec  ·  ~72 words
VISUAL: [slide] Recap card: "Fragments: alt, opt, loop, par, ref. Guards in brackets. Absent messages mean something. One scenario, or two levels of nesting. Messages are claims."
MOTION: Lines build on "alt, opt, loop, par and ref", "absent" and "claims".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Quick recap. A combined fragment boxes the messages that are conditional or repeated. Alt chooses one operand, opt runs one or skips it, loop repeats, par runs at the same time, and ref points to another diagram. The absence of a message can mean something, like no booking being created. Keep one scenario per diagram, or at most two levels of nesting. And every message is a claim about the class model.
TRANSITION: Cut.

## SEGMENT 9 [pause]: Pause and try: choose the fragment
### Scene 38  ·  37:52 to 39:47  ·  116 sec  ·  ~62 words  ·  includes 90 sec silent pause
VISUAL: [pause-card] A card with three Pulse Fitness phrases and a countdown ring.
MOTION: The three phrases appear one at a time on "asked for a receipt", "otherwise waitlist" and "each Confirmed booking"; the countdown ring fills over the pause on "ninety seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "Confirmed" with a capital C.
NARRATION: Pause the video and try this. Three phrases from Pulse Fitness requirements. One, send the receipt only if the member asked for one. Two, if seats are available confirm the booking, otherwise waitlist it. Three, for every Confirmed booking in tomorrow's classes, send a reminder. Name the combined fragment for each one, and write its guard or guards. You have ninety seconds.
PAUSE: 90
QUESTION: Name the combined fragment and the guard or guards for each phrase. One: send the receipt only if the member asked for one. Two: if seats are available confirm the booking, otherwise waitlist it. Three: for every Confirmed booking in tomorrow's classes, send a reminder.
REVEAL: One is an opt fragment with the guard [receipt requested], because nothing happens in the other case. Two is an alt fragment with two operands, [seats available] and [class full], because both cases do something. Three is a loop fragment with a guard such as [each Confirmed booking in tomorrow's classes], because the same message repeats once per booking.
TRANSITION: Dissolve.

## SEGMENT 10 [content]: Three artifacts, one use case
### Scene 39  ·  39:47 to 40:50  ·  62 sec  ·  ~151 words
VISUAL: [side-by-side] Three fragment boxes, opt, alt and loop, each drawn around its phrase, with the guards shown. A small tick appears beside each.
MOTION: The opt box appears on "opt"; the alt box with two operands appears on "both cases do something"; the loop box appears on "once per booking".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Spell "receipt requested" and "seats available".
NARRATION: Here is the check. Phrase one is an opt fragment, with the guard receipt requested. Nothing happens in the other case, so there is no second operand. Phrase two is an alt fragment with two operands, seats available and class full. Both cases do something, so both get an operand. Phrase three is a loop, with a guard such as each Confirmed booking in tomorrow's classes, because the same message repeats once per booking. If you chose alt for the first phrase, you were not wrong about the idea. An alt with an empty else does the same job. But opt says it more honestly, and it saves the reader a dashed line that means nothing. Now we have the full toolkit, two diagrams, and a use case that feeds both. The last piece is the one that decides whether any of it is worth drawing. Do the three artifacts agree?
TRANSITION: Push.

### Scene 40  ·  40:50 to 41:57  ·  67 sec  ·  ~163 words
VISUAL: [side-by-side] The three-artifacts trace figure builds row by row: use-case step, activity element, sequence messages, with the two alternate-flow rows shaded.
MOTION: Rows build on "step one", "alternate two a" and "alternate three a"; the shaded rows glow on "must appear in all three".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Book a Class". Say "alternate two a" and "alternate three a".
NARRATION: You now have three descriptions of Book a Class. The use-case description in prose, the activity diagram, and the sequence diagram. They are three views of one behavior, and each does something the others do badly. The prose carries the exact wording and the preconditions and postconditions. The activity diagram shows every branch and every parallel step at a glance. The sequence diagram shows the objects and the order of their requests. The trace figure shows how one line of the description lands in each. Step one becomes an action in the Member lane and a request booking message. Step two becomes an action and a decision, and a self message. Alternate two a becomes a guard, a renewal action and a final node, and an operand of the outer alt. Alternate three a becomes a guard, two actions, and the second operand of the inner alt. The shaded rows are the ones people forget, and the next section is about catching them.
TRANSITION: Cut.

### Scene 41  ·  41:57 to 43:04  ·  66 sec  ·  ~160 words
VISUAL: [screen-recording] The activity-sequence-stepper widget on the lecture page: the scenario selector set to seats available, then Next step pressed through the activity view, then the view switched to the sequence diagram at the same step.
MOTION: The Next button is clicked on "next step"; the view toggles to the sequence diagram on "switch views"; the scenario selector changes to class full on "class full"; the checkbox is ticked on "draft with a gap" and a red gap message appears.
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Name the widget "activity sequence stepper". Spell "Next step" and "Restart".
NARRATION: Now try it yourself in the interactive element called the activity sequence stepper. It walks Book a Class one step at a time. Choose a scenario at the top, seats available, class full, or membership not active. Press Next step, and the matching element lights up in the activity diagram. Then switch views, and the same step lights up in the sequence diagram. The three panels above the diagram show the use-case step, the activity element and the sequence messages together, so you never lose your place. Watch step five in the main flow. In the activity view, the fork and join light up. In the sequence view, two messages light up in order, and the explanation tells you why the sequence diagram has to pick one. Now the clever part. Tick the box labeled draft with a gap, choose class full, and step to the waitlist. The sequence view reports a gap. That is check two doing its job.
TRANSITION: Dissolve.

### Scene 42  ·  43:04 to 44:13  ·  69 sec  ·  ~167 words
VISUAL: [slide] A numbered list builds, checks one to three: steps, alternate flows, names and actors, each with a one-line description.
MOTION: Items build on "steps", "alternate flows" and "names and actors"; a magnifier highlights the second item on "most defects".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "fidelity" if mentioned, and say "consistency check".
NARRATION: Models drift apart when requirements change and only one of them is updated. The cure is a short, repeatable check, run whenever one artifact changes. Treat the use-case description as the master, and test the others against it. Check one, steps. Every step of the main flow appears as at least one action in the activity diagram, and at least one message in the sequence diagram. A step with no counterpart is either missing from a diagram, or not really a step. Check two, alternate flows. Every alternate flow in the description is a guarded branch in the activity diagram, and an alt operand or a diagram of its own in the sequence diagram. This one finds the most defects, because alternates are what authors forget. Check three, names and actors. The actors in the use case are the swimlanes and the actor lifelines, and the same verbs describe the same step everywhere, so a reader can search for one phrase and find it in all three.
TRANSITION: Cut.

### Scene 43  ·  44:13 to 45:15  ·  62 sec  ·  ~151 words
VISUAL: [slide] Checks four to six build on the same list: guards and ends, operations, statuses. A small Booking state machine thumbnail appears beside check six.
MOTION: Items build on "guards and ends", "operations" and "statuses"; the thumbnail slides in on "state machine".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "Requested" and "Confirmed". Say "lecture seven B".
NARRATION: Check four, guards and ends. The guards use the same wording in both diagrams, they are exclusive and complete, and the final nodes match the postconditions in the description. Check five, operations. Every message arrives at an object whose class in the class diagram has that operation, and any operation that no message ever calls gets a question mark. Check six, statuses. Every message that changes a booking's status matches a transition in the Booking state machine, which lecture seven B draws. For example, a confirm that follows has space corresponds to the transition from Requested to Confirmed. That makes check six the bridge to the next lecture. Notice that checks two and five go beyond the pair of diagrams. They reach back to the use case and across to the class model. That is the whole point. These are not separate drawings. They are one model, seen from five directions.
TRANSITION: Dissolve.

### Scene 44  ·  45:15 to 46:18  ·  63 sec  ·  ~153 words
VISUAL: [side-by-side] Left: "Not an inconsistency": the sequence diagram drawing one order for two parallel steps, the activity diagram having no objects. Right: "An inconsistency": a path in one diagram missing from the other, a guard that disagrees. Below, a five-row table of questions and the diagram to choose.
MOTION: The left panel builds on "differences of detail"; the right panel builds on "contradicts"; the question table builds on "which diagram answers which question".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "state machine diagram" in full. Spell "swimlanes".
NARRATION: Some differences are not inconsistencies. The sequence diagram has to draw add booking above notify confirmed, because messages have an order, while the activity diagram says the two steps are independent. The activity diagram has no objects at all, while the sequence diagram names four. Those are differences of detail, and each diagram is true to the use case. An inconsistency is when one diagram contradicts another. A path that exists in one and not the other, or a guard that says something different. So which diagram do you reach for? What can happen, in what order, and what runs in parallel, an activity diagram. Who is responsible for each step, and where are the hand-offs, an activity diagram with swimlanes. Which object asks which other object, and which operation does each need, a sequence diagram. What statuses can one object be in, and what moves it between them, a state machine diagram.
TRANSITION: Cut.

### Scene 45  ·  46:18 to 47:20  ·  62 sec  ·  ~150 words
VISUAL: [timeline] A horizontal chain of four artifacts: use-case description, activity diagram, sequence diagram, state machine. A requirement change card, "member must accept the waitlist offer", arrives and highlights each in turn.
MOTION: The change card drops in on "must accept"; each artifact highlights in turn on "new step", "Member-lane action", "offer message" and "new event"; a checklist tick appears on "nothing is finished".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "waitlist". Say "accepts" and "declines".
NARRATION: The reason all this matters is that requirements change. Suppose the sponsor decides that a member who is offered a waitlist place must accept it. Trace the change. The use-case description gets a new step in alternate three a. The system offers the waitlist, and the member accepts or declines. The activity diagram gains a Member-lane action and a decision with two guards, accepts and declines, and the decline branch needs its own end. The sequence diagram gains an offer message to the member, a reply, and an alt on the answer. The Booking state machine may need a new event. Nothing is finished until all four have been touched. If you update only the description, your diagrams will lie to the next reader, and a lie in a diagram is worse than a gap, because people trust pictures. The six checks are how you know that nothing was forgotten.
TRANSITION: Dissolve.

### Scene 46  ·  47:20 to 47:47  ·  26 sec  ·  ~64 words
VISUAL: [slide] Recap card: "Three views of one behavior. The use case is the master. Six checks. Detail is not contradiction. Update everything or nothing."
MOTION: Lines build on "master", "six checks" and "update everything".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Quick recap. The description, the activity diagram and the sequence diagram are three views of one behavior, and the description is the master. Six checks keep them honest, steps, alternate flows, names, guards and ends, operations and statuses. A difference of detail is fine. A contradiction is a defect. And when a requirement changes, touch every artifact, or none of them can be trusted.
TRANSITION: Cut.

## SEGMENT 11 [example]: Pulse Fitness worked example: auditing a first draft of Book a Class
### Scene 47  ·  47:47 to 48:45  ·  58 sec  ·  ~141 words
VISUAL: [whiteboard] A Pulse Fitness whiteboard with the use-case description on the left, a draft activity diagram in the middle and a draft sequence diagram on the right. A reviewer's marker is in the corner.
MOTION: The three artifacts appear on "first draft"; a magnifier appears on "before the walkthrough"; the six check labels line up along the bottom on "six checks".
AVATAR: Picture-in-picture bottom-right, a working analyst's tone.
CAPTION NOTES: Spell "Pulse Fitness" and "Harbor" exactly.
NARRATION: Let's finish by doing what an analyst does the day before a review. You have drafted Book a Class for Pulse Fitness, and tomorrow the studio managers at Riverside and Harbor will walk through it. Before you let anyone see it, you audit it. You have the use-case description, a draft activity diagram and a draft sequence diagram, and a marker. The method is the six checks, run in order, and each defect you find gets a fix and a reason. We will find four issues, and each one is a different kind of mismatch. Three of them are defects in the drawings. The fourth is not a mistake at all. It is the behavioral model finding a hole in the structural model, which is exactly why we build models in layers. Let's start with the one that finds most defects.
TRANSITION: Push.

### Scene 48  ·  48:45 to 49:47  ·  61 sec  ·  ~148 words
VISUAL: [side-by-side] Left: the draft activity diagram with its class full branch highlighted. Right: the draft sequence diagram with no waitlist messages, the inner alt missing its second operand.
MOTION: The branch highlights on "class full"; the sequence side stays plain on "nothing"; the second operand drops into place on "waitlist and notify waitlisted".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "waitlist" and "notifyWaitlisted".
NARRATION: Issue one comes from check two, alternate flows. The draft activity diagram has the class full branch, with the waitlist action. The draft sequence diagram has no waitlist messages at all. After the capacity check, it goes straight to confirm. It silently dropped alternate three a. Nobody did it on purpose. The author drew the main flow, got tired, and moved on. But think about what a developer would do with that diagram. They would implement booking with no waitlist behavior, and the first full class would break. The fix is to add the second operand to the inner alt fragment, with the guard class full, containing waitlist to the booking, and notify waitlisted to the member. Notice that this is the same defect the widget demonstrates with its gap checkbox. It is the most common one, because the main flow is exciting, and the alternates are chores.
TRANSITION: Cut.

### Scene 49  ·  49:47 to 50:51  ·  64 sec  ·  ~155 words
VISUAL: [side-by-side] Left: the draft sequence diagram with check capacity arrow going to the Booking lifeline. Right: the class diagram with ClassSession listing capacity and check capacity. An arrow reroutes from Booking to ClassSession.
MOTION: The wrong arrow appears on "to the Booking"; the class box lights on "knows its own capacity"; the arrow reroutes on "send the message to the ClassSession".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "ClassSession" and "checkCapacity".
NARRATION: Issue two comes from check five, operations. In the draft, the check capacity message goes to the Booking. But look at the Week six class model. The capacity attribute belongs to the ClassSession, and so does the check capacity operation. A booking does not know how many seats a class has, and it should not know. The ClassSession knows its own capacity and its own bookings. So the arrow is pointing at the wrong lifeline, and the operation would land on the wrong class. This is exactly the rule from earlier. Give an operation to the class that holds the information it needs. The fix is to send the message to the ClassSession, so the operation lives where the knowledge lives. Here the diagram was wrong and the class model was right. It could have been the other way around, and then you would change the class model. Either way, the check forces a decision.
TRANSITION: Dissolve.

### Scene 50  ·  50:51 to 51:55  ·  65 sec  ·  ~156 words
VISUAL: [flow-animation] The draft activity diagram where the confirmed and waitlisted paths enter a join bar. A token travels the confirmed path and stops at the join; a clock icon spins. Then the bar is replaced with a diamond and the token passes through.
MOTION: The token travels on "confirmed path"; the clock spins on "waits forever"; the bar swaps for a diamond on "replace the join with a merge".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "join" and "merge". Spell "activity final".
NARRATION: Issue three comes from check one, though it is really a drawing error. In the draft, a join bar brings the confirmed path and the waitlisted path together before the member reads the outcome. Trace a token. A member books a class with seats. The token goes down the confirmed path, through the fork and join for the roster and confirmation, and arrives at the final join. The join waits for a token on its other incoming flow. That token would come from the waitlisted path. But this booking was not waitlisted, so no token ever comes. The activity hangs. The same would happen in the other direction for a full class. Only one of the two paths is ever taken, so the right node is a merge, which lets whichever token arrives continue. The fix is a one-symbol change. But nobody finds it by reading. You find it by tracing a token with your finger.
TRANSITION: Cut.

### Scene 51  ·  51:55 to 53:01  ·  65 sec  ·  ~158 words
VISUAL: [slide] A question card titled "Open question for the Assignment four owner", with two options: add an isActive operation to Membership, or remove the coordinator and let the Member or the Membership answer. A log table with date, question, owner and status.
MOTION: The question card appears on "open question"; the two options appear on "either" and "or"; a new row is added to the log on "write it down".
AVATAR: Picture-in-picture bottom-right, measured.
CAPTION NOTES: Spell "isMembershipActive" and "BookingService". Say "Assignment four".
NARRATION: Issue four is not a mistake. It comes from check five too. The draft has the BookingService calling itself with is membership active. Walk it against the class model. A Membership has a status attribute, but no operation that answers the question. And the BookingService is not one of the eleven classes at all. So the behavioral model has found a place where the structural model is incomplete. What do you do? You do not quietly invent a class, and you do not quietly invent an operation. You log it as an open question for whoever owns the class diagram. There are two answers. Either add an is active operation to Membership, so the check lands on the class that knows the status. Or drop the coordinator and let a domain class answer the first request. Both are legitimate. The point is that the question is now written down, with an owner, instead of living in somebody's head.
TRANSITION: Dissolve.

### Scene 52  ·  53:01 to 53:58  ·  57 sec  ·  ~138 words
VISUAL: [chart] A four-row table builds: the create message, hasSpace then confirm, class full then waitlist, membership not active. Columns show the Booking status afterwards and the matching state machine transition.
MOTION: Rows build on "create message", "confirm", "waitlist" and "not active"; the last row's status cell shows "no booking" with a grey strike on "none".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "capacityChecked". Say "Requested to Confirmed".
NARRATION: With the four issues handled, run the last check, statuses, against the Booking state machine that lecture seven B draws. The create message makes the booking, and its status is Requested, which is the initial state. When has space is true and the service sends confirm, the status becomes Confirmed. That matches the transition from Requested to Confirmed, on the event capacity checked, with the guard seats available. When the class is full and the service sends waitlist, the status becomes Waitlisted. That matches the transition from Requested to Waitlisted on the same event, with the guard class full. Look at how neatly the guards line up. The same two phrases appear in the activity diagram, the sequence diagram and the state machine. That is what consistency looks like. One condition, spelled the same way, in three places.
TRANSITION: Cut.

### Scene 53  ·  53:58 to 54:57  ·  59 sec  ·  ~143 words
VISUAL: [diagram-build] The final row of the table lights up: membership not active, no create message, no booking, no transition. The three artifacts are shown together with a green tick on each of the six checks.
MOTION: The last row lights on "not every alternate flow"; the grey cell appears on "nothing to say"; the six ticks appear one by one on "all six".
AVATAR: Picture-in-picture bottom-right, satisfied.
CAPTION NOTES: Say "alternate two a".
NARRATION: The last row repeats a point from Week six that is easy to miss. Not every alternate flow produces a state change. Alternate two a, membership not active, ends before any booking exists. There is no create message. No Booking object ever exists, so the state machine has nothing to say about it. That path is handled entirely by the use-case description and the two diagrams. Trying to force it into the Booking state machine would be a mistake. So here is where the audit leaves us. The sequence diagram has its missing operand and the right receiver. The activity diagram has a merge where a join was. One open question is logged with an owner. And the statuses line up with the state machine. All six checks pass, or are written down. That is a model you can walk managers through tomorrow.
TRANSITION: Dissolve.

## SEGMENT 12 [mistakes]: Common mistakes
### Scene 54  ·  54:57 to 55:56  ·  59 sec  ·  ~142 words
VISUAL: [side-by-side] Left: a join after a decision with a stuck token. Right: a merge after a fork with a doubled token. Beneath, two decision diamonds, one with overlapping guards and one with a missing case.
MOTION: The left panel plays on "joining where a merge belongs"; the right panel plays on "twice"; the guards appear on "overlap" and "uncovered".
AVATAR: Picture-in-picture bottom-right, brisk.
CAPTION NOTES: Say "join" and "merge" slowly.
NARRATION: Five mistakes to avoid. Number one, joining where a merge belongs, or merging where a join belongs. A join after a decision waits for a token that never comes, and a merge after a fork lets every later action run twice. Trace a token through every diamond and bar before you hand the diagram in. Number two, writing decision guards that overlap or leave a case uncovered. Seats available and capacity below twenty could both be true, and a token goes two ways. Only class full leaves a token stranded when seats exist. Make guards exclusive and complete, and if you must, use else for the leftover case. Both of these mistakes can be caught the same way. Do not read the diagram. Run a token through it, once for every possible ending, and watch where the token gets stuck or doubles.
TRANSITION: Cut.

### Scene 55  ·  55:56 to 56:56  ·  60 sec  ·  ~145 words
VISUAL: [side-by-side] Left: an activity diagram with actions "click Book" and "query the table" crossed out, replaced by "Select a class" and "Verify active membership". Right: a sequence diagram where a message arrow to the wrong lifeline is redrawn.
MOTION: The crossed actions appear on "click Book"; the replacement appears on "words a stakeholder would use"; the wrong arrow redraws on "receiver's class".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "click Book" and "query the table".
NARRATION: Number three, drawing screens and code in an activity diagram, with actions such as click Book or query the table. Keep actions at the level of the use-case steps, in the words a stakeholder would use. The diagram is for the business, not for the compiler. Number four, sending messages to the wrong lifeline, or inventing operations. A message must name an operation that exists on the receiver's class. If it does not exist, either the diagram or the class diagram is wrong, and you must decide which. Never leave an arrow whose operation you cannot find. The sequence diagram is where you discover that the class model is incomplete, so treat every such arrow as a finding, not as noise. Write it down and ask. That is how a model improves, and it is the difference between drawing a diagram and analyzing a system.
TRANSITION: Dissolve.

### Scene 56  ·  56:56 to 57:49  ·  53 sec  ·  ~128 words
VISUAL: [slide] A drifting-models picture: three documents slowly sliding out of alignment; then a six-item checklist locks them back. A reminder card: "Run the six checks after every change."
MOTION: The documents drift apart on "drift"; the checklist appears on "six consistency checks"; the documents snap into line on "after every change".
AVATAR: Picture-in-picture bottom-right, practical.
CAPTION NOTES: Spell "consistency".
NARRATION: Number five, letting the diagrams drift. That can mean leaving an alternate flow out of the sequence diagram, or nesting fragments until nobody can read them, or changing the use case without redrawing both diagrams. It happens slowly, and it is nobody's fault. Someone updates one document in a hurry, and a month later nobody can say which version is true. The defense is dull and it works. Run the six consistency checks after every change, even a small one. Steps, alternate flows, names, guards and ends, operations and statuses. The whole check takes a few minutes. Finding the same mismatch in construction takes days. And finding it after go-live means a member standing at the Harbor front desk with a booking the system says does not exist.
TRANSITION: Cut.

## SEGMENT 13 [summary]: Summary and what comes next
### Scene 57  ·  57:49 to 58:44  ·  55 sec  ·  ~133 words
VISUAL: [slide] A one-page summary card with two columns, activity diagram and sequence diagram, and a consistency strip across the bottom.
MOTION: The activity column builds on "tokens"; the sequence column builds on "script"; the consistency strip slides across on "six checks".
AVATAR: Picture-in-picture bottom-right, warm.
CAPTION NOTES: Spell "activity diagram" and "sequence diagram".
NARRATION: Let's pull it together. Behavioral models show how a system acts, which a class diagram cannot. An activity diagram models a process as tokens moving through actions. Decisions send one token down one guarded path, and merges let any arriving token through. A fork starts parallel flows, and a join waits for all of them. Swimlanes show who is responsible for each action. A sequence diagram models one scenario as messages between lifelines, read from top to bottom. Calls, dashed replies, asynchronous messages, self messages, creation and activation bars carry the detail, and alt, opt, loop, par and ref carry the alternatives. Every message claims an operation on the receiver's class. The use-case description, the activity diagram and the sequence diagram are three views of one behavior, and six checks keep them consistent.
TRANSITION: Push.

### Scene 58  ·  58:44 to 59:43  ·  60 sec  ·  ~144 words
VISUAL: [slide] Preview card for lecture seven B: a small Booking state machine with Requested, Confirmed, Waitlisted and the guards seats available and class full. A lab three badge in the corner and a to-do note about Assignment three alternate flows.
MOTION: The three states appear on "Requested", "Confirmed" and "Waitlisted"; the guards appear on "two guards"; the lab badge slides in on "lab three".
AVATAR: Full-screen presenter for the final sentences, warm and direct.
CAPTION NOTES: Say "lecture seven B". Spell "Waitlisted". Say "state machine diagram".
NARRATION: Next time, lecture seven B, the state machine diagram. It takes the third behavioral view. Instead of following a flow of work, or a conversation between objects, it follows one object through its whole life. You will meet states, events, guards, effects, entry, do and exit actions, and deferred events. And you will draw the Booking life cycle that this lecture has been pointing at, with the transitions from Requested to Confirmed and from Requested to Waitlisted that we just matched to our diagrams. Lab three, the state machine engine, is assigned this week, and its due date is on the week overview. Before the next lecture, reread your Assignment three alternate flows and ask of each one a single question. Does it change the status of some object? The ones that do are where state machines begin. See you in lecture seven B.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Behavioral modelling: activity diagrams and sequence diagrams" with week seven and lecture A identifiers
- The studio manager's and developer's two questions about Book a Class, shown as sticky notes
- Five-model table: use case, class diagram, activity diagram, sequence diagram and state machine diagram, each with the question it answers
- The Book a Class description: the precondition, steps one to six, alternate flows 2a and 3a, and the three postconditions
- Token animation labels: initial node, action, activity final node, flow final node, decision with guards, merge, fork, join
- Four-node comparison: tokens in, tokens out and whether the node waits, with the stuck-join and double-run error cases
- Five-step procedure for building an activity diagram from a use case
- Sequence message kinds: synchronous call, reply, asynchronous message, self message, create, destroy, with line and arrowhead samples
- Combined fragment tags: alt, opt, loop, par and ref with Pulse Fitness examples and guards
- Six consistency checks: steps, alternate flows, names and actors, guards and ends, operations, statuses
- The audit table of four issues and the status table matching the Booking state machine
- Five common mistakes with their fixes, and the lecture seven B preview card

## ASSETS NEEDED
- Export the five diagrams from the site: w07a-activity-notation.svg, w07a-book-class-activity.svg, w07a-sequence-notation.svg, w07a-book-class-sequence.svg and w07a-three-artifacts.svg
- Screen-record the activity-sequence-stepper widget: walk the main flow in the activity view, switch to the sequence view at the same step, choose class full and membership not active, then tick the draft with a gap box and show the gap message
- Build the running Pulse Fitness whiteboard that grows across the lecture: the description, then the activity diagram, then the sequence diagram, then the audit marks in a reviewer's colour
- Token animations for decision, merge, fork and join, including the stuck join and the doubled merge
- Animated message playback of the Book a Class sequence diagram, with the Booking lifeline dropping in at the create message
- B-roll or illustrations: a front-desk tablet, a studio manager reading a printed diagram, a developer with a question, a reviewer's marker on a whiteboard
- Side-by-side comparison panels: alt versus opt, activity decision versus sequence alt, a tidy single-scenario diagram versus a deeply nested one

## CHAPTER LIST
- 00:00 Cold open: Two questions the use case cannot answer
- 01:07 What you will be able to do
- 02:10 Behavior over time: why a second kind of model
- 07:56 Activity diagrams: actions, flow and decisions
- 13:50 Activity diagrams: concurrency, swimlanes and when to use them
- 21:09 Pause and try: draw the check-in flow
- 23:39 Sequence diagrams: lifelines, messages and activations
- 30:19 Sequence diagrams: combined fragments and scope
- 37:52 Pause and try: choose the fragment
- 39:47 Three artifacts, one use case
- 47:47 Pulse Fitness worked example: auditing a first draft of Book a Class
- 54:57 Common mistakes
- 57:49 Summary and what comes next

