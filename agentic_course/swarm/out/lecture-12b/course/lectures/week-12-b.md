---
week: 12
lecture: b
title: Wireframes
status: deck-based
minutes: 60
objectives: CO-9, CO-4
---

## Overview
A wireframe is a deliberately plain drawing of one screen. It shows what is on the screen, where each thing sits, what can be tapped and how a person arrives and leaves, and it leaves color, type and imagery for later. In Lecture 12A we met the four-step interface design process, and wireframes are the main tool for its last step, the interface prototype, because they let users react while a change still costs minutes instead of code. This lecture covers the purposes of a wireframe, the three levels of fidelity (low, mid and high) and what each level can and cannot decide, and what a good wireframe contains, including the screen states that happy-path sketches forget. It then gives seven best practices and a six-question checklist for reviewing a set of wireframes. Everything is applied to the Pulse Fitness Book a Class screen, which an interactive widget draws at all three fidelities so you can compare them side by side. By the end you should be able to pick the cheapest fidelity that answers a design question, draw a state-complete wireframe set, and review it against the checklist.

## Why it matters
A systems analyst is often the person who draws the first wireframe, or the person who sits with stakeholders and reads one aloud, screen by screen, to see whether it matches the work. A wireframe is where the use cases and the Booking state machine meet a layout, and it is the cheapest place to discover that the models disagree with each other or that a screen is missing. The Pulse case timeline puts architecture, data and interface design in months four to six, while construction starts in month five, so a layout change that arrives late collides with code that is already being written. The case also reports roughly 150 booking complaints a month and front-desk associates who turn over often and need software that is fast to learn. Those problems are decided on screens: whether a full class offers Join Waitlist, whether a frozen membership is explained in words, whether the roster opens ready to use. Both Lab 06 and Assignment 6 ask you to produce wireframes that show more than the happy path, and the week overview has the due dates.

## Learning objectives

- Explain the purposes of a wireframe (structural clarification, generating design ideas, and iterative improvement) and distinguish it from a storyboard, a mockup and an interactive prototype. (CO-9)
- Compare low, mid and high fidelity wireframes and choose the cheapest level that can answer a given design question. (CO-9)
- Draw a wireframe set for a Pulse Fitness screen that covers its default, success, full-class and error states, with annotations tied to the Booking states. (CO-9, CO-4)
- Trace each screen in a wireframe set to the use case and functional requirement it serves, and draw the user flow between screens. (CO-4, CO-9)
- Apply the seven best practices and the six-question checklist to review a wireframe set and list the questions it leaves open. (CO-9)

## Key terms

- **Wireframe**: A simplified drawing of one screen that shows its structure, layout, content, navigation and interactive elements without final visual design.
- **Fidelity**: How closely a design drawing resembles the finished product in visual detail, realism of content and interactivity.
- **Low-fidelity wireframe**: A rough sketch of boxes, placeholders and key labels that settles layout, navigation and information structure.
- **Mid-fidelity wireframe**: A cleaner, usually grayscale drawing with real labels and realistic content, used to refine wording, structure and screen states.
- **High-fidelity wireframe**: A polished drawing with color, type, icons and sometimes click-through links, close to how the finished screen will look.
- **Interface prototype**: A stand-in for a screen, form or report that users can react to before it is built; wireframes, storyboards and clickable simulations all count.
- **Screen state**: One distinct appearance of a screen, such as default, success, full, empty or error, caused by the data or by what the user just did.
- **User flow**: The route a user takes through screens to finish a task, including decisions and branches.
- **Task funnel**: The ordered steps a user must complete to reach a goal; every extra step is another chance to give up.
- **Screen template**: A reusable layout, such as a list screen or a form screen, shared by several screens so the interface stays consistent.
- **Annotation**: A short note on a wireframe that explains behavior or a decision the drawing cannot show, such as what a button does or which rule controls a state.

## What a wireframe is and why we draw one

### A floor plan for a screen

Before a building is built, an architect draws a floor plan. It says where the rooms are, how wide the doors are and how you get from the entrance to the kitchen, and it says nothing about paint or furniture. A wireframe is the same kind of drawing for a screen. It shows the areas of the screen, the controls in them, the content they hold and the ways out, and it leaves color, typography and photographs for later. Most wireframes are grayscale for exactly this reason. If the drawing has no color, nobody can argue about color, and the conversation stays on the question that is cheap to settle now: is the right thing in the right place?

A wireframe covers one screen. The route between screens is a user flow, and a sequence of screens that tells the story of one scenario is a storyboard. Both appear later in this lecture, because a wireframe is rarely useful alone.

### Three purposes

A wireframe does three jobs, and it helps to name them because they explain why the drawing is kept rough.

- **Structural clarification.** Drawing a screen forces decisions that a written requirement can skip. Which information is on this screen? What comes first? Is the main action visible without scrolling? The sentence "a member can book a class" does not say whether Book is a button on every row or a button on a detail page, but a wireframe cannot be drawn without choosing one.
- **Generating design ideas.** A sketch costs a minute, so a team can draw four versions of the booking screen and compare them. Nobody defends the first idea because nobody has invested in it. This is the reason to draw alternatives before settling.
- **Iterative and incremental improvement.** A wireframe is revised in rounds. Users react, the team changes the drawing, and users react again. Each round removes a misunderstanding while it is still cheap, which is the loop at the end of the design process from Lecture 12A.

### Where wireframes sit among the prototyping tools

In 12A, the interface prototype was step four of the design process. A wireframe is one kind of prototype, and it helps to keep neighbors apart, because teams use the words loosely.

| Artifact | What it shows | The question it answers | Pulse Fitness example |
|---|---|---|---|
| **Wireframe** | Structure and content of one screen | Is the right thing in the right place? | The Book a Class list with its Book and Join Waitlist buttons |
| **Storyboard** | A sequence of screens for one scenario | Does the story of the task hold together? | Open Classes, tap Book, see Confirmed |
| **Mockup** | A static picture with the final look: color, type, imagery | Does it look right? | The branded Book a Class screen |
| **Interactive prototype** | A clickable simulation, often built from linked frames | Does it behave right when someone tries it? | Tapping Book on the prototype changes the row to Confirmed |

The vocabulary varies from team to team. Some people call a polished wireframe a mockup, and some call a clickable one a prototype. What matters is that your team agrees on the words, so that "I will show you a wireframe" means the same thing to the analyst and to the front-desk associate in the room.

### Why plain is a feature

A drawing that looks finished invites comments about finish. A drawing that looks rough invites comments about structure, and structure is what you want to change before code exists. The Pulse case timeline shows the stakes. Moving a button on paper costs a minute. Moving it after the screen is built, tested and trained costs a change request, a retest and a reprint of the quick-reference card. Wireframes are cheap insurance against expensive change.

### Every wireframe has a parent

A wireframe is not decoration drawn from imagination. Each one should trace to a use case and a requirement, the same way every class traced to a use case earlier in the course. The Book a Class screen traces to the use case Book a Class and to functional requirements FR-01 (book an available class), FR-02 (waitlist a member when the class is full) and FR-07 (show Confirmed or Waitlisted status clearly). The front-desk console traces to Check In at Front Desk and FR-04 (a real-time, authoritative booking list at the front desk). If you cannot name the parent, ask whether the screen is needed.

## Three levels of fidelity

{{svg: w12b-fidelity-ladder.svg | Three phone screens side by side showing the Pulse Fitness Book a Class list at low, mid and high fidelity, with dashed placeholder boxes on the left, real labels in grayscale in the middle, and color and icons on the right | The same screen at three levels of fidelity. The structure never changes; only the detail added does. Each step costs more to change.}}

**Fidelity** is how closely the drawing resembles the finished screen. It is not one dial. It has several dimensions that can move separately: visual detail (color, type, icons), content realism (placeholder bars or real words), interactivity (static or clickable) and breadth (one screen or a connected flow). For teaching, three levels are enough, and the same Pulse screen at each level makes the difference concrete.

### Low fidelity: boxes, placeholders and a few labels

A **low-fidelity wireframe** is a rough sketch, on paper or a whiteboard or in a drawing tool with only gray boxes. Text is represented by bars or short role labels such as Menu. Only labels that carry structure, such as the names of buttons, are written out. Low fidelity settles layout, navigation and information structure: which areas the screen has, what order they come in, where the menu and the main action sit, and how a member arrives and leaves.

In the Pulse example, low fidelity answers questions like these. Do the four menu destinations belong on every screen? Is each class a row with one main action on the right? Should the front-desk console open on today's roster instead of a search box? All of them are about arrangement. None needs real words, and all become expensive to change once the words and colors have been polished.

What it cannot tell you is whether real content fits. A box labeled "button" looks fine at any width, but the real label might not fit inside it.

### Mid fidelity: real labels and realistic content, still grayscale

A **mid-fidelity wireframe** is the working drawing. It stays grayscale and plain, but the placeholders are replaced by real class names, times, seat counts, button labels and the Booking state words, drawn at realistic proportions on a consistent grid. It is the level at which a team does most of its refining. Mid fidelity answers questions like these. Does "Join Waitlist" fit on one line next to the class name on a small phone? Do the status words on the roster match the Booking states (Confirmed, Waitlisted, CheckedIn, NoShow) or has a synonym crept in? Is there a screen for every state? How many steps does the task take?

Mid fidelity costs more to change than low fidelity because labels and states must stay consistent across frames. Rename a state and every screen that shows it needs the edit. That is the price of realism, and it is also why mid fidelity catches vocabulary problems that sketches hide.

What it cannot tell you is how the screen will look and feel. There is no color to test, no real touch-target size at actual scale, and no sense of motion.

### High fidelity: visual design added

A **high-fidelity wireframe** adds visual design: color, typography, icons, imagery and sometimes links between frames so that it can be clicked through. It looks like a picture of the finished product. High fidelity answers questions that only the look can answer. Is the text readable against its background? Does a Full tag in red still work for a member who cannot tell red from green, or is color carrying the whole meaning? Does the owner approve of the look before developers start? Do developers have enough detail to build from?

It costs the most to change, because color, spacing and icons are tied together, and a polished screen makes people reluctant to cut anything. It also cannot rescue a structure that nobody checked earlier. A beautiful screen with the wrong flow is still the wrong screen.

A common definition describes a wireframe as a black-and-white drawing without design detail. That description fits low and mid fidelity well. A high-fidelity wireframe has crossed into the territory that other people call a mockup or a prototype, and this is one more reason to agree on vocabulary on day one.

| | Low | Mid | High |
|---|---|---|---|
| **What it shows** | Boxes, placeholders, key labels | Real labels and content, grayscale | Color, type, icons, maybe clicks |
| **Decides** | Areas, order, navigation, flow | Fit of content, wording, states, step count | Look, readability, color use, sign-off |
| **Cannot tell you** | Whether real words fit | How it looks and feels | Whether the structure was right |
| **Cost to change** | Very low | Moderate | High |
| **Feedback it invites** | "Should Book be on the right? Do we need filters?" | "Where is the state for a full class?" | "Could the blue be brighter?" |

### The fidelity trap

The last row of the table is the one to remember. People respond to what they see. Show a polished screen early and the feedback is about polish, the structure goes unexamined and the team feels pressure to defend what looks finished. Show a rough one and the feedback is about the structure. The rule of thumb is to use the lowest fidelity that can answer the question in front of you, and to move up only when the question needs more. Questions about arrangement go to low fidelity, questions about words, fit and states go to mid fidelity, and questions about look and color go to high fidelity.

{{widget: fidelity-wireframes | Switch one Pulse Fitness Book a Class screen between low, mid and high fidelity and four screen states, turn on notes to see what each region does, then answer six design questions by choosing the cheapest fidelity that can answer each one.}}

The widget draws the same screen at all three levels. The class names, times and seat counts are illustrative content for the exercise. The status words come from the Booking states. Try the second tab after you have looked at all three levels: the drawing switches to the level you choose so you can see what is and is not visible there.

## What a wireframe contains

### Regions, elements and content

A wireframe is built from the layout you learned in 12A. The top area holds navigation, the large middle area is the work area and the bottom area is the status area. Inside those areas, a wireframe shows five kinds of thing.

1. **Regions**: the areas, such as the menu strip, the title and filter chips, the list of classes and the status line.
2. **Content**: what each region holds, at the level of realism the fidelity allows, from gray bars to the words "Cycling, Tue 6:00 am".
3. **Interactive elements**: buttons, links, text boxes and selection controls, the same families as in 12A.
4. **Navigation**: the menu and the other ways to move, and where each one leads.
5. **Messages**: confirmations, errors and help text, written the way a member will read them.

On top of these, good wireframes carry **annotations**: short notes on what a control does, which rule governs it, and any open question. A drawing shows what is on the screen; an annotation records why, and what happens when you tap. Developers and testers read the annotations as closely as the drawing.

### Screen states

A screen is not one picture. It is a set of pictures, one for each situation it can be in, and a **screen state** is one of them. The default state is the easy one. A wireframe set that shows only the default is a happy-path sketch, and the screen will fail in the field in whichever state nobody drew.

{{svg: w12b-screen-states.svg | Four mid-fidelity phone screens in a row: default browsing, booked and Confirmed, HIIT Waitlisted after joining the waitlist, and Yoga Waitlisted because the class filled during the tap, with the Booking state change named under each | Four states of one screen. States 2 and 3 follow from the capacity check in the Booking state machine. State 4 reaches the same state by an unplanned route.}}

For the Book a Class screen, the set looks like this.

| Screen state | What the member sees | Where it comes from |
|---|---|---|
| **Default** | Every row offers the action that fits it: Book where seats remain, Join Waitlist on a full class | No booking exists yet |
| **Success** | The row says Confirmed and offers Cancel booking; the status line says what happened | Requested to Confirmed on capacityChecked [seats available] |
| **Full, joined waitlist** | The row says Waitlisted and offers Cancel booking | Requested to Waitlisted on capacityChecked [class full] |
| **Error or surprise** | The class filled between loading the list and tapping Book; the screen explains what happened and offers an undo | Same transition as the one above, reached unexpectedly |
| **Empty** | No class matches the filters; the screen says so and offers to clear them | No data to list |
| **Loading** | The list is on its way; the screen says so instead of looking broken | Waiting on the system |

Lab 06 checks that a screen definition covers the default, success and full-or-waitlist states, and Assignment 6 asks for the success case and the full-class case on both screens. Treat those as the minimum, not the whole set.

### Screen states are not Booking states

The two ideas are related, and students mix them up. A **Booking state** is a stage in the life of a booking object: Requested, Confirmed, Waitlisted, CheckedIn, Completed, Cancelled or NoShow. A **screen state** is how a particular screen looks at one moment. One Booking state can appear on several screens, and one screen shows several Booking states at once, since a class list can have a Confirmed row, a Waitlisted row and an untouched row at the same time. The Booking states give the wireframe its vocabulary and its rules. The Booking state machine tells you which words can appear and which buttons are legal. For example, Cancel booking appears on a Confirmed row only before the class starts, because the Confirmed to Cancelled transition carries the guard [before class start]. The screen then decides how to show that.

The same machine helps with wording. Waitlisted can be cancelled by the member with the same event as a Confirmed booking, so both rows say Cancel booking, never Leave on one and Release on another. That is the consistency principle from 12A, applied from the model.

### What drawing the states exposes

Drawing every state is also a test of the specification, and it finds gaps that a requirements list hides. The Pulse materials leave four questions open, and a good wireframe set records them as annotations instead of inventing answers.

- **Waitlist order.** The case says Elite members get a priority waitlist, and the Booking state machine moves a waitlisted booking to Confirmed when a spot opens for the next in line. Neither says how priority changes the order, so a row that shows "position 3" would be promising a rule nobody has defined.
- **Waitlist without asking.** The state machine places a booking on the waitlist when the capacity check finds the class full, even when the full condition appears just as the member taps Book. Whether the member should be asked first is a design decision the case leaves open.
- **Late arrival at the front desk.** The main flow of Check In at Front Desk verifies that the class has not started, while the state machine allows a check-in on the class day until the class ends. The console's behavior for a member who arrives a few minutes late depends on which source is right.
- **Basic members and peak classes.** The case describes the Basic plan as off-peak but does not say how a peak-time class should appear to a Basic member: hidden, disabled with an explanation, or open with an upgrade prompt.

These are questions to take to stakeholders, for example in a Joint Application Development (JAD) session, a facilitated workshop where users and analysts decide together. Writing them on the wireframe as open questions is better than choosing silently.

## Wireframe best practices

Seven practices separate wireframes that move a project forward from wireframes that waste a week.

### 1. Start from design goals

Say in a sentence what this screen must achieve, and which scenario it serves, before drawing a box. For the Book a Class screen: a member finds a class at their studio and ends in a confirmed or waitlisted booking within two taps, and always sees the result in words. The goal gives you a test for every element. If a banner does not help the member book, it is clutter.

### 2. Choose the right size

Draw the frame at the size of the real device. The member app is phone-first, as 12A argued: a small screen, a thumb, no hover. The front-desk console runs on tablets or kiosks, according to the case's hardware budget, so its frame is larger and wider and its touch targets can be generous. A wireframe drawn on a wide canvas and later squeezed onto a phone hides every fit problem until late. Size also means scope: draw one screen at a time and connect them with a flow, instead of cramming a whole app into one frame.

### 3. Keep it simple

A wireframe is a communication tool. Every box should earn its place. Resist adding decoration, extra buttons or text paragraphs; if the main action is hard to find in the drawing, it will be hard to find on the screen. The Pulse row has a name, a time, a seat count and one action. Anything else needs a reason.

### 4. Maintain consistency

Use the same layout, the same word for the same thing and the same place for the same control on every screen. This is where the interface standards from 12A pay off: the standards sheet says the primary button is on the right and states use the Booking vocabulary, and every wireframe follows it. Consistency also helps you work faster, because you draw each type of screen once and reuse it.

### 5. Make navigation obvious

A member should know where they are, where they can go and how to get back. Show the menu in the same place on every frame, a title or breadcrumb that names the current screen and filters that say what is being shown. If a screen can only be reached by a route you cannot describe in one line, the navigation structure needs work.

### 6. Do not get attached to details

The point of a rough drawing is that you can throw it away. When a team spends a day aligning icons in a wireframe, it has started defending a design instead of testing it. Spend effort on structure and states, leave pixel decisions for later, and when a user's reaction contradicts your favorite layout, change the layout.

### 7. Use tools, but do not let them lead

Paper and a whiteboard are legitimate wireframing tools, and often the best for low fidelity. Drawing tools such as draw.io and Figma give you reusable components, shared frames, comments from reviewers and links that turn frames into a clickable flow. Use them for mid fidelity and for sharing. Do not spend the session learning the tool, and do not let its templates decide your layout.

## From use case to wireframe: user flows and screen templates

{{svg: w12b-user-flow.svg | An activity-style flow: initial node to Open Classes list, then a decision on whether seats are left; with seats the member taps Book and the row shows Confirmed; if the class is full the member taps Join Waitlist and the row shows Waitlisted, and when spotOpened fires for the next in line the row shows Confirmed; both routes end at a final node | The user flow for booking a class. Every box that changes the row is a screen state to draw. Both routes take two taps from Home.}}

### Deriving screens from scenarios

The route from analysis to wireframe is short and worth following in order.

1. **Take a scenario from a use case.** The main flow of Book a Class gives the scenario: the member picks a class and books it. An extension, Join Waitlist, covers the full class. Recall the distinction from Week 5: Book a Class includes Verify Active Membership, because that check is mandatory every time, and Join Waitlist extends Book a Class at the extension point "class is full", because it is optional and conditional.
2. **List the screens the scenario needs.** For Pulse, the member needs the Classes list, My bookings, and the confirmation that appears after tapping. Anything else needs a use case behind it.
3. **Draw the flow.** Connect screens with the user actions that move between them, and mark decisions. The figure shows two branches from one decision.
4. **Count the steps.** Open Classes is tap one, Book or Join Waitlist is tap two. Two taps from Home satisfies the three-click rule of thumb.
5. **Draw each screen and each of its states.**

The include and extend relationships have direct consequences for the drawing. Because Verify Active Membership is included in every booking, the booking screen needs a state for a membership that fails the check, for instance a frozen membership. Because Join Waitlist is an extension that applies only when the class is full, the wireframe shows Join Waitlist only on full classes and Book only where seats remain, which is the prevent-mistakes principle from 12A.

### The task funnel

A **task funnel** is the sequence of steps from starting a task to finishing it. Online stores talk about conversion funnels, meaning the steps between landing on a page and paying. The same idea works for any task: at every step, some people give up or get lost. For Pulse, the booking funnel runs from opening the app to seeing Confirmed or Waitlisted. A wireframe set makes the funnel visible and countable, and each extra screen or required field is a place where a member may stop. No source here gives a drop-off figure, so the point is the habit: count the steps, remove the ones the system could fill in, and test the rest with real users.

### Screen templates

Most screens fall into a handful of shapes. A **screen template** is a reusable layout for one of those shapes, so that screens of the same kind look and behave alike.

| Template | Shape | Pulse Fitness screens that use it |
|---|---|---|
| **List** | Title and filters, rows each with one main action, status line | Classes, My bookings, the front-desk roster |
| **Detail** | One object with its attributes and its actions | A class detail or a booking detail |
| **Form** | Labeled fields, validation messages, one primary action | Sign-up, freeze request, walk-in booking |
| **Confirmation** | What happened, what to do next, one way out | After booking or cancelling |

Templates are how interface standards become real. The roster at the front desk uses the same list template as the member's class list, with different rows and actions, so an associate who learns one has already half learned the other.

## The wireframe checklist

A checklist keeps a review from becoming a matter of taste. The following six questions are a standard way to review a wireframe set. Run them for every screen, ideally with a stakeholder next to you.

| # | Question | What a good answer looks like for the Book a Class set |
|---|---|---|
| 1 | Which screens are essential for the users' needs? | Classes list, My bookings and the confirmation, each traced to Book a Class, with nothing in the set that lacks a parent |
| 2 | How does the user move through the task funnel? | Two taps from Home to Confirmed or Waitlisted, with no field the system already knows |
| 3 | Are navigation and organization easy to use? | The menu in the same place on every frame; a title and filter chips saying what the list holds |
| 4 | What is the main goal of each screen, and which flow does it belong to? | One goal per screen: find a class and book it, or review and cancel bookings |
| 5 | Which interface elements, content and interactive features does each screen need? | A row with name, time, seat count and one action; Join Waitlist only on full classes; messages in plain words |
| 6 | How do the components fit together into screen templates? | The list template reused for Classes, My bookings and the roster |

Add a seventh question for this course, because the previous sections showed why: **does every screen have all of its states drawn, and are the open questions written down?** The six standard questions look at the screens. This one looks at the set.

### Running a review

A review works best when people use the wireframe, not admire it. Give a reviewer a scenario in their own words, such as "You are on the front desk and a member with a booking for the 6:00 am class has just walked up", and ask them to say aloud which element they would tap and what they expect to happen. Where they hesitate, the wireframe has a problem. Where they ask a question you cannot answer from the drawing, you have found a missing annotation or a gap in the model. This is a small version of the evaluation step from 12A, and for Pulse the best reviewer is a front-desk associate, who is hurried and unforgiving.

### What the wireframe hands on

When the wireframes are agreed, they become inputs for the next work. Developers read them with their annotations, testers turn the states into test cases, the standards sheet is updated with whatever the drawings settled, and the trainer drafts the quick-reference card from the front-desk screens. This is why states and annotations matter: they are the specification the drawing carries.

## Pulse Fitness worked example

For Pulse Fitness, work through the member's Book a Class screen at Riverside, from goal to a reviewed wireframe set. The parent is the Book a Class use case, with requirements FR-01, FR-02 and FR-07.

**Step 1, the goal.** A member finds a class at their studio and finishes in a confirmed or waitlisted booking within two taps, always seeing the result in words. This goal is the test for every element.

**Step 2, low fidelity.** The first sketch has a menu strip, a title and filter chips, four rows each with a description and one action on the right, and a status line. Only the button labels are written, and the sketch asks structure questions: should Book be on the right of every row, and should Join Waitlist replace it on a full class?

```
+------------------------------------------+
| Menu: four destinations                  |
| [ title bar ]   (chip)  (chip)           |
| +--------------------------------------+ |
| | ===== ===                  [  Book ] | |
| +--------------------------------------+ |
| | ===== ===           [ Join Waitlist ] | |
| +--------------------------------------+ |
| status line                              |
+------------------------------------------+
```

**Step 3, mid fidelity.** Real content replaces the bars, and the exercise turns up the questions the sketch could not ask. The title reads "Classes > Riverside > This week". Each row has class name, time and seat text, so "Full: 0 seats left" must fit beside "Join Waitlist" on a phone. Status words match the Booking states.

**Step 4, the states.** The set contains the default list, the success state (the Cycling row says Confirmed and offers Cancel booking, with a status line "You're booked: Cycling, Tue 6:00 am"), the waitlist state (the HIIT row says Waitlisted) and the surprise state (the class filled while the member was tapping). It also includes the empty and loading states.

**Step 5, annotations and open questions.** Three notes go on the drawing. Cancel booking appears only before class start. The waitlist order is an open question because the Elite priority rule is undefined, so no position number is shown. Whether a member is asked before being waitlisted when the class fills mid-tap is also open.

| Checklist question | Answer for this set |
|---|---|
| Essential screens | Classes list, My bookings, confirmation; all trace to Book a Class |
| Task funnel | Two taps from Home, with no field the system already knows |
| Navigation and organization | Same menu, breadcrumb and filter chips on every frame |
| Goal and flow per screen | Find and book; the flow figure shows both branches |
| Elements and content | One action per row; seat text; messages in words |
| Screen templates | The list template, reused by the front-desk roster for Check In at Front Desk |
| States and open questions | Default, success, waitlisted, surprise, empty and loading drawn; three open questions recorded |

**Step 6, the front-desk console.** The same method applies to Check In at Front Desk and FR-04. The first screen is today's roster on the list template. A Confirmed row offers one tap to check in, a row with no booking offers Walk-in booking, and a frozen membership shows "Membership frozen" in words. The late-arrival state is the fourth open question: Check In at Front Desk checks that the class has not started, while the state machine allows check-in until the class ends, so the console wireframe carries an annotation asking which rule applies.

The result is a short set of wireframes with annotations that a developer can build from, a tester can use to write test cases, and a stakeholder can review in ten minutes, along with a list of questions that would otherwise have surfaced during testing.

## Common mistakes

- Jumping straight to high fidelity and then defending the polish. Feedback turns into comments about color and icons, structure goes unexamined and cutting a screen feels wasteful. Start low and move up only when the question needs it.
- Drawing only the happy path. A wireframe with no full-class, error, empty or frozen-membership state describes a screen that exists nowhere. Lab 06 and Assignment 6 both check for states beyond the default.
- Using placeholder shapes where real content decides the answer. Gray bars never overflow, but "Join Waitlist" or a long class name can. Move to mid fidelity whenever the question is about words, fit or labels.
- Inventing behavior silently. Where the case or the models do not say what happens, such as how an Elite priority waitlist is ordered, a box drawn with confidence hides the gap. Annotate it as an open question and take it to stakeholders.
- Confusing a wireframe with the specification. A wireframe shows one screen at one moment. The rules live in the use cases, the Booking state machine, the standards sheet and the annotations, and a drawing that contradicts them is the drawing that needs fixing.

## Check yourself

{{check
q: A Pulse designer wants to know whether the words "Cancel booking" and "Join Waitlist" fit on one line inside a class row on a small phone. What is the cheapest fidelity that can answer this?
a: Low fidelity, because placeholder boxes show how wide a button is
a: Mid fidelity, because real labels at realistic proportions are needed, but color is not | correct
a: High fidelity, because only a colored design shows text width
a: None, because fit can only be tested after the system is built
why: Fit depends on the real words at realistic proportions, which mid fidelity provides. Low fidelity uses placeholders that cannot overflow, and high fidelity adds detail that the question does not need.
}}

{{check
q: A member taps Book on a class that has just filled, and the Booking moves to Waitlisted. Which statement about states is correct?
a: Waitlisted is a screen state, so it belongs in the wireframe set but not in the Booking state machine
a: Waitlisted is a Booking state; the wireframe needs a screen state that shows it and explains what happened | correct
a: The wireframe needs no extra state because the default screen already covers every outcome
a: Screen states and Booking states are the same thing, so one diagram is enough
why: A Booking state is a stage in the life of a booking. A screen state is one appearance of a screen. The Booking state supplies the vocabulary and rules, and the wireframe draws how the screen looks when the booking is in that state.
}}

{{check
q: Join Waitlist extends Book a Class at the extension point "class is full". What does that imply for the Book a Class wireframe?
a: Join Waitlist appears on every row beside Book so members can choose
a: Join Waitlist appears only on full classes, in place of Book, and is not offered where seats remain | correct
a: Join Waitlist is a mandatory step drawn on every booking, like Verify Active Membership
a: Join Waitlist is drawn on a separate screen because extensions cannot share a screen
why: An extension is optional and conditional. It applies at its extension point, so the control appears only when the class is full. A mandatory, reusable step would be an include.
}}

{{check
q: Why are early wireframes usually drawn in grayscale with placeholder shapes?
a: Because color tools are expensive and gray tools are free
a: Because it keeps feedback on structure and makes changes cheap, so the team does not defend polish | correct
a: Because users cannot understand colored screens until the system is built
a: Because grayscale wireframes are accepted as the final design
why: A rough drawing invites comments about structure and is cheap to change or discard. A polished one invites comments about finish and makes the team reluctant to cut.
}}

{{check
q: A wireframe set has a screen for a promotional banner that no use case or requirement mentions. Which checklist question flags it first?
a: Which screens are essential for the users' needs? | correct
a: How do the components fit together into screen templates?
a: Does the screen have a loading state?
a: Which size should the frame be?
why: The first checklist question asks whether each screen is needed to meet a user need, and a screen with no use case or requirement behind it cannot answer it. The other questions are useful but do not test whether the screen should exist.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 3 to 4 students.

**Scenario.** In Lecture 12A your team redesigned the front-desk check-in console on paper. PBMS (the Pulse Booking and Membership System) needs wireframes for it now, so that developers and the front-desk associates can react before anything is built. Use paper or a whiteboard for low fidelity, and draw.io or Figma if you want a tool for mid fidelity. The parent is the Check In at Front Desk use case, with FR-04 (a real-time, authoritative booking list at the front desk).

**Steps**

1. (0 to 4 minutes) State the goal of the console's first screen in one sentence, name the three scenarios from Check In at Front Desk (main flow, walk-in, frozen membership) and write down the studio and device the frame represents.
2. (4 to 12 minutes) Draw a low-fidelity sketch of the roster screen and the walk-in form, with regions, key labels and the user flow between them. Count the taps from opening the console to a completed check-in.
3. (12 to 20 minutes) Redraw the roster at mid fidelity with real labels and the Booking state words, and draw at least four states: default roster, successful check-in, walk-in, and frozen membership. Annotate any rule you rely on, and add one open question about the late-arrival case, because the use case and the state machine disagree.
4. (20 to 26 minutes) Run the six checklist questions and the state-coverage question on your set, writing a one-line answer for each, and fix one problem you find.
5. (26 to 30 minutes) Swap with another team. Hand them one scenario, ask them to say what they would tap, and note the first place they hesitate.

**Deliverable:** One page or one file per team with the low-fidelity sketch, the mid-fidelity states, the annotations and open questions, the checklist answers, and the note from the swap, submitted at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Fidelity levels are used appropriately; Booking state words are correct; states are screen states with annotations; the checklist is applied correctly | 10 |
| Pulse Fitness fit | The wireframes trace to Check In at Front Desk and FR-04, use the roster, walk-in and frozen cases, and record the late-arrival conflict as an open question | 8 |
| Clarity | Sketch, states and annotations can be followed by someone who has not seen the screen; checklist answers are specific and short | 7 |

## Summary

A wireframe is a deliberately plain drawing of one screen that shows structure, layout, content, navigation and interactive elements without final visual design. It exists for three purposes: clarifying structure, generating design ideas cheaply and improving the design in rounds. It comes in three levels of fidelity. Low fidelity settles layout, navigation and flow with boxes and a few labels. Mid fidelity adds real labels and realistic content in grayscale and settles fit, wording and states. High fidelity adds the visual design and settles look, readability and sign-off. Use the lowest fidelity that answers the question in front of you, because polish invites feedback on polish. A good wireframe set draws every screen state, not just the default, ties its states to the Booking states, and annotates open questions that the case leaves undecided. Seven practices guide the work: start from goals, choose the right size, keep it simple, stay consistent, make navigation obvious, do not get attached to details, and use tools without letting them lead. A six-question checklist, plus a check for state coverage, reviews the set.

## What's next

Lecture 13A, Physical architecture layer, moves from the screens people see to the machines that run them: server-based, client-based and client-server architectures (two-tier, three-tier and n-tier), and cloud and Internet of Things (IoT) deployments. The interface decisions from this week feed it, since the screens you drew have to run somewhere, on a phone, on a front-desk tablet and on servers that must handle the load. Lab 06, UI Wireframe and Form Validator, and Assignment 6 build directly on this lecture; the week overview has the due dates.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, Chapter 10: human-computer interaction layer design, the interface design process and interface prototypes.
- Figma, resource library article "What is wireframing?": an overview of wireframe purpose, fidelity levels, design practices and a design checklist, the source for the practices and checklist adapted here for Pulse Fitness.
- Pulse Fitness Case Packet v1.0, the Assignment 3 solution guide (the Book a Class and Check In at Front Desk use cases), the Assignment 6 guide and the Booking state machine from Lab 03: the case facts, use cases, Booking states and wireframe expectations used in this lecture.
- Lab 06 (UI Wireframe and Form Validator): practice with the state coverage and error messages introduced here.
