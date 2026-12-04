# Week 04 · Lecture B script: Requirements determination

STATUS: deck-based
WORDS: 7834
RUNTIME: 57:32

## SEGMENT 1 [cold-open]: Shouting names across the lobby
### Scene 1  ·  00:00 to 01:15  ·  75 sec  ·  ~181 words
VISUAL: [slide] Title card "Requirements determination", then a stylized Uptown lobby illustration with a tablet, a queue of members and a sticky note of names.
MOTION: Title builds in on "Requirements determination"; queue figures slide in on "the lobby is full"; the sticky note pops up on "ticks them off".
AVATAR: Full-screen presenter for the first sentence, then picture-in-picture bottom-right. Warm, a little wry.
CAPTION NOTES: Spell "Pulse Fitness" and "Uptown" exactly. Keep "systems analyst" as two words.
NARRATION: It is nine fifteen on a Saturday morning at the Uptown studio, and the lobby is full. Two cycling classes start in ten minutes. A front-desk associate is standing behind a tablet that takes ages to find each member, so she does what people do when software lets them down. She calls names across the room and ticks them off on a sticky note. Now imagine you are the systems analyst, and you ask her what the new Pulse Fitness system should do. She sighs and says, just make it fast and make it work. That answer is honest, and it is nearly useless. You cannot build it, you cannot test it, and two people would read it two different ways. Today is about the craft of turning that sigh into statements a team can design against. We will learn what a requirement is, how to write one that survives scrutiny, five techniques for gathering them, and how to choose among those techniques. We will also see where storyboards, prototypes and AI assistants help, and where they can quietly hurt you.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:15 to 02:09  ·  54 sec  ·  ~131 words
VISUAL: [slide] Five numbered objectives appear one at a time on a clean card, with an Assignment 2 badge in the corner.
MOTION: Each objective builds in on its number; the badge appears on "assignment two".
AVATAR: Picture-in-picture bottom-right, steady and encouraging.
CAPTION NOTES: Spell "non-functional" with the hyphen. Expand JAD as "Joint Application Development" if it is mentioned.
NARRATION: By the end of this lecture you should be able to do five things. First, sort a requirement statement into functional, non-functional or mixed, and rewrite a vague one so that it can be tested. Second, plan and run each of the five gathering techniques, including the habits that guard against its typical bias. Third, compare the techniques on depth, breadth, integration, user involvement and cost, and defend an order for a real project. Fourth, explain what storyboarding, prototyping and AI assistance add, and what cautions come with them. Fifth, take a raw stakeholder quote and derive business, functional and non-functional requirements that trace back to their source. Assignment two, your requirements determination plan and findings, uses all five of these, and it is due at the start of week five.
TRANSITION: Cut.

## SEGMENT 3 [content]: What a requirement is, and the two kinds
### Scene 3  ·  02:09 to 03:23  ·  74 sec  ·  ~178 words
VISUAL: [slide] Definition card: "A requirement is a checkable statement about what the system must do or how well it must do it." Below it, two sentences compared side by side.
MOTION: Definition builds line by line on "written so it can be checked"; the two sentences slide in on "a dropdown lists the waitlisted members" and the second one gets a red tag reading "design".
AVATAR: Picture-in-picture bottom-right, explanatory.
CAPTION NOTES: Spell "waitlisted" as one word. No acronyms in this scene.
NARRATION: Let's start with a definition. A requirement is a statement about the system that says what it must do, or what quality it must have, written so that someone could check it. Requirements determination is the work of gathering, analyzing and documenting those statements from the people who use the system, pay for it, run it, and are affected by it. Notice the word what. Requirements answer what questions, not how questions. Compare two sentences. The front desk can see who is on the waitlist for a class. And, a dropdown lists the waitlisted members. The first states a need. The second is a screen decision that somebody smuggled in early. If you write the dropdown, you have spent a design choice that the design team might have made better. There is also a larger purpose here. At the start of the project you wrote a charter and a system request in business language. Requirements determination converts that high-level need into detailed statements, precise enough to feed models, screens, code and tests. Everything downstream stands on this list.
TRANSITION: Push.

### Scene 4  ·  03:23 to 04:27  ·  64 sec  ·  ~155 words
VISUAL: [whiteboard] A Pulse Fitness whiteboard starts a two-column board headed "Does or holds" and "How well". Four functional examples are written on the left.
MOTION: Left column fills one item at a time on "join the waitlist"; a check mark stamps beside each on "demonstrate it"; the column header glows on "does or holds".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Confirmed" and "Waitlisted" with capitals as booking states. Spell "equipment coordinator".
NARRATION: The first kind is the functional requirement. It describes something the system does, or something it must hold. It names an action, a calculation, a rule, an output or a piece of information. Here is a quick test. Could you demonstrate it by walking someone through the system? A member can join the waitlist when a class is full. You can demonstrate that. When a Confirmed booking is cancelled, the system promotes the first Waitlisted member and notifies them. You can demonstrate that too. An equipment coordinator can record that a treadmill is out of service and add a note about the fault. A studio manager can produce a report of class fill rates across all four studios. Each of these gives a user a task, or gives the organization a piece of information it needs. Functional requirements are usually the ones stakeholders volunteer first, because they describe the work they already picture themselves doing.
TRANSITION: Cut.

### Scene 5  ·  04:27 to 05:40  ·  73 sec  ·  ~177 words
VISUAL: [slide] A table of six non-functional families, with a Pulse Fitness example in each row. The right column of the whiteboard from the last scene joins it.
MOTION: Rows appear one at a time on "performance", "security" and "scalability"; the numbers in each example are highlighted on "a number and a condition".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell out WCAG as "Web Content Accessibility Guidelines" on first use. Say "ninety-nine point nine percent".
NARRATION: The second kind is the non-functional requirement. It describes how well the system must do its work, or under what conditions. Textbooks sort these into families, and the families are useful because they give you a checklist of questions to ask. Performance asks how fast, and how many at once. At Pulse Fitness, check-in takes five seconds or less for ninety-five percent of members at peak. Usability asks how easy and for whom. A new front-desk associate completes a check-in unaided after thirty minutes of training. Accessibility belongs here too, and a published standard such as the Web Content Accessibility Guidelines, level double A, gives you something to test against. Reliability asks how dependable. Security asks who may see what, and how data is protected. Scalability asks whether Northside, the fifth studio, can be added without redesigning the data model. And constraints say what the system must fit into, such as the existing payment gateway. Every number here is an illustrative target. In a real project you agree it with the people who will live with it.
TRANSITION: Dissolve.

### Scene 6  ·  05:40 to 06:47  ·  67 sec  ·  ~161 words
VISUAL: [diagram-build] The diagram w04b-quote-to-requirements.svg builds: the quote note first, then three arrows to the business, functional and non-functional boxes.
MOTION: The quote note slides in on "call names across the lobby"; arrows draw one by one on "one complaint can produce all three"; the NFR box gets a stopwatch icon on "five seconds".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "BR-1", "FR-1" and "NFR-1" as identifiers. Say "business requirement", not "BR".
NARRATION: Assignment two asks for three levels, so let's keep them straight. A business requirement states why. Members should start classes on time, so check-in must not form a queue at peak. A functional requirement states what the system does to serve that goal. The system lets an associate find a member's booking by typing the first letters of the member's name, and check them in. A non-functional requirement states the quality that makes that function acceptable. From search to confirmation, check-in takes five seconds or less for ninety-five percent of members at peak. Look at where they all came from. One complaint about calling names across the lobby produced all three. The business requirement tells you whether the solution is worth building. The functional one tells you what to build. The non-functional one tells you when the build is good enough. If you write only the middle level, you will get a system that works and that nobody wants to use.
TRANSITION: Push.

### Scene 7  ·  06:47 to 07:53  ·  66 sec  ·  ~159 words
VISUAL: [screen-recording] Screen recording of the requirement-sorter widget: a statement card, three buttons labeled Functional, Non-functional and Mixed, and the feedback panel.
MOTION: The card appears on "A member can join the waitlist"; the Mixed button pulses on "hides two requirements"; the feedback panel opens on "better wording".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Spell "requirement-sorter" with the hyphen. Say "mixed" for statements that hide two requirements.
NARRATION: Now try it yourself with the requirement sorter on the lecture page. It shows fifteen Pulse Fitness statements one at a time. Press functional, non-functional, or mixed, or drag the card onto a button. A member can join the waitlist. That is a function. Booking screens must meet the accessibility guidelines. That is a quality. Then come the tricky ones. The system lets a member book a class and shows the confirmation in under two seconds. Is that functional or non-functional? It is both, and that is the point of the mixed button. Booking a class is a function. The two second response is a performance requirement. When both ride in one sentence, a failure of either one fails the whole statement, and nobody can tell which half broke. Notice that the sorter also gives better wording for vague statements, such as the system should be user-friendly. Try all fifteen, and read the feedback on the ones you miss.
TRANSITION: Dissolve.

### Scene 8  ·  07:53 to 08:11  ·  18 sec  ·  ~44 words
VISUAL: [slide] Three-line recap card: "Requirements answer what. Functional: does or holds. Non-functional: how well. Business: why."
MOTION: Lines build on "what", "how well" and "why".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None beyond spelling "non-functional".
ROLE: recap
NARRATION: Quick recap. Requirements answer what, not how. Functional requirements say what the system does or holds. Non-functional ones say how well, with a number and a condition. Business requirements say why. One stakeholder complaint can produce all three, and mixed sentences should be split.
TRANSITION: Cut.

## SEGMENT 4 [content]: Requirement quality and best practices
### Scene 9  ·  08:11 to 09:17  ·  66 sec  ·  ~159 words
VISUAL: [slide] A checklist of seven quality traits appearing one at a time: necessary, unambiguous, singular, verifiable, feasible, free of design, traceable.
MOTION: Each trait builds in on its name; "verifiable" is highlighted on "imagine the test"; a small badge reading "ISO 29148 style" appears on "standards for requirements engineering".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "ISO IEC IEEE twenty-nine one forty-eight" as spoken. Spell "verifiable".
NARRATION: Gathering statements is only half the job. Each one has to be good enough to design and test against. Standards for requirements engineering, such as the ISO IEC IEEE twenty-nine one forty-eight standard, describe the same handful of qualities in slightly different words. Here is a practical version for this course. A good requirement is necessary, meaning someone with authority needs it. It is unambiguous, meaning two readers cannot reasonably understand it differently. It is singular, meaning one statement carries one requirement. It is verifiable, meaning you can describe a test, a measurement or a demonstration that would show it is met. It is feasible within the budget, schedule and technology you have. It is free of design. And it is traceable, meaning it has an identifier and a known source. Of these seven, verifiable does the most work. When you are unsure about a statement, imagine the test. If you cannot picture one, the statement is not finished.
TRANSITION: Cut.

### Scene 10  ·  09:17 to 10:25  ·  68 sec  ·  ~165 words
VISUAL: [side-by-side] Left, weak statements; right, stronger rewrites. Four rows: should be fast; handles waitlists; check in quickly and easy to read; use a dropdown.
MOTION: Each weak statement shakes on its problem word; the rewrite slides in on "ninety-five percent of searches", "moves the first Waitlisted booking" and "select a class session".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "Waitlisted" and "Confirmed" with capitals. Say "N F R" only if needed; prefer "non-functional".
NARRATION: Let's rewrite four weak statements. The system should be fast. Fast is a feeling. Rewrite it with a measure and a condition: class search results appear within two seconds for ninety-five percent of searches during peak hours. Next, the system handles waitlists. The verb is far too broad to test. Rewrite it as behavior: when a Confirmed booking is cancelled and the class has Waitlisted bookings, the system moves the first Waitlisted booking to Confirmed and notifies the member. Notice that this matches the waitlist behavior you will model later as a transition in the booking life cycle. Third, the front desk can check members in quickly and the screen is easy to read. That is two requirements, one of them vague. Split it. Fourth, use a dropdown to choose the class. That is a design decision wearing a requirement costume. Say the need instead: a member can select a class session to book. Each rewrite makes the statement something a tester could actually check.
TRANSITION: Dissolve.

### Scene 11  ·  10:25 to 11:33  ·  68 sec  ·  ~165 words
VISUAL: [slide] A minimal requirements table with columns ID, Statement, Type, Priority, Source, showing FR-03 and NFR-01 filled in.
MOTION: Columns appear on "identifier", "priority" and "source"; the word "shall" is highlighted on "mandatory".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "FR-03" as "F R dash zero three" and "NFR-01" as "N F R dash zero one" if the voice tool needs it.
NARRATION: Two habits make quality practical. First, write every non-functional requirement with a number and a condition, because how well can only be checked against a measure. Second, give each statement an identifier, a priority and a source. The identifier is how everything downstream will point back to it. The priority, high, moderate or low, tells the team what to protect when time runs short. The source tells you who to ask when the statement is unclear, and it is what makes traceability possible later. Here is the minimal table. F R dash zero three promotes the first Waitlisted member and notifies them. Its source is the case packet. N F R dash zero one gives the five second check-in target, sourced to the front-desk interview. Use the word shall for statements that are mandatory, and use it consistently, so a reader can tell a requirement from a comment. A table like this is also exactly what part C of assignment two asks you to produce.
TRANSITION: Cut.

### Scene 12  ·  11:33 to 12:36  ·  63 sec  ·  ~152 words
VISUAL: [whiteboard] The Pulse whiteboard shows an interviewer's notebook with raw statements collected in the stakeholder's words, and a second column labeled "Sorted later" with F and NF tags appearing afterward.
MOTION: Raw notes appear on "in their words"; the arrow to "Sorted later" draws on "after the meeting"; tags stamp on "mixed statements".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "stakeholder".
NARRATION: Now a best practice for the gathering stage itself. Know the difference between the two kinds, but do not make stakeholders wrestle with it. Suppose you interrupt a studio manager mid-sentence to ask, is that functional or non-functional? The flow of ideas stops, and the manager has no reason to care about your answer. Collect first and classify later. Write the statement in their words, record the source, and sort it afterward in your own notes. The same logic lets you split mixed statements after the meeting instead of arguing about them during it. Think of it as two passes. The first pass is generous and fast, and captures everything. The second pass is where the discipline lives, and that is where you apply the quality checklist, split the sentences and add numbers. The sorter you just used is a second-pass tool. It is for you, not for the people you interview.
TRANSITION: Dissolve.

### Scene 13  ·  12:36 to 13:37  ·  61 sec  ·  ~147 words
VISUAL: [side-by-side] Left, an "In scope" list from the Pulse charter. Right, a "Future enhancements" list that receives a card reading "Points for attending classes, requested by a member".
MOTION: The card slides from a speech bubble to the right list on "I would love points for attending"; the left list gets a boundary line on "the scope in your charter"; the right list is dated on "revisited".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "future enhancements list". Mention the out-of-scope items exactly: payment processing, public marketing website, loyalty program, multiple owners, nutrition tracking.
NARRATION: Requirements gathering does not end with the first round of meetings. It continues through analysis, because every answer raises new questions. That openness has a danger. Every conversation can add wishes, and a project with a fixed budget and a fixed date cannot absorb them all. The defense is the scope in your charter. For Pulse Fitness, the case packet already lists what is out of scope. Rebuilding payment processing, a public marketing website, a loyalty or rewards program, support for multiple owners, and nutrition tracking. So when a member says, I would love points for attending classes, the right response is neither no nor yes. Record it, note who asked, and place it on a future enhancements list. A valid need outside the current scope stays visible, and gets revisited at the next planning point. The member knows they were heard, and the project boundary holds.
TRANSITION: Cut.

### Scene 14  ·  13:37 to 13:55  ·  19 sec  ·  ~45 words
VISUAL: [slide] Recap card: "Seven traits. Number and condition. ID, priority, source. Collect now, classify later. Scope plus a future list."
MOTION: Lines build on "seven traits", "classify later" and "future list".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. A good requirement is singular, verifiable and free of design, with an identifier, a priority and a source. Non-functional ones carry a number. While gathering, collect now and classify later. Hold the scope, and park valid but out-of-scope ideas on a future enhancements list.
TRANSITION: Dissolve.

## SEGMENT 5 [pause]: Pause and try: one sentence, two requirements
### Scene 15  ·  13:55 to 15:57  ·  122 sec  ·  ~52 words  ·  includes 100 sec silent pause
VISUAL: [pause-card] A card with the manager's statement and a countdown ring.
MOTION: Countdown ring fills over the pause on "ninety seconds".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "studio manager".
NARRATION: Pause the video and try this. A studio manager says, the system must let instructors see their class roster, and it needs to be really secure. Split that into separate requirements, label each as functional or non-functional, and rewrite the vague one so a tester could check it. You have ninety seconds.
PAUSE: 100
QUESTION: A studio manager says: "The system must let instructors see their class roster, and it needs to be really secure." Split it into separate requirements, label each, and rewrite the vague one with a number or a condition a tester could check.
REVEAL: Functional: An instructor can view the roster of each class they teach. Non-functional (security), made testable: only the assigned instructor, front-desk staff and the studio manager at that studio can open a class roster, and every access is logged. Targets are illustrative; confirm them with the stakeholders.
TRANSITION: Dissolve.

### Scene 16  ·  15:57 to 17:06  ·  70 sec  ·  ~168 words
VISUAL: [side-by-side] The manager's original sentence on the left splits into two cards on the right, with the vague word "secure" replaced by a testable condition.
MOTION: The sentence splits on "two requirements"; the word "secure" fades on "really secure"; the new condition builds on "every access is logged".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Spell "roster".
NARRATION: Here is how that comes apart. There are two requirements in that sentence. The first is functional. An instructor can view the roster of each class they teach. You can demonstrate it, and it names a user and a task. The second is non-functional, and the word really secure is the problem. Secure for whom, and against what? When you probe, the manager might say that members would be upset if other instructors browsed their names and phone numbers. Now you have something testable. Only the assigned instructor, front-desk staff and the studio manager at that studio can open a class roster, and every access is logged. A tester can try to open a roster as an unassigned instructor and see the result. If your answer to the first part was a screen layout, or if you left the word secure alone, check which quality trait it fails. Probing a vague quality until a test appears is a skill you will use all the way through this lecture.
TRANSITION: Cut.

## SEGMENT 6 [content]: Interviews
### Scene 17  ·  17:06 to 18:09  ·  62 sec  ·  ~151 words
VISUAL: [slide] Title "Interviews: five steps" with a horizontal five-step strip: select, design, prepare, conduct, follow up. The first step is highlighted.
MOTION: Steps light up in turn on "select", "design" and "follow up"; a hierarchy ladder slides in on "across the hierarchy".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "personal trainers" and "equipment coordinators". No acronyms.
NARRATION: Now to the five gathering techniques, starting with the most familiar. An interview is simple to describe. You ask a stakeholder questions and you listen. It is flexible, it produces depth, and it lets you chase surprises. It also costs real hours, because you schedule people, talk with them one at a time and write the notes up. A good interview follows five steps. Select the people and build a schedule. Design the questions. Prepare. Conduct the interview. Follow up. Step one is where bias creeps in. Cover the hierarchy, not just the top of it. At Pulse Fitness that means front-desk associates, instructors, personal trainers, equipment coordinators and studio managers, as well as the sponsor. Managers see the problem from a distance. Associates fight with it every shift. If your schedule contains only the people who were easy to book, your requirements will quietly describe their view and nobody else's.
TRANSITION: Push.

### Scene 18  ·  18:09 to 19:18  ·  69 sec  ·  ~166 words
VISUAL: [side-by-side] Left, an unstructured interview guide with three goals and blank space. Right, a structured guide with numbered questions in logical order.
MOTION: Left guide gets scribbles on "early exploration"; right guide numbers on "logical order"; a stack of documents slides in on "read the documents first".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "structured" and "unstructured". Spell "ClassSpot" as one word with a capital S.
NARRATION: Steps two and three are design and preparation, and they go together. First decide what this particular interview is for, and choose how structured it will be. An unstructured interview has goals but few fixed questions. It suits early exploration, when you do not yet know what to ask. A structured interview follows a prepared list in a logical order. It suits the later stage, when you need comparable answers from many people. Then prepare. Read the documents first. If a ClassSpot export already shows how many bookings are cancelled in the last hour before class, do not spend ten minutes of a busy associate's time asking for something you could have read. Prepare the person too. Tell them what the interview is for and how long it will take, so they can think ahead and bring examples. People who feel ambushed give guarded answers. People who understand the purpose often arrive with a list of their own pain points, which is exactly what you want.
TRANSITION: Cut.

### Scene 19  ·  19:18 to 20:21  ·  64 sec  ·  ~154 words
VISUAL: [whiteboard] The Pulse whiteboard adds an interview timeline: a notebook icon during the session and a summary email icon after, with a clock labeled "same day".
MOTION: The notebook appears on "listen more than you speak"; the summary email flies out on "send a short summary back"; a cost arrow compares minutes and weeks on "corrections cost minutes".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Step four is conducting the interview. Open by explaining why you are there. Then listen more than you speak. Take notes, or record if the person agrees. Keep the conversation on the person's work rather than on the system you imagine. Step five is the follow-up, and it is the step beginners skip. Write up your notes while memory is fresh, ideally the same day. Send a short summary back to the interviewee and ask them to correct anything you misunderstood. That summary does three jobs. It catches your errors, it shows the person they were heard, and it often prompts a second thought, such as, oh, I forgot to say that Saturdays are different. Corrections at this stage cost minutes. The same corrections after the design is drawn can cost weeks. Treat the written summary as a draft of your requirements, because it is, and keep each statement tied to who said it.
TRANSITION: Dissolve.

### Scene 20  ·  20:21 to 21:29  ·  68 sec  ·  ~164 words
VISUAL: [slide] Three-row table: closed, open, probing, each with a Pulse Fitness question and a watch-out.
MOTION: Rows appear on "closed", "open" and "probing"; a red cross appears next to a leading question on "wouldn't a waitlist fix this".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "closed", "open" and "probing" in lowercase. Spell "Uptown".
NARRATION: Let's look at the questions themselves. There are three kinds. A closed question asks for a specific fact or a choice. How many classes at Uptown fill up in a typical week? It gives exact answers and nothing beyond what you thought to ask. An open question invites a broad answer in the person's own words. What parts of your shift take longer than they should? It surfaces things you did not expect, but answers can wander, and you must steer without leading. A probing question follows up on what was just said. Can you give me an example? What happens next? It needs a listener who is paying attention rather than reading the next line of the guide. A good interview mixes all three. Open questions to discover, closed questions to pin down numbers, probing questions to reach the reason beneath an offhand remark. Avoid leading questions such as, wouldn't a waitlist fix this? They teach the person what you want to hear.
TRANSITION: Cut.

### Scene 21  ·  21:29 to 22:29  ·  60 sec  ·  ~144 words
VISUAL: [diagram-build] The diagram w04b-interview-levels.svg builds: three stacked boxes, then the downward top-down arrow, then the upward bottom-up arrow.
MOTION: Boxes appear from the top on "very general"; the left arrow draws on "top-down"; the right arrow draws on "bottom-up".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "top-down" and "bottom-up" with hyphens.
NARRATION: One more design choice is the order of questions. In a top-down interview you begin with broad, general questions and narrow to specifics. How could booking work better at Pulse? Then, how could we cut class no-shows? Then, what reminder would have stopped your last no-show? In a bottom-up interview you run the same ladder in the other direction. You begin with the concrete, and work toward the big picture. Top-down suits someone who has a clear view of goals and enjoys talking about them, such as a studio manager. Bottom-up suits someone who lives in the details, such as a front-desk associate who would rather describe yesterday's rush than discuss strategy. It also suits someone nervous, because concrete questions are easy to answer. Plenty of good interviews start one way and switch partway through when the person's energy changes. Watch for that energy.
TRANSITION: Dissolve.

### Scene 22  ·  22:29 to 22:47  ·  19 sec  ·  ~45 words
VISUAL: [slide] Recap card: "Five steps. Closed, open, probing. Top-down or bottom-up. Cover the hierarchy."
MOTION: Lines build on "five steps", "probing" and "hierarchy".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Interviews run in five steps, from selecting people to following up in writing. Mix closed, open and probing questions, and choose top-down or bottom-up to suit the person. Above all, cover the hierarchy, so the loudest voice is not the only voice you hear.
TRANSITION: Cut.

## SEGMENT 7 [content]: JAD sessions and questionnaires
### Scene 23  ·  22:47 to 23:48  ·  60 sec  ·  ~146 words
VISUAL: [flow-animation] Animated room scene: instructor, front-desk lead, studio manager and facilitator around a table; a debate bubble between the instructor and the front-desk lead resolves into an agreed card.
MOTION: Debate bubbles pop on "flexible booking rules"; the facilitator's hand raises on "negotiated in the room"; an agreed card lands on "same debate".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand JAD as "Joint Application Development" on first use. Say "J A D" afterward.
NARRATION: The second technique is Joint Application Development, or JAD. Instead of a string of separate interviews, you hold one structured, facilitated meeting in which analysts and stakeholders work on requirements together. Its strength is integration. Imagine an instructor who wants flexible booking rules, and a front-desk lead who knows what flexibility costs at the desk during a Saturday rush. In separate interviews you would hear two reasonable positions, and the conflict would reach you as a puzzle to solve alone. In a JAD session the two of them hear each other. The conflict is surfaced and negotiated in the room, and everyone present hears the same debate, so nobody later claims they were not consulted. That shared understanding is hard to get any other way. The price is that JAD demands careful planning and skilled facilitation, and it uses a lot of people-hours in one place.
TRANSITION: Push.

### Scene 24  ·  23:48 to 24:54  ·  66 sec  ·  ~160 words
VISUAL: [side-by-side] Left, a Pulse JAD roster of ten roles around a table. Right, a checklist of facilitator, scribes, ground rules, agenda, documents and remote options.
MOTION: Roster seats fill on "ten to twenty users"; checklist ticks on "facilitator", "scribes" and "ground rules"; a video-call tile appears on "video sessions".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "ten to twenty users". Spell "facilitator" and "scribes".
NARRATION: What makes a JAD session work? First, a trained facilitator who stays neutral, keeps to the agenda, draws out quiet people and stops one voice from dominating. This is the hardest skill in the technique, and a session without it turns into the loudest voice again, now with more people watching. Second, about ten to twenty users, chosen to represent the roles that matter. Fewer and you miss perspectives. Many more and nobody gets to speak. Third, one or two scribes who record decisions and open issues, so the facilitator can concentrate on the conversation. Fourth, ground rules agreed at the start. Stay on the agenda, one conversation at a time, criticize ideas rather than people, record decisions, and park open issues. Fifth, careful planning. A clear purpose, an agenda sent in advance, and participants who bring the documents they really use. If people cannot gather in one place, video sessions work, but the facilitator must work harder on turn-taking.
TRANSITION: Cut.

### Scene 25  ·  24:54 to 25:59  ·  65 sec  ·  ~156 words
VISUAL: [slide] Questionnaire card: "Many people, same questions, low cost per person", with an arrow to "members outside the organization".
MOTION: A crowd icon expands on "all twenty or so front-desk associates"; a member silhouette appears on "outside the organization"; a magnifier labeled "why?" is crossed out on "cannot ask a respondent what they meant".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "roughly nine thousand members".
NARRATION: The third technique is the questionnaire, a written set of questions given to many people, on paper or online. Its great strengths are reach and low cost per respondent. You can ask all twenty or so front-desk associates, or a sample of the roughly nine thousand members, at the same time. It suits the situation where you need both facts and opinions from a large group. And it is often the only practical way to hear from users outside the organization. Members are the obvious case. You cannot put nine thousand customers into a JAD room, and you cannot interview them all. The weaknesses are shallowness and silence. You cannot ask a respondent what they meant, and respondents read questions their own way. A questionnaire also cannot surface something nobody thought to put on it. That makes it excellent for measuring how widespread a need is, and weak for discovering a need in the first place.
TRANSITION: Dissolve.

### Scene 26  ·  25:59 to 27:02  ·  64 sec  ·  ~154 words
VISUAL: [whiteboard] On the Pulse whiteboard, a draft member questionnaire with four closed questions, one comment box, and a response funnel showing "who actually replied".
MOTION: Questions appear on "mostly closed"; a pilot-tester avatar appears on "pilot it"; the funnel narrows to frowning faces only on "self-selection".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "self-selection".
NARRATION: A few habits make questionnaires useful. Write mostly closed questions, such as multiple choice, rating scales and rankings, so answers can be tallied, and add one or two open comment boxes for the surprises. Keep it short and ask one thing per question. Pilot it with a handful of people before you send it, because ambiguity is easy to see from outside. Then think about who will answer. Self-selection is the bias to fear. If you email all members and only the most annoyed ones reply, the results will overstate the pain, and you might conclude that waitlists are the number one problem when they are only the loudest one. Decide in advance how you will sample, how you will follow up with people who did not reply, and what you will do with the numbers. Used well, a questionnaire tells you how many of the people behind your interview quotes actually share them.
TRANSITION: Cut.

### Scene 27  ·  27:02 to 27:21  ·  19 sec  ·  ~45 words
VISUAL: [slide] Recap card: "JAD: integration, facilitator, ten to twenty. Questionnaire: breadth, closed questions, watch self-selection."
MOTION: Lines build on "JAD", "questionnaire" and "self-selection".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell JAD as letters if the voice tool needs it.
ROLE: recap
NARRATION: Recap. A JAD session brings ten to twenty stakeholders together with a facilitator, scribes and ground rules, and it is the best technique for resolving conflicts. A questionnaire gives breadth at low cost, works for outside users, and needs piloting and a plan against self-selection.
TRANSITION: Dissolve.

## SEGMENT 8 [content]: Document analysis and observation
### Scene 28  ·  27:21 to 28:30  ·  69 sec  ·  ~167 words
VISUAL: [screen-recording] Screen recording of a simulated ClassSpot export, a FitBill report template and a photographed equipment binder, with a free-text notes column highlighted.
MOTION: The export scrolls on "ClassSpot"; the notes column highlights on "typed phone numbers"; the binder page zooms on "extra column".
AVATAR: Voice-only over screen recording.
CAPTION NOTES: Spell "ClassSpot" and "FitBill". Say "as-is" with a hyphen.
NARRATION: The fourth technique is document analysis. You study the artifacts of the current system to learn how work is really done today. That current system is called the as-is system. At Pulse Fitness the candidates are plentiful. The ClassSpot configuration and exports. FitBill's report templates. The paper equipment binder and its spreadsheet. The complaint log. Any written cancellation policy. What should you look for? Fields people added. A note scrawled in a margin, a sticky note on a form, or an extra column in the equipment spreadsheet shows a need that the official system never served. If associates type phone numbers into a free-text notes field, there is a requirement hiding there: the system needs a proper phone number field. Look also for fields nobody uses. A box that is always blank may reflect a requirement that no longer exists. And look for rules in writing. Does the policy say members can cancel up to two hours before class? Check whether the front desk actually follows it.
TRANSITION: Push.

### Scene 29  ·  28:30 to 29:35  ·  65 sec  ·  ~156 words
VISUAL: [side-by-side] Left, a policy document labeled "designed process". Right, a messy front-desk photo placeholder labeled "lived process", with a bridge arrow labeled "observation".
MOTION: The two panels slide in on "designed process" and "lived process"; the bridge arrow draws on "pair them with observation"; a migration box appears on "data you will need to migrate".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "migrate".
NARRATION: Documents also show you the data you will need to migrate. They reveal what information exists, how it is formatted, and how clean it really is, which matters for the data migration line in the project budget. Document analysis needs no one's calendar and no special training, which makes it a good first step. You can do it on a Sunday with a laptop. It also sharpens everything that follows, because your interview questions get better when you already know the forms. Its limit is that documents record the designed process, not the lived one. They tell you what, not why. They can be out of date, and the most important rules, the unwritten ones, are exactly the ones that never reach a document. So treat documents as a set of hypotheses to check. Pair them with observation, which is what we turn to next, and with interviews that ask people about the oddities you found.
TRANSITION: Cut.

### Scene 30  ·  29:35 to 30:43  ·  68 sec  ·  ~165 words
VISUAL: [whiteboard] The Pulse whiteboard shows a front-desk shift sketch with two columns: "What they said" and "What they did", with a sticky note on the second.
MOTION: Left column fills on "official procedure"; right column fills on "a shouted head count"; the gap between columns glows on "the gap between what people say and what they do".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Hawthorne" exactly: H-A-W-T-H-O-R-N-E.
NARRATION: The fifth technique is observation. You watch people do the work, either from the side or by shadowing them for part of a shift. People forget parts of their routine. They describe the official version. They do some things so automatically that they never mention them. Observation catches the gap between what people say and what they do, and it is a valuable check on what interviews and questionnaires told you. Sit through a Saturday morning rush at one studio, and you may see a shouted head count or a sticky note that nobody would think to describe. But observation has a famous problem, the Hawthorne effect. People who know they are being watched often change their behavior, usually by working more carefully or following the official procedure to the letter. The name comes from productivity studies at the Hawthorne Works, a Western Electric factory, in the early twentieth century. How those studies should be interpreted is still debated, but the practical lesson is sound.
TRANSITION: Dissolve.

### Scene 31  ·  30:43 to 31:45  ·  62 sec  ·  ~149 words
VISUAL: [timeline] A calendar strip showing a typical Tuesday with a small marker, then a month view with month-end billing, a January membership surge and a quarterly equipment inspection.
MOTION: A single day highlights on "a random Tuesday"; the month and quarter markers pop in on "month-end billing" and "quarterly equipment inspection"; the Eastgate bar is greyed on "how Eastgate differs".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "periodic activity". Spell "Eastgate".
NARRATION: How do you reduce the Hawthorne effect? Explain your purpose, stay in the background, observe for long enough that people relax, and do not interrupt or correct them. Then there is a second trap, periodic activity. A single shift misses whatever happens weekly, monthly or seasonally. Month-end billing runs. The January membership surge. The quarterly equipment inspection. None of these appear on a random Tuesday. So ask people what happens at other times, and schedule observation to catch the rare but important events. A third limit is breadth. You can only be in one place at a time, so a day at Uptown does not tell you how Eastgate differs. Because of that, treat observation as a validation step. It confirms or challenges what the other techniques suggested. It is rarely enough on its own, and it is at its best when you arrive knowing what to look for.
TRANSITION: Cut.

### Scene 32  ·  31:45 to 32:02  ·  17 sec  ·  ~42 words
VISUAL: [slide] Recap card: "Documents: the designed as-is. Observation: the lived as-is. Watch for Hawthorne and periodic activity."
MOTION: Lines build on "designed", "lived" and "periodic".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Hawthorne".
ROLE: recap
NARRATION: Recap. Document analysis is cheap and shows the designed as-is system, so look for added fields, unused fields and written rules. Observation shows what people actually do, but beware of the Hawthorne effect and of periodic activity that one shift will miss.
TRANSITION: Dissolve.

## SEGMENT 9 [content]: Comparing techniques and building a plan
### Scene 33  ·  32:02 to 33:00  ·  58 sec  ·  ~141 words
VISUAL: [slide] Five questions listed vertically: depth, breadth, integration, user involvement, cost, each with a one-line meaning.
MOTION: Questions appear on "depth", "breadth" and "integration"; the word "cost" gets a coin icon on "analyst and stakeholder time".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: No technique does everything, so let's compare them. To compare, ask five questions about how each technique works. Depth. How much detail and reasoning does it give about each topic? Breadth. How many people, or how much of the organization, does it reach? Integration. Does it bring different views together and resolve their conflicts, or leave you to reconcile separate pieces afterward? User involvement. Do users shape the requirements, or are they only asked or watched? And cost. How much analyst and stakeholder time and money does it consume? I want you to hold on to something important. The ratings you are about to see are not facts handed down from a table. They follow from how each technique works. If you understand the mechanism, you can rebuild any cell yourself, and you can adjust it when your project is different.
TRANSITION: Push.

### Scene 34  ·  33:00 to 34:04  ·  64 sec  ·  ~154 words
VISUAL: [chart] The heatmap diagram w04b-technique-heatmap.svg, revealed row by row, starting with Interviews and JAD.
MOTION: The Interviews row fills on "deep but narrow"; the JAD row fills on "best at integration"; a note appears on "not reconciled until you do it yourself".
AVATAR: Voice-only over chart.
CAPTION NOTES: Spell "JAD" as letters. Say "medium" and "high" as written on the chart.
NARRATION: Start with interviews. They are deep, because you can probe, and narrow, because each takes an hour of one person's time. Notes from separate interviews are not reconciled until you do it yourself, so integration is low. User involvement is medium, because people answer your questions but do not set the agenda. Cost is medium, mostly analyst hours. Now JAD. It is deep, and it has the highest user involvement, because the users work on the requirements themselves. It is the best at integration, because disagreements surface live. Breadth is medium, because you reach more people than one interview, but only the ten to twenty who attend. Cost is medium. It is many people-hours at once, plus a facilitator, but it can replace a long run of separate interviews, so the real cost depends on what it replaces. Notice that no row is simply better than the others. Each trades something for something else.
TRANSITION: Cut.

### Scene 35  ·  34:04 to 35:09  ·  65 sec  ·  ~158 words
VISUAL: [chart] The heatmap continues, revealing Questionnaires, Document analysis and Observation rows, with a small note beside the cost column reading "darker is more expensive".
MOTION: The Questionnaires row fills on "widest reach"; the Document analysis row fills on "the whole formal process"; the Observation row fills on "whatever happens to occur".
AVATAR: Voice-only over chart.
CAPTION NOTES: None.
NARRATION: Questionnaires have the widest reach for the lowest cost per respondent, but depth is low and users are answering, not collaborating. Document analysis covers the whole formal process, often years of history across all four studios, at low cost. It is shallow about people's reasons, and it involves no users at all. Observation gives fairly rich insight into actual behavior, so I rate its depth medium, but only for whatever happens to occur in the window you watch. Breadth is low. Cost is medium, once you count the hours spent waiting for the interesting moment to happen. Where the information comes from also differs. Document analysis and observation describe the as-is system. Interviews, JAD and questionnaires can also ask about problems and improvements, and interviews and JAD can explore the to-be system, the one you are about to build. You might disagree with one of my ratings. That is fine, if you can explain it from the mechanism.
TRANSITION: Dissolve.

### Scene 36  ·  35:09 to 36:13  ·  63 sec  ·  ~153 words
VISUAL: [diagram-build] The diagram w04b-pulse-sequence.svg builds: five boxes appear one at a time down the left, each followed by a reason line, joined by arrows.
MOTION: Box one lights on "document analysis first"; box three lights on "instructor flexibility versus front-desk speed"; arrows draw on "each step feeds the next".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell the five technique names in sequence.
NARRATION: A plan combines techniques so the strengths of one cover the weaknesses of another, and the order matters because early steps make later ones cheaper. Here is a defensible sequence for Pulse Fitness. One, document analysis first. It costs the least, needs no one's calendar, and gives you the vocabulary and the questions for interviews. Two, interviews, for depth by role, across the hierarchy. Three, a JAD session to bring the conflicts into one room, such as instructor flexibility versus front-desk speed. Four, a questionnaire to test how widespread each need is among members and staff. Five, observation to confirm what you now believe against real behavior at a peak shift. Each step feeds the next. The documents shape the interviews, the interviews decide the JAD agenda, the JAD results become questionnaire items, and observation checks the whole picture. That chain of reasons, not the list itself, is what makes it a plan.
TRANSITION: Cut.

### Scene 37  ·  36:13 to 37:20  ·  67 sec  ·  ~163 words
VISUAL: [side-by-side] Left, an alternative order, observation first; right, a table of the five specific bias risks with one technique per row.
MOTION: The alternative order flips on "other orders"; the bias table rows appear on "loudest voice", "self-selection" and "designed behavior rather than actual behavior".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Hawthorne". Say "Assignment two, part A one" and "part A two".
NARRATION: There are good arguments for other orders. You might observe earlier if you suspect the documents are far from reality. You might run the questionnaire first, to decide where the interviews should dig. What matters is that your order is reasoned, mentions cost, speed, depth or breadth, and says what each step hands to the next. The right plan also depends on who the users are. For a system that customers use from outside the organization, as members do, a questionnaire or a prototype test with real members matters more. Finally, every technique carries a specific bias risk, and in part A one of assignment two you must name one for each. Interviews risk the loudest voice or hierarchy bias. JAD risks facilitator dependence and dominance by one person. Questionnaires risk self-selection. Document analysis risks showing designed behavior rather than actual behavior. Observation risks the Hawthorne effect and missed periodic activity. Generic risks, such as it might not work well, earn little credit.
TRANSITION: Dissolve.

### Scene 38  ·  37:20 to 37:38  ·  17 sec  ·  ~42 words
VISUAL: [slide] Recap card: "Five questions. Ratings follow from mechanism. Combine and order with reasons. Name one bias per technique."
MOTION: Lines build on "five questions", "mechanism" and "one bias".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Compare techniques on depth, breadth, integration, involvement and cost, and derive each rating from how the technique works. Combine them in a reasoned order where each step feeds the next, and name a specific bias risk for every technique you choose.
TRANSITION: Cut.

## SEGMENT 10 [pause]: Pause and try: choose the techniques
### Scene 39  ·  37:38 to 39:50  ·  132 sec  ·  ~54 words  ·  includes 110 sec silent pause
VISUAL: [pause-card] A card with the scenario and a countdown ring.
MOTION: Countdown ring fills over the pause on "choose two techniques".
AVATAR: Voice-only, then silent.
CAPTION NOTES: Spell "front-desk associates".
NARRATION: Pause the video and try this. Pulse Fitness wants to know whether front-desk associates at all four studios share the slow member lookup problem, and what a better lookup screen should show first. Choose two techniques, put them in order, and name one bias risk for each. You have a little under two minutes.
PAUSE: 110
QUESTION: Pulse wants to know (1) whether front-desk associates at all four studios share the slow member-lookup problem, and (2) what a better lookup screen should show first. Choose two techniques, put them in order, give a one-line reason for each, and name one bias risk for each.
REVEAL: Strong answer: first a short questionnaire to all front-desk associates (breadth, low cost; risk: self-selection and shallow answers). Then a JAD session or a paper-prototype session with associates from each studio (depth, integration and involvement; risk: one voice dominating without a facilitator). Other orders are fine if the reasons name cost, breadth, depth or integration.
TRANSITION: Dissolve.

### Scene 40  ·  39:50 to 40:57  ·  67 sec  ·  ~162 words
VISUAL: [side-by-side] Left, the two questions from the scenario. Right, the matching techniques with their strengths and their named biases.
MOTION: The first question connects to the questionnaire on "whether they share it"; the second connects to the JAD session on "what to show first"; bias tags appear on "self-selection" and "dominance".
AVATAR: Picture-in-picture bottom-right, approving.
CAPTION NOTES: Spell "JAD" as letters.
NARRATION: Look at what the two questions ask for. The first is a question of how widespread. Does every studio's desk share this problem? That needs breadth, and about twenty associates is a small, reachable group, so a short questionnaire is cheap and fast. Its bias risk is self-selection. The associates who are most annoyed will reply first, and the answers will be shallow. The second question is about content. What should the lookup screen show first? That needs depth and a way to settle disagreements, because an associate at a busy studio and one at a quiet studio may want different things. A JAD session fits, or a paper prototype session, which we will meet shortly. The risk is that one confident voice dominates, which is why you want a facilitator. You could also have started with interviews, then the questionnaire. That is fine, provided the reasons name the trade-off. The order is not the answer. The reasoning behind the order is.
TRANSITION: Cut.

## SEGMENT 11 [content]: Storyboarding, prototyping and AI-assisted work
### Scene 41  ·  40:57 to 42:00  ·  63 sec  ·  ~153 words
VISUAL: [whiteboard] On the Pulse whiteboard, a four-frame storyboard: member opens app, sees full cycling class, taps join waitlist, receives spot-opened notification.
MOTION: Frames draw one at a time on "opening the app", "joins the waitlist" and "a spot opens"; a sticky note "see my place in line" appears on "missing step".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "storyboard" as one word.
NARRATION: Beyond the five core techniques, there are two others worth adding to your toolkit. The first is storyboarding. A storyboard is a short sequence of sketches or screens that shows a user moving through a task, rather like a comic strip. It makes a requirement visible before any code exists. A Pulse Fitness storyboard might show a member opening the app, finding a full cycling class, tapping to join the waitlist, receiving a notification when a spot opens, and confirming. Show those four frames to a few members and instructors and something useful happens. Someone says, I would want to see my place in line. That is a requirement you did not have an hour ago, found at the cost of a few sketches. Storyboards are cheap and fast. Their limit is that they show only the path you drew, so they are weaker at finding the paths you did not think of.
TRANSITION: Push.

### Scene 42  ·  42:00 to 43:06  ·  65 sec  ·  ~158 words
VISUAL: [side-by-side] Left, a paper sketch of the front-desk check-in screen. Right, a polished clickable mock-up with a "looks finished" stamp.
MOTION: The paper sketch gets a hand-drawn edit on "wording problems"; the polished mock-up gets a "looks finished" stamp on "nearly finished"; a scope fence appears on "scope".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Mention that lecture four A covered prototyping as a method.
NARRATION: The second is prototyping. A prototype is an early, partial version of the system, anything from paper sketches and wireframes to a clickable mock-up. People who cannot describe what they want can usually tell you what is wrong with something placed in front of them. A paper prototype of the front-desk check-in screen, tried by two associates in a quiet hour, can expose layout and wording problems that an interview would never find. Lecture four A treated prototyping as a development approach. Here the point is narrower. A prototype is a requirements tool. It comes with cautions. A polished prototype makes stakeholders believe the system is nearly finished. People react to colors and fonts instead of function. And every reaction can sneak a new feature past your scope. So use the lowest fidelity that answers your question, say plainly what the prototype does not do, and record every request on the requirements list or the future enhancements list.
TRANSITION: Cut.

### Scene 43  ·  43:06 to 44:06  ·  61 sec  ·  ~147 words
VISUAL: [slide] A six-item list of AI uses: summarize, extract questions, extract action items, build tables, support traceability, draft documents. A transcript icon feeds each.
MOTION: Items appear on "summarize", "action items" and "traceability"; a source link line draws between a requirement and a transcript passage on "the passage that produced it".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Expand AI as "artificial intelligence" on first use in the lecture if not yet expanded. Say "A I" afterward.
NARRATION: Now artificial intelligence, or AI. Generative AI tools can help with several gathering techniques, particularly where there is a lot of text. They can summarize an interview or meeting transcript. They can pull out the questions that were asked, the questions still open, and the action items. They can organize findings into tables, for example a candidate requirements table with columns for statement, type, priority and source. They can support traceability, by linking each draft requirement to the passage in the transcript that produced it. And they can draft documents, such as a first version of a requirements definition or an interview guide. Used well, this removes hours of clerical work. Picture a long JAD session with pages of scribe notes. An assistant can sort them into an issue list in minutes, and you spend your own time on the judgment calls, such as which conflicts matter.
TRANSITION: Dissolve.

### Scene 44  ·  44:06 to 45:08  ·  61 sec  ·  ~148 words
VISUAL: [side-by-side] Left, a short front-desk interview transcript excerpt. Right, an AI-drafted requirement list with one invented item highlighted: "wallet-pass check-in".
MOTION: The excerpt scrolls on "the associate never mentioned it"; the highlighted item flashes on "wallet-pass check-in"; a trash icon appears on "delete it".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "illustrative example". Spell "wallet-pass".
NARRATION: The same tools create new risks, and you remain accountable for the result. The first caution is verify. An AI summary can drop a qualification, smooth a disagreement into false consensus, or invent a requirement nobody stated. Imagine an assistant summarizing a front-desk interview and adding, the system shall support wallet-pass check-in, when the associate never mentioned it. It sounds plausible, and that is the danger. Plausible inventions are the hardest to catch. So treat each AI-drafted requirement as unconfirmed until you can point to the source passage. If you cannot find the passage, delete it. The second caution is the flattening effect. A tool that produces a tidy summary may erase the minority view, such as the one instructor who disagreed. In a JAD session the minority view is often the one that matters. Read the summary against the transcript, and look specifically for what was lost.
TRANSITION: Cut.

### Scene 45  ·  45:08 to 46:08  ·  61 sec  ·  ~147 words
VISUAL: [slide] Three-card checklist: "Protect privacy", "Check numbers and standards", "Disclose use", with a note about the Assignment 2 AI-use note.
MOTION: Cards flip in on "protect privacy", "hallucinated detail" and "AI-use note"; a stamp reading "your name on it" lands on "you remain accountable".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "A I use note". Spell "hallucinated".
NARRATION: Third, protect privacy. Transcripts contain names, opinions and sometimes member information. Use only tools your organization or course approves, remove or mask identifying details where you can, and get consent before recording or uploading anyone's words. Fourth, beware of hallucinated detail. Numbers, standards and technical claims in AI output need checking against real sources, especially performance targets. An invented number looks exactly like a real one. Fifth, disclose. Assignment two requires an AI-use note, describing what you used it for and how you checked it. That is not a penalty. It is how you show your reasoning is your own. Hold on to the larger point. AI speeds up the clerical work of requirements. It does not replace talking to stakeholders, watching real work, or the judgment about what matters. The person who signs the requirements table owns every line of it, whoever or whatever drafted it.
TRANSITION: Dissolve.

### Scene 46  ·  46:08 to 46:24  ·  15 sec  ·  ~37 words
VISUAL: [slide] Recap card: "Storyboard: the path. Prototype: the reaction. AI: verify, protect, disclose."
MOTION: Lines build on "storyboard", "prototype" and "verify".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
ROLE: recap
NARRATION: Recap. Storyboards and prototypes let stakeholders react to something concrete, and each needs a scope guard. AI can summarize, extract and draft, but you must verify against the source, protect privacy, check numbers, and disclose your use.
TRANSITION: Cut.

## SEGMENT 12 [example]: Pulse Fitness worked example: from one quote to traceable requirements
### Scene 47  ·  46:24 to 47:24  ·  60 sec  ·  ~146 words
VISUAL: [whiteboard] The Pulse whiteboard shows a Saturday morning at Uptown: a front-desk associate, a quote bubble, and a ClassSpot export with a notes column.
MOTION: The associate appears on "shadows a front-desk associate"; the quote bubble types out on "the tablet takes forever to find anyone"; the notes column highlights on "free-text notes field".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Spell "Uptown" and "ClassSpot". Quote must read exactly as stated.
NARRATION: Let's run one full pass through the workflow. Suppose you shadow a front-desk associate at Uptown on a Saturday morning, and then follow up with a short interview. The associate says, when the rush hits I call names across the lobby, because the tablet takes forever to find anyone. Later you open the ClassSpot export, and you notice a free-text notes field where associates have typed phone numbers. Here is what you have. A quote from observation and interview. A workaround visible in a document. And a vague feeling that the system is slow. Notice that you have used three techniques already, and they are telling you consistent things from different angles, which is how you build confidence. Your job now is to turn this raw material into statements a team can build and test, and to keep every statement tied to where it came from.
TRANSITION: Cut.

### Scene 48  ·  47:24 to 48:27  ·  63 sec  ·  ~152 words
VISUAL: [slide] A source log table with columns ID, Source, Technique, Date, Verbatim. Row Q1 is filled in with the quote.
MOTION: Row Q1 builds on "Q one"; a "do not classify yet" tag appears on "do not classify it yet"; the technique cell highlights on "observation plus interview".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Q one" for Q1.
NARRATION: Step one is to capture. Record the quote verbatim as Q one, with its source, which is the front-desk associate at Uptown, its technique, which is observation plus interview, and the date. Do not classify it yet. Resist the urge to polish it into a requirement while you are still in the conversation. A verbatim record serves you later in two ways. It lets you check that a requirement still says what the person meant. And it gives you the evidence when a stakeholder asks, where did this come from? Assignment two asks you to write five original quotes, each plausible for a named role, and to say which technique most plausibly produced it. Practice that habit here. A quote about calling names across a lobby is a thing you hear in an interview or see during observation. A quote about how many members feel the same would come from a questionnaire.
TRANSITION: Dissolve.

### Scene 49  ·  48:27 to 49:28  ·  61 sec  ·  ~148 words
VISUAL: [diagram-build] The diagram w04b-quote-to-requirements.svg builds again, then a table appears beneath it with BR-1, FR-12 and NFR-04 and their sources.
MOTION: The three boxes appear on "three levels"; the table rows draw on "BR-1", "FR-12" and "NFR-04"; a "provisional" tag attaches to the number on "confirm with the studio managers".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "B R dash one", "F R dash twelve" and "N F R dash zero four".
NARRATION: Step two is to derive and classify. From Q one we derive three statements. B R dash one, a business requirement. Members start classes on time, so check-in must not create a queue at peak. Priority high, source Q one. F R dash twelve, a functional requirement. An associate can find a member's booking by typing the first letters of the member's name, and check the member in. Priority high, source Q one. N F R dash zero four, a non-functional requirement. From search to confirmation, check-in takes five seconds or less for ninety-five percent of members at peak. Priority high, source Q one plus the case packet's check-in volumes. Look at that number. The associate said forever. Five seconds is your proposal, so mark it provisional, and confirm it with the studio managers. A number the stakeholders have not agreed to is a guess with an identifier.
TRANSITION: Cut.

### Scene 50  ·  49:28 to 50:30  ·  62 sec  ·  ~150 words
VISUAL: [side-by-side] Left, the ClassSpot notes field with phone numbers. Right, two new rows: FR-13 and FE-01, the second labeled "future enhancement".
MOTION: The notes field converts to a structured field on "its own field"; the second row slides to a separate list on "outside the charter"; a boundary line appears on "scope held".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "F R dash thirteen" and "F E dash zero one".
NARRATION: Now the document finding. Associates typing phone numbers into a notes field is a workaround, and it leads to F R dash thirteen, a functional requirement. The system stores a member's phone number as its own field. Priority moderate, source the ClassSpot notes field. Notice this came from a document, not from anyone saying a word. That is the value of document analysis. And suppose a member, in a hallway comment, says, I would love points for attending classes. That one is real, and it is useful, and it is outside the charter. Do not add it to the requirements table as a build item. Record it as F E dash zero one on the future enhancements list, with its source and low priority. The member was heard, and the scope held. Notice that you made that call without arguing with anyone, because the charter had already drawn the boundary.
TRANSITION: Dissolve.

### Scene 51  ·  50:30 to 51:37  ·  67 sec  ·  ~161 words
VISUAL: [slide] A quality checklist applied to the three new rows, with a tick or a cross per trait: singular, verifiable, free of design, traceable.
MOTION: Ticks stamp on "singular and verifiable"; a flag on the number appears on "a measure, a percentage and a condition"; an arrow back to the notes appears on "mark it provisional".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: None.
NARRATION: Step three is to check quality. Take F R dash twelve. Is it singular? It does two things, find a booking and check the member in. A careful analyst might split it into a find requirement and a check-in requirement, and you could defend either choice. Is it verifiable? Yes. Type three letters, see the member. Is it free of design? It mentions typing, which is borderline. Perhaps the need is simply to find a member quickly by name. Now N F R dash zero four. It has a measure, a percentage and a condition. It could still be improved by stating the lookup volume, since case packet figures put weekday check-ins around one hundred eighty per studio per day, and weekends around two hundred fifty. Quality checking is not a pass or fail stamp. It is a second reading that finds the sentences you can sharpen, and the habit of asking, what would the test be, will keep finding them.
TRANSITION: Cut.

### Scene 52  ·  51:37 to 52:40  ·  63 sec  ·  ~152 words
VISUAL: [flow-animation] A loop diagram: Q1 leads to requirements, requirements lead to a questionnaire and a JAD session, and results loop back into the table.
MOTION: The loop draws on "the plan feeds back"; the questionnaire node lights on "all front-desk staff"; the JAD node lights on "what the roster should show first".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "Assignment two, parts A, B and C".
NARRATION: Step four is to choose the next technique. One associate at one studio is a thin base. A short questionnaire to all front-desk staff would test whether slow lookup is common, which is breadth. A JAD session with associates and instructors would settle what a roster should show first, which is integration. The numbers and wording from this pass become questions in the next. Now notice what happened. One complaint produced three levels of requirement. A data requirement came out of a document workaround. A nice idea went to the future list without derailing scope. And every row can be traced to a source. This is exactly the skill assignment two grades. Part A asks for your technique plan, part B for quotes and derived requirements at three levels, and part C for a table of at least ten functional requirements with identifiers and sources, plus three non-functional requirements with real numbers.
TRANSITION: Dissolve.

## SEGMENT 13 [mistakes]: Common mistakes
### Scene 53  ·  52:40 to 53:35  ·  55 sec  ·  ~134 words
VISUAL: [side-by-side] Two cards labeled "Mistake" and "Fix". First pair: vague quality words; classifying during the interview.
MOTION: The mistake cards appear on "fast, easy, secure"; the fix cards slide in on "a number and a condition" and "collect first".
AVATAR: Picture-in-picture bottom-right, a little stern.
CAPTION NOTES: Spell "non-functional".
NARRATION: Let's finish with five mistakes. Number one is writing non-functional requirements with vague quality words, such as fast, easy or secure, and no measure. If you cannot imagine the test, you have not written a requirement. Add a number and a condition, and probe the stakeholder until one appears. Number two is stopping stakeholders to classify what they say, or arguing about labels in the middle of a meeting. You pay for that in lost momentum and a stakeholder who now feels they are being quizzed. Collect first and classify later. Some people worry that the label matters more than the content. It does not. A statement filed under the wrong heading is a small error. A statement never captured because the conversation stalled is a lost requirement, and nobody knows it was lost.
TRANSITION: Cut.

### Scene 54  ·  53:35 to 54:36  ·  61 sec  ·  ~147 words
VISUAL: [side-by-side] Two more pairs: design decision inside a requirement and two requirements in one sentence; a single technique or a single level of the organization.
MOTION: The cards appear on "use a dropdown", "one sentence" and "only managers"; the fixes appear on "state the need" and "split it".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Number three is putting a design decision into a requirement, or packing two requirements into one sentence. Use a dropdown to choose the class is a design. A member can select a class session to book is a need. And a sentence that asks for booking and a two second response cannot be accepted or rejected cleanly, because you cannot tell which half failed. State the need, and split the sentence. Number four is relying on a single technique or a single level of the organization. If you only interview managers, you will hear a tidy view of the work and miss how it is done. If you only send questionnaires, you will get breadth and no reasons. Use a combination, in an order you can justify, and cover the hierarchy. Document analysis and observation often surface requirements that no one thought to mention in an interview.
TRANSITION: Dissolve.

### Scene 55  ·  54:36 to 55:35  ·  58 sec  ·  ~141 words
VISUAL: [slide] A final pair: "Pasting AI output unchecked" with a red flag, and "Verify, mask, disclose" with a green check.
MOTION: The red flag appears on "pasting AI output"; the green fix builds on "source passage"; the closing line fades on "you own the table".
AVATAR: Picture-in-picture bottom-right.
CAPTION NOTES: Say "A I".
NARRATION: Number five is pasting AI-generated requirements into a document without checking each one against a source, or uploading transcripts that identify people to a tool nobody approved. The statements will read fluently, and that fluency is what makes them dangerous. A fabricated requirement that sounds sensible can survive all the way into a design. The fix is simple but dull. Keep the source passage next to every AI-drafted line. Delete anything you cannot trace. Mask names before you upload. And write the AI-use note. If you remember only one thing from this segment, remember that every one of these mistakes is a failure to be specific, a failure to cover enough voices, or a failure to check. Those three habits, being specific, being broad, and checking, are what separate a requirements list that helps a project from one that merely exists.
TRANSITION: Cut.

## SEGMENT 14 [summary]: Summary and what comes next
### Scene 56  ·  55:35 to 56:31  ·  56 sec  ·  ~136 words
VISUAL: [timeline] A summary timeline across the lecture: requirement kinds, quality, gathering practices, five techniques, comparison, storyboards and prototypes, AI.
MOTION: Each stop lights up on "functional", "interviews" and "AI"; the Pulse whiteboard shrinks into the corner on "your plan".
AVATAR: Full-screen presenter, warm and direct.
CAPTION NOTES: Spell "non-functional" and "Hawthorne".
NARRATION: Let's pull it together. Requirements determination turns organizational pain into statements a team can design, build and test. Functional requirements describe what the system does or holds. Non-functional requirements describe how well and under what conditions, and they carry numbers. Business requirements explain why. Good statements are singular, verifiable, free of design and traceable. While gathering, collect first and classify later, and protect the project with a scope and a future enhancements list. Interviews give depth. JAD gives integration. Questionnaires give breadth. Document analysis shows the as-is system cheaply, and observation shows what people actually do, subject to the Hawthorne effect and to periodic activity. A plan combines techniques in a reasoned order. Storyboards and prototypes let people react to something concrete, and AI can speed the clerical work, if you verify, protect privacy and disclose.
TRANSITION: Dissolve.

### Scene 57  ·  56:31 to 57:32  ·  61 sec  ·  ~147 words
VISUAL: [slide] Preview card for Lecture 5A "Requirements follow-through: definition document, traceability and as-is versus to-be", with an Assignment 2 due badge.
MOTION: The 5A card slides in on "requirements follow-through"; the due badge appears on "start of week five".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: Say "Lecture five A". Say "as-is versus to-be".
NARRATION: Next time, in lecture five A, we take the raw findings from this week and follow them through. You will assemble a requirements definition document, develop traceability so every statement links forward to the models and tests that satisfy it, and look closely at how today's way of working differs from the system you are about to build. Before then, finish assignment two, due at the start of week five. That means your plan for the five techniques with a reasoned order, five original stakeholder quotes with derived requirements at three levels, and a table with at least ten functional requirements and three testable non-functional ones. Try the requirement sorter again, and use the in-class activity to practice writing statements with numbers and sources. Bring one quote that bothers you to the next session. The best requirements usually start with a sentence somebody almost did not say.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Requirements determination" with the lecture and week identifiers
- Definition card: a requirement is a checkable statement about what the system must do or how well it must do it
- Two-column board: "Does or holds" (functional) and "How well" (non-functional), plus "Why" (business)
- Quality checklist: necessary, unambiguous, singular, verifiable, feasible, free of design, traceable
- Weak versus strong rewrites: "should be fast" versus a measured search time; "use a dropdown" versus "select a class session"
- Minimal requirements table columns: ID, Statement, Type, Priority, Source
- Question types: closed, open, probing, with Pulse Fitness examples
- JAD checklist: facilitator, ten to twenty users, one or two scribes, ground rules
- Heatmap labels: Depth, Breadth, Integration, User involvement, Cost; Low, Medium, High
- Five-step technique sequence for Pulse Fitness with one reason per step
- AI cautions: verify, protect privacy, check numbers, disclose
- Worked example rows: BR-1, FR-12, NFR-04, FR-13, FE-01

## ASSETS NEEDED
- Export the four diagrams from the site: w04b-quote-to-requirements.svg, w04b-interview-levels.svg, w04b-technique-heatmap.svg and w04b-pulse-sequence.svg
- Screen-record the requirement-sorter widget: answer a functional card, then the mixed card, then show the better-wording feedback and the final summary
- Build the running Pulse Fitness whiteboard that grows across the lecture: the two-column board, the interview timeline, the questionnaire funnel and the source log
- B-roll or illustrations: a busy studio lobby with a tablet and a sticky note, a facilitated workshop room, a paper wireframe being tested, a person observing a front-desk shift from the side
- Mock exports for the document analysis scene: a ClassSpot export with a free-text notes column, a FitBill report template, a photographed paper equipment binder
- Animated loop for the worked example showing quote to requirements to next technique and back

## CHAPTER LIST
- 00:00 Cold open: Shouting names across the lobby
- 01:15 What you will be able to do
- 02:09 What a requirement is, and the two kinds
- 08:11 Requirement quality and best practices
- 13:55 Pause and try: one sentence, two requirements
- 17:06 Interviews
- 22:47 JAD sessions and questionnaires
- 27:21 Document analysis and observation
- 32:02 Comparing techniques and building a plan
- 37:38 Pause and try: choose the techniques
- 40:57 Storyboarding, prototyping and AI-assisted work
- 46:24 Pulse Fitness worked example: from one quote to traceable requirements
- 52:40 Common mistakes
- 55:35 Summary and what comes next

