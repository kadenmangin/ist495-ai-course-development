---
week: 14
lecture: a
title: System construction: programming, documentation and testing
status: deck-based
minutes: 60
objectives: CO-10, CO-11
---

## Overview

Construction is the stage where the models from analysis and design become a working system, together with the documentation and the new operating procedures that go with it. Programming and testing are tightly coupled, because a program is not finished until its tests pass. A systems analyst usually does not write most of the code, but the analyst assigns the work, coordinates it and keeps it faithful to the models. This lecture covers the analyst's role in programming, how a team chooses a language and copes with cultural differences, and the two families of documentation (system and user). It then walks through the four stages of testing (unit, integration, system and acceptance), the test pyramid that organizes them, and the way security belongs in every stage. A short test plan template ties it together. Throughout, the Pulse Booking and Membership System (PBMS) supplies the examples, so you will see the same Booking and ClassSession classes you modeled earlier turn into test cases.

## Why it matters

A model that nobody builds is a drawing, and a system that nobody tests is a guess. Analysts are the people who can answer "what was this supposed to do?", so they are pulled into construction whether or not they write code: they decide who builds what, they judge whether a defect is a coding slip or a misread requirement, and they write or review the test cases that prove the system matches the models. The case packet budgets $25,000 for testing and quality assurance and $20,000 for training and change management, which tells you the sponsor expects both to cost real money. If you can trace a test back to a use case and choose the right kind of test for a risk, you spend that money where it finds problems. The same skills carry into any job where you hand work to developers, review a vendor's delivery or sign off on a release.

## Learning objectives

- Describe what construction covers and the responsibilities of the analyst during programming, including how a language is chosen and how cultural differences affect a team. (CO-10)
- Distinguish system documentation from user documentation, and choose a reference document, a procedure or a tutorial for a given reader and moment. (CO-10)
- Classify a testing situation by stage (unit, integration, system or acceptance) and by type, naming the model each test plan comes from. (CO-10)
- Write a unit test plan for a class using black-box and white-box techniques, and explain why object-oriented systems make testing harder. (CO-10)
- Identify the administrative, technical and physical controls a system needs and the tests that show each one works, and explain how cultural context shapes distributed development work. (CO-11)

## Key terms

- **Construction**: the stage that builds every part of the system, meaning the software, the documentation and the new operating procedures.
- **Configuration management**: the practice of tracking exactly which version of every artifact is in which environment, and controlling who may change it and how.
- **System documentation**: material that helps programmers and analysts understand, build and maintain the software, largely produced as a by-product of analysis and design.
- **User documentation**: material that helps people operate the system, in the three forms of reference, procedure and tutorial.
- **Navigation control**: any device that leads a reader to a documentation topic, such as a contents list, an index, a search box or an in-context help link.
- **Unit test**: a test of one small piece of the system, usually a class or a method, in isolation.
- **Black-box test**: a test written from the specification only, treating the unit as a closed box with inputs and outputs.
- **White-box test**: a test written by reading the code or the method specification, so that its inner branches are exercised on purpose.
- **Integration test**: a test that checks whether separately tested parts work correctly together, including screens, use cases, class interactions and links to other systems.
- **System test**: a test of the whole assembled system against the original business and nonfunctional requirements.
- **Acceptance test**: a test by users that decides whether they accept the system; alpha testing uses internal users and test data, beta testing uses real users and real data.
- **Test pyramid**: a rule of thumb that a project should have many fast unit tests, fewer integration tests, fewer system tests and the fewest acceptance tests.

## Construction and the analyst's role

### What construction covers

**Construction** is the work of building every part of the system. That sentence is easy to read past, so notice what it includes: the software, the documentation and the new operating procedures. A system whose code runs but whose front-desk staff have no written procedure for a failed check-in has not been constructed, it has only been programmed.

Programming and testing are the two main activities, and they are tightly coupled. A program is not usually considered finished when its author stops typing. It is finished when its tests pass. For that reason a plan that schedules "programming" in one month and "testing" in the next hides the real shape of the work, which is a loop: write a little, test it, fix it, test again.

Running beside that loop is a second one, **configuration management** and its partner, change management. Together they record what state the growing system is in. Which version of the Booking service is on the test server right now? Which tests were run against it? Who approved the change that altered the cancellation rule, and which documents changed with it? Without that record, a team cannot say what it tested, and a test result for a build nobody can identify is worth very little.

Programming is time-consuming and costly, but for the analyst it is usually the most predictable part of the project. The hard uncertainty lived in analysis and design: what to build and for whom. Once the models are sound, translating them into code is a well-understood craft. This is also the reason weak models are expensive. A vague requirement is cheap to fix on a whiteboard and costly to fix in code that has already been written, reviewed and tested.

### What the analyst does while others program

The usual division of labor is that programmers write programs and the analyst does not. That statement describes a typical emphasis, not a law. On a small agile team an analyst may write code, and on a large project a few developers may do analysis. What does not change is that someone is responsible for the following four jobs, and the analyst is the natural owner of them.

| Job | What it means | Pulse Fitness example |
|---|---|---|
| Assign programmers | Match the work packages to people with the right skills | The booking logic goes to the developer who built the state machine tests; the tablet console goes to the front-end developer |
| Coordinate activities | Keep parallel work compatible | The member app and the booking service agree on one written interface, including the exact spelling of the status values Confirmed, Waitlisted and CheckedIn |
| Manage the schedule | Sequence the work against the fixed deadline | Construction and testing sit in months 5 to 7 of an 8-month plan that cannot move because of the ClassSpot sunset |
| Keep the models alive | Answer questions about intent and update the models when the design changes | A developer asks whether a booking cancelled exactly at class start is allowed; the analyst checks the guard [before class start] and rules on it |

The fourth job is the one that is easiest to forget. A model is useful during construction only while it is true. When a developer discovers that the class diagram cannot support a screen, either the code or the diagram must change, and the decision belongs in the change record so the next person does not find them disagreeing.

### The chain from model to test

Construction is where each earlier artifact gets consumed. The use cases from analysis become integration and acceptance scripts. The class diagram and the contracts from design become unit tests. The sequence diagrams become interaction tests. The nonfunctional requirements that you tied to architecture in Lecture 13B become performance, security and recovery tests. Nothing is thrown away, and any test with no ancestor in the models is a sign that either the model or the test is incomplete. The first diagram below shows the chain that you will use for the rest of the lecture.

{{svg: w14a-test-sources.svg | Two columns joined by arrows. The left column lists thirteen sources of test plans, such as CRC cards, class diagram and contracts, method specifications, interface design, use cases, class and sequence diagrams, use-case and deployment diagrams, system design, infrastructure design, system proposal, help and procedures, and earlier system tests. The right column lists the thirteen test types they feed, colour-grouped by stage: black-box and white-box unit tests, user interface, use case, interaction and system interface integration tests, requirements, usability, security, performance and documentation system tests, and alpha and beta acceptance tests. Beta testing has no formal source plan. | Where each test plan comes from. Every test type has an ancestor in an analysis or design artifact, which is why good models make testing cheaper.}}

## Choosing a language and working across cultures

### Choosing a language is a decision with criteria

Analysts are often asked to take part in choosing the programming language, because the choice shapes cost, staffing and risk long after the analyst moves on. Language choice is not a contest between favourites. It is a decision with criteria, and a good one can be defended to a sponsor in a few minutes. Eight criteria cover most cases.

1. **Fit to the platform and domain.** A page that runs in a browser must run JavaScript, directly or compiled from a language such as TypeScript. A native phone app suggests Swift or Kotlin. Data analysis suggests Python, R or SQL. The architecture decisions from Lecture 13A therefore constrain the language before anyone states a preference.
2. **Skills of the team and the hiring pool.** The best language on paper is a poor choice if nobody on the project can maintain it. Pulse's staff roster lists no developers, so the language is partly decided by which development partner wins the work.
3. **Ecosystem.** Libraries, frameworks, testing tools and a software development kit (SDK) for the payment gateway save months. A language with no maintained gateway library means writing and testing that integration yourself.
4. **Performance needs.** Raw speed matters when load is extreme. Pulse expects about 180 check-ins per studio on a weekday, which a mainstream language handles easily, so performance is not the deciding factor here.
5. **Integration with what already exists.** The relational database from Week 11 is queried in Structured Query Language (SQL), and the payment gateway is called through its web interface. The language must work comfortably with both.
6. **Maintainability and longevity.** Will the language still be supported, patched and taught in five years? Pulse is planning a fifth studio and a sixth, so the system will be maintained for a long time.
7. **Security properties.** Some languages prevent whole families of memory errors by design. Others leave that responsibility to the programmer.
8. **Cost.** Licenses, tools and training are costs, and so is the time of a team that must learn a new language during an 8-month project.

A short list by domain helps you start, and it is only a start. Web front ends usually run JavaScript or TypeScript, with server code in Java, Python, C#, Ruby or similar. Mobile apps use Swift for Apple devices and Kotlin for Android. Data science leans on Python, R and SQL. Cloud services are written in many languages, with Java, Python, JavaScript and Go common. Security tooling and low-level work often use C, C++, Rust or assembly language. These are typical candidates, not rules, and any of the criteria above can overturn them.

For PBMS the reasoning runs like this. The member and front-desk screens run in a browser, so they are written in TypeScript or JavaScript. The booking service is a server, and the shortlist is whatever the chosen partner already does well, such as Java, C# or Python, with the payment gateway SDK and the testing tools deciding between them. The data layer speaks SQL. Nobody decides on fashion. The analyst's contribution is to ask for the decision in writing, with criteria, so that a later team can see why it was made.

### Cultural issues in a distributed project

Software is now built by teams spread across cities, vendors and continents, and different cultures hold different assumptions about authority, disagreement, deadlines and documentation. Geert Hofstede's cultural dimensions are a widely used lens for thinking about this. They describe six contrasts on which national cultures tend to differ on average:

| Dimension | The contrast | What it can look like on a project |
|---|---|---|
| Power distance | How readily people accept unequal power | A junior programmer may not challenge a senior designer's decision, even when she sees a defect |
| Individualism and collectivism | Personal goals versus group loyalty | Credit and blame may be assigned to people or to the team, which changes how defect reports are received |
| Achievement and care (masculinity and femininity in Hofstede's terms) | Competition and results versus cooperation and quality of life | Attitudes to overtime before a deadline vary |
| Uncertainty avoidance | Comfort with ambiguity | A team may want a written specification for everything, while another is happy to start with a sketch and adapt |
| Long-term and short-term orientation | Patience for future payoff versus focus on present results | Willingness to invest in tests and documentation that pay off after release |
| Indulgence and restraint | How freely people enjoy life and impulses | Norms about humour, informality and how openly feelings are expressed in meetings |

Treat the table as a set of questions to ask, not as a way to predict individuals. National averages describe patterns across large groups, not the person in the next chair, and the original survey data came from employees of a single multinational company. The practical use is to notice when a misunderstanding might be cultural before you blame the person.

Suppose Pulse's development partner works eight time zones away. The analyst asks at the end of a call, "Any questions about the cancellation rule?" and hears silence. In a setting with high power distance, silence may mean that the team does not wish to contradict the client, not that it agrees. The remedy is to change the question: "Please write down in your own words what happens when a member cancels a Confirmed booking at 6:00 a.m. for a 6:00 a.m. class." A written answer exposes a misunderstanding on the first day. Other remedies follow the same pattern: use written specifications with examples, share the test cases early so that the definition of "done" is concrete, rotate meeting times so that one side does not always stay up late, and keep names and status values in a single glossary.

Culture also matters inside the client organization. The case packet notes that instructors are loyal to the brand but skeptical of corporate software, and that front-desk staff turn over often. Those are cultural facts about the people who will test, document and use the system, so they belong in the construction plan as much as the language choice does.

## Documentation: system and user

### Documentation is built, not appended

Documentation is developed throughout the project, not in the final week. For many users the documentation is the system in a practical sense: the help page, the quick-reference card and the training video are all they ever see of the design. The Agile Manifesto values working software over comprehensive documentation, and the manifesto's authors are explicit that the items on the right still have value. The right reading is to document what someone will actually need and to keep it true, not to skip it.

There are two fundamentally different kinds.

### System documentation

**System documentation** helps programmers and analysts understand the application and build or maintain it after installation. Most of it is a by-product of analysis and design: it accumulates as the project unfolds, and the cost of producing it is mostly the discipline of keeping it current. For PBMS it includes the use cases and their descriptions, the class diagram and the Booking state machine, the data schema, the deployment diagram and the architecture decision log from Lecture 13B, the interface contracts between the app and the booking service, the build and deployment instructions, and a runbook that tells an operator what to do when the standby database must be promoted.

Why does this matter to a business with part-time staff and a fifth studio planned? Because the people who maintain the system will differ from the people who built it. The Northside studio will be added by someone who may never have met the original team. System documentation that is stored with the code under configuration management, and updated in the same change as the code, is what allows that person to work safely. A diagram that was correct in month four and wrong in month eight is worse than no diagram, because it is trusted.

### User documentation and its three forms

**User documentation** helps people operate the system. Most projects also provide training, but written or recorded material is still needed because people forget, new staff arrive, and nobody wants to phone for help at 6:00 a.m. There is a steady move toward online help and video, and in that setting two properties matter more than the format: the material must be searchable, and it must be formatted so that it can be skimmed.

There are three types, and each serves a different moment.

{{svg: w14a-documentation-map.svg | A tree diagram. A top box labelled Documentation splits into System documentation, for programmers and analysts, and User documentation, for people who operate the system. User documentation splits into three boxes: Reference, Procedures and Tutorials. Each box lists the question the reader is asking, what it is organized by, and a Pulse Fitness example. A band across the bottom reads that every topic needs a way in, with navigation controls: contents, index, search, links and in-context help. | Two kinds of documentation, and three kinds of user documentation. The reader's question tells you which one to write.}}

| Type | The reader's question | Organized by | Typical length | Pulse Fitness example |
|---|---|---|---|---|
| **Reference** | "How do I do this one thing?" Usually asked after the reader tried and failed | Feature, menu item or alphabetical entry | Short entry per function | "Change a member's tier" or "Add a walk-in booking" in the help page |
| **Procedure** | "How do I get this business task done?" | Task, with numbered steps that span several functions | A page per task | "Close out the day at the front desk" or "Handle a member whose membership is frozen" |
| **Tutorial** | "I am new. Teach me how this part works." | Learning order, from simple to advanced | The longest, read in sequence | "Your first shift on the check-in console" |

A reference entry answers one narrow question and gets out of the way. A procedure follows a task through several functions, so it matches the way work is actually described in a use case. A tutorial teaches a major component by letting the reader practice it. The three are not interchangeable: a long tutorial is a poor reference, and a bare reference entry is a poor first-day introduction. The front-desk team, with its high turnover, needs all three, and the most valuable single piece is often a one-page procedure card at the desk, which costs little and is read many times.

### Designing the documentation structure

A documentation set has two parts: the **topics**, which are the material the reader wants, and the **navigation controls**, which are the ways the reader finds and reaches a topic. Good content with poor navigation is useless, because readers who cannot find the answer within a few seconds will stop looking and phone someone.

The structure is built from the same models as the system. Start from a realistic scenario for each kind of reader: a new front-desk associate, a studio manager reviewing the week, a coordinator with a broken treadmill. Then assemble three kinds of topic material.

1. **The commands and menus of the interface.** These come from the interface design, and they feed the reference entries.
2. **How to perform each set of tasks.** These come from the use cases, and they feed the procedures and the tutorials.
3. **Definitions of the important terms.** These come from the glossary and feed a word list. Use the same words as the interface and the models. If the screen says Waitlisted, the help must not say "on hold".

Then design the navigation controls: a task-oriented contents page for procedures, an index for the reference entries, a search box, links between related topics, and context-sensitive help from the screen itself, such as a small question-mark link next to the Join waitlist button. Finally, test the documentation. Documentation testing is part of system testing, and it means someone follows every procedure exactly as written and confirms that each step and example works. A procedure that mentions a button which was renamed during construction is a defect.

## Testing: purpose, levels and the test pyramid

### What testing is for

Testing does not demonstrate that a system is free of errors. A finite number of tests cannot prove that something with a near-infinite number of possible inputs is flawless, and a team that says "all tests passed, so it has no bugs" is claiming more than the evidence supports. Testing exists to expose gaps between how the system behaves and how it should behave. That framing shapes how good testers think: they hunt for the case that breaks the system, not the case that flatters it. A passing test run means that the tests you chose did not find a difference. It tells you nothing about the cases you did not choose.

What the system "should do" comes from somewhere specific: the functional requirements and use cases, the nonfunctional requirements, the models and the contracts. A test is therefore a comparison between an expected result, written down before the test runs, and the observed result. A **test case** is one such comparison, with the setup it needs and the exact steps to perform. A test that has no predetermined expected result is not a test, it is an observation.

### Why object-oriented systems are harder to test

Testing is harder in object-oriented development than in older approaches, because the features that make the design flexible also hide the defects.

- **Inheritance.** Instructor and PersonalTrainer inherit from StaffMember. A method that works for StaffMember may not behave correctly once the subclass overrides a neighbour or adds a field, so inherited behavior must be tested again in the context of each subclass.
- **Encapsulation.** An object keeps its data private, so the tester cannot simply look at an attribute to check a result. The test has to ask through the object's public operations, and a defect can hide in the private part.
- **Polymorphism.** The same message can run different code depending on the receiving object's actual class. One test per message name is not enough, because the code that runs is chosen at run time.
- **State.** The same message to the same object gives different results in different states. Sending cancel to a Booking works when it is Confirmed before class start and must be rejected when it is Completed. A test must therefore set up the state first.

### Four stages and the test pyramid

Testing runs in four stages, each with a different scope and a different source of expected results.

1. **Unit testing** checks one class or method alone.
2. **Integration testing** checks that the pieces work together.
3. **System testing** checks the whole assembled system against the original requirements.
4. **Acceptance testing** lets the users decide whether they accept the system.

A common way to picture the shape of a healthy test suite is the **test pyramid**. The wide base is many unit tests, which are fast, cheap and precise about where a failure lives. Above them are fewer integration tests, then fewer system tests, and a small number of acceptance tests at the top, which are slow, expensive and broad. The pyramid is a heuristic from practice and not a rule in the textbook, and it describes the number of tests, not their importance. An acceptance test is the one that decides whether the sponsor pays. The pyramid warns against one particular failure: a project that tests everything at the top, by clicking through the whole system, ends up with slow tests that tell you something is wrong and almost never where.

{{svg: w14a-test-pyramid.svg | A four-level pyramid. From the base up: Unit, Integration, System and Acceptance. Each level has a text panel to the right. Unit asks whether each class does what its specification says and draws its plan from CRC cards, contracts and method specifications. Integration asks whether the parts work together, with plans from interface design, use cases, class and sequence diagrams and the external-system links. System asks whether the whole system meets its requirements, using the system design and earlier test results. Acceptance asks whether users accept the system, split into alpha with internal users and test data and beta with real users and real data. Two arrows along the side show that tests are more numerous, faster and cheaper toward the base, and broader and costlier toward the top. | The test pyramid. Numbers and speed fall as scope rises; each level draws its test plan from different models.}}

Each level catches defects the others cannot catch efficiently. A unit test cannot see that two classes disagree about whether a status is spelled CheckedIn or Checked-In, because each class is consistent with itself. A system test cannot cheaply say which of a thousand methods contains a faulty comparison. You need all four, and the useful question is never "which level is best?" but "which level can see this kind of defect most cheaply?"

### Stubs and drivers

To test one unit alone you must surround it. A **driver** is a small piece of code that calls the unit under test with chosen inputs, and a **stub** is a stand-in for something the unit calls. To test ClassSession.checkCapacity(), a driver creates a session with capacity 20 and calls the operation, and a stub supplies a fake list of bookings so that no database is needed. The same technique supports integration: begin with stubs for every class, replace them with real classes one at a time, and rerun the tests after each replacement.

### Unit testing: black box and white box

A unit test examines one class and its methods. There are two ways to design it, and they answer different questions.

**Black-box testing** treats the unit as a box with inputs and outputs. The tester knows only the specification: what the class promises, what it requires and what it returns. The test plan is derived from the Class-Responsibility-Collaborator (CRC) cards, the class diagram and the contracts (preconditions and postconditions). It is the normal approach to unit testing, and it asks, "does this class meet the requirements stated in its specification?" Two techniques make black-box testing systematic. **Equivalence partitioning** groups inputs that should behave alike and tests one from each group. **Boundary-value analysis** tests at the edges between groups, because defects cluster there.

For ClassSession.checkCapacity() with a capacity of 20, the partitions are "fewer than 20 booked" (seat available) and "20 booked" (class full), with an invalid state of "more than 20". The boundaries are 19 and 20, so a good black-box set tests 0, 19, 20 and 21. A test at 10 would pass for almost any implementation and teaches little.

**White-box testing** looks inside. The tester reads the code or the method specification and designs cases so that the program's internal structure is exercised. It is used when complexity is high, and its advantage is that the tester may find assumptions that a person who sees only the specification would miss. The usual goal is some form of coverage: every statement run at least once, every decision taken in both directions, or every combination of conditions.

Take a cancellation method, written in plain pseudocode.

```
cancel(booking, now):
    if booking.status == Confirmed:
        if now >= booking.session.startTime:
            reject("class has started")
        else:
            booking.status = Cancelled
            booking.session.releaseSeat()
    else if booking.status == Waitlisted:
        booking.status = Cancelled
    else:
        reject("cannot cancel from " + booking.status)
```

A black-box tester working from the Booking state machine writes the legal transitions: Confirmed to Cancelled before class start, and Waitlisted to Cancelled. A white-box tester reads the code and notices three things. The Confirmed branch has an inner decision, so both of its outcomes need a test. The comparison uses the symbol for "greater than or equal", so a cancellation at exactly the class start time is rejected, and the specification's guard says "before class start", which is consistent but worth confirming with the analyst. And the last branch catches five other statuses (Requested, CheckedIn, Completed, NoShow and Cancelled) with one line of code, so at least one of them must be tried, and ideally all of them, because a later edit might change the behavior for one of them alone. Together the two approaches give a more complete picture than either does.

## Integration, system and acceptance testing

### Integration testing: do the parts work together?

Once classes pass their unit tests, **integration testing** checks that they work together. This is where interface mismatches appear: two classes that are each correct disagree about a status name, a time zone or the order of arguments. The textbook by Dennis, Wixom and Tegarden (DWT) describes four kinds, each chosen by what kind of connection is risky.

| Type | What the tester does | Test plan source | Use it when |
|---|---|---|---|
| **User interface test** | Moves through every menu item, screen and control, top-down or bottom-up | Interface design | Normal integration testing |
| **Use case test** | Walks through each use case, main flow and alternate flows | Use cases | The interface is important; usually combined with the interface test, since an interface test alone does not cover every path |
| **Interaction test** | Starts with stubs, adds each class in turn, compares results with known-good test data and reruns, then repeats with packages | Class and sequence diagrams | The system does a lot of data processing |
| **System interface test** | Checks the exchange of data with other systems | Use-case diagram and deployment diagram | The system exchanges data with others |

The last type is the easy one to underinvest in. Data exchanged with another system is often automated and unmonitored, so nobody notices when it breaks. PBMS depends on the payment gateway and on a notification provider, and each exchange needs its own cases: approved, declined, timeout and a repeated message. The gateway's test mode lets the team do this without touching real cards. In keeping with requirement N4 from Lecture 13B, no card numbers should be stored in PBMS, and a system interface test is one place to verify that.

### System testing: does the whole thing meet the requirements?

**System testing** checks the finished system against the business requirements, and it comes in five types.

| Type | What it examines | Test plan source |
|---|---|---|
| **Requirements test** | Whether each business requirement is met, and whether changes made after integration testing created new errors (regression) | System design, unit tests and integration tests |
| **Usability test** | How easy and comfortable the system is for people to work with | Interface design and use cases |
| **Security test** | Disaster recovery and unauthorized access | Infrastructure design |
| **Performance test** | Behavior under high load | System proposal and performance requirements |
| **Documentation test** | Whether help, procedures and tutorials are accurate | The documentation itself |

Requirements testing contains a habit worth copying: testers pretend to be uninformed users and do improper things, such as entering a letter where a number belongs, to confirm that the system rejects invalid actions. **Regression testing** is the discipline of rerunning earlier tests after any change, because a fix in one place can break something that used to work.

Usability, security and performance tests are chosen when they matter. A usability test is often done by an analyst who understands how users think and good interface design, sometimes with a formal procedure. Pulse's requirement N7, that a new associate checks in unaided after a 15-minute walkthrough, is a usability test waiting to be written. Performance testing generates high volumes of transactions with special-purpose tools. Pulse should test beyond its typical load, because 180 weekday check-ins per studio are not spread evenly: the 6:00 a.m. rush concentrates them into a few minutes. Security testing is a specialized skill, usually carried out by an infrastructure analyst, and in extreme cases by a professional firm. Documentation testing means checking every item and example in every document.

### Acceptance testing: do the users accept it?

**Acceptance testing** is the users' decision. The sponsor and the people who will use the system confirm that it solves the problem it was chartered to solve, usually by repeating earlier tests, now run by the users themselves.

- **Alpha testing** is performed by internal users on test data. At Pulse these might be two front-desk associates and a studio manager working through scripted days at the Riverside studio.
- **Beta testing** is performed by real users on real data, who watch the system closely for errors and useful improvements. At Pulse it might be a single studio running the new system for a defined period, which conveniently overlaps with the pilot conversion strategy that Week 15 covers. Beta testing usually has no formal test plan, because its value is in discovering what the plan did not foresee.

Agree on acceptance criteria before testing begins. "The sponsor is happy" cannot be audited, but "the front-desk team completes the Friday full-class script with no workaround" can.

### Finding the right test

Thirteen test types is a lot to carry. The skill that matters is to recognize which type a situation calls for by asking three things: how much of the system is involved, who is running the test, and what the plan is derived from. The widget below turns that into practice.

{{widget: test-type-finder | Name the stage and type of test for a Pulse Fitness scenario, then switch to the second tab to see how one feature is covered at every level of the pyramid.}}

Try several scenarios, and use the second tab on at least two features. Notice that the same feature appears at all four levels and that each level catches something the others miss.

## Security in testing and the test plan template

### Secure by design

Security is incorporated into the design and development, not added at the end. A system that is built and then examined for holes costs more to fix and leaves some holes in place, because later changes can undo earlier protections. Requirement N5 from Lecture 13B, that a lost tablet exposes at most that day's roster and that the roster is encrypted, is a design decision with a test attached to it. The same logic applies to every nonfunctional requirement: if you could not test it, it was a wish.

Security controls come in three families, and a complete plan uses all three.

| Control family | What it is | Pulse Fitness example | A test that shows it works |
|---|---|---|---|
| **Administrative** | Policies, procedures and training | Access is removed on the day an associate leaves; staff are trained to lock tablets | Review the leaver list against active accounts; run a phishing drill |
| **Technical** | Software and hardware mechanisms | Role-based access, encryption of the cached roster, lockout after failed sign-ins, remote wipe | Try every role against every use case; inspect the stored cache; attempt repeated wrong passwords |
| **Physical** | Controls on places and devices | Tablets kept in locked docks after hours; server room access | Walk the studio after closing and check the docks |

### What security testing checks

Security testing does three kinds of work. The first is **authorization and access control**. For each role (Member, Front-Desk Associate, Instructor, Studio Manager and Equipment Coordinator) list what the role may do and what it may not, and test both. The forbidden half is where defects hide. A member must not be able to open another member's bookings by changing a number in a web address, and a front-desk associate must not be able to generate the cross-studio utilization report. These "must not" tests are called negative tests, and they are the security equivalent of the tester who types a letter into a number field.

The second kind covers **authentication and protection of data**. Verify that repeated wrong sign-ins lock the account, that data in transit travels over an encrypted channel, that the cached roster on the tablet is encrypted at rest, and that nothing sensitive is written to logs. Search the database, the cache and the logs for card-number patterns to confirm N4.

The third is **disaster recovery**. Promote the standby database, restore from a backup, and send the remote wipe to a test tablet. A backup that has never been restored is an unproven claim.

Two cautions apply. First, use synthetic test data in alpha testing, not copies of real member records, because the test environment is usually less protected than production. Second, for an important system, hire expertise: a professional firm can attempt to break in, which a team that built the system is badly placed to do.

### The test plan template

A test plan records what will be tested, how, by whom and with what. The detailed workshop on writing and managing one belongs to Lecture 14B. Here you need only the shape, because the template ties the types you just learned to the models you drew earlier. A plan has a short front part and a table of test cases.

```
TEST PLAN: <system and release>
Scope and items under test:  <what is in, what is out>
Stages and types:            <unit / integration / system / acceptance, and which types>
Environment and test data:   <servers, devices, synthetic data, tools>
Roles and schedule:          <who tests, who fixes, when>
Entry and exit criteria:     <when testing may start, when it may stop>
Risks:                       <what could stop testing>

TEST CASE
ID:             TC-<n>
Title:          <short name>
Traces to:      <requirement, use case flow, contract or model element>
Stage / type:   <for example Unit, black-box>
Preconditions:  <state of the system and data before the test>
Steps:          <exact actions and inputs>
Expected:       <the predetermined result, specific enough to pass or fail>
Actual:         <filled in during the run>
Result:         <Pass / Fail> by <tester>, <date>
```

Two fields carry most of the value. **Traces to** links each case to something in the models, which keeps coverage honest: a requirement with no test has not been checked, and a test with no requirement may not matter. **Expected** is written before the test is run, and in terms exact enough that two testers would agree on pass or fail. "Works correctly" is not an expected result. "The Booking status is Confirmed and the session's seats left is one lower" is.

## Pulse Fitness worked example

**Task.** Plan construction-level testing, documentation and security for the waitlist feature of PBMS: a member joins a waitlist for a full class, and when a confirmed member cancels, the next person is promoted. Pulse Fitness has about 40 classes a week per studio with a typical capacity of 20. Counts of tests below are illustrative assumptions for the exercise.

**Step 1: Trace the feature.** In the case packet and Assignment 2 it appears as FR-02 (waitlist when full) and FR-03 (automatic promotion). In the use-case model, Join Waitlist extends Book a Class at the extension point "class is full". In the Booking state machine the relevant transitions are Requested to Waitlisted on capacityChecked [class full], Waitlisted to Confirmed on spotOpened [next in line], and Waitlisted to Cancelled on memberCancels.

**Step 2: Unit tests, black box.** From the state machine and the Booking contract:

| ID | Setup | Action | Expected |
|---|---|---|---|
| TC-U1 | Booking Requested, session with 1 seat left | capacityChecked | Status Confirmed |
| TC-U2 | Booking Requested, session with 0 seats left | capacityChecked | Status Waitlisted |
| TC-U3 | Booking Waitlisted, next in line | spotOpened | Status Confirmed |
| TC-U4 | Booking Waitlisted, not next in line | spotOpened | Status stays Waitlisted |
| TC-U5 | Booking Completed | memberCancels | Rejected, status stays Completed |

The boundary pair TC-U1 and TC-U2 tests 19 booked and 20 booked in a 20-seat class.

**Step 3: Unit tests, white box.** The cancel method shown earlier has four paths: Confirmed before the start, Confirmed at or after the start, Waitlisted, and any other status. The tester adds cases for the start-time boundary and for one of the "other" statuses, and asks the analyst whether a cancellation exactly at the start time should be allowed. The analyst answers from the guard [before class start]: no.

**Step 4: Integration tests.** An interaction test uses the sequence for a cancellation: Booking cancel, ClassSession releaseSeat, the waitlist picks the next Booking, Booking confirm, then the notification message. Starting from stubs, the team adds the real classes one at a time. A use case test walks the main flow and alternate flows of Join Waitlist. A system interface test sends the promotion message to the notification provider's test mode for sent, failed and timed-out cases, and confirms the booking stays Confirmed even if the message fails.

**Step 5: System tests.** A requirements test checks FR-02 and FR-03 end to end across studios. A performance test fires 60 simultaneous booking requests at a 20-seat 6:00 a.m. class: exactly 20 must be Confirmed, 40 must be Waitlisted, and none may appear twice. A security test confirms that a member cannot promote herself or read another member's waitlist position. A documentation test follows the help page entry for "Join a waitlist".

**Step 6: Acceptance.** For alpha, two associates and a manager run a scripted "full Friday cycling class" on test data at Riverside. For beta, Riverside runs the feature with real members for a defined period under close monitoring.

**Step 7: Documentation and the pyramid.** The system documentation gains the sequence diagram and the runbook note on the notification retry. The user documentation gains a reference entry, a procedure ("A member says she was promoted but never heard") and a line in the first-shift tutorial. An illustrative balance for this feature is 40 unit tests, 12 integration tests, 6 system tests and 3 acceptance scripts: a pyramid. If the plan had 3 unit tests and 40 screen-clicking system tests, it would be upside down.

The reasoning to carry away is the sequence: trace the feature to the models, derive the cheapest tests that can see each kind of defect, then add the documents and the controls that go with the code.

## Common mistakes

- **Treating a passing test run as proof of correctness.** Testing shows that the chosen cases did not find a difference. Choose cases to break the system, include invalid inputs and illegal state changes, and never claim more than the evidence supports.
- **Testing only the happy path.** A suite that checks that legal Booking transitions succeed but never tries to cancel a Completed booking misses the cases that corrupt data. Write the negative tests, including the forbidden actions in security testing.
- **Skipping a level because another seems to cover it.** Unit tests alone cannot see that two classes spell a status differently, and system tests alone cannot say where a defect lives. Each level catches what the others cannot do cheaply, so keep the pyramid's shape.
- **Writing documentation last, or writing the wrong type.** Documentation produced in the final week is rushed and wrong, and system documentation not kept current misleads the next maintainer. Match the type to the reader's question: reference for a lookup, a procedure for a task, a tutorial for a newcomer.
- **Treating security as a finishing coat.** Controls added after construction are costlier and incomplete. Design them in, assign a test to each, and test the forbidden actions, not just the permitted ones.

## Check yourself

{{check
q: Pulse's development partner is eight time zones away. After an hour-long call about the cancellation rule, nobody asks a question. What is the best next step for the analyst?
a: Treat the silence as agreement and start construction
a: Ask the team to write down in their own words what happens when a member cancels at class start | correct
a: Replace the partner with a local team
why: Silence is ambiguous and may reflect cultural norms about contradicting a client. A written restatement turns an invisible misunderstanding into something you can read and correct on the first day.
}}

{{check
q: A new front-desk associate has tried twice to change a member's tier and failed. She opens the help page and searches for "change tier". Which kind of user documentation is she looking for?
a: A tutorial for the check-in console
a: System documentation such as the class diagram
a: A procedure for closing out the day
a: A reference entry for the function | correct
why: She wants the details of one function after trying and failing, which is what a reference entry is written for. A tutorial teaches a whole component, a procedure covers a larger business task, and system documentation is for programmers and analysts.
}}

{{check
q: A tester reads the code of a cancel method and writes cases so that every if branch runs at least once. Which approach is this?
a: Black-box testing, because the tester checks outputs
a: Acceptance testing, because the tester is a user
a: White-box testing, because the design follows the internal structure | correct
a: Integration testing, because several statuses are tried
why: The cases are derived from the code's structure, which is the defining feature of white-box testing. Black-box tests come from the specification alone, and this is a unit-level technique, not an integration or acceptance one.
}}

{{check
q: For ClassSession.checkCapacity() with a capacity of 20, which set of black-box test inputs, counted as bookings already made, is best?
a: 5, 10 and 15
a: 20, 20 and 20
a: 0, 19, 20 and 21 | correct
a: 1, 2 and 3
why: Boundary-value analysis puts tests at the edges of each partition, here 19 (seat available) and 20 (full), plus the extremes 0 and the invalid 21. Mid-range values would pass for almost any implementation.
}}

{{check
q: Which item is a technical security control for PBMS?
a: Encryption of the cached roster on the front-desk tablet | correct
a: A policy that removes access on the day an associate leaves
a: Tablets stored in a locked dock after closing
why: Encryption is a software mechanism, so it is a technical control. The leaver policy is administrative, and the locked dock is physical. Each family needs its own test.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 3 to 4 students.

**Scenario.** Pulse Fitness wants an equipment module in PBMS. An equipment coordinator logs an issue from a tablet on the gym floor (the Log an Equipment Issue use case), the equipment's status becomes NeedsMaintenance, and a MaintenanceRecord is appended. The requirement says a coordinator can log an issue in under 2 minutes, and corporate must see equipment status across all four studios. Each studio has about 35 major equipment items. Use the test-type-finder widget to check your choices.

**Steps**

1. (0 to 6 minutes) Choose a programming language or stack for the coordinator's tablet screen and the server, using at least four of the eight criteria from the lecture. Write the decision in three sentences, including one cultural or staffing consideration.
2. (6 to 17 minutes) Write a test plan with one test case at each of the four stages, using the template fields (ID, traces to, steps, expected). Include at least one black-box and one white-box unit case, at least two system test types (name them), and a beta test. Add one test of an illegal Equipment status change.
3. (17 to 22 minutes) List the user documentation a coordinator needs: one reference entry, one procedure and one tutorial title, each with the reader's question. Name two pieces of system documentation, and one navigation control.
4. (22 to 27 minutes) Name one administrative, one technical and one physical security control for the module, and the test that shows each one works. Include one negative test.
5. (27 to 30 minutes) Swap with another team. Each team picks one test case from the other and decides whether its expected result is specific enough, and writes one improvement.

**Deliverable:** One page or file per team with the language decision, the test plan table, the documentation list, the security table and the single improvement from the swap, submitted at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Test types are correct for their stage, expected results are specific, black-box and white-box cases are genuinely different, and the three control families are used correctly | 10 |
| Pulse Fitness fit | Uses the equipment use case, the 2-minute requirement and the four-studio visibility need; language reasoning reflects Pulse's staffing and platform; the plan fits the 8-month schedule | 8 |
| Clarity | Complete test case fields, readable tables, one-sentence reasons, and a swap improvement that could be applied directly | 7 |

## Summary

Construction builds the software, the documentation and the new operating procedures, with programming and testing tightly coupled and managed under configuration control. The analyst rarely writes the bulk of the code but assigns work, coordinates parallel streams, manages the schedule and keeps the models true. A language is chosen against criteria such as platform fit, team skills, ecosystem, performance, integration, longevity, security and cost, and cultural differences shape how distributed teams communicate. System documentation supports programmers and analysts, while user documentation comes as reference entries, procedures and tutorials, supported by navigation controls and tested like any other deliverable. Testing exists to uncover differences between what the system does and what it should do. It runs in four stages, unit (black and white box), integration (interface, use case, interaction and system interface), system (requirements, usability, security, performance and documentation) and acceptance (alpha and beta), organized as a pyramid with many cheap tests at the base. Security is designed in, covered by administrative, technical and physical controls, and checked with negative tests. A test plan records scope, environment and cases that trace back to the models.

## What's next

Lecture 14B, Test planning and defect tracking workshop, turns the template from this lecture into a plan you write and a defect log you manage. You will practice turning cases into a plan, writing a defect report that someone else can reproduce, and following a defect through its life from discovery to closure. Bring the test cases you wrote in the in-class activity, because they become the raw material for the workshop. The week overview lists the due dates for any lab or assignment attached to this week.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, Chapter 12: construction, programming management, documentation, and the four stages of testing with their plan sources.
- Hofstede's cultural dimensions: the six contrasts used in the table on cultural issues, introduced in Geert Hofstede's research on national cultures in organizations. Use them as prompts for questions, not as verdicts about people.
- DevOps.com, "Choosing the right programming language": an article that lists typical language candidates by application domain, a reasonable starting point for the shortlist in this lecture.
- The Agile Manifesto (agilemanifesto.org): the statement that values working software over comprehensive documentation while granting that documentation has value.
- Pulse Fitness Case Packet v1.0, the Assignment 2 and Assignment 3 solution guides, and the Lecture 13B decision log: the source of the requirements, use cases and nonfunctional targets used in the tests above.
