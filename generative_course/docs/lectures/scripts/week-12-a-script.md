# Week 12 · Lecture A script: Human-computer interaction layer: interface principles, navigation, input and output

STATUS: deck-based
WORDS: 8369
RUNTIME: 61:13

## SEGMENT 1 [cold-open]: Two clicks too many at Riverside
### Scene 1  ·  00:00 to 01:10  ·  70 sec  ·  ~168 words
VISUAL: [slide] Title card, then a photo placeholder of a front-desk tablet at the Riverside studio with a line of members behind it and a blank search box on the screen.
MOTION: Title builds in on "Pulse Fitness"; the blank search box pulses on "blank search box"; a click counter in the corner ticks up one number at a time on "six clicks".
AVATAR: Full-screen presenter for the first two sentences, then picture-in-picture bottom-right. Warm, a little wry.
CAPTION NOTES: Spell "Pulse Fitness" and "Riverside" exactly. Say "lecture twelve A".
NARRATION: It is six in the morning at the Riverside studio, and the first cycling class starts in ten minutes. Mia, a part-time student who started at the front desk on Monday, has a line of members in front of her. Each one says a name. Mia types it into a blank search box, presses Search, opens the member record, scrolls to a tab called Bookings, picks today's class and presses a button labeled Process. Six clicks and a lot of squinting, for something that should take one tap. Then a member whose membership is frozen gets the same button, and it appears to work, and then it quietly does not. Nothing is wrong with the database. Nothing is wrong with the booking rules. The people who built this console simply never asked what Mia would be looking at. Today is about that question. The screen is where all of our modeling work finally meets a person who has about four seconds of patience. This is lecture twelve A.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:10 to 02:07  ·  58 sec  ·  ~140 words
VISUAL: [slide] Five objectives appear one at a time on a clean card, each with a small icon: a screen, six checkmarks, a four-step loop, a menu, a shield.
MOTION: Each objective builds in on its number; the icons pop in on "six principles", "four steps" and "five checks".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Say "H C I" as the letters first, then expand it later in the content.
NARRATION: By the end of this lecture you should be able to do five things. One, explain what the human-computer interaction layer is, and name its three mechanisms: navigation, input and output. Two, take a Pulse Fitness screen and audit it against the six principles of interface design, naming the principle each flaw breaks and a specific fix. Three, describe the four steps of the interface design process, plus the evaluation that closes the loop, and trace a screen back to the use case it supports. Four, design navigation, input and output for a Pulse task, choosing controls and applying the principles for each. And five, specify the five input validation checks for a form field, with a clear message for each and a decision about where each check runs. Lab six, the wireframe and form validator, builds directly on today.
TRANSITION: Cut.

## SEGMENT 3 [content]: The interface is the system
### Scene 3  ·  02:07 to 03:19  ·  72 sec  ·  ~173 words
VISUAL: [diagram-build] An iceberg diagram builds: the small visible tip labeled screens, buttons, messages; the large hidden part below labeled class model, schema, servers, state machines.
MOTION: The tip highlights on "this is the system"; the waterline draws on "never see"; the submerged part fades in on "class diagram, the schema".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "user interface" in full. Spell "Pulse Fitness".
NARRATION: Start with an uncomfortable fact. Users never see your class diagram. They never see the schema, the servers, or the clever state machine you drew for bookings. They see screens. They press buttons. They read what comes back. So from the user's point of view, the interface is the system. If the screens are confusing, the database behind them might as well not exist. The user interface is everything people touch and read: the displays and screens, the navigation that moves between them, the forms that capture data, and the reports and messages the system produces, whether on a screen, on paper or in another medium. This is why the interface is a critical part of building a system, not a coat of paint. And look at where it sits in our process. We designed the problem domain layer first, then the data management layer, and only now do we design the interface. That order is on purpose. The interface needs to know what information exists and which actions the business actually supports.
TRANSITION: Dissolve.

### Scene 4  ·  03:19 to 04:28  ·  69 sec  ·  ~166 words
VISUAL: [side-by-side] Left card: "User interface" with a person icon, a tablet and an arrow labeled "reads and taps". Right card: "System interface" with two boxes labeled PBMS and Payment gateway and an arrow labeled "sends a charge, gets a result".
MOTION: The left arrow draws on "people"; the right arrow draws on "software to software"; a bracket appears over the right card on "integration".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand PBMS as Pulse Booking and Membership System on first use. Say "human-computer interaction, or H C I".
NARRATION: The layer that does this work has a name. It is the human-computer interaction layer, usually shortened to HCI. It sets out how people work with the system, and what kinds of input the system takes and what kinds of output it gives back. Keeping it as its own layer pays off. The screens can change without touching the business classes, and the business rules can change without redrawing every screen. Now a distinction. Interface design in the broad sense means defining how a system interacts with anything outside it, customers, suppliers and other systems. A user interface is for people. A system interface connects software to software. When the Pulse Booking and Membership System, or PBMS, sends a card payment to the existing payment gateway and gets a result back, that is a system interface. It matters, and it comes back when we talk about integration and architecture. Today, though, we are designing for people, because people are the ones with feelings about button labels.
TRANSITION: Dissolve.

### Scene 5  ·  04:28 to 05:34  ·  67 sec  ·  ~161 words
VISUAL: [side-by-side] Left: a terminal window with a blinking cursor and the label "command line: nothing on screen tells you what to type". Right: a booking screen with menu, icons and buttons labeled "graphical: the options are visible".
MOTION: The cursor blinks on "blinking cursor"; the menu items highlight one at a time on "visible"; a small keyboard-shortcut badge appears on the graphical side on "survives".
AVATAR: Picture-in-picture bottom-right, wry.
CAPTION NOTES: Say "graphical user interface, or G U I".
NARRATION: Two broad families of interface are worth naming. A command-line interface accepts typed commands, the way a Linux shell does. It is wonderfully fast for experts and nearly invisible to novices, because nothing on the screen tells you what the commands are. A graphical user interface, or GUI, uses windows, menus, icons and controls, so the options are visible and can be pointed at. Everything a Pulse member or associate touches is graphical, on a phone, on a tablet at the desk or on a laptop in the manager's office. That said, the command-line idea has not died. It lives inside graphical tools as keyboard shortcuts and search boxes, which is exactly why experienced users love them. Notice the pattern, because it comes back in a few minutes. The novice wants options to be visible. The expert wants to skip past them. A good interface will have to keep both people happy, and that tension is built into this whole topic.
TRANSITION: Push.

### Scene 6  ·  05:34 to 06:45  ·  71 sec  ·  ~171 words
VISUAL: [diagram-build] A three-column strip builds: Navigation, Input, Output. Each column gets a Pulse Fitness example and a one-line job. A single mock screen below shows all three mixed together.
MOTION: Columns appear on "navigation", "input" and "output"; the mock screen assembles on "mixed on one screen".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "navigation, input and output" slowly.
NARRATION: Whatever the technology, every graphical interface does three jobs, and we will design each one separately. Navigation is how the user tells the system what to do and where to go. At Pulse that is the member app menu, the Book button and the confirmation that appears when you cancel. Input is how the system captures information, and that means forms: the sign-up form, the freeze request, the class capacity field on the manager's schedule screen. Output is how the system presents information to people and to other systems. The class list, the booking confirmation, the nightly utilization report for corporate. These are mechanisms, not stages. A single screen usually mixes all three, a menu at the top, a form in the middle and a result at the bottom. So when you audit a screen, you will ask two kinds of question. First, does it follow the general principles? Second, are the navigation, the input and the output each well designed on their own terms? We start with the general principles.
TRANSITION: Dissolve.

### Scene 7  ·  06:45 to 07:01  ·  16 sec  ·  ~39 words
VISUAL: [slide] Three-line recap card: "The interface is the system to its users. The HCI layer sets how people work with the system. Three mechanisms: navigation, input, output."
MOTION: Lines build on "interface", "HCI layer" and "three mechanisms".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Quick recap. To users, the interface is the system. The human-computer interaction layer sets how people work with it and what goes in and comes out. And every graphical interface has three mechanisms to design: navigation, input and output.
TRANSITION: Dissolve.

## SEGMENT 4 [content]: Layout, content awareness and aesthetics
### Scene 8  ·  07:01 to 08:08  ·  67 sec  ·  ~161 words
VISUAL: [diagram-build] The figure w12a-screen-layout.svg builds: the empty three-area frame first, then the navigation area, the work area and the status area fill in with Pulse content.
MOTION: The top area draws on "navigation area"; the middle area draws on "work area"; the bottom strip draws on "status area"; callouts slide in from the right on "same place".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "layout" as the first of six principles.
NARRATION: Now the six principles. Interface design has an artistic side, and no formula produces a beautiful screen. But the goal is concrete. We want interfaces that are simple, pleasing and easy to move through, and six principles turn that goal into questions you can ask of any screen. They overlap, and sometimes they pull against each other, which is where judgment comes in. The first is layout. A screen should be a set of areas, each used for one purpose, and the areas should be in the same place on every screen. Most desktop software follows one plan. The top area is for navigation, the menu and the commands that move you around. The bottom is the status area, which reports what you are doing or what is being shown. The middle, the largest area, is the work area, where forms and reports live. Look at the figure. That is the Pulse member booking screen, and each area has one job.
TRANSITION: Dissolve.

### Scene 9  ·  08:08 to 09:14  ·  67 sec  ·  ~161 words
VISUAL: [side-by-side] Left: the member app on a laptop with the menu on top. Right: the same app on a phone with the menu as a bar along the bottom. Both show the same four labels.
MOTION: The four labels highlight in order on "Classes, My bookings, Membership and Profile"; an arrow slides the menu from top to bottom on "thumb".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Classes, My bookings, Membership, Profile".
NARRATION: For Pulse, the member app keeps four destinations in the top area on every screen: Classes, My bookings, Membership and Profile. The list of class sessions fills the middle. And a status line at the bottom says which studio and which week are showing and how many classes match. On a phone the same plan adapts. The navigation may become a bar at the bottom of the screen, because that is where a thumb reaches. But the rule survives the move. Each area has one job, and it does not wander from screen to screen. Here is why that matters in practice. A member who learns where the menu lives on the Classes screen should find it in the same spot on the Membership screen without thinking. The moment one screen puts its links in a footer, every member who lands there has to hunt, and hunting feels like the system being unreliable. Layout is a promise about where things live.
TRANSITION: Dissolve.

### Scene 10  ·  09:14 to 10:20  ·  66 sec  ·  ~159 words
VISUAL: [side-by-side] Left: a screen titled only "Schedule" with a question mark over it. Right: the same screen titled "Classes > Riverside > This week" with two removable filter chips.
MOTION: Question marks appear on "which studio"; the breadcrumb draws on "Classes, Riverside, This week"; the chips slide in on "removable chip".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "content awareness" slowly.
NARRATION: Second principle, content awareness. It means the interface tells users what it contains with the least effort on their part. Wherever users are, they should be able to tell their location and see what is on display. It applies at several levels: the whole screen, the areas inside it, the fields within each area, and the information a form or report holds. Picture a Pulse member who opens a screen titled just Schedule. Is that all four studios or one? This week or next? Is a filter hiding half the classes? That member might book Eastgate when they meant Riverside. The fix costs almost nothing. A descriptive title, a breadcrumb that reads Classes, Riverside, This week, and a visible chip for every active filter. Fields count too. A label that says Date is weaker than one that says Freeze starts, because the second tells you what the date means. Content awareness is the principle of never making users guess.
TRANSITION: Dissolve.

### Scene 11  ·  10:20 to 11:33  ·  72 sec  ·  ~175 words
VISUAL: [side-by-side] Left: a crowded class list with five type sizes and light grey text on grey, a full class marked only by a red row. Right: the same list with space between rows, strong contrast and the word "Full" written on the row.
MOTION: The crowded rows shake on "five type sizes"; the red row greys out on "red from green"; the word "Full" lands on "in words".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "white space" and "aesthetics".
NARRATION: Third principle, aesthetics. It means interfaces that are pleasing to look at. They do not need to be works of art. They need to be functional and inviting. In most cases less is more, and a simple, minimal design beats a crowded one. White space, the empty room around and between elements, is not wasted. It separates groups, rests the eye and shows what belongs together. Color should be chosen with care and used sparingly, and type should be large enough to read without effort. Some textbooks give rules of thumb, such as keeping a screen about half empty, or never using type below a certain size. Treat those numbers as starting points. Type that was acceptable on an old desktop monitor is far too small on a phone, and the way to settle the question is to test with real users. One firm rule though. Never let color carry meaning alone. If a full class is only a red row, a member who cannot tell red from green misses it. Write the word Full.
TRANSITION: Dissolve.

### Scene 12  ·  11:33 to 12:41  ·  69 sec  ·  ~166 words
VISUAL: [slide] A seesaw graphic: on one end "white space and calm", on the other "more screens and more scrolling". A caption reads "A trade-off, not a free lunch".
MOTION: The seesaw tips to one side on "more white space"; tips back on "more scrolling"; a balance point marker appears on "judgment".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Say "trade-off".
NARRATION: Aesthetics comes with a real trade-off, and it is worth saying out loud because students often miss it. White space is not free. Every bit of room you add between rows means fewer rows on screen, which means more scrolling or more screens. A Pulse manager looking at a week of classes might prefer a dense table, while a member choosing a Tuesday morning class on a phone is better served by a looser list. The right answer depends on the user, the task and the device. That is why the principle is phrased as a balance between space and appearance, not as a number. Hold on to that habit, because three of the remaining principles also pull against something. Ease of learning pulls against ease of use. Consistency pulls against the freedom to improve one screen. And minimal effort pulls against making sure users do not slip by accident. A designer's job is to know which way to lean for this user and this task.
TRANSITION: Dissolve.

### Scene 13  ·  12:41 to 13:00  ·  18 sec  ·  ~44 words
VISUAL: [slide] Three-line recap card: "Layout: areas with one job, same place every screen. Content awareness: always know where you are and what is shown. Aesthetics: less is more, white space, never color alone."
MOTION: Lines build on "layout", "content awareness" and "aesthetics".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Layout gives each screen area one job and keeps it in the same place. Content awareness means users always know where they are and what is showing. Aesthetics means less is more, with white space, restrained color, and never color alone for meaning.
TRANSITION: Dissolve.

## SEGMENT 5 [content]: User experience, consistency, minimal effort and the audit
### Scene 14  ·  13:00 to 14:12  ·  73 sec  ·  ~176 words
VISUAL: [side-by-side] Left: a new associate with a wizard overlay saying "Step 1 of 6". Right: a regular booking the same Tuesday class using a "Book again" shortcut.
MOTION: The wizard steps tick on "step one of six"; the Book again button pulses on "regulars"; both users meet in a combined screen on "both".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "ease of learning" and "ease of use".
NARRATION: Fourth principle, user experience. It starts from the fact that users are not all the same. Some have experience with the system and some do not, and an interface should serve both. Novices care most about ease of learning, which is how soon they can make sense of the system. Experts care most about ease of use, which is how fast they can finish a task once it is familiar. Often one design serves both. Sometimes they pull apart. A guided six-step wizard is a gift to a first-time member and an insult to the regular who books the same Tuesday cycling class every week. Good design gives each group what it needs. A newcomer sees zero seats left plus a one-line note that explains the waitlist. A regular sees a Book again shortcut on My bookings. Same screen, two ways in. The front desk is the hardest case, because associates are often new, which argues for learnability, yet they do the same check-in about one hundred eighty times on a weekday, which argues for speed.
TRANSITION: Dissolve.

### Scene 15  ·  14:12 to 15:16  ·  64 sec  ·  ~154 words
VISUAL: [side-by-side] Three versions of the same word on three screens: the member app says "Held", the console says "OK", the manager report says "Active". Next to them, the seven Booking states from the state machine.
MOTION: The three mismatched words flash on "three languages"; they morph into the seven state names on "Confirmed, Waitlisted, CheckedIn"; a check mark lands on "one vocabulary".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Requested, Confirmed, Waitlisted, CheckedIn, Completed, Cancelled, NoShow".
NARRATION: Fifth principle, consistency, and if you remember only one principle from today, make it this one. Consistency lets users predict what will happen before they act, and that is what makes a system feel simple. It works at several levels. Consistent navigation controls tell users how actions are performed everywhere. Consistent terminology means one word for one thing across the product. Consistent forms and reports put the same kind of information in the same place with the same shape. Pulse already owns the vocabulary, because we drew the Booking state machine. The states are Requested, Confirmed, Waitlisted, CheckedIn, Completed, Cancelled and NoShow. Now imagine the member app says Held for a confirmed booking, the console says OK and the manager's report says Active. Three groups, three languages, one object. Training has to bridge every gap. The analysis model is your vocabulary list. Use it, and the interface speaks the same language as the team.
TRANSITION: Dissolve.

### Scene 16  ·  15:16 to 16:20  ·  64 sec  ·  ~154 words
VISUAL: [side-by-side] A row of Pulse buttons: "Book", "Book", "Reserve", "Book", with the odd one marked red. Below it, "Cancel booking" and "Release" with the odd one marked red.
MOTION: The odd button circles on "Reserve"; "Release" circles on "never becomes"; both snap back to the standard words on "one word, one meaning".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Reserve" and "Release".
NARRATION: Consistency also lives in small things, and small things are where users stumble. The Book button sits in the same place, in the same color, on every row. Cancel booking never turns into Release on some other screen. If it did, a member would reasonably wonder whether Release is a different action, perhaps one that also forfeits a fee. Every inconsistency forces a small decision that the system should have made once. Consistency can be at odds with improvement, since a designer who finds a better layout for one screen may break the pattern users already learned. The usual answer is to improve the pattern everywhere or nowhere. That is also why teams write interface standards, which we will meet in the design process. Standards are the written form of consistency. They stop a hundred small disagreements before they start, and they let a new developer build a screen that looks like it belongs.
TRANSITION: Dissolve.

### Scene 17  ·  16:20 to 17:28  ·  68 sec  ·  ~165 words
VISUAL: [chart] A bar chart of "extra clicks per check-in" from zero to three against "wasted clicks per weekday at one studio" with the zero-extra bar at zero and the two-extra bar at three hundred sixty. The assumption "one hundred eighty check-ins" is labeled.
MOTION: Bars rise one at a time on "two extra clicks"; the number three hundred sixty counts up on "wasted clicks"; the label "illustrative" appears on "weekday".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "three-click rule". Label the arithmetic as illustrative.
NARRATION: Sixth principle, minimal user effort. The interface should need the fewest possible clicks, taps and keystrokes to get a task done. Many designers apply the three-click rule: from the start screen, a user should reach any needed fact or action after at most three clicks. It is a rule of thumb, not a law of physics. What really matters is that every step makes clear progress, and that the system never makes people supply what it already knows. Here is the arithmetic at Pulse. The case packet says a studio sees about one hundred eighty check-ins on a weekday. If the console needs two extra clicks for each, that is three hundred sixty wasted clicks at one studio in one day, plus the pauses where the associate wonders what to do next. Open the console on today's roster, make check-in one tap on a Confirmed row, and those clicks vanish. Defaults do the same job quietly. Preselect the home studio. Start the date on today.
TRANSITION: Dissolve.

### Scene 18  ·  17:28 to 18:37  ·  69 sec  ·  ~166 words
VISUAL: [screen-recording] The ui-audit widget, Audit tab: the draft Book a Class screen with eleven numbered zones; the presenter clicks defect six, chooses Minimal user effort, and reads the feedback, then switches to the revised screen and the audit sheet scores rise.
MOTION: Zone six highlights on "six steps"; the feedback text appears on "minimal user effort"; the audit sheet bars grow on "revised screen".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Say "UI audit widget". Spell "audit sheet".
NARRATION: Now put the six principles to work. Open the UI audit widget on the lecture page. It shows a draft Pulse Book a Class screen with eleven numbered defects. Click one, and choose the principle or area you think it breaks, the six principles plus navigation, input and output. Defect six, for example, makes the member open Schedule, open Studios, pick a studio, type a class code, press Search and then press Book. Six steps, one of which is retyping something the app already knows. That is minimal user effort. Some defects can be argued under two principles, and the widget gives partial credit for the defensible second answer. In a real audit, say which principle is primary and why. When you finish, switch to the revised screen and watch the audit sheet scores move. Those scores are a teaching device, a fixed deduction per defect, not a measurement of anything. The learning is in the sorting, because each principle suggests a different kind of fix.
TRANSITION: Dissolve.

### Scene 19  ·  18:37 to 18:57  ·  20 sec  ·  ~49 words
VISUAL: [slide] Six-row recap card with one line per principle, starting with layout and ending with minimal effort.
MOTION: Rows build on "layout", "consistency" and "minimal effort".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. User experience serves novices through ease of learning and experts through ease of use. Consistency lets users predict results, so use the model's vocabulary. Minimal effort means few clicks, with three as a rule of thumb. Audit a screen by sorting each defect under the principle it breaks.
TRANSITION: Dissolve.

## SEGMENT 6 [pause]: Pause and try: name the principle
### Scene 20  ·  18:57 to 20:54  ·  117 sec  ·  ~65 words  ·  includes 90 sec silent pause
VISUAL: [pause-card] A card with four Pulse screen defects to match to a principle, and a countdown ring.
MOTION: The four defects appear one at a time on "four defects"; the ring fills across the pause on "ninety seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Say the principle names clearly.
NARRATION: Pause the video and try this. Four things are wrong on Pulse screens. One, the manager's report says Active where the app says Confirmed. Two, a member screen is titled only Schedule. Three, the menu moves to a footer on the Membership page. Four, a full class turns its row red and says nothing else. Name the principle each one breaks. You have ninety seconds.
PAUSE: 90
QUESTION: Name the interface principle each defect breaks. (1) The manager's report says "Active" where the member app says "Confirmed". (2) A member screen is titled only "Schedule". (3) The menu moves to a footer on the Membership page. (4) A full class is shown only by a red row.
REVEAL: (1) Consistency: one object, two words, so the vocabulary should come from the Booking states. (2) Content awareness: the title does not say which studio or week is shown. (3) Layout: navigation belongs in the top area on every screen. (4) Aesthetics (never color alone): the state must also be written as the word "Full".
TRANSITION: Dissolve.

### Scene 21  ·  20:54 to 22:00  ·  66 sec  ·  ~160 words
VISUAL: [side-by-side] Left: the four defects with colored tags. Right: the six principle cards lighting up one by one as each answer is explained.
MOTION: Each tag matches on "consistency", "content awareness", "layout" and "aesthetics"; a check icon lands on each.
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Say each principle by name.
NARRATION: Here is how that comes apart. Defect one is consistency. It is one booking object described with two words, and the fix is to pull the words straight from the Booking states, so the report says Confirmed too. Defect two is content awareness. The title does not say which studio or which week, so the member cannot tell what the list contains. Defect three is layout. Navigation belongs in the top area, in the same place, on every screen. And defect four is aesthetics, specifically the rule about not letting color carry meaning alone. Write the word Full. If you were torn on defect three between layout and consistency, that is fine. The two are neighbors. A fair way to settle it is to ask what the fix is. Moving the menu back to the top is a layout fix, so layout is primary. Naming the primary principle by the nature of the fix keeps audits honest and arguments short.
TRANSITION: Cut.

## SEGMENT 7 [content]: The interface design process
### Scene 22  ·  22:00 to 23:04  ·  63 sec  ·  ~153 words
VISUAL: [diagram-build] The figure w12a-design-process.svg builds: analysis models on the left feed step one; the four steps appear left to right; a loop arrow from the prototype back to the earlier steps draws last.
MOTION: Analysis models slide in on "use cases, activity diagrams and sequence diagrams"; steps light up on "use scenarios", "navigation structure", "interface standards" and "prototype"; the loop arrow draws on "iterative".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say "use-case driven". Spell "interface standards".
NARRATION: Principles tell you what good looks like. A process tells you how to get there. Interface design is driven by use cases, and it proceeds in small increments and repeated rounds. It starts from the analysis models you already built, especially use cases, activity diagrams and sequence diagrams, because those say what users must be able to do. Each round produces something users can react to, and what they say feeds the next round. The common-sense approach has four steps. First, use scenarios. Second, the navigation structure. Third, interface standards. Fourth, an interface prototype. Look at the figure and notice the arrow looping back from the prototype to the earlier steps. That loop is the point. Nobody gets a navigation structure right in one try. The cheap way to find the mistakes is to show people a rough version early, and the expensive way is to find them after the code is written.
TRANSITION: Dissolve.

### Scene 23  ·  23:04 to 24:16  ·  72 sec  ·  ~175 words
VISUAL: [side-by-side] Left: the UC-06 main flow as four numbered lines. Right: three use scenarios as short speech-bubble lines in the associate's words: "Check in a booked member", "Handle a walk-in", "Member's plan is frozen".
MOTION: Main flow lines draw on "selects the member"; the speech bubbles pop in on "walk-in" and "frozen"; a connector links each bubble to its alternate flow on "two A" and "two B".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "use case six" for UC-06. Say "alternate flow two A".
NARRATION: Step one is use scenario development. A use scenario lists, in the user's own words, what a person does to get one piece of work done. It follows a single route through an essential use case. Take use case six from the Pulse model, Check In at Front Desk. Its main flow gives scenario A: the associate selects the member from today's roster, the system verifies that the booking is Confirmed and the class has not started, marks it CheckedIn and shows a confirmation. Alternate flow two A, a member with no booking today, gives scenario B: the system offers a walk-in booking. Alternate flow two B, a membership that is frozen or cancelled, gives scenario C: check-in is blocked until the membership issue is resolved. Notice what scenarios do for you. They keep the team designing screens for tasks and not for features, and they turn the alternate flows you wrote weeks ago into screens that must exist. A use case with a flow that no screen handles is a bug waiting to happen.
TRANSITION: Dissolve.

### Scene 24  ·  24:16 to 25:24  ·  68 sec  ·  ~164 words
VISUAL: [diagram-build] The figure w12a-navigation-structure.svg builds: Home at the top, four destinations beneath, deeper screens below, then the highlighted route to a class detail screen with click counts.
MOTION: Home draws on "Home"; the four children appear on "four destinations"; the highlighted path draws on "three clicks"; click badges appear on "each screen".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "navigation structure" in full.
NARRATION: Step two is the navigation structure. It lays out the building blocks of the interface and the links among them: which screens exist, what the user can do on each, and how people move between them. You draw it as a tree or a map before sketching a single screen. The figure shows the Pulse member app. Home is the root. Four destinations hang from it, Classes, My bookings, Membership and Profile. Under Classes sits a day list, and under that a class detail screen where the member books or joins the waitlist. Each box carries its click count from Home, so the three-click rule can be checked at a glance. Two tests are worth applying. Does every use scenario have a route? And can a person predict where a screen lives before they look? If a scenario needs five clicks, or a screen sits somewhere no user would guess, it is much cheaper to fix on this diagram than on a finished build.
TRANSITION: Dissolve.

### Scene 25  ·  25:24 to 26:32  ·  69 sec  ·  ~166 words
VISUAL: [slide] A one-page "Pulse interface standards" sheet builds line by line: Terms, Buttons, Layout, Colors, Messages, Dates.
MOTION: The sheet rows appear on "terms", "buttons" and "messages"; a stamp reading "decided once" lands on "once".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "interface standards".
NARRATION: Step three is interface standards. These fix the design choices that stay constant from one screen, form or report to the next: the terms, the names and placement of buttons, the three-area layout, the colors for success and warning, the pattern for messages, even the format of a date. A Pulse standards sheet might be a single page. The primary button is always on the right. Actions on a booking are called Book, Cancel booking and Join Waitlist everywhere, and status words come from the Booking states. Every error message says what is wrong and how to fix it. Writing this down once is how consistency stops being a hope and becomes a team practice. It also helps the front-desk staff you worry about, since they work across the member app, the console and the manager's view, and the same words mean the same thing in all three. A standards sheet is not glamorous, and it prevents more arguments than any other page in the project.
TRANSITION: Dissolve.

### Scene 26  ·  26:32 to 27:42  ·  70 sec  ·  ~168 words
VISUAL: [timeline] A horizontal strip showing three prototype forms from cheapest to richest: paper sketch, wireframe, interactive prototype, then an evaluation loop with three tools: principle review, walk-through, watching users.
MOTION: The strip fills left to right on "paper sketch"; the loop arrow draws on "evaluation"; three tool icons pop in on "watching real users".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "storyboard". Say "Lecture twelve B" for the wireframe preview.
NARRATION: Step four is the interface prototype, a rough stand-in for a screen, form or report, drawn or simulated before the real one exists. Wireframes are outlines of layout and content, and the next lecture is entirely about them. A storyboard is a sequence of screens that tells the story of one use scenario. Later you can build interactive prototypes with design or development tools. The purpose is to let users react while change is cheap. Moving a button on paper costs a minute. Moving it after the code is written costs a ticket. Then comes evaluation, which closes the loop. Reviewers can check the design against the principles, as you did with the audit. They can walk through a scenario screen by screen. Or they can watch real users try real tasks, which teaches the most. For Pulse, the best evaluator is a front-desk associate, since they are numerous, hurried and unforgiving, and one of them will find in two minutes what the team missed in two weeks.
TRANSITION: Dissolve.

### Scene 27  ·  27:42 to 28:46  ·  64 sec  ·  ~154 words
VISUAL: [side-by-side] Left: a desktop booking screen. Right: the same screen on a phone with a thumb zone shaded at the bottom and a hover tooltip crossed out.
MOTION: The thumb zone shades on "thumb"; the hover tooltip crosses out on "no hover"; the screen shrinks on "phone first".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "phone first".
NARRATION: One more thing about the process. Interfaces do not live only on desktop monitors. They run on phones, in social media and games, as dashboards that show many dimensions of data, and in immersive environments. The six principles still apply, but the constraints change. On a phone the screen is small and touched with a thumb, so controls need generous space between them. There is no hover, so any information that appears only when a pointer rests on something is invisible. Attention is divided, so text must stay readable without zooming, and the three-click rule gets stricter, because every extra screen is slower. For Pulse that argues for designing the member app phone first and treating the desktop version as the adaptation, since members book from the couch and the bus. The front-desk console is a tablet, which sits in between. Design for the tightest constraint first and the roomier ones tend to work.
TRANSITION: Dissolve.

### Scene 28  ·  28:46 to 29:00  ·  14 sec  ·  ~34 words
VISUAL: [slide] Four-step recap card with the loop arrow: scenarios, navigation structure, standards, prototype, evaluate.
MOTION: Steps build on "scenarios", "structure" and "standards"; the loop draws on "evaluate".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Interface design is use-case driven and iterative. Write use scenarios from the use cases, draw the navigation structure, fix the interface standards, build a prototype, then evaluate with users and go around again.
TRANSITION: Dissolve.

## SEGMENT 8 [content]: Navigation design
### Scene 29  ·  29:00 to 30:06  ·  66 sec  ·  ~160 words
VISUAL: [side-by-side] Left: a HIIT row with a live Book button and an error dialog titled "Error 409". Right: the same row with a Join Waitlist button.
MOTION: The error dialog pops on "Error four hundred nine"; it vanishes and the button changes on "prevent the mistake".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "navigation design". Say "Error four hundred nine".
NARRATION: Now the three mechanisms, one by one, starting with navigation design. Navigation lets users enter commands, move through the system and perform the actions that put information in and bring it back. Three principles keep it sound. The first is to prevent mistakes. The best error message is the one you never need. Take a full HIIT class at Pulse. A weak design leaves the Book button live, lets the member tap it, and answers with a dialog titled Error four hundred nine and a single OK button. The member learns nothing and has to guess what to do. The strong design replaces Book with Join Waitlist, so the member cannot start an action that is bound to fail, and the action that does work is the one in front of them. Prevention is often just a matter of asking, for every control, whether it can fail right now, and if it will, changing the control and not the apology.
TRANSITION: Dissolve.

### Scene 30  ·  30:06 to 31:14  ·  68 sec  ·  ~165 words
VISUAL: [flow-animation] A cancellation flow: tap Cancel booking, confirmation card appears reading "Cancel Tue six a.m. Cycling? Your seat passes to the waitlist.", two buttons Keep and Cancel booking, then an acknowledgment message.
MOTION: The card slides up on "confirmation"; the seat arrow moves to the waitlist on "passes to the waitlist"; the acknowledgment appears on "acknowledgment".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Cancel booking" exactly.
NARRATION: Second principle, simplify recovery from mistakes. Some mistakes will happen anyway, so give people a way back. The cheapest form is undo. The next best is a confirmation that names the consequence before it becomes permanent. In the draft screen from the audit, a button labeled Release cancelled the booking at once, with no confirmation and no way back, and the seat went straight to the next person on the waitlist. In the revised version the member taps Cancel booking and sees one card: Cancel Tuesday six a.m. Cycling? Your seat passes to the waitlist. Two buttons, Keep and Cancel booking. Notice that the sentence names what will happen to the seat, which is the part the member cannot see for themselves. Then an acknowledgment confirms the result. The cost of the extra step is real, so use it for actions that matter and are hard to reverse, not for every tap. A confirmation on every click teaches users to dismiss confirmations without reading them.
TRANSITION: Dissolve.

### Scene 31  ·  31:14 to 32:24  ·  70 sec  ·  ~168 words
VISUAL: [side-by-side] Two console button rows. Left: "Select member, then Check in" and, on another screen, "Check in, then pick member" with a red cross. Right: both screens using "member first, action second" with a green check.
MOTION: The mismatched rows flash on "both orders"; the right side locks into a single order on "member first".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "grammar order".
NARRATION: Third principle, a consistent grammar order. Every command has an object, the thing acted on, and an action, the thing done to it. Users can choose either order, object first or action first. The mistake is mixing them. If on one screen the associate picks a member and then taps Check in, and on another screen taps Freeze first and then searches for the member, the associate has to remember which screen works which way. Pick one grammar and keep it everywhere. In the Pulse console the rule is simple: select the member first, then the action. That fits how the associate thinks, since the person is standing right there, and it fits the roster layout, where actions live on the member's row. Grammar order is easy to overlook in design reviews, because each screen looks fine by itself. You only see the problem when you lay the screens side by side. This is another reason to keep the navigation structure and the standards sheet close at hand.
TRANSITION: Dissolve.

### Scene 32  ·  32:24 to 33:33  ·  70 sec  ·  ~168 words
VISUAL: [side-by-side] Three cards labeled Language, Menus, Messages. Language shows a search box with the hint "name or booking reference"; Menus shows a bar with four tabs; Messages shows a short stack of five message types.
MOTION: Cards flip in on "language", "menus" and "messages"; the five message types list on "confirmation, acknowledgment, error".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "command language" and "natural language".
NARRATION: Now the tools. Navigation controls come in three families. Language means the user types something, either a fixed command or natural language, and the search box is the everyday example. A Pulse associate types a name or a booking reference and finds the member. The weakness is that users must know what to type, so show an example in the box and forgive typos. Menus are visible lists of choices. They come as menu bars, drop-downs, pop-ups, tab bars, toolbars and image maps. The member app's four top-level destinations are a menu. The usual faults are too many items or items in places nobody would guess, so keep the list short and group it sensibly. Messages are text from the system to the user, and they deserve their own scene, because messages are the interface at its most revealing. Language and menus are what users choose from. Messages are what the system says back, and when the system speaks badly, users trust all of it a little less.
TRANSITION: Dissolve.

### Scene 33  ·  33:33 to 34:37  ·  64 sec  ·  ~155 words
VISUAL: [side-by-side] Left, weak messages: "Invalid input", "Error 409", "Booking 48213 processed, status 2". Right, strong messages: "Enter an email like name@example.com", "This class is full. Join the waitlist?", "You're booked: Cycling, Tue 6:00 am, Riverside".
MOTION: The weak messages shake on "serves the database"; the strong messages replace them on "what to do next"; five type labels tag along the right on "delay message".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say each message type.
NARRATION: There are five kinds of message. A confirmation message asks before an action, such as Cancel this booking. An acknowledgment says it happened, such as You're booked. An error message says something went wrong and how to put it right. A delay message tells users the system is working and, if possible, how long it will take. A help message explains. What separates good messages from bad is whom they serve. Invalid input serves nobody. Booking forty-eight thousand two hundred thirteen processed, status two, serves the database and not the reader. The member needs different words: You're booked, Cycling, Tuesday six a.m., Riverside, and you can cancel until class starts. Good messages say what is wrong or what happened, say what to do next, and use plain words. A useful test is to read the message aloud to a member at the desk. If you would feel silly saying it to a person, rewrite it.
TRANSITION: Dissolve.

### Scene 34  ·  34:37 to 34:50  ·  13 sec  ·  ~31 words
VISUAL: [slide] Three-line recap card: "Prevent mistakes. Simplify recovery. One grammar order. Controls: language, menus, messages."
MOTION: Lines build on "prevent", "recovery" and "grammar order".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Navigation design prevents mistakes, simplifies recovery, and keeps one grammar order. Its controls are language, menus and messages, and a good message says what happened and what to do next.
TRANSITION: Dissolve.

## SEGMENT 9 [content]: Input design and validation
### Scene 35  ·  34:50 to 35:56  ·  65 sec  ·  ~158 words
VISUAL: [side-by-side] Two columns: "Online" (a member taps Book and sees a result immediately) and "Batch" (a nightly billing file processed at two a.m.). Labels show how soon the result is needed.
MOTION: The online result appears on "immediately"; the batch file drops into a box on "later"; a clock icon swaps between them on "how soon".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "input design". Say "online" and "batch".
NARRATION: On to input design. Input is how data gets into the system, either structured, such as item numbers, dates and amounts, or unstructured, such as comments. Three principles guide it. First, online versus batch. Online input is processed as it is entered, so the user gets feedback right away. Batch input is gathered and processed later. The choice depends on how soon someone needs the result. A member booking a class needs to know right now whether the seat is theirs, so booking has to be online. A nightly billing run for renewals can be batch, because no one is waiting at a screen for it. This choice has design consequences. Online input needs a screen that responds and validates in the moment. Batch input needs a careful way to report problems afterward, because the person who entered a record may be long gone when the error shows up, and an error nobody sees is the worst kind.
TRANSITION: Dissolve.

### Scene 36  ·  35:56 to 37:04  ·  69 sec  ·  ~166 words
VISUAL: [whiteboard] The Pulse whiteboard adds an input list: "member signs up on own phone" with a tick, "associate retypes a paper form" with a cross, "scan a booking code at the door" with a tick, "type a booking reference" with a cross.
MOTION: Ticks and crosses appear on "capture data at the source"; a keystroke counter drops on "minimize keystrokes"; the counter lands on a low number on "selecting".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "capture data at the source".
NARRATION: Second principle, capture data at the source. Collect data where it first appears, ideally from the person who knows it, and avoid copying it from paper to screen later. Each copying step is a chance for a typo, and it adds cost with no value. At Pulse, a member who fills in their own sign-up form on their phone is better than an associate retyping a paper form at the desk. A scan of a booking code at the door beats typing a booking reference. The case packet already complains that front-desk staff re-enter the same member information in two systems, and that is this problem. Third principle, minimize keystrokes. Every typed character costs time and invites an error. Prefer selecting to typing. Fill in what the system already knows, such as the home studio. Set sensible defaults, such as today's date. A form that asks for fewer things is a form that gets finished, and an unfinished sign-up is a member Pulse does not get.
TRANSITION: Dissolve.

### Scene 37  ·  37:04 to 38:13  ·  69 sec  ·  ~167 words
VISUAL: [side-by-side] Three control panels: text box (emergency contact name), number field (class capacity), selection controls (radio for tier, drop-down for studio, date picker for start date). Under the selection panel a note: "a value that cannot be typed cannot be mistyped".
MOTION: Panels slide in on "text", "numbers" and "selection"; the note appears on "cannot be mistyped".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "radio buttons", "check boxes", "drop-down lists".
NARRATION: Input controls come in three families. Text boxes take free text or values with no fixed list: a name, an emergency contact, a note on an equipment issue. Number fields take numeric values, and where you can, they should refuse letters at the keyboard. The class capacity on the manager's schedule screen is a number field. Selection controls offer a choice from a known set: radio buttons, check boxes, drop-down lists, sliders and date pickers. The membership tier, the studio, the class type and the start date all belong here. Selection controls deserve the most attention, because they are the strongest form of validation there is. A value that cannot be typed cannot be mistyped. If the member picks Premium from a list, nobody can enter Premum. Radio buttons suit a few choices that should all be visible, a drop-down suits a longer list, and a date picker beats a text box every time, since it also settles the question of which format the date is in.
TRANSITION: Dissolve.

### Scene 38  ·  38:13 to 39:22  ·  69 sec  ·  ~166 words
VISUAL: [diagram-build] The figure w12a-validation-chain.svg builds: five gates in a row, each with a Pulse failing value, with a bracket underneath splitting the first three from the last two.
MOTION: Gates open one at a time on "completeness", "format", "range", "consistency" and "database compatibility"; the bracket draws on "need only the field".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Say each check name clearly. Say "database compatibility".
NARRATION: Even with good controls, some bad data will arrive, so the system checks what it accepts. Five checks, applied in this order, cover most cases. Completeness asks whether a required value is present. An email left blank fails it. Format asks whether the value is the right kind of thing in the right shape. Kai dot lee at example fails, because there is no at sign. Range asks whether the value falls inside the allowed limits. A membership start date last month fails, and so does a class capacity of four hundred. Consistency asks whether the value agrees with other fields in the same transaction. A freeze that ends before it starts fails. And database compatibility asks whether the value fits what is already stored. An email address that already has a Pulse account fails. Look at the figure and notice the pattern. The first three checks need only the field in front of you. The last two need something else, another field or stored data.
TRANSITION: Dissolve.

### Scene 39  ·  39:22 to 40:35  ·  73 sec  ·  ~176 words
VISUAL: [whiteboard] A freeze-request form on the whiteboard with three fields. For each field a row appears: the rule, the check type, where it runs, and the exact message.
MOTION: Rows build on "freeze end date"; the browser and server tags land on "browser" and "server"; the message line types out on "choose the date".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "freeze end date". Say the date as "May first, twenty twenty-six".
NARRATION: A validation design is a table, and every row has four parts: the rule, the check type, where it runs, and the message. Here is a row for the freeze end date. It is required, a completeness check, and the message is Choose the date the freeze should end. It must be a real date, a format check, and the message is Enter the date as year, month, day, for example, May first, twenty twenty-six. And it must come after the freeze starts, a consistency check, which needs another field, so it runs on the server, with a message that says the freeze starts on the date shown, so the end date must be later. Good messages share three traits. They say what is wrong, they say how to fix it, and they keep what the user typed, so only the broken part needs repair. A message that clears the whole form makes the correction cost more than the original entry, and people give up. Compare that with Invalid input, which has none of the three.
TRANSITION: Dissolve.

### Scene 40  ·  40:35 to 41:46  ·  71 sec  ·  ~171 words
VISUAL: [flow-animation] A request path: a form in a browser, a green tick for the first three checks, then the request arrow reaching the server box; a second arrow from a script bypasses the browser and also reaches the server; the server runs all five checks on both.
MOTION: The first arrow draws on "instant feedback"; the second arrow draws on "without ever touching the form"; the server box lights up on "repeat every check".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "browser" and "server".
NARRATION: Where do the checks run? The first three, which need only the field, can run in the browser, which gives the member instant feedback while typing. That is a courtesy, and a good one. But the browser is not a safe place to rely on. A request can reach the server without ever touching your form, from a script or a modified page, and then none of the browser checks have run. So the server must repeat every check, all five. Browser checks are for the user's convenience. The server checks are the ones the system trusts. Consistency and database checks cannot run in the browser anyway, since they need other fields or stored data, such as the list of registered emails. In the widget's Validation tab you can type a value into a Pulse field and see which of the five checks pass, fail or do not apply, with a strong message and a weak one side by side. The dates and limits there are made up for the exercise.
TRANSITION: Dissolve.

### Scene 41  ·  41:46 to 42:01  ·  15 sec  ·  ~37 words
VISUAL: [slide] Four-line recap card: "Online or batch. Capture at the source. Minimize keystrokes. Five checks, server repeats all."
MOTION: Lines build on "online", "source" and "five checks".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Input design chooses online or batch, captures data at the source and minimizes keystrokes. Selection controls prevent bad values. Five checks guard the rest, completeness, format, range, consistency and database, and the server always repeats them.
TRANSITION: Dissolve.

## SEGMENT 10 [pause]: Pause and try: which check failed?
### Scene 42  ·  42:01 to 44:31  ·  150 sec  ·  ~73 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] A card with four rejected form values to match to a validation check, and a countdown ring.
MOTION: The four values appear one at a time on "four values"; the ring fills across the pause on "one hundred twenty seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Say the check names clearly.
NARRATION: Pause the video and try this. Four values were rejected at Pulse. One, a class capacity of four hundred, when the limit is forty. Two, a freeze ending before it starts. Three, an email that already has an account. Four, the date March ninth typed where year, month, day is expected. Name the check that failed in each, and say whether the browser alone could catch it. You have one hundred twenty seconds.
PAUSE: 120
QUESTION: For each rejected value, name the check that failed and say whether the browser alone could have caught it. (1) A class capacity of 400 when the allowed range is 1 to 40. (2) A freeze request whose end date is before its start date. (3) A sign-up using an email address that already has a Pulse account. (4) A start date typed as "March ninth" into a field that expects YYYY-MM-DD.
REVEAL: (1) Range: needs only the field and its limits, so the browser can catch it, and the server repeats it. (2) Consistency: it compares two fields, so it is checked once both are known, and the server must enforce it. (3) Database compatibility: it needs the stored list of accounts, so only the server can catch it. (4) Format: the shape is wrong, the browser can catch it, and the server repeats it.
TRANSITION: Dissolve.

### Scene 43  ·  44:31 to 45:40  ·  69 sec  ·  ~167 words
VISUAL: [side-by-side] Left: the four values with tags. Right: the five-gate chain with the matching gate lighting up and a small label reading "browser" or "server".
MOTION: Gates light on "range", "consistency", "database" and "format"; the browser or server label slides in beside each.
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Say each check name.
NARRATION: Here is the walkthrough. A capacity of four hundred is a range failure. The value is a perfectly good number, just outside the limits, and the field alone is enough to catch it. A freeze that ends before it starts is a consistency failure. Each date is fine by itself. The problem is that they contradict each other, so the check needs both fields. An email that already has an account is a database compatibility failure, and only the server holds the account list, so the browser alone cannot catch it. And March ninth typed into a field that wants year, month, day is a format failure. Two quick lessons. First, a value can pass the earlier checks and still fail a later one, which is why the order matters and why you run all five. Second, if you reached for the check by looking at the number, ask the better question. What does the check need to know? The answer tells you where it can run.
TRANSITION: Cut.

## SEGMENT 11 [content]: Output design
### Scene 44  ·  45:40 to 46:44  ·  64 sec  ·  ~154 words
VISUAL: [side-by-side] Two outputs of the same data. Left: a studio manager's morning list of today's classes, one line each. Right: a corporate weekly comparison of fill rate and no-show rate across four studios.
MOTION: The manager's list highlights on "decide in thirty seconds"; the corporate table draws on "compare studios"; a question mark labeled "who reads it" appears on "usage".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "output design". Say "understand how the report will be used".
NARRATION: Last of the three mechanisms is output design. Output is whatever the system produces, on a screen, on paper, as a message or in another format. Three principles apply. The first is to understand how the report will be used. Ask who reads it, what decision it supports, how often, and whether they will read it carefully or glance at it. The same Pulse data feeds two quite different outputs. A studio manager checking the morning wants a short list of today's classes that tells them in half a minute what needs attention. Corporate wants a weekly comparison of fill rates and no-show rates across all four studios, to see where to act. Give the manager the corporate table and they will not read it. Give corporate the manager's list and they cannot compare anything. Before you design a report, find the person who will read it, and ask what they will do next.
TRANSITION: Dissolve.

### Scene 45  ·  46:44 to 47:49  ·  65 sec  ·  ~156 words
VISUAL: [side-by-side] Left: a dense wall of every one hundred sixty weekly classes. Right: an exception report listing the five classes under thirty percent full, with the most important number at the top.
MOTION: The wall of rows scrolls past on "one hundred sixty classes"; it collapses to five rows on "exception report"; the key number enlarges on "most important figure first".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "information load". Label thirty percent as illustrative.
NARRATION: Second principle, manage information load. More is not better. Give the reader what the decision needs, in a sensible order, with the most important figure first and the detail available on request. Group related things, use clear headings, and show totals so nobody has to add numbers up in their head. The case packet says Pulse runs about one hundred sixty classes a week across the four studios. Corporate does not need to read all of them to find the handful that are in trouble. An exception report lists only the items outside a normal range, for example classes under some chosen fill threshold, or equipment out of service longer than a chosen number of days. The thresholds are choices for the business to make, and the report should show them. An exception report manages load by design, which is why it earns its place next to the detailed and summary reports in every analyst's toolbox.
TRANSITION: Dissolve.

### Scene 46  ·  47:49 to 48:53  ·  65 sec  ·  ~156 words
VISUAL: [chart] Two line charts of the same no-show data. Left: the vertical axis starts at eleven percent and the line looks like a collapse. Right: the axis starts at zero with the target range from six to eight percent shaded.
MOTION: The left line plunges on "looks dramatic"; the axis labels redraw on "zero"; the shaded target band slides in on "context".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "bias". Label the data as illustrative.
NARRATION: Third principle, minimize bias. Design choices can mislead without anyone telling a lie. Take a chart of the Pulse no-show rate. The case packet says it is about twelve percent now, with a target of six to eight percent once a real waitlist and reminders exist. If the vertical axis starts at eleven percent, a small improvement looks like a collapse and the audience feels more progress than there is. If the axis starts at zero and the target band is shaded, the same data tells an honest story: better, and not yet there. Reports can mislead by omission too. Showing only the best studio's numbers hides the rest, and a summary without the count behind it hides how small the sample is. Show the scale honestly, show the context needed to read a number, and let the reader judge. An analyst who designs outputs is shaping decisions, which is a responsibility, not a styling choice.
TRANSITION: Dissolve.

### Scene 47  ·  48:53 to 50:00  ·  67 sec  ·  ~161 words
VISUAL: [side-by-side] Five output cards: Detailed report, Summary report, Exception report, Turnaround document, Graph, each with a Pulse example thumbnail.
MOTION: Cards appear on "detailed", "summary" and "exception"; a loop arrow connects the turnaround card back to an input box on "returns as input".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "turnaround document".
NARRATION: Output comes in five common forms. A detailed report lists individual records, such as today's roster for one class with every booking and its status. A summary report gives totals and groupings without every record, like weekly fill rate and no-show rate by studio. An exception report shows only items outside a normal range. A turnaround document is an output that comes back later as an input. The nice Pulse example is the equipment inspection sheet. It is printed, the coordinator walks the floor and marks what is broken, and then the sheet is entered or scanned back in. It replaces the paper binder with something the system can read. And a graph shows trends or comparisons visually. Choose the graph for the question: a line for change over time, bars for comparison across studios, and always label the axes and units. Whichever form you pick, go back to the first principle. Who reads this, and what will they do next?
TRANSITION: Dissolve.

### Scene 48  ·  50:00 to 50:14  ·  14 sec  ·  ~35 words
VISUAL: [slide] Three-line recap card: "Know how it will be used. Manage the information load. Minimize bias. Detailed, summary, exception, turnaround, graph."
MOTION: Lines build on "used", "load" and "bias".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling.
ROLE: recap
NARRATION: Recap. Output design starts from how the report will be used, manages information load and minimizes bias. The common forms are detailed, summary, exception, turnaround and graph, chosen for the question the reader needs answered.
TRANSITION: Dissolve.

## SEGMENT 12 [example]: Pulse Fitness worked example: redesigning the check-in console
### Scene 49  ·  50:14 to 51:26  ·  72 sec  ·  ~173 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard: the draft console flow on the left as six boxes in a chain (blank search, Search, member record, Bookings tab, select class, Process), with a click counter. On the right, the UC-06 main flow and its two alternates.
MOTION: The six boxes chain together on "six clicks"; the UC-06 flow appears on "use case six"; two alternates slide in on "walk-in" and "frozen membership".
AVATAR: Voice-only over the whiteboard.
CAPTION NOTES: Say "use case six", "UC-06 Check In at Front Desk". Spell "Process".
NARRATION: Let's go back to Mia at the Riverside desk and redesign her console from the use case. Start with the draft, six clicks from a blank search box to a finished check-in, with a Process button that is always enabled. Now the source material, use case six, Check In at Front Desk. The main flow says the associate selects the member from today's class roster. The system verifies the booking is Confirmed and the class has not started. The system marks the booking CheckedIn and shows a confirmation. Two alternate flows matter just as much. Two A, the member has no booking today, so the system offers a walk-in booking, or says so if the class is full. Two B, the membership is frozen or cancelled, so check-in is blocked until that is resolved. Step one of the process gives us three scenarios from these. A, check in a booked member. B, handle a walk-in. C, a member whose plan is frozen. Every design decision from here must serve one of those three.
TRANSITION: Dissolve.

### Scene 50  ·  51:26 to 52:34  ·  68 sec  ·  ~164 words
VISUAL: [diagram-build] A two-screen navigation structure builds on the whiteboard: Roster for today (with class selector across the top) and Walk-in booking form, with a double arrow between them. Click counts are labeled: check-in one, walk-in two.
MOTION: The roster screen draws on "opens on today's roster"; the walk-in screen draws on "one form"; the click badges appear on "one tap" and "two clicks".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "navigation structure". Say "three-click rule".
NARRATION: Step two, the navigation structure. The new console has two screens. The first opens on today's roster for the studio where the tablet is installed, already loaded, with a class selector across the top. The associate does not search first. The people they need are on screen. Checking in a booked member is one tap on a Confirmed row. The second screen is a single walk-in booking form, which opens from the same row, completes, and returns to the roster. Two screens, two routes, every scenario inside the three-click rule. Compare that with the draft, which hid the same task behind six clicks and a tab called Bookings. Now the arithmetic that motivates all this. A studio sees about one hundred eighty check-ins on a weekday. Saving even two clicks on each removes about three hundred sixty clicks a day at one studio, every day, for people who are already busy. The saving is real, and it is mostly invisible until a line forms.
TRANSITION: Dissolve.

### Scene 51  ·  52:34 to 53:42  ·  68 sec  ·  ~164 words
VISUAL: [side-by-side] Left: the standards sheet with three lines highlighted (status words from Booking states, primary button on the right, message pattern). Right: the roster with rows showing Confirmed, Waitlisted, CheckedIn and NoShow, and a frozen member's row reading "Membership frozen".
MOTION: Status words highlight on "same words as the member app"; the primary button slides to the right edge on "right"; the frozen row reveals on "in words and color".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell the Booking states exactly.
NARRATION: Step three, the standards, and this is where the earlier lectures pay off. The status words on the roster come straight from the Booking state machine, so rows read Confirmed, Waitlisted, CheckedIn and NoShow, and never a new synonym. The member app, the console and the manager's report all speak the same language. The primary button is always on the right. Messages follow one pattern, what happened and then what to do. Now apply the scenarios. A member with no booking today, scenario B, does not get an enabled check-in button that is bound to fail. The row action becomes Walk-in booking, which is the navigation principle of preventing the mistake. A member whose plan is frozen, scenario C, shows Membership frozen on the row, in words as well as color, and a help message points to renewal. Nothing is left to guess, and nothing can be started that will fail. The associate never reads an error, because the design does not offer one.
TRANSITION: Dissolve.

### Scene 52  ·  53:42 to 54:52  ·  70 sec  ·  ~169 words
VISUAL: [whiteboard] The walk-in form builds on the whiteboard with four fields: Member, Class, Seat availability, Membership status. Beside each, the validation table fills in: control, check type, where it runs, message.
MOTION: Rows build on "member chosen from search"; the check tags appear on "completeness", "database check" and "consistency"; the server badge lands on "server repeats".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "walk-in booking form". Say each check name.
NARRATION: Step four turns to input. The walk-in form has four fields, and each gets a validation row. The member is chosen from a search, never typed in full, so a malformed value cannot be entered, and completeness is checked in the browser. The class is picked from a list, a selection control, so nothing can be mistyped. Whether a seat is available is a database compatibility check, because only the system knows the current booking count, and the server decides it inside the booking itself. Whether the membership is active is a consistency check against the member's record, and again the server owns it. Every one of those checks is repeated on the server. The browser can grey out the Save button early, but only the server says yes. The messages come from the pattern. If the class has filled between the screen loading and the tap, the associate sees This class just filled. Offer the waitlist? That says what happened and what to do next, in plain words.
TRANSITION: Dissolve.

### Scene 53  ·  54:52 to 55:59  ·  68 sec  ·  ~164 words
VISUAL: [side-by-side] Left: the old end-of-day output, a single long list of every booking. Right: the new exception report titled "Bookings never checked in, by class" with five rows, and a small audit sheet of principle scores before and after.
MOTION: The long list scrolls on "every booking"; it collapses to the exception report on "never checked in"; the audit sheet bars rise on "after".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "exception report". Label the scores as teaching device.
NARRATION: Last, the output. At closing time, the studio manager wants to know which bookings were never checked in, because those become no-shows, and the case packet says the no-show rate is about twelve percent against a target of six to eight. A single long list of every booking would bury the answer. So the console produces an exception report, titled in words that say what it holds, Bookings never checked in, grouped by class, with the count at the top. That is output design at work: understand the use, manage the load, show the number honestly. Now audit the whole design against the six principles. Layout, three areas, same places. Content awareness, a title that names the studio and day. Aesthetics, space between rows and words beside color. User experience, obvious on day one for a new associate, fast on day ten for a regular. Consistency, Booking state words everywhere. Minimal effort, one tap. Every design decision traces to a scenario and a principle.
TRANSITION: Dissolve.

## SEGMENT 13 [mistakes]: Common mistakes
### Scene 54  ·  55:59 to 57:03  ·  64 sec  ·  ~154 words
VISUAL: [side-by-side] Left card: "Interface comes last" with a red cross and a calendar showing the final week. Right card: "I just don't like it" with a red cross, beside a corrected note reading "Consistency: Held versus Confirmed".
MOTION: The red crosses stamp on "decoration" and "I don't like it"; the corrected note slides in on "name the principle".
AVATAR: Picture-in-picture bottom-right, direct.
CAPTION NOTES: Spell "three-click rule".
NARRATION: Let's close the technical content with the mistakes that cost marks and cost projects. First, treating the interface as decoration to add at the end, or treating rules of thumb like the three-click rule as laws. The interface comes from your use cases and models, so it is designed and tested early and in rounds, and fewer clicks is not better if every click confuses. Second, judging a screen with I like it or it looks messy instead of naming the principle that is broken and the fix. Without the principle, two reviewers cannot agree, and the designer does not know what to change. Compare it with Held versus Confirmed, which is a consistency defect with an obvious repair. If you write an audit on an exam, give the defect, the principle and the fix, in that order, in one sentence each. That small habit is the difference between a comment and a finding.
TRANSITION: Dissolve.

### Scene 55  ·  57:03 to 58:08  ·  65 sec  ·  ~157 words
VISUAL: [side-by-side] Left: a Book button on a full class with a red cross; right: the Join Waitlist replacement with a green check. Below: a form with a browser tick and a server box, crossed out with the note "browser only".
MOTION: The live button crosses out on "live when the action cannot succeed"; the server box lights on "must repeat"; the five check names stack on "all five".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "browser only".
NARRATION: Third, leaving a button live when the action cannot succeed, and then explaining the failure afterward. Prevent the mistake by changing the control. A full class gets Join Waitlist, not a Book button that opens an error. Fourth, validating only in the browser, or running one or two of the five checks and calling it done. Remember what the browser can and cannot see. Consistency and database checks need other fields and stored data, and any request can bypass the form, so the server must repeat every check, all five. Learn the five as a chain, completeness, format, range, consistency and database, because exam questions love to hand you a rejected value and ask which check failed. Remember the order of questions: is it there, is it shaped right, is it within limits, does it agree with the other fields, does it fit what is stored. Walk the value down the chain and the answer drops out.
TRANSITION: Dissolve.

### Scene 56  ·  58:08 to 59:11  ·  63 sec  ·  ~153 words
VISUAL: [slide] Two weak messages on the left ("Invalid input", "Booking 48213 processed, status 2") rewritten on the right ("Enter an email like name@example.com", "You're booked: Cycling, Tue 6:00 am, Riverside"). A closing note: "State the principle, the fix, and what would reverse it."
MOTION: The weak messages fade on "for the system"; the rewritten ones land on "for the person"; the closing note appears on "what would reverse it".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell the two messages.
NARRATION: Fifth, writing messages for the system and not the person. Invalid input, Error four hundred nine, Booking forty-eight thousand two hundred thirteen processed, status two. A good message says what is wrong or what happened, and what to do next, in plain words, and it keeps what the user typed. A last habit to take with you from today. When you propose a design choice, say which principle it serves, and say what would make you change it. A button on the right is not a rule until the standards sheet says so. A three-click path is not a goal until someone has checked the click counts. A design that can explain itself is easy to defend in a review, and easy to change when the facts move. And a project that has a front-desk associate in the room when the prototype is shown will find most of these problems before you do.
TRANSITION: Dissolve.

## SEGMENT 14 [summary]: Summary and what comes next
### Scene 57  ·  59:11 to 60:16  ·  65 sec  ·  ~156 words
VISUAL: [slide] A summary card with six lines: interface is the system and three mechanisms, six principles, the process, navigation, input with five checks, output.
MOTION: Lines build one at a time on "six principles", "four steps", "five checks" and "output".
AVATAR: Full-screen presenter, steady and encouraging.
CAPTION NOTES: Say "H C I" as the letters, then the full phrase.
NARRATION: Let's pull it together. To users, the interface is the system, and the human-computer interaction layer defines how people navigate, enter data and receive results. Six principles guide the design. Layout, content awareness and aesthetics shape how a screen looks. User experience, consistency and minimal user effort shape how it feels to use. The process is driven by use cases and repeated in rounds: use scenarios, navigation structure, interface standards, a prototype, then evaluation. Navigation prevents mistakes, simplifies recovery and keeps one grammar order, using language, menus and messages. Input follows online or batch, capture at the source and minimal keystrokes, with five validation checks that the server always repeats. Output starts from how the report will be used, manages information load and minimizes bias. And every one of those choices should trace to a scenario and a principle you can name. That is the standard I would like you to hold your own wireframes to.
TRANSITION: Dissolve.

### Scene 58  ·  60:16 to 61:13  ·  57 sec  ·  ~138 words
VISUAL: [slide] Preview card for Lecture twelve B, "Wireframes", showing three small frames of increasing detail and a checklist icon. Badges read "Lab six" and "Assignment six".
MOTION: The three frames build on "low, mid and high fidelity"; the checklist ticks on "checklist"; the badges appear on "Lab six".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Say "lecture twelve B". Say "wireframes".
NARRATION: Next time is lecture twelve B, on wireframes. Wireframes are the main tool for step four of the process, and they are how you will show the screens we specified today. We will cover what a wireframe is for, the difference between low, mid and high fidelity, the habits that make a wireframe useful, and a checklist you can use to review your own. Come ready to take the check-in console from today's activity and sketch it. Lab six, the wireframe and form validator, is assigned this week, and Assignment six builds on the same interface work, so the thinking you did today feeds both. The week overview has the due dates. Before then, open the audit widget once more, and try the Validation tab with a few values of your own. See you in the next lecture.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Human-computer interaction layer: interface principles, navigation, input and output", Week 12 Lecture A
- The three mechanisms with Pulse examples: navigation (menu, Book, Cancel booking), input (sign-up form, freeze request, capacity), output (class list, confirmation, utilization report)
- The six principles in one line each, from layout to minimal user effort, plus the three-area layout labels navigation, work, status
- Booking state vocabulary: Requested, Confirmed, Waitlisted, CheckedIn, Completed, Cancelled, NoShow, and the mismatch Held, OK, Active
- Click arithmetic: one hundred eighty check-ins, two extra clicks, three hundred sixty wasted clicks (labeled illustrative)
- The four-step process with the evaluation loop: use scenarios, navigation structure, interface standards, prototype
- UC-06 Check In at Front Desk main flow and alternate flows 2a and 2b
- Navigation principles: prevent mistakes, simplify recovery, consistent grammar order; control families language, menus, messages; five message types
- Input principles: online or batch, capture data at the source, minimize keystrokes; control families text, numbers, selection
- The five validation checks with failing values: blank email, kai.lee at example, past start date, freeze ending before it starts, email already registered
- Output principles and forms: usage, information load, bias; detailed, summary, exception, turnaround, graph
- Pause cards: name the principle, and which check failed
- Closing preview: Lecture 12B Wireframes, Lab 06, Assignment 6

## ASSETS NEEDED
- Export the four diagrams from the site: w12a-screen-layout.svg, w12a-design-process.svg, w12a-navigation-structure.svg and w12a-validation-chain.svg
- Screen-record the ui-audit widget: the Audit tab (click defect six, choose Minimal user effort, view the revised screen and the audit sheet) and the Validation tab (type a freeze end date before the start, then an already-registered email)
- Build the running Pulse Fitness whiteboard: the draft console chain, the UC-06 flow, the two-screen navigation structure, the walk-in validation table and the closing exception report
- Animated flows: the cancel confirmation sequence, the browser-versus-server request path, and the online versus batch contrast
- B-roll or illustrations: a front-desk tablet with a line of members, a phone held in one hand with a thumb zone, a paper equipment inspection sheet, a manager's close-of-day report

## CHAPTER LIST
- 00:00 Cold open: Two clicks too many at Riverside
- 01:10 What you will be able to do
- 02:07 The interface is the system
- 07:01 Layout, content awareness and aesthetics
- 13:00 User experience, consistency, minimal effort and the audit
- 18:57 Pause and try: name the principle
- 22:00 The interface design process
- 29:00 Navigation design
- 34:50 Input design and validation
- 42:01 Pause and try: which check failed?
- 45:40 Output design
- 50:14 Pulse Fitness worked example: redesigning the check-in console
- 55:59 Common mistakes
- 59:11 Summary and what comes next

