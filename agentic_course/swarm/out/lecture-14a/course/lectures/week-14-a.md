---
week: 14
lecture: a
title: System construction: programming, documentation and testing
status: deck-based
minutes: 60
objectives: CO-10, CO-6
---

## Overview

Construction is the stretch of a project in which the design becomes a working system: the software, the documentation and the new operating procedures are all built, and the testing that proves they work runs alongside. For the Pulse Booking and Membership System (PBMS), the case packet places this work in months five to seven of an eight-month schedule, so it is where a hard deadline meets real code. This lecture follows the course textbook, Dennis, Wixom and Tegarden (DWT), and covers three things. First, what a systems analyst does while programmers write the code, how a team chooses a programming language, and why culture matters on a distributed team. Second, the two families of documentation, system and user, and the three kinds of user documentation: reference, procedures and tutorials. Third, the four levels of testing, namely unit, integration, system and acceptance, the test types inside each level, and where security fits. A small interactive finder lets you practice naming the right test for a situation. Lecture 14B is a workshop that turns these ideas into a full test plan and a defect-tracking routine.

## Why it matters

Construction is where an analyst's earlier work is either honored or quietly lost. The analyst usually does not write most of the code, but the analyst coordinates the people who do, answers their questions about the models, and owns the answer to "how will we know it works?" Every test type in this lecture draws its plan from a model you have already built: the class diagram, the use cases, the sequence diagrams and the interface design. If you know which model feeds which test, you can sit in a planning meeting and say exactly what must be tested and why. Documentation is the other half. Pulse Fitness has about twenty front-desk associates, mostly part-time students, and the case packet says plainly that training time is a real constraint. A system that works but cannot be learned in a shift will lose to the old binder. Finally, the case packet gives testing and quality assurance (QA) a line of about $25,000 in the indicative one-time budget, which is a reminder that testing is planned and paid for, not whatever time is left over.

## Learning objectives

- Describe what a systems analyst does during programming, and state criteria for choosing a programming language for a described project. (CO-10)
- Distinguish system documentation from user documentation, and classify a user document as reference, procedures or tutorial. (CO-10)
- Place a described test on the correct level (unit, integration, system or acceptance) and name its type and the model its test plan comes from. (CO-10)
- Explain how the Booking state machine yields tests, including the pairs of state and event that must be rejected. (CO-6)
- Plan security into construction and testing by naming controls and the tests that check them. (CO-10)

## Key terms

- **Construction**: the stage that builds every deliverable: the software, both kinds of documentation, and the new operating procedures.
- **Configuration and change management**: the routines, usually built around version control, that record the state of the evolving system and control how changes enter it.
- **System documentation**: material that lets programmers and analysts understand, build and later maintain the software; largely a by-product of analysis and design.
- **User documentation**: material that helps people operate the system; in three kinds, reference, procedures and tutorials.
- **Navigation control**: the means by which a reader finds a documentation topic, such as a table of contents, an index, a search box or a link.
- **Unit testing**: testing one class or method on its own, either as a black box (from outside, against its specification) or as a white box (by looking inside at the code).
- **Integration testing**: testing that the parts work together: interface, use case, interaction and system interface tests.
- **System testing**: testing the whole system against the business requirements, including usability, security, performance and documentation.
- **Acceptance testing**: testing by the people who will accept the system: alpha (internal users, test data) and beta (real users, real data).
- **Stub**: a short stand-in for a component that is not built yet, returning a fixed answer so that the parts around it can be tested.
- **Test pyramid**: a practitioner's heuristic that a healthy test suite has many fast, cheap tests at the bottom and progressively fewer, slower, costlier tests toward the top.
- **Secure by design**: building security requirements into design and construction from the start instead of adding protection after the system is built.

## Construction and the analyst's role in programming

### What construction includes

Construction is broader than writing code. It produces the software, the documentation that explains and operates it, and the new operating procedures the business will follow. Programming and testing are its two heaviest activities, and they are tightly coupled: a program is not considered finished when it compiles, it is finished when its tests pass. Alongside them runs a workflow that records what the growing system looks like at any moment. That is configuration and change management: which version of each file is current, who changed what, which build is being tested, and how a new change gets approved. Without it, two programmers fix the same bug differently and nobody knows which version a tester just examined.

### What the analyst does while programmers program

On most projects the programming is done by programmers, and the textbook describes the analyst's job around them as managing the effort. Three activities make up that job.

- **Assigning programmers.** Match people to pieces of the design by skill and by how the pieces depend on each other. Giving the Booking classes and the check-in console to the same person is sensible because they change together; giving two people overlapping parts of the same class is how conflicts begin.
- **Coordinating activities.** Hold short regular meetings, keep one shared place for decisions, set coding standards, and make sure everyone builds against the same version of the models. When a programmer finds a gap in a specification, the answer should reach the whole team, not one conversation.
- **Managing the schedule.** Programming is time-consuming and costly, and its estimates are usually optimistic. Track progress against small, checkable pieces, such as one use case at a time, so that slippage shows up in days rather than months.

Programming is the best understood part of the project, which makes it the easiest for the analyst to manage, but "well understood" is not the same as "safe." Pulse has a fixed date: ClassSpot's small-business tier ends eight months after project start, and the case packet says that date does not move. Construction and testing sit in months five to seven so that installation and conversion can take months seven and eight. If programming slips by a month, the slack comes out of testing unless someone decides otherwise, and a team that quietly shortens testing to protect a date is choosing its risk without telling the sponsor.

Some analysts do write code, especially on small teams, and it is a useful skill. The point of this section is the role, not a ban: whoever writes the code, someone must assign, coordinate and schedule, and that is usually the analyst.

### Configuration and change in practice

A minimal discipline is enough for a project the size of PBMS. Keep all source files and the models in version control. Build the system from a clean copy on a schedule, so a break is found the day it is introduced. Give every test run a build identifier, so a tester's report says which version it examined. Route every change to a baselined requirement or model through one visible list, so a late request from a studio manager becomes a decision, not a surprise. None of this is glamorous. All of it is what makes the later test results trustworthy.

## Choosing a programming language and cultural issues

### Criteria, not fashion

A language is rarely chosen on its merits alone. It is chosen by a set of constraints, and the analyst's job is to put those constraints on the table so the choice is made deliberately. Industry tables pair application areas with languages, for example web development with JavaScript or TypeScript, mobile development with Kotlin or Swift, and data analysis with Python or R. Such a table is a starting list, not a decision, because several languages serve each area and the best one for a particular team depends on the following.

| Criterion | The question to ask | Pulse Fitness reading |
|---|---|---|
| Fit with the platform | Does it run where the system must run? | The case packet asks for a member-facing app or mobile-responsive web, a front-desk console and a manager view, so a web-first stack covers most needs |
| Team skills and hiring | Can the people who will build and maintain it use it today? | Pulse has no in-house developers named in the packet, so the answer depends on the vendor or partner chosen later |
| Libraries and ecosystem | Are there mature libraries for what we need? | Payment gateway integration, scheduling, and testing tools should exist as maintained libraries |
| Maintainability and tooling | Will the next team be able to read, test and change it? | The system must take on a fifth studio without a redesign, which favors clear structure and good test tooling |
| Performance needs | Does the workload actually stress the language? | About 160 classes a week and a few hundred check-ins a day per studio are modest loads, so raw speed is unlikely to decide |
| Integration with existing assets | Does it work with the databases, services and standards already in use? | PBMS integrates with the existing payment gateway rather than replacing it |
| Cost and licensing | What does the toolchain and staffing cost over the system's life? | Hosting and subscriptions fall on the operating budget, not the one-time ceiling |
| Longevity and support | Will the language and its libraries still be maintained in five years? | The system should outlive the first studio expansion |

Notice what is absent: nobody asks which language is best in the abstract. A modest workload, a small team and a need for maintainability usually point to a mainstream, well-supported language with strong testing tools, and the difference between two such languages matters less than the quality of the people using them.

### The decision may not be yours, and may not exist

The case packet leaves one decision open that changes this one entirely. Corporate has not yet decided between custom build, a packaged product or outsourcing; that is the Week 8 design-strategy decision. If Pulse buys a package, there may be little programming at all, only configuration and integration scripts, and the language choice shrinks to whatever the package's extension mechanism uses. If it outsources, the vendor's skills largely decide. Only a custom build leaves the language genuinely open. In every case the analyst records the choice, the criteria behind it and who made it, because a choice with no recorded reason cannot be revisited sensibly.

### Cultural issues on a programming team

Software is increasingly built by teams that span cities, countries and organizations: a Pulse analyst, a vendor's developers in another time zone, studio staff who will use the result. Different cultures hold different views about work, and ignoring them produces slow, quiet failures. Hofstede's cultural dimensions are a widely used vocabulary for noticing the differences. They describe national cultures along six axes: power distance (how comfortable people are with unequal authority), individualism versus collectivism, masculinity versus femininity (a label for a contrast between achievement and nurturing values), uncertainty avoidance (how uncomfortable people are with ambiguity), long-term versus short-term orientation, and indulgence versus restraint.

Here is how some of these show up in a build. In a high power distance setting, a junior programmer may not tell a manager that the schedule is unrealistic, so bad news arrives late. A team with high uncertainty avoidance may want detailed specifications before starting, while another is comfortable starting with a rough sketch, and each may read the other as either rigid or careless. Code review comments that sound direct and efficient in one culture may sound harsh in another. Dates, names, currencies, languages and reading direction in the finished system are cultural too, and the user documentation must be written for the readers who will actually use it.

Two cautions. These dimensions describe averages of national survey data, not individuals, so use them as prompts for questions to ask rather than as predictions about a person. And culture is not only national: Pulse's own instructors are loyal to the brand but skeptical of corporate software, and its front-desk staff turn over often. Those organizational cultures shape what documentation and testing must do just as strongly as a time zone does.

## Documentation: system and user

### Two audiences, two kinds of document

Documentation is built throughout development, not after it, and for many users the documentation is the system: the part they read when they are stuck. The textbook separates it into two fundamentally different kinds.

{{svg: w14a-documentation-map.svg | A tree. Documentation divides into system documentation for programmers and analysts, with a list of PBMS examples, and user documentation, which divides into reference, procedures and tutorials, each with a short Pulse Fitness example | The two families of documentation. System documentation is a by-product of analysis and design; user documentation has three kinds that answer three different questions.}}

**System documentation** helps programmers and analysts understand the software well enough to build it now and maintain it after installation. Most of it already exists as a by-product of the project: the use-case descriptions, the class diagram and state machines, the sequence diagrams, the deployment diagram, the data dictionary, the method specifications and the test plan. The analyst's task is less to write it than to keep it current and findable. A class diagram that no longer matches the code is worse than none, because it is trusted.

**User documentation** helps people operate the system. Training is usually provided, but written or online material still matters, because people forget, staff turn over and nobody can be trained for every case. Delivery is moving toward online help, search and short videos, which makes format and search capability matter as much as the words.

### Reference, procedures and tutorials

User documentation divides into three kinds, and each answers a different question.

| Kind | Question it answers | When the reader reaches for it | Pulse Fitness example |
|---|---|---|---|
| Reference | How does this one function work? | Usually after they tried something and it did not work | An entry explaining what the Freeze action does to a membership and which dates it affects |
| Procedures | How do I carry out this business task? | When a task needs several functions in a row | A card titled "Handle a walk-in at the front desk" that guides the associate through search, booking and check-in |
| Tutorials | How do I learn the main parts of the system? | When someone is new | A short guided tour for an instructor's first login: find your classes, open a roster, mark a late arrival |

Mixing the three produces documents nobody can use. A tutorial that tries to be a reference is too long to finish, and a reference entry that tries to teach drowns the answer the reader came for. Pulse needs at least a procedures set for the front desk, because those associates do a handful of tasks hundreds of times a week, and a tutorial for instructors, who are skeptical and need to see their regulars are safe.

### Designing the documentation structure

Documentation has two parts that are designed separately. The **topics** are the material readers want. The **navigation controls** are how they find a topic: a table of contents, an index, search, hyperlinks and cross-references. A topic that cannot be found does not exist for the reader. The textbook suggests building the structure from user scenarios and including three kinds of entry points: the commands and menus in the interface, the tasks the user performs, and definitions of the important terms. A front-desk associate stuck on the word "Waitlisted" should be able to arrive by the screen they are on, by the job they are trying to do, or by the word itself, and land on the same correct answer.

For a part-time associate in the middle of a queue, short and searchable beats complete. Write each topic to be read in under a minute, put the steps first, and test the topic with someone who has not seen the system. That last step is documentation testing, which comes later in the system-testing section.

## Testing: purpose, levels and unit tests

### What testing is for

Testing exists to expose gaps between the behavior a system shows and the behavior it was specified to show. It does not certify that no errors remain, and it cannot: a system that passes every test has only shown that those tests found nothing. That is a useful distinction in practice, because a tester who is trying to find problems designs harder tests than one who is trying to show that everything works. Testing also checks the functional requirements, what the system has to achieve, and the nonfunctional ones, how well it must do so.

Testing object-oriented systems adds difficulties that older systems did not have. Inheritance means a method written once in a superclass is used by subclasses in different contexts: the StaffMember class from the Pulse model is inherited by Instructor and PersonalTrainer, so a method that works for one may misbehave for the other and must be exercised for each. Encapsulation hides an object's data, so tests must work through its public operations and rely on contracts. Polymorphism means the same message can run different code depending on the object that receives it. None of this makes testing impossible, but it is a reason to test at several levels instead of waiting until the end.

### Four levels, one order

The textbook organizes testing in four levels, run in this order: unit, integration, system, acceptance. Each level has several types, each type draws its test plan from a different model, and each has a typical situation where it earns its cost. The next sections walk through them. The pyramid below is a quick way to remember their proportions: many cheap unit tests at the base, a smaller number of broader tests above them, and a few expensive tests with real users at the top. The pyramid is a practitioner's heuristic, not a textbook rule, but it explains a common failure. A team that writes few unit tests and relies on slow, manual system tests finds its defects late, when they are expensive to locate and fix.

{{svg: w14a-test-pyramid.svg | A pyramid of four bands. From the widest band at the bottom to the narrowest at the top: unit, integration, system and acceptance. A label beside each band lists its test types. A note says wider bands hold more, cheaper and faster tests, and narrower bands hold fewer, slower and costlier tests closer to real use | The four testing levels drawn as a pyramid. The shape is a heuristic about how many tests to write at each level, not a rule about how important each level is.}}

{{widget: test-type-finder | Choose what is under test and the question you are asking to find the test type, its plan source and when to use it, or switch to practice and name the level and type for a Pulse Fitness situation}}

### Unit testing: black box and white box

A unit test examines one class or method in isolation. There are two ways to design it.

| Type | What the tester does | Test plan comes from | When to use it |
|---|---|---|---|
| Black-box | Treats the unit as a closed box. Supplies inputs and compares outputs with what the specification promises | CRC (class-responsibility-collaboration) cards, the class diagram and contracts | Normal unit testing |
| White-box | Looks inside at the code and its major elements, and designs tests to run the branches and check the assumptions the author made | Method specifications | When the method is complex |

A black-box test of the Booking logic does not care how the decision is coded. It supplies a class with capacity 20 and 19, 20 and 21 existing bookings, and checks that the new request is Confirmed in the first two cases and Waitlisted in the third. A white-box test is for a method with nested conditions, such as the logic that promotes the next member from the waitlist: the tester reads the code and writes tests so that each branch runs at least once. Looking inside can reveal errors and assumptions that a tester treating the class as a box would never think to probe.

Unit tests are written by the programmers or alongside them, run in seconds, and are repeated after every change. That makes them the cheapest tests to rerun and the base of the pyramid.

## Integration and system testing

### Integration testing: do the parts work together?

Unit tests pass for classes that then fail when combined, because each class is right about itself and wrong about its neighbors. Integration testing checks the combination. The textbook names four types.

| Type | What it tests | Test plan comes from | When to use it |
|---|---|---|---|
| User interface testing | Each interface function, by moving through every menu item and control, top-down or bottom-up | Interface design | Normal integration testing |
| Use case testing | Each use case, run through its main and alternate flows | Use cases | Where the interface matters most; usually paired with interface testing because it does not touch every control |
| Interaction testing | Processes step by step. Start with stubs, add one real class at a time, compare each result with the expected result, then integrate package by package | Class and sequence diagrams | When the system processes data |
| System interface testing | The exchange of data with other systems | Use case diagram | Whenever the system trades data with another system |

For Pulse, the check-in console is a user interface test target: someone clicks through every screen and button. The Check In at Front Desk use case supplies the use case tests, one for the main flow and one for each alternate flow. Interaction testing follows the Book a Class sequence diagram: begin with a stub standing in for the capacity check, replace it with the real ClassSession class, rerun, then add the real Booking class and rerun, so that when something breaks you know which addition did it. System interface testing is the least visible and often the most important, because data passing between systems is usually automated and nobody watches it. The renewal charge sent to the payment gateway needs a test that checks the request, the reply and, just as important, what PBMS does when no reply comes.

### System testing: does the whole system meet the business need?

Once the pieces are integrated, system testing runs the whole system against the original requirements. The textbook lists five types.

| Type | What it tests | Test plan comes from | When to use it |
|---|---|---|---|
| Requirements testing | Whether the business requirements are met, and that changes made after integration testing did not break anything | System design, and the unit and integration tests | Normal system testing |
| Usability testing | How convenient the system is for real users | Interface design and use cases | Where the interface matters most |
| Security testing | Protection against unauthorized access, and recovery from disaster | Infrastructure design | When the system is important |
| Performance testing | Behavior under high load | System proposal and nonfunctional requirements | When the system is important |
| Documentation testing | Whether the help, procedures and tutorials are accurate | The documentation itself | Normal system testing |

Requirements testing includes a habit worth adopting: testers play uninformed users and try improper actions to confirm the system refuses them. This is where the Booking state machine becomes a test design tool.

{{svg: w14a-booking-test-grid.svg | A grid of the seven Booking states against the five events capacityChecked, spotOpened, memberCancels, checkIn and classEnds. Seven cells are shaded because they have a transition; the other twenty-eight cells are marked reject | The 35 pairs of Booking state and event. Seven pairs have a transition, so there are at least eight legal-transition tests, and the other 28 pairs need a test that the event is rejected and the state does not change.}}

The Booking machine has seven states and five events, which gives 35 pairs. Only 7 pairs have a transition, and between them they cover the 8 transitions, because Requested on capacityChecked splits two ways depending on whether seats remain. For the other 28 pairs the right behavior is rejection: the state does not change and an error is reported. An improper-action test can be driven from a table with a row per pair, which is cheap to write and catches problems such as a stale tablet trying to check in a booking that was already Cancelled. The machine also exposes a gap, which a tester should raise instead of fixing silently. The Waitlisted state has no transition on classEnds, so the case materials do not say what becomes of a booking still waitlisted when its class finishes. That is a question for the sponsor, not a rule a tester may invent.

Usability testing is often done by an analyst who knows how users think; a part-time associate who has never seen the console is the best test subject Pulse has. Performance testing needs numbers, and the case packet supplies some: about 160 classes a week across all studios, roughly 180 check-ins per studio on a weekday and 250 on a weekend. A test needs a peak figure the packet does not give, so the team must label its own, such as a surge in the ten minutes before a popular class, as an assumption. Documentation testing means following every step of every procedure and tutorial against the real system, so that a card that says "tap Walk-in" does not point at a button that was renamed.

## Acceptance testing, security and the test plan

### Acceptance testing: alpha and beta

The last level asks whether the people who will live with the system accept it. It has two forms.

| Type | Who tests | Data | Test plan comes from |
|---|---|---|---|
| Alpha testing | Internal users, such as the client's own staff | Test data | The system tests, often repeated by the users themselves |
| Beta testing | Real users in their real work | Real data | No scripted plan; users watch for errors and improvements |

For Pulse, an alpha test is a group of front-desk associates at one studio running the earlier system tests themselves on a copy of the data, so that they see for themselves that the console handles their walk-ins. A beta test puts the system in front of real members and real bookings. Here the case packet's hard constraint bites: no disruption to active bookings during go-live, and members must not lose existing reservations. A beta that moves live bookings into an untested system risks exactly that. So the plan must say how the beta runs, for example with ClassSpot remaining the system of record while a limited group uses PBMS, and the case packet does not say whether a beta counts as the first phase of the phased conversion. That is an open decision for the sponsor and the studio managers, and Week 15 returns to conversion strategies in full.

### Security in testing

Security is designed in, not added once the system is working. Secure by design means that security requirements appear next to the functional ones, and testing then checks them in each level instead of in one late review. Several ideas belong together. Authentication proves who a user is; authorization decides what that user may do; access control is the mechanism that enforces it, commonly by role. Encryption protects data while it travels and while it is stored. And the controls that protect a system come in three kinds.

| Control kind | What it is | Pulse Fitness example |
|---|---|---|
| Administrative | Policies, training and procedures | Associates sign a data-handling policy; a manager reviews who holds which role each quarter |
| Technical | Software and hardware mechanisms | Role-based access, encrypted connections, logging of failed sign-ins, timeouts on shared tablets |
| Physical | Protection of equipment and places | A locked back room for any studio server, tablets that cannot leave the front desk |

Each control suggests a test. Authorization tests sign in as each role, such as member, front-desk associate, instructor and studio manager, and try both what the role may do and what it may not. Input tests try malformed data to see whether the data access logic can be tricked. Recovery tests restore a backup and confirm that the bookings come back. Test data is itself a security question: use invented or masked data in test environments, not real member records. The case packet says PBMS integrates with the existing payment gateway rather than replacing it, which suggests the system should avoid handling raw card numbers at all; treat that as an assumption to confirm with the gateway provider.

### A one-page test plan template

A test plan is the document that says what will be tested, at which levels, on what, by whom and how the team will know it is done. Lecture 14B is the workshop in which you fill one in thoroughly; this template is the outline.

| Section | What to write | Pulse Fitness start |
|---|---|---|
| Scope and objectives | What is in and out of this release | PBMS first release: booking, waitlist, check-in; reporting later |
| Levels and types | Which test types at which level, and the model each draws on | All four levels; use case tests from the use cases; interaction tests from the sequence diagrams |
| Environment and data | Where tests run and what data they use | A test environment with masked or invented members, a payment gateway test service |
| Responsibilities | Who writes, who runs, who signs off | Developers own unit tests; analyst coordinates system tests; managers sign off acceptance |
| Entry and exit criteria | When a cycle may start and when testing may stop | Exit only when no open critical defects; thresholds set by the sponsor |
| Schedule and budget | When and at what cost | Months five to seven; about $25,000 for testing and QA |
| Security tests | Controls and the tests that check them | Role matrix tests, backup restore, failed sign-in logging |
| Risks and reporting | What could derail testing, and how results are reported | Late builds; shared tester time with the front desk during busy hours |

## Pulse Fitness worked example

Consider one rule from the Booking state machine at Pulse Fitness and follow it through every level of testing, with the documentation that supports it. The rule: a Confirmed booking becomes CheckedIn when the associate checks the member in, on the class day and before the class ends. It supports FR-04, the requirement for a real-time, authoritative booking list at the front desk.

| Level and type | The test | Test plan source | Expected result |
|---|---|---|---|
| Unit, black-box | Call the check-in operation on a Confirmed booking one minute before class end, then one minute after, and on a Cancelled booking | Class diagram and contracts | Before end: CheckedIn. After end: refused. Cancelled: refused, state unchanged |
| Unit, white-box | Read the check-in method; write tests so each branch of its conditions on class day, end time and current state runs once | Method specification | Every branch executed; one hidden branch found if the author assumed all bookings are Confirmed |
| Integration, use case | Run Check In at Front Desk: main flow, member with no booking for today, member with a Frozen membership | Use cases | Main flow reaches CheckedIn; each alternate flow ends as the description says |
| Integration, interaction | Starting from stubs, add the real Booking class and then the real Membership class and rerun the check-in sequence | Class and sequence diagrams | Each addition keeps the earlier results |
| System, requirements | An uninformed tester tries check-in on every state; all 28 non-transition pairs are driven from a table | System design and earlier tests | Seven pairs act; the rest are rejected with the state unchanged |
| System, performance | Run a peak-time surge of check-ins against the console | System proposal and the case's check-in volumes | Response stays within the agreed target; the surge size is a labeled assumption |
| System, documentation | Follow the front-desk card "Check in a member" against the real console | Procedures | Every step matches a real screen |
| Acceptance, alpha | Front-desk associates at one studio repeat the system tests on a copy of Pulse data | System tests | Associates accept, or list what blocks them |

Three observations come out of the table. First, the same rule appears eight times, and each appearance catches a different kind of mistake: a wrong comparison at unit level, a missing alternate flow at use case level, an unhandled event at system level, a wrong instruction at documentation level. No level is a substitute for another. Second, the cheap tests at the top of the table, run on every change, mean the expensive tests at the bottom of it find fewer simple defects. Third, the work raised an open question rather than answering it: what should happen to a Waitlisted booking when its class ends is not specified, and a tester should file it as a question for the sponsor. The budget line of about $25,000 and the schedule window of months five to seven apply to the whole table, which is why the team must decide in advance which rows are mandatory and which are done only for high-risk rules.

## Common mistakes

- **Treating a passing test run as proof.** Tests show the presence of defects they find, not the absence of the ones they do not. Design tests to break the system, and report coverage honestly instead of claiming the system is error-free.
- **Writing one manual for everyone.** Mixing reference, procedures and tutorials, or aiming a single document at both programmers and front-desk staff, produces material that nobody can use. Pick the audience and the kind first.
- **Testing only at the end, or only at one level.** A team that skips unit tests and depends on manual system tests finds defects late and cannot tell which change caused them. Use the levels together and keep the cheap, fast tests at the base.
- **Confusing alpha and beta.** Alpha is internal users working on test data and usually repeating earlier tests; beta is real users on real data with no scripted plan. A beta on live bookings without a safeguard can break the case's no-disruption constraint.
- **Adding security and documentation last.** Security added after construction misses design-level flaws, and documentation written after the system is stable misses the questions users ask while it is being built. Plan both from the start, and keep real member data out of test environments.

## Check yourself

{{check
q: A developer reads the waitlist-promotion method and writes tests so that every branch of its conditions runs at least once. Which test is this?
a: Black-box unit testing
a: White-box unit testing | correct
a: Interaction testing
a: Alpha testing
why: Looking inside a single method at its code and branches is white-box unit testing. Black-box testing judges the unit only from outside, against its specification.
}}

{{check
q: Front-desk associates at one Pulse studio repeat the system tests themselves on a copy of the data before signing off. Which type of test is this?
a: Beta testing
a: Performance testing
a: Alpha testing | correct
a: Use case testing
why: Internal users repeating tests on test data is alpha testing. Beta testing uses real users on real data.
}}

{{check
q: A laminated card walks an associate step by step through handling a walk-in at the front desk. What kind of user documentation is it?
a: Reference
a: Procedures | correct
a: Tutorial
a: System documentation
why: A document that guides a user through a business task made of several functions is procedures documentation. Reference explains one function, and a tutorial teaches a major component.
}}

{{check
q: Which description best fits the analyst's role while programmers write the code?
a: Writing all of the code so the design stays consistent
a: Assigning programmers, coordinating their activities and managing their schedule | correct
a: Waiting until the programmers finish and then writing the tests
a: Choosing the programming language without consulting anyone
why: The textbook describes the analyst's job around programming as assigning people, coordinating activities and managing the schedule. Some analysts also write code, but those management tasks are the role.
}}

{{check
q: The Booking state machine has seven states and five events. How many state and event pairs have no transition and therefore need a test that the event is rejected?
a: 7
a: 8
a: 28 | correct
a: 35
why: There are 35 pairs. Seven of them have a transition, so 28 do not, and each of those 28 should be rejected with the state unchanged.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 3 to 4 students.

**Scenario.** Construction of PBMS starts in month five. The steering group wants a short construction and testing plan from your team. You have the case packet, today's notes and the test type finder. Any figure you add must be labeled as an assumption.

**Steps**

1. (0 to 5 minutes) Open the test type finder in practice mode and work through at least eight situations as a team. For each one you miss, write one sentence saying what clue you overlooked.
2. (5 to 10 minutes) Choose a programming language or stack for PBMS on the assumption that Pulse builds custom software. Name three criteria from today's table, tie each to a case-packet fact, and say what would change your answer if Pulse bought a package instead.
3. (10 to 16 minutes) Plan documentation for three groups: front-desk associates, instructors and members. For each, name one document, say whether it is reference, procedures or a tutorial, and describe its topics and navigation controls.
4. (16 to 25 minutes) Draft a one-page test plan using the template. For each of the four levels, list at least two test types with the model each draws on and one Pulse example. State how your beta test avoids disrupting active bookings.
5. (25 to 30 minutes) List one administrative, one technical and one physical security control for PBMS, and write the test that checks each.

**Deliverable:** One page per team containing the language choice with reasons, the documentation plan, the test plan table and the three controls with their tests, submitted at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Test types are placed at the correct level with the correct plan source; documentation kinds are used correctly; the three control kinds are distinguished | 10 |
| Pulse Fitness fit | Choices cite case-packet facts, assumptions are labeled, and the beta respects the no-disruption constraint | 8 |
| Clarity | The plan is readable on one page, each test is specific, and a reader could run it | 7 |

## Summary

Construction builds the software, the documentation and the new procedures, with programming and testing tightly coupled and configuration and change management tracking the evolving system. During programming the analyst assigns programmers, coordinates their activities and manages their schedule. A language is chosen by criteria such as platform, team skills, libraries, maintainability and cost, and cultural differences, described by Hofstede's dimensions, affect distributed teams and documentation alike. System documentation serves programmers and analysts and is mostly a by-product of analysis and design, while user documentation takes three forms, reference, procedures and tutorials, and needs both good topics and good navigation. Testing aims to find differences between what the system does and what it should do. Unit tests are black-box or white-box, integration tests cover interfaces, use cases, interactions and system interfaces, system tests cover requirements, usability, security, performance and documentation, and acceptance tests are alpha or beta. Security is designed in and tested at every level. The Booking state machine yields tests for its 8 transitions and for the 28 pairs that must be rejected.

## What's next

Lecture 14B is a workshop on test planning and defect tracking. You will write a complete test plan for a PBMS release, derive test cases that trace to requirements, choose test inputs with partitions and boundary values, and follow a defect through its lifecycle. Bring the one-page plan from today's activity, because you will extend it instead of starting again. Read the week overview for the discussion prompt and for due dates.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*, the chapter on construction (Chapter 12 in the course reading plan): managing programming, documentation, and the four levels of testing with their test types.
- Hofstede, Hofstede and Minkov, *Cultures and Organizations: Software of the Mind*, third edition (2010): the cultural dimensions used in the discussion of distributed programming teams.
- Myers, Sandler and Badgett, *The Art of Software Testing*, third edition (2011): the view that testing aims to find defects, and techniques that Lecture 14B develops.
- ISO/IEC/IEEE 29119-3, *Software and systems engineering, Software testing, Test documentation*: an outline for test plans to use as a checklist rather than copy.
- Pulse Fitness case packet and the Week 7B Booking state machine (course materials): the company, the schedule window, the testing budget line and the state machine used here. Peak loads and any other figures that are not in the case packet are labeled as assumptions.
