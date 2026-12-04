---
week: 12
lecture: b
title: Wireframes
status: deck-based
minutes: 60
objectives: CO-9, CO-6, CO-4
---

## Overview

Lecture 12A gave you the principles and the process for designing the human-computer interaction (HCI) layer. This lecture covers the tool analysts reach for first when they turn that process into something people can react to: the wireframe. A wireframe is a plain, deliberately unstyled drawing of one screen that shows what goes where, what the person can do, and where each action leads. We look at why analysts draw wireframes before anyone writes interface code, and then at the three fidelity levels, low, mid and high, which control how finished a wireframe looks and therefore what kind of feedback it attracts. We take one Pulse Fitness screen apart, the member's Book a class screen, and one more, the front-desk check-in console, to see the parts every wireframe needs and the states it must show. We close with seven best practices and a six-question checklist you can run on any wireframe. The Week 12 lab and the interface part of the later assignment ask you to produce and check exactly this kind of work.

## Why it matters

A systems analyst is the person who carries what stakeholders need into something developers can build, and the wireframe is where that translation first becomes visible to the stakeholders themselves. A sponsor will rarely read a use-case description closely, but she will point at a sketch and say "that is not how the front desk works." Finding that out on a drawing costs minutes. Finding it out after the screen is built costs a sprint and a conversation nobody enjoys. At Pulse Fitness the stakes are specific: front-desk associates are mostly part-time students who turn over often, so the console must be learnable almost at a glance; members "vote with their feet" if booking gets worse; and the booking complaints that motivated the project, silent overfilling and a missing waitlist, are failures that a screen must make visible and recoverable. A good analyst can pick the right fidelity for the question on the table, draw the states that matter, and critique a wireframe against a checklist instead of against taste.

## Learning objectives

- Explain what a wireframe is, name its three purposes, and place it in the design process between the interface standards and the interface prototype. (CO-9)
- Distinguish low, mid and high fidelity by what each shows, which question it can answer and what it costs to change, and choose the lowest fidelity that can answer a given question. (CO-9)
- Draw a wireframe of a Pulse Fitness screen that shows layout regions, navigation, real content, interactive elements and annotations, in the default, success and full-class states. (CO-9)
- Draw a screen flow as a small state-machine-style diagram whose screens correspond to canonical Booking states and whose arrows carry guards. (CO-6)
- Apply the seven best practices and the six-question checklist to critique a wireframe, and trace each of its screens and states back to a use case. (CO-4)

## Key terms

- **Wireframe**: A plain, unstyled drawing of one screen or page that shows its structure, layout, navigation, content areas and interactive elements without finished visual design.
- **Fidelity**: How closely a wireframe resembles the finished product in detail, content and appearance.
- **Low-fidelity wireframe**: A rough sketch of boxes and generic labels that settles which regions a screen has, their order and where people go next.
- **Mid-fidelity wireframe**: A tidy, unstyled layout with real labels, real status words and realistic sample data, used to check wording and whether the layout survives real content.
- **High-fidelity wireframe**: A polished, often clickable depiction that looks close to the product, with colour, type and emphasis, used to test visual design and feel.
- **Mockup**: A static, finished-looking picture of a screen, with visual design applied but no behavior.
- **Prototype**: A version of the interface that responds to input, such as clickable screens, built to learn how people use it.
- **Screen state**: One condition a screen can be in, such as default, success, full class or error, each of which needs its own drawing.
- **Screen flow**: A diagram of the screens in a task with arrows for the actions and events that move a person from one to the next.
- **Annotation**: A short written note attached to a wireframe element that records behavior, rules or reasons the drawing cannot show.
- **Information architecture**: The way a system's content and functions are grouped, ordered and labelled so that people can find them.
- **Screen template**: A reusable arrangement of regions, such as header, navigation and work area, shared by many screens.

## What a wireframe is and why you draw one

### The definition, in one sentence of practice

A wireframe is a blueprint for a screen. A building blueprint shows where the walls, doors and stairs go, and it says nothing about the paint. A wireframe is the same: it shows where the header, the navigation, the list of classes and the Book button go, and it leaves out colour schemes, photographs, fonts and brand polish on purpose. It is traditionally drawn in black, white and grey so that no one mistakes it for a finished design. What it must show is the screen's structure, its layout, its navigation, its content areas and the elements a person can act on, along with enough annotation to say what each action does.

That last part is what separates a wireframe from a doodle. A doodle of a phone with some rectangles says that the author has been thinking. A wireframe of the Book a class screen says that a list of class cards sits under a day picker, that each card shows the class name, start time, studio and seats left, that the card has exactly one primary action, and that the action reads Book when seats remain and Join waitlist when the class is full. Another analyst could build from that, or argue with it, which is the point.

### The three purposes

Wireframes serve three purposes, and it helps to know which one you are serving when you draw.

**Structural clarification.** Before arguing about how a screen looks, the team must agree on what the screen contains and how it is arranged. Drawing forces the questions into the open. Does the member pick a day first or a studio first? Where does the waitlist action live? Is "My bookings" a tab or a page behind the profile? A written requirement can stay vague about these things for months. A drawing cannot.

**Generating design ideas.** Because a wireframe is cheap, you can draw three versions in the time it would take to build one. The cheapest way to find a good design is to produce several bad and medium ones and compare them. A team that has drawn only one layout has not designed, it has transcribed the first idea it had.

**Iterative, incremental improvement.** A wireframe is meant to be changed. Draw it, show it to a stakeholder, note what confused her, redraw, and show it again. Each round improves one thing, and no round is expensive enough to make anyone defensive. This is the same logic as the adaptive methodologies from Week 4, applied to a single screen: learn early, in small steps, while change is nearly free.

### Where wireframes sit in the design process

In 12A you saw the interface design process: use scenarios, navigation structure, interface standards and then an interface prototype, with a user evaluation looping back. The wireframe is how the first three steps become visible and how the fourth begins. A use scenario says what a front-desk associate wants to do. The navigation structure says which screens exist and how they connect. The interface standards sheet says which patterns repeat. The wireframe puts one screen on a page using all three. Later wireframes become the first, rough form of the prototype, and a prototype is what you put in front of users for evaluation.

Wireframes also inherit from the analysis models you have already built. The main flow of the Check In at Front Desk use case lists what the associate does step by step, and each step needs a screen element. Each alternate flow, such as "member has no booking for today" or "membership is frozen", needs a screen state. The Booking state machine supplies the vocabulary for status labels: Requested, Confirmed, Waitlisted, CheckedIn, Completed, Cancelled and NoShow. A wireframe that invents new status words has quietly disagreed with the model.

### Wireframe, mockup, prototype

These three words get used loosely. For this course, keep them apart.

| | Wireframe | Mockup | Prototype |
|---|---|---|---|
| Shows | Structure, content and actions | Final visual design of a screen | How the interface responds |
| Looks finished? | No, on purpose | Yes | Varies |
| Responds to clicks? | Not usually | No | Yes |
| Typical question | What belongs on this screen? | Is the look right? | Can people complete the task? |
| Pulse example | Boxes and labels for Book a class | Branded picture of the same screen | Tappable version of the booking flow |

The boundaries blur. A wireframe with hot-spots linking the screens behaves like a simple prototype, and a high-fidelity wireframe is nearly a mockup. What matters is the question you are asking, because the right form follows from it. That leads straight to fidelity.

## Low, mid and high fidelity

### Fidelity is how finished it looks

**Fidelity** is how close a wireframe is to the finished product. The three levels are low, mid and high, and the useful way to think about them is by the question each one can answer. Look at the same Pulse Fitness Book a class screen at all three levels.

{{svg: w12b-fidelity-ladder.svg | Three panels in a row show the Pulse Fitness Book a class screen at low, mid and high fidelity. The low panel uses dashed boxes with generic labels. The mid panel uses grey boxes with real labels such as Cycling 6:00 a.m. and Join waitlist. The high panel adds colour, a filled header, a Confirmed status pill and a filled Book button. Under each panel are the questions that fidelity can answer and an illustrative cost to change. An arrow along the bottom shows detail and cost to change increasing from left to right. | The same screen at three fidelities. Detail rises from left to right, and so does the cost of changing it and the risk that people defend the details. The change costs are illustrative.}}

### Low fidelity: boxes and labels

A **low-fidelity wireframe** is a sketch. It uses boxes, lines and generic labels such as "Class name", "time, seats" and "Action". It can be pencil on paper or a few rectangles on a whiteboard. It tells you which regions the screen has, in what order, and where a person goes next. It focuses on layout, navigation and information architecture and nothing else.

Its strength is that it is almost free and that nobody thinks it is done. When the front-desk lead sees a dashed box labelled "Roster", she feels free to say "put the walk-in button above it." Because no one has spent an hour aligning the box, no one minds redrawing. Its weakness is that it hides everything about content. A generic label cannot tell you whether "Join waitlist" will be misunderstood, and a sketch cannot show what happens when a class name is too long for its row.

### Mid fidelity: real content, no styling

A **mid-fidelity wireframe** is tidy and still unstyled. The boxes are aligned, the labels are real words, and the screen carries sample data: Cycling, 6:00 a.m., Riverside, Full, Join waitlist. Designers use this level to iterate on the design, shape it into something close to final, and check that the layout holds when real content arrives.

Mid fidelity is the working level for most analyst deliverables. It answers whether the words say what will happen, whether the status vocabulary matches the Booking states, and whether twelve rows on the front-desk roster still fit. Its limits are visual: colour, type, spacing and brand are absent, so it cannot tell you whether a Waitlisted label stands out from Confirmed in bright light.

### High fidelity: looks like the product

A **high-fidelity wireframe** resembles the real product, with colour, type, icons, real images and often clickable links between screens. It answers visual-design questions: contrast, size of tap targets, emphasis, and how the finished screen feels when a person uses it. It is also what you build when you need a usability session where someone taps through a booking on a phone and you watch where they hesitate.

It is costly. A high-fidelity screen takes hours to build, restyle and re-link, and the cost makes the team reluctant to change it. It also changes how people respond. A screen that looks finished attracts comments about colour and icons instead of structure, and people are hesitant to criticise something that looks like someone's finished work. If the structure is wrong, high fidelity makes it harder to say so.

### Choose the lowest fidelity that answers the question

The rule that follows is simple: choose the lowest fidelity that can still answer the question you are asking. The question determines the level.

| Question | Lowest fidelity that answers it | Why |
|---|---|---|
| Should the member app have four top-level destinations or six? | Low | Navigation structure needs only labelled boxes |
| Will Join waitlist make a member think she already has a seat? | Mid | The words and status labels must be real |
| Does the roster layout survive twelve realistic names? | Mid | Placeholder boxes never overflow |
| Can a member see Waitlisted versus Confirmed in bright light? | High | Contrast and emphasis are visual properties |
| Where do members hesitate when joining a waitlist on a phone? | High, clickable | Timing a tap needs something that responds |

You rarely move straight up the ladder. A common pattern is to start low to settle structure, move to mid to settle content, and build high fidelity only for the few questions that need it, usually after the structure and wording are agreed. Skipping the lower levels does not save time. It moves the structure arguments to the most expensive version of the design.

{{widget: fidelity-wireframes | Compare the same Pulse Fitness Book a class screen at low, mid and high fidelity in three states (browsing, a full class and a successful booking), switch the annotations on, then use the second tab to match six design questions to the lowest fidelity that can answer each.}}

Try the second tab before reading on. Notice that the answers are never "always the most detailed one". The expensive level is justified only when the question is a visual one.

## Anatomy of a wireframe and the states it must show

### Five things every wireframe needs

Whatever the fidelity, a wireframe that can be built from contains five kinds of information. The diagram labels them on a mid-fidelity version of the front-desk check-in console.

{{svg: w12b-wireframe-anatomy.svg | A tablet-sized mid-fidelity wireframe of the front-desk check-in console with a header bar, a navigation column with Roster, Walk-in and PT sessions, a search box, four roster rows with names, class, status and a Check in button, and a message strip at the bottom. Five numbered callouts point to a layout region, the navigation, content, an interactive element and an annotation. A legend on the right explains each callout. | Anatomy of a mid-fidelity wireframe: the front-desk check-in console. The five numbered parts are layout regions, navigation, content, interactive elements and annotations. The names and times are illustrative sample data.}}

1. **Layout regions.** The big areas of the screen and their relative size: a header bar, a navigation column, a work area. Regions are the first thing to settle and the thing a low-fidelity sketch is best at.
2. **Navigation.** How a person moves elsewhere. The console has one destination per front-desk task: Roster, Walk-in, PT sessions (personal training sessions). This mirrors the earlier rule that navigation should follow use cases, not database tables.
3. **Content.** The information shown. In mid fidelity this is real: names, class names, times and Booking states in their canonical spelling.
4. **Interactive elements.** Buttons, links, fields and toggles, with their enabled and disabled conditions. In the diagram the Check in button is live only on a Confirmed row. A Waitlisted row shows a blocked action, and a CheckedIn row shows Done.
5. **Annotations.** Notes that explain what the picture cannot: "the row changes to CheckedIn at once, no pop-up." Without annotations a reviewer must guess the behavior, and guesses are where misunderstandings begin.

Annotations deserve a second look because they are the cheapest part to skip and the most expensive to lack. A Check in button on a drawing does not say whether the system shows a confirmation, changes the row in place or moves the associate to another page. That choice is the feedback principle from 12A. Writing it next to the button turns a decoration into a decision.

### The same screen has many states

A wireframe of the happy path is not a finished wireframe. A screen changes with the situation, and each situation needs its own drawing. For Book a class, four states matter immediately.

| State | What the screen shows | Booking state it leads to |
|---|---|---|
| Default (browsing) | Classes for the chosen day, seats left, Book on each | None yet |
| Success | A message such as "You're booked: Cycling, 6:00 a.m." and a Confirmed status | Confirmed |
| Full class | Join waitlist replaces Book, with a plain note that the class is full | Waitlisted |
| Not allowed on this plan | Book is replaced by a reason, for example that the class is outside the Basic tier's off-peak hours | None, no booking is created |

The full-class row is the one students most often get wrong. The tempting design leaves Book clickable and shows an error after the member taps it. The better design, the error-prevention principle from 12A, removes the mistake: when the class is full, the button already reads Join waitlist, so the only possible tap is the one that works. This is also why Lab 06 checks screen definitions for required states. A screen with only a default state has not been designed, it has been illustrated.

The front-desk console has its own states: the roster with a Confirmed member, a member with no booking today (offer a walk-in booking, do not show a doomed check-in button), a Waitlisted member whose check-in is blocked, and a member whose membership is frozen or cancelled. Each one comes from an alternate flow in the use-case description.

### From screens to a screen flow

One wireframe shows a moment. A task usually needs several screens, and the connections between them are part of the design. A **screen flow** shows them. It looks very much like a state machine, because it is one: screens are states, arrows are taps or system events, and brackets hold guards.

{{svg: w12b-screen-flow.svg | A state-machine style flow of screens. An initial node leads to the Class list screen, then to Class detail on tap a class. From Class detail, tap Book with the guard seats available leads to the Booked screen showing a Confirmed booking, and tap Join waitlist with the guard class full leads to the On waitlist screen showing a Waitlisted booking. From On waitlist, the event spot opens with the guard next in line leads to Booked, and tap Leave waitlist leads to Cancelled. From Booked, tap Cancel with the guard before class start leads to Cancelled. | Screen flow for booking a class. Screens are states, arrows are taps or system events, and brackets are guards. The Booked, On waitlist and Cancelled screens correspond to the canonical Booking states Confirmed, Waitlisted and Cancelled.}}

Read it as you would read the Booking state machine. From Class detail, tapping Book under the guard [seats available] reaches the Booked screen, where the booking is Confirmed. Tapping Join waitlist under the guard [class full] reaches On waitlist, where the booking is Waitlisted. From there the system event "spot opens" under [next in line] moves the member to Booked, and tapping Leave waitlist ends in Cancelled. A Confirmed booking can also be cancelled, but only [before class start], the same guard as the canonical machine.

The correspondence is deliberate. The screen flow is a view of the Booking state machine through the member's eyes: the Booking statuses show as words on screens, and the transitions show as taps and events. If a screen flow offers a move the state machine forbids, such as a Cancel button on a Completed booking, one of them is wrong, and it is cheap to find out now.

## Best practices

Seven habits mark good wireframe work. Each one is a rule of thumb that prevents a specific, common failure.

**1. Start from a design goal.** Before you draw, write the one question this wireframe is meant to answer: "Does the waitlist action read clearly?" or "Do the five front-desk tasks fit on one screen?" Without a goal, a wireframe becomes an opinion contest, and reviewers comment on whatever they notice first. With a goal, the review has a target and the wireframe has a fidelity. The goal also tells you when you are finished.

**2. Choose the right size.** Decide which screen you are drawing for and set the drawing frame to match. The member app is a phone-sized screen. The check-in console runs on a tablet or kiosk at the front desk, as the case packet's hardware line shows. A layout that works at tablet width may not fit a phone, so draw in the frame where the user will actually be and, if the screen must adapt, draw the second size separately instead of assuming it will shrink gracefully.

**3. Keep it simple.** Use few shapes, one line weight and no decoration. Every extra detail is something a reviewer can argue about and something you must redraw. Simplicity also protects the purpose of the exercise: if the screen has fifteen elements and the user needs three, the wireframe should make that visible.

**4. Maintain design consistency.** Use the same pattern for the same job everywhere. If the primary action sits at the right end of a card on the booking screen, it should sit at the right end on the cancellation screen. Reuse the Booking state names exactly, on the member screens and on the front-desk console. Consistency is the interface-standards sheet from 12A showing up in the drawing, and it is what lets a part-time associate learn the console quickly.

**5. Make navigation obvious.** A person should always be able to tell where they are and how to leave. Put the four member destinations, Classes, My bookings, Membership and Profile, in the same place on every screen. Name destinations after what the member is trying to do, and keep the path to the most common task short. A wireframe whose navigation is a mystery to the reviewer will be a mystery to the user.

**6. Do not get attached to the details.** A wireframe is a question, not a statement. The first draft of the roster will be wrong in ways you cannot see yet. Teams that fall in love with a drawing defend it, and defending is the opposite of iterating. Throwing a wireframe away is a normal outcome and often a sign the process worked.

**7. Use a tool that fits.** Paper, a whiteboard, a diagram editor such as draw.io and a design tool such as Figma are all legitimate, and the right one depends on fidelity and audience. Paper is fastest for low fidelity. A shared design tool is better when several people must edit, annotate or link screens together. Choose the tool that disappears, and avoid learning a complicated one when the question needs only boxes.

## The wireframe checklist and how to review a wireframe

### Six questions

Before a wireframe set is called done, ask six questions of it. They work as a review checklist for your own drawings and for a teammate's.

1. **Which screens are essential?** List what each actor needs to finish their tasks and make sure each has a screen.
2. **What is the flow through the task?** Trace the path from entry to goal, such as browsing to Confirmed, and find where people could stall or give up. This is often called the conversion funnel: the path a person walks toward completing the thing the system exists for.
3. **Are navigation and organization usable?** Check that people can find things and reverse out of them.
4. **What is the main goal and the exits of each screen?** Every screen should have a primary purpose and clear moves out of it.
5. **Which elements, content and interactive features does each screen carry?** Confirm that each is needed and that nothing important is missing.
6. **How do the parts combine into screen templates?** See whether screens share a recognizable arrangement, so that learning one teaches the rest.

Here is how they read against the Pulse Booking and Membership System (PBMS), at the level of the whole project rather than a single screen.

| Question | Applied to PBMS |
|---|---|
| Essential screens | Member: class list, class detail, booked, on waitlist, my bookings, membership, profile. Front desk: roster, walk-in booking, personal training check-in. Manager: schedule view. |
| Flow | Class list to class detail to Book or Join waitlist to a confirming screen. The shortest path to a seat is the one to protect. |
| Navigation | Four top-level destinations for members. Different, smaller navigation for the console, because it serves different tasks. |
| Goal and exits | Class detail exists to commit to a booking; its exits are Book, Join waitlist and Back. |
| Elements | Each class card carries name, time, studio, seats and one primary action. Nothing about nutrition or loyalty points, which are out of scope. |
| Templates | A shared header, bottom navigation and message area reused by every member screen. |

### Reviewing with people

A checklist catches structural mistakes. People catch the rest. When you review a wireframe with a stakeholder, give her a task, not a tour: "Show me how you would get into the Friday cycling class if it is full." Then watch where her finger goes. If she hesitates over Join waitlist, the wording needs work. If she looks for a button that is not there, you have found a missing element. Resist explaining the drawing. Every explanation you give is a gap in the design that you are covering with your voice.

Record each finding as a change, not as a verdict. "Rename Join waitlist to Join the waitlist, and add a note that it does not hold a seat" is something you can redraw by the end of the meeting. "She did not like it" is not. Then redraw and review again, which is the iterative improvement from the start of this lecture.

## Pulse Fitness worked example

Task: design the member's Book a class screen for Pulse Fitness, from low fidelity to a reviewable mid-fidelity set, using the checklist. Seat counts and class times below are illustrative assumptions for the exercise; the status names are the canonical Booking states.

**Step 1: Goal and frame.** The design goal is "can a member tell, without help, which classes she can book and what happens if one is full?" The frame is a phone, because members book on mobile-responsive web or an app. The fidelity is low, because the open question is structure.

**Step 2: Low-fidelity regions.** Draw a header with the title, a row of day buttons, a scrolling list of class cards, and bottom navigation with Classes, My bookings, Membership and Profile. Each card has a name, a time-and-seats line and one action box. At this level the team argues about the day picker versus a studio picker, and decides on day first, because the case says members want cross-studio visibility and the studio can be a filter.

**Step 3: List the states from the use case.** The Book a Class main flow gives the default and success states. The Join Waitlist extension, triggered at the extension point "class is full", gives the full-class state. The Basic tier's off-peak limit from the case packet gives a fourth state, a class the member's plan does not include.

**Step 4: Move to mid fidelity.** Replace generic labels with real content: Cycling, 6:00 a.m., Riverside, 4 seats left, Book. In the full-class state, Cycling shows Full and Join waitlist. In the success state the message strip says "You're booked: Cycling, 6:00 a.m." and the card shows Confirmed with a Cancel link. In the plan-limit state the Book button is replaced by "Premium plans only", so a Basic member never taps something that will fail.

**Step 5: Draw the screen flow.** Connect Class list, Class detail, Booked, On waitlist and Cancelled with guards [seats available], [class full], [next in line] and [before class start], as in the figure. Check each screen name against the state machine: Booked means Confirmed, On waitlist means Waitlisted.

**Step 6: Run the checklist.**

| Checklist question | Result |
|---|---|
| Essential screens | Five for this task; a sixth, My bookings, is a separate wireframe |
| Flow | Class list to Confirmed takes three taps; that is the funnel to protect |
| Navigation | Bottom navigation identical on every screen |
| Goal and exits | Class detail commits; exits are Book, Join waitlist and Back |
| Elements | One primary action per card; Cancel is a quiet link, not a second button |
| Templates | Header, message strip and bottom navigation are the shared template |

**Step 7: Review with a task.** A studio manager is asked to join a full class. She taps Join waitlist, sees "On waitlist" and asks, "Do I have a seat?" That reveals a wording problem the low-fidelity sketch could never have shown. The fix is an annotation and a label: the On waitlist screen says "You're on the waitlist. You do not have a seat yet. We will confirm you if a spot opens." That text mirrors the state machine, where a Waitlisted booking becomes Confirmed only on the spotOpened event.

**Step 8: Decide whether to go to high fidelity.** The structure and wording are now settled. The one open question is visual: will Waitlisted and Confirmed be distinguishable at a glance in bright morning light? That question justifies a high-fidelity version of two states and nothing else. The team builds only those, leaving the rest at mid fidelity.

The reasoning to carry away is the sequence: goal, frame, lowest fidelity that answers the question, states from the use case, flow checked against the state machine, checklist, task-based review, and only then selective polish.

## Common mistakes

- **Starting at high fidelity.** A polished first draft invites reviewers to debate colours and makes the team protect hours of work. Start where the open question is structural and move up only as questions become visual.
- **Drawing only the happy path.** A screen with a default state and no full-class, error or not-allowed state is incomplete. Alternate flows in the use case become states on the screen.
- **Inventing new words for the same status.** If the booking screen says "Reserved", the console says "Booked" and the model says Confirmed, the interface disagrees with the analysis. Reuse the canonical Booking state names.
- **Placeholder text everywhere.** Filler text such as "Item 1" and "Text goes here" hides the problems real content causes, such as long class names, twelve roster rows or a status word that confuses. Use real Pulse names at mid fidelity.
- **Skipping annotations.** A button with no note about what happens next leaves behavior to the reader's imagination. Write down feedback, enabled conditions and where each action leads.

## Check yourself

{{check
q: Pulse's team is arguing about whether the member app should list classes by day first or by studio first. Which wireframe is the best fit for settling this?
a: A high-fidelity clickable prototype with the brand colours applied
a: A low-fidelity sketch of boxes and labels | correct
a: A written specification with no drawing at all
a: A mid-fidelity wireframe with twelve rows of sample member names
why: This is a structure question about what comes first. A low-fidelity sketch answers it in minutes and invites changes, while a polished screen would add colour arguments to a layout argument.
}}

{{check
q: A class is full. Which wireframe design best follows the error-prevention principle?
a: Keep Book clickable and show an error message after the member taps it
a: Hide the class from the list until a seat opens
a: Replace Book with Join waitlist on that class's card | correct
a: Show Book in grey with no explanation
why: When the button already reads Join waitlist, the only possible tap is one that works, and the member learns the class is full before acting. Hiding the class or greying the button without a reason removes information the member needs.
}}

{{check
q: Which statement about the screen flow for booking a class is correct?
a: The Booked screen corresponds to the canonical Booking state Confirmed, and tapping Cancel on it is allowed only before class start | correct
a: The On waitlist screen corresponds to the Confirmed state, because the member has acted
a: A Cancel button should appear on a Completed booking for tidiness
a: Arrows in a screen flow show data stored in the database
why: Screens in the flow map to Booking states, and arrows are taps or system events with guards. Booked is Confirmed, On waitlist is Waitlisted, and Cancel is guarded by [before class start].
}}

{{check
q: Why does a high-fidelity wireframe tend to produce weaker feedback on structure than a low-fidelity one?
a: It always contains fewer elements than a sketch
a: Reviewers focus on visual details and hesitate to criticise something that looks finished | correct
a: It cannot show navigation
a: It is drawn in black and white only
why: Polish shifts the conversation to colours and icons and makes people reluctant to challenge the layout. The cost to change also makes the team more likely to defend it.
}}

{{check
q: Which element of a mid-fidelity front-desk wireframe is an annotation?
a: The Check in button on a Confirmed row
a: A note beside the roster saying the row changes to CheckedIn at once with no pop-up | correct
a: The row showing Priya Shah, Cycling 6:00 a.m. and Confirmed
a: The Roster item in the navigation column
why: An annotation is written explanation of behavior or reasons that the drawing cannot show. The button, the sample row and the navigation item are interactive, content and navigation elements.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 3 to 4 students.

**Scenario.** The Pulse Booking and Membership System needs a "My bookings" screen in the member app, where a member sees what she has booked and can cancel. It must handle Confirmed bookings (with a Cancel option before class starts), Waitlisted bookings (with a Leave waitlist option) and today's bookings, where the member can see she is checked in after the front desk records it. Use paper, a whiteboard, draw.io or Figma, and use the fidelity-wireframes widget to check your choices.

**Steps**

1. (0 to 5 minutes) Write the screen's design goal as one question and name the frame, using the lecture's best practices. List the Booking states the screen can show.
2. (5 to 13 minutes) Draw the low-fidelity wireframe: layout regions, bottom navigation with the four member destinations, and a generic booking card. Label the primary action for each Booking state.
3. (13 to 21 minutes) Redraw at mid fidelity with real Pulse content for three bookings in three different states. Add at least three annotations that state feedback or enabled conditions, and include at least two design ideas of your own beyond the obvious, such as how the screen warns about a Cancel after class start.
4. (21 to 26 minutes) Draw the screen flow for Cancel and Leave waitlist with guards, checking each screen against the canonical Booking state machine.
5. (26 to 30 minutes) Run the six-question checklist on your set and swap with another team for a task-based review: ask them to cancel the Friday cycling class. Record two findings as changes.

**Deliverable:** One page or file per team with the low and mid wireframes, the screen flow, the checklist results and the two review findings, submitted at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Regions, navigation, content, interactive elements and annotations are present; every state uses canonical Booking names and guards; the flow agrees with the state machine | 10 |
| Pulse Fitness fit | Real Pulse content, the case's four member destinations, at least two thoughtful ideas that suit the booking use cases, fidelity choice explained | 8 |
| Clarity | Readable drawings, specific annotations and review findings written as changes that could be redrawn | 7 |

## Summary

A wireframe is an unstyled blueprint of one screen that shows structure, layout, navigation, content and interactive elements, and it serves three purposes: clarifying structure, generating design ideas, and improving a design in cheap, repeated steps. Fidelity measures how finished it looks. Low fidelity answers structure questions, mid fidelity answers wording and realistic-content questions, and high fidelity answers visual and feel questions, so the rule is to use the lowest fidelity that answers the question you have. Every wireframe needs layout regions, navigation, content, interactive elements and annotations, and every screen needs its states, because alternate flows in the use cases become screens. A screen flow connects screens as a state machine does, and its screens should agree with the canonical Booking states. Seven best practices and six checklist questions turn critique from taste into method, and task-based reviews turn feedback into changes you can redraw.

## What's next

Lecture 13A moves to the physical architecture layer: server-based, client-based and client-server designs, and cloud and Internet of Things (IoT) architectures. The wireframes you draw here already imply architecture decisions, such as the front-desk console needing near real-time bookings and members using the app on phones over uncertain Wi-Fi, so keep your annotations handy. Lab 06, the UI wireframe and form validator, is assigned this week; its due date is on the week overview. Its screen-coverage check is the mechanical version of this lecture's states table, so apply it to your own Book a class wireframe.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, Chapter 10: the human-computer interaction layer, the interface design process and interface prototyping, which this lecture's wireframes feed.
- Figma Resource Library, "What is wireframing?": an introductory treatment of wireframe purpose, fidelity levels, best practices and a design checklist, a widely used practical reference.
- Pulse Fitness Case Packet v1.0, Assignment 6 Part A and Lab 06: the Book a class and check-in console wireframes, the success and full-class states, and the screen-state coverage check used in this lecture.
