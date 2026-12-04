# Week 12 · Lecture A script: Human-computer interaction layer: interface principles, navigation, input and output

STATUS: deck-based
WORDS: 7987
RUNTIME: 58:35

## SEGMENT 1 [cold-open]: Nine minutes before the nine o'clock class
### Scene 1  ·  00:00 to 01:08  ·  68 sec  ·  ~164 words
VISUAL: [slide] Title card, then a sketch of a front-desk tablet showing a crowded roster of tiny grey columns, with a queue of gym bags beside it and a clock reading eight fifty-one.
MOTION: Title builds in on "Pulse Fitness"; the roster fills with columns on "ten columns"; the clock ticks forward on "nine o'clock".
AVATAR: Full-screen presenter for the first two sentences, then picture-in-picture bottom-right. Warm, a little wry.
CAPTION NOTES: Spell "Pulse Fitness" exactly. Say "lecture twelve A". Say "human-computer interaction, or HCI" on first use.
NARRATION: It is eight fifty-one on a Monday at the Uptown studio. The nine o'clock cycling class has a line of members at the front desk, and the associate on shift, a part-time student in her second week, is looking at the check-in screen. It has ten columns of small grey text. The Check in button is the same grey as everything else. Nothing on the page says which class this roster belongs to. She finds Marcus on the second try, taps Check in, and a message flashes up over the list for a second and vanishes. Did it work? She taps again. Nothing in the database is wrong, and nothing in the code is broken. Every class in the problem domain is doing its job. And yet the system is failing, because to her the screen is the system. This lecture is about the layer of the architecture that decides what she sees and what she can do, the human-computer interaction layer, or HCI.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:08 to 02:07  ·  59 sec  ·  ~142 words
VISUAL: [slide] Five objectives appear one at a time on a clean card, each with a small icon: a screen, a six-sided die, a loop, a signpost, a funnel.
MOTION: Each objective builds in on its number; the die turns on "six principles"; the funnel narrows on "validation".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Expand "HCI" once, here. Say "navigation, input and output" as three plain words.
NARRATION: By the end of this lecture you should be able to do five things. One, describe the HCI layer, tell a user interface from a system interface, and name the three mechanisms every graphical interface has, which are navigation, input and output. Two, apply the six principles of interface design to audit a Pulse Fitness screen, and justify each finding with evidence. Three, walk through the interface design process for one use case, from use scenario to prototype, and explain why evaluation sends you around the loop again. Four, specify navigation controls, input controls and output types for a screen. And five, pick the input validation check that catches a given bad entry, and say where in the layers it runs. We will test all five with the interactive audit tool on the page, and in two pause-and-try moments along the way.
TRANSITION: Cut.

## SEGMENT 3 [content]: The interface is the system
### Scene 3  ·  02:07 to 03:12  ·  65 sec  ·  ~158 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard begins. On the left, a stack of three boxes labelled "Screens", "Business rules", "Storage", with a magnifying glass over the top box only. A stick figure of an associate stands in front.
MOTION: The stack builds from the bottom on "storage", "business rules" and "screens"; the magnifier slides over the top box on "all she ever sees".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "user interface" slowly. Spell "Pulse Fitness".
NARRATION: Let me start with a claim that sounds like an exaggeration and is not. Seen from where the user sits, the user interface is the system. Think about what the associate at Uptown actually knows about Pulse Fitness software. She has never seen the Booking class. She has never run a query. She does not know there is a state machine with seven states. What she knows is a set of screens, the menus she moves between them with, the forms she types into, and the confirmations and reports that come back. If those are confusing, the system is confusing, no matter how elegant the model underneath. So the user interface is everything the user touches or reads. Displays, screens, navigation, forms that capture data, and the reports the system produces, whether they show up on a screen, on paper, or in some other medium. Designing it is a critical part of development, not decoration at the end.
TRANSITION: Dissolve.

### Scene 4  ·  03:12 to 04:19  ·  67 sec  ·  ~163 words
VISUAL: [side-by-side] Two columns. Left, "User interface": a person icon facing a screen. Right, "System interface": two boxes, "PBMS" and "Payment gateway", joined by a double arrow.
MOTION: The left column draws on "faces people"; the right column draws on "another system"; a label slides under the right column on "payment gateway".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Pulse Booking and Membership System, or PBMS" on first use. Say "human-computer interaction layer" in full once.
NARRATION: Interface design in the broad sense means deciding how a system exchanges information with the outside world. The outside world has two kinds of residents. One is people, and for them we design a user interface. The other is other systems, and for them we design a system interface. In the Pulse Booking and Membership System, or PBMS, the check-in screen is a user interface. The link to the payment gateway, which Pulse keeps rather than rebuilds, is a system interface. This lecture is about the first kind. In the layered architecture you met in Week eight, the classes that make up the user interface live in the human-computer interaction layer. That layer fixes how people work with the system, and which kinds of input it takes and output it gives. It is also designed late in the order of work. We shape the problem domain and the data layer first, because the screens have to show and collect what those layers hold.
TRANSITION: Dissolve.

### Scene 5  ·  04:19 to 05:22  ·  62 sec  ·  ~151 words
VISUAL: [side-by-side] Left, a terminal window with a typed command "book cycling uptown six pm". Right, a tablet showing the Classes screen with a Book button.
MOTION: The terminal types out its command on "type a command"; the tablet's Book button highlights on "see the options".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "command-line interface, or CLI" and "graphical user interface, or GUI" on first use.
NARRATION: Interfaces come in two broad styles. A command-line interface, or CLI, is what you get in a Linux shell. You recall a command and type it. For an expert who knows the commands, that is wonderfully fast. For everyone else it is a locked door. A graphical user interface, or GUI, uses windows, menus, icons and buttons, so the options are in front of you and you choose instead of remembering. Almost every Pulse stakeholder will meet a GUI. Members book on a phone. Associates check people in on a tablet or a kiosk, and the case packet budgets money for exactly that front-desk hardware. Managers read cross-studio reports on a laptop. Nobody at Pulse should have to memorize a command to do their job, and the front desk in particular turns over often, so the screen has to teach itself. That is why this course concentrates on the graphical style.
TRANSITION: Dissolve.

### Scene 6  ·  05:22 to 06:27  ·  65 sec  ·  ~157 words
VISUAL: [diagram-build] The figure w12a-hci-layer.svg builds: the actor, then the three boxes inside the HCI boundary, then solid arrows, then the two dashed dependency arrows to the problem domain box.
MOTION: The three boxes appear in order on "navigation", "input" and "output"; the solid arrows draw on "commands", "data" and "information"; the dashed arrows draw on "depends on".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "problem domain layer". Say "layer leak" slowly.
NARRATION: Every graphical interface does three jobs. Navigation is how the user tells the system what to do. Menus, tabs and buttons are navigation. Input is how the system captures information. A form with fields is input. Output is how the system gives information back, to people and to other systems. Screens, reports and web pages are output. Some slides call these three steps. They are not a sequence. They run side by side, and one screen usually does all three at once. The tab bar navigates, the booking form takes input, and the confirmation line is output. Look at the figure. The associate sends commands and data in, and gets information out. Notice the dashed arrows. The HCI layer depends on the problem domain, so a screen can ask a Booking to confirm itself. A Booking never builds a screen message. Back in Week eight we called that a layer leak, and we will not allow it.
TRANSITION: Dissolve.

### Scene 7  ·  06:27 to 06:47  ·  20 sec  ·  ~49 words
VISUAL: [slide] Three-line recap card: "The interface is the system. User interface faces people, system interface faces systems. Three mechanisms: navigation, input, output."
MOTION: Lines build on "the interface", "faces people" and "three mechanisms".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. To users, the interface is the system. A user interface faces people and a system interface faces other systems. The HCI layer holds the user interface, and every graphical interface has three mechanisms side by side: navigation, input and output, all depending on the problem domain beneath them.
TRANSITION: Dissolve.

## SEGMENT 4 [content]: Principles for the screen: layout, content awareness and aesthetics
### Scene 8  ·  06:47 to 07:52  ·  65 sec  ·  ~157 words
VISUAL: [diagram-build] The figure w12a-screen-areas.svg appears with only the frame drawn, then the three areas fill in, then the six numbered markers drop onto the left edge one by one.
MOTION: The three areas fill in on "navigation", "work" and "status"; the markers drop on "six principles"; marker one pulses on "layout".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "six principles" clearly. Spell "aesthetics".
NARRATION: Interface design is partly an art. The goal is an interface that is pleasing, simple, and intuitive to move through. Art is hard to grade, so designers have turned that goal into six principles that act like questions you can ask of any screen. Layout. Content awareness. Aesthetics. Then the user's experience. Then consistency. And finally minimal user effort. On the figure, each principle has a numbered marker where you can judge it on one Pulse Fitness screen, the member's Classes screen. The first three principles are mostly about what is on the page, so we take them first. The last three are about the person using the page, and they come next. As we go, hold one idea. A principle is not a rule that tells you what to draw. It is a question that tells you what to check. That is what turns a complaint like it feels clunky into a finding someone can fix.
TRANSITION: Dissolve.

### Scene 9  ·  07:52 to 08:56  ·  64 sec  ·  ~155 words
VISUAL: [diagram-build] Zoom on the figure's three areas, then a second mini-screen where the confirmation jumps from bottom to top between two screens, with a red mark.
MOTION: The top band lights on "top"; the bottom band lights on "bottom"; the red mark draws on "hunt".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "navigation area", "work area" and "status area".
NARRATION: Principle one is layout. Layout is how a screen, form or report is divided into areas, with each area having a consistent job. Most personal-computer software uses three bands. Along the top is the navigation area, where the user issues commands to get around. Along the bottom is the status area, which reports what the user is doing or what just happened. The large band in the middle is the work area, which shows reports and forms for data entry. What matters is stability. Suppose an associate learns that confirmations appear along the bottom. That has to be true on every screen. If the cancel screen puts its confirmation at the top, she has to hunt, every time, and each hunt costs seconds she does not have at eight fifty-one. On our figure, tabs on top, class cards in the middle, and the line Booked, Cycling, six p m, Uptown, Status Confirmed, at the bottom.
TRANSITION: Dissolve.

### Scene 10  ·  08:56 to 09:58  ·  61 sec  ·  ~148 words
VISUAL: [side-by-side] Two headings over the same roster: left "Roster", right "Cycling, six p m, Uptown". Below each, a small status chip "Confirmed" drawn plain on the left and as a green pill on the right.
MOTION: The left heading dims on "Roster"; the right heading brightens on "names the class"; the green pill pops on "carries the answer".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "content awareness" slowly.
NARRATION: Principle two is content awareness. It is how well an interface lets users take in what it holds without having to work for it. It applies at three scales. The whole screen. The areas inside a form or report. And the fields inside each area. Start with the whole screen. Users should always know where they are and what they are looking at. A heading that says only Roster fails that test. A heading that says Cycling, six p m, Uptown passes it, and it matters most for an associate who covers two studios. Now the field scale. A status such as Confirmed or Waitlisted is the answer to the question the user came with, so it should look different from a plain label. Notice what is happening here. Content awareness is not about adding more information. It is about making the right information easy to take in.
TRANSITION: Dissolve.

### Scene 11  ·  09:58 to 11:01  ·  63 sec  ·  ~153 words
VISUAL: [side-by-side] Left, a crowded Pulse roster with ten tiny columns edge to edge. Right, the same roster with name, status and one action per row, and white space between rows.
MOTION: The left side jitters on "crowded"; the right side settles on "white space"; a trade-off seesaw icon tips on "space and aesthetics".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "aesthetics" as "ess-THET-ix".
NARRATION: Principle three is aesthetics. It asks for screens that are pleasing to the eye. A screen need not be a work of art, but it must work well and feel inviting. In most cases, less is more. A simple, minimalist design beats a crowded one, and white space is a tool, not waste. Colour deserves the same care. Colour that decorates but carries no meaning competes with the colour that does carry meaning, such as the green on Confirmed. Now the real tension. Space against aesthetics. Pulse would love the check-in roster to show every field about every member, and every extra column takes room from the ones the associate actually needs. Compare the two rosters. The crowded one has more data. The calm one lets the eye find the name and the action in a glance. The design question is never what can we fit. It is what must be found fast.
TRANSITION: Dissolve.

### Scene 12  ·  11:01 to 12:02  ·  61 sec  ·  ~148 words
VISUAL: [slide] Two cards. Card one: "Rules of thumb: about half the space free; no tiny type." Card two: "Test: can a real user find the name and the action at a glance?" A phone held in a gym lobby.
MOTION: Card one stamps "a prompt, not a law" on "rules of thumb"; card two slides in on "real users".
AVATAR: Picture-in-picture bottom-right, a slight eyebrow raise.
CAPTION NOTES: Say "rule of thumb" and "see the course textbook".
NARRATION: Textbooks and slides offer rules of thumb for aesthetics. One says keep information to roughly half the available space. Another says do not shrink type below a small minimum. These are useful, and I want you to treat them as prompts to test, not as laws. The type size that counted as acceptable in older guidance can be hard to read on a phone in a bright gym lobby. The half-the-space rule depends on what the screen is for. A cockpit and a kiosk are different animals. For the exact wording, see the course textbook. The reliable test is simple. Put the screen in front of a real user in realistic conditions and ask whether they can find the member's name and the next action at a glance. That is also a good habit for the whole lecture. Principles give you the questions. Users give you the answers.
TRANSITION: Dissolve.

### Scene 13  ·  12:02 to 12:25  ·  23 sec  ·  ~56 words
VISUAL: [slide] Three-line recap card: "Layout: stable areas. Content awareness: know where you are and what you see. Aesthetics: functional, inviting, less is more."
MOTION: Lines build on "stable", "content awareness" and "less is more".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Layout gives each screen area a stable job: navigation on top, work in the middle, status at the bottom. Content awareness tells users where they are and what they are looking at. Aesthetics asks for functional, inviting design, where less is usually more, and the rules of thumb are prompts you test with real users.
TRANSITION: Dissolve.

## SEGMENT 5 [content]: Principles for the experience: user experience, consistency and minimal effort
### Scene 14  ·  12:25 to 13:29  ·  63 sec  ·  ~153 words
VISUAL: [side-by-side] Left, a beginner at a tablet with a step-by-step wizard of five screens. Right, an expert with a search box and a keyboard, one step.
MOTION: Left steps tick on "novice"; right steps tick on "expert"; both meet at a "both" banner on "serve both".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "ease of learning" and "ease of use" as separate phrases.
NARRATION: Principle four is user experience, and the principle begins with a plain fact. Users are not all the same. A novice cares most about ease of learning, which is how fast the system can be picked up. An expert cares most about ease of use, which is how fast work gets done once the system is familiar. Often those lead to the same design choices. Clear labels, sensible grouping. Sometimes they pull apart. A step-by-step wizard is a gift to a new associate in her second week, and a torture for the same person six months later, checking in a hundred and eighty members a day. The answer is not to pick a side. It is to serve both. Labelled controls for the novice. Shortcuts for the expert, like typing the first letters of a name to jump straight to the member. Good user experience design makes learning and using complement each other.
TRANSITION: Dissolve.

### Scene 15  ·  13:29 to 14:33  ·  64 sec  ·  ~155 words
VISUAL: [slide] Three rows appear: "Navigation controls", "Terminology", "Forms and reports", each with a Pulse example: "Primary action at the right", "Check in, always", "Same error style".
MOTION: Rows build on "navigation controls", "terminology" and "forms and reports"; a padlock closes on "predict".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "terminology" clearly.
NARRATION: Principle five is consistency. If I had to pick one principle as the most important for making a system simple, this is the one I would nominate, since it lets users predict an action's result before they take it. A user who can predict does not have to read, does not have to ask, and does not hesitate. Consistency works at several levels. In navigation controls, the same kind of control does the same kind of job everywhere, and the primary action sits in the same place. In terminology, one name means one thing. In forms and reports, labels, required markers and error messages follow the same patterns. Here is a test you can run on any screen. Pick any action and follow its name through every screen, message and report. At Pulse, if it is Check in on the roster, it should not be Arrive on the confirmation or Mark present on the report.
TRANSITION: Dissolve.

### Scene 16  ·  14:33 to 15:32  ·  59 sec  ·  ~143 words
VISUAL: [diagram-build] The seven Booking state names appear as chips: Requested, Confirmed, Waitlisted, CheckedIn, Completed, Cancelled, NoShow. A member screen, a front-desk console and a manager dashboard each pull the same chips.
MOTION: The chips appear one by one on "seven states"; three screens fly in on "member", "front desk" and "manager"; one chip wobbles with a cross on "invents".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say each state name distinctly. "CheckedIn" is said as "checked in".
NARRATION: Consistency has a concrete anchor in Pulse, because we already built a shared vocabulary. The Booking state machine has seven states. Requested, Confirmed, Waitlisted, CheckedIn, Completed, Cancelled, and NoShow. Those words belong to the whole system. The member's screen, the front-desk console, and the manager's dashboard should all use them, so that Confirmed means the same thing to a member and to the associate. A screen that invents its own status word, say Reserved or Booked in because it sounds friendlier, has quietly disagreed with the model. That makes training harder, support calls longer, and tests less meaningful. This is also where the next topic comes from. In the design process there is a step called interface standards, where we write these choices down, so consistency becomes something we can check instead of something we hope for. We will get to it shortly.
TRANSITION: Dissolve.

### Scene 17  ·  15:32 to 16:34  ·  62 sec  ·  ~150 words
VISUAL: [chart] A simple bar chart: "Five screens per check-in" versus "One screen per check-in" across one weekday's check-ins at one studio, with a time-saved callout.
MOTION: The tall bar grows on "five steps"; the short bar grows on "one step"; the callout counts up on "nine minutes".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "three-click rule" as "three, click, rule". Say "one hundred eighty" as the number.
NARRATION: Principle six is minimal user effort. It says to keep the work of a task small, using as few clicks and key presses as possible to move around the system. Designers often quote the three-click rule. A user should reach any function in no more than three clicks, taps or keystrokes. Let me show why volume matters more than the rule. The case packet says a studio does around one hundred eighty check-ins on a weekday. Suppose a clumsier design costs each check-in three extra seconds. Three seconds times one hundred eighty is five hundred forty seconds, which is nine minutes of an associate's day, plus the queue that builds in front of the desk. That is the point. Effort is not measured per click. It is measured per click times how often the task happens. The more often a task repeats, the harder you should fight for fewer steps.
TRANSITION: Dissolve.

### Scene 18  ·  16:34 to 17:34  ·  60 sec  ·  ~146 words
VISUAL: [screen-recording] The ui-audit widget, first tab. The presenter files three of the nine pieces of evidence, then clicks Check my audit, then Show the redesign.
MOTION: The dropdown opens on "file the evidence"; the card turns green on "right"; the screen swaps to the redesign on "Show the redesign".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Say "ui-audit" as "U I audit". Say the widget name once.
NARRATION: Two cautions about the three-click rule. First, it is a heuristic, not a law. Usability studies have not shown that click count alone predicts success. What matters is whether each step is obvious and whether users stay confident. A short path of confusing steps loses to a slightly longer path where every step is clear. Second, it bends where mistakes are costly. Cancelling a booking may deserve a deliberate extra confirmation, and that is a design decision, not a violation. Now it is your turn. On the page there is an audit tool. Its first tab shows a draft Pulse check-in screen and nine pieces of evidence. File each piece under the principle it belongs to, check your audit, then switch on the redesign. One piece of evidence is good design and belongs under Not a problem. Finding what is right is part of an audit.
TRANSITION: Dissolve.

### Scene 19  ·  17:34 to 17:55  ·  20 sec  ·  ~49 words
VISUAL: [slide] Three-line recap card: "User experience: novices learn, experts use. Consistency: predict before you act. Minimal effort: effort times frequency."
MOTION: Lines build on "novices", "predict" and "frequency".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. User experience serves novices who need to learn and experts who need speed. Consistency lets users predict, so names, positions and patterns must not drift. Minimal user effort is about effort times frequency, and the three-click rule is a heuristic that bends where a mistake would be costly.
TRANSITION: Dissolve.

## SEGMENT 6 [pause]: Pause and try: which principle is that?
### Scene 20  ·  17:55 to 19:50  ·  116 sec  ·  ~62 words  ·  includes 90 sec silent pause
VISUAL: [pause-card] A card listing four complaints about Pulse screens: A, the confirmation message sits at the top on one screen and the bottom on another; B, the check-in heading says only "Roster"; C, reaching the roster takes five screens; D, one screen says Check in and another says Arrive. A countdown ring.
MOTION: The four complaints appear one at a time on "A", "B", "C" and "D"; the ring fills across the pause on "ninety seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Say each complaint letter clearly.
NARRATION: Pause the video and try this. Four complaints about Pulse screens. A, the confirmation message sits at the top on one screen and at the bottom on another. B, the check-in heading says only Roster. C, reaching the roster takes five screens. D, one screen says Check in and another says Arrive. Name the principle each complaint breaks. You have ninety seconds.
PAUSE: 90
QUESTION: Four complaints about Pulse screens. A: the confirmation message is at the top on one screen and at the bottom on another. B: the check-in heading says only "Roster". C: reaching the roster takes five screens. D: one screen says "Check in" and another says "Arrive". Which of the six principles does each complaint break?
REVEAL: A is layout, because the status area moved. B is content awareness, because the heading does not say which class or studio. C is minimal user effort, because five screens is too much for a task done about 180 times a day. D is consistency, because one action has two names.
TRANSITION: Dissolve.

### Scene 21  ·  19:50 to 20:49  ·  59 sec  ·  ~143 words
VISUAL: [side-by-side] The four complaints on the left, each joined by a line to its principle on the right: layout, content awareness, minimal user effort, consistency.
MOTION: Each line draws on "A", "B", "C" and "D"; a spotlight on the "Roster" heading on "which class".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say each letter distinctly.
NARRATION: Here is how that comes apart. A is layout. The status area, which should be in the same place every time, moved. B is content awareness. A heading that says only Roster does not tell an associate which class or which studio she is looking at, and that is exactly the kind of orientation the principle is about. C is minimal user effort. Five screens is a lot for something done about one hundred eighty times a day, and notice that the argument is about frequency, not about the number alone. D is consistency, because one action carries two names. You may have wondered about B and aesthetics, or about A and consistency. Complaints often touch two principles. The skill is to name the main one and be ready to say why. When you can, you have turned a feeling into a finding.
TRANSITION: Cut.

## SEGMENT 7 [content]: The interface design process
### Scene 22  ·  20:49 to 21:46  ·  57 sec  ·  ~137 words
VISUAL: [diagram-build] The figure w12a-design-process.svg builds: the bracket above, then the five boxes left to right, then the dashed loop.
MOTION: The bracket draws on "driven by use cases"; the boxes appear on "scenario", "structure", "standards", "prototype" and "evaluation"; the dashed loop draws on "again".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "use-case driven". Say "evaluation" as the fifth box.
NARRATION: So far we have judged finished screens. Now the other half of the job, how you get a good screen in the first place. Designing an interface is driven by use cases, and it proceeds in small, repeated passes. The use-case diagram tells you what users need to do. The activity diagram tells you in what order. The sequence diagram tells you what the system must show and accept at each step. From those, a common-sense process has four steps, followed by an evaluation that sends you around again. Use scenarios. Navigation structure. Interface standards. Interface prototype. Then evaluation. Look at the figure. The dashed arrow from evaluation back to the start is not decoration. It is the most important arrow in the picture, because nobody gets the first three steps fully right on the first pass.
TRANSITION: Dissolve.

### Scene 23  ·  21:46 to 22:47  ·  61 sec  ·  ~147 words
VISUAL: [whiteboard] On the running whiteboard, the four main-flow steps of Check In at Front Desk are written as a numbered list: pick the member, verify the booking, mark CheckedIn, show confirmation. A side note: "alternate: no booking today; membership frozen".
MOTION: The four steps write in on "picks the member", "verifies", "marks it" and "shows a confirmation"; the side note appears on "alternate".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "use case six, Check In at Front Desk". Say "use scenario" clearly.
NARRATION: Step one is use-scenario development. A use scenario lays out the steps a user takes to get some part of their work done. It is a single path through an essential use case. Take use case six, Check In at Front Desk. The main-flow scenario reads like this. The associate picks the member from today's class roster. The system verifies the booking is Confirmed and the class has not started. The system marks the booking checked in. The system shows a confirmation. That is a scenario, and notice what it does for us. It tells us the screen needs a roster, a way to pick a member, an action, and a confirmation. It does not yet say where anything goes. The alternate flows give us more scenarios. A member with no booking today is offered a walk-in booking, and a member whose membership is frozen is blocked.
TRANSITION: Dissolve.

### Scene 24  ·  22:47 to 23:49  ·  62 sec  ·  ~149 words
VISUAL: [diagram-build] A small navigation sketch: five boxes in a chain "Studio, Day, Class, Member, Confirm" collapsing into a single box "Today's roster" with a "Walk-ins" tab beside it.
MOTION: The five boxes appear on "five screens"; they collapse into one on "one screen"; the Walk-ins tab slides in on "one tab away".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "navigation structure". Say "F R zero four" for the requirement.
NARRATION: Step two is navigation structure design. The navigation structure names the main building blocks of the interface and shows how they combine to deliver the functions users need. For Pulse, it answers three questions. Which screens exist. Which of them are top-level destinations. And how many taps each important task takes. Here is what a scenario can do to a structure. The draft design walked associates through Studio, Day, Class, Member and Confirm, five screens, because that is how the database was organized. The scenario says otherwise. The associate already is at a studio, at a time, with a class about to start. So the console can open on today's roster for the current class, with the walk-in flow one tab away. That serves requirement F R zero four, a real-time authoritative booking list at the front desk, and it removes four screens from a task done all day.
TRANSITION: Dissolve.

### Scene 25  ·  23:49 to 24:50  ·  61 sec  ·  ~148 words
VISUAL: [side-by-side] Left, a "standards sheet" card listing: template, primary action position, button words, colour meaning, status words. Right, three different screens all following it.
MOTION: Standards list writes in on "template", "primary action" and "status words"; three screens fade in on "same sheet".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "interface standards".
NARRATION: Step three is interface standards. Interface standards are the design elements that recur on many screens, forms and reports. Think of them as the sheet a team agrees on before anyone draws a screen. The screen template, meaning navigation on top, work area, status at the bottom. The place of the primary action, say always at the right of the row. The wording of buttons, so that it is Check in everywhere. The colours that mean good, warning and bad. The status words, taken straight from the Booking state machine. Standards are what turn consistency from a hope into a checklist. When a new screen is drawn, anyone can hold it against the sheet and say yes or no. And because Pulse has a part-time front desk with high turnover, every screen that follows the sheet is one less thing a new hire has to learn from scratch.
TRANSITION: Dissolve.

### Scene 26  ·  24:50 to 25:53  ·  63 sec  ·  ~152 words
VISUAL: [flow-animation] A paper wireframe of the roster slides toward two associates; speech bubbles come back, "where is the studio?", "I mistyped"; the arrow loops back to step one.
MOTION: The wireframe slides across on "prototype"; the bubbles pop on "struggle with"; the loop arrow draws on "next pass".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "interface prototype". Say "lecture twelve B".
NARRATION: Step four is the interface prototype. A prototype is a mock-up or simulation of a screen, form or report. The usual techniques are wireframes and storyboards, and the tools range from pencil and paper to development environments. A prototype is cheap enough to throw away, and that is the whole point. Then comes evaluation. You put the prototype in front of real users, in a walkthrough or a test, and watch what they struggle with. Their struggles feed the next pass. Maybe the scenario missed an alternate flow, like the frozen membership. That changes the navigation structure and the standards too. Some sources list four steps and treat the loop as part of the process, and the textbook names evaluation as a step of its own. Either way, you do not finish by drawing. In the next lecture, twelve B, we will look at how wireframes make steps two to four visible.
TRANSITION: Dissolve.

### Scene 27  ·  25:53 to 26:11  ·  18 sec  ·  ~43 words
VISUAL: [slide] Three-line recap card: "Start from use scenarios. Then structure, standards, prototype. Evaluate, and loop."
MOTION: Lines build on "use scenarios", "standards" and "loop".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Interface design is driven by use cases and runs in repeated passes. Write the use scenario, design the navigation structure, fix the interface standards, build a prototype, and evaluate it with users. What evaluation finds sends you back to any earlier step.
TRANSITION: Dissolve.

## SEGMENT 8 [content]: Navigation design
### Scene 28  ·  26:11 to 27:13  ·  62 sec  ·  ~150 words
VISUAL: [slide] A signpost with three arms: "Prevent mistakes", "Simplify recovery", "Consistent grammar order". Below, a Pulse Join waitlist button replacing a Book button on a full class.
MOTION: The three arms swing in on "three principles"; the button swaps on "full class".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "navigation design" slowly. Say "Join waitlist" as two words.
NARRATION: Navigation design is about letting users enter commands to move through the system and perform actions, so they can enter and review the information it holds. There are three basic principles, and the first one is prevent mistakes. The best error message is the one that never needs to be shown. If an action cannot succeed, turn it off, or better, replace it with the action that can. Take a full class. The tempting design keeps a Book button, lets the member tap it, and then shows an error. The better design shows Join waitlist instead of Book, because the state machine says a requested booking in a full class goes to Waitlisted. The only tap available is the one that works. The same idea shows up on the front desk. For a member with a frozen membership, Check in stays turned off, and a line beside it says why.
TRANSITION: Dissolve.

### Scene 29  ·  27:13 to 28:10  ·  58 sec  ·  ~139 words
VISUAL: [flow-animation] A booking row with a Cancel button. In design A the row vanishes immediately. In design B a dialog asks "Cancel this booking?" and, after, an Undo bar offers a reversal.
MOTION: The row vanishes on "at once"; the dialog appears on "ask once"; the Undo bar slides up on "reversible".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "simplify recovery from mistakes". Say "Cancel" as the button label.
NARRATION: The second principle is simplify recovery from mistakes. Prevention will not catch everything, so make errors cheap to fix. There are three tools. A confirmation before a destructive action. An undo afterwards. And a clear way back out of anywhere. Picture two designs for cancelling a booking. In the first, the member taps Cancel and the booking disappears at once. If that was a thumb slip, the spot may already belong to someone on the waitlist. In the second, the app asks once, Cancel this booking, and afterwards offers a brief Undo. The second costs one extra tap, and it is worth it. Now the same idea at the front desk. A check-in done by accident should be reversible, because the associate is working fast, and fast hands slip. Good navigation assumes mistakes will happen and plans for them.
TRANSITION: Dissolve.

### Scene 30  ·  28:10 to 29:11  ·  60 sec  ·  ~146 words
VISUAL: [side-by-side] Left, "Action then object": "Cancel", then pick the booking. Right, "Object then action": pick the booking, then "Cancel". A third panel shows both mixed in one app with a red cross.
MOTION: Left panel draws on "verb first"; right panel on "thing first"; the red cross on "mixing them".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "grammar order" clearly.
NARRATION: The third principle is to use a consistent grammar order. Commands have a grammar. In action-object order, the user chooses the verb first. Cancel, and then which booking. In object-action order, the user chooses the thing first. This booking, and then what to do with it. Either order works. Many mobile apps prefer the second, because you can see the object while you choose. Many older desktop programs used the first. What does not work is mixing them. If members choose a booking and then tap Cancel on one screen, but tap Cancel and then choose a booking on another, they cannot predict the sequence, and you have broken consistency at the level of grammar. So choose one order for the whole system, and write it into the interface standards. Notice how often our principles lean on each other. Standards serve consistency, and consistency serves navigation.
TRANSITION: Dissolve.

### Scene 31  ·  29:11 to 30:08  ·  58 sec  ·  ~139 words
VISUAL: [slide] Three columns: "Language", "Menus", "Messages". Under Menus: a member app tab bar, a drop-down, a toolbar. Under Language: a typed command. Under Messages: five small speech bubbles.
MOTION: Columns build on "language", "menus" and "messages"; the tab bar highlights on "four tabs".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "see the course textbook" for menu types.
NARRATION: Navigation controls come in three families. Language means the user types or speaks commands. That is the command-line style. It is rare in Pulse's staff and member screens, but a manager who writes a custom report filter is using a bit of language. Menus mean the user chooses from a visible list. Common forms are menu bars, drop-down lists, pop-up menus, tabs, toolbars, and image maps. For guidance on how long and how deep a menu may be, see the course textbook. The member app's four tabs are a menu. Messages are the third family, and people forget they belong to navigation at all. Messages are the system's side of the conversation. They tell the user what happened, what is happening and what to do next, and they guide the next navigation step as much as any menu does.
TRANSITION: Dissolve.

### Scene 32  ·  30:08 to 31:06  ·  58 sec  ·  ~141 words
VISUAL: [side-by-side] Five speech bubbles from the Pulse member app, labelled "Error", "Confirmation", "Acknowledgment", "Delay", "Help", each with a short sample text.
MOTION: Bubbles pop in on "error", "confirmation", "acknowledgment", "delay" and "help".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say each message type distinctly.
NARRATION: Five kinds of message are worth naming. An error message says what went wrong and how to fix it. This class has already started, pick another time. A confirmation message asks the user to approve a risky action before it runs, as in Cancel this booking. An acknowledgment message says the action was received. Booked, Cycling, six p m, Status Confirmed, at the bottom of our figure is an acknowledgment. A delay message says the system is working. Checking capacity, one moment. And a help message explains what the user can do next. Here is a pattern to remember. Good errors say what happened, why, and what to do. Bad errors say invalid input. If you remember only one thing about messages, it is that they are part of the interface, so they follow the same wording rules as everything else.
TRANSITION: Dissolve.

### Scene 33  ·  31:06 to 32:10  ·  64 sec  ·  ~154 words
VISUAL: [diagram-build] The figure w12a-nav-structure.svg builds: Home, the four tabs, the second-level boxes, then the cancel chain with the shaded confirmation.
MOTION: The tree grows on "Home" and "four tabs"; the main path lights on "two taps"; the confirmation box pulses on "on purpose".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "tap" not "click". Note that the figure is illustrative.
NARRATION: Let us apply this to a structure. Here is an illustrative navigation structure for the Pulse member app. From Home, four tabs. Classes, My bookings, Membership and Profile. Booking a class takes two taps from Home. One to open Classes, and one on the Book button of a class card. Cancelling takes four. My bookings, the booking, Cancel, and then Are you sure. That fourth tap is deliberate. It bends the three-click rule, and it earns the bend, because members worry about losing bookings, and a slip is expensive. Notice that this is a trade, not a mistake. The structure lets you count taps, and counting is what makes the discussion about evidence instead of taste. One small warning about the source slides. On the input and output slides the same heading, types of navigation controls, was repeated by mistake. Input controls and output types are separate lists, and we turn to those next.
TRANSITION: Dissolve.

### Scene 34  ·  32:10 to 32:27  ·  17 sec  ·  ~40 words
VISUAL: [slide] Three-line recap card: "Prevent mistakes. Simplify recovery. One grammar order. Controls: language, menus, messages."
MOTION: Lines build on "prevent", "recovery" and "messages".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Navigation design follows three principles: prevent mistakes, simplify recovery from the ones that happen, and use a consistent grammar order. Controls come as language, menus and messages, and messages come in five kinds: error, confirmation, acknowledgment, delay and help.
TRANSITION: Dissolve.

## SEGMENT 9 [content]: Input design and validation
### Scene 35  ·  32:27 to 33:27  ·  60 sec  ·  ~146 words
VISUAL: [side-by-side] Left, "Online": an associate taps Check in and gets a result. Right, "Batch": a stack of attendance sheets feeding an overnight job.
MOTION: Left side flashes a tick on "answer now"; right side stacks sheets on "collected and processed together".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "structured" and "unstructured". Say "online" and "batch".
NARRATION: Input design is about getting data into the system. Input can be structured, like item numbers, quantities and costs, or unstructured, like a comment box. Three basic principles guide it. The first is online versus batch. Online input is processed as it is entered, so the user sees the result and can fix mistakes right then. Batch input is collected and processed together later. At Pulse, check-in has to be online. The associate needs an answer while the member is standing in front of her. An overnight import of attendance counts for a report could be batch, because nobody is waiting. The question to ask is always who is waiting and what happens if they get the answer tomorrow instead of now. Where the answer is that someone is waiting, choose online input, because it also lets validation catch mistakes while they are easy to fix.
TRANSITION: Dissolve.

### Scene 36  ·  33:27 to 34:28  ·  60 sec  ·  ~146 words
VISUAL: [flow-animation] A lookup of Priya on the roster, then a walk-in form that already shows her name and email filled, versus one that asks for them again. Keystroke counter beside each.
MOTION: The form pre-fills on "capture at the source"; the counter on the other form ticks up on "type it again"; a search box matches "Pri" on "partial name".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "capture data at the source".
NARRATION: The second principle is capture data at the source. Collect data where it originates, once, with as few hands in between as possible. The associate has just looked up Priya on the roster. If the walk-in form now asks her to type Priya's name and email again, we have made her do work the system already did, and we have invited typing mistakes. Better to pass the member into the form. The third principle is minimize keystrokes. Each key press is effort and a chance for error. Prefer selecting to typing. Offer sensible defaults. Let a partial name find a member, so that typing P, R, I is enough. Notice that both principles are minimal user effort again, applied to forms. That is a handy habit. When a principle seems new, ask which of the six it is serving. Usually it is one you already know.
TRANSITION: Dissolve.

### Scene 37  ·  34:28 to 35:27  ·  59 sec  ·  ~143 words
VISUAL: [slide] A control gallery: a text box, a number box, a check box, radio buttons, a list box, a drop-down of four studios, a slider. A caption: "The right control makes the wrong entry impossible."
MOTION: Controls pop in on "text box", "number box" and "selection boxes"; the drop-down opens on "four studios".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "selection box" as a family name.
NARRATION: Now the controls themselves. The basic input controls are text boxes for free text, number boxes for quantities, and selection boxes for choosing from a fixed set. Selection boxes include check boxes, radio buttons, list boxes, drop-down lists, and sliders. There is a rule of thumb that is worth more than any list. Choose the control that makes the wrong entry impossible. Pulse has four studios, Riverside, Uptown, Harbor and Eastgate. A drop-down of those four cannot receive a misspelled studio. A text box can, and someone will type Uptwon. Likewise a calendar picker cannot receive the thirty-first of February, and a free text date box can. Every time you replace typing with selecting, you delete a whole family of errors before any validation has to run. Validation is the net underneath. Good control choice means the net rarely has to catch anything.
TRANSITION: Dissolve.

### Scene 38  ·  35:27 to 36:30  ·  64 sec  ·  ~154 words
VISUAL: [diagram-build] A five-row table builds: Completeness, Format, Range, Consistency, Database compatibility, each with its question and a Pulse example on the walk-in form.
MOTION: Rows appear on "completeness", "format", "range", "consistency" and "database"; the example column fills on "for example".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "input validation". Say that member IDs and the two-seat limit are illustrative assumptions.
NARRATION: Even good controls cannot stop every bad value, so input is checked at the point of entry. Five kinds of input validation are on the standard list. Completeness asks whether every required field has a value. A class left blank fails it. Format asks whether the value has the right shape. In our exercise a member ID is the letters P F followed by four digits, so one zero zero one P F fails. Range asks whether a value is inside allowed limits. Five seats fails when the limit is two. Consistency asks whether fields agree with each other. Two seats and no guest name disagree. Database compatibility asks whether stored data agrees. The member does not exist, the membership is frozen, or the member already has a booking for that class. I should say that the ID shape and the limit of two seats are illustrative assumptions, not rules from the case packet.
TRANSITION: Dissolve.

### Scene 39  ·  36:30 to 37:34  ·  64 sec  ·  ~154 words
VISUAL: [diagram-build] The figure w12a-validation-order.svg builds: five boxes left to right with arrows, then the bracket under four and the bracket under the fifth, then the bottom notes.
MOTION: The boxes appear in order on "cheapest first"; the first bracket draws on "on the screen"; the second bracket draws on "needs the data layer".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "domain layer repeats every check".
NARRATION: Order matters, and the figure shows why. The cheap checks run first, and the order is not arbitrary, because a later check depends on an earlier one. You cannot ask whether a member ID exists until you know it has the right shape. The first four checks need nothing but the form, so they run instantly on the screen, with no network. The fifth needs stored data, so it needs the data layer. Two more points. First, a failure at any step shows a message beside the field and sends nothing. Second, the screen is only a convenience. A person or a program can bypass it, so the domain layer repeats every check. This is the Week eleven idea again. Business and integrity rules belong below the screen. The screen reports their results kindly and quickly, and the textbook adds one more check for identifiers, a check digit, which makes a typing slip detectable.
TRANSITION: Dissolve.

### Scene 40  ·  37:34 to 38:35  ·  61 sec  ·  ~148 words
VISUAL: [screen-recording] The ui-audit widget, second tab. The presenter clicks the Valid booking example, then Full class, then Seats and guest disagree.
MOTION: The Valid booking row turns green on "Confirmed"; the full-class result appears on "Waitlisted"; the consistency row turns red on "guest name".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Say "Waitlisted" and "Confirmed" distinctly.
NARRATION: One result in the widget deserves a pause, because it is not an error. Run the Valid booking example. All five checks pass and the class has seats, so the booking becomes Confirmed. Now run the Full class example. All five checks pass again, and the screen says the booking becomes Waitlisted. That is not an input failure. It is the state machine doing its job, a Requested booking in a full class goes to Waitlisted. The interface should say so in plain words and offer the waitlist, and not show a red error. Then run Seats and guest disagree and watch the consistency row fail, with the later check skipped because it would be pointless to ask the server. Try every example in the second tab. For each one, name the check that stopped it before you read the message. That is the skill we are building.
TRANSITION: Dissolve.

### Scene 41  ·  38:35 to 38:53  ·  18 sec  ·  ~43 words
VISUAL: [slide] Three-line recap card: "Online, at the source, few keystrokes. Controls that make wrong entries impossible. Five checks, cheapest first, repeated below the screen."
MOTION: Lines build on "online", "controls" and "five checks".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Input design prefers online capture at the source with few keystrokes, and controls that make wrong entries impossible. Validation runs completeness, format, range, consistency and database checks, cheapest first. The screen runs the early ones, and the domain layer repeats them all.
TRANSITION: Dissolve.

## SEGMENT 10 [pause]: Pause and try: which check fires first?
### Scene 42  ·  38:53 to 41:20  ·  146 sec  ·  ~64 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A walk-in form filled in: Member ID "P F ninety-nine", Class Yoga, Seats four, Guest name blank. A countdown ring.
MOTION: The fields fill in on "member I D", "seats" and "guest name"; the ring fills across the pause on "one hundred twenty seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Write the member ID as P F nine nine.
NARRATION: Pause the video and try this. An associate submits the walk-in form with member ID P F nine nine, class Yoga, seats four, and the guest name blank. Several things are wrong. Which of the five checks fires first, and why do the others wait? Then say what the associate will see after fixing each message in turn. You have one hundred twenty seconds.
PAUSE: 120
QUESTION: A walk-in form is submitted with member ID "PF99", class Yoga, seats "4" and guest name blank. Several things are wrong. Which of the five checks fires first, why do the others wait, and what does the associate see after fixing each message in turn?
REVEAL: Completeness passes, because every required field has a value and a guest name is not required for one seat. Format fires first: PF99 is not PF plus four digits. Range, consistency and database wait, because they depend on a well-formed ID and a clean value. After the ID is fixed, range fires because four seats is above the limit of two. After seats becomes two, consistency fires because no guest name was given. Only then does the database check run.
TRANSITION: Dissolve.

### Scene 43  ·  41:20 to 42:27  ·  67 sec  ·  ~162 words
VISUAL: [flow-animation] The form passes through the five gates one at a time, stopping at each failure, then moving on after the fix.
MOTION: The form stops at the format gate on "format"; passes to range on "four seats"; passes to consistency on "guest name".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say each check name distinctly.
NARRATION: Here is the walk through. Completeness passes. Every required field has a value, and a guest name is not required for one seat, so the blank is fine for now. Then format fires, because P F nine nine is not P F and four digits. Nothing else runs yet. Range, consistency and the database all depend on a well-formed ID and a clean number, so they wait. That is not laziness, it is dependency. After she fixes the ID, range fires, because four seats is above the limit of two. She fixes that to two seats, and now consistency fires, because two seats need a guest name and there is none. Only when all four cheap checks pass does the screen ask the server whether the member exists, is active, and may book that class. Notice the kindness of the order. She sees one problem at a time, in the order she can act on them, instead of a wall of red.
TRANSITION: Cut.

## SEGMENT 11 [content]: Output design
### Scene 44  ·  42:27 to 43:26  ·  60 sec  ·  ~144 words
VISUAL: [side-by-side] Two outputs from the same Pulse data: left, today's roster for an associate; right, a weekly fill-rate table for a studio manager.
MOTION: The roster highlights on "what she needs"; the table highlights on "what he decides"; a question mark pulses on "who reads it".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "report usage".
NARRATION: Output is what the system produces, whether on a screen, on paper or in another medium. Three basic principles guide it, and the first is understand report usage. Before designing any output, ask who reads it, what decision it supports, and how often. A report nobody acts on is waste, however handsome. Compare two outputs built from the same Pulse data. The associate needs today's roster for one class, current to the second, sorted so she can find a name fast. The studio manager needs the fill rate for each class across a week, so he can decide which classes to move or drop. Same bookings, different reader, different decision, different output. If you cannot name the reader and the decision, you do not yet know what to build, and the right next step is to ask a stakeholder, not to draw a table.
TRANSITION: Dissolve.

### Scene 45  ·  43:26 to 44:28  ·  61 sec  ·  ~148 words
VISUAL: [side-by-side] Left, a report with forty rows of equal weight. Right, the same report with an exceptions band on top and detail below.
MOTION: Left rows pulse on "everything looks the same"; the exceptions band slides in on "highlight"; a magnifier finds the key line on "easy to find".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "information load".
NARRATION: The second principle is manage information load. Too much information hides the important part. Too little forces the reader to go and search for the rest. The job is to group, order and highlight, so the answer to the reader's question is easy to find. This is content awareness again, applied to a report instead of a screen. Think of the Pulse equipment view. Each studio has about thirty-five major pieces of equipment, and corporate wants to know what is broken. A list of every item with every field puts the three broken treadmills somewhere in a hundred and forty rows. A report that opens with items out of service, and puts the rest below, answers the question before the reader has to ask. The same data, a different load. Calibrating load is not about showing less. It is about showing the right amount in the right order.
TRANSITION: Dissolve.

### Scene 46  ·  44:28 to 45:27  ·  59 sec  ·  ~143 words
VISUAL: [chart] Two bar charts of the same three studios' no-show rates. Left, the axis starts at ten percent and the differences look huge. Right, the axis starts at zero and the differences look modest.
MOTION: The left bars grow on "truncated"; the right bars grow on "honest baseline"; a label appears on "same data".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "minimize bias". Say that the chart numbers are made up for illustration.
NARRATION: The third principle is minimize bias. How information is shown changes what readers conclude, even when the numbers are correct. Look at these two charts of no-show rates for three studios. The values are made up for illustration. On the left, the axis starts at ten percent, and the differences between studios look dramatic. On the right, the axis starts at zero, and the same differences look modest. Neither chart lies about a single number, and yet they push the reader to different decisions. Sorting does the same. A list sorted only by name buries the worst performers, and a list sorted only by worst first can make an ordinary studio look like a failure. A good report shows data in a way that supports a fair reading, and when a presentation choice could tilt the reader, it says so in a note.
TRANSITION: Dissolve.

### Scene 47  ·  45:27 to 46:30  ·  63 sec  ·  ~152 words
VISUAL: [slide] Three cards: "Detail report: every check-in at Uptown today", "Summary report: no-show rate per studio per week", "Exception report: classes with a very low fill rate".
MOTION: Cards flip in on "detail", "summary" and "exception"; a funnel icon narrows across them on "roll up".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say each report type distinctly.
NARRATION: Now the types of output. A detail report lists individual records, for example every check-in at Uptown today. It is for looking things up, and it is long. A summary report rolls the detail up into totals and trends, such as no-show rate per studio per week. It is for someone deciding something, and it is short. An exception report shows only the items outside normal limits, such as classes with a very low fill rate, or equipment overdue for service. The textbook lists it alongside the others. Its great virtue is that it saves the reader from scanning for the problem. Notice how the three relate. A summary is built from the detail. An exception is a filter on the summary or the detail. If you have the same data and three readers, you may build three outputs, and a good design makes each one the right size for its reader.
TRANSITION: Dissolve.

### Scene 48  ·  46:30 to 47:27  ·  58 sec  ·  ~139 words
VISUAL: [slide] Two more cards: "Turnaround document: a printed form that comes back" with an arrow looping out and back; "Graph: bookings by hour across a week" with a simple line chart. Below, a Pulse corporate dashboard sketch.
MOTION: The loop arrow draws on "comes back"; the line chart draws on "pattern"; the dashboard fades in on "corporate".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "turnaround document" clearly.
NARRATION: Two more types. A turnaround document goes out and comes back as input. Picture a printed form that a member fills in and returns, the output on its way out becoming an input on its way back. Pulse uses little paper, but the idea survives in a form that is sent to a member and returned. A graph shows patterns that tables hide. Bookings by hour across a week, drawn as a line, show the nine o'clock rush at a glance. Now put the types to work on the case. Corporate wants cross-studio utilization and equipment downtime. Both are summary and exception outputs, fed by the detail that associates and coordinators capture. A design that forces corporate to read detail rows to find a problem has chosen the wrong output type, and no amount of polish will fix that.
TRANSITION: Dissolve.

### Scene 49  ·  47:27 to 47:45  ·  18 sec  ·  ~43 words
VISUAL: [slide] Three-line recap card: "Know the reader. Manage the load. Avoid bias. Detail, summary, exception, turnaround, graph."
MOTION: Lines build on "know", "manage" and "five types".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Output design starts from who reads the output and what they decide, manages information load so the answer is easy to find, and avoids presentation that biases the reader. Pick detail, summary, exception, turnaround or graph output to fit the reader's need.
TRANSITION: Dissolve.

## SEGMENT 12 [example]: Pulse Fitness worked example: redesign the check-in screen
### Scene 50  ·  47:45 to 48:48  ·  63 sec  ·  ~152 words
VISUAL: [whiteboard] The running whiteboard now shows the draft check-in roster as a sketch with eight callouts: navigation at the bottom, unnamed heading, ten tiny columns, unlabelled icons, mixed action names, five-screen path, Cancel link, exact-name search.
MOTION: Callouts pin on in sequence on "navigation at the bottom", "ten columns" and "exact full name"; the sketch dims on "first draft".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "use case six, Check In at Front Desk". Say "first draft".
NARRATION: Time to put the whole lecture to work on one screen. The Pulse project is in design, and the team must design the check-in screen for use case six, Check In at Front Desk. Here is the first draft, and it is the same one in the audit tool. The roster sits at the end of a five-screen path. Navigation links are at the bottom. The heading says only Check-in. Each row carries ten tiny grey columns. Four icons have no labels. The search box wants an exact full name and clears itself after a miss. A Cancel link sits beside every row with no confirmation. And the same action is called Check in, Arrive and Mark present. Count them. That is eight problems on one screen. The next five scenes walk through the four design steps, the audit, and one gap in the course materials that the analyst has to raise.
TRANSITION: Dissolve.

### Scene 51  ·  48:48 to 49:47  ·  59 sec  ·  ~143 words
VISUAL: [whiteboard] Left, the four Check In at Front Desk main-flow steps. Right, the new navigation structure: one box "Today's roster, current class" and a "Walk-ins" tab. A note: "FR-04" and "NFR-01 illustrative".
MOTION: The steps write in on "picks the member", "verifies" and "marks it"; the roster box draws on "one screen"; the note appears on "five seconds".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "F R zero four" and "N F R zero one". Say that the five-second target is an illustrative figure from Week five.
NARRATION: Step one, the use scenario. From the use case, the main flow is that the associate selects the member from today's class roster, the system verifies the booking is Confirmed and the class has not yet started, the system marks it checked in, and the system displays a confirmation. Two alternate flows add scenarios. No booking today, so offer a walk-in booking. Frozen or cancelled membership, so block the check-in and explain. Step two, the navigation structure. The scenario needs one screen, not five. The console opens on today's roster for the current studio and class, and the walk-in flow is a tab away. That serves requirement F R zero four, a real-time authoritative booking list at the front desk. It also serves the illustrative target from Week five, that check-in takes five seconds or less for ninety-five percent of members at peak.
TRANSITION: Dissolve.

### Scene 52  ·  49:47 to 50:52  ·  65 sec  ·  ~158 words
VISUAL: [side-by-side] Left, the standards sheet: template, primary action at the right, "Check in" always, Booking status words, colours. Right, the roster and the walk-in tab both following the sheet.
MOTION: The sheet's lines write in on "template", "primary action" and "Check in always"; both screens fade in on "both screens follow it".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Booking status words".
NARRATION: Step three, the interface standards. The team fixes the screen template, navigation on top, work area in the middle, status at the bottom. It fixes the primary action at the right of each row, and the word on it, Check in, everywhere. It adopts the Booking status words from the state machine, so a row says Confirmed and not Reserved. And it decides the rule for enabling actions. Check in is available only when the booking is Confirmed and the check-in guard holds. A frozen member's row stays turned off and says why, in plain words. That is prevent mistakes as a standard. Now think about the member's side. The state machine says a member may cancel when the booking is Waitlisted, or Confirmed before class start. So the member screen should show Cancel only on those two states, and no Cancel on a Completed or a NoShow booking, where the only possible tap would be an error.
TRANSITION: Dissolve.

### Scene 53  ·  50:52 to 51:54  ·  62 sec  ·  ~149 words
VISUAL: [side-by-side] The audit table builds as eight rows, first-draft problem on the left and redesign on the right, with each row tagged by principle.
MOTION: Rows appear on "layout", "content awareness", "aesthetics" and "consistency"; the last two rows on "navigation" and "input".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say each principle name distinctly.
NARRATION: Step four, the prototype and evaluation, and the audit that drives it. Layout. Navigation at the bottom and a message over the roster become navigation on top, work area, and a status area at the bottom. Content awareness. A heading that says only Check-in becomes Cycling, six p m, Uptown. Aesthetics. Ten tiny columns become a name, a status and one action per row, with white space. User experience. Unlabelled icons become labelled tabs and a find-as-you-type search for experts. Consistency. Three names become one, in one position. Minimal effort. Five screens become one. Navigation design. Cancel with no confirmation moves into the row detail with a confirmation, and check-in gains an Undo. Input design. Exact full name only becomes partial match, and the text is kept after a miss. Eight fixes, each tied to a named principle. That is the difference between a design review and an opinion.
TRANSITION: Dissolve.

### Scene 54  ·  51:54 to 52:56  ·  62 sec  ·  ~151 words
VISUAL: [screen-recording] The ui-audit widget second tab, with the walk-in form: the presenter runs Basic member peak class, Frozen membership and Already booked.
MOTION: The database row turns red on "Basic member"; a second red on "frozen"; a third on "already booked".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Say "Basic", "Premium", "Elite" as tiers. Say that the peak and off-peak labels are illustrative.
NARRATION: The walk-in flow from use case one needs a form, and the form needs validation. Take the widget's walk-in example. The member ID must have its shape, the class must be chosen, seats are one or two, and a guest name goes with two seats. Those four checks run on the screen. Then the database check runs, and three kinds of failure come from stored data. The member does not exist. The membership is frozen. Or the member is Basic and the class is peak, where the tier rule in the case says Basic members book off-peak. Peak labels here are illustrative. A fourth failure is a duplicate booking. Each failure gets a plain-language message beside the field. And each is repeated by the domain layer, because the tablet is not the only door. A kiosk or a program could skip the screen entirely, and the rule has to hold anyway.
TRANSITION: Dissolve.

### Scene 55  ·  52:56 to 53:59  ·  63 sec  ·  ~152 words
VISUAL: [side-by-side] Left, Check In at Front Desk step two: "class has not yet started". Right, the state machine transition: "checkIn, on class day, before class end". A red double-headed arrow between them labelled "gap".
MOTION: Left card appears on "class has not started"; right card appears on "before class end"; the red arrow draws on "disagree".
AVATAR: Picture-in-picture bottom-right, serious.
CAPTION NOTES: Say "gap in the course materials". Say "guard".
NARRATION: One last thing, and it is the kind of thing real analysts find. Use case six, step two, says the class must not have started. The Booking state machine, which is canon for this course, lets a Confirmed booking be checked in on class day, before the class ends. Those two disagree. A member who arrives five minutes late is allowed by one and blocked by the other. The right move is not to pick quietly. It is to say so. Raise the gap with the sponsor and the studio managers, because a late arrival is a real case at the front desk. For the prototype, the screen follows the state machine, and the difference lives in a single place, the guard on the Check in button. So the screen can be built to either rule, and the decision, when it comes, changes one line of design and not the whole console.
TRANSITION: Dissolve.

## SEGMENT 13 [mistakes]: Common mistakes
### Scene 56  ·  53:59 to 54:53  ·  54 sec  ·  ~130 words
VISUAL: [slide] Two warning cards: "Interface as decoration at the end" and "The three-click rule as a law".
MOTION: Card one builds on "decoration"; card two builds on "law".
AVATAR: Picture-in-picture bottom-right, a little rueful.
CAPTION NOTES: Say "three-click rule".
NARRATION: Five mistakes show up again and again. First, treating the interface as decoration added at the end. Teams that do this discover missing alternate flows when the screens are nearly built, which is the most expensive moment to find them. The interface is designed from use scenarios, early, and tested with users. Second, treating the three-click rule as a law. Click count is a heuristic. A short path of confusing steps is worse than a longer one that is obvious, and a risky action like cancelling can deserve an extra confirmation. If a student tells me a design is bad because it takes four taps, I ask whether the fourth tap protected the user from something. If it did, the design may be right and the rule has been misapplied.
TRANSITION: Dissolve.

### Scene 57  ·  54:53 to 55:51  ·  58 sec  ·  ~139 words
VISUAL: [side-by-side] Left, three buttons labelled Check in, Arrive, Mark present. Right, a form with a blue wire to a database icon and no wire from the tablet to the domain layer.
MOTION: The three labels shake on "drift"; the missing wire flashes on "only on the screen".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "interface standards".
NARRATION: Third, letting terminology and placement drift. Calling one action Check in, Arrive and Mark present, or moving the primary button between screens, breaks consistency, and it usually happens because three people drew three screens without a shared sheet. The cure is the interface standards sheet, with the words and positions written down. Fourth, validating only on the screen. Screen checks are a convenience and they can be bypassed. A second client, a script or a tampered request goes straight past them. The domain layer has to repeat completeness, range, consistency and database checks, and you should be suspicious of any design where the only guard is a red border on a text box. A control that makes the wrong entry impossible is better than a message that scolds, and a domain check beneath it is better than either alone.
TRANSITION: Dissolve.

### Scene 58  ·  55:51 to 56:48  ·  57 sec  ·  ~138 words
VISUAL: [side-by-side] Left, a studio manager scrolling a long detail list of check-ins. Right, a one-line-per-studio summary with two exceptions highlighted.
MOTION: The list scrolls on "detail rows"; the summary lights on "summary"; the two exceptions pulse on "exception".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "output types".
NARRATION: Fifth, mixing up output types. Giving a manager a detail report when he needs a summary or an exception report forces him to do the analysis the system should have done. He scrolls, he counts, he gets it wrong, and he stops trusting the report. Ask who reads it and what they decide, then choose detail for looking up, summary for deciding, exception for finding problems, and a graph for seeing patterns. Look back across all five mistakes and you will see a shared root. Each one treats the interface as a surface, when it is actually a set of decisions about people, tasks and frequency. If you design from the use scenario, write the standards, count the taps against the cost of an error, and decide who reads each output, most of these mistakes cannot get started.
TRANSITION: Dissolve.

## SEGMENT 14 [summary]: Summary and what comes next
### Scene 59  ·  56:48 to 57:42  ·  54 sec  ·  ~130 words
VISUAL: [slide] A one-page map: the three mechanisms across the top, the six principles in a row beneath, the process loop below that, and the validation order along the bottom.
MOTION: Rows build on "three mechanisms", "six principles", "process" and "five checks".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "six principles" and "five checks".
NARRATION: Here is the whole lecture on one page. The user interface is the system as users see it, and the HCI layer holds it, with navigation, input and output as three mechanisms. Six principles turn taste into questions. Layout gives stable areas. Content awareness tells users where they are. Aesthetics asks for functional, inviting design. User experience serves novices and experts. Consistency makes behaviour predictable. Minimal user effort keeps the work small. The design process runs from use scenarios to navigation structure, interface standards and a prototype, and evaluation loops you back. Navigation prevents mistakes, simplifies recovery and keeps one grammar order. Input is online, at the source, with few keystrokes, and five validation checks run cheapest first, repeated below the screen. Output starts from the reader and the decision.
TRANSITION: Dissolve.

### Scene 60  ·  57:42 to 58:35  ·  53 sec  ·  ~129 words
VISUAL: [slide] A preview card for lecture twelve B: three wireframes of the same Pulse screen at low, mid and high fidelity. Beside it, a card for the Week twelve discussion prompt.
MOTION: The three wireframes slide in on "low, mid and high"; the discussion card appears on "frustrated you".
AVATAR: Picture-in-picture bottom-right, warm.
CAPTION NOTES: Say "lecture twelve B". Say "wireframes" clearly.
NARRATION: Next time is lecture twelve B, Wireframes. We take the prototype step of today's process and make it concrete. You will see why analysts draw wireframes before anyone writes interface code, the three fidelity levels, low, mid and high, and what kind of feedback each one attracts, and a checklist for critiquing a wireframe. You will draw the Pulse member's Book a class screen and the front-desk console, and you will use today's principles as your checklist. Before then, try the audit tool, run every example in its validation tab, and post your answer to this week's discussion prompt. Pick a form or a screen that frustrated you, and say which of the six principles it broke most. You now have the words to say exactly what was wrong.
TRANSITION: Cut.

## ON-SCREEN TEXT INVENTORY
- Title card: "Human-computer interaction layer: interface principles, navigation, input and output", Week 12 Lecture A
- The three stacked boxes Screens, Business rules, Storage, and the claim that the interface is the system
- User interface versus system interface, with the PBMS and payment gateway example
- The three mechanisms: navigation, input, output, and the HCI layer figure with its dashed dependencies
- The six principles with their one-line questions: layout, content awareness, aesthetics, then user experience, consistency and minimal user effort
- The three screen areas: navigation area, work area, status area, and the rules-of-thumb card marked "a prompt, not a law"
- The effort chart: three extra seconds times one hundred eighty check-ins is nine minutes
- The design process loop: use scenarios, navigation structure, interface standards, interface prototype, evaluation
- The navigation principles and the five message types, and the tap-count tree with the shaded Are you sure box
- The five validation checks with examples and the order figure, plus the Waitlisted-is-not-an-error note
- The output principles and five output types
- Worked example: the eight-row audit table for the check-in screen, and the gap between use case six step two and the state machine
- Pause cards: which principle is that, and which check fires first

## ASSETS NEEDED
- Export the five diagrams from the site: w12a-hci-layer.svg, w12a-screen-areas.svg, w12a-design-process.svg, w12a-nav-structure.svg and w12a-validation-order.svg
- Screen-record the ui-audit widget: the audit tab with three pieces of evidence filed, Check my audit, and Show the redesign; then the validation tab with the Valid booking, Full class, Seats and guest disagree, Basic member peak class, Frozen membership and Already booked examples
- Build the running Pulse Fitness whiteboard: the three stacked boxes, the Check In at Front Desk main-flow steps, the five-screen path collapsing to one, and the eight-callout draft screen
- Animated flows: the confirmation jumping between areas, the cancel row with and without a confirmation and Undo, the form passing through the five validation gates
- Charts: the effort bar chart, and the two no-show charts with a truncated axis and a zero baseline (use clearly made-up numbers)
- B-roll or illustrations: a busy front desk before a nine o'clock class, a tablet check-in kiosk, a part-time associate at the desk, a printed form coming back

## CHAPTER LIST
- 00:00 Cold open: Nine minutes before the nine o'clock class
- 01:08 What you will be able to do
- 02:07 The interface is the system
- 06:47 Principles for the screen: layout, content awareness and aesthetics
- 12:25 Principles for the experience: user experience, consistency and minimal effort
- 17:55 Pause and try: which principle is that?
- 20:49 The interface design process
- 26:11 Navigation design
- 32:27 Input design and validation
- 38:53 Pause and try: which check fires first?
- 42:27 Output design
- 47:45 Pulse Fitness worked example: redesign the check-in screen
- 53:59 Common mistakes
- 56:48 Summary and what comes next

