---
week: 12
lecture: a
title: Human-computer interaction layer: interface principles, navigation, input and output
status: deck-based
minutes: 60
objectives: CO-9, CO-8
---

## Overview

For the people who use it, the user interface is the system. They never see the problem domain classes or the database, only the screens, the menus, the forms and the reports. This lecture covers the human-computer interaction (HCI) layer, the part of the architecture that decides how people talk to the system and what the system shows back. We start with the three mechanisms every interface has: navigation, input and output. Then we learn six design principles, a four-step design process with an evaluation loop, and focused guidance for each mechanism, including the five kinds of input validation. Every idea is applied to Pulse Fitness, mostly to the front-desk check-in console that associates use constantly and to the member's booking screens. The next lecture turns this design process into wireframes you can draw.

## Why it matters

A systems analyst is judged on whether the people who use the system can do their work with it, and users judge the system almost entirely through the interface. Pulse Fitness makes the stakes concrete. Front-desk associates are mostly part-time students who turn over often, so the console has to be learnable in a few minutes. Studio managers want cross-studio visibility, and members vote with their feet if booking gets harder. A check-in screen with a confusing layout, a hidden action or an unforgiving form costs seconds on every one of roughly 180 weekday check-ins at a single studio. An analyst who can audit a screen against named principles, and who can specify how a form must reject bad data, turns vague complaints such as "it is clunky" into design decisions that a team can build and test.

## Learning objectives

- Describe the HCI layer, distinguish a user interface from a system interface, and name the three mechanisms of a graphical interface: navigation, input and output. (CO-9)
- Apply the six principles of interface design (layout, content awareness and aesthetics, then user experience, consistency and minimal user effort) to audit a Pulse Fitness screen and justify each finding. (CO-9)
- Walk through the four-step interface design process, with its evaluation loop, for one use case and produce the artifact each step yields. (CO-9)
- Specify navigation controls, input controls and output types for a Pulse Fitness screen, following the basic principles for each mechanism. (CO-9, CO-8)
- Choose the input validation check (completeness, format, range, consistency or database compatibility) that catches a given bad entry, and say where in the layers it runs. (CO-9, CO-8)

## Key terms

- **User interface**: The part of the system people interact with, including displays, screens, navigation, forms that capture data and the reports the system produces.
- **Human-computer interaction (HCI) layer**: The layer of the architecture that sets out how people work with the system and which kinds of input it takes and output it gives.
- **Navigation mechanism**: How a user directs the system to act, through menus, buttons and commands.
- **Input mechanism**: The way the system captures information, such as forms with text boxes, number boxes and selection boxes.
- **Output mechanism**: The way the system gives information to users and to other systems, such as screens, reports and graphs.
- **Use scenario**: One path through a use case, written as the steps a user takes to accomplish part of their work.
- **Interface standard**: A basic design element shared by many screens, forms and reports, such as a screen template, a control style or an agreed term.
- **Interface prototype**: A mock-up or simulation of a screen, form or report that users can react to before it is built.
- **Input validation**: Checks that catch bad data at the point of entry, namely completeness, format, range, consistency and database compatibility.
- **Turnaround document**: An output that is sent out and later comes back as an input, such as a printed form that a person completes and returns.

## The interface is the system

### User interface and system interface

A **user interface** is whatever part of the system people deal with directly. From a user's point of view it is the system: whatever is not on a screen, a form or a report does not exist for them. It includes displays, navigation, the forms that capture data and the reports that come out, whether they appear on a screen, on paper or in another medium. Designing it is a critical part of development, and it comes after the problem domain layer and the data management layer are designed, because the screens must show and collect what those layers hold.

Interface design in the broad sense means deciding how a system exchanges information with outside parties, such as customers, suppliers and other systems. That gives two kinds of interface. A **user interface** faces people. A **system interface** faces another system, as when PBMS, the Pulse Booking and Membership System, talks to the payment gateway. This lecture is about the first kind. The **HCI layer** is the part of the architecture that holds the user interface classes and fixes how people work with the system and what goes in and comes out.

### Command line and graphical interfaces

Interfaces come in two broad styles. A command-line interface (CLI), such as a Linux shell, asks the user to type commands. It is fast for experts who know the commands and unforgiving for everyone else. A graphical user interface (GUI) uses windows, menus, icons and buttons, so options are visible and the user chooses instead of recalling. Almost every Pulse Fitness stakeholder will use a GUI: members on a phone, associates on a tablet or kiosk, managers on a laptop.

### The three mechanisms

Every GUI has three parts, and the rest of the lecture is organized around them.

- **Navigation mechanism**: how a user directs the system to act. Menus and buttons are navigation.
- **Input mechanism**: how the system captures information. Forms with fields are input.
- **Output mechanism**: how the system provides information to people and to other systems. Screens, reports and web pages are output.

The deck calls these "three fundamental steps". They are not steps in a sequence. They are three jobs that run side by side, and a single screen usually does all three at once: a menu bar navigates, a booking form takes input and a confirmation line is output.

{{svg: w12a-hci-layer.svg | A front-desk associate actor sends commands to a Navigation box and data to an Input box and receives information from an Output box, all inside the HCI layer boundary. A dashed dependency arrow runs from the HCI layer to the Problem domain layer, and a second dashed arrow runs from the Data management layer to the Problem domain layer. | The HCI layer holds navigation, input and output. It depends on the problem domain, which in turn knows nothing about screens.}}

The diagram shows why the layers stay separate. The HCI layer depends on the problem domain, so a screen can ask a Booking to confirm itself, but a Booking never builds a screen message. Week 8 called a domain class that does screen work a layer leak. The same separation is what lets Pulse put the same booking rules behind a phone app, a kiosk and a manager dashboard.

## Principles that shape the screen: layout, content awareness and aesthetics

Interface design is partly an art, and the goal is an interface that is pleasing, simple and intuitive to move through. Six principles turn that goal into questions you can ask of a real screen. This section covers the three that are mostly about what is on the page; the next covers the three that are about the person using it.

{{svg: w12a-screen-areas.svg | A member app screen split into a navigation area with four tabs, a work area with a heading, day chips and two class cards, and a status area reading Booked, Confirmed. Six numbered markers on the left edge of the frame match a legend naming the six principles. | One Pulse Fitness screen with the six principles marked where each can be judged.}}

### Layout

Layout is the arrangement of the screen, form or report into areas, each with a consistent job. Most personal-computer software splits the screen into three bands. The band along the top is the **navigation area**, where the user issues commands to get around. The band along the bottom is the **status area**, which reports what the user is doing or what just happened. The large band in between is the **work area**, which shows reports and data-entry forms.

The principle is stability. If an associate learns that confirmations appear at the bottom, that has to be true on every screen. In the figure, the tabs are at the top, the class cards fill the middle and "Booked: Cycling, 6:00 pm, Uptown. Status: Confirmed" is at the bottom. A layout that scatters those jobs forces people to hunt on every screen.

### Content awareness

Content awareness is how well an interface lets users take in what it holds without having to work for it. It applies at three scales: the screen as a whole, the areas within a form or report, and the fields within each area. Users should always know where they are and what they are looking at.

At the screen level, the heading in the figure names the day and the studio: "Classes, Tuesday, Uptown". An associate who covers two studios does not have to guess which roster they are on. At the field level, a status such as Confirmed or Waitlisted should look different from a plain label, because it carries the answer to the question the user came with. A screen that titles itself only "Roster" fails this principle even if every other detail is right.

### Aesthetics

Aesthetics means interfaces that are pleasing to the eye. A screen need not be a work of art, but it must work well and feel inviting. In most cases less is more: a simple, minimalist design beats a crowded one, and white space is a tool, not waste. Choose colour patterns carefully, because colour that decorates but carries no meaning competes with the colour that does.

There is a real trade-off between space and aesthetics. Pulse Fitness would like the check-in roster to show many fields per member, but every extra column takes space from the ones the associate needs. The textbook and the deck give rules of thumb, for example keeping information to roughly half the available space and not shrinking type below a small minimum. Treat these as prompts to test, not laws. Type that was acceptable in older guidance is hard to read on a phone in a gym lobby, and the only reliable test is whether real users can find the name and the action at a glance. For exact wording, see the course textbook.

## Principles that shape the experience: user experience, consistency and minimal user effort

### User experience

Users differ in experience, and interfaces should serve both ends. A novice cares most about **ease of learning**: how fast the system can be picked up. An expert cares most about **ease of use**: how fast work gets done once the system is familiar. The two often lead to the same decisions, such as clear labels and logical grouping, but not always. A step-by-step wizard teaches a new associate but slows an expert who checks in 180 members a day. Good design offers both: labelled controls for the novice and shortcuts for the expert, such as typing the first letters of a name to jump to a member.

### Consistency

Of all the factors that make a system simple, consistency may matter most, since it lets users predict an action's result before they take it. It operates at several levels:

- **Navigation controls**: the same kind of control does the same kind of job everywhere, and the primary action sits in the same place.
- **Terminology**: one name for one thing. If the action is Check in on the roster, it is not Arrive on the confirmation or Mark present on the report.
- **Forms and reports**: the same patterns for labels, required fields and error messages.

At Pulse, consistency has a concrete anchor in the analysis models. The Booking state names, Requested, Confirmed, Waitlisted, CheckedIn, Completed, Cancelled and NoShow, are the vocabulary of the whole system. A screen that invents its own status word has quietly disagreed with the model.

### Minimal user effort

Interfaces should keep the work of a task small, using as few clicks and key presses as possible to move around the system. Designers often cite the **three-click rule**, which says a user should reach any function in no more than three clicks, taps or keystrokes. Use it as a heuristic, not a law. Usability studies have not shown that click count alone predicts success; what matters is whether each step is obvious and whether the user stays confident. The rule also bends where a mistake is costly. Cancelling a booking may deserve a deliberate extra confirmation, and that is a design decision, not a violation.

Daily volume sets the standard. Checking in a member is done around 180 times on a weekday at one studio. Five steps per check-in is a tax on every one of them, while one step and a search box is nearly free.

{{widget: ui-audit | Audit a draft Pulse Fitness check-in screen by filing nine pieces of evidence under the right principle, then switch to the second tab to see the five validation checks run on a walk-in booking form.}}

The first tab of the widget is the audit exercise from this section and the previous one. The second tab belongs to the validation section later in this page.

## The interface design process

Designing an interface is **driven by use cases** and proceeds in small, repeated passes. The screens come from the analysis models: the use-case diagram says what users need to do, the activity diagram says in what order, and the sequence diagram says what the system must show and accept at each step. A common-sense process has four steps, followed by an evaluation that sends you back into the loop.

{{svg: w12a-design-process.svg | Five boxes in a row joined by arrows: use scenarios, navigation structure, interface standards, interface prototype and evaluation, each with the Pulse Fitness artifact it produces. A dashed arrow loops from evaluation back to use scenarios, labeled revise and repeat. | The design process is a loop. Evaluation findings send the team back to any earlier step.}}

1. **Use-scenario development.** A **use scenario** lays out the steps a user takes to get some part of their work done: a single path through an essential use case. For the Check In at Front Desk use case, the main-flow scenario reads: the associate picks the member from today's class roster, the system verifies the booking, the system marks it CheckedIn, the system shows a confirmation.
2. **Navigation structure design.** The **navigation structure** names the main building blocks of the interface and shows how they combine to deliver the functions users need. For Pulse it answers which screens exist, which are top-level destinations and how many taps each task takes.
3. **Standards for the interface.** **Interface standards** are the design elements that recur on many screens, forms and reports: the screen template, the placement of the primary action, the wording of buttons, the colours that mean good and bad, the status words. Standards are what make consistency something you can check instead of hope for.
4. **Interface prototype design.** An **interface prototype** is a mock-up or simulation of a screen, form or report. Techniques include wireframes and storyboards; many tools exist, from paper to development environments such as Visual Studio. A prototype is cheap enough to throw away, which is the point.
5. **Interface evaluation.** The prototype goes in front of users, in the form of a walkthrough or a test, and what they struggle with feeds the next pass. The deck lists four steps and treats the loop as part of the process; the textbook names evaluation as a step of its own. Either way, you do not finish by drawing.

The process is iterative because the first three steps cannot be fully right on the first pass. A scenario may turn out to be missing an alternate flow, such as a member whose membership is frozen, and that changes the navigation structure and the standards. Lecture 12B shows how wireframes make steps two to four visible.

## Navigation design

**Navigation design** lets users enter commands to move through the system and perform actions, so they can enter and review the information it holds. The deck gives three basic principles for it.

### Basic principles

- **Prevent mistakes.** The best error message is the one never shown. Turn an action off when it cannot succeed instead of letting the user try. A Join waitlist button on a full class, and a Check in button that is disabled with a plain reason for a member whose membership is frozen, prevent the mistake before it happens.
- **Simplify recovery from mistakes.** Mistakes will still happen, so make them cheap to fix with confirmation before a destructive action, an undo afterwards and a clear way back. Cancelling a Confirmed booking should ask once, and a check-in done by accident should be reversible.
- **Use a consistent grammar order.** Commands have a grammar. In action-object order the user picks the verb first, as in Cancel then the booking. In object-action order the user picks the thing first, as in the booking then Cancel. Either works. Mixing them within one system does not.

### Types of navigation controls

Navigation controls come in three families.

- **Language.** The user types or speaks commands. This is the command-line style, fast for experts and a burden for novices, and it is rare in Pulse's staff and member screens.
- **Menus.** The user chooses from a visible list. Common forms include menu bars, drop-down lists, pop-up menus, tabs, toolbars and image maps; see the course textbook for the full set and for guidance on menu length and depth. The member app's four tabs are a menu.
- **Messages.** The system's replies are part of navigation too. Error messages say what went wrong and how to fix it. Confirmation messages ask the user to approve a risky action before it runs. Acknowledgment messages say the action was received. Delay messages say the system is working. Help messages explain what the user can do. The Confirmed status line at the bottom of the screen in the earlier figure is an acknowledgment.

A caution about the deck: on the input and output slides the same heading, "types of navigation controls", is repeated by mistake. Input controls and output types are separate lists, covered in the next two sections.

{{svg: w12a-nav-structure.svg | A tree starting at Home with four branches: Classes, My bookings, Membership and Profile. Classes leads to a class card where booking happens at tap two. My bookings leads to Booking detail, then Cancel booking at tap three, then an Are you sure confirmation at tap four, shaded as deliberate friction. | A navigation structure with tap counts. Booking takes two taps. Cancelling takes four on purpose.}}

The structure makes the three-click discussion testable. Booking takes two taps from Home. Cancelling takes four, and the fourth, Are you sure, is deliberate: the case packet's complaints about booking chaos show members worry about losing bookings, so a confirmation before a cancel earns its extra tap.

## Input design and validation

**Input design** is about getting data into the system. Input can be structured, such as item numbers, quantities and costs, or unstructured, such as comments. Three basic principles guide it.

- **Online versus batch processing.** Online input is processed as it is entered, so the user sees the result and can fix mistakes now. Batch input is collected and processed together later. Pulse's check-in is online because the associate needs an answer while the member is standing there; an overnight import of attendance counts for a report could be batch.
- **Capture data at the source.** Collect data where it originates, once, with as few hands as possible. If the associate has just looked up a member, the walk-in form should not ask them to type the member's name and email again.
- **Minimize keystrokes.** Each key press is effort and a chance for error. Prefer selecting to typing, offer sensible defaults, and let a partial name find a member.

### Input controls

Basic input controls are text boxes for free text, number boxes for quantities, and selection boxes for choosing from a fixed set. Selection boxes include check boxes, radio buttons, list boxes, drop-down lists and sliders. A good rule is to use the control that makes the wrong entry impossible. A drop-down of the four studios cannot receive a misspelled studio name, and a text box can.

### Input validation

Even good controls cannot stop every bad value, so input is checked at the point of entry. The deck lists five kinds of **input validation**, and the textbook adds a sixth for identifiers.

| Check | Question it asks | Pulse Fitness example (illustrative rules) |
|---|---|---|
| Completeness | Is every required field filled? | The class was left blank on the walk-in booking form |
| Format | Does the value have the right shape? | A member ID typed as 1001PF when the shape is PF followed by four digits |
| Range | Is the value inside allowed limits? | Five seats requested when the limit is two |
| Consistency | Do fields agree with each other? | Two seats requested but no guest name entered |
| Database compatibility | Does stored data agree? | The member ID does not exist, the membership is frozen, or the member already has a booking for the class |

The textbook also describes a check digit, a digit calculated from the others in an identifier so that a typing error is detectable; see the course textbook for how it is calculated. The member IDs, the limit of two seats and the peak and off-peak labels in these examples are illustrative assumptions for the exercise, not rules from the case packet.

{{svg: w12a-validation-order.svg | Five boxes joined left to right: completeness, format, range, consistency and database, each with a one-line question and an example. A bracket under the first four reads run on the screen, instant, no server needed. A bracket under the fifth reads needs the data layer. | The five checks run cheapest first. The first four can run on the screen. The fifth needs stored data.}}

Order matters. The cheap checks run first because a later check depends on an earlier one: you cannot test whether a member ID exists until you know it has the right shape. The first four need nothing but the form, so they run instantly on the screen. The fifth needs the data layer, so it waits for the server. The screen is only a convenience, though. A person or a program can bypass it, so the domain layer repeats every check. This is the point made in Week 11: policy and integrity rules belong below the screen, and the screen reports their results.

One outcome is not an error. If every check passes and the class is full, the booking becomes Waitlisted, not Confirmed. That is the state machine's rule for a Requested booking when the class is full. The screen should say so in plain words, and not show an error. Open the second tab of the widget above and try each example to see which check stops each kind of entry.

## Output design

**Output** is what the system produces, whether on a screen, on paper or in another medium. Three basic principles guide it.

- **Understand report usage.** Ask who reads the output, what decision it supports and how often. A report nobody acts on is waste. The studio manager who wants to see fill rates needs different output from the associate who needs today's roster.
- **Manage information load.** Too much information hides the important part, and too little forces a second search. Group, order and highlight so the answer to the reader's question is easy to find. This is content awareness applied to a report.
- **Minimize bias.** How information is presented changes what readers conclude. A graph with a truncated axis exaggerates differences, and sorting a list by one column buries the rest. Show data in a way that supports a fair reading.

### Types of output

- **Detail reports** list individual transactions or records, such as every check-in at Uptown today. They are for looking things up.
- **Summary reports** roll detail up into totals and trends, such as no-show rate per studio per week. They are for managers deciding something.
- **Exception reports** show only the items outside normal limits, such as classes with a very low fill rate or equipment overdue for service. The textbook lists them alongside the others. They save the reader from scanning for the problem.
- **Turnaround documents** go out and come back as input, such as a printed form a member completes and returns.
- **Graphs** show patterns that tables hide, such as bookings by hour across a week.

Pulse's reporting scope matters here. Corporate wants cross-studio utilization and equipment downtime. Both are summary and exception outputs fed by the detail that associates and coordinators capture. A design that forces corporate to read detail rows to find the problem has the wrong output type.

## Pulse Fitness worked example

The Pulse Fitness project is in the design phase and the team must design the front-desk check-in screen for the Check In at Front Desk use case. The first draft is the one in the widget: a roster at the end of a five-screen path, navigation at the bottom, an unnamed heading, ten tiny columns, unlabelled icons, a search box that wants an exact name and a Cancel link on every row with no confirmation. Here is how the four design steps and the six principles improve it.

**Step 1, use scenario.** The Check In at Front Desk main flow, from the case solution: the associate selects the member from today's class roster, the system verifies the booking is Confirmed and the class has not started, the system marks it CheckedIn, and the system displays a confirmation. The alternate flows give two more scenarios: a member with no booking for today is offered the walk-in booking flow of the Book a Class use case, and a member with a frozen or cancelled membership is blocked.

**Step 2, navigation structure.** The scenario needs one screen, not five. The console opens on today's roster for the current studio and class, and the walk-in flow is one tab away. That cuts the path from five screens to one, which is the minimal-effort fix. The requirement it serves is FR-04, a real-time authoritative booking list at the front desk, and the illustrative target NFR-01 from Week 5: check-in in 5 seconds or less for 95 percent of members at peak.

**Step 3, standards.** The team fixes the screen template (navigation on top, work area, status at the bottom), the primary action at the right of each row, and the words: Check in, always, and the canonical Booking status words. The Check in button is enabled only when the booking is Confirmed and the transition's guard holds, which prevents the mistake before it can happen. A frozen member's row stays disabled and says why.

**Step 4, prototype and evaluation.** A wireframe of the redesign goes to two associates and a studio manager. The audit table shows what changed.

| Principle or area | First-draft problem | Redesign |
|---|---|---|
| Layout | Navigation at the bottom, a message covering the roster | Navigation on top, work area, a status area at the bottom |
| Content awareness | Heading says only Check-in | Heading names class, time and studio |
| Aesthetics | Ten tiny grey columns | Name, status and one action per row, with white space |
| User experience | Unlabelled icons, no shortcut | Labelled tabs and a find-as-you-type search box |
| Consistency | Check in, Arrive and Mark present | One word, one position, Booking status words everywhere |
| Minimal effort | Five screens to reach the roster | One screen, one tap per check-in |
| Navigation | Cancel with no confirmation or undo | Cancel moves into the row detail with a confirmation, and check-in has Undo |
| Input | Exact full name only, clears after failure | Partial match, text kept after a miss |

One gap the team must raise. Step 2 of the Check In at Front Desk use case says the class must not have started, but the Booking state machine lets a Confirmed booking be checked in on class day before class end. The screen follows the canonical state machine, and the analyst flags the difference for the sponsor and studio managers to decide, because a late arrival is a real case at the front desk. The screen is built to either rule, since only the guard on the Check in button changes.

## Common mistakes

- **Treating the interface as decoration added at the end.** The interface is designed from use scenarios, early, and tested with users. Designing screens last means discovering missing alternate flows when they are most expensive to fix.
- **Treating the three-click rule as a law.** Click count is a heuristic. A short path of confusing steps is worse than a longer one that is obvious, and a risky action such as cancelling can deserve an extra confirmation.
- **Letting terminology and placement drift.** Calling one action Check in, Arrive and Mark present, or moving the primary button between screens, breaks consistency. Write the words and positions into the interface standards.
- **Validating only on the screen.** Screen checks are a convenience, and they can be bypassed. The domain layer must repeat completeness, range, consistency and database checks.
- **Mixing up output types.** Giving managers a detail report when they need a summary or exception report forces them to do the analysis the system should do.

## Check yourself

{{check
q: At Pulse Fitness the same action is labelled Check in on the roster, Arrive on the confirmation message and Mark present on the report. Which principle does this break?
a: Layout
a: Consistency | correct
a: Aesthetics
a: Content awareness
why: Consistency means the same thing is called the same thing and works the same way everywhere, so users can predict what will happen.
}}

{{check
q: A cancel button shows an Are you sure confirmation before removing a booking. Which basic navigation principle does this serve?
a: Use a consistent grammar order
a: Simplify recovery from mistakes | correct
a: Minimize keystrokes
a: Capture data at the source
why: A confirmation before a destructive action, like an undo afterwards, makes a mistake cheap to catch. It is a recovery and prevention measure, not a grammar rule or an input rule.
}}

{{check
q: A walk-in booking form accepts 5 in a Seats box when the limit is 2. Which validation check should reject it?
a: Completeness
a: Format
a: Range | correct
a: Database compatibility
why: The value has the right shape, a whole number, but it falls outside the allowed limits. That is a range check.
}}

{{check
q: A studio manager wants one line per studio showing weekly no-show rate. Which output type fits best?
a: Detail report
a: Turnaround document
a: Summary report | correct
why: A summary report rolls records up into totals and trends. A detail report would force the manager to add up the rows.
}}

## In-class activity

**Team size:** two students. **Time:** 30 minutes.

Your team audits two Pulse Fitness screens against the six principles and the three mechanisms, then improves the weaker one. Screen A is the draft front-desk check-in roster in the lecture widget. Screen B is the member's Classes screen in the screen-areas figure. Use ratings from 0 (poor) to 10 (excellent), with one sentence of reasons per row.

**Steps:**

1. (0 to 5 minutes) Read both screens and write the rows on paper: the six principles, then navigation design, input design and output design. Some rows may be hard to judge from a drawing. Say so in the row and rate what you can see.
2. (5 to 15 minutes) Rate both screens on every row, with one sentence of evidence each. Total each screen's score.
3. (15 to 25 minutes) For the lower-scoring screen, write three concrete improvements, each tied to a named principle. At least one must specify an input validation rule and say which of the five checks it is, and at least one must change an output, such as a summary of today's check-ins for the studio manager.
4. (25 to 30 minutes) Read your three improvements back as if you were the associate: is anything still more effort than it needs to be? Fix the weakest improvement.

**Deliverable:** one page with the rating table for both screens, the total scores, and the three improvements.

**Rubric:**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Ratings match the evidence, each principle is applied correctly, and the validation check is named correctly | 10 |
| Pulse Fitness fit | Improvements use real Pulse screens, roles and Booking status words, and respect the case, not a generic app | 8 |
| Clarity | The table is complete, the reasons are one clear sentence each, and the improvements are specific enough to build | 7 |

## Summary

The user interface is the system as users see it, and the HCI layer is where it lives, with navigation, input and output as its three mechanisms. Six principles turn taste into questions: layout gives stable areas, content awareness tells users where they are, aesthetics asks for functional and inviting design, user experience serves both novices and experts, consistency makes behaviour predictable and minimal user effort cuts the work. The design process runs from use scenarios to navigation structure, interface standards and a prototype, and an evaluation sends the team around the loop again. Navigation follows three principles: prevent mistakes, simplify recovery and keep a consistent grammar order. Input design favours online capture at the source with few keystrokes, and validation runs completeness, format, range, consistency and database checks, with the domain layer repeating them. Output design starts from report usage, manages load and avoids bias, and picks detail, summary, exception, turnaround or graph output to fit the reader.

## What's next

Lecture 12B takes the prototype step of the design process and makes it concrete: wireframes, why analysts draw them, the three fidelity levels (low, mid and high) and a checklist for critiquing one. You will draw the Pulse Fitness Book a class screen and the front-desk console at different fidelities, using the principles from today as your checklist. Before then, reread the Week 12 reading in the course textbook and, if you have not already, post your answer to the Week 12 discussion prompt about a screen that frustrated you.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, the Week 12 reading on human-computer interaction layer design: the six principles, the design process, and navigation, input and output design.
- Course case packet, Pulse Fitness Booking and Membership System: front-desk, member and manager roles used in the examples, and the Booking state machine used for status words and enabled actions.
