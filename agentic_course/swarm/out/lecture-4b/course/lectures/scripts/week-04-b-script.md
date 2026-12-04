# Week 04 · Lecture B script: Requirements determination

STATUS: deck-based
WORDS: 8015
RUNTIME: 59:17

## SEGMENT 1 [cold-open]: What does the front desk actually need?
### Scene 1  ·  00:00 to 01:09  ·  69 sec  ·  ~166 words
VISUAL: [slide] Title card "Requirements determination", then a photo placeholder of a busy lobby with a sticky note on a tablet. A speech bubble over the associate reads "Just make it fast".
MOTION: Title builds in on "Pulse Fitness"; the sticky note slides onto the tablet on "ticks them off"; the speech bubble pops in on "make it fast".
AVATAR: Picture-in-picture bottom-right, warm and direct, like telling a story.
CAPTION NOTES: Spell "Pulse Fitness" and "Uptown" exactly.
NARRATION: It is nine fifteen on a Saturday morning at the Uptown studio, and the lobby is full. Two cycling classes start in ten minutes. Behind the desk, an associate is scrolling a tablet that is slow to find each member. So she does what people do when software lets them down. She calls names across the room and ticks them off on a sticky note. Now imagine you are the systems analyst, and you ask her what the new Pulse Fitness system should do. She sighs and says, just make it fast and make it work. That answer is honest, and it is nearly useless. You cannot build it. You cannot test it. Two people reading it would picture two different things. And the most important fact in the whole scene, the sticky note, is something she never thought to mention. Today is about how analysts get from that sigh to statements a team can build, and how they find the things nobody thinks to say.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:09 to 02:02  ·  53 sec  ·  ~129 words
VISUAL: [slide] Five objectives appear one at a time, with the course objective tags CO-3 and CO-1 in the corner.
MOTION: Each line slides in on its key verb: on "classify", on "apply", on "describe", on "compare", on "explain".
AVATAR: Full-screen presenter, calm and organized, gesturing at each item.
CAPTION NOTES: Expand JAD as Joint Application Development on first use.
NARRATION: By the end of this lecture you will be able to do five things. First, classify a requirement as functional, non-functional, or too vague to classify, and rewrite a vague one so a tester could check it. Second, apply a set of quality checks to a requirement and repair the ones that fail. Third, describe how interviews, Joint Application Development, questionnaires, document analysis and observation work, including one typical risk of each. Fourth, compare those five techniques on depth, breadth, integration, user involvement and cost, and justify a sequence for a real project. Fifth, explain how your methodology changes when requirements work happens, and where storyboards, prototypes and artificial intelligence tools fit. The first four support course objective three, gathering and documenting requirements. The last supports course objective one.
TRANSITION: Cut.

## SEGMENT 3 [content]: What requirements are, and the two kinds
### Scene 3  ·  02:02 to 03:07  ·  65 sec  ·  ~156 words
VISUAL: [slide] A definition card: "Requirement: what the system must do, or how well." Beside it a short flow: Business need, then Detailed requirements, then Models, design and tests.
MOTION: The card builds in on "what, not how"; the flow arrows draw on "business need"; the three downstream boxes light up one by one on "tester".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Expand PBMS as Pulse Booking and Membership System on first use.
NARRATION: Start with the vocabulary. A requirement is a statement about what a system must do, or what qualities it must have. Requirements determination is the work of producing those statements. You gather information from stakeholders, you analyze it, and you document the result in a form other people can review. Notice that it is three verbs, not one. Collecting alone gives you a heap of contradictions and wishes. Writing alone gives you a document nobody agreed to. Where does it fit in the project? Back in planning, a system request named the business need in broad terms. For the Pulse Booking and Membership System, the broad needs were membership, class booking with real waitlists, front-desk check-in, equipment tracking and cross-studio reporting. Requirements determination turns each of those into detailed statements that a modeler, a designer and a tester can all use. The same sentence has to serve all three of them, which is a demanding standard.
TRANSITION: Dissolve.

### Scene 4  ·  03:07 to 04:17  ·  70 sec  ·  ~169 words
VISUAL: [side-by-side] Left: "What" examples on green-tinted cards, such as "A member can see her place in the waitlist". Right: "How" examples on amber cards, such as "Show the place in a green badge in the corner".
MOTION: Left card slides in on "see her place"; right card slides in on "green badge"; a boundary line draws between them on "design decision".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "waitlist" as one word.
NARRATION: Requirements answer what questions. What must happen. What must be stored. What standard must be met. They try to stay out of how. A member can see her place in the waitlist is a requirement. Show the place in a green badge in the top right corner is a design decision that has sneaked in. Why does that matter? Because every design choice hidden inside a requirement takes a choice away from the designers, who might have found a better solution. The line is not absolute. Sometimes a constraint is real, for example Pulse Fitness keeps its existing payment gateway, and that belongs in the requirements. But as a habit, ask of each sentence, am I describing the need or the answer? Done well, requirements work does four jobs. It defines the scope, so the team knows what is in and out. It lets you rank items against the fixed ClassSpot deadline. It feeds modeling, design and testing. And it catches mistakes on paper, where they cost almost nothing.
TRANSITION: Dissolve.

### Scene 5  ·  04:17 to 05:15  ·  58 sec  ·  ~141 words
VISUAL: [diagram-build] A running Pulse Fitness stakeholder wheel: associate, instructor, coordinator, manager, member, each with one short quoted need.
MOTION: Stakeholders appear one by one on "the associate", "the instructor" and "the member"; a thin line connects each to the center box "PBMS requirements".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "PBMS". No new acronyms.
NARRATION: Every requirement comes from a person or a document, which means this work is always about stakeholders. At Pulse Fitness there are many. About twenty front-desk associates who use the check-in console constantly and have little formal power. Around thirty-five instructors, loyal to the brand, some with personal followings they do not want disrupted. Four equipment coordinators, who want less paperwork, not more. Four studio managers, who want visibility. And about nine thousand members, who never sit in a meeting, yet decide the project's success by whether they stay. Notice how different those needs are. The associate wants speed. The instructor wants flexibility. The manager wants reports. The member wants to know she has a spot. The analyst's job is not to pick a favorite. It is to hear all of them, write each need clearly, and surface the conflicts early.
TRANSITION: Push.

### Scene 6  ·  05:15 to 06:20  ·  65 sec  ·  ~157 words
VISUAL: [slide] Two columns: "Functional: what the system does or holds" and "Non-functional: how well, with a measure". Pulse Fitness examples fill each column, one pair at a time.
MOTION: Left column builds on "cancel a booking"; right column builds on "five seconds"; a connecting bracket appears on "two kinds".
AVATAR: Full-screen presenter, then picture-in-picture bottom-right.
CAPTION NOTES: Expand FR and NFR on first use: functional requirement, non-functional requirement.
NARRATION: Requirements come in two broad kinds, and telling them apart is the first skill of the day. A functional requirement describes something the system does, or something it must hold. It has a verb a user could point to. Book. Cancel. Check in. Log an issue. Show a status. For example, a member can cancel a booking before the class starts. A non-functional requirement describes a quality of how the system behaves. How fast. How reliable. How secure. How easy to learn. How well it grows. For example, check-in takes five seconds or less for ninety-five percent of members at peak. That figure is an illustrative target for teaching, not a fact from the case. You rarely point to a non-functional requirement on a screen. You notice it when it is missing, usually as a complaint. Why is the page slow? Why did it lose my booking? Why can the next studio not use the same data?
TRANSITION: Dissolve.

### Scene 7  ·  06:20 to 07:32  ·  72 sec  ·  ~174 words
VISUAL: [side-by-side] Left: a reminder icon with the sentence "The system sends a booking reminder before class." Right: a stopwatch with "Reminders arrive within one minute of their send time." A bridge arrow connects them: "same feature".
MOTION: Left sentence appears on "sends a reminder"; right sentence appears on "one minute"; the bridge arrow draws on "two requirements".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Mark the one-minute figure as an illustrative target on screen.
NARRATION: A single feature often produces both kinds, and this is where beginners get stuck. Take the booking reminder. The system sends a booking reminder to the member before class. That is functional. It says the feature must exist. Now add, reminders arrive within one minute of their scheduled send time, again as an illustrative target. That is non-functional. It says nothing new about what the system does. It sets a standard for how well the reminder must work. Ask yourself which sentence a tester would write a test case from, and you will often find you need both. Here is a quick sorting test. Ask two questions in order. First, does the statement name something the system does or holds? If yes, it is probably functional. Second, does it set a standard for how well something is done? If yes, it is non-functional. And if you cannot answer either, because the statement has no measure, you have found a third thing, which is a statement that is too vague to be a requirement yet.
TRANSITION: Dissolve.

### Scene 8  ·  07:32 to 08:43  ·  71 sec  ·  ~171 words
VISUAL: [screen-recording] The requirement-sorter widget on the lecture page. Show cards being dragged into the three bins, then the Check my sorting button revealing red and green cards with notes.
MOTION: A card drags into the Functional bin on "drag"; the vague bin fills on "easy to use"; green and red marks appear on "check my sorting".
AVATAR: Voice-only over the screen recording.
CAPTION NOTES: Name the widget: requirement sorter. Spell "non-functional" with the hyphen.
NARRATION: Now try it yourself. On the lecture page there is an interactive element called the requirement sorter. It gives you thirteen Pulse Fitness statements and three bins. Functional, non-functional, and too vague to test. You can drag a card onto a bin, or press the buttons on the card, which works from the keyboard too. When you press check my sorting, each card turns green or red, and tells you why. Watch for a few traps. The booking screen must be easy to use looks like a non-functional requirement, but easy has no measure, so it belongs in the vague bin, and the widget offers a testable rewrite. Member contact details are encrypted wherever they are stored is non-functional, a security quality. And the reminder pair from a moment ago appears in the list, one in each bin. Some cards sit on the line. Only studio managers can see cross-studio reports is both a protection and a behavior. Do not argue about the label. Write it once, clearly, with a source.
TRANSITION: Dissolve.

### Scene 9  ·  08:43 to 09:05  ·  22 sec  ·  ~53 words
VISUAL: [slide] Recap card with three bullets: "Requirements say what, not how", "Functional: does or holds", "Non-functional: how well, with a measure".
MOTION: Bullets appear on "what", on "does or holds" and on "measure".
AVATAR: Full-screen presenter, brisk.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. A requirement says what the system must do or how well, and it stays out of how. Functional requirements describe behavior or stored information. Non-functional requirements describe a quality with a measure. And a statement with no measure is not a non-functional requirement yet. It is a question waiting for a number.
TRANSITION: Cut.

## SEGMENT 4 [content]: Writing requirements that can be checked
### Scene 10  ·  09:05 to 10:07  ·  62 sec  ·  ~150 words
VISUAL: [slide] A table with two columns, "Check" and "Question to ask", starting with Singular and Unambiguous. Failing example shown beside each.
MOTION: Row one builds on "and"; the bad sentence splits into three on "split it"; row two builds on "handle full classes properly".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Show the example sentences exactly as on the lecture page.
NARRATION: A requirement can be on the right topic and still be useless. So analysts run a short set of quality checks. The first is singular. Does the statement say one thing? Members can book, cancel and rebook a class and receive a confirmation is not one requirement. It is at least three or four, glued together with the word and. If a tester passes the booking and fails the confirmation, what happened to the requirement? You cannot trace it, test it or rank it as a unit. So split it, and give each piece its own identifier. The second check is unambiguous. Could two readers understand it differently? The system should handle full classes properly fails, because properly hides a decision. Compare, when a class is full, the system places the member on a waitlist. That sentence has a trigger and a result, and everyone reads it the same way.
TRANSITION: Dissolve.

### Scene 11  ·  10:07 to 11:13  ·  66 sec  ·  ~160 words
VISUAL: [diagram-build] A "warning words" cloud: fast, easy, user-friendly, flexible, robust, secure, as needed. One word at a time is struck through and replaced by a measured rewrite.
MOTION: Cloud words appear on "fast"; the strike-through draws on "ask a question"; the rewrite slides in on "ninety-five percent".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Mark every number in the rewrites as an illustrative target.
NARRATION: The third check is the one that matters most. Is it testable? Can a tester say pass or fail without arguing? The booking screen must be easy to use is not testable. Easy for whom, learning for how long, doing what? Certain words nearly always signal this problem. Fast. Easy. User-friendly. Flexible. Robust. Secure on its own. As needed. Each one hides a missing measure or a missing decision. Your job is not to swap in a guess. It is to ask a question that produces a number. Ask the Riverside manager what a good first booking looks like, and you might arrive at, a first-time member completes a booking in under two minutes with no help. That is a rewrite you can test, and you would confirm the number with the sponsor. Where this course uses a figure that the case packet did not supply, we mark it as illustrative, because in a real project it would be negotiated.
TRANSITION: Dissolve.

### Scene 12  ·  11:13 to 12:19  ·  66 sec  ·  ~159 words
VISUAL: [side-by-side] Left: "Wish", an app that plays music. Right: "Requirement", a member can filter the schedule by class type. Below each, a solution-free check and a necessary check.
MOTION: The music-app card fades out on "not a requirement"; the filter card brightens on "filter the schedule"; a needs-trace line draws on "real need".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "solution-free" with the hyphen.
NARRATION: Three more checks. Necessary: does the statement trace to a real need, or is it somebody's wish? The app should play music is not wrong, but nobody can say what problem it solves, so it does not belong in the requirements. It can go on a future list if a stakeholder insists. Feasible: can it be built within the constraints? The system must work with no internet at all conflicts with a booking system whose data must be shared across studios. Reconsider it. And solution-free: use a drop-down menu for class type is a design choice. The need behind it is that a member can filter the schedule by class type. State the need, and let the designers choose the control. There are two more habits. Every requirement gets a priority, high, moderate or low, agreed with the sponsor. And every requirement gets a stable identifier, so that nothing else breaks when someone reads the list a month later.
TRANSITION: Dissolve.

### Scene 13  ·  12:19 to 13:22  ·  63 sec  ·  ~153 words
VISUAL: [slide] A starter requirements table: columns ID, Statement, Priority, Source. Two rows filled: FR-02 and NFR-01.
MOTION: Columns appear one at a time on "identifier", "priority" and "source"; the two rows fill in on "never renumbered".
AVATAR: Full-screen presenter.
CAPTION NOTES: Spell FR-02 and NFR-01 as shown; say functional requirement two and non-functional requirement one.
NARRATION: Good teams keep requirements in a table, not in paragraphs. A starter row has four parts. An identifier. A statement. A priority. And a source, meaning who asked or which document it came from. In this course, functional requirements are numbered with the letters F R, as in functional requirement two, and non-functional ones with N F R. Use the same format everywhere. Never renumber to tidy up, because other documents will point at the old number. The statement itself usually begins with the system shall, or names the actor, as in, a member can. Which convention you choose matters less than using it consistently. Why record the source? Because without it you cannot ask a follow-up question, and you cannot judge how much weight a statement deserves. A requirement that came from a studio manager, an associate and the complaint records is much stronger than one that came from one passing remark.
TRANSITION: Dissolve.

### Scene 14  ·  13:22 to 14:25  ·  63 sec  ·  ~152 words
VISUAL: [slide] Four habit cards stacked: "Collect first, sort later", "Record the source", "Guard the scope", "Prioritize against the deadline".
MOTION: Cards slide in one by one on "collect", on "scope" and on "deadline".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "future enhancements list" exactly.
NARRATION: Now some habits for gathering itself. First, collect first and sort later. When you talk with a business leader, do not make her stop and say whether her point is functional or non-functional. Capture it in her words, and sort it afterwards. Interrupting to fix vocabulary costs you information and trust. Second, guard the scope. Stakeholders will raise good ideas the project cannot afford. Write them on a future enhancements list with the name of the person who asked, instead of silently adding them or silently dropping them. The case packet puts a loyalty points program out of scope, so if a member asks for one, it goes on that list as a future enhancement. Third, rank against the constraints. The ClassSpot sunset is eight months away and does not move, so anything booking cannot go live without is high. The sponsor decides the ranking. Your job is to make it visible.
TRANSITION: Dissolve.

### Scene 15  ·  14:25 to 15:26  ·  61 sec  ·  ~148 words
VISUAL: [timeline] Two horizontal bars. Top: a plan-driven bar with one thick requirements block early. Bottom: an adaptive bar with small requirements blocks in every short cycle.
MOTION: The thick block builds on "one deep push"; small blocks appear one by one on "every cycle"; a shared label "same techniques" fades in on "how often".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Refer back to Lecture 4A once. No new acronyms.
NARRATION: Last lecture compared methodologies, and they disagree about when to do requirements work. A plan-driven project gathers requirements deeply in one early push, then controls change after the document is signed. An adaptive project, agile for example, gathers and refines requirements in every short cycle, using a backlog of items and frequent contact with users. The techniques you are about to meet are the same in both worlds. What differs is how often you use them, and how much you write down each time. At Pulse Fitness the date is fixed and bookings must not be disrupted at go-live. That argues for enough up-front gathering to settle the core, such as booking rules and check-in, with short feedback loops for details like screen layout. Requirements work does not end when the first document is written. It runs on through analysis, and you keep checking scope as you go.
TRANSITION: Dissolve.

### Scene 16  ·  15:26 to 15:48  ·  22 sec  ·  ~52 words
VISUAL: [slide] Recap card: "Singular, unambiguous, testable", "Necessary, feasible, solution-free", "Priority, ID, source", "Collect first, guard scope".
MOTION: Lines appear on "testable", on "source" and on "scope".
AVATAR: Full-screen presenter, brisk.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. A good requirement is singular, unambiguous and testable. It meets a real need, can be built and states the need rather than the design. It carries a priority, a stable identifier and a source. And while gathering, you collect first and sort later, and park out-of-scope ideas on a future list.
TRANSITION: Cut.

## SEGMENT 5 [pause]: Pause and try: one sentence, three requirements
### Scene 17  ·  15:48 to 18:14  ·  147 sec  ·  ~65 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A question card with a countdown ring and the manager's sentence in a speech bubble.
MOTION: The countdown ring runs on "two minutes"; the speech bubble appears on "paid up".
AVATAR: Voice-only over visuals, then silent during the countdown.
CAPTION NOTES: Spell "paid up" in quotation marks on screen.
PAUSE: 120
QUESTION: A Riverside studio manager says: "The check-in screen should be quick and simple, and it must show whether the member is paid up." Split this into separate requirements. Say which are functional and which are non-functional, rewrite any vague part so a tester could check it, and name one question you would ask the manager about "paid up".
REVEAL: Three requirements. Functional: the check-in screen shows whether the member's membership is in good standing. First ask what "paid up" means: billing status in FitBill, or membership status such as active, frozen or cancelled? Non-functional, quick: check-in takes 5 seconds or less for 95 percent of members at peak (illustrative). Non-functional, simple: a new associate completes a check-in unaided after one short training session (illustrative). One sentence, three requirements, two kinds, one open question.
NARRATION: Pause the video and try this. A Riverside studio manager says, the check-in screen should be quick and simple, and it must show whether the member is paid up. Split that into separate requirements. Say which are functional and which are non-functional. Rewrite any vague part so a tester could check it. And name one question you would ask about paid up. Take two minutes.
TRANSITION: Cut.

### Scene 18  ·  18:14 to 19:18  ·  63 sec  ·  ~153 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard. The manager's sentence is cut into three sticky notes, each tagged with F, N or N, and a question mark note beside the word "paid up".
MOTION: The sentence splits on "three"; tags land on "functional" and "non-functional"; the question mark pulses on "paid up".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: The five-second and ninety-five percent figures are illustrative; show the label on screen.
NARRATION: Here is the decomposition. That one sentence holds three requirements, not one. The first is functional. The check-in screen shows whether the member's membership is in good standing. The other two are non-functional, and they are the vague ones. Quick becomes check-in takes five seconds or less for ninety-five percent of members at peak, an illustrative target. Simple becomes a new associate completes a check-in unaided after one short training session, also illustrative. Notice that I turned a feeling into a number, and the sponsor still has to approve it. Now the part many people miss. What does paid up mean? It could mean the billing system shows no overdue payment. It could mean the membership is active rather than frozen or cancelled. Those are different data from different tools, and Pulse Fitness has three disconnected tools. One sentence, three requirements, two kinds, and one open question that only a person can answer.
TRANSITION: Dissolve.

## SEGMENT 6 [content]: Interviews and Joint Application Development
### Scene 19  ·  19:18 to 20:17  ·  60 sec  ·  ~144 words
VISUAL: [flow-animation] A five-step flow: Select and schedule, Design questions, Prepare, Conduct, Follow up. A paper summary icon travels back to the interviewee at the last step.
MOTION: Steps light up in order on "select", on "prepare" and on "follow up"; the summary icon travels on "send a short summary".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Now the techniques, starting with the one everybody thinks of first. An interview is a conversation in which you question a stakeholder. It is popular because it gives depth, and it lets you chase a surprise wherever it leads. It is also easy to do badly, so treat it as a process with five steps. One, select the people and schedule them. Two, design the questions, meaning the topics, the order and what you hope to learn from each. Three, prepare, which includes choosing a style. Four, conduct the interview. Listen more than you talk, take notes or record with permission, and follow the thread. Five, follow up. Send a short written summary soon afterwards and ask the person to correct it. A misunderstanding caught the next day costs you five minutes. The same misunderstanding caught in design review can cost you a screen.
TRANSITION: Dissolve.

### Scene 20  ·  20:17 to 21:24  ·  67 sec  ·  ~162 words
VISUAL: [side-by-side] Left: a structured interview sheet with numbered questions. Right: an unstructured interview as a loose topic map with three bubbles. Below, a row of interviewee badges: associate, instructor, coordinator, manager.
MOTION: The sheet builds on "planned list"; topic bubbles appear on "lead the conversation"; badges appear on "across the hierarchy".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "loudest-voice bias" with hyphen.
NARRATION: Step three asked you to choose a style. A structured interview uses a planned list of questions in a sensible order, so answers from different people can be compared. An unstructured interview follows a few topics and lets the conversation lead. That suits early exploration, when you do not yet know what to ask. Many analysts blend them. Who you pick matters as much as how you ask. At Pulse Fitness, interviewing only the sponsor and the studio managers would give you the official version of how work happens. The associates who fight the tablet every Saturday may tell you something different. This is called loudest-voice bias. The people with the most authority are the easiest to reach, so their view crowds out everyone else's. The cure is to interview across the hierarchy, not only up it. A few associates, a few instructors, a coordinator and a manager from each studio will tell you more than the best conversation with one executive.
TRANSITION: Dissolve.

### Scene 21  ·  21:24 to 22:28  ·  64 sec  ·  ~154 words
VISUAL: [slide] A three-row table: Closed-ended, Open-ended, Probing. Each row has a Pulse Fitness question.
MOTION: Rows build on "how many", on "what happens when" and on "give me an example".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Show the three example questions exactly as on the lecture page.
NARRATION: Three kinds of question do three different jobs. A closed-ended question asks for a fact or a short answer. How many members do you check in during the Saturday morning peak? Closed questions are efficient, but they can only confirm what you already thought to ask. An open-ended question invites a story, an opinion or a problem. What happens when a member says she booked a class you cannot find? Open questions find surprises. And a probing question follows up on an answer to go deeper. Can you give me an example from last Saturday? What did you do next? Probing turns a vague complaint into something specific, and it is the skill that separates a good interviewer from a note taker. One warning. Avoid leading questions such as, wouldn't a waitlist fix this? They tell the person what you want to hear, and people are polite. You will get agreement instead of information.
TRANSITION: Dissolve.

### Scene 22  ·  22:28 to 23:30  ·  62 sec  ·  ~150 words
VISUAL: [diagram-build] The question-levels diagram, built from the top: high-level, medium-level, low-level boxes, then the downward and upward arrows.
MOTION: The three boxes build one by one on "how could check-in run better"; the downward arrow draws on "top-down"; the upward arrow draws on "bottom-up".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Show diagram w04b-question-levels.svg. Spell "top-down" and "bottom-up" with hyphens.
NARRATION: You can also organize an interview by level of detail. Look at the diagram. A high-level question is broad. How could check-in at Pulse Fitness run better? A medium-level question narrows it. What slows the Saturday morning rush at the front desk? A low-level question is very specific. When ClassSpot and the paper binder disagree, what exactly do you do next? A top-down interview starts at the broad end and narrows with follow-ups. It suits stakeholders who think in goals, such as managers. A bottom-up interview starts with specific incidents and widens to the big picture. It suits people who live in the detail, such as the associate who remembers exactly what went wrong last weekend. Neither is better. If a person freezes at a broad question, drop down a level. If she is lost in a story, climb back up and ask what it means for the whole process.
TRANSITION: Dissolve.

### Scene 23  ·  23:30 to 24:39  ·  69 sec  ·  ~167 words
VISUAL: [slide] A JAD room layout: facilitator at the whiteboard, one scribe, participants around a table, a shared screen. Labels on each role.
MOTION: Roles appear on "facilitator", on "scribe" and on "ground rules"; the room fills with participants on "ten to twenty".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Write Joint Application Development, then JAD. Never expand it any other way.
NARRATION: Interviews hear one person at a time. Joint Application Development, or JAD, brings the people who use the system and the analysts into one structured working session, in a room or on a video call, so that requirements are gathered and decided together. The session is run by a facilitator, a neutral person who keeps to the agenda, draws out quiet voices and stops any one voice dominating. This is the hardest role, and a weak facilitator is the most common reason a session fails. One or two scribes record decisions so that the facilitator can keep the conversation moving. The textbook describes typical sessions of roughly ten to twenty participants. A company the size of Pulse Fitness might run smaller sessions, which is fine so long as every important role is present. The planning decides the outcome. Prepare an agenda, ask people to bring forms or manuals, and agree ground rules in advance, such as one conversation at a time and no ranking by job title.
TRANSITION: Dissolve.

### Scene 24  ·  24:39 to 25:48  ·  69 sec  ·  ~167 words
VISUAL: [side-by-side] Left: two separate interview notes, one from an instructor and one from an associate, pointing in opposite directions. Right: one agreed decision card from a JAD session.
MOTION: The two notes slide in on "two interviews"; they merge into one card on "same room"; a warning tag appears on "senior voices".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Joint Application Development" in full on first mention in this scene.
NARRATION: What is JAD good at? Of the five techniques in this lecture, it is the only one rated high for integration of information. Conflicting views are reconciled in front of everyone, so you leave with one agreed picture instead of a pile of separate notes. It also rates high on user involvement, because people who helped make a decision are more likely to accept it later. Pulse Fitness has a real conflict to settle. Instructors want to protect their regulars. Front-desk staff want simple rules they can explain in seconds. Two interviews give you two opinions and a headache. One session lets both sides hear each other, and gives the sponsor's representative a way to decide. What can go wrong? It costs many busy people their time at once. Senior voices can dominate, the group can drift toward the first idea that sounds good, and with no agenda it turns into a complaint meeting. Even so, a well-run session often costs less than the interviews it replaces.
TRANSITION: Dissolve.

### Scene 25  ·  25:48 to 26:12  ·  24 sec  ·  ~57 words
VISUAL: [slide] Recap card: "Interviews: five steps, three question types", "Top-down or bottom-up", "JAD: facilitator, agenda, integration".
MOTION: Lines appear on "five steps", on "probing" and on "integration".
AVATAR: Full-screen presenter, brisk.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. An interview is a five-step process, using closed, open and probing questions, organized top-down or bottom-up, and drawn from people across the hierarchy to avoid loudest-voice bias. Joint Application Development puts users and analysts in one facilitated session. It is strong on integration and involvement, and it stands or falls on the facilitator and the planning.
TRANSITION: Cut.

## SEGMENT 7 [content]: Questionnaires, document analysis and observation
### Scene 26  ·  26:12 to 27:13  ·  61 sec  ·  ~148 words
VISUAL: [chart] A simple funnel: about nine thousand members at the top, a sample of respondents in the middle, the self-selected few who reply at the bottom.
MOTION: The funnel draws on "nine thousand"; the sample band highlights on "choose the sample on purpose"; the bottom band shrinks on "who replies".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Illustrative funnel shape only; no response numbers are shown.
NARRATION: Next, the technique for reaching many people. A questionnaire is a set of written questions that people answer on their own, on paper or online. It earns its place in three situations. When you need to hear from many people. When you need both facts and opinions. And when the users are outside your organization and cannot be brought into a room. Pulse Fitness has about nine thousand members across four studios. You cannot interview them, and you cannot seat them in a session. But you can ask a well-chosen sample. Choose it on purpose. Draw respondents from all four studios, from Basic, Premium and Elite tiers, and from heavy and light users. A questionnaire sent only to the most active members would measure the opinions of people who already like the product. Sampling is the first design decision, and it decides what the results can honestly claim.
TRANSITION: Dissolve.

### Scene 27  ·  27:13 to 28:23  ·  70 sec  ·  ~168 words
VISUAL: [slide] A sample questionnaire fragment: one rating question, one pick-one question, one open question. Beside it a checklist: Neutral wording, One idea per question, Pilot test, Follow up.
MOTION: Questions build on "closed" and on "open"; the checklist ticks on "pilot"; a warning card appears on "self-selection".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "self-selection" with the hyphen.
NARRATION: Mix closed and open questions. Closed ones, such as rating scales and pick one, can be counted. Open ones let people say what you did not predict, and a few placed at the end often hold the most useful surprises. Write neutrally and simply. One idea per question, no jargon. How often did a class you wanted turn out to be full? beats, don't you hate full classes? Then pilot first. Test the draft on a handful of people, because confusing questions show up immediately and you can still fix them. Plan a reminder, and record how many replied out of how many you asked. Now the weakness. A questionnaire cannot probe. If a member writes, booking is a mess, you cannot ask what happened. And there is self-selection. The people who answer are not a random slice. The most annoyed members tend to reply, and the content ones tend not to. Read the results as evidence from people who chose to reply, not a vote of everyone.
TRANSITION: Dissolve.

### Scene 28  ·  28:23 to 29:30  ·  67 sec  ·  ~162 words
VISUAL: [screen-recording] A mock Pulse Fitness document pile: a ClassSpot export, a FitBill invoice template, a paper equipment binder page with handwriting, and a complaint tally. Annotations appear on each.
MOTION: Documents fan out on "forms, reports, logs"; a handwritten note highlights on "added by hand"; a blank column highlights on "always blank".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "ClassSpot" and "FitBill" exactly. Annotations are illustrative.
NARRATION: Document analysis means studying what already exists. Forms, reports, logs, policy manuals, internal messages and the technical documentation of the current system. It tells you about the as-is system, meaning how work happens today, and it does so without taking anyone's time. Look for four things. What the current tools capture, and what they do not. If the ClassSpot report has no field for waitlist position, that gap is evidence. Additions people made. A handwritten column on a printed form, a note stapled to a binder page, a tab a coordinator added to a spreadsheet. Each marks a need the official form does not meet. Unused parts. A field that is always blank might be a requirement nobody needs, or a sign that nobody understood it. And volumes and rules. Complaint records, policy documents and billing templates hold numbers and business rules you would otherwise have to ask for. At Pulse Fitness, the paper equipment binder alone could teach you a lot.
TRANSITION: Dissolve.

### Scene 29  ·  29:30 to 30:33  ·  63 sec  ·  ~152 words
VISUAL: [side-by-side] Left: a tidy flow chart labeled "As documented". Right: a messy path with a sticky note, labeled "As done". A bridge asks "Which one is true?"
MOTION: The tidy chart appears on "as designed"; the messy path overlays on "what people really do"; the bridge question appears on "pair it".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Document analysis has a limit that you should respect. Documents show how work was designed or recorded, not always how it really happens. They can be out of date. And they say nothing about why. A policy manual might say that every cancellation is entered within the hour. The binder pages might tell you that nobody has written on a page in a month. Which is true? You cannot tell from the documents alone. That is why analysts use document analysis early, to prepare, and then pair it with other techniques to check. Reading the current forms before the interviews makes the interviews smarter. You do not waste an associate's time asking something you could have read. You ask, I noticed this column is always empty, so what do you do instead? That is a better question than, tell me about your job, and it shows the person you did your homework.
TRANSITION: Dissolve.

### Scene 30  ·  30:33 to 31:39  ·  67 sec  ·  ~161 words
VISUAL: [slide] Observation rules as four cards: Stay out of the way, Expect the Hawthorne effect, Do not miss the periodic, Be considerate. A small eye icon sits above the first card.
MOTION: Cards appear on "out of the way", on "Hawthorne" and on "periodic".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Hawthorne" with a capital H and no extra letters. Say it as HAW-thorn.
NARRATION: Observation means watching people do their work where they do it. It matters because people forget details, skip steps they consider obvious, and describe the tidy version of their job. Observation catches the untidy truth, and it checks what you heard from other techniques. Four rules help. First, stay out of the way. The aim is to see normal work, so do not interrupt, help or steer. Second, expect the Hawthorne effect. People often behave differently when they know they are watched, usually more carefully and more by the book. You reduce it by observing long enough that people relax, returning more than once, and comparing what you saw with the documents and interviews. Third, do not miss the periodic. Some activities happen weekly, monthly or only in a crisis. One quiet afternoon will not show month-end billing or an equipment failure. Fourth, be considerate. Tell the staff what you are doing, and treat anything you see about members with care.
TRANSITION: Dissolve.

### Scene 31  ·  31:39 to 32:48  ·  68 sec  ·  ~165 words
VISUAL: [flow-animation] A timeline of the Uptown Saturday morning, from nine o'clock to nine thirty, with members arriving as dots and an associate icon calling names. A sticky note icon is highlighted.
MOTION: Dots arrive on "two cycling classes"; the associate calls names on "across the lobby"; the sticky note glows on "requirement hiding in a habit".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Uptown". The scene is illustrative.
NARRATION: Back to Uptown. The best observation for Pulse Fitness is a Saturday morning, when two cycling classes start within ten minutes and the lobby fills. Standing quietly beside the desk, an analyst might see a tablet that is slow to find each member, an associate calling names across the lobby, and a sticky note used as a backup list. Nobody mentioned the sticky note in an interview, because to the associate it is simply how Saturdays go. That is a requirement hiding in a habit. Observation has a limit too. It is slow, and it shows only how work is done now. It tells you almost nothing about what people would want from a new system, so it pairs with interviews and with prototypes, which we will meet shortly. And watch the cost. A day of observing is a day of your time, so choose the moments that will teach you the most, which for a studio is a weekend rush, not a quiet Tuesday.
TRANSITION: Dissolve.

### Scene 32  ·  32:48 to 33:09  ·  22 sec  ·  ~52 words
VISUAL: [slide] Recap card with three bullets: "Questionnaire: many people, cannot probe", "Document analysis: as-is, cheap, may be out of date", "Observation: real behavior, Hawthorne effect".
MOTION: Bullets appear on "many people", on "as-is" and on "real behavior".
AVATAR: Full-screen presenter, brisk.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Questionnaires reach many people and suit users outside the company, but they cannot probe and suffer from self-selection. Document analysis shows the as-is cheaply, but documents may be out of date. Observation shows real behavior and catches hidden workarounds, but people change when watched, so observe longer and more than once.
TRANSITION: Cut.

## SEGMENT 8 [pause]: Pause and try: which technique settles it?
### Scene 33  ·  33:09 to 35:34  ·  145 sec  ·  ~61 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A question card with a countdown ring and two numbered prompts.
MOTION: The countdown ring runs on "two minutes"; prompt one appears on "first claim"; prompt two appears on "workarounds".
AVATAR: Voice-only over visuals, then silent during the countdown.
CAPTION NOTES: Spell "workarounds" as one word.
PAUSE: 120
QUESTION: (1) Instructors want their regulars to get first claim on freed waitlist spots. Front-desk staff want strict first-come order. Which technique would you use to settle this, and why? (2) How would you find out how often associates use workarounds at check-in, without relying only on what they tell you?
REVEAL: (1) A Joint Application Development session. It is the only technique rated high for integration and for user involvement, so both sides hear each other and a decision can be recorded with a sponsor representative present. A questionnaire would count opinions but not resolve the conflict. (2) Observation across both a weekday and a weekend rush, checked against the front desk's complaint records. Stay long enough to get past the Hawthorne effect.
NARRATION: Pause the video and try this. Question one. Instructors want their regulars to get first claim on freed waitlist spots. Front-desk staff want strict first-come order. Which technique would you use to settle it, and why? Question two. How would you find out how often associates use workarounds at check-in, without relying only on what they tell you? Take two minutes.
TRANSITION: Cut.

### Scene 34  ·  35:34 to 36:36  ·  62 sec  ·  ~150 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard. Two arrows from a "conflict" sticky note go to a JAD card; a second arrow from "workarounds" goes to an observation card with a small eye icon.
MOTION: The JAD card appears on "settle the conflict"; the observation card appears on "weekday and weekend"; a records card slides under it on "complaint records".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Joint Application Development" in full.
NARRATION: For the first question, the answer is a Joint Application Development session. The instructors and the front desk disagree, which means you need integration, and JAD is the only technique that rates high on it. Both sides sit in the same session and hear each other's constraints. The sponsor's representative is there, so a decision can be recorded rather than argued about by email. A questionnaire would count opinions, but counting does not resolve a conflict between two groups who each have a fair point. For the second question, the answer is observation. People often underreport workarounds because they have stopped seeing them as unusual. So watch a weekday and a weekend rush. Then check what you saw against the front desk's complaint records, which provide an independent trace of the same problem. And stay long enough that the Hawthorne effect fades and people go back to their real habits.
TRANSITION: Dissolve.

## SEGMENT 9 [content]: Comparing and combining the techniques
### Scene 35  ·  36:36 to 37:36  ·  60 sec  ·  ~145 words
VISUAL: [diagram-build] The technique heatmap, built one row at a time: types of information, depth, breadth. Five columns for the five techniques; cells shaded low, medium and high.
MOTION: Columns appear on "five techniques"; the depth row fills on "interviews and JAD go deep"; the breadth row fills on "questionnaires and documents reach widely".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Show diagram w04b-technique-heatmap.svg. Spell out Joint Application Development in the column header.
NARRATION: Time to put the five side by side. No technique is best. Each one trades one kind of information for another, and the heatmap shows the trade. Read it row by row. First, depth and breadth. Interviews and JAD go deep, but with few people. Questionnaires and document analysis reach widely, but stay shallow. A questionnaire can tell you that many members were annoyed by the waitlist, yet it cannot tell you why. An interview can tell you why, yet only for the three people you met. Observation is narrow and shallow, which sounds like a poor deal, but it is the only technique that catches what people do rather than what they say. Notice also that the shading shows how much of something, not whether it is good. High depth is helpful. High cost is not. Do not read the grid as a leaderboard.
TRANSITION: Dissolve.

### Scene 36  ·  37:36 to 38:42  ·  66 sec  ·  ~159 words
VISUAL: [side-by-side] Left: five separate note cards, one per technique, with arrows pointing to the analyst at the center. Right: one agreed decision card from a JAD session.
MOTION: Note cards fly in on "separate fragments"; the analyst icon strains on "merge them"; the single card appears on "one agreed picture".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Next, integration of information. Only JAD rates high. Every other technique produces separate fragments. Interviews give you a pile of notes, a questionnaire gives you a spreadsheet, observation gives you a diary. It then falls to the analyst to merge them, and conflicts between sources often appear late, when someone finally lines them up. JAD does that merging in the room, in front of the people who disagree. User involvement follows the same pattern. JAD rates high, because users take part in the decisions. Interviews rate medium, because users are heard but do not decide. Questionnaires, document analysis and observation rate low, because users are sources of data and do not take part in shaping it. Why does that matter? Because people who helped shape a requirement are far more likely to accept it when the system arrives. Involvement is not decoration. It is how you protect the project from the adoption problems you studied earlier in the course.
TRANSITION: Dissolve.

### Scene 37  ·  38:42 to 39:46  ·  64 sec  ·  ~154 words
VISUAL: [chart] A two-by-two: "Looks at the present" and "Can reach the future" against "Cheap" and "Costly in people's time". The five techniques are plotted as dots.
MOTION: Dots appear on "as-is"; the future axis highlights on "to-be"; a caution label appears on "cost is not a simple ranking".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "as-is" and "to-be" with hyphens. Illustrative plot; ratings come from the textbook.
NARRATION: Two more rows. Types of information. Document analysis and observation reveal only the as-is, meaning today's way of working. If those are your only sources, you risk copying today's habits into tomorrow's system, including the sticky note. Interviews and JAD can reach improvements and the to-be, and questionnaires can reach improvements. Then cost. It is tempting to read cost as a simple ranking, and the textbook ratings do put questionnaires and documents low. But look closer. A questionnaire is cheap per respondent and costs a great deal to design well. JAD replaces many interviews with a few sessions, which saves time overall, yet every participant's time lands at once. Observation costs your own hours. The honest conclusion is that these ratings are general tendencies. A skilled facilitator, a weak sample or an unusually cooperative team can all shift them, so treat the grid as a starting point for reasoning, not a replacement for it.
TRANSITION: Dissolve.

### Scene 38  ·  39:46 to 40:46  ·  60 sec  ·  ~145 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard grows a plan table: five numbered rows for the techniques, each with a target at Pulse Fitness. A banner shows "Months two and three".
MOTION: Rows appear on "document analysis first", on "interviews" and on "JAD"; the banner highlights on "months two and three".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "months two and three" as on the case packet timeline.
NARRATION: How do you combine them? Ask four questions. What do I need to learn, the as-is, improvements or the to-be? Who can I reach, and how many? How much time and money do I have? And are stakeholders in conflict, so that I need integration? The case packet puts requirements determination in months two and three of the project, which is a short window. Here is a defensible plan for the Pulse Booking and Membership System. One, document analysis first. The ClassSpot exports, the FitBill templates, the equipment binder and the front desk's complaint records. It is cheap, needs nobody's calendar, and makes the interviews smarter. Two, interviews with associates, instructors, coordinators and managers, for depth. Three, a JAD session to settle cross-role conflicts. Four, a member questionnaire for breadth. Five, observation at a Saturday rush, as a ground-truth check before the requirements are fixed.
TRANSITION: Dissolve.

### Scene 39  ·  40:46 to 41:48  ·  62 sec  ·  ~149 words
VISUAL: [side-by-side] Left: the five-step plan. Right: the same plan re-ordered for two changed situations, "No staff released for JAD" and "A public app for strangers".
MOTION: The original plan fades on "the order is an argument"; the first alternative appears on "no staff released"; the second appears on "a million strangers".
AVATAR: Picture-in-picture bottom-right, then voice-only.
CAPTION NOTES: The "million strangers" case is a hypothetical, not a Pulse Fitness fact.
NARRATION: Why that order? Cheap and independent first, then depth, then resolution, then breadth, then a ground-truth check. But notice that the order is an argument, not a ranking, and change the constraints and the argument changes. Suppose the sponsor could not release staff for a JAD session. You would lean on interviews and a prototype to surface conflicts instead. Suppose you were building a public app for a million strangers. A questionnaire would move up, and JAD would not be possible at all, since you cannot seat a million people. This connects to this week's discussion prompt, which asks which technique you would trust least for a system used by customers outside your own company. Reason from the grid. What can you not do with those customers, and which techniques depend on exactly that? Your answer will be stronger if it names a failure mode, not just a weakness.
TRANSITION: Dissolve.

### Scene 40  ·  41:48 to 42:08  ·  20 sec  ·  ~49 words
VISUAL: [slide] Recap card: "No technique wins", "JAD: integration and involvement", "Documents and observation: as-is only", "Combine, and justify the order".
MOTION: Lines appear on "no technique", on "integration" and on "justify".
AVATAR: Full-screen presenter, brisk.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. No single technique wins. Interviews and JAD give depth. Questionnaires and documents give breadth. Only JAD integrates conflicting views and strongly involves users. Documents and observation reveal only the as-is. So you combine techniques, and the order you choose is an argument you must be able to defend.
TRANSITION: Cut.

## SEGMENT 10 [content]: Storyboarding, prototyping and AI-assisted work
### Scene 41  ·  42:08 to 43:13  ·  65 sec  ·  ~158 words
VISUAL: [diagram-build] The four-panel waitlist storyboard, built panel by panel: a full class, joining the waitlist, a spot opens, a confirmed booking.
MOTION: Panels appear on "full class", on "first in line" and on "confirmed"; arrows draw between panels on "story".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Show diagram w04b-waitlist-storyboard.svg. Spell "storyboard" as one word.
NARRATION: Words on a page are hard to react to. People say, I will know it when I see it, and they mean it. Two techniques give them something to see. A storyboard is a sequence of panels, like a comic strip, showing how a user moves through a task. What does she see, what does she do, what happens next. It costs almost nothing, and it is quick to change. Here is one for the Pulse Fitness waitlist. Panel one, a member finds a cycling class that is full. Panel two, she joins the waitlist and sees that she is first in line. Panel three, a booked member cancels, and the next person in line moves up. Panel four, her booking changes from Waitlisted to Confirmed. Each panel features one actor and one goal. A stakeholder can look at it for ten seconds and say, yes, that is what I meant, or no, that is not what happens.
TRANSITION: Dissolve.

### Scene 42  ·  43:13 to 44:19  ·  66 sec  ·  ~159 words
VISUAL: [diagram-build] The same storyboard, with the question box below it revealed one item at a time.
MOTION: The question box slides in on "three questions"; item one highlights on "already booked"; item two highlights on "Elite".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Elite" with a capital E. Mark the gap clearly on screen: "Case packet is silent".
NARRATION: The good part is what a simple storyboard exposes. The Booking lifecycle in the course materials already settles the happy path. A booking moves from Waitlisted to Confirmed when a spot opens and the member is next in line. But look at what the four panels cannot answer. What happens if the member who is promoted is already booked into another class at that time? How does the Elite tier's priority waitlist change who counts as the next in line? And how, and when, is the member told? The case packet says that Elite includes a priority waitlist, but it does not say how that interacts with the order of the list. That is a gap in the specification, so we do not guess. A good analyst writes it down as an open question and takes it to the sponsor or into the JAD session. A storyboard is cheap, and this kind of discovery is the reason it exists.
TRANSITION: Dissolve.

### Scene 43  ·  44:19 to 45:25  ·  66 sec  ·  ~160 words
VISUAL: [side-by-side] Left: a paper sketch of the check-in console. Right: a clickable mock-up of the same console on a tablet. Below, a slider labeled "fidelity" from low to high.
MOTION: The paper sketch appears on "paper sketch"; the clickable version appears on "clickable"; a warning badge "Looks finished" pulses on "expectation risk".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "wireframe" as one word. Refer back to Lecture 4A for throwaway and evolutionary prototypes.
NARRATION: A prototype is an early, partial version of the system or a screen that people can look at or try. It can be a paper sketch, a set of linked wireframes, which are outline screens showing layout without styling, or a clickable demonstration. Lecture 4A separated throwaway prototypes, built to answer a question and then discarded, from evolutionary prototypes, which grow into the product. Both uses matter here, because both gather requirements through reaction. Match the fidelity to the question. A paper sketch is enough to ask whether the check-in console shows the right information. A clickable prototype is needed only when the question is about interaction or speed. Two cautions. First, a polished prototype looks finished, so stakeholders may assume delivery is weeks away. Say clearly what it is for. Second, do not let the screen replace the requirement. If a prototype is accepted, write the underlying need down in plain words. A picture is not a testable statement.
TRANSITION: Dissolve.

### Scene 44  ·  45:25 to 46:27  ·  62 sec  ·  ~149 words
VISUAL: [slide] Two columns: "What AI tools can draft" and "What the analyst must still do". Six items on the left: summarize a transcript, list questions asked, pull action items, build tables, suggest trace links, draft documents.
MOTION: Left items appear on "summarize", on "action items" and on "traceability"; the right column builds on "the analyst must".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand AI as artificial intelligence on first use.
NARRATION: Artificial intelligence tools can help with the clerical weight of requirements work, and a project with dozens of interviews and a short window benefits from that. Typical uses include summarizing a long meeting transcript, listing the questions that were asked, pulling out action items, arranging scattered notes into tables, drafting requirement statements from findings, suggesting traceability links between requirements and other items, and producing first drafts of documents. These are real time savers. But each one carries a risk. A tool may add a plausible requirement that nobody said. If a summary of a Pulse Fitness JAD session lists support for mobile wallet payments, and no participant mentioned it, a careless analyst has just invented scope. Summaries smooth over disagreement, and disagreement is often exactly where the requirement lives. Transcripts hold names, member details and business information, so use only tools your organization approves and remove personal details first.
TRANSITION: Dissolve.

### Scene 45  ·  46:27 to 47:31  ·  65 sec  ·  ~156 words
VISUAL: [flow-animation] A check loop: AI draft, then the analyst traces each line to a quote or timestamp, then confirms with the speaker, then it enters the requirements table.
MOTION: The draft enters on "let the tool draft"; trace lines draw on "quote, timestamp or document"; the table row appears on "confirmed with the person".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Mention the AI-use note from the course policy.
NARRATION: So here is a working rule. Let the tool draft, and make the analyst verify. Every statement that came from AI should trace to a quote, a timestamp or a document, and should be confirmed with the person who said it. A fluent table looks finished, but it is not evidence until it has been checked. The skill you are building in this course, turning evidence into precise statements that can be tested, does not go away. If anything, it matters more, because it is the skill that lets you tell a good draft from a plausible one. If you use AI in your coursework, the course policy asks for an AI-use note, a short statement of what you used it for and what you checked. Treat that note as practice for a professional habit. In real projects, being able to say where a requirement came from, and who confirmed it, is part of its value.
TRANSITION: Dissolve.

### Scene 46  ·  47:31 to 47:53  ·  22 sec  ·  ~52 words
VISUAL: [slide] Recap card: "Storyboards: cheap, expose gaps", "Prototypes: match fidelity to the question", "AI drafts, analysts verify".
MOTION: Lines appear on "storyboards", on "fidelity" and on "verify".
AVATAR: Full-screen presenter, brisk.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. A storyboard shows a task as a story and cheaply exposes questions nobody asked. A prototype lets people react to something concrete, so match its fidelity to the question and manage expectations. AI tools can draft summaries and tables, but the analyst traces every statement to a source and confirms it.
TRANSITION: Cut.

## SEGMENT 11 [example]: Pulse Fitness worked example: from a Saturday rush to requirement rows
### Scene 47  ·  47:53 to 48:56  ·  63 sec  ·  ~153 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard now shows four findings as notes: observation at Uptown, interview with an associate, complaint records with a member comment, interview with an instructor.
MOTION: Notes appear on "observation", on "interview" and on "complaint records"; the instructor note slides in on "first shot".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Quotes are illustrative, written for this example. Spell "Uptown".
NARRATION: Let us follow one analyst through one week. She starts with four findings. First, observation at Uptown on a Saturday at nine fifteen. Two cycling classes begin within ten minutes. An associate searches a slow tablet for each arriving member, calls names across the lobby and ticks a sticky note. Second, an interview with a front-desk associate, who says, I type the first few letters of a name and I want the booking right there. Right now I scroll. A probing follow-up, what do you do when it is not there, reveals that she checks the member against a second system by hand. Third, complaint records and a member questionnaire. The case packet estimates about one hundred fifty booking complaints a month, and one free-text answer says, I joined the waitlist and never heard anything again. Fourth, an instructor who says, my regulars should get first shot at a spot that opens up.
TRANSITION: Dissolve.

### Scene 48  ·  48:56 to 50:00  ·  64 sec  ·  ~154 words
VISUAL: [slide] The requirements table appears with two rows: FR-12 and NFR-01, with columns ID, Statement, Kind, Priority, Source.
MOTION: Row one builds on "first letters of a member's name"; row two builds on "ninety-five percent"; a tag marks the figures as illustrative on "negotiate".
AVATAR: Full-screen presenter.
CAPTION NOTES: Say functional requirement twelve and non-functional requirement one. Mark the target as illustrative.
NARRATION: Now she writes rows. The first is functional requirement twelve. An associate can find a booking by typing the first letters of a member's name and complete the check-in from the result. High priority, proposed. Source, the Uptown observation and the associate interview. It passes the checks. It is singular, it says what and not how, and a tester could try it. The second is non-functional requirement one. Check-in takes five seconds or less for ninety-five percent of members at peak. That is an illustrative target, to confirm with the sponsor. Same sources. Notice that she did not write, the system should be fast. The associate said something close to it, and the analyst's job was to turn it into something that could be checked. She also chose to write two rows, not one. The search is a function. The speed is a quality of that function. Each row can now be tested separately.
TRANSITION: Dissolve.

### Scene 49  ·  50:00 to 51:05  ·  65 sec  ·  ~157 words
VISUAL: [chart] A simple bar comparison: forty members arriving in ten minutes, desk time at five seconds each versus fifteen seconds each. The first bar is short, the second fills the whole ten minutes.
MOTION: The first bar grows on "five seconds"; the second grows on "fifteen seconds"; the queue icon appears on "a queue forms".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Label the forty members as an illustrative assumption on screen.
NARRATION: Why five seconds, and why ninety-five percent? She does not pick them out of the air. Suppose, as an illustrative assumption, that forty members arrive in the ten minutes before two classes start. At five seconds each, the desk spends about three minutes checking them in. At fifteen seconds each, it spends the full ten minutes, and a queue forms before the first class begins. So the target comes from asking what the Saturday rush can tolerate. Choosing ninety-five percent instead of one hundred percent admits that one rare slow case, a member who needs a new card, should not make the whole requirement fail. A target of every single check-in would be a promise nobody could keep, and a promise nobody can keep is a bad requirement. The sponsor still has to approve both numbers. The point of this arithmetic is to show that a measure should have a reason behind it that you could defend.
TRANSITION: Dissolve.

### Scene 50  ·  51:05 to 52:08  ·  63 sec  ·  ~152 words
VISUAL: [slide] The table grows with two more rows: FR-07 and FR-03. Source column highlights "Questionnaire" and "Case packet".
MOTION: Row three builds on "Confirmed or Waitlisted"; row four builds on "promoted automatically"; the source cells highlight on "who asked".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say functional requirement seven and functional requirement three.
NARRATION: Two more rows. Functional requirement seven. A member can always see whether a booking is Confirmed or Waitlisted. It comes from the questionnaire comment about never hearing back, and from the complaint records, and it is high priority because confusion about status is behind much of the complaint volume. Functional requirement three. When a spot opens, the next waitlisted member is promoted automatically. It comes from the case packet and the complaints, and it matches the Waitlisted to Confirmed transition in the Booking lifecycle. Both are singular and testable. Notice the priority column says proposed. Priority is the sponsor's judgment, and the analyst's job is to make a recommendation visible, using a test the case supplies. Booking cannot go live at four studios by the sunset date without a working waitlist, so waitlist rows are high. Who asked is always written down, because you will need to go back to that person.
TRANSITION: Dissolve.

### Scene 51  ·  52:08 to 53:11  ·  63 sec  ·  ~152 words
VISUAL: [side-by-side] Left: functional requirement three, "next waitlisted member". Right: three claim cards: "First in line", "An instructor's regular", "An Elite member". An open issue tag, OI-1, joins them.
MOTION: The single phrase appears on "next waitlisted member"; the three cards split out on "three possible meanings"; the OI-1 tag drops in on "open issue".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "OI-1" as shown; say open issue one.
NARRATION: Now the trap. Functional requirement three looked clear. The next waitlisted member. Then the instructor's request arrives, regulars first. And the case packet says the Elite tier includes a priority waitlist. Suddenly next has three possible meanings. First in line. An instructor's regular. Or an Elite member who has priority. The packet does not say how Elite priority works in practice, so this is a gap, and the analyst does not choose. She writes it as open issue one. Whose claim comes first when a spot opens? She names who disagrees, and puts it on the agenda for the JAD session with associates, instructors and a studio manager. This is the point of quality checks. A requirement that looks fine can hide an ambiguity, and the right response to an ambiguity is a question to the right people, not a quiet guess that someone will discover during testing or, worse, after go-live.
TRANSITION: Dissolve.

### Scene 52  ·  53:11 to 54:15  ·  64 sec  ·  ~155 words
VISUAL: [slide] The final table with six rows including FE-01, and a short plan strip below: "Questionnaire, prototype, JAD".
MOTION: The FE-01 row appears on "loyalty points"; the plan strip builds on "three instructors"; the title "Assignment 2" appears on "your turn".
AVATAR: Full-screen presenter.
CAPTION NOTES: Say future enhancement one. The loyalty program is out of scope per the case packet.
NARRATION: The last row is future enhancement one. A loyalty points program, requested by a member on the questionnaire. The case packet puts it out of scope, so it does not enter the requirements. It goes on the future list with the member's name attached, and the sponsor can revisit it later. Then the analyst chooses techniques for what is left. The associate's workaround was found by observation and interview. A short member questionnaire will test whether the silence after joining the waitlist is a common complaint or a few loud voices. A clickable waitlist prototype goes to three instructors before the JAD session, so that the argument is about something concrete, not hypothetical. Look at what she produced. Four requirement rows with sources and proposed priorities, one open issue with named owners, one parked idea, and a plan. Your Assignment 2 asks you to do the same, with your own quotes and your own reasoning.
TRANSITION: Dissolve.

## SEGMENT 12 [mistakes]: Common mistakes
### Scene 53  ·  54:15 to 55:17  ·  62 sec  ·  ~151 words
VISUAL: [side-by-side] Left: "Use a drop-down for class type". Right: "A member can filter the schedule by class type". Below, a second pair: "The system should be fast" and a measured rewrite.
MOTION: The first pair appears on "design choice as a requirement"; the second appears on "quality word"; red and green marks appear on "cannot be tested".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Five common mistakes. The first is writing a design choice as a requirement. Use a drop-down for class type is an answer. The need behind it is that a member can filter the schedule by class type. State the need, and let the designers choose the control. The second is leaving a quality word without a measure. Fast, easy and reliable cannot be tested, and the team will discover the disagreement at acceptance time, when it is expensive. Ask the question that produces a number, and have the sponsor agree to it. Notice that both mistakes are the same mistake in different clothes. They stop short of the work. In one case the analyst jumped ahead to a solution. In the other, she stopped before she had a measurement. A good requirement sits in the middle. It states a need clearly enough that anyone can tell whether it has been met.
TRANSITION: Dissolve.

### Scene 54  ·  55:17 to 56:19  ·  61 sec  ·  ~148 words
VISUAL: [slide] Three cards: "Bundled with and", "One technique or one kind of person", "Absorbing or dropping out-of-scope ideas".
MOTION: Cards appear on "and", on "managers" and on "future enhancements".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Third, bundling several behaviors into one statement with the word and. The row cannot be traced, tested or prioritized as a unit, because half of it might pass and half fail. Split it. Fourth, relying on one technique or one kind of person. Interview only managers and you hear the official workflow. Send only a questionnaire and you hear from whoever chose to answer. Remember that every technique has a blind spot, and the cure is to combine them and to reach across roles. Fifth, quietly absorbing a good idea that is outside the scope, or quietly dropping it. Both feel helpful, and both cause trouble. Absorbing it adds cost nobody approved. Dropping it loses the idea and the goodwill of the person who raised it. Put it on the future enhancements list with the requester's name, and let the sponsor decide with the full picture in view.
TRANSITION: Dissolve.

### Scene 55  ·  56:19 to 57:19  ·  61 sec  ·  ~147 words
VISUAL: [slide] A short checklist card titled "Before you call a requirement done": One thing. One meaning. One test. One source. One priority.
MOTION: Each line appears on "one thing", on "one test" and on "one source".
AVATAR: Full-screen presenter, calm.
CAPTION NOTES: None.
NARRATION: If you want one habit to take away, here is a checklist for any requirement before you call it done. Does it say one thing? Could two people read it two ways? Could a tester say pass or fail? Does it name who asked or which document it came from? And has the sponsor given it a priority? If the answer to any of those is no, the statement is a draft, however confident it sounds. There is a second habit, which is to be honest about what you do not know. A requirement with an illustrative number, or an open issue with a name against it, is more useful than a confident statement that is quietly wrong. Systems fail when everyone trusts a sentence that nobody checked. They succeed when the analyst treats the requirements document as a set of claims, each with evidence behind it.
TRANSITION: Dissolve.

## SEGMENT 13 [summary]: Summary and what comes next
### Scene 56  ·  57:19 to 58:16  ·  57 sec  ·  ~137 words
VISUAL: [slide] A summary card with four lines: "What and how well", "Quality checks", "Five techniques", "Combine and verify".
MOTION: Lines appear on "functional", on "five techniques" and on "combine".
AVATAR: Full-screen presenter, warm.
CAPTION NOTES: Expand JAD as Joint Application Development if shown.
NARRATION: Let us pull it together. Requirements determination turns broad business needs into detailed statements of what a system must do and how well, and it works on what, not how. Functional requirements describe behavior. Non-functional requirements describe measurable qualities. A statement with no measure is too vague to sort or test. Good requirements are singular, unambiguous, testable, necessary, prioritized and identified, with a source, and out-of-scope ideas go on a future enhancements list. Five techniques gather the information. Interviews give depth. Joint Application Development integrates conflicting views and involves users. Questionnaires reach many people but cannot probe. Document analysis shows the as-is cheaply. Observation shows what people really do, if you allow for the Hawthorne effect. Because each has a blind spot, analysts combine them, and storyboards, prototypes and carefully verified AI tools help along the way.
TRANSITION: Dissolve.

### Scene 57  ·  58:16 to 59:17  ·  60 sec  ·  ~146 words
VISUAL: [slide] Preview card: "Next: Lecture 5A, Requirements follow-through" with three icons: a definition document, a traceability matrix, an as-is to to-be comparison.
MOTION: Icons appear on "definition document", on "traceability" and on "as-is".
AVATAR: Picture-in-picture bottom-right, forward-looking.
CAPTION NOTES: Spell "Requirements follow-through" with the hyphen. Mention Assignment 2 and Assignment 3.
NARRATION: Next time, in Lecture 5A, we pick up where this lecture stops. Requirements follow-through, covering the definition document, traceability, and as-is versus to-be. You will take your raw findings and assemble them into a controlled requirements definition. You will link each requirement to the use cases that deliver it with a traceability matrix, so that gaps and orphans show up before they cost money. And you will compare the as-is system with the to-be system, to choose an analysis strategy that fits the project. Keep your requirement identifiers stable, because both Lecture 5A and your use-case assignment depend on them, and bring your Assignment 2 table. Before then, try the requirement sorter again, and see whether you can explain each card in one sentence. If you can say why, you can write the requirement. Thanks for working through it, and see you in the next one.
TRANSITION: Fade out.

## ON-SCREEN TEXT INVENTORY
- Title card: "Requirements determination" with the course tag IST 420 and the Pulse Fitness name.
- Definition card: "Requirement: what the system must do, or how well", with the flow from business need to detailed requirements to models, design and tests.
- Two-column card: Functional (what the system does or holds) and Non-functional (how well, with a measure), with Pulse Fitness examples marked illustrative where invented.
- Quality check table: Singular, Unambiguous, Testable, Necessary, Feasible, Solution-free, Prioritized, Identified.
- Warning words: fast, easy, user-friendly, flexible, robust, secure, as needed.
- Starter requirements table columns: ID, Statement, Priority, Source, with FR-02 and NFR-01 as sample rows.
- Interview steps: Select and schedule, Design questions, Prepare, Conduct, Follow up; question types Closed-ended, Open-ended, Probing.
- Question levels diagram: High level, Medium level, Low level, with the three Pulse Fitness questions.
- JAD roles: facilitator, scribe, participants, ground rules; the label "Joint Application Development (JAD)".
- Technique heatmap: five techniques against types of information, depth, breadth, integration, user involvement and cost.
- Five-step Pulse Fitness plan table: document analysis, interviews, JAD, questionnaire, observation.
- Storyboard panels and the three unanswered questions, labeled "Case packet is silent".
- AI check loop: draft, trace to source, confirm with the speaker, enter in the table.
- Worked-example table: FR-12, NFR-01, FR-07, FR-03, OI-1, FE-01 with kind, proposed priority and source.
- Preview card: "Next: Lecture 5A, Requirements follow-through: definition document, traceability and as-is vs to-be".

## ASSETS NEEDED
- Export diagram w04b-technique-heatmap.svg from the site and build it row by row for scenes 35 to 37.
- Export diagram w04b-question-levels.svg and build it box by box, then arrow by arrow, for scene 22.
- Export diagram w04b-waitlist-storyboard.svg and build it panel by panel for scenes 41 and 42.
- Screen-record the requirement-sorter widget: drag cards into all three bins, use the card buttons from the keyboard, press Check my sorting, and open the notes on a red card.
- Illustrations: a busy lobby with a sticky note on a tablet, a facilitator at a whiteboard, a funnel of respondents, a document pile with handwriting, a paper sketch beside a clickable tablet mock-up.
- B-roll ideas: a front desk at a weekend rush, an associate calling names, an instructor reading a phone screen, a paper equipment binder, a whiteboard filling up across the lecture.

## CHAPTER LIST
- 00:00 Cold open: What does the front desk actually need?
- 01:09 What you will be able to do
- 02:02 What requirements are, and the two kinds
- 09:05 Writing requirements that can be checked
- 15:48 Pause and try: one sentence, three requirements
- 19:18 Interviews and Joint Application Development
- 26:12 Questionnaires, document analysis and observation
- 33:09 Pause and try: which technique settles it?
- 36:36 Comparing and combining the techniques
- 42:08 Storyboarding, prototyping and AI-assisted work
- 47:53 Pulse Fitness worked example: from a Saturday rush to requirement rows
- 54:15 Common mistakes
- 57:19 Summary and what comes next

