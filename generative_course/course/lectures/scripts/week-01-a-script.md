# Week 01 · Lecture A script: Welcome, how the course works, and the Pulse Fitness case

STATUS: deck-based
WORDS: 7884
RUNTIME: 58:22

## SEGMENT 1 [cold-open]: A Saturday morning at the front desk
### Scene 1  ·  00:00 to 00:50  ·  50 sec  ·  ~121 words
VISUAL: [slide] Title card "IST 420 Systems Analysis and Design", then a simple illustrated front-desk counter at the Riverside studio with a phone held out across it and a printed class roster beside it.
MOTION: Title builds in on "Saturday morning"; the phone slides across the counter on "holding her phone"; a red question mark appears over the roster on "her name is not on it".
AVATAR: Full-screen presenter for the first sentence, then voice-only over the illustration. Warm, direct, a little wry.
CAPTION NOTES: Spell "Riverside" exactly. Spell out "IST 420" as "I S T four twenty" only in the narration; captions show "IST 420".
NARRATION: It is Saturday morning at the Riverside studio, and the front desk is in trouble. A member is holding her phone out across the counter. She booked the seven o'clock cycling class yesterday, and the app confirmed it. But the instructor's printed roster says the room is full, and her name is not on it. Behind her, two more members are waiting with the same kind of story. The associate on duty is a part-time student who started three weeks ago, and she is typing the same member details into two different systems, neither of which agrees with the other. Nobody here is careless. Everybody is using the tools they were given. Those tools were simply never designed to work together.
TRANSITION: Cut.

### Scene 2  ·  00:50 to 01:38  ·  48 sec  ·  ~116 words
VISUAL: [avatar-only] Presenter full screen, with a lower-third reading "Welcome to IST 420".
MOTION: Lower-third slides in on "systems analyst"; it holds through the end of the scene.
AVATAR: Full-screen presenter, confident and friendly, looking straight at camera.
CAPTION NOTES: Spell "Pulse Fitness" exactly. Show "IST 420" in captions.
NARRATION: That small scene is the reason an entire profession exists. Somebody has to understand how a problem like this really works before anyone writes a line of software. That somebody is the systems analyst, and learning to think like one is what this course is for. Welcome to I S T four twenty, Systems Analysis and Design. Over [[plan:weeks_word]] weeks you will take a company in trouble, called Pulse Fitness, and analyze and design the system that rescues it. Today is orientation. First we map the course and explain how it runs. Then we spend the second half of the hour getting to know Pulse, because you are going to live inside its problems all semester.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 3  ·  01:38 to 02:31  ·  53 sec  ·  ~129 words
VISUAL: [slide] Four numbered objective cards appear one at a time, each with a one-line summary.
MOTION: Cards build in one by one on "First", "Second", "Third" and "fourth".
AVATAR: Picture-in-picture bottom-right, calm and organized.
CAPTION NOTES: Spell "Pulse Fitness". Hyphenate "out-of-scope" only in on-screen text.
NARRATION: By the end of this hour you should be able to do four things. First, describe how the course is organized, including the weekly rhythm, the graded components, and the policies that shape your workload. Second, compute a course grade from component scores, using the weights and the rule for dropping your lowest quizzes. Third, summarize the Pulse Fitness case: the company, its three disconnected tools, the eight month deadline, and the scope and hard limits of the new system. And fourth, read a case the way an analyst does, sorting each statement into fact, estimate, assumption, constraint, excluded item, or open decision, and naming the person it affects. None of that needs technical background. It needs careful reading, and careful reading is exactly the skill we are practicing.
TRANSITION: Push.

## SEGMENT 3 [content]: What a systems analyst does, and what this course is for
### Scene 4  ·  02:31 to 03:19  ·  47 sec  ·  ~114 words
VISUAL: [whiteboard] A whiteboard titled "Pulse Fitness" starts empty. Three rough complaints appear as sticky notes on the left: "members double-book", "the numbers never match", "the old tool is going away". A box labeled "precise shared understanding" waits on the right.
MOTION: Sticky notes drop in on "double-book", "never match" and "going away"; an arrow sweeps from the notes to the box on "turns those rough descriptions".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Spell "double-book". This whiteboard is the running Pulse Fitness board; it keeps growing through the lecture.
NARRATION: Every information system starts as a problem that somebody can only describe roughly. A front-desk associate says members keep double-booking. A manager says the numbers never match. An owner says the old tool is going away and something has to replace it. The systems analyst turns those rough descriptions into a precise understanding that everyone shares, and then helps the team move from that understanding to a design. Those two halves have names. Analysis is working out what the system must do. Design is deciding how it will do it. Notice the order. You cannot choose the how until you are sure about the what, and most failed projects got that order wrong somewhere.
TRANSITION: Cut.

### Scene 5  ·  03:19 to 04:14  ·  55 sec  ·  ~133 words
VISUAL: [side-by-side] Left column "Not quite the analyst" shows two figures, a programmer who also talks to people and a business person who also writes some database queries. Right column "The analyst" shows a figure standing between a business icon and a build icon with arrows in both directions.
MOTION: Left figures fade on "not the programmer"; the right figure and arrows draw in on "translation in both directions".
AVATAR: Picture-in-picture bottom-right, direct and reassuring.
CAPTION NOTES: Spell "business analyst", "product analyst", "solutions analyst".
NARRATION: People sometimes picture the analyst as a programmer who also talks to people, or a businessperson who also knows some database queries. Neither is quite right. The analyst has a skill of their own, made of three parts. The first is structured investigation, which means asking the right people the right questions and noticing what they leave out. The second is careful modeling, which means writing down what you learned in a form precise enough that two people cannot read it differently. The third is translation in both directions, so the business hears its own needs described accurately, and the builders get instructions they can act on. The job title varies. You will see business analyst, product analyst, solutions analyst and others. The skill travels with you under every one of those titles.
TRANSITION: Dissolve.

### Scene 6  ·  04:14 to 05:06  ·  53 sec  ·  ~127 words
VISUAL: [slide] A horizontal four-step path labeled Frame, Discover, Model, Design and deliver. Each step has two or three keywords underneath.
MOTION: Steps light up in turn on "frame", "discover", "model" and "design and deliver".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "feasibility". Expand "UML" later, not here.
NARRATION: Here is the shape of the course as four moves. The first move is to frame a project. You learn what a system actually is, how technology fits into society and organizations, what a feasibility study asks, and how development methodologies differ. The second move is to discover requirements, which means interviewing, observing and surveying the people who will live with the system. Both of those moves happen before a single diagram. The third move, modeling, is where diagrams arrive. The fourth is design and delivery, where the model becomes architecture, data storage, screens, tests, and finally a system that real people use on a real Saturday morning. Each move depends on the one before it, which is why the course is built the way it is.
TRANSITION: Cut.

### Scene 7  ·  05:06 to 05:58  ·  52 sec  ·  ~126 words
VISUAL: [diagram-build] Three small UML thumbnails assemble one at a time: a use-case diagram with a Member actor and a "Book a class" ellipse, a class box named Booking with two attributes, and a tiny state diagram with Requested and Confirmed. Each gets a question underneath.
MOTION: Thumbnails appear on "use-case diagram", "class diagram" and "state machine"; questions fade in under each on "who does what", "what things exist" and "how it changes".
AVATAR: Picture-in-picture bottom-right, curious.
CAPTION NOTES: Expand "UML" as "Unified Modeling Language" on first use. Spell "use-case".
NARRATION: When we model, we use the Unified Modeling Language, or U M L. U M L is not a method and not a process. It is a notation, a standard family of diagrams, and different diagrams answer different questions about the same system. A use-case diagram answers who does what with the system. A class diagram answers what things the system has to keep track of, such as members, bookings and class sessions. Behavioral diagrams, including state machine diagrams, answer how things happen and how they change over time. A booking, for example, is requested, then confirmed, and might later be cancelled. No single diagram is the model. The model is what the diagrams say together, and you will build all of them for Pulse Fitness.
TRANSITION: Dissolve.

### Scene 8  ·  05:58 to 06:51  ·  53 sec  ·  ~127 words
VISUAL: [slide] Book cover placeholder for the textbook beside a simple sentence "one vocabulary from the first interview to the last test". Below it, the word Booking appears three times in a row, tagged Interview, Model, Code.
MOTION: Textbook slides in on "Dennis, Wixom and Tegarden"; the word Booking repeats across three tags on "same Booking".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Dennis, Wixom and Tegarden". Mention that chapter numbers vary by edition.
NARRATION: One more choice shapes the whole course. We take an object-oriented approach. That means we describe a system as a set of collaborating things, a member, a booking, a class session, instead of as boxes of processing connected by arrows of data. The practical payoff is a single vocabulary that survives the entire project. The booking you discover in an interview in Week four is the same booking that appears in a class diagram in Week six, the same booking whose life you draw in Week seven, and the same booking a developer builds. The anchor textbook is Systems Analysis and Design by Dennis, Wixom and Tegarden. Chapter numbers shift between editions, so each lecture page lists its readings, and you should confirm them against your copy.
TRANSITION: Cut.

### Scene 9  ·  06:51 to 07:10  ·  19 sec  ·  ~47 words
VISUAL: [slide] Recap card titled "Recap: the analyst and the course" with three bullets.
MOTION: Bullets appear on "analysis", "design" and "one vocabulary".
AVATAR: Full-screen presenter, brisk.
CAPTION NOTES: None beyond standard spellings.
ROLE: recap
NARRATION: To recap. A systems analyst turns rough problems into precise understanding. Analysis decides what the system must do, and design decides how. The course moves from framing, to discovering, to modeling, to designing and delivering, and it uses one object-oriented vocabulary and one family of diagrams throughout.
TRANSITION: Dissolve.

## SEGMENT 4 [content]: The course map
### Scene 10  ·  07:10 to 08:01  ·  51 sec  ·  ~123 words
VISUAL: [diagram-build] The course-map diagram builds from the top: week numbers one to fifteen and finals, then nothing else yet.
MOTION: Numbers count across on "[[plan:weeks_word]] weeks"; the word Finals appears on "finals week"; an A and a B stack under each week number on "two lectures".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Show diagram w01a-course-map.svg. Spell "gap-filled".
NARRATION: Now the map itself. The semester has [[plan:weeks_word]] weeks, plus finals week. Every week has two lectures, called A and B, so there are [[plan:lectures_word]] sessions in all. Week nine is special. Lecture A is a midterm review, and lecture B is the exam session itself, which means twenty-nine of the [[plan:lectures_word]] sessions are narrated lectures like this one. I should be straight with you about something. Eleven of those [[plan:lectures_word]] sessions were drafted without a class deck behind them. They are marked as gap-filled drafts until an instructor has reviewed them, and the badge at the top of each lecture page tells you which kind you are looking at. You deserve to know how finished the material in front of you is.
TRANSITION: Cut.

### Scene 11  ·  08:01 to 08:50  ·  49 sec  ·  ~119 words
VISUAL: [diagram-build] The upper band of the course map appears: Foundations over weeks one and two, Plan and discover over three and four.
MOTION: The Foundations block slides in on "Foundations"; the Plan and discover block slides in on "plan and discover".
AVATAR: Voice-only over the diagram.
CAPTION NOTES: Spell "Krupczak". Expand "SDLC" if shown, as "systems development life cycle".
NARRATION: Read the map from the top. The upper band groups the weeks into movements. Foundations is Weeks one and two. Week one is today and next lecture: what technology and systems are, and what an information system is. Week two widens the lens to society and organizations, asking why some technologies are adopted and others are not, and how technology and society shape each other. Then comes Plan and discover, Weeks three and four. Week three introduces the project life cycle, the work of deciding whether a project is worth doing, and the role of the analyst. Week four compares development methodologies, and then turns to requirements determination, which is the craft of finding out what people really need.
TRANSITION: Push.

### Scene 12  ·  08:50 to 09:41  ·  51 sec  ·  ~123 words
VISUAL: [diagram-build] The Model block grows across weeks five to eight, with four small diagram icons popping above it: use case, class, activity-and-sequence, state machine.
MOTION: The Model block extends on "Model"; icons pop in on "use-case", "class", "activity" and "state machine".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "use-case", "state machine", "verification".
NARRATION: Next is the Model movement, Weeks five through eight, and it is the heart of the course. Week five finishes the requirements story and starts the use-case diagrams that show who uses the system for what. Week six is class diagrams, the structure of the things your system keeps track of. Week seven is behavior: activity diagrams and sequence diagrams for processes and interactions, and state machine diagrams for how one thing changes over its life. Week eight starts the bridge toward design. You check your models against each other, meet ideas such as layers, coupling and cohesion, and compare the options for getting the system built. By the end of Week eight you will have modeled a real system from several angles.
TRANSITION: Dissolve.

### Scene 13  ·  09:41 to 10:30  ·  48 sec  ·  ~117 words
VISUAL: [diagram-build] The Midterm block appears alone over Week nine, then Design over weeks ten to thirteen, Build and deliver over fourteen and fifteen, and Final over the finals column.
MOTION: Midterm block pulses on "midterm"; Design extends on "Design"; Build and deliver slides in on "build and deliver".
AVATAR: Voice-only over the diagram.
CAPTION NOTES: Spell "human-computer interaction". Expand "HCI" if shown.
NARRATION: Week nine stands alone. It is the midterm, and it covers Weeks one through eight. After that comes the Design movement, Weeks ten to thirteen. Week ten is class and method design, including design patterns. Week eleven is how a system stores and retrieves its data. Week twelve is the human-computer interaction layer, which means screens, navigation and wireframes. Week thirteen is physical architecture: where the system actually runs, in server rooms, on devices and in the cloud. Build and deliver is Weeks fourteen and fifteen. Week fourteen covers construction and testing. Week fifteen covers installation, converting from the old system, and the human work of organizational change. Finals week closes the term with a cumulative exam.
TRANSITION: Cut.

### Scene 14  ·  10:30 to 11:26  ·  56 sec  ·  ~135 words
VISUAL: [screen-recording] The lecture page's "course-map" widget. The viewer clicks Find the busiest week, the chart highlights week six, and the details panel lists lectures, due items and the Pulse Fitness focus.
MOTION: The cursor presses the button on "Find the busiest week"; the column highlight lands on "week six"; the stack of bars is outlined on "in progress".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Name the widget "course-map". Say "labs" and "assignments" as separate words.
NARRATION: Below the movements, the map shows what you hand in. Look at how the bars overlap. A bar starts in the week an item is assigned and ends in the week it is due, so at any moment several are usually in progress at once. The page has an interactive version of this map. Press Find the busiest week, and the chart picks the column with the tallest stack of items in progress. Click any week and you see its two lectures, what is due, what is newly assigned, whether there is a quiz, and what part of the Pulse Fitness case you will be working on. You can switch labs or assignments off to see how each one changes the load. I want you to use that widget to plan, not just to look.
TRANSITION: Cut.

### Scene 15  ·  11:26 to 11:45  ·  19 sec  ·  ~47 words
VISUAL: [slide] Recap card titled "Recap: the map".
MOTION: Five movement chips line up on "movements".
AVATAR: Full-screen presenter, brisk.
CAPTION NOTES: None.
ROLE: recap
NARRATION: To recap. [[plan:Weeks_word]] weeks and finals week, two lectures each, grouped into foundations, plan and discover, model, design, and build and deliver. The midterm sits in Week nine and the final in finals week. Deliverables overlap, so more than one is usually in progress at a time.
TRANSITION: Dissolve.

## SEGMENT 5 [pause]: Pause and try: the busiest week
### Scene 16  ·  11:45 to 14:03  ·  138 sec  ·  ~44 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] Course map diagram on the left, a countdown timer on the right.
MOTION: Countdown ring starts on "Pause the video".
AVATAR: Voice-only, then silence.
CAPTION NOTES: Show the question as on-screen text.
PAUSE: 120
QUESTION: Using the course map, which week has the most labs and assignments in progress at once, and which of those items are actually due that week?
REVEAL: Week 6 has four items in progress: Lab 01, Lab 02, Assignment 03 and Assignment 04. Only Lab 01 and Assignment 03 are due that week. Lab 02 and Assignment 04 are newly assigned.
NARRATION: Pause the video and try this. Look at the course map and find the week with the tallest stack of labs and assignments in progress. Then say which of those items are due that week and which have only just been assigned. Two minutes.
TRANSITION: Cut.

## SEGMENT 6 [content]: How a week works
### Scene 17  ·  14:03 to 15:05  ·  62 sec  ·  ~150 words
VISUAL: [diagram-build] The course-map diagram returns with the Week 6 column highlighted. Four bars in that column are outlined: L1, L2, A3 and A4. Two of them, L1 and A3, get a "due" tag; L2 and A4 get a "new" tag.
MOTION: The Week 6 column highlights on "Week six has the tallest stack"; the due tags land on "Lab zero one and Assignment three"; the new tags land on "brand new".
AVATAR: Picture-in-picture bottom-right, pleased to give the answer.
CAPTION NOTES: Spell "Lab 01", "Lab 02", "Assignment 03", "Assignment 04" in captions.
NARRATION: Here is the answer. Week six has the tallest stack. Four items are in progress: Lab zero one, Lab zero two, Assignment three and Assignment four. But only two of them are due that week, Lab zero one and Assignment three. Lab zero two and Assignment four are brand new, assigned in Week six itself. Now think about a student who starts each item only when it is due. In Week six that student has a lab and an assignment landing at the start of class, two new items arriving, and a weekly quiz. Meanwhile the student who started Assignment three back in Week five, when it was assigned, walks into Week six with most of it finished. The workload on paper is identical. The experience is completely different. So here is the first rule of the course. Work starts when an item is assigned, not when it is due.
TRANSITION: Cut.

### Scene 18  ·  15:05 to 16:03  ·  58 sec  ·  ~139 words
VISUAL: [slide] A "lecture bundle" graphic: a page icon, a video icon, a script-and-transcript icon, an interactive-diagram icon, a check-yourself icon with a green tick, and a team icon marked "30 minutes".
MOTION: Icons pop in one at a time on "lecture page", "narrated video", "check yourself" and "team activity".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "check yourself" as two words.
NARRATION: Now, what does a normal week look like? Each lecture arrives as a bundle. There is a lecture page, which holds the full notes and is what you are reading along with right now. There is a narrated video of about an hour, with a script and a transcript, so you can search it or read it instead of listening. The page includes interactive diagrams you can play with, three to five check yourself questions that give instant feedback and are never graded, and a thirty minute team activity on Pulse Fitness. The check yourself questions are your cheapest practice. If you can answer them without scrolling back up, you are probably ready for the quiz. If you cannot, the explanation under each answer tells you which section to reread, so you never have to guess where to look.
TRANSITION: Dissolve.

### Scene 19  ·  16:03 to 17:05  ·  62 sec  ·  ~150 words
VISUAL: [slide] A quiz card showing "About ten questions, two lectures, shuffled each attempt", with four small labels: multiple choice, multiple answer, numeric, short answer. A smaller card beside it reads "Weekly discussion prompt".
MOTION: Format labels slide in on "multiple choice", "multiple answer", "numeric" and "short answer"; the discussion card fades in on "weekly discussion prompt".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Canvas". Say "Week nine" and "Week fifteen" for the no-quiz weeks.
NARRATION: Quizzes come next. There are thirteen, one in most weeks. There is none in Week nine, the midterm week, and none in Week fifteen. Each quiz has about ten questions drawn from both lectures of that week, in a mix of multiple choice, multiple answer, numeric and short answer formats. Questions come in two or three variants, and the order of questions and answers is shuffled on every attempt, so the person next to you has a different quiz. Everything is graded automatically in the browser. Short answers are checked against keyword rules, and when the rules cannot decide, the answer is flagged for an instructor to read instead of being guessed at. Quizzes cannot be taken late. That sounds harsh, but it is balanced by dropping your two lowest scores. Alongside the quizzes there is a weekly discussion prompt on Canvas, a short written post that counts toward participation.
TRANSITION: Cut.

### Scene 20  ·  17:05 to 18:12  ·  67 sec  ·  ~162 words
VISUAL: [timeline] A horizontal strip showing the [[plan:labs_word]] labs as chips along the weeks: Lab 00 in Week 1, then Labs 01 to 06 spread through Weeks 5 to 13, each with a short name.
MOTION: Chips drop onto the strip on "Lab zero zero", "use-case model validator", "class diagram checker" and "data access layer".
AVATAR: Picture-in-picture bottom-right, reassuring.
CAPTION NOTES: Spell "Python" and "SQLite". Expand "autograder" as "automatic grader" on first use.
NARRATION: Now labs, and I know the word Python makes some people nervous. There are [[plan:labs_word]] labs. Lab zero zero is setup, graded credit or no credit, and due in Week one. Its only job is to prove that your computer can run Python and the automatic tests, so any problem shows up now and not in Week five. The other six build small tools of the kind analysts and developers genuinely use. They include a use-case model validator, a class diagram checker, a state machine engine, a coupling and cohesion analyzer, a minimal data access layer over SQLite, and a form validator for a wireframe. You do not need to be a strong programmer. Every lab comes with starter code, an automatic grader you can run as many times as you like, and a reference solution released after the due date. About seventy percent of lab points come from the tests, and thirty percent from code quality and a short write up.
TRANSITION: Dissolve.

### Scene 21  ·  18:12 to 19:15  ·  63 sec  ·  ~152 words
VISUAL: [flow-animation] Six assignment cards connect left to right with arrows, each titled with its focus: Feasibility and charter, Requirements plan, Use-case model, Class diagram, Architecture and data, UI and conversion. A single "Pulse Fitness" banner runs underneath all six.
MOTION: Cards chain together on "follow the project in order"; a red ripple travels along the arrows on "an early mistake does not stay small".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "feasibility". Expand "UI" as "user interface" if shown.
NARRATION: Assignments are where the Pulse Fitness case becomes your own work. There are six, and they follow the project in order. Assignment one is a feasibility analysis and project charter. Assignment two is a requirements determination plan and findings. Assignment three is a use-case model. Assignment four is a class diagram. Assignment five covers architecture and data design. Assignment six is a user interface design plus an installation and conversion plan. Each is a short document graded against a rubric you can read in advance. Because they build on each other, an early mistake does not stay small. A wrong assumption in Assignment one can leak into the use cases in Assignment three and the classes in Assignment four. That is realistic, because real projects work that way, and it is a good reason to read the case carefully, which is where we are heading in the second half of this hour.
TRANSITION: Cut.

### Scene 22  ·  19:15 to 19:38  ·  23 sec  ·  ~56 words
VISUAL: [slide] Recap card titled "Recap: a week".
MOTION: Four lines appear on "lecture bundle", "quizzes", "labs" and "assignments".
AVATAR: Full-screen presenter, brisk.
CAPTION NOTES: None.
ROLE: recap
NARRATION: To recap. A lecture is a page, a video, interactive diagrams, ungraded practice and a team activity. Quizzes are about ten shuffled questions, graded automatically. Labs build small Python tools with an automatic grader. Assignments follow the Pulse project in order. And the rule that governs all of it is simple. Start when work is assigned.
TRANSITION: Dissolve.

## SEGMENT 7 [content]: How grades add up, and the policies behind them
### Scene 23  ·  19:38 to 20:30  ·  52 sec  ·  ~126 words
VISUAL: [chart] A single horizontal stacked bar totalling one hundred percent, split into Quizzes 10, Assignments 25, Labs 25, Midterm 15, Final 20, Participation 5, with each segment labeled.
MOTION: Segments grow in from left to right on "Weekly quizzes", "Assignments", "Labs", "midterm and final" and "Participation"; a bracket over Assignments plus Labs lands on "fifty percent".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Show percentages as numerals in the chart. Spell "midterm".
NARRATION: Let us do the arithmetic everybody wants. Six components make up your grade, and the weights add to one hundred percent. Weekly quizzes are ten percent. Assignments are twenty five percent, about four point one seven percent each. Labs are also twenty five percent. Lab zero zero is worth one percent as credit or no credit, and each of the six other labs is worth four percent. The midterm is fifteen percent and the final is twenty percent. Participation and discussion is the last five percent. Now look at the bracket. Labs and assignments together are half of your grade, and they are the part where you do the work of an analyst on the Pulse case. The two exams together are only thirty five percent.
TRANSITION: Cut.

### Scene 24  ·  20:30 to 21:31  ·  61 sec  ·  ~147 words
VISUAL: [side-by-side] Left panel "Quizzes": thirteen small squares with the two lowest crossed out, leaving eleven. Right panel "Exams": two cards, Midterm with Weeks 1 to 8, 75 minutes, about 40 items; Final with cumulative, 110 minutes, about 60 items, about 65 percent from Weeks 9 to 15.
MOTION: Two squares cross out on "lowest [[plan:quiz_drop_word]] are dropped"; the exam cards slide in on "midterm" and "final"; a percentage ring fills on "sixty five percent".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "Weeks nine through fifteen".
NARRATION: Quizzes carry a drop rule. There are thirteen, the lowest [[plan:quiz_drop_word]] are dropped, and the best [[plan:quizzes_counted_word]] count toward that ten percent. Each counted quiz is therefore worth a little under one percentage point of your final grade. Treat the drop rule as insurance, not as a plan. It covers one rough week and one missed week. A student who skips two quizzes on purpose has spent the insurance before anything went wrong. The midterm is in Week nine, lasts seventy five minutes, has about forty questions, and covers Weeks one through eight. The final is in finals week, lasts a hundred and ten minutes, has about sixty questions, and is cumulative, but roughly sixty five percent of its points come from Weeks nine through fifteen. You may bring one double-sided page of notes to the midterm, with no devices, and two double-sided pages to the final.
TRANSITION: Dissolve.

### Scene 25  ·  21:31 to 22:26  ·  55 sec  ·  ~132 words
VISUAL: [slide] A participation card split in two halves: "Discussion, 3 percent: 13 prompts, 12 count" and "In-class activity, 2 percent: scored out of 25 each lecture".
MOTION: The two halves slide apart on "two halves"; a small calendar tick appears on "made up within a week".
AVATAR: Picture-in-picture bottom-right, warm.
CAPTION NOTES: Spell "excused absences".
NARRATION: Participation is five percent, and it has two halves. Discussion is three percent. There are thirteen weekly prompts, twelve posts count, and the lowest one is dropped. The in-class half is two percent. Every lecture has a thirty minute team activity on Pulse Fitness, scored out of twenty five using a rubric printed right on the lecture page, so you know in advance what full credit looks like. Attendance is expected. Excused absences, such as illness, university travel, religious observance or a family emergency, do not count against you, and a missed activity can be made up within a week for full credit. If you pile up four or more unexcused absences on days with a graded activity, the in-class portion goes down. Tell your instructor ahead of time whenever you can.
TRANSITION: Cut.

### Scene 26  ·  22:26 to 23:34  ·  68 sec  ·  ~164 words
VISUAL: [whiteboard] A worked grade calculation written line by line for a made-up student: quizzes 85 percent gives 8.5; assignments 88 percent gives 22.0; labs 1 plus 21.6 gives 22.6; midterm 78 percent gives 11.7; final 82 percent gives 16.4; participation 90 percent gives 4.5; total 85.7, band B.
MOTION: Each line writes itself on "eight and a half", "twenty two", "twenty two point six", "eleven point seven", "sixteen point four" and "four and a half"; the total circles on "eighty five point seven".
AVATAR: Voice-only over the whiteboard.
CAPTION NOTES: Show the arithmetic as numerals. Label the student "hypothetical".
NARRATION: Let me run the numbers for a made-up student so you can see the pieces combine. Her best [[plan:quizzes_counted_word]] quizzes average eighty five percent. Ten points times point eight five gives eight and a half. Her assignments average eighty eight percent, and twenty five times point eight eight gives twenty two. In labs she gets full credit on Lab zero zero, one point, and averages ninety percent on the other six, which together are worth twenty four points, so twenty one point six, for twenty two point six in all. Her midterm is seventy eight percent, which is eleven point seven out of fifteen. Her final is eighty two percent, sixteen point four out of twenty. Participation is ninety percent of five, four and a half. The total is eighty five point seven. On the scale, a B runs from eighty three to eighty six point nine, so that is a B. Grades are not curved. The instructor may adjust them upward, never downward.
TRANSITION: Cut.

### Scene 27  ·  23:34 to 24:36  ·  63 sec  ·  ~152 words
VISUAL: [timeline] A timeline from "Due" to "+24 h", "+48 h", "+72 h", with deductions of 10, 20, 30 percent stepping up and a hard stop after 72 hours. A marker at "+30 h" shows an assignment worth 85 points dropping to 68.
MOTION: Deduction steps appear on "ten percent", "twenty percent" and "thirty percent"; the marker slides to thirty hours on "thirty hours late".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "extension". Say "forty eight hours" clearly.
NARRATION: Next, late work. Assignments and labs are accepted up to seventy two hours late, and the penalty is ten percent of the score you earned for every twenty four hours or part of a day. Take an assignment that earns eighty five points and is handed in thirty hours late. Thirty hours crosses two of those periods, so it loses twenty percent of eighty five, which is seventeen, leaving sixty eight. Past seventy two hours, submit anyway, because a late submission at the end of the term may still earn up to half credit, once, at the instructor's discretion. Quizzes cannot be late at all, and exam makeups are for documented, university recognized conflicts arranged in advance. If you need more time, ask at least forty eight hours before the deadline. A first extension of up to seventy two hours is granted routinely, with no penalty. Asking early is the whole trick.
TRANSITION: Dissolve.

### Scene 28  ·  24:36 to 25:41  ·  64 sec  ·  ~155 words
VISUAL: [side-by-side] Left panel "Allowed with attribution": labs and assignments, with a sample AI use note showing tool, what I asked, what I changed. Right panel "Not allowed": quizzes and exams.
MOTION: The sample note types in on "tool, what you asked, what you changed"; the right panel stamps on "not allowed".
AVATAR: Picture-in-picture bottom-right, serious but not stern.
CAPTION NOTES: Expand "AI" as "artificial intelligence" on first use.
NARRATION: Now academic integrity and artificial intelligence. Assignments and exams are individual work unless they say otherwise. You may talk through the approach to a lab with a classmate, but the code and the write up you submit must be your own, and you must never share solution files. Generative A I tools are allowed on labs and assignments, with attribution. Attribution means a short A I use note that says which tool you used, what you asked it for, and what you changed. They are not allowed on quizzes or exams. And here is the line that matters most. You are responsible for everything you hand in. If a tool produces a diagram or an answer you cannot explain in your own words, that is treated as an integrity problem, not as a defense. The reason is professional, not suspicious. An analyst who cannot explain a model cannot defend it in front of a client.
TRANSITION: Cut.

### Scene 29  ·  25:41 to 26:41  ·  60 sec  ·  ~145 words
VISUAL: [slide] A simple "support" card with four lines: time, email, grade questions, accommodations.
MOTION: Lines appear on "nine hours a week", "one business day", "twenty four hours" and "not retroactive".
AVATAR: Picture-in-picture bottom-right, warm.
CAPTION NOTES: Spell "Student Disability Resources". Expand "SDR" only if shown.
NARRATION: Last in this section, time and support. A three credit course expects about nine hours a week in total, roughly two and a half in class and six and a half outside it, on reading, quizzes, labs, assignments and discussion. Weeks with a major deliverable run higher, and now you know which weeks those are. Email is the main channel, with a reply within one business day, Monday to Friday, and the course code in the subject line. If you want a grade reviewed, wait twenty four hours after it posts, then email within a week saying exactly what you want looked at. Accommodations go through Student Disability Resources, and the sooner you share your letter, the better, because accommodations are not retroactive. If life gets hard, deadlines can be adjusted for genuine emergencies. Tell your instructor as much or as little as you like.
TRANSITION: Dissolve.

### Scene 30  ·  26:41 to 27:06  ·  25 sec  ·  ~61 words
VISUAL: [slide] Recap card titled "Recap: grades and policies".
MOTION: Lines appear on "six components", "best [[plan:quizzes_counted_word]]", "ten percent per day" and "with attribution".
AVATAR: Full-screen presenter, brisk.
CAPTION NOTES: None.
ROLE: recap
NARRATION: To recap. Six components, with labs and assignments carrying half. The best [[plan:quizzes_counted_word]] of [[plan:quizzes_word]] quizzes count, and participation has its own drop rule. Late work loses ten percent a day for up to three days. A I is allowed with attribution on labs and assignments, never on quizzes or exams. And the syllabus is the authority if anything here differs.
TRANSITION: Push.

## SEGMENT 8 [content]: Meet Pulse Fitness: the company and the problem
### Scene 31  ·  27:06 to 28:05  ·  59 sec  ·  ~143 words
VISUAL: [diagram-build] The Pulse Fitness one-pager builds from the top: the company banner, then four studio boxes, then a dashed fifth box labeled Northside.
MOTION: The banner slides in on "founded in 2014"; the four studio boxes appear on "Riverside, Uptown, Harbor and Eastgate"; the dashed Northside box fades in on "planned to open".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Show diagram w01a-pulse-one-pager.svg. Spell "Riverside", "Uptown", "Harbor", "Eastgate", "Northside", "Pilates". Expand "HIIT" as "high-intensity interval training".
NARRATION: Now meet the company you will spend the term with. Pulse Fitness is a boutique fitness studio chain founded in 2014, with four locations in a mid-size metro area: Riverside, Uptown, Harbor and Eastgate. It has roughly nine thousand active members, about two thousand to twenty six hundred per studio. Members do three kinds of things there. They take group classes, in yoga, cycling, high-intensity interval training, strength and Pilates. They book personal training. And they use open equipment access. A fifth studio, Northside, is planned to open in about ten months, and that fact will quietly shape a lot of later decisions, because a system that works for four studios but needs a rebuild to add a fifth is not a good system. One more point. Pulse is fictional, invented for this course, so any resemblance to a real chain is coincidence.
TRANSITION: Cut.

### Scene 32  ·  28:05 to 29:01  ·  56 sec  ·  ~135 words
VISUAL: [chart] A simple bar chart of staff roles: front-desk associates about 20, instructors about 35, personal trainers about 12, equipment coordinators 4, studio managers 4, corporate team 4. Next to it, three big numbers: about 40 classes per studio per week, capacity 20, about 160 classes in all.
MOTION: Bars rise on "front-desk associates", "instructors" and "personal trainers"; the three big numbers count up on "forty classes" and "one hundred sixty".
AVATAR: Voice-only over the chart.
CAPTION NOTES: Label every figure "about". The corporate team is the owner and general manager, two operations staff and one bookkeeper.
NARRATION: Let us put numbers on the operation. Each studio runs about forty group classes a week, with an average capacity of twenty. Across four studios that is about one hundred sixty classes a week. On the staffing side there are roughly twenty front-desk associates, about thirty five instructors, mostly part-time or contract, about twelve personal trainers, four equipment and facilities coordinators, one per studio, four studio managers, and a small corporate team of an owner and general manager, two operations staff and one bookkeeper. Front-desk check-ins run about one hundred eighty per studio on a typical weekday and about two hundred fifty at weekends. Do the multiplication on that weekday figure and you get roughly seven hundred twenty check-ins across the chain, handled mostly by part-time students, using whatever the software lets them do quickly.
TRANSITION: Dissolve.

### Scene 33  ·  29:01 to 30:03  ·  62 sec  ·  ~150 words
VISUAL: [side-by-side] Four stakeholder cards with a quote-style attitude each: Instructors "Loyal, but wary of corporate software"; Front desk "Fast turnover, must be quick to learn"; Studio managers "Want visibility"; Corporate "Wants one picture". Beside each, a small tag showing the hidden requirement.
MOTION: Cards flip to reveal tags on "a requirement in disguise"; the instructor card highlights on "personal followings".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Spell "stakeholder".
NARRATION: The numbers are only half the picture. The culture matters just as much. Instructors are loyal to the Pulse brand, but skeptical of anything called corporate software. Several have built personal followings on the current consumer booking app, so they worry that a new system will disrupt their regulars. Front-desk associates are mostly part-time college students, so turnover is high, and they need software they can learn within a shift, not in a training course. Studio managers want visibility that corporate cannot give them today, and corporate wants one picture of the whole business. Why spend a minute on this? Because every one of those attitudes is a requirement in disguise. If instructors will not use the schedule view, it does not matter how elegant it is. If the front desk cannot learn check-in quickly, lines form on Saturday morning. An analyst who only reads the numbers will miss that.
TRANSITION: Cut.

### Scene 34  ·  30:03 to 31:06  ·  63 sec  ·  ~153 words
VISUAL: [flow-animation] Three boxes in a row: ClassSpot (booking), FitBill (billing), Binder and spreadsheet (equipment), with dashed "no link" gaps between them. A front-desk figure below sends identical "member details" tokens up into ClassSpot and FitBill, one after the other.
MOTION: The three boxes appear on "ClassSpot", "FitBill" and "paper binder"; two identical tokens fly up on "the same details"; the gaps flash on "none of them talks".
AVATAR: Voice-only over the animation.
CAPTION NOTES: Spell "ClassSpot" and "FitBill" exactly, each one word with capitals as shown.
NARRATION: Now the heart of the problem. Pulse runs on three tools, and none of them talks to the others. Membership billing runs on FitBill, a package built mainly for taking payments. Class booking runs on ClassSpot, a consumer scheduling app that was never designed for a business with several locations. And equipment condition lives in a paper binder at each studio, plus a spreadsheet that gets updated now and then. Look at what that means for the front desk. When someone joins, the associate keys the member's details into one system, and then keys the same details into another, because nothing passes them along. Every duplicate entry is a chance for a typo, and every typo is a chance for the kind of mismatch we saw at the start, where the app said yes and the roster said no. Three tools, no connections, and a human being acting as the cable between them.
TRANSITION: Dissolve.

### Scene 35  ·  31:06 to 32:08  ·  62 sec  ·  ~149 words
VISUAL: [timeline] A countdown bar labeled "ClassSpot small-business tier ends: month 8" with the months one to eight as ticks. Below it, three callouts: "No real waitlist", "No cross-studio view", "About 150 complaints a month; about 12 percent no-shows".
MOTION: The month ticks fill in on "eight months"; callouts drop in on "double-book", "silently overfill" and "twelve percent".
AVATAR: Picture-in-picture bottom-right, serious.
CAPTION NOTES: Say "about" before every estimated figure. Spell "no-show".
NARRATION: Here is the part with a clock on it. ClassSpot is discontinuing its small business tier in eight months. After that date, Pulse has no booking system unless it has already moved to something else. Even before then the tool is hurting. It has no real waitlist and no view across studios, so members double-book, popular classes silently overfill, and the front desk fields an estimated one hundred fifty or more complaints a month about booking. The class no-show rate is about twelve percent, and part of the reason is that there is no reliable cancellation and waitlist flow. If a member cannot easily release a place, and the next person cannot easily take it, a seat sits empty while someone else is turned away. Notice the words estimated and about. The case itself is telling you these numbers are approximate. We will come back to why that matters.
TRANSITION: Cut.

### Scene 36  ·  32:08 to 33:02  ·  54 sec  ·  ~130 words
VISUAL: [side-by-side] Left: a paper binder icon with "about 35 major items per studio" and "about 140 across four studios". Right: a map of four studio dots plus a dashed fifth and sixth, labeled "one system that scales".
MOTION: The binder count ticks up on "about one hundred forty"; the dashed fifth and sixth dots appear on "fifth and eventually a sixth".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Mention that the sixth location is a corporate hope, not a plan.
NARRATION: Two more pressures complete the picture. First, equipment. Each studio keeps equipment condition in that binder and an occasionally updated spreadsheet. Corporate cannot see what is broken, what is under warranty, or what needs replacing across the chain, and members sometimes discover a broken machine before staff do. There are about thirty five major items per studio, treadmills, bikes, racks, benches and specialty machines, so about one hundred forty across four studios, all tracked on paper. Second, growth. The Northside studio cannot sensibly launch on this patchwork, and corporate wants one system that can scale to a fifth and eventually a sixth location. So the project is not only fixing today's complaints. It is also clearing the road for expansion, and that will turn out to be a design constraint.
TRANSITION: Dissolve.

### Scene 37  ·  33:02 to 33:23  ·  21 sec  ·  ~51 words
VISUAL: [slide] Recap card titled "Recap: the company".
MOTION: Four lines appear on "four studios", "hidden requirements", "three tools" and "eight months".
AVATAR: Full-screen presenter, brisk.
CAPTION NOTES: None.
ROLE: recap
NARRATION: To recap. Pulse Fitness has four studios, about nine thousand members and a fifth studio on the way. Its people hold attitudes that act like hidden requirements. Billing, booking and equipment run on three disconnected tools. ClassSpot's small business tier ends in eight months, and complaints and no-shows show the strain.
TRANSITION: Push.

## SEGMENT 9 [content]: The PBMS project: scope, constraints and assumptions
### Scene 38  ·  33:23 to 34:21  ·  58 sec  ·  ~141 words
VISUAL: [slide] A project card: "PBMS: Pulse Booking and Membership System". Under it an org chart: Sponsor Renee Okafor, you as systems analyst and project lead, a steering group of four studio managers, the corporate operations lead and a vendor or development partner "once selected".
MOTION: Card title builds on "Pulse Booking and Membership System"; the org chart draws top-down on "sponsor", "systems analyst and project lead" and "steering group".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand "PBMS" as "Pulse Booking and Membership System". Spell "Renee Okafor".
NARRATION: Now to the project at the center of the case. The company has launched the Pulse Booking and Membership System project, which we will call P B M S. The sponsor, the person who champions the project and holds authority to fund it, is Renee Okafor, the owner and general manager. She wants the ClassSpot deadline hit and members retained, and she is watching the budget closely. You occupy the role of systems analyst and project lead, reporting to her. Around the project sits a steering group made of the four studio managers, the corporate operations lead and, once one is chosen, a vendor or development partner. That is how real engagements look. You are not working for an abstract client. You answer to a specific sponsor, you depend on specific managers, and you must earn the trust of specific people.
TRANSITION: Cut.

### Scene 39  ·  34:21 to 35:12  ·  50 sec  ·  ~122 words
VISUAL: [diagram-build] The PBMS scope diagram builds: the system boundary rectangle appears, then the first two capability boxes, Membership management and Class scheduling and booking, with the existing payment gateway outside the boundary.
MOTION: The boundary draws on "single integrated system"; the first two boxes appear on "membership management" and "class scheduling and booking"; an arrow to the gateway draws on "integrate with an existing payment gateway".
AVATAR: Voice-only over the diagram.
CAPTION NOTES: Show diagram w01a-pbms-scope.svg. Note this is an informal block diagram, not UML. Spell "Basic, Premium and Elite".
NARRATION: What will P B M S actually be? The case describes a single integrated system with five capabilities. The first is membership management. That covers signing up, changing plans among Basic, Premium and Elite, freezing and cancelling memberships, and renewal billing. Pulse does not want to rebuild payment processing, so billing processing integrates with its existing payment gateway instead. The second is class scheduling and booking. Members get a booking experience, an app or a mobile friendly website, with real waitlists and visibility across studios. Instructors and managers get a schedule management view. Notice how directly this answers the complaints. Double booking, silent overfilling and the missing waitlist are the problems members live with today, and this capability exists to fix them.
TRANSITION: Dissolve.

### Scene 40  ·  35:12 to 36:09  ·  57 sec  ·  ~138 words
VISUAL: [diagram-build] The remaining three capability boxes appear inside the boundary: Front-desk check-in console, Equipment tracking, Reporting. A connecting band labeled "one shared set of records" runs behind all five.
MOTION: Boxes drop in on "check-in console", "equipment tracking" and "reporting"; the shared-records band slides behind them on "one system, not five".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "walk-ins". Say "personal training" in full.
NARRATION: The third capability is a front-desk check-in console. It has to support fast check-in against a member's booking, walk-ins who did not book, and check-in for personal training sessions. Fast is the keyword, because of those seven hundred or so weekday check-ins. The fourth is equipment tracking. Each studio gets an inventory of its major equipment, with condition status and maintenance history, replacing the paper binder. The fifth is reporting, so corporate can see cross-studio class fill rates, no-show rates and equipment downtime. Put the five together and notice something. They are one system, not five. A booking needs a member and a membership to check against, and a cycling class needs working bikes. That is exactly why three disconnected tools are the problem, and why the answer is one integrated system with one shared set of records.
TRANSITION: Cut.

### Scene 41  ·  36:09 to 37:10  ·  62 sec  ·  ~149 words
VISUAL: [side-by-side] Left: the "in scope" list of five capabilities. Right: the "explicitly out of scope" list of five items, in red: rebuilding card processing, public marketing website, loyalty or rewards program, franchise or multi-owner support, nutrition and wellness tracking. A speech bubble "Can we add a rewards program?" with a "logged for a future phase" stamp.
MOTION: The red list slides in on "equally important"; the speech bubble pops on "one more thing"; the stamp lands on "logged for a future phase".
AVATAR: Picture-in-picture bottom-right, slightly wry.
CAPTION NOTES: Spell "scope creep". Hyphenate "multi-owner".
NARRATION: Equally important is what the system will not do. The case is explicit. Out of scope are rebuilding payment and card processing, because Pulse keeps its existing gateway, a public marketing website, a loyalty or rewards points program, support for franchises or multiple owners, since Pulse has a single owner, and nutrition or wellness tracking. These might return in a future phase, but they are not part of this one. Why write down what is not included? Because scope creep rarely arrives as a bad idea. It arrives as a good idea at the wrong time. A rewards program sounds wonderful. But every feature competes for the same eight months and the same budget. An explicit exclusion list gives you something to point at when a well meaning stakeholder asks for one more thing, and it lets you answer politely that the idea is logged for a future phase.
TRANSITION: Dissolve.

### Scene 42  ·  37:10 to 38:17  ·  67 sec  ·  ~162 words
VISUAL: [slide] Four constraint cards stacked: "Live at all studios before the ClassSpot tier ends, month 8", "One-time budget ceiling: $310,000", "No disruption to active bookings at go-live", "Add Northside without a redesign". A thin label on each: "constraint, not goal".
MOTION: Cards slide in one at a time on "month eight", "three hundred ten thousand", "phased or run in parallel" and "Northside"; a red gate icon appears across the stack on "a test every proposal must pass".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Show "$310,000" as numerals on screen. Say "three hundred ten thousand dollars" in narration.
NARRATION: Now the constraints. A constraint is a limit you did not choose. The case gives four. One, booking must be live at every studio before ClassSpot's small business tier ends, eight months after project start, and this date does not move. Two, the one time project budget ceiling is three hundred ten thousand dollars. Ongoing hosting and subscription costs are a separate operating line, outside that ceiling. Three, there must be no disruption to active bookings during go-live. Members must not lose reservations, so the switch must be phased or run in parallel, not flipped all at once. Four, the design must be able to add Northside, and later studios, without a redesign. Notice how different these are from goals. A goal such as fewer complaints can be argued about. A constraint is a test every proposal must pass. An idea that fails one of these four is not a smaller version of a good idea. It is simply not an option.
TRANSITION: Cut.

### Scene 43  ·  38:17 to 39:19  ·  62 sec  ·  ~149 words
VISUAL: [side-by-side] Left column "Constraint: imposed, must be met". Right column "Assumption: believed, must be checked". Four assumption cards fill the right column: payment gateway has a usable interface; staff have basic literacy but limited patience; build, buy or outsource not yet decided; Wi-Fi not built for a business-critical system.
MOTION: The assumption cards appear on "payment gateway", "limited patience", "not yet decided" and "enterprise grade connectivity"; a magnifying glass sweeps across the cards on "check them early".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand "API" as "application programming interface" if shown. Spell "Stripe-like".
NARRATION: Alongside the constraints are assumptions, and they are different. An assumption is something the team treats as true in order to plan, without having confirmed it. The packet lists four. The existing payment gateway, assume a Stripe like provider, has a usable programming interface, so the new system can connect to it. Front-desk and instructor staff have basic computer literacy but limited patience for complex software, so training time is a real constraint, not an afterthought. Corporate has not yet decided whether to build custom software, buy a package, or outsource, and that choice belongs to later weeks. And Wi-Fi exists at every studio but was not built for a business critical system, so the architecture should not assume enterprise grade connectivity. Each carries risk. If the gateway has no usable interface, a whole capability changes. Good analysts write assumptions down precisely so that someone can check them early.
TRANSITION: Dissolve.

### Scene 44  ·  39:19 to 40:18  ·  59 sec  ·  ~143 words
VISUAL: [chart] A horizontal bar chart of the indicative one-time costs in thousands: analysis and design 55, core build or license 140, data migration 30, front-desk hardware 18, testing and QA 25, training and change management 20, project management and contingency 22, with a total bracket at 310.
MOTION: Bars grow in order on "fifty five thousand", "one hundred forty thousand" and "thirty thousand"; the total bracket snaps to the ceiling line on "right at the ceiling".
AVATAR: Voice-only over the chart.
CAPTION NOTES: Expand "QA" as "quality assurance". Label as "indicative, one-time".
NARRATION: The case also gives an indicative cost picture that adds up to the ceiling. Analysis and design effort is fifty five thousand dollars. The core build or license is one hundred forty thousand. Data migration is thirty thousand. Front-desk hardware, tablets or kiosks for four studios, is eighteen thousand. Testing and quality assurance is twenty five thousand. Training and change management is twenty thousand. Project management and contingency is twenty two thousand. Add those up and you reach three hundred ten thousand dollars, right at the ceiling. That is worth noticing. The only cushion is the contingency, and it shares a line with project management. A plan that lands exactly on its ceiling has no slack, so any estimate that turns out too low has to be paid for by squeezing something else. You will examine this picture more closely in Assignment one.
TRANSITION: Cut.

### Scene 45  ·  40:18 to 41:18  ·  60 sec  ·  ~145 words
VISUAL: [timeline] A timeline of months one to eight with phases as bars: initiation, feasibility and planning (months 1 to 2); requirements (2 to 3); analysis (3 to 4); design-strategy decision (month 4); architecture, data and UI design (4 to 6); construction and testing (5 to 7); installation and conversion by studio (7 to 8). Below, a second row of course weeks aligned to the same phases.
MOTION: Phase bars slide in on "initiation", "requirements" and "construction"; the second row of course weeks fades in on "your semester follows the same order".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "indicative, not a schedule". Spell "conversion".
NARRATION: The packet also gives a timeline, and note the word indicative. It is not a schedule. Months one and two cover initiation, feasibility and planning. Requirements determination runs through about month three. Analysis, where you build the models, comes next, and around month four comes the decision on whether to build, buy or outsource. Architecture, data and interface design follow, construction and testing overlap them, and installation and conversion, studio by studio, finish at month eight, which is the deadline. Here is the neat part. Your semester follows the same order. Feasibility and the charter are Weeks three and four. Requirements are Weeks four and five. The models fill Weeks five through eight, with design strategy in Week eight. Design is Weeks ten to thirteen, testing is Week fourteen, and installation is Week fifteen. In effect the course compresses eight project months into [[plan:weeks_word]] weeks.
TRANSITION: Dissolve.

### Scene 46  ·  41:18 to 41:41  ·  22 sec  ·  ~54 words
VISUAL: [slide] Recap card titled "Recap: the project".
MOTION: Lines appear on "five capabilities", "out of scope", "four constraints" and "assumptions".
AVATAR: Full-screen presenter, brisk.
CAPTION NOTES: None.
ROLE: recap
NARRATION: To recap. P B M S is one integrated system with five capabilities, and a written list of exclusions. Four hard constraints act as tests every proposal must pass: the deadline, the budget, no lost bookings, and room for Northside. Assumptions are different. They are believed, not imposed, and they should be checked early.
TRANSITION: Cut.

## SEGMENT 10 [pause]: Pause and try: test a proposal
### Scene 47  ·  41:41 to 44:04  ·  144 sec  ·  ~57 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] The four proposal points on the left, the four constraint cards on the right, and a countdown timer.
MOTION: Countdown ring starts on "Pause the video".
AVATAR: Voice-only, then silence.
CAPTION NOTES: Show the question on screen as a four-line list.
PAUSE: 120
QUESTION: A vendor proposes (1) go live at all four studios in month 10, (2) a one-time cost of $280,000, (3) switching every studio over in one weekend, and (4) a design that needs a rebuild to add Northside. Check each point against the four hard constraints. Which pass?
REVEAL: Only the cost passes. Month 10 breaks the month-8 deadline, a one-weekend switch breaks the no-disruption rule (conversion must be phased or parallel), and a rebuild for Northside breaks the growth constraint. $280,000 is under the $310,000 ceiling.
NARRATION: Pause the video and try this. A vendor proposes four things. Go live at all four studios in month ten. A one time cost of two hundred eighty thousand dollars. Switching every studio over in a single weekend. And a design that needs a rebuild to add Northside. Check each against the four hard constraints. Two minutes.
TRANSITION: Cut.

## SEGMENT 11 [content]: Reading a case like an analyst
### Scene 48  ·  44:04 to 45:09  ·  65 sec  ·  ~156 words
VISUAL: [side-by-side] The four vendor points on the left with a check or cross beside each, and the matching constraint card on the right.
MOTION: Crosses land on "month ten", "single weekend" and "needs a rebuild"; the one tick lands on "two hundred eighty thousand".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Say "month eight" and "month ten" distinctly.
NARRATION: Let us check the proposal against the four constraints. Going live in month ten fails the first one. The ClassSpot tier ends in month eight, so for two months Pulse would have no booking system, and that date does not move. A one time cost of two hundred eighty thousand dollars passes the budget test, because it sits under the three hundred ten thousand dollar ceiling. Switching every studio in a single weekend fails the third constraint, because a one step flip risks losing reservations, and the case demands a phased or parallel conversion. And a design that needs a rebuild to add Northside fails the fourth. So three of the four points fail, and the one that passes is the cost. Notice what you just did. You judged a proposal by testing it against labeled statements. That only works if the statements are labeled correctly, which brings us to the last skill of the day.
TRANSITION: Cut.

### Scene 49  ·  45:09 to 46:07  ·  59 sec  ·  ~142 words
VISUAL: [whiteboard] The Pulse board gains a table with three rows, Fact, Estimate and Assumption, each with a definition, a Pulse example and a "how to treat it" note.
MOTION: Rows write in on "fact", "estimate" and "assumption"; the words "about" and "roughly" circle on "flagged by words".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "business critical" without a hyphen in narration; show hyphen on screen.
NARRATION: An analyst reads a case as a mixture of different kinds of statement, and each kind deserves different treatment. There are six labels, and we will take three at a time. A fact is verifiable and stated as certain. Pulse has four studios, named Riverside, Uptown, Harbor and Eastgate. You use facts directly. An estimate is an approximate figure, usually flagged by words like about, roughly or estimated. About thirty five major equipment items per studio is an estimate. You can reason with it, but you carry its uncertainty along, and you never quote it as if it were exact. An assumption is something believed true for planning but not confirmed. Studio Wi-Fi being basic, and not built for a business critical system, is an assumption. You record it, you test it early, and you note what breaks if it is wrong.
TRANSITION: Dissolve.

### Scene 50  ·  46:07 to 47:12  ·  65 sec  ·  ~156 words
VISUAL: [whiteboard] The board table grows three more rows: Constraint, Out of scope, Open decision, again with definition, Pulse example and treatment.
MOTION: Rows write in on "constraint", "out of scope" and "open decision"; a small warning triangle appears on "does not label every statement".
AVATAR: Picture-in-picture bottom-right, candid.
CAPTION NOTES: Spell "out of scope" as three words in narration; hyphenate on screen only when used as an adjective.
NARRATION: A constraint is a limit imposed on the project. Adding Northside without a redesign is a constraint, and you treat it as a requirement on the solution. Something out of scope is deliberately excluded. Nutrition and wellness tracking is out of scope. You do not design for it, and you log requests for a later phase. And an open decision is a choice nobody has made yet. Which vendor or development partner will do the work is an open decision, and your job is to find out who decides and by when. One honest warning. The packet does not label every statement for you. It files some open decisions under assumptions, and some numbers appear without a hedge even though they are plainly approximate. Labeling is a judgment you make, and you must be ready to explain it. Two analysts may label a borderline statement differently, and that is fine if each can give a reason.
TRANSITION: Cut.

### Scene 51  ·  47:12 to 48:14  ·  62 sec  ·  ~150 words
VISUAL: [chart] A two-axis grid, interest on the vertical axis and power on the horizontal. Dots placed and labeled: Sponsor high-high; Members high interest, low power; Front desk high interest, low power; Instructors moderate power, high interest; Studio managers high interest, moderate power; Payment gateway provider low interest, dependency marker.
MOTION: Dots drop onto the grid on "sponsor", "members" and "front-desk associates"; a dashed arrow from Members to a "cancel" label draws on "vote with their feet".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Define "interest" and "power" on screen. Spell "stakeholder".
NARRATION: Stakeholders deserve the same discipline. A simple way to start is to ask two questions about each group. How much does the system affect them? That is interest. And how much can they shape or block it? That is power. The sponsor is high on both. Members have high interest and almost no formal power, but they vote with their feet. If the booking experience gets worse, they cancel their memberships. Front-desk associates also have high interest and low formal power, yet they use the check-in console constantly, so their experience decides whether the system works on a busy Saturday. Instructors have moderate formal power and strong informal influence, because their followings are part of why members come. The payment gateway provider has little interest in the project, but it is a dependency. We will refine this roster in Assignments one and two, and in Week two's look at adoption.
TRANSITION: Dissolve.

### Scene 52  ·  48:14 to 48:33  ·  19 sec  ·  ~46 words
VISUAL: [slide] Recap card titled "Recap: reading a case".
MOTION: Six chips appear on "fact", "estimate", "assumption", "constraint", "out of scope" and "open decision".
AVATAR: Full-screen presenter, brisk.
CAPTION NOTES: None.
ROLE: recap
NARRATION: To recap. Six labels sort a case: fact, estimate, assumption, constraint, out of scope, and open decision. The label decides how you treat a statement. Stakeholders are sorted by interest and power, and the quiet ones with little formal power often decide whether a system succeeds.
TRANSITION: Push.

## SEGMENT 12 [example]: Pulse Fitness worked example: from case numbers to a problem statement
### Scene 53  ·  48:33 to 49:35  ·  62 sec  ·  ~149 words
VISUAL: [whiteboard] The Pulse board gets a new panel titled "Seats". It shows 40 classes times 4 studios gives about 160 classes; 160 times capacity 20 gives 3,200 places; a yellow tag "derived, assumes full classes".
MOTION: Numbers write on "forty", "one hundred sixty" and "three thousand two hundred"; the yellow tag lands on "I am assuming it".
AVATAR: Voice-only over the whiteboard.
CAPTION NOTES: Show "illustrative assumption" tag exactly. Expand nothing else.
NARRATION: Time for the worked example. The task is to turn the case packet's numbers into a first, quantified problem statement, labeling every number honestly. We start with seats. The packet says each studio runs about forty group classes a week, and there are four studios, so about one hundred sixty classes a week. Average capacity is twenty. One hundred sixty times twenty is three thousand two hundred class places a week. Now stop and label that number. The packet never says every class is full. I am assuming it, just for this exercise, to get a feel for scale. So three thousand two hundred is not a fact, and not even an estimate from the packet. It is a derived figure that rests on an assumption, and I will say so every time I use it. That one sentence of honesty is what separates an analysis from a guess.
TRANSITION: Cut.

### Scene 54  ·  49:35 to 50:39  ·  65 sec  ·  ~156 words
VISUAL: [chart] A bar of 3,200 places, with a 12 percent slice shaded (384 places) and two target bars at 6 percent (192) and 8 percent (256), showing the gap as 128 to 192 places returned.
MOTION: The 12 percent slice shades on "three hundred eighty four"; target bars slide in on "six percent" and "eight percent"; a bracket between them lands on "one hundred twenty eight and one hundred ninety two".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Show arithmetic: 3,200 x 0.12 = 384; 3,200 x 0.06 = 192; 3,200 x 0.08 = 256.
NARRATION: Next, no-shows. The packet gives a current no-show rate of about twelve percent. Twelve percent of three thousand two hundred is three hundred eighty four. So under our assumption, roughly three hundred eighty four booked places a week go unused. The packet also gives an industry typical target of six to eight percent for a system with a working waitlist and reminders. Six percent of three thousand two hundred is one hundred ninety two. Eight percent is two hundred fifty six. So moving from twelve percent into that target range would mean between one hundred ninety two and two hundred fifty six unused places, instead of three hundred eighty four. That frees between one hundred twenty eight and one hundred ninety two places a week for members who today cannot get them. Notice that we gave a range, because the target is a range. We did not pretend to a precision the data does not have.
TRANSITION: Dissolve.

### Scene 55  ·  50:39 to 51:45  ·  65 sec  ·  ~158 words
VISUAL: [slide] A labeled table: Item, Source, Label, Value. Rows for classes per week, capacity, places per week, no-show rate, unused places, target rate, complaints, deadline, budget.
MOTION: Rows highlight one at a time on "estimate", "derived" and "constraint"; the label column pulses on "point to its row".
AVATAR: Voice-only over the table.
CAPTION NOTES: Label column values are Estimate, Derived, Constraint exactly.
NARRATION: Let me put the labels in a table, because this is the habit I want you to copy. Classes per week, about one hundred sixty, is an estimate, since it comes from about forty per studio. Capacity of twenty is an average, so it is also an estimate. Class places, three thousand two hundred, is derived, and it assumes full classes. The twelve percent no-show rate is an estimate. Three hundred eighty four unused places is derived. The six to eight percent target is an industry typical estimate. Complaints, about one hundred fifty a month, with a target of under forty, are an estimate and a goal. The eight month deadline and the three hundred ten thousand dollar budget are constraints. If a classmate asks where any number came from, you can point to its row and answer in a sentence. That is what traceable analysis looks like, and it is exactly what your assignments will ask for.
TRANSITION: Cut.

### Scene 56  ·  51:45 to 52:41  ·  56 sec  ·  ~135 words
VISUAL: [whiteboard] The Pulse board gains a panel "Complaints": 150 down to under 40, a drop of at least 110, which is more than 73 percent. Beneath it, the three-sentence problem statement types in line by line.
MOTION: The drop arrow draws on "at least one hundred ten"; the statement types in on "Pulse Fitness must replace ClassSpot", "about twelve percent" and "without losing any existing booking".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Show 110 / 150 = 0.733. Spell "ClassSpot".
NARRATION: Now complaints. From about one hundred fifty a month to under forty is a drop of at least one hundred ten, which is more than seventy three percent. One hundred ten divided by one hundred fifty is point seven three three. With those pieces we can write a first problem statement. Pulse Fitness must replace ClassSpot at all four studios within eight months. Today, booking runs without a real waitlist or a cross-studio view. About one hundred fifty booking complaints reach the front desk each month, and about twelve percent of booked class places go unused. The new system aims to bring complaints under forty a month and the no-show rate toward six to eight percent, within a one time budget of three hundred ten thousand dollars, and without losing any existing booking at go-live.
TRANSITION: Dissolve.

### Scene 57  ·  52:41 to 53:43  ·  62 sec  ·  ~151 words
VISUAL: [flow-animation] The problem statement sits at the left. Three arrows fan out to three future artifacts: a use-case ellipse "Book a Class" with a Week 5 tag, a class box "Booking" with a Week 6 tag, and a small state machine Requested to Confirmed to CheckedIn with a Week 7 tag.
MOTION: Arrows fan out on "traced back to a sentence"; the three artifacts appear on "Book a Class", "Booking class" and "state machine".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "state machine". Booking states: requested, confirmed, waitlisted, checked in, completed, cancelled, no-show.
NARRATION: Look at what that statement does and does not do. It uses only numbers from the packet, or numbers clearly derived from them. It names the deadline and the budget as constraints, not hopes. It states targets as aims, not promises. And it says nothing about screens, databases or technology, because at this stage the analyst's job is to state the problem, not to jump to a solution. You will meet this statement again, indirectly. A use case such as Book a Class in Week five exists because of the sentence about the waitlist. A Booking class in Week six exists because bookings are what the complaints are about. And the life of a Booking, requested, confirmed, waitlisted, checked in, completed or cancelled, becomes the Week seven state machine. Every model you draw should trace back to a sentence in the case, and you should be able to say which one.
TRANSITION: Dissolve.

## SEGMENT 13 [mistakes]: Common mistakes
### Scene 58  ·  53:43 to 54:38  ·  55 sec  ·  ~133 words
VISUAL: [slide] Two mistake cards with a red cross each: "Start when it is due" with a stack of four bars, and "Treat about as exactly" with a number wearing a false decimal.
MOTION: Cards slide in on "starting work in the week it is due" and "treating about as exactly"; a red cross stamps on each on "four items".
AVATAR: Picture-in-picture bottom-right, candid.
CAPTION NOTES: None.
NARRATION: Let us close with the mistakes I most expect to see. The first is starting work in the week it is due. Deliverables overlap, and in the busiest weeks four items are in progress at once. Start when an item is assigned, and you will finish ahead of the crush instead of inside it. The second is treating about as exactly. The packet's figures are approximate, and so are the numbers derived from them. Use them for reasoning, say when a figure is derived, and never invent a number the packet does not give. If you need an assumption to do the arithmetic, as we did with full classes, label it as an assumption and say why you chose it. An invented number that sounds confident does more damage than an honest range.
TRANSITION: Cut.

### Scene 59  ·  54:38 to 55:35  ·  57 sec  ·  ~137 words
VISUAL: [side-by-side] Left: a ClassSpot date card tagged "constraint" beside a payment-gateway card tagged "assumption", with a red swap arrow between them. Right: a loudspeaker over the sponsor card while the front-desk and member cards sit quietly.
MOTION: The red swap arrow draws on "confusing a constraint with an assumption"; the loudspeaker pulses on "loudest stakeholder".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "stakeholder".
NARRATION: The third mistake is confusing a constraint with an assumption. The ClassSpot date is a constraint. The payment gateway having a usable interface is an assumption. Mix them up and you hide risk, because an assumption can be tested and, if it is wrong, changed, while a constraint cannot be negotiated. The fourth mistake is designing for the loudest stakeholder. The sponsor and the studio managers are easy to hear. Front-desk associates and members have little formal power, yet they decide whether the system works on a Saturday morning or whether memberships quietly lapse. Ask who is not in the room, and what they would say if they were. That question is a habit worth building now, because in real projects the people who are hardest to hear are often the people the system matters most to.
TRANSITION: Dissolve.

### Scene 60  ·  55:35 to 56:22  ·  48 sec  ·  ~115 words
VISUAL: [slide] A single card: "Drifting out of scope" with the five out-of-scope items greyed out and a "log it for a future phase" stamp. Beneath it, a short checklist: label it, test it, trace it.
MOTION: The out-of-scope items grey out on "loyalty program"; the checklist builds on "label it", "test it" and "trace it".
AVATAR: Picture-in-picture bottom-right, brisk.
CAPTION NOTES: None.
NARRATION: The fifth mistake is drifting out of scope. A loyalty program or a nutrition tracker may be appealing, but the case excludes them explicitly. When you catch yourself modeling one, stop, write the idea down, and move on. A good habit sits behind all five of these mistakes, and it is three small steps. Label every statement you rely on as a fact, an estimate, an assumption, a constraint, an exclusion or an open decision. Test every proposal against the constraints. And trace every model back to a sentence in the case. Do those three things consistently and you will avoid most of the errors that sink first drafts, in this course and in practice.
TRANSITION: Cut.

## SEGMENT 14 [summary]: Summary and what comes next
### Scene 61  ·  56:22 to 57:28  ·  66 sec  ·  ~159 words
VISUAL: [slide] A summary panel with three columns: How the course works, The Pulse case, Reading a case. Each column lists three short points.
MOTION: Columns build left to right on "weekly rhythm", "four studio chain" and "labeling every statement".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand "PBMS" as "Pulse Booking and Membership System" if shown.
NARRATION: Let us pull it together. IST 420 runs on a weekly rhythm of two lectures, a quiz, regular labs and assignments, and a thirty minute team activity, all pointed at one running case. Six components make up your grade, with drop rules for quizzes and discussion posts, a defined late policy, and generative A I allowed with attribution on labs and assignments but never on quizzes or exams. Because deliverables overlap, start work when it is assigned. Pulse Fitness is a four studio chain with three disconnected tools, a booking vendor ending its small business tier in eight months, a three hundred ten thousand dollar one time budget and a go-live date that does not move. P B M S is the single integrated system meant to fix that, with five capabilities in scope and a clear list of exclusions. And reading a case well means labeling every statement and keeping track of every stakeholder, including the quiet ones.
TRANSITION: Dissolve.

### Scene 62  ·  57:28 to 58:22  ·  54 sec  ·  ~131 words
VISUAL: [slide] Next-lecture card: "Lecture 1B: Fundamentals: technology, systems and information systems", with six small topic chips and a "before next time" checklist of three items.
MOTION: Topic chips appear on "form from function", "boundary, inputs and outputs" and "information system"; the checklist ticks on "start Lab zero zero".
AVATAR: Full-screen presenter, warm, closing.
CAPTION NOTES: Spell "Krupczak" and "Dennis, Wixom and Tegarden".
NARRATION: Before next time, three small jobs. Skim the first chapter of Dennis, Wixom and Tegarden, and the Krupczak reading on technological systems. Post your first discussion contribution. And start Lab zero zero, so you find any setup problem this week. Lecture one B, Fundamentals, builds the vocabulary under everything else. You will separate a technology's form from its function, learn what a system's boundary, inputs and outputs are, see how technological systems move matter, energy and information, and meet three ways of looking at an information system. You will also see what it means to integrate technology, which is really what Pulse is trying to do. A good question to bring with you. Pick a system you use every day, and decide where its boundary is. See you in lecture B.
TRANSITION: Fade out.

## ON-SCREEN TEXT INVENTORY
- Title card: "IST 420 Systems Analysis and Design" with the lecture title "Welcome, how the course works, and the Pulse Fitness case".
- Four objective cards: describe the course, compute a grade, summarize the case, read a case like an analyst.
- Course map labels: Foundations, Plan and discover, Model, Midterm, Design, Build and deliver, Final; rows for Quizzes, Labs, Assignments.
- Week 6 callout: "4 in progress, 2 due, 2 new".
- Grading bar: Quizzes 10, Assignments 25, Labs 25, Midterm 15, Final 20, Participation 5.
- Hypothetical grade calculation: 8.5 + 22.0 + 22.6 + 11.7 + 16.4 + 4.5 = 85.7, band B.
- Late-work timeline: 10, 20, 30 percent; example 85 points at 30 hours late gives 68.
- Pulse Fitness one-pager facts: four studios, about 9,000 members, Northside planned in about 10 months, three tools with no links.
- PBMS scope list (five in, five out) and the four hard constraints.
- Indicative cost bar chart totalling about $310,000.
- Six statement labels: Fact, Estimate, Assumption, Constraint, Out of scope, Open decision.
- Worked-example arithmetic: 160 x 20 = 3,200; 3,200 x 0.12 = 384; 192 to 256; 150 to under 40.
- Next-lecture card: Lecture 1B and the three "before next time" tasks.

## ASSETS NEEDED
- Export diagrams from the site: w01a-course-map.svg, w01a-pulse-one-pager.svg, w01a-pbms-scope.svg.
- Screen-record the course-map widget: press "Find the busiest week", click Week 6, toggle labs and assignments off and on.
- Simple illustrated front-desk counter scene for the cold open (phone, printed roster, associate at a keyboard), in the same flat style as the diagrams.
- Animated token flow for the three disconnected tools and the duplicate data entry at the front desk.
- Stacked grading bar and worked-grade whiteboard animation; late-work timeline graphic.
- Interest and power grid with stakeholder dots, and the six-label statement table, drawn in the whiteboard style.
- Running Pulse Fitness whiteboard file that carries the table, seat arithmetic and problem statement forward into later lectures.

## CHAPTER LIST
- 00:00 Cold open: A Saturday morning at the front desk
- 01:38 What you will be able to do
- 02:31 What a systems analyst does, and what this course is for
- 07:10 The course map
- 11:45 Pause and try: the busiest week
- 14:03 How a week works
- 19:38 How grades add up, and the policies behind them
- 27:06 Meet Pulse Fitness: the company and the problem
- 33:23 The PBMS project: scope, constraints and assumptions
- 41:41 Pause and try: test a proposal
- 44:04 Reading a case like an analyst
- 48:33 Pulse Fitness worked example: from case numbers to a problem statement
- 53:43 Common mistakes
- 56:22 Summary and what comes next

