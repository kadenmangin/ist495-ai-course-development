---
week: 12
lecture: a
title: Human-computer interaction layer: interface principles, navigation, input and output
status: deck-based
minutes: 60
objectives: CO-9, CO-8
---

## Overview
From a user's point of view, the interface is the system: if the screens are confusing, the database behind them might as well not exist. The human-computer interaction (HCI) layer is the part of the design that decides how people give instructions to the system, how they enter data, and how the system shows results back. This lecture covers the six principles that guide interface design (layout, content awareness, aesthetics, user experience, consistency and minimal user effort), and the four-step process that turns use cases into a tested interface. We then look at the three mechanisms every graphical interface needs: navigation, input and output, each with its own design principles and control types. Input validation gets special attention, because five specific checks (completeness, format, range, consistency and database compatibility) stop bad data at the door. Everything is applied to Pulse Fitness, from the member's Book a Class screen to the front-desk check-in console, with an interactive audit you can use to practice judging a screen. Lecture 12B follows with wireframes, the sketches that make these decisions visible before anyone writes code.

## Why it matters

The interface is where a systems analyst's earlier work meets a real person with a few seconds of patience. Pulse Fitness has about 20 front-desk associates, many of them part-time students with high turnover, and the case packet says plainly that they need software that is fast to learn. It also reports roughly 150 booking complaints a month, and members who "vote with their feet" when the experience gets worse. A booking screen that hides the studio filter, a button that is live but certain to fail, or an error that says only "Invalid input" turns directly into those complaints and into training hours. An analyst who can name what is wrong with a screen (this breaks consistency, that breaks minimal effort) can give designers and developers a precise, fixable request instead of "make it nicer". This lecture also feeds your own work: Lab 06 asks you to build a wireframe and a form validator, and Assignment 6 includes interface design for the member and front-desk screens.

## Learning objectives

- Explain the role of the HCI layer and its three mechanisms (navigation, input and output), and distinguish user interfaces from system interfaces. (CO-9)
- Apply the six interface design principles to audit a Pulse Fitness screen, naming the principle each defect breaks and a specific fix. (CO-9)
- Describe the interface design process (use scenarios, navigation structure, interface standards and prototype, then evaluation) and trace a screen back to the use case it supports. (CO-9, CO-8)
- Design navigation, input and output for a Pulse Fitness task, choosing controls and applying the principles of each. (CO-9)
- Specify the five input validation checks for a form field, with a clear message for each failure and the decision of where each check runs. (CO-9)

## Key terms

- **User interface**: The part of a system with which users interact: displays, screens, navigation, forms that capture data and reports the system produces.
- **Human-computer interaction (HCI) layer**: The layer of the design that settles how people work with the system and what kinds of input it takes and output it gives back.
- **System interface**: A defined connection between the system and another system, such as the payment gateway; it exchanges data with software, not with a person.
- **Navigation mechanism**: The way users give instructions to the system and move through it, for example menus, buttons, links and commands.
- **Input mechanism**: The way the system captures information, usually forms made of controls such as text boxes, number fields and selection controls.
- **Output mechanism**: The way the system presents information to users and other systems, such as screens, reports, notifications and exports.
- **Content awareness**: The degree to which an interface lets users see where they are and what information is shown with the least effort.
- **Use scenario**: A short outline of what a user does to finish one piece of work, usually following a single route through a use case.
- **Interface standards**: The shared design elements used across screens, forms and reports, such as terminology, control behavior, layout and message wording.
- **Interface prototype**: A mock-up or simulation of a screen, form or report that users can react to before it is built.
- **Input validation**: Automatic checks that data entered is acceptable: complete, correctly formatted, in range, consistent with other data and compatible with stored data.
- **Turnaround document**: An output that is sent out and comes back as an input after someone adds information to it.

## The interface and the human-computer interaction layer

### The interface is the system

Users never see the class diagram, the database schema or the server rooms. They see screens, they press buttons and they read what comes back. From the user's point of view, the interface is the system. The **user interface** includes the displays and screens, the navigation that moves between them, the forms that capture data and the reports and messages the system produces, whether on a screen, on paper or in another medium. Designing it is a critical part of building the system, and it comes after the work on the problem domain layer and the data management layer, because the interface needs to know which information exists and which actions the business supports.

In the layered design from Week 8, the **human-computer interaction (HCI) layer** is the layer that handles this. It sets out the ways people work with the system, and which data goes in and which results come out. Keeping it as its own layer means the screens can change without touching the business classes, and the business rules can change without redrawing every screen.

### User interfaces and system interfaces

Interface design is, more broadly, the process of defining how a system interacts with external entities: customers, suppliers and other systems. A **user interface** is for people. A **system interface** connects software to software, as when PBMS (the Pulse Booking and Membership System) sends a card payment to the existing payment gateway and receives a result. This lecture is about user interfaces. System interfaces matter too, and they appear when we design integration and physical architecture, but the principles below are about people.

### Command line and graphical interfaces

A **command-line interface** accepts typed commands, as in a Linux shell. It is fast for experts and invisible to novices, because nothing on screen says what commands exist. A **graphical user interface (GUI)** uses windows, menus, icons and controls so the options are visible and can be pointed at. Almost everything a Pulse member or associate uses is graphical, on a phone, a tablet at the front desk or a laptop. Even so, the command-line idea survives inside graphical tools as keyboard shortcuts and search boxes, which is why experienced users value them.

### Three mechanisms every graphical interface needs

Whatever the technology, a graphical interface does three jobs, and each one is designed separately:

| Mechanism | What it does | Pulse Fitness example |
|---|---|---|
| **Navigation** | Lets the user tell the system what to do and where to go | The member app menu, the Book button, the Cancel booking confirmation |
| **Input** | Captures information from the user | The sign-up form, the freeze request, the class capacity field on the manager's schedule screen |
| **Output** | Presents information to users and other systems | The class list, the booking confirmation, the nightly utilization report for corporate |

These are mechanisms, not stages. A single screen usually mixes all three: a menu at the top, a form in the middle and a result at the bottom. We design them one at a time later in the lecture, after the principles that apply to everything.

## Six principles of interface design

Interface design has an artistic side, and no formula produces a pleasing screen. The goal, though, is concrete: interfaces that are simple, pleasing and intuitive to move through. Six principles turn that goal into questions you can ask of any screen. They overlap, and sometimes they pull against each other, which is where judgment comes in.

{{svg: w12a-screen-layout.svg | A member app booking screen split into a top navigation area, a large middle work area listing Pulse Fitness classes with Book and Join Waitlist buttons, and a bottom status area, with callouts naming the design principle each area serves | The standard three-area layout applied to a Pulse Fitness booking screen. Each area has one job and stays in the same place on every screen.}}

### Layout

The **layout** principle says a screen should be a set of areas, each used for one purpose, and the areas should be in the same place on every screen. Most desktop software follows the same plan. The top area is for navigation: the menu and the commands that move the user around. The bottom area is the status area, which reports what the user is doing or what the system is showing. The middle and largest area is the work area, where forms for data entry and reports are displayed.

For Pulse, the member app keeps four destinations (Classes, My bookings, Membership, Profile) in the top area on every screen, the list of class sessions in the middle, and a status line at the bottom that says which studio and week are shown and how many classes match. On a phone, the same plan adapts: the navigation may become a bar at the bottom of the screen where a thumb reaches it, but the rule is unchanged. Each area has one job and does not wander from screen to screen.

### Content awareness

**Content awareness** is the ability of an interface to tell users what it contains with the least effort on their part. It applies at several levels: the screen as a whole (a title that says "Classes > Riverside > This week"), the areas within it, the fields within each area, and the information a form or report contains. Wherever users are, they should be able to tell their location in the system and see what is on display.

A Pulse member who opens a screen titled only "Schedule" cannot tell whether it covers one studio or all four, this week or next, or whether a filter is hiding half the classes. That member may book the wrong location. Fixing it costs almost nothing: a descriptive title, a breadcrumb and a visible chip for each active filter. Content awareness also covers the fields: a label that says "Date" is weaker than one that says "Freeze starts" because the second tells the user what the date means.

### Aesthetics

**Aesthetics** means interfaces that are pleasing to the eye. Nobody expects a work of art, but a screen must work well and invite use. In most cases less is more: a simple, minimalist design beats a crowded one. White space, the empty area around and between elements, is not wasted space. It separates groups, rests the eye and shows what belongs together. Color should be chosen with care and used sparingly, and type should be large enough to read comfortably.

Some textbooks quote rules of thumb here, such as keeping screens about half empty or never using type below a minimum size. Treat any such number as a starting point, not a law. Eight-point type that was acceptable on an old desktop monitor is far too small on a phone, and the right way to settle the question is to test with real users. There is also a trade-off between space and aesthetics: more white space means more scrolling or more screens, so the designer balances them. Never let color carry meaning alone. If a full class is shown only by a red row, a member who cannot tell red from green misses the message, so the row should also say "Full" in words.

### User experience

**User experience** recognizes that there are two broad groups of users, those with experience and those without, and an interface should serve both. Novices mostly care about **ease of learning**, meaning how soon they can make sense of the system. Experts mostly care about **ease of use**, meaning how fast they finish a task once the system is familiar. The two often lead to the same design decisions, but sometimes they pull apart. A long guided wizard that helps a newcomer frustrates a regular who books the same Tuesday cycling class every week.

Good design complements both. A first-time Pulse member sees "0 seats left" and a one-line note explaining the waitlist; a regular sees a "Book again" shortcut on My bookings. The front desk is the most telling case: associates are often new, which argues for learnability, yet they perform the same check-in about 180 times on a weekday, which argues for speed. The console should be obvious on day one and fast by day ten.

### Consistency

**Consistency** may be the most valuable single quality for a simple-feeling system, because users can guess the result of an action before they take it. It operates at several levels. Consistent navigation controls tell users how actions are performed everywhere in the system. Consistent terminology means one word for one thing across the whole product. Consistent forms and reports mean that the same kind of information appears in the same place with the same shape.

The Pulse analysis models already hold the vocabulary. The Booking state machine has the states Requested, Confirmed, Waitlisted, CheckedIn, Completed, Cancelled and NoShow. If the member app says "Held" for a confirmed booking, the front desk console says "OK" and the manager's report says "Active", then three groups talk about one object in three languages, and training has to bridge the gaps. Consistency also covers the little things: the Book button is in the same place and the same color on every row, and "Cancel booking" never becomes "Release" on another screen.

### Minimal user effort

**Minimal user effort** means the interface needs the fewest possible clicks, taps and keystrokes to finish a task. Many designers apply a **three-click rule**: from the start screen, a user should be able to arrive at any needed fact or action after at most three clicks. It is a rule of thumb, not a physical law. What matters is that every step makes clear progress, and that the system does not make users supply what it already knows.

At the front desk the arithmetic is sobering. If a studio has about 180 check-ins on a weekday and a console needs two extra clicks for each one, that is 360 wasted clicks a day at one studio, plus the pauses where the associate wonders what to do next. Opening the console on today's roster, with one tap on a Confirmed row to check in, removes them. Defaults help too: a member's home studio should be selected already, and the date field should start on today.

### Auditing a screen against the principles

{{widget: ui-audit | Audit a draft Pulse Fitness booking screen: pick each defect, choose the principle or area it breaks, then view the revised screen and compare the audit sheet. A second tab lets you test the five validation checks on real form fields.}}

An **audit** takes a screen and sorts every problem under the principle it violates. This is more useful than a general complaint because each principle suggests a type of fix. The same defect can sometimes be argued under two principles, and a good audit says which one is the main one and why. Use the widget to practice: it presents a draft Book a Class screen with eleven defects, and the audit sheet scores nine areas (the six principles plus navigation, input and output design) so you can watch scores move when you view the revised screen. The scores are a teaching device, not a measurement.

## The interface design process

Interface design is **driven by use cases**, and it proceeds in small increments and repeated rounds. It starts from the analysis models, especially the use cases, activity diagrams and sequence diagrams, because they say what users must be able to do. Each pass produces something users can react to, and what they say feeds the next pass. The common-sense approach has four steps, with evaluation closing the loop.

{{svg: w12a-design-process.svg | A flow of four steps from use scenarios to navigation structure to interface standards to interface prototype, fed by analysis models, with a user feedback loop back to earlier steps and a Pulse Fitness example under each step | The interface design process. Analysis models feed step one, and what users say about the prototype feeds another round.}}

### Step 1: use scenario development

A **use scenario** lists, in the user's own words, what a person does to get one piece of work done. It follows a single route through an essential use case. The main flow of Check In at Front Desk gives one scenario: the associate selects the member from today's roster, the system verifies the booking, marks it CheckedIn and shows a confirmation. Alternate flow 2a, a member with no booking today, gives another: the system offers a walk-in booking. Scenarios keep the design anchored to real work, so the team designs screens for tasks, not for features.

### Step 2: navigation structure design

The **navigation structure** lays out the building blocks of the interface and the links among them: which screens exist, what the user can do on each and how users move between them. It is drawn as a tree or a map before any screen is sketched. Each use scenario should have a route, and each screen should be reachable by a route a person can predict.

{{svg: w12a-navigation-structure.svg | A tree of Pulse Fitness member app screens with Home at the top, four menu destinations beneath, and further screens below, with the path Home to Classes to class day list to class detail highlighted as three clicks | A navigation structure for the member app. Click counts are labeled from Home, so the three-click rule can be checked at a glance.}}

### Step 3: interface standards design

**Interface standards** fix the design choices that stay constant from one screen, form or report to the next: the terms used, the names and placement of buttons, the layout of the three areas, the colors for success and warning, the wording pattern for messages, even the date format. Writing them down once prevents a hundred small disagreements later and is how consistency becomes a team practice. A Pulse standards sheet might say: the primary button is always on the right; actions on a booking are called Book, Cancel booking and Join Waitlist everywhere; every error message says what is wrong and how to fix it.

### Step 4: interface prototype

An **interface prototype** is a rough stand-in for a screen, form or report, drawn or simulated before the real one exists. Techniques include wireframes (outlines that show layout and content, the topic of Lecture 12B), storyboards (a sequence of screens that tells the story of a use scenario) and, later, interactive prototypes built with design or development tools. The purpose is to let users react while changes are cheap. Moving a button on paper costs a minute; moving it after the code is written costs a ticket.

### Evaluation closes the loop

The textbook adds interface evaluation as the step that follows: users and reviewers examine the prototype, and the findings feed another round. Approaches range from a reviewer checking the design against the principles (the audit above is a small version), to a walk-through of a use scenario screen by screen, to watching real users attempt real tasks. For Pulse, a good evaluator is a front-desk associate, because they are the most numerous, most hurried and least forgiving users. The loop is why the process is called iterative.

### Beyond the desktop screen

Interfaces now run on phones, in social media and games, as dashboards that show many dimensions of data, and in immersive environments. The same principles apply, but the constraints change. On a phone the screen is small and touched with a thumb, there is no hover, and attention is divided. Controls need generous space between them, text must stay readable without zooming, and the three-click rule is stricter because every extra screen is slower. The Pulse member app should be designed phone-first for this reason, with the desktop version as the adaptation.

## Navigation design

**Navigation design** lets users enter commands, move through the system and perform the actions that enter and review information. Three principles keep it sound.

- **Prevent mistakes.** The best error message is the one never needed. Disable or remove actions that cannot succeed. When a HIIT class is full, replace the Book button with Join Waitlist, instead of leaving Book live and answering the tap with "Error 409".
- **Simplify recovery from mistakes.** Some mistakes will happen anyway, so provide undo, or a confirmation that names the consequence before it becomes permanent: "Cancel Tue 6:00 am Cycling? Your seat passes to the waitlist."
- **Use a consistent grammar order.** Pick one order for commands and keep it. Either "select an object, then choose an action" or "choose an action, then select an object", but not both in different places. In the Pulse console, the associate always selects the member first, then the action.

### Types of navigation controls

| Control type | What it is | Pulse Fitness use | Watch out for |
|---|---|---|---|
| **Language** | The user types a command or sentence, in a fixed command language or a natural language such as search | A search box on the console: type a name or a booking reference | Users must know what to type; show examples and tolerate typos |
| **Menus** | A visible list of choices: menu bar, drop-down, pop-up, tab bar, toolbar, image map | The member app's four top-level destinations | Too many items, or items in unpredictable places; keep to a short list, grouped sensibly |
| **Messages** | Text from the system to the user: error, confirmation, acknowledgment, delay and help messages | "You're booked: Cycling, Tue 6:00 am, Riverside" | Technical wording, no next step, or a message that appears after the information is no longer useful |

Messages deserve a closer look because they are the interface at its most revealing. A **confirmation message** asks before an action ("Cancel this booking?"). An **acknowledgment** says it happened ("You're booked"). An **error message** says something went wrong and how to put it right. A **delay message** tells users the system is working and, if possible, how long it will take. A **help message** explains. A weak message such as "Invalid input" or "Booking 48213 processed, status 2" serves the database and not the reader. A strong one uses plain words and tells the member what to do next.

## Input design and validation

**Input design** is how data gets into the system, either structured (item numbers, quantities, dates, amounts) or unstructured (comments). Three principles guide it.

- **Online versus batch.** Online input is processed as it is entered, so the user gets immediate feedback, as when a member books a class. Batch input is collected and processed later, as in a nightly file of transactions. The choice depends on how soon the result is needed. Booking has to be online because the member needs to know whether the seat is theirs. A nightly billing run can be batch.
- **Capture data at the source.** Collect data where and when it first appears, ideally by the person who knows it, and do not copy it from paper to screen later. If the instructor or the member enters the data, there is no transcription step to introduce errors. The member's own sign-up form is better than an associate retyping a paper form, and a QR code scan at the door is better than typing a booking reference.
- **Minimize keystrokes.** Every typed character costs time and creates a chance for error. Prefer selecting over typing, fill in what the system already knows, and set sensible defaults.

### Types of input controls

| Control | Use it for | Pulse Fitness example |
|---|---|---|
| **Text box** | Free text or values with no fixed list | Name, emergency contact, a note on an equipment issue |
| **Number field** | Numeric values; reject letters at the keyboard where possible | Class capacity on the manager's schedule screen |
| **Selection controls** (radio buttons, check boxes, drop-down lists, sliders, date pickers) | A choice from a known set | Membership tier (Basic, Premium, Elite), studio, class type, start date |

A selection control is the strongest form of validation, because a value that cannot be typed cannot be mistyped. Choosing the membership tier from a list means nobody can enter "Premum".

### Input validation: five checks

Even with good controls, some bad data arrives, so the system checks what it accepts. Five checks, applied in this order, cover most cases.

{{svg: w12a-validation-chain.svg | Five gates in order: completeness, format, range, consistency and database compatibility, each with a Pulse Fitness value that fails it, with a bracket showing which can run in the browser and which need the server | Five validation checks in order. The first three need only the field itself; the last two need other data and run on the server. The server repeats all five.}}

| Check | Question it asks | Pulse Fitness value that fails it |
|---|---|---|
| **Completeness** | Is a required value present? | Email left blank on the sign-up form |
| **Format** | Is the value the right kind of thing, in the right shape? | "kai.lee at example" for an email, or letters in the capacity field |
| **Range** | Is it within the allowed limits? | A membership start date in the past; a class capacity of 400 |
| **Consistency** | Does it agree with other fields in the same transaction? | A freeze that ends before it starts |
| **Database compatibility** | Is it compatible with data already stored? | An email address that already has a Pulse account |

Notice the pattern. The first three checks need only the field in front of you. Consistency needs other fields. Database compatibility needs stored data, such as the list of registered emails. This is why two of them cannot run purely in the browser.

### Where checks run, and what the message says

Checks that need only the field can run in the browser, which gives instant feedback while the member types. But the browser is not a safe place to rely on. Requests can reach the server without going through the form at all, from a script or a modified page, so the server must repeat every check. Browser checks are a courtesy to the user; server checks are the ones the system trusts. A good validation design lists the rule, where it runs and the message, as in this example for the freeze request.

| Field | Rule | Where | Message |
|---|---|---|---|
| Freeze end date | Required | Browser and server | "Choose the date the freeze should end." |
| Freeze end date | Must be a real date such as 2026-05-01 | Browser and server | "Enter the date as YYYY-MM-DD, for example 2026-05-01." |
| Freeze end date | Must be after the freeze start | Server | "The freeze starts on the date shown, so the end date must be after it." |

Good messages share three traits: they say what is wrong, they say how to fix it, and they keep what the user typed so only the broken part needs repair. "Invalid input" has none of the three. The Validation tab in the audit widget lets you type values into Pulse fields and see which of the five checks pass, fail or do not apply, with a strong message and a weak one side by side. The dates and the capacity limit in it are illustrative assumptions for the exercise.

## Output design

**Output design** covers what the system produces, whether on a screen, on paper, as a message or in another format. Three principles apply.

- **Understand how the report will be used.** Ask who reads it, what decision it supports, how often and whether they will read it carefully or glance at it. A studio manager checking the morning's classes needs a different output from corporate comparing no-show rates across four studios.
- **Manage information load.** More is not better. Give the reader what the decision needs, in a sensible order, with the important figure first and detail available on request. Use white space, grouping, sensible headings and totals so the reader does not need to search.
- **Minimize bias.** Design choices can mislead without anyone lying. A chart whose vertical axis starts at 80 percent makes a small difference look dramatic; a report that shows only the best studio's numbers hides the rest. Show the scale honestly and the context needed to read a number.

### Types of output

| Output type | What it shows | Pulse Fitness example |
|---|---|---|
| **Detailed report** | Individual records, often listed in full | Today's roster for one class, with every booking and its status |
| **Summary report** | Totals and groupings, without every record | Weekly fill rate and no-show rate per studio |
| **Exception report** | Only the items that are outside a normal range | Classes under 30 percent full, or equipment out of service more than a set number of days |
| **Turnaround document** | An output that returns later as input | A printed equipment inspection sheet the coordinator fills in and then enters or scans back |
| **Graph** | Trends and comparisons visually | A line of weekly no-show rate against the target range |

The exception report is worth remembering because it manages load by design: corporate does not need to read 160 classes a week to find the five that are in trouble. For graphs, choose the type for the question (a line for change over time, bars for comparison across studios) and label axes and units.

## Pulse Fitness worked example

For Pulse Fitness, take the front-desk check-in console and design it from the use case. The source is UC-06, Check In at Front Desk, from the Pulse use-case model. Its main flow is: the associate selects the member from today's class roster, the system verifies that the booking is Confirmed and the class has not started, the system marks the booking CheckedIn and the system shows a confirmation. Alternate flow 2a covers a member with no booking today, and 2b a member whose membership is frozen or cancelled.

**Step 1, use scenarios.** Scenario A is the main flow. Scenario B is the walk-in (2a). Scenario C is the blocked check-in (2b). Each is a few lines in the associate's own words.

**Step 2, navigation structure.** The console opens on today's roster for the studio where it is installed, with a class selector across the top. Check-in is one tap on a Confirmed row. The walk-in action opens one form and returns to the roster. There are only two screens, which keeps every task within the three-click rule.

**Step 3, standards.** Status words match the Booking state machine, so the roster shows Confirmed, Waitlisted, CheckedIn and NoShow, never new synonyms. The primary button is on the right. Messages follow the pattern what happened, then what to do.

**Step 4, prototype.** A wireframe of the roster and walk-in form, which Lecture 12B explains how to draw.

| Design question | Decision | Principle served |
|---|---|---|
| Where does the associate start? | Roster for today's classes at this studio, already loaded | Minimal user effort; content awareness |
| How do they check in a member? | One tap on a Confirmed row; row changes to CheckedIn with a visible confirmation | Minimal user effort; feedback |
| What if the member has no booking (2a)? | The row action becomes "Walk-in booking" instead of an enabled check-in that will fail | Prevent mistakes |
| What if the membership is frozen (2b)? | The row shows "Membership frozen" in words and color, and a help message points to renewal | Consistency; content awareness |
| What does the walk-in form validate? | Member chosen from search (completeness); class chosen from a list (selection control); seat available (database check); membership active (consistency with member data) | Input design |
| What does the studio manager see at close? | An exception report: bookings never checked in, grouped by class | Output design; manage information load |

The arithmetic motivates the choices. With about 180 check-ins on a weekday at one studio, saving even two clicks per check-in removes about 360 clicks a day. An associate who is new that week, the common case at Pulse, can still learn the console in minutes because there are only two screens and the same words appear in the member app. The expert, in turn, is never slowed down by a wizard. That is both halves of the user experience principle at work.

## Common mistakes

- Treating the interface as decoration to add at the end, or treating rules of thumb such as the three-click rule as laws. The interface comes from the use cases and models, so it is designed and tested early, in iterations, and fewer clicks is not better if each click confuses.
- Judging a screen with "I like it" or "it looks messy" instead of naming the principle broken and the fix. Without the principle, two reviewers cannot agree, and the designer does not know what to change.
- Leaving a button live when the action cannot succeed, and then explaining the failure afterward. Prevent the mistake by changing the control, for example from Book to Join Waitlist.
- Validating only in the browser, or running only one or two of the five checks. The server must repeat every check, and consistency and database checks need data the browser does not have.
- Writing messages for the system, not the person: "Invalid input", "Error 409" or "Booking 48213 processed, status 2". A good message says what is wrong or what happened and what to do next.

## Check yourself

{{check
q: A Pulse member app has the menu at the top of the Classes screen, but the Membership screen puts its menu links in a footer. Which principle is mainly broken?
a: Layout, because the navigation area should be in the same place on every screen | correct
a: Aesthetics, because footers always look bad
a: Input design, because menus capture data
a: Output design, because the menu is a report
why: The layout principle says screen areas have a fixed purpose and place. Consistency also plays a part, but the core defect is that the navigation area moves between screens.
}}

{{check
q: An experienced instructor books the same Tuesday cycling class every week, while a first-time member does not understand the waitlist. Which design best serves both groups under the user experience principle?
a: Add a Book again shortcut for regulars and a one-line waitlist explanation for newcomers | correct
a: Force every user through the same guided wizard so everyone learns the same way
a: Hide the waitlist so newcomers are not confused, and remove shortcuts so the screen stays simple
a: Use the same words for every action but change them each month to keep users alert
why: Novices need ease of learning and experts need ease of use. A good design supports both with a shortcut for one and an explanation for the other, rather than choosing one group.
}}

{{check
q: The sign-up form receives the freeze end date 2026-03-01 for a freeze that starts on 2026-04-01. Which validation check fails?
a: Completeness, because the field has a value
a: Format, because it is a valid date
a: Consistency, because the end date disagrees with the start date | correct
a: Database compatibility, because it was entered twice
why: The date is present and well formed, but it contradicts another field in the same request. Checks that compare fields are consistency checks, and they run on the server or after both fields are known.
}}

{{check
q: Why must the server repeat validation checks that the browser form already ran?
a: Because browsers cannot check formats at all
a: Because requests can reach the server without passing through the form, so only server checks can be trusted | correct
a: Because the server checks run faster than browser checks
a: Because duplicate checks are required by the three-click rule
why: Browser checks give instant feedback but can be bypassed by a script or a modified page. The server is where the system enforces its rules.
}}

{{check
q: Corporate wants to find the few classes with low attendance among about 160 each week. Which output type fits best and why?
a: A detailed report, because every booking must be read
a: A turnaround document, because it returns as input
a: An exception report, because it shows only items outside the normal range | correct
a: A summary of the single best class, because it avoids clutter
why: An exception report manages information load by listing only the items that need attention. A best-class-only summary would introduce bias by hiding the rest.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 3 to 4 students.

**Scenario.** Pulse is designing the front-desk check-in console for PBMS. Your team has been given this draft: the console opens on a blank search box; the associate types a member's name, presses Search, opens the member record, scrolls to the Bookings tab, selects today's booking and presses Process. The button is always enabled, even for a frozen membership. After a check-in the screen says "OK 200". Open the audit widget and use it as a model for how to judge a screen.

**Steps**

1. (0 to 6 minutes) Read UC-06 (Check In at Front Desk) in the use-case model. Write the three use scenarios (main flow, walk-in, frozen membership) in the associate's own words, one to three lines each.
2. (6 to 14 minutes) Audit the draft. List at least eight defects. For each, name the principle or area it breaks (the six principles, navigation, input or output) and the evidence on the screen. Count the clicks from opening the console to a completed check-in.
3. (14 to 21 minutes) Redesign: sketch the navigation structure (screens and routes) and write a four-line interface standards sheet (terms, button placement, status words from the Booking states, message pattern). State the new click count.
4. (21 to 27 minutes) Specify validation for the walk-in booking form: at least four fields, each with the rule, the check type (completeness, format, range, consistency or database), where it runs and the exact message.
5. (27 to 30 minutes) Swap with another team. Pick the one defect they might have missed and tell them which principle it breaks.

**Deliverable:** One page per team with the three scenarios, the defect table (defect, principle, fix), the navigation sketch with click count, the standards sheet and the validation table, submitted at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Each defect is assigned to the right principle or area; the five validation checks are used correctly and the server repeats them; Booking state names are correct | 10 |
| Pulse Fitness fit | Scenarios come from UC-06, the redesign uses the roster, walk-in and frozen cases, and the click count and the front-desk context are addressed | 8 |
| Clarity | Defects, fixes and messages are specific and short, the sketch and standards sheet can be followed by someone who has not seen the draft | 7 |

## Summary

The user interface is the system as users see it, and the human-computer interaction layer defines how people navigate, enter data and receive results. Six principles guide the design: layout (three areas, same places), content awareness (always know where you are and what is shown), aesthetics (less is more, white space, restrained color), user experience (serve novices and experts), consistency (predictable terms, controls and forms) and minimal user effort (few clicks, a rule of thumb of three). The process is use-case driven and iterative: use scenarios, navigation structure, interface standards and a prototype, followed by evaluation. Navigation prevents mistakes, simplifies recovery and uses a consistent grammar, through language, menus and messages. Input follows online or batch, capture at the source and minimal keystrokes, with text, number and selection controls, and five validation checks (completeness, format, range, consistency, database) that the server always repeats. Output follows how the report is used, manages information load and minimizes bias, in detailed, summary, exception, turnaround and graph forms.

## What's next

Lecture 12B covers wireframes: what a wireframe is for, low, mid and high fidelity, best practices and a checklist. Wireframes are the main tool for step four of the process, and they are how you will show the screens you specified today. Come ready to take the check-in console from your activity and sketch it. Lab 06, UI Wireframe and Form Validator, is assigned this week, and Assignment 6 builds on the same interface work; the week overview has the due dates.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, Chapter 10: human-computer interaction layer design, the six interface principles, the interface design process, and navigation, input and output design.
- Pulse Fitness Case Packet v1.0, Assignment 3 solution guide (UC-06, Check In at Front Desk) and Assignment 6 solution guide: the front-desk context, use-case flows and sample interface answers used in this lecture.
- Lab 06 (UI Wireframe and Form Validator): the practical application of the validation checks and the wireframe work introduced here.
