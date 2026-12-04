# Week 12 · Lecture B script: Wireframes

STATUS: deck-based
WORDS: 7845
RUNTIME: 58:06

## SEGMENT 1 [cold-open]: The screen nobody could use
### Scene 1  ·  00:00 to 01:10  ·  70 sec  ·  ~170 words
VISUAL: [slide] Title card, then a photo placeholder of a front-desk tablet with a crowded screen: a search box, eleven buttons and a tiny list. A stopwatch overlay counts up to nine seconds.
MOTION: Title builds in on "Pulse Fitness"; the eleven buttons pop on one by one on "eleven buttons"; the stopwatch starts on "nine seconds".
AVATAR: Full-screen presenter for the first two sentences, then picture-in-picture bottom-right. Warm, a little wry.
CAPTION NOTES: Spell "Pulse Fitness" exactly. Say "lecture twelve B". Expand "PBMS" as "Pulse Booking and Membership System" on first use.
NARRATION: Imagine it is month five of the Pulse Fitness project, and the team is proud. The front-desk check-in screen for the Pulse Booking and Membership System, the PBMS, is finished. It has colours, icons, a logo, and rounded corners. Then a part-time associate, whom we will call Dana, tries it at the Riverside studio, five minutes before the six a.m. cycling class. There is a search box, eleven buttons, and a list too small to read. It takes her nine seconds to check in one member, and there are fourteen people waiting. Nobody can say what went wrong, because nobody drew the screen before building it. Everything about it was decided in code, and changing it now means rewriting code. This is lecture twelve B, and it is about the cheap drawing that would have caught this problem a month earlier. It is called a wireframe, and by the end of the hour you will know how to draw one, how finished it should look, and how to judge it.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:10 to 02:14  ·  64 sec  ·  ~154 words
VISUAL: [slide] Five objectives appear one at a time on a clean card, each with a small icon: a blueprint, a three-step ladder, a screen with five numbered dots, a flow of three screens, and a checklist.
MOTION: Each objective builds in on its number; the ladder icon climbs on "fidelity"; the checkmarks tick on "checklist".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Say "human-computer interaction, or HCI" once, here. Say "lab six" and "lecture twelve A".
NARRATION: By the end of this lecture you should be able to do five things. One, explain what a wireframe is, name its three purposes, and say where it sits in the design process you met in lecture twelve A, on the human-computer interaction layer, or HCI. Two, tell low, mid and high fidelity apart by what each shows and what it costs to change, and pick the lowest fidelity that can answer a given question. Three, draw a Pulse Fitness screen with its layout regions, navigation, real content, interactive elements and annotations, in the default, success and full-class states. Four, draw a screen flow as a small state machine whose screens match the Booking states you already know. And five, apply seven best practices and a six-question checklist to critique a wireframe, tracing every screen back to a use case. Lab six and the interface part of the later assignment use all of it.
TRANSITION: Cut.

## SEGMENT 3 [content]: What a wireframe is and why you draw one
### Scene 3  ·  02:14 to 03:17  ·  63 sec  ·  ~153 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard begins. On the left, a house blueprint with walls, a door and a staircase. On the right, an empty phone outline that will become the Book a class screen.
MOTION: The blueprint lines draw on "walls, doors and stairs"; the paint swatch is crossed out on "says nothing about the paint"; the phone outline fades in on "Book a class".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "wireframe" as one word. Say "Book a class" as a screen name.
NARRATION: Start with a house. Before anyone pours concrete, an architect draws a blueprint. It shows where the walls, doors and stairs go, and it says nothing about the paint. If the stairs are in the wrong place, you want to learn that on paper, because on paper the fix costs an eraser. A wireframe is a blueprint for a screen. It shows where the header goes, where the navigation goes, where the list of classes goes, and where the Book button goes. It leaves out the colour scheme, the photographs, the fonts, and the brand polish, on purpose. It is traditionally drawn in black, white and grey so that nobody mistakes it for a finished design. Our whiteboard starts here with the Book a class screen, the screen where a Pulse member picks a class and reserves a seat. Over this lecture that blank phone outline will turn into a complete, reviewed design.
TRANSITION: Dissolve.

### Scene 4  ·  03:17 to 04:22  ·  65 sec  ·  ~157 words
VISUAL: [side-by-side] Left: a doodle of a phone with four unlabelled rectangles, captioned "A doodle". Right: a low-fidelity wireframe with a day picker, class cards and an action box on each card, captioned "A wireframe", with small written notes beside the action box.
MOTION: The doodle shrinks on "has been thinking"; the notes write in beside the action box on "reads Book" and "reads Join waitlist".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Join waitlist" as the button label. Say "seats left".
NARRATION: What separates a wireframe from a doodle? A doodle of a phone with some rectangles says the author has been thinking. A wireframe says something you can build from or argue with. For Book a class it says that a row of day buttons sits at the top, that a list of class cards sits under it, that each card shows the class name, the start time, the studio and the seats left, and that each card has exactly one main action. It says that the action reads Book when seats remain, and reads Join waitlist when the class is full. Notice that the last sentence is a rule about behavior, not about appearance. A wireframe is where behavior first becomes visible, and that is why a sponsor or a front-desk lead can react to it. Another analyst could take this page and either build it or tell you it is wrong, and both outcomes are useful.
TRANSITION: Dissolve.

### Scene 5  ·  04:22 to 05:27  ·  65 sec  ·  ~156 words
VISUAL: [slide] Title "Three purposes" with the first one highlighted: "Structural clarification". Beside it, three questions in speech bubbles about the Book a class screen.
MOTION: The three bubbles pop in on "day first or studio first", "waitlist action" and "behind the profile".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "My bookings" as the screen name. Say "waitlist" as one word.
NARRATION: A wireframe serves three purposes, and it helps to know which one you are serving. The first is structural clarification. Before a team can argue usefully about how a screen looks, it must agree on what the screen contains and how it is arranged. Drawing forces the questions into the open. Does the member pick a day first, or a studio first? Where does the waitlist action live? Is My bookings a tab on the bottom of every screen, or a page you reach from the profile? A written requirement can stay vague about all three for months, and everyone nods because everyone imagines a different answer. A drawing cannot stay vague. The moment you put a box on the page, you have chosen a position for it, and the person across the table can say, that is not where I would look for it. Disagreement found at this stage is the cheapest kind there is.
TRANSITION: Dissolve.

### Scene 6  ·  05:27 to 06:29  ·  62 sec  ·  ~150 words
VISUAL: [diagram-build] Three alternative low-fidelity layouts of the Book a class screen draw in side by side in a few seconds each, then a fourth is crossed out. Below, a loop arrow labelled draw, show, note, redraw.
MOTION: The three layouts sketch in on "three versions"; the fourth is struck through on "first idea"; the loop arrow traces on "redraw".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "adaptive methodologies" for the Week four reference.
NARRATION: The second purpose is generating design ideas. A wireframe is cheap, so you can draw three versions in the time it would take to build one. That matters because the cheapest way to find a good design is to make several bad and medium ones and compare them. A team that has drawn only one layout has not designed anything. It has transcribed the first idea it had. The third purpose is iterative, incremental improvement. Draw, show it to a stakeholder, note what confused her, redraw, and show it again. Each round improves one thing, and no round is expensive enough to make anyone defensive. If this sounds like the adaptive methodologies from Week four, it is the same logic applied to a single screen. Learn early, in small steps, while change is nearly free. Those are the three purposes: clarify structure, generate ideas, improve a little at a time.
TRANSITION: Dissolve.

### Scene 7  ·  06:29 to 07:29  ·  60 sec  ·  ~146 words
VISUAL: [diagram-build] The four-step design process from lecture twelve A appears as a row: use scenarios, navigation structure, interface standards, interface prototype. Wireframe icons sit under steps one to three and become the prototype at step four. Underneath, three small boxes labelled use case, navigation tree, standards sheet feed upward into one wireframe.
MOTION: The four steps appear left to right on "use scenarios", "navigation structure", "interface standards" and "prototype"; the three feeder boxes rise into the wireframe on "all three".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "lecture twelve A". Say "interface prototype".
NARRATION: Where does the wireframe sit? In lecture twelve A you saw the interface design process: use scenarios, then navigation structure, then interface standards, then an interface prototype, with user evaluation looping back. The wireframe is how the first three steps become visible, and how the fourth begins. A use scenario says what a front-desk associate wants to do. The navigation structure says which screens exist and how they connect. The standards sheet says which patterns repeat. A wireframe puts one screen on a page using all three at once. Later versions of that same wireframe become the first rough form of the prototype, and the prototype is what you put in front of users to evaluate. So a wireframe is neither the beginning nor the end of interface design. It is the first place where your analysis models and your design principles meet a real screen.
TRANSITION: Dissolve.

### Scene 8  ·  07:29 to 08:26  ·  57 sec  ·  ~138 words
VISUAL: [whiteboard] On the whiteboard, an arrow from the use case Check In at Front Desk to a wireframe. Main-flow steps become boxes on the screen. Alternate flows, no booking today and frozen membership, become two extra screen states. The seven Booking state names line up as a vocabulary strip.
MOTION: The main-flow steps drop into the screen on "each step needs an element"; the two alternate flows peel off as extra screens on "alternate flow"; the vocabulary strip lights on "Requested" through "NoShow".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "CheckedIn" as one word and "NoShow" as one word.
NARRATION: Wireframes inherit from the analysis models you built earlier. The main flow of the Check In at Front Desk use case lists what the associate does, step by step, and each step needs an element on the screen. Each alternate flow needs a state. The member has no booking today, so the screen offers a walk-in booking. The membership is frozen, so check-in is blocked and the screen says why. And the Booking state machine hands you the vocabulary for every status label: Requested, Confirmed, Waitlisted, CheckedIn, Completed, Cancelled and NoShow. If a wireframe invents a new word for the same status, say Booked on one screen and Reserved on another, it has quietly disagreed with the model. Nobody notices at first. Six months later a support call is about whether a Reserved booking is a Confirmed one.
TRANSITION: Dissolve.

### Scene 9  ·  08:26 to 09:24  ·  57 sec  ·  ~138 words
VISUAL: [side-by-side] A three-column table: wireframe, mockup, prototype, each with a Pulse example thumbnail and a one-line question under it.
MOTION: The columns appear one by one on "wireframe", "mockup" and "prototype"; a dotted line between wireframe and prototype appears on "hot-spots".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "mockup" as one word. Say "hot-spots" for clickable regions.
NARRATION: Three words get used loosely, so let us keep them apart. A wireframe shows structure, content and actions, and it does not look finished. A mockup is a finished-looking picture of a screen, with the visual design applied but no behavior. A prototype responds to input, so a person can tap through it. Each has a typical question. For a wireframe it is, what belongs on this screen? For a mockup it is, is the look right? For a prototype it is, can people complete the task? The boundaries blur. A wireframe with hot-spots linking the screens behaves like a simple prototype, and a polished wireframe is nearly a mockup. Do not spend energy on the label. Spend it on the question you are asking, because the right form follows from the question. That brings us to fidelity.
TRANSITION: Dissolve.

### Scene 10  ·  09:24 to 09:49  ·  25 sec  ·  ~61 words
VISUAL: [slide] Recap card: three bullets, "Blueprint for a screen", "Clarify, generate, improve", "Inherits from your models".
MOTION: Bullets build on "blueprint", "clarify" and "inherits".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond standard terms.
ROLE: recap
NARRATION: So far: a wireframe is a blueprint for one screen, drawn plain on purpose. It serves three purposes: clarifying structure, generating design ideas, and improving a design in cheap steps. It inherits from your use cases, your navigation tree and your Booking states, and it is not the same as a mockup or a prototype. Next, how finished should it look?
TRANSITION: Dissolve.

## SEGMENT 4 [content]: Low, mid and high fidelity
### Scene 11  ·  09:49 to 10:54  ·  65 sec  ·  ~158 words
VISUAL: [diagram-build] The figure w12b-fidelity-ladder.svg builds panel by panel: low, mid, high. Each panel is the same Book a class screen. An arrow runs along the bottom.
MOTION: The three panels appear left to right on "low", "mid" and "high"; the bottom arrow draws on "cost to change".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "fidelity" slowly. Say "Book a class".
NARRATION: Fidelity means how close a wireframe is to the finished product. There are three common levels, low, mid and high, and the useful way to think about them is not as quality grades but as answers to questions. Look at the figure. It is the same Pulse Fitness Book a class screen drawn three times. On the left, boxes with dashed outlines and generic words. In the middle, tidy grey boxes with real words, Cycling, six a.m., Join waitlist. On the right, colour, a filled header, a Confirmed pill and a filled Book button. Under each panel the figure lists what that version can tell you and what it costs to change. Notice the arrow along the bottom. As you move right, detail goes up, the cost of changing it goes up, and so does the risk that people start defending the details. Keep that arrow in mind, because it explains most of the advice in this lecture.
TRANSITION: Dissolve.

### Scene 12  ·  10:54 to 11:56  ·  62 sec  ·  ~149 words
VISUAL: [whiteboard] On the whiteboard, a low-fidelity sketch of Book a class is drawn in a few seconds: dashed boxes labelled Header, Day buttons, Class name, time and seats, Action. A hand erases one box and moves it.
MOTION: The dashed boxes draw in on "boxes, lines and generic labels"; a box is erased and redrawn on "put the walk-in button above it".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "low-fidelity wireframe". Say "information architecture" once and define it.
NARRATION: A low-fidelity wireframe is a sketch. It uses boxes, lines and generic labels like class name, time and seats, and action. It can be pencil on paper or a few rectangles on a whiteboard. It tells you which regions the screen has, in what order, and where a person goes next. In other words, it is about layout, navigation and information architecture, which is the way content and functions are grouped, ordered and labelled so people can find them. Its great strength is that it is almost free, and nobody thinks it is finished. When the front-desk lead looks at a dashed box labelled Roster, she feels free to say, put the walk-in button above it. Because no one spent an hour aligning that box, nobody minds moving it. Its weakness is that it hides content completely. A generic label cannot tell you whether Join waitlist will be misunderstood.
TRANSITION: Dissolve.

### Scene 13  ·  11:56 to 13:02  ·  66 sec  ·  ~159 words
VISUAL: [side-by-side] The low-fidelity card with "Class name" next to the mid-fidelity card with "Cycling, six a.m., Full, Join waitlist". Then a long class name, "Advanced Interval Strength and Conditioning", is typed into both; the low card is unaffected and the mid card overflows.
MOTION: The words replace the placeholders on "real words"; the long name types in on "too long for its row"; the overflow highlights in red.
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "mid-fidelity wireframe". Say "sample data".
NARRATION: A mid-fidelity wireframe is tidy and still unstyled. The boxes are aligned, the labels are real words, and the screen carries sample data. Cycling, six a.m., Riverside, Full, Join waitlist. This is the level where you iterate toward something close to final. Real content matters more than it sounds. Put a long class name like Advanced Interval Strength and Conditioning into a placeholder box and nothing happens, because a placeholder says class name and fits anywhere. Put it into a real mid-fidelity card and the name does not fit in its row. That is a layout problem you discovered in a minute instead of in testing. Mid fidelity answers whether the words say what will happen, whether your status words match the Booking states, and whether twelve roster rows still fit on the check-in screen. Its limit is visual. With no colour, type or spacing polish, it cannot tell you whether Waitlisted stands out from Confirmed in bright light.
TRANSITION: Dissolve.

### Scene 14  ·  13:02 to 14:03  ·  61 sec  ·  ~148 words
VISUAL: [side-by-side] A high-fidelity card with a brand-coloured header, a green Confirmed pill and a filled Book button next to a person's hand on a phone, with a sun glare overlay on the screen.
MOTION: The colours fill in on "colour, type, icons"; the glare sweeps across the screen on "bright morning light".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "high-fidelity wireframe". Say "tap targets".
NARRATION: A high-fidelity wireframe looks like the real product. It has colour, type, icons, real images and often clickable links between screens. It answers visual-design questions: contrast, the size of tap targets, emphasis, and how the finished screen feels when somebody uses it. Picture a member standing outside the Riverside studio at six in the morning with the sun on her phone, trying to tell whether her cycling booking is Confirmed or Waitlisted. A grey sketch cannot answer that. A high-fidelity version can, because the answer depends on contrast and colour. High fidelity is also what you build when you want a usability session in which someone taps through a booking on a phone and you watch where they hesitate. So high fidelity is not a mistake. It is the right tool for a narrow set of questions, namely the ones where appearance and feel are the whole question.
TRANSITION: Dissolve.

### Scene 15  ·  14:03 to 15:02  ·  59 sec  ·  ~142 words
VISUAL: [chart] A simple illustrative bar chart labelled "Cost to change, illustrative": low is minutes, mid is up to an hour, high is hours. Beside it, two speech bubbles: a stakeholder says "put that above it" at low fidelity and "I like the purple" at high fidelity.
MOTION: The bars grow left to right on "minutes", "up to an hour" and "hours"; the second bubble replaces the first on "hesitate to criticise".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Stress that the costs are illustrative, not measured.
NARRATION: Two things go wrong as fidelity rises, and both are about people. The first is plain cost. A low-fidelity change takes minutes. A mid-fidelity change takes up to an hour. A high-fidelity change takes hours, because you restyle, re-export and re-link. Those figures are illustrative, not measured, but the shape is real. The second problem is psychological. A screen that looks finished attracts comments about colour and icons instead of structure. People hesitate to criticise something that looks like somebody's finished work, and the people who built it are reluctant to throw it away. So if the structure is wrong, high fidelity makes the wrongness harder to say out loud. The chart is a warning label. The further right you go, the more the team defends instead of improving. That is why polish should be earned by questions that really need it.
TRANSITION: Dissolve.

### Scene 16  ·  15:02 to 16:04  ·  62 sec  ·  ~151 words
VISUAL: [slide] A table with two columns, "Question" and "Lowest fidelity that answers it", with five rows: four or six destinations, does Join waitlist mislead, does the roster survive twelve names, can you see Waitlisted in bright light, where do members hesitate on a phone.
MOTION: Rows appear one at a time on "four or six", "mislead", "twelve names", "bright light" and "hesitate"; a tick lands in the correct fidelity column for each.
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "four or six top-level destinations".
NARRATION: The rule that follows is simple. Choose the lowest fidelity that can still answer the question you are asking. Let us walk down the table. Should the member app have four top-level destinations or six? That is a navigation question, and labelled boxes answer it, so low. Will Join waitlist make a member think she already has a seat? That is about wording and status labels, which need real words, so mid. Does the roster survive twelve realistic names? Placeholder boxes never overflow, so mid again. Can a member see Waitlisted versus Confirmed in bright light? That is contrast and emphasis, so high. Where do members hesitate when they join a waitlist on a phone? You need something that responds to a tap, so high and clickable. Notice that the answer is never always the most detailed one. The expensive level is justified only when the question is a visual one.
TRANSITION: Dissolve.

### Scene 17  ·  16:04 to 17:08  ·  64 sec  ·  ~154 words
VISUAL: [screen-recording] The fidelity-wireframes widget on the Compare tab. The cursor switches fidelity from low to mid to high, then switches the state from Browsing to Class full to Booked, then turns annotations on.
MOTION: The fidelity buttons are pressed one at a time on "low, mid, high"; the state buttons change on "class is full" and "booked"; the annotation markers appear on "turn annotations on".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Name the widget "fidelity wireframes". Spell "Waitlisted".
NARRATION: Now try this yourself in the fidelity wireframes widget on the lecture page. On the Compare tab you can look at the same Book a class screen at each fidelity and in three states. Browsing, a full class that offers the waitlist, and a successful booking. Switch the fidelity and watch what appears and what disappears. In low, Cycling is just a labelled box. In mid, it gets its real name and its Join waitlist button. In high, it gets colour and a status pill. Then turn on the annotations, and the numbered markers tell you which part is the day picker, which is the class card, which is the primary action and which is the navigation. The second tab is the one that makes the rule stick. It gives you six design questions from the Pulse project, and you choose the lowest fidelity that can answer each. Try it before the next section.
TRANSITION: Dissolve.

### Scene 18  ·  17:08 to 18:06  ·  58 sec  ·  ~140 words
VISUAL: [timeline] A staircase of three steps, low then mid then high, with a dotted bypass arrow that leaps straight to high and then falls back down with a label "back to the start".
MOTION: The staircase builds on "start low", "move to mid" and "build high"; the bypass arrow leaps and falls on "skipping the lower levels".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: You rarely climb the whole ladder at once. A common pattern is to start low to settle the structure, move to mid to settle content, and build high fidelity only for the few questions that need it, usually after the structure and wording are agreed. Teams sometimes feel pressure to skip ahead because high fidelity looks impressive in a meeting. It does not save time. It moves the structure arguments into the most expensive version of the design, where they take longer and cost more. Skipping the lower levels is like laying carpet before the walls are in. The carpet looks great right up until someone decides the wall belongs two metres to the left. Climb the ladder one rung at a time, and stop climbing when the question you have can be answered at the rung you are on.
TRANSITION: Dissolve.

### Scene 19  ·  18:06 to 18:24  ·  19 sec  ·  ~45 words
VISUAL: [slide] Recap card: "Fidelity = how finished", with three rungs and their questions: structure, wording and content, appearance and feel.
MOTION: Rungs build on "structure", "wording" and "appearance".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Remember the ladder. Low fidelity answers structure questions, mid answers wording and realistic-content questions, and high answers appearance and feel. Cost to change and the urge to defend both rise as you climb. So choose the lowest fidelity that answers the question you actually have.
TRANSITION: Dissolve.

## SEGMENT 5 [content]: Anatomy of a wireframe and the states it must show
### Scene 20  ·  18:24 to 19:19  ·  54 sec  ·  ~131 words
VISUAL: [diagram-build] The figure w12b-wireframe-anatomy.svg builds from the tablet outline: header bar, navigation column with Roster, Walk-in and PT sessions, search box, four roster rows, message strip. Five numbered callouts appear one at a time.
MOTION: Callout one lands on the regions on "layout regions"; callout two on "navigation"; callouts three, four and five on "content", "interactive element" and "annotation".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "PT sessions" as "personal training sessions" on first use. Say "front-desk check-in console".
NARRATION: Whatever the fidelity, a wireframe you can build from contains five kinds of information. The figure labels them on a mid-fidelity front-desk check-in console. One, layout regions. The big areas of the screen and their relative size. A header bar, a navigation column, a work area. Regions are the first thing to settle, and the thing a low-fidelity sketch is best at. Two, navigation. How a person moves elsewhere. The console has one destination per front-desk task, Roster, Walk-in, and PT sessions, which means personal training sessions. That follows the earlier rule that navigation should mirror use cases and not database tables. Three, content. The information actually shown. At mid fidelity this is real. Priya Shah, Cycling six a.m., Confirmed, with the Booking state spelled exactly as the model spells it.
TRANSITION: Dissolve.

### Scene 21  ·  19:19 to 20:15  ·  57 sec  ·  ~137 words
VISUAL: [diagram-build] Zoom into the roster rows of the anatomy figure. The Check in button is highlighted on a Confirmed row; a blocked button appears on the Waitlisted row marked Not yet; the CheckedIn row shows Done.
MOTION: The Check in button glows on "live only on a Confirmed row"; the blocked label appears on "Waitlisted rows are blocked"; the Done label appears on "already checked in".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "enabled and disabled conditions". Spell "CheckedIn".
NARRATION: Callout four is interactive elements. Buttons, links, fields and toggles, with the conditions under which each one is live. In the figure, Check in works only on a row whose Booking is Confirmed. A Waitlisted row shows a blocked action marked Not yet, because a member on the waitlist does not have a seat. A row that is already CheckedIn shows Done. This is where the state machine becomes a design tool. The Booking state machine allows Confirmed to move to CheckedIn on the check-in event, and it does not allow Waitlisted to do the same. So the screen should not offer a button the model forbids. Showing a clickable button that can only fail is the kind of design flaw that costs a front-desk associate a few wasted seconds each time, repeated across a busy morning.
TRANSITION: Dissolve.

### Scene 22  ·  20:15 to 21:17  ·  62 sec  ·  ~149 words
VISUAL: [side-by-side] Left: a Check in button alone. Right: the same button with a handwritten note: "Row changes to CheckedIn at once. No pop-up. Message strip shows who and when."
MOTION: The note writes in on "annotation"; three arrows from the note land on the row, the strip and the button on "at once", "no pop-up" and "who and when".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "annotation" clearly.
NARRATION: The fifth part is annotations, and it is the cheapest part to skip and the most expensive to lack. A Check in button on a drawing does not say whether the system shows a confirmation dialog, changes the row in place, or moves the associate to another page. That choice is the feedback principle from lecture twelve A. If you write next to the button, the row changes to CheckedIn at once, with no pop-up, and the message strip shows who was checked in and when, the button stops being decoration and becomes a decision. Without annotations a reviewer has to guess the behavior, and guesses are where misunderstandings begin. A good annotation is short and specific. It states a rule, a condition, or a consequence. It does not say, this is the button for checking in, because the picture already says that. Add what the picture cannot say.
TRANSITION: Dissolve.

### Scene 23  ·  21:17 to 22:20  ·  63 sec  ·  ~152 words
VISUAL: [diagram-build] Four mini-wireframes of Book a class in a row, with state labels: Default, Success, Full class, Not on this plan. Each shows its own card and message.
MOTION: The four mini-wireframes appear one by one on "default", "success", "full class" and "not allowed on this plan".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "full class" and "default".
NARRATION: Now the point students most often miss. A wireframe of the happy path is not a finished wireframe. A screen changes with the situation, and each situation needs its own drawing. For Book a class, four states matter immediately. Default, where the member is browsing classes with seats left. Success, where a message says the member is booked and the card shows Confirmed. Full class, where Join waitlist replaces Book and a plain note says the class is full. And not allowed on this plan, which comes from the case packet's tiers. A Basic member has off-peak access only, so a peak-time class shows a reason in place of the Book button. Each of these states traces back to a use case. The main flow of Book a Class gives the first two. The Join Waitlist extension, triggered when the class is full, gives the third. A business rule gives the fourth.
TRANSITION: Dissolve.

### Scene 24  ·  22:20 to 23:19  ·  60 sec  ·  ~144 words
VISUAL: [side-by-side] Left: a full class with a Book button that, once tapped, shows a red error "Sorry, class is full". Right: a full class whose button already reads Join waitlist. A small label on the right: "Error prevention".
MOTION: The error pops on "after she taps it"; the right-hand design is highlighted on "the only possible tap".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "error prevention".
NARRATION: The full-class row is the one most often drawn badly. The tempting design leaves Book clickable and shows an error after the member taps it. The member has done something and been told no, which is exactly the experience that generates complaints. The better design removes the mistake. When the class is full, the button already reads Join waitlist, so the only possible tap is one that works. This is the error prevention principle from lecture twelve A, and a wireframe is where you can apply it, because here the button is a box you can relabel in two seconds. The same idea applies to the plan limit. A Basic member never sees a Book button on a peak class. She sees a reason. That design also answers a stakeholder's likely question, why can I not book this, before she has to ask it.
TRANSITION: Dissolve.

### Scene 25  ·  23:19 to 24:20  ·  60 sec  ·  ~146 words
VISUAL: [flow-animation] The figure w12b-screen-flow.svg builds: initial node, Class list, Class detail, then the two branches to Booked and On waitlist, then to Cancelled.
MOTION: The screens appear in order on "class list" and "class detail"; the two branches draw on "seats available" and "class full".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "screen flow". Read guards as "guard, seats available".
NARRATION: One wireframe shows a moment. A task usually takes several screens, and the connections between them are part of the design. A screen flow shows them, and it looks very much like a state machine, because it is one. Screens are states, arrows are taps or system events, and the bracketed conditions are guards. Read the figure. The member starts at the class list, taps a class, and reaches class detail. From there, tapping Book under the guard, seats available, leads to the Booked screen, where the booking is Confirmed. Tapping Join waitlist under the guard, class full, leads to the On waitlist screen, where the booking is Waitlisted. Every screen also carries the bottom navigation, which is why the figure does not draw a back arrow from each one. Look at which words the screens show. Booked, On waitlist, Cancelled. They map onto Booking states.
TRANSITION: Dissolve.

### Scene 26  ·  24:20 to 25:21  ·  61 sec  ·  ~147 words
VISUAL: [side-by-side] The screen flow on the left; the canonical Booking state machine on the right, with Requested, Confirmed, Waitlisted and Cancelled highlighted. Coloured lines connect the Booked screen to Confirmed, On waitlist to Waitlisted, and Cancelled to Cancelled.
MOTION: The connecting lines draw on "Booked is Confirmed", "On waitlist is Waitlisted" and "same guard"; a red cross appears on a stray Cancel button on a Completed booking on "Completed".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "spot opens" and "next in line".
NARRATION: Now compare the flow with the Booking state machine. From On waitlist, the system event, spot opens, under the guard, next in line, moves the member to Booked. That is the state machine's transition from Waitlisted to Confirmed on the spotOpened event. Tapping Leave waitlist ends in Cancelled, matching Waitlisted to Cancelled on memberCancels. And a Confirmed booking may be cancelled only before class start, the same guard the canonical machine uses. The correspondence is deliberate. The screen flow is a view of the Booking state machine through the member's eyes. If a screen flow ever offers a move that the state machine forbids, such as a Cancel button on a Completed booking, one of the two is wrong. It is far cheaper to find that out now, with two diagrams side by side, than after the button has been built and a member has pressed it.
TRANSITION: Dissolve.

### Scene 27  ·  25:21 to 25:41  ·  20 sec  ·  ~48 words
VISUAL: [slide] Recap card with five numbered parts and four states, plus a mini state-flow icon.
MOTION: Numbers appear on "regions", "navigation", "content", "interactive" and "annotations".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: To recap: every wireframe needs layout regions, navigation, content, interactive elements and annotations. Every screen needs its states, because alternate flows become screens. Prevent errors by designing the button that can only succeed. And draw a screen flow whose screens and guards agree with the Booking state machine.
TRANSITION: Dissolve.

## SEGMENT 6 [pause]: Pause and try: which states does the Book a class screen need?
### Scene 28  ·  25:41 to 28:13  ·  153 sec  ·  ~79 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card showing the Book a class phone outline with a Cycling six a.m. card marked "Full, waitlist offered", and a countdown ring.
MOTION: The card draws in on "full cycling class"; the ring fills across the pause on "one hundred twenty seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Say "full-class state".
NARRATION: Pause the video and try this. You are drawing the wireframe set for Book a class, and Lab six will check that your screen definition covers its required states. List every state you will draw, say what the screen shows in each, and name the Booking state, if any, that the member ends in. Think about the main flow, the extension for a full class, and one more case from the plan rules. You have one hundred twenty seconds.
PAUSE: 120
QUESTION: List every state of the Book a class screen you would draw. For each, say what the screen shows and which Booking state the member ends in, if any. Include at least one case that is not a booking being made.
REVEAL: Default (browsing; classes with seats left; Book on each; no Booking yet). Success (message "You're booked", Confirmed status, Cancel before class start; ends in Confirmed). Full class (Join waitlist replaces Book, with a note that the class is full; ends in Waitlisted). Not allowed on this plan (a Basic member sees a reason instead of Book; no Booking is created). Optionally a cancel confirmation (ends in Cancelled). Lab 06 requires at least default, success and full waitlist.
TRANSITION: Dissolve.

### Scene 29  ·  28:13 to 29:16  ·  63 sec  ·  ~152 words
VISUAL: [diagram-build] The four mini-wireframes from earlier return, now each with a label for the Booking state it ends in: none, Confirmed, Waitlisted, none. A fifth for Cancelled slides in with a dotted outline marked optional.
MOTION: The Booking state labels land on "none", "Confirmed" and "Waitlisted"; the dotted fifth appears on "cancel confirmation".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Lab six". Say "screen definition".
NARRATION: Here is the answer. State one is default, the member is browsing, with seats left and a Book button on each card. No Booking exists yet. State two is success, with a message such as, you are booked for Cycling at six a.m., and the card showing Confirmed. State three is the full class, where Join waitlist replaces Book, and the member ends in Waitlisted. State four is the one that is not a booking at all. A Basic member looks at a peak-time class and sees a reason in place of the Book button, and no Booking is created. That fourth state is the one people forget, because it does not come from the happy path. A fifth, a cancel confirmation that ends in Cancelled, is optional here and useful. Lab six checks for default, success and full waitlist at a minimum, so those three are the floor, not the ceiling.
TRANSITION: Dissolve.

## SEGMENT 7 [content]: Best practices
### Scene 30  ·  29:16 to 30:13  ·  57 sec  ·  ~137 words
VISUAL: [slide] Title "Seven habits" with a list of seven short phrases. The first, "Start from a design goal", is highlighted.
MOTION: The list builds on "seven habits"; the first line lights on "one question".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "design goal".
NARRATION: Good wireframe work comes down to seven habits. Each one prevents a specific, common failure, so I will give you the failure along with the habit. The first is to start from a design goal. Before you draw anything, write the one question this wireframe is meant to answer. Does the waitlist action read clearly? Do the five front-desk tasks fit on one screen? Without a goal, a wireframe becomes an opinion contest, and reviewers comment on whatever they happen to notice first, usually the colour. With a goal, the review has a target and the wireframe has a fidelity, because the question tells you which fidelity to use. A goal also tells you when you are done. If the question has been answered, stop drawing. Extra polish after that point is not diligence, it is decoration.
TRANSITION: Dissolve.

### Scene 31  ·  30:13 to 31:16  ·  63 sec  ·  ~153 words
VISUAL: [side-by-side] A phone-sized frame beside a tablet-sized frame, each holding the same content laid out differently: cards in a single column on the phone, a roster table with a side navigation on the tablet.
MOTION: The phone frame appears on "member app"; the tablet frame on "front desk"; a squeezed copy of the tablet layout inside the phone frame overflows on "does not fit".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "frame" as the drawing area size.
NARRATION: The second habit is to choose the right size. Decide which device you are drawing for and set the drawing frame to match. The member app is a phone-sized screen. The check-in console runs on a tablet or a kiosk at the front desk, and the case packet budgets for tablets and kiosks in all four studios. A layout that works at tablet width may not fit on a phone, so draw in the frame where the user will actually be. If the screen has to adapt to both, draw the second size separately. Do not assume it will shrink gracefully, because it usually will not. The third habit is to keep it simple. Use few shapes, one line weight and no decoration. Every extra detail is something a reviewer can argue about and something you must redraw, and simplicity makes visible when a screen has fifteen elements and the user needs three.
TRANSITION: Dissolve.

### Scene 32  ·  31:16 to 32:17  ·  60 sec  ·  ~146 words
VISUAL: [side-by-side] Two screens, booking and cancellation, with the primary action in the same place on both, highlighted. Below, the status word "Confirmed" in the same spelling on the member app and on the console.
MOTION: The matching action positions are linked with a line on "same place"; the status words are linked on "same words".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "interface standards sheet".
NARRATION: The fourth habit is to maintain design consistency. Use the same pattern for the same job everywhere. If the primary action sits at the right end of a card on the booking screen, it should sit at the right end on the cancellation screen. Reuse the Booking state names exactly, on the member screens and on the front-desk console. Consistency is the interface standards sheet from lecture twelve A showing up in the drawing, and it is what lets a part-time associate learn the console quickly. Remember that Pulse front-desk staff turn over often, and the case packet says training time is a real constraint. The fifth habit is to make navigation obvious. A person should always be able to tell where they are and how to leave. Put the four member destinations, Classes, My bookings, Membership and Profile, in the same place on every screen.
TRANSITION: Dissolve.

### Scene 33  ·  32:17 to 33:17  ·  61 sec  ·  ~147 words
VISUAL: [whiteboard] On the whiteboard, a navigation bar with the four member destinations. An annotation shows the path from Home to Class detail as three taps. A second bar with six vague labels like "Hub", "More", "Zone" is crossed out.
MOTION: The four destinations write in on "Classes", "My bookings", "Membership" and "Profile"; the vague labels are crossed out on "mystery".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Membership" and "Profile".
NARRATION: Let me stay on navigation, because it is where a wireframe either earns its keep or fails quietly. Name destinations after what the member is trying to do, not after what the company calls its modules. A label like Hub or More or Zone tells nobody what is behind it. Keep the path to the most common task short. From the home screen to a class detail should be a few taps, and you can count them directly on the wireframe, which is something you cannot do with a requirements paragraph. A wireframe whose navigation is a mystery to the reviewer will be a mystery to the user. A simple test works well. Cover the screen title and ask someone where they are and how they would get back to their bookings. If they cannot answer in a couple of seconds, the navigation is not obvious yet.
TRANSITION: Dissolve.

### Scene 34  ·  33:17 to 34:19  ·  62 sec  ·  ~149 words
VISUAL: [side-by-side] A beautifully polished roster screen on the left with a large "Version 1" sticker; on the right the same screen crumpled and a fresh sketch with a "Version 2" sticker, the second noticeably simpler.
MOTION: The crumple animation plays on "throw it away"; the new sketch fades in on "worked".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "attached to the details".
NARRATION: The sixth habit is perhaps the hardest. Do not get attached to the details. A wireframe is a question, not a statement. The first draft of the roster will be wrong in ways you cannot see yet. Teams that fall in love with a drawing end up defending it, and defending is the opposite of iterating. A useful rule is to expect to throw each version away. If the studio manager looks at your roster and says, we do not need the search box at all, because the associate sees the whole roster already, the right response is not to explain why the search box is helpful. The right response is to cross it out and see whether the screen got better. Throwing a wireframe away is a normal outcome and often a sign that the process worked, because it means a bad idea cost minutes rather than weeks.
TRANSITION: Dissolve.

### Scene 35  ·  34:19 to 35:18  ·  59 sec  ·  ~142 words
VISUAL: [slide] Four tool icons in a row: pencil and paper, whiteboard, a diagram editor, a design tool. Each has a short caption: fastest, shared, structured, linked and clickable.
MOTION: The icons appear one at a time on "paper", "whiteboard", "diagram editor" and "design tool".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "draw.io" and "Figma" exactly.
NARRATION: The seventh habit is to use a tool that fits. Paper, a whiteboard, a diagram editor such as draw.io, and a design tool such as Figma are all legitimate. The right one depends on the fidelity and the audience. Paper is the fastest for low fidelity, and nothing beats it for three quick versions in five minutes. A shared design tool is better when several people must edit, annotate or link screens together, or when you want a clickable result. The principle is to choose the tool that disappears. If you spend your hour learning a complicated tool to draw boxes, the tool has become the goal, which breaks the first habit. For your assignments, paper or draw.io is fine at low fidelity, and the grading looks at the states, the annotations and the reasoning, not at how pretty the lines are.
TRANSITION: Dissolve.

### Scene 36  ·  35:18 to 35:36  ·  18 sec  ·  ~43 words
VISUAL: [slide] Recap card with the seven habits as short phrases: goal, size, simple, consistent, navigation, detachment, tool.
MOTION: The seven phrases tick on "goal", "size", "simple", "consistent", "navigation", "detached" and "tool".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Seven habits, then. Start from a design goal. Choose the right size. Keep it simple. Stay consistent. Make navigation obvious. Do not get attached to details. And pick a tool that fits, which usually means the simplest one that can hold your annotations.
TRANSITION: Dissolve.

## SEGMENT 8 [content]: The wireframe checklist and how to review a wireframe
### Scene 37  ·  35:36 to 36:38  ·  63 sec  ·  ~152 words
VISUAL: [slide] A six-row checklist appears, one question per row, with a Pulse icon beside each: a stack of screens, a funnel, a menu tree, a target, a toolbox, a template grid.
MOTION: The rows appear on "essential", "flow", "navigation", "goal", "elements" and "templates".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "screen templates".
NARRATION: Habits tell you how to draw. A checklist tells you whether you are finished. Before a wireframe set is called done, ask six questions of it. One, which screens are essential? List what each actor needs to finish their tasks and make sure every one has a screen. Two, what is the flow through the task? Trace the path from entry to goal and find where people could stall or give up. Three, are navigation and organization usable? Can people find things and reverse out of them? Four, what is the main goal of each screen, and where does each screen let you go next? Five, which elements, content and interactive features does each screen carry? Is each one needed, and is anything important missing? Six, how do the parts combine into screen templates, so that learning one screen teaches the rest? These work on your own drawings and on a teammate's.
TRANSITION: Dissolve.

### Scene 38  ·  36:38 to 37:35  ·  56 sec  ·  ~136 words
VISUAL: [whiteboard] A table on the whiteboard with six rows. The first two rows fill in for PBMS: essential screens for members, front desk and managers; the flow from class list to Confirmed.
MOTION: The member screens list in on "class list, class detail, booked"; the front-desk list on "roster, walk-in"; the manager item on "schedule view".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "PBMS" as P, B, M, S.
NARRATION: Let us run the checklist against the whole PBMS, not just one screen. Which screens are essential? For members: the class list, class detail, booked, on waitlist, My bookings, Membership and Profile. For the front desk: the roster, walk-in booking and personal training check-in. For managers: a schedule view. Notice how each group follows an actor from the use-case model. That is the trace from screens back to use cases that keeps a wireframe set honest. If a screen has no use case behind it, ask why it exists. If a use case has no screen, ask how it will be performed. For example, Log an Equipment Issue is a real use case in the model, so a coordinator needs a screen for it. A wireframe set that quietly drops it has silently removed a requirement.
TRANSITION: Dissolve.

### Scene 39  ·  37:35 to 38:37  ·  62 sec  ·  ~150 words
VISUAL: [flow-animation] A funnel diagram labelled "Browsing to Confirmed": class list at the top, class detail in the middle, Book or Join waitlist, then the confirming screen. A dot travels down; three taps are counted on a counter.
MOTION: The dot travels down on "entry to goal"; the counter increments on "three taps"; a small gap opens in the funnel on "give up".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "conversion funnel".
NARRATION: Question two is the flow, and it is often called the conversion funnel. That is the path a person walks toward completing the thing the system exists for. For the member app, the thing is a seat in a class. The path is class list, class detail, Book or Join waitlist, and a confirming screen. Count the taps on the wireframe. If it takes three taps from the class list to Confirmed, that is the funnel to protect, and every extra screen you add is a place where a member may give up. The case packet tells us members vote with their feet when booking gets worse, so the funnel is a business concern as much as a design one. Then look for gaps. Where could a member stall? What happens at class detail if the class is full? What does she see if her plan does not include it?
TRANSITION: Dissolve.

### Scene 40  ·  38:37 to 39:36  ·  59 sec  ·  ~142 words
VISUAL: [whiteboard] The remaining four rows of the PBMS table fill: navigation with four destinations; class detail goal and exits; the class card elements; the shared template. A line at the bottom: "Out of scope: nutrition, loyalty points".
MOTION: Rows fill on "four destinations", "Book, Join waitlist and Back", "one primary action" and "shared template"; the out-of-scope line is crossed on "nutrition".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "out of scope".
NARRATION: Continue down the table. Navigation: four top-level destinations for members, and a different, smaller navigation for the console, because the console serves different tasks. Goal and exits: class detail exists to commit to a booking, and its exits are Book, Join waitlist and Back. Elements: each class card carries a name, time, studio, seats and one primary action. Check that against the case packet scope. It has nothing about nutrition tracking or loyalty points, because those are explicitly out of scope, so a card that offers them is a design that has quietly widened the project. Templates: a shared header, a shared message strip and the same bottom navigation reused by every member screen. That last row is where consistency from the best practices pays off. When screens share a template, a new member learns one and gets the rest for free.
TRANSITION: Dissolve.

### Scene 41  ·  39:36 to 40:35  ·  59 sec  ·  ~143 words
VISUAL: [side-by-side] Left: an analyst narrating a tour of a screen while a stakeholder nods blankly. Right: the stakeholder holding a printed wireframe, finger on Join waitlist, with the analyst silent. Captions read "A tour" and "A task".
MOTION: The tour side greys out on "tour"; the right side highlights on "show me how you would".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "task-based review".
NARRATION: A checklist catches structural mistakes. People catch the rest. When you review a wireframe with a stakeholder, give her a task, not a tour. Do not walk her through the screen. Say, show me how you would get into the Friday cycling class if it is full. Then watch where her finger goes. If she hesitates over Join waitlist, the wording needs work. If she looks for a button that is not there, you have found a missing element. If she taps the wrong card, the card layout is ambiguous. Resist the urge to explain, because every explanation you give is a gap in the design that you are covering with your voice. Silence is difficult for the designer, and it is exactly the data you came for. Ask her to think aloud, and write down what she says in her own words.
TRANSITION: Dissolve.

### Scene 42  ·  40:35 to 41:34  ·  59 sec  ·  ~143 words
VISUAL: [side-by-side] Left: a note reading "She did not like it" crossed out. Right: a note reading "Rename Join waitlist to Join the waitlist and add: this does not hold a seat" with a pencil redrawing the button.
MOTION: The left note is struck on "verdict"; the right note writes in on "something you can redraw"; the button is redrawn on "by the end of the meeting".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Record each finding as a change, not as a verdict. She did not like it is a verdict, and you cannot redraw a verdict. Rename Join waitlist to Join the waitlist, and add a line saying that it does not hold a seat, is a change. You can do it before the meeting ends and show her the new version. That is the iterative improvement we started with. Draw, review with a task, record changes, redraw, and review again. Keep the changes small and the rounds quick. Also keep a short log of what you changed and why, because it becomes the rationale you hand to developers later, and it protects the design from being undone by someone who was not in the room. Wireframes are not the only record of a design decision, but they are the cheapest place to make one.
TRANSITION: Dissolve.

### Scene 43  ·  41:34 to 41:55  ·  21 sec  ·  ~51 words
VISUAL: [slide] Recap card: six checklist questions, then "task, not a tour" and "findings as changes".
MOTION: Lines build on "six questions", "task" and "changes".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: The six checklist questions cover essential screens, the flow, navigation, each screen's goal and exits, its elements, and the shared templates. Trace every screen to a use case. Then review with a task and not a tour, and write every finding as a change you could redraw before the meeting ends.
TRANSITION: Dissolve.

## SEGMENT 9 [pause]: Pause and try: the polished mockup on Friday
### Scene 44  ·  41:55 to 44:23  ·  148 sec  ·  ~67 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card: a very polished purple mockup of the waitlist screen with a note "Ready for the sponsor on Friday", and a countdown ring.
MOTION: The mockup fades in on "polished"; the ring fills across the pause on "one hundred twenty seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Say "four or six top-level destinations".
NARRATION: Pause the video and try this. A teammate hands you a finished, high-fidelity mockup of the waitlist screen, purple theme included, and says it is ready for the sponsor on Friday. The sponsor will decide whether the member app has four top-level destinations or six. What do you say to your teammate, and what do you take to the sponsor instead? You have one hundred twenty seconds.
PAUSE: 120
QUESTION: A teammate hands you a polished high-fidelity mockup of the waitlist screen for Friday's sponsor meeting. The sponsor will decide whether the member app has four or six top-level destinations. What fidelity should you take instead, and why? What would the polished mockup be good for later?
REVEAL: Take a low-fidelity navigation sketch: labelled boxes for the candidate destinations, drawn in minutes, so the sponsor can rearrange them in the meeting. The decision is a structure question, and polish would redirect attention to colour and make the sponsor reluctant to change something that looks finished. Keep the mockup for the visual question it can answer later, such as whether Waitlisted is distinguishable from Confirmed in bright light.
TRANSITION: Dissolve.

### Scene 45  ·  44:23 to 45:23  ·  60 sec  ·  ~146 words
VISUAL: [side-by-side] Two documents for the sponsor meeting: on the left a stack of six labelled boxes with arrows, on the right the purple mockup with a small padlock icon labelled "later".
MOTION: The sponsor's pen rearranges two boxes on "rearrange"; the padlock clicks on "later".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Renee Okafor" as the sponsor if named.
NARRATION: Here is the answer. Take the low-fidelity navigation sketch, and say so kindly to your teammate. The decision on Friday is a structure question, four destinations or six, and a row of labelled boxes answers it. Better still, the sponsor, Renee Okafor, can pick up a pen and rearrange the boxes during the meeting. With the polished mockup in front of her, she is much more likely to talk about the purple, and much less likely to say, I think Profile should not be a top-level destination at all. Nothing is wasted, though. The mockup is exactly right for a later visual question, for instance whether Waitlisted can be told apart from Confirmed in bright light. Good work in the wrong place at the wrong time is still the wrong thing to hand over. Match the version to the question, and file the rest for later.
TRANSITION: Dissolve.

## SEGMENT 10 [example]: Pulse Fitness worked example: design Book a class from sketch to review
### Scene 46  ·  45:23 to 46:22  ·  58 sec  ·  ~141 words
VISUAL: [whiteboard] The running whiteboard returns with the empty phone outline from the start. A header reads "Task: Book a class, Pulse member app". Two lines appear underneath: "Goal" and "Frame".
MOTION: The goal line writes in on "can a member tell"; the phone outline is relabelled on "phone-sized frame"; a small tag marks "low fidelity" on "open question is structure".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "illustrative assumption" when seat counts are mentioned.
NARRATION: Let us put everything together on one screen. The task: design the member's Book a class screen for Pulse Fitness, moving from a sketch to a mid-fidelity set that is ready for review. Step one is the goal and the frame. The goal is a question: can a member tell, without help, which classes she can book and what happens if one is full? The frame is a phone, because members book through a mobile-responsive web page or an app. The fidelity is low, because the open question is structure. Before drawing a single box, we know what we are testing, where it will be seen, and how finished it should look. Seat counts and class times in this example are illustrative assumptions for the exercise. The status words, though, are the canonical Booking states, and I will use them exactly.
TRANSITION: Dissolve.

### Scene 47  ·  46:22 to 47:23  ·  61 sec  ·  ~148 words
VISUAL: [whiteboard] The low-fidelity sketch is drawn: header, day buttons, list of cards, bottom navigation with four destinations. Two alternative layouts are drawn small in the margin, day first and studio first, with the second crossed out.
MOTION: The header and day buttons draw on "day buttons"; the cards draw on "class cards"; the studio-first option is crossed out on "studio can be a filter".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "cross-studio visibility".
NARRATION: Step two is the low-fidelity regions. A header with the screen title. A row of day buttons. A scrolling list of class cards, each with a name, a time and seats line, and one action box. And at the bottom, the navigation with Classes, My bookings, Membership and Profile. At this level the team argues about structure, and the live argument is the day picker versus a studio picker. The team draws both in the margin and settles on day first. The reason comes from the case. Members want one booking experience with cross-studio visibility, so the screen should lead with what is available when, and the studio becomes a filter rather than the first decision. That took about five minutes and one eraser. If the team had started in a polished design tool, this argument would still have happened, only later, with more drawings to throw away.
TRANSITION: Dissolve.

### Scene 48  ·  47:23 to 48:25  ·  62 sec  ·  ~150 words
VISUAL: [diagram-build] The use case Book a Class on the left with its main flow and the Join Waitlist extension at the extension point "class is full". Arrows from the use case produce the screen states on the right: default, success, full class, not on this plan.
MOTION: The main-flow arrow produces two states on "main flow gives"; the extension arrow produces a third on "class is full"; a business-rule arrow produces the fourth on "off-peak".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "extension point".
NARRATION: Step three is to list the states, and the use case does the work. The main flow of Book a Class gives the default state, where a member browses, and the success state, where she is booked. The Join Waitlist use case extends Book a Class at the extension point, class is full, and that gives the third state. Then we look beyond the use case and into the business rules. The case packet describes the Basic tier as off-peak, with Premium covering any class, and illustrates it as such. So a peak-time class is not open to a Basic member, and that gives the fourth state, not allowed on this plan. Four states from one use case, one extension and one rule. If we had drawn only the default screen, three of those four would have been invented by a developer at some point later, probably under time pressure.
TRANSITION: Dissolve.

### Scene 49  ·  48:25 to 49:26  ·  62 sec  ·  ~149 words
VISUAL: [side-by-side] Four mid-fidelity phone screens in a row with real content: Cycling six a.m. Riverside four seats left Book; Cycling Full Join waitlist; message strip "You're booked: Cycling, 6:00 a.m." with Confirmed and a quiet Cancel link; a six p.m. class with "Premium plans only".
MOTION: Each screen appears on "default", "full", "booked" and "Premium plans only"; the Cancel link is underlined on "quiet link".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Premium plans only".
NARRATION: Step four is to move to mid fidelity and put in real content. Default: Cycling, six a.m., Riverside, four seats left, and a Book button. Full: the same card now reads Full, and the button says Join waitlist. Booked: the message strip says, you are booked, Cycling, six a.m., and the card shows Confirmed with a quiet Cancel link. Notice that Cancel is a link and not a second big button, so the member is not tempted to tap it by accident next to her new booking. Plan limit: a six p.m. class shows Premium plans only in place of Book, so a Basic member never taps something that will fail. Each of these screens carries annotations, for instance, Cancel is available only before class start, which is the guard from the Booking state machine. Now the screens can be judged by their words as well as their layout.
TRANSITION: Dissolve.

### Scene 50  ·  49:26 to 50:26  ·  59 sec  ·  ~143 words
VISUAL: [flow-animation] The screen flow figure animates again with the four guards highlighted one at a time: seats available, class full, next in line, before class start. Next to each screen is its Booking state in a small tag.
MOTION: Each guard lights on "seats available", "class full", "next in line" and "before class start"; the tags Confirmed, Waitlisted and Cancelled appear on "check each screen name".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "guards".
NARRATION: Step five is the screen flow. Connect Class list, Class detail, Booked, On waitlist and Cancelled with the four guards we have used all lecture: seats available, class full, next in line, and before class start. Then check each screen name against the state machine. Booked means Confirmed. On waitlist means Waitlisted. Cancelled means Cancelled. Walk each transition and ask whether the state machine allows it. Class detail to Booked requires seats available, matching Requested to Confirmed on the capacity check. Class detail to On waitlist requires class full, matching Requested to Waitlisted. The flow also exposes a missing screen. If a Waitlisted member is promoted when a spot opens, how does she find out? The team adds a notification line to the annotation, and flags it for the architecture discussion, since pushing a message to a phone needs a place to live.
TRANSITION: Dissolve.

### Scene 51  ·  50:26 to 51:23  ·  57 sec  ·  ~138 words
VISUAL: [whiteboard] The six-row checklist is filled for the Book a class set, with results written in short phrases: five screens for this task; three taps to Confirmed; same bottom navigation; goal commit with exits Book, Join waitlist, Back; one primary action per card; header, strip and navigation as template.
MOTION: The rows fill on "five screens", "three taps", "same bottom navigation" and "shared template".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "three taps".
NARRATION: Step six is the checklist. Essential screens: five for this task, with My bookings as a separate wireframe. Flow: class list to Confirmed takes three taps, which is the funnel to protect. Navigation: the same bottom navigation on every screen. Goal and exits: class detail exists to commit, and its exits are Book, Join waitlist and Back. Elements: one primary action per card, with Cancel kept as a quiet link, and nothing about nutrition or loyalty points because they are out of scope. Templates: the header, the message strip and the bottom navigation form the shared template. Everything passes, which is a good sign, but it is not proof. The checklist tells you the set is complete and consistent. Only a person trying to use it can tell you whether it is understandable, and that is step seven.
TRANSITION: Dissolve.

### Scene 52  ·  51:23 to 52:21  ·  58 sec  ·  ~140 words
VISUAL: [side-by-side] A studio manager's finger on Join waitlist on a paper wireframe; speech bubble "Do I have a seat?" The On waitlist screen is redrawn with new text: "You're on the waitlist. You do not have a seat yet. We will confirm you if a spot opens."
MOTION: The bubble pops on "do I have a seat"; the new text writes in on "does not have a seat yet"; a link line to the state machine appears on "spotOpened".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "spotOpened" as one word.
NARRATION: Step seven is the task-based review. We hand a studio manager the mid-fidelity set and say, you want the Friday cycling class and it is full. Get in. She taps Join waitlist, arrives at On waitlist, and asks out loud, do I have a seat? That one question reveals a wording problem that the low-fidelity sketch could never have shown, because the sketch had no words. The fix is a label and an annotation. The On waitlist screen now says, you are on the waitlist, you do not have a seat yet, we will confirm you if a spot opens. That text mirrors the state machine, where a Waitlisted booking becomes Confirmed only when the spotOpened event happens and the member is next in line. We record the finding as a change, redraw in a minute, and show it again.
TRANSITION: Dissolve.

### Scene 53  ·  52:21 to 53:23  ·  62 sec  ·  ~150 words
VISUAL: [timeline] A timeline of the whole example: goal and frame, low fidelity, states, mid fidelity, flow, checklist, review, selective high fidelity. The last stop, selective high fidelity, expands to two phone screens only: Confirmed and Waitlisted in bright sunlight.
MOTION: The stops light up in order on "goal", "sketch", "states", "mid", "flow", "checklist" and "review"; the final stop expands on "two states and nothing else".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "selective polish".
NARRATION: Step eight is to decide whether to go to high fidelity. The structure and the wording are settled. One question remains, and it is visual: will Waitlisted and Confirmed be distinguishable at a glance in bright morning light? That question justifies a high-fidelity version of two states and nothing else. The team builds only those two screens, leaves the rest at mid fidelity, and shows them to a few members outside Riverside on a sunny morning. Now look at the sequence as a whole, because it is what I want you to carry away. A goal and a frame. The lowest fidelity that answers the question. States taken from the use case. A flow checked against the state machine. A checklist. A task-based review. And only then selective polish. Each step is small, and each one makes the next cheaper. That is how a screen gets designed rather than guessed.
TRANSITION: Dissolve.

## SEGMENT 11 [mistakes]: Common mistakes
### Scene 54  ·  53:23 to 54:17  ·  54 sec  ·  ~130 words
VISUAL: [slide] Title "Five mistakes". The first two appear: "Starting at high fidelity" and "Only the happy path", each with a small sad-face screen.
MOTION: The two items build on "high fidelity" and "happy path"; a red line crosses the polished screen on "colours".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "happy path".
NARRATION: Five mistakes show up again and again in wireframe work. First, starting at high fidelity. A polished first draft invites reviewers to debate colours and makes the team protect hours of work. Start where the open question is structural, and move up only when the questions become visual. Second, drawing only the happy path. A screen with a default state and no full-class, error or not-allowed state is incomplete. Remember that alternate flows in your use cases become states on your screens, and Lab six checks for them. If you can point at an alternate flow in a use-case description and cannot point at the screen that shows it, you have found the gap. An assignment grader will find it too, and so will a member on a busy Monday.
TRANSITION: Dissolve.

### Scene 55  ·  54:17 to 55:13  ·  56 sec  ·  ~136 words
VISUAL: [side-by-side] Three screens saying "Booked", "Reserved" and "Confirmed" for the same booking, with a question mark. Next to them, a screen full of "Item 1", "Item 2", "Text goes here".
MOTION: The three status words pulse on "same status"; the filler screen shakes on "text goes here".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Reserved".
NARRATION: Third, inventing new words for the same status. If the booking screen says Reserved, the console says Booked, and the model says Confirmed, the interface disagrees with the analysis, and every later conversation has to translate. Reuse the canonical Booking state names. Fourth, placeholder text everywhere. Item one, item two, and text goes here hide exactly the problems that real content causes: long class names, twelve roster rows, or a status word that confuses. Use real Pulse names, times and statuses by the time you reach mid fidelity. It takes ten minutes to type them in, and it prevents a late surprise about layout. Both of these mistakes come from the same instinct, which is to treat the wireframe as a picture. A wireframe is a testable claim about what the screen will say and do.
TRANSITION: Dissolve.

### Scene 56  ·  55:13 to 56:11  ·  58 sec  ·  ~140 words
VISUAL: [side-by-side] A Check in button with no note, and a question bubble over it: "What happens next?". On the right, three possible outcomes drawn as small screens.
MOTION: The bubble pops on "what happens next"; the three outcomes fan out on "left to the reader's imagination".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Fifth, skipping annotations. A button with no note about what happens next leaves the behavior to the reader's imagination, and with three readers you will get three imaginations. Write down the feedback, the enabled conditions, and where each action leads. All five mistakes share a root. Somebody treated the wireframe as a finished product rather than as a question that is cheap to ask and cheap to answer. Keep it rough while the question is structural. Make it real when the question is about words. Make it pretty only when the question is about looks. And when you finish a wireframe set, do the quick audit. Does every alternate flow have a state? Does every status word match the model? Does every action have a note? If the answer to all three is yes, the set is ready for reviewers.
TRANSITION: Dissolve.

## SEGMENT 12 [summary]: Summary and what comes next
### Scene 57  ·  56:11 to 57:09  ·  58 sec  ·  ~140 words
VISUAL: [slide] A summary card with six lines: blueprint for a screen; three purposes; low, mid, high; five parts and the states; seven habits and six questions; task-based review.
MOTION: The lines build on "blueprint", "three fidelities", "states", "habits" and "review".
AVATAR: Full-screen presenter, steady and encouraging.
CAPTION NOTES: None.
NARRATION: Let us pull it together. A wireframe is an unstyled blueprint of one screen that shows structure, layout, navigation, content and interactive elements. It clarifies structure, generates design ideas, and lets you improve a design in cheap steps. Fidelity is how finished it looks. Low fidelity answers structure questions, mid answers wording and realistic-content questions, and high answers appearance and feel. So choose the lowest fidelity that answers the question you have. Every wireframe needs layout regions, navigation, content, interactive elements and annotations, and every screen needs its states, because alternate flows in your use cases become screens. A screen flow connects the screens like a state machine, and its screens should agree with the Booking states. Seven habits and six checklist questions turn critique from taste into method, and a task-based review turns feedback into changes you can redraw.
TRANSITION: Dissolve.

### Scene 58  ·  57:09 to 58:06  ·  58 sec  ·  ~139 words
VISUAL: [slide] Preview card for lecture thirteen A, "Physical architecture layer: server-based, client-based and client-server, cloud and IoT", with icons of a server, a laptop sharing a file store, a three-tier stack and a cloud, and badge reading "Lab six".
MOTION: The icons build on "server-based", "client-based", "client-server" and "cloud and IoT"; the badge appears on "Lab six".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Say "lecture thirteen A". Say "Internet of Things, or IoT".
NARRATION: Next time is lecture thirteen A, the physical architecture layer. We will compare server-based, client-based and client-server designs, including two-tier, three-tier and n-tier, and then look at cloud and Internet of Things architectures. Your wireframes already contain architecture questions. The check-in console needs a near real-time view of bookings, which is a statement about where the data lives and how fast it travels. Members will use the app on phones over Wi-Fi that was never built for a business-critical system. Keep your annotations, because we will read them for those hidden demands. Meanwhile, Lab six, the UI wireframe and form validator, is assigned this week, and its due date is on the week overview. Its screen-coverage check is the mechanical version of today's states table, so run it against your own Book a class wireframe. See you next time.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Wireframes", Week 12 Lecture B
- The blueprint analogy: "A wireframe is a blueprint for a screen"; three purposes: structural clarification, generating design ideas, iterative and incremental improvement
- The design process strip from 12A with the wireframe placed on it; the wireframe, mockup and prototype comparison table
- The fidelity ladder: low (boxes and labels), mid (real content, no styling), high (looks like the product), with the questions each can answer and the illustrative cost to change
- The five parts of a wireframe: layout regions, navigation, content, interactive elements, annotations; the Check in annotation text
- The four Book a class states: default, success, full class, not allowed on this plan, each with its Booking state
- The screen flow with guards: seats available, class full, next in line, before class start
- Seven best practices as short phrases and the six checklist questions, with the PBMS answers table
- Worked example steps one to eight, with the "Do I have a seat?" review finding and its fixed On waitlist text
- Two pause cards: the states of Book a class, and the polished mockup for the sponsor

## ASSETS NEEDED
- Export the three diagrams from the site: w12b-fidelity-ladder.svg, w12b-wireframe-anatomy.svg and w12b-screen-flow.svg
- Screen-record the fidelity-wireframes widget: the Compare tab switching fidelity and state with annotations on, and the Match the question tab answering two questions
- Build the running Pulse Fitness whiteboard: the blueprint-to-phone analogy, the low-fidelity Book a class sketch, the PBMS checklist table and the worked-example timeline
- Animated flows: the funnel dot travelling from class list to Confirmed, and the screen flow guards lighting one at a time
- B-roll or illustrations: a house blueprint, a front-desk tablet during a busy morning, a person squinting at a phone in sunlight, paper sketches taped to a whiteboard

## CHAPTER LIST
- 00:00 Cold open: The screen nobody could use
- 01:10 What you will be able to do
- 02:14 What a wireframe is and why you draw one
- 09:49 Low, mid and high fidelity
- 18:24 Anatomy of a wireframe and the states it must show
- 25:41 Pause and try: which states does the Book a class screen need?
- 29:16 Best practices
- 35:36 The wireframe checklist and how to review a wireframe
- 41:55 Pause and try: the polished mockup on Friday
- 45:23 Pulse Fitness worked example: design Book a class from sketch to review
- 53:23 Common mistakes
- 56:11 Summary and what comes next

