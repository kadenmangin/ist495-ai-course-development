---
week: 4
lecture: b
title: Requirements determination
status: deck-based
minutes: 60
objectives: CO-3
---

## Overview

Requirements determination is the work of finding out what a new system must do and how well it must do it, then writing that down so everyone can build, test and judge the system against it. A requirement is a statement about the system, and it answers a "what" question rather than a "how" question. Requirements come in two broad kinds: functional requirements describe things the system does or holds, and non-functional requirements describe qualities such as speed, security and ease of use. Analysts gather them with five core techniques (interviews, Joint Application Development (JAD) sessions, questionnaires, document analysis and observation), and each technique sees the problem from a different angle with its own blind spots. Storyboarding and prototyping help stakeholders react to something concrete, and artificial intelligence (AI) tools can speed up the paperwork if you verify every output. This lecture follows the Pulse Fitness Booking and Membership System (PBMS) project from raw complaints to testable requirement statements. It also prepares you for Assignment 2, the Requirements Determination Plan and Findings, which is due at the start of Week 5.

## Why it matters

A systems analyst is hired to turn vague organizational pain into something a team can build. At Pulse Fitness nobody walks in and says "we need a waitlist state machine"; they say "booking is a mess" or "I shout names across the lobby." The quality of what the analyst writes down in the next few weeks decides whether the design, the code and the tests aim at the right target. A missed requirement found late is expensive because models, screens and data structures already depend on the wrong assumption. Choosing the wrong technique is just as costly: ask only the studio managers and you will design for the people who watch the problem instead of the people who live inside it. The same skills carry into every later assignment, because use cases, class models and test plans all start from the requirement list you build now.

## Learning objectives

- Classify a requirement statement as functional, non-functional or mixed, and rewrite a vague statement into a testable one. (CO-3)
- Plan and run each of the five gathering techniques, including the habits that protect against its typical bias. (CO-3)
- Compare the techniques on depth, breadth, integration of information, user involvement and cost, and justify a sequence for a given project. (CO-3)
- Explain when storyboarding, prototyping and AI assistance help requirements work, and what cautions apply to each. (CO-3)
- Derive business, functional and non-functional requirements from a raw stakeholder quote and trace each back to its source. (CO-3)

## Key terms

- **Requirement**: A statement of what a system must do or what quality it must have, written so it can be checked.
- **Requirements determination**: The process of gathering, analyzing and documenting what stakeholders need from a new system.
- **Business requirement**: A statement of why the organization needs something, written in business terms and independent of any system feature.
- **Functional requirement**: A requirement for a process the system performs or information it must contain.
- **Non-functional requirement**: A requirement for a behavioral property or quality of the system, such as performance, security, usability or reliability.
- **Joint Application Development (JAD)**: A structured, facilitated working session that brings many stakeholders and analysts together to define requirements.
- **Closed, open and probing questions**: Questions that ask for a specific fact, invite a broad answer, or dig deeper into an earlier answer.
- **As-is system**: The current way work is done, with its tools, forms and workarounds, as opposed to the to-be system that will replace it.
- **Hawthorne effect**: The tendency of people to change their behavior because they know they are being observed.
- **Future enhancements list**: A parking lot for valid needs that fall outside the current project scope.
- **Traceability**: The ability to follow a requirement back to its source and forward to the models, code and tests that satisfy it.

## What a requirement is and the two kinds

A requirement is a statement about the system that you could, in principle, check. "The system lets a member cancel a booking" can be checked by trying it. "Members love the app" cannot. Requirements determination is the work of gathering, analyzing and documenting these statements from the people who will use, pay for, run and be affected by the system. Its purpose is to turn the high-level business need that justified the project (the system request and the charter you wrote for Assignment 1) into detailed statements precise enough to feed models, screens and code.

Notice what a requirement is not. It is not a design. "A dropdown lists the waitlisted members" is a screen decision; "the front desk can see who is on the waitlist for a class" is the need behind it. Keeping to the "what" leaves the design team free to find a good "how."

### Functional requirements

A **functional requirement** describes something the system does or something it must hold. It names an action, a calculation, a rule, an output or a piece of information. The usual test is whether you could demonstrate it by walking someone through the system. Pulse Fitness examples:

- A member can join the waitlist when a class is full.
- When a Confirmed booking is cancelled, the system promotes the first Waitlisted member and notifies them.
- An equipment coordinator can record that a treadmill is out of service and add a note about the fault.
- A studio manager can produce a report of class fill rates across all four studios.

### Non-functional requirements

A **non-functional requirement** describes how well the system must do its work or under what conditions. Textbooks group them into families, and the groups give you a checklist of questions to ask stakeholders:

| Family | What it asks | Pulse Fitness example (illustrative targets) |
|---|---|---|
| Performance | How fast, how many at once? | Check-in takes 5 seconds or less for 95 percent of members at peak. |
| Usability and accessibility | How easy, for whom? | A new front-desk associate completes check-in unaided after 30 minutes of training. Booking screens meet WCAG 2.1 level AA, the Web Content Accessibility Guidelines. |
| Reliability and availability | How dependable? | Booking is available 99.9 percent of studio opening hours. |
| Security | Who may see or do what, and how is data protected? | Card numbers are encrypted in storage and in transit. |
| Scalability and maintainability | Can it grow and be changed cheaply? | Northside, the fifth studio, can be added without redesigning the data model. |
| Constraints and environment | What must it fit into? | PBMS integrates with the existing payment gateway instead of replacing it. |

The numbers above are starting points chosen for teaching; in a real project you would agree each number with the stakeholders who will live with it. Case packet facts (four studios, a fifth planned, the existing payment gateway) are real parts of the Pulse Fitness case.

### Three levels, not two

Assignment 2 asks for business, functional and non-functional requirements, so keep the three levels straight. A **business requirement** states why: "Members should start classes on time." A functional requirement states what the system does to serve that goal. A non-functional requirement states the quality that makes the function acceptable. One complaint can produce all three, as the figure shows.

{{svg: w04b-quote-to-requirements.svg | A quote from a front-desk associate on the left with arrows to three boxes: a business requirement about queues at peak, a functional requirement to find and check in a member by typing the first letters of a name, and a non-functional requirement of five seconds or less for ninety-five percent of members at peak | One raw quote can yield a business requirement (why), a functional requirement (what) and a non-functional requirement (how well), each traceable to the same source.}}

### Practice sorting

Sorting is easier than it sounds until a sentence hides two requirements. Try the sorter, and watch for the "mixed" statements.

{{widget: requirement-sorter | Classify fifteen Pulse Fitness statements as functional, non-functional or mixed; each answer shows the reasoning and, for vague or mixed statements, a better wording.}}

## Requirement quality

Gathering statements is not enough; each one has to be good enough to design and test against. Standards for requirements engineering, such as ISO/IEC/IEEE 29148, describe the same set of qualities in slightly different words. A practical version for this course:

- **Necessary**: someone with authority needs it, and dropping it would leave a real gap.
- **Unambiguous**: two readers cannot reasonably understand it differently.
- **Singular**: one statement carries one requirement, so it can be accepted, rejected, tested and traced on its own.
- **Verifiable**: you can describe a test, a measurement or a demonstration that would show it is met.
- **Feasible**: it can be built within the budget, the schedule and the technology available.
- **Free of design**: it states the need, not the screen layout or the database table.
- **Traceable**: it has an identifier and a known source.

Vague words are the most common quality failure. Compare:

| Weak statement | Problem | Stronger version |
|---|---|---|
| The system should be fast. | No measure; "fast" is a feeling. | Class search results appear within 2 seconds for 95 percent of searches during peak hours. |
| The system handles waitlists. | Verb is too broad to test. | When a Confirmed booking is cancelled and the class has Waitlisted bookings, the system moves the first Waitlisted booking to Confirmed and notifies the member. |
| The front desk can check members in quickly and the screen is easy to read. | Two requirements, one vague. | FR: the front desk can check in a member from the class roster. NFR: roster text is legible at arm's length on the front-desk tablet. |
| Use a dropdown to choose the class. | A design decision posing as a need. | A member can select a class session to book. |

Two habits make this practical. First, write every non-functional requirement with a number and a condition, because "how well" can only be checked against a measure. Second, give each statement an identifier, a priority, and a source, so later work can point back to it. A minimal requirements table looks like this:

| ID | Statement | Type | Priority | Source |
|---|---|---|---|---|
| FR-03 | The system promotes the first Waitlisted member when a spot opens and notifies them. | Functional | High | Case packet |
| NFR-01 | Check-in takes 5 seconds or less for 95 percent of members at peak. | Non-functional | High | Q1, front-desk interview |

Use "shall" for statements that are mandatory, and keep the same verb throughout a document so readers can tell requirements from commentary.

## Best practices while gathering

### Collect now, classify later

Know the difference between the two kinds, but do not make stakeholders wrestle with it. If you stop a studio manager mid-sentence to ask "is that functional or non-functional?", you interrupt the flow of ideas, and the manager has no reason to care about the answer. Write the statement in their words, keep the source, and sort it afterward in your own notes. The sorter above is the later step; it is for you, not for them. The same logic lets you split mixed statements after the meeting rather than during it.

### Control scope, and keep a future enhancements list

Requirements gathering continues through the analysis phase, because answers raise new questions. That openness has a danger: every conversation can add wishes, and a project with a fixed budget and a fixed date cannot absorb them all. The antidote is the scope in your charter. For Pulse Fitness the case packet already lists what is out of scope: rebuilding payment processing, a public marketing website, a loyalty or rewards program, support for multiple owners and nutrition tracking.

When a member says "I'd love points for attending classes," the right response is not "no" and not "yes." It is: record it, note who asked, and place it on a **future enhancements list**. A need that is valid but outside the current scope should be visible, dated and revisited at the next planning point. Everyone who raised an idea can see it was heard, and the project boundary holds.

## Interviews

An interview is the most familiar technique: ask a stakeholder questions and listen. It is flexible, produces depth, and lets you follow surprises. It also costs real hours, because you must schedule people, talk with them one at a time, and write the notes up. The process has five steps.

1. **Select the people and build a schedule.** Cover the hierarchy, not just the top. At Pulse Fitness that means front-desk associates, instructors, personal trainers, equipment coordinators and studio managers, plus the sponsor. Managers see the problem from a distance; associates fight with it every shift.
2. **Design the questions.** Decide the goals of this particular interview and choose the mix of question types below.
3. **Prepare.** Decide how structured the session will be. An unstructured interview has goals but few set questions and suits early exploration. A structured interview follows a prepared list in a logical order and suits comparison across many people. Read the documents first, so you do not waste an hour asking what a form already says. Prepare the person too: tell them the purpose and how long it will take.
4. **Conduct.** Explain why you are there, listen more than you speak, and take notes (or record with permission). Choose an order, top-down or bottom-up, as described below.
5. **Follow up.** Write up your notes while memory is fresh, send a short summary back, and ask the interviewee to correct anything you misunderstood. Corrections at this stage cost minutes; the same corrections after design cost weeks.

### Three kinds of question

| Kind | What it does | Pulse Fitness example | Watch out for |
|---|---|---|---|
| Closed | Asks for a specific fact or a choice. | How many classes at Uptown fill up in a typical week? | Gives exact answers but nothing beyond what you thought to ask. |
| Open | Invites a broad answer in the person's words. | What parts of your shift take longer than they should? | Answers wander; you have to steer without leading. |
| Probing | Follows up on what was just said. | Can you give me an example? What happens next? | Needs a listener who is paying attention rather than reading the next question. |

A good interview mixes all three: open questions to discover, closed questions to pin down numbers, and probing questions to reach the reason beneath an offhand remark. Avoid leading questions such as "Wouldn't a waitlist fix this?"; they teach the person what you want to hear.

### Top-down and bottom-up

In a **top-down** interview you begin with broad, general questions and narrow to specifics. In a **bottom-up** interview you begin with specific, concrete questions and work toward the bigger picture. Top-down suits a person who has a clear view of goals and wants to talk about them; bottom-up suits someone who is nervous or who lives in the details, such as a front-desk associate who would rather describe yesterday's rush than discuss strategy. Many interviews start one way and switch.

{{svg: w04b-interview-levels.svg | Three stacked boxes from very general to very specific with Pulse Fitness questions, a downward arrow labeled top-down on the left and an upward arrow labeled bottom-up on the right | The same topic asked at three levels. Top-down moves from the general question to the specific one; bottom-up moves the other way.}}

The loudest-voice trap applies here. If you only interview people who are easy to schedule or high in the organization, your requirements will reflect their view. Plan the interview list deliberately.

## JAD sessions and questionnaires

### Joint Application Development

**Joint Application Development** (JAD) replaces a string of separate interviews with one structured, facilitated meeting where analysts and stakeholders work on requirements together. The strength is integration: when the instructor who wants flexible booking rules hears the front-desk lead explain what flexibility costs at the desk, the conflict is surfaced and negotiated in the room, and the whole group hears the same debate.

The elements that make a JAD session work:

- **A trained facilitator** who stays neutral, keeps to the agenda, draws out quiet participants and stops one voice from dominating. This is the hardest skill in the technique.
- **About 10 to 20 users**, chosen to represent the roles that matter. Fewer and you miss perspectives; many more and nobody gets to speak.
- **One or two scribes** who record decisions and open issues so the facilitator can concentrate on the conversation.
- **Ground rules** agreed at the start: stay on the agenda, one conversation at a time, criticize ideas rather than people, decisions are recorded, open issues are parked.
- **Careful planning**: a clear purpose, a published agenda, advance reading, and participants who bring the documents or manuals they actually use.
- **Remote options.** If people cannot meet in one place, video-based sessions work, but the facilitator must work harder to manage turn-taking and to keep documents visible.

At Pulse Fitness, a JAD session might include two front-desk associates, two instructors, a personal trainer, an equipment coordinator, two studio managers and the corporate operations lead, with the analyst as facilitator or with an outside facilitator and the analyst as a scribe. It is expensive in people-hours, so it earns its place when there are real conflicts to resolve.

### Questionnaires

A **questionnaire** is a written set of questions given to many people. It can be paper or electronic. Its strengths are reach and cost per respondent: you can ask all roughly 20 front-desk associates, or a sample of the roughly 9,000 members, at the same time. It suits situations where you need both facts and opinions from a large group, and it is often the only practical option when the users are outside the organization, as members are.

Its weaknesses are shallowness and no chance to probe. Respondents interpret questions their own way and you cannot ask them what they meant. A questionnaire also cannot surface what nobody thought to put on it. Good practice:

- Write mostly closed questions (multiple choice, rating scales, rankings) so answers can be tallied, and add one or two open comment boxes.
- Keep it short and ask one thing per question.
- Pilot it with a few people before sending; ambiguity is easy to see from outside.
- Plan who you will send it to and how you will follow up. Watch for **self-selection**: if only the most annoyed members reply, the results overstate the pain.

## Document analysis and observation

### Document analysis

**Document analysis** studies the artifacts of the current system to learn how work is really done today, the as-is system. Technical documents (if any exist) and user documents both help: forms, reports, internal messages, policy manuals, and logs. At Pulse Fitness the candidates are the ClassSpot configuration and exports, FitBill's report templates, the paper equipment binder and spreadsheet, the complaint log, and any written policies for cancellations.

What to look for:

- **Fields people added.** A hand-written note in a margin, a sticky note stuck to a form, or an extra column in the equipment spreadsheet shows a need the official system never served.
- **Fields nobody uses.** A box that is always blank may reflect a requirement that no longer exists.
- **Rules in writing.** A cancellation policy may say members can cancel up to two hours before class; check whether that is what the front desk really does.
- **Data you will need to migrate.** The documents reveal what information exists and how clean it is.

Document analysis needs no one's time and no special training, so it is a good first step. Its limit is that documents record the designed process, not the lived one. They tell you what, not why, and they can be out of date.

### Observation

**Observation** means watching people do the work, either from the side or by shadowing them for part of a shift. People forget parts of their routine, describe the official version, or do things so automatically they never mention them. Observation catches the gap between what people say and what they do, and it is a useful check on information from interviews and questionnaires. Watching a Saturday-morning rush at one studio would likely show a workaround, a shouted head count or a sticky note, that nobody would think to describe.

Observation has its own cautions:

- **The Hawthorne effect.** People who know they are being watched often change their behavior, usually by working more carefully or following the official procedure. The name comes from productivity studies at the Hawthorne Works, a Western Electric factory, in the early twentieth century; how those studies should be interpreted is debated, but the practical lesson is sound. Reduce the effect by explaining your purpose, staying in the background, observing for long enough that people relax, and not interrupting or correcting.
- **Periodic activity.** A single shift misses what happens weekly, monthly or seasonally. Month-end billing runs, the January membership surge and the quarterly equipment inspection do not appear on a random Tuesday. Ask what happens at other times, and schedule observation to catch the rare but important events.
- **Limited breadth.** You can only be in one place at a time, so a day at one studio does not tell you how Eastgate differs.

## Comparing techniques and building a plan

No technique does everything. To compare them, ask five questions about how each works:

- **Depth**: How much detail and reasoning does it give about each topic?
- **Breadth**: How many people or how much of the organization does it reach?
- **Integration of information**: Does it bring different views together and resolve conflicts, or leave you to reconcile separate pieces afterward?
- **User involvement**: How much do users take part in shaping the requirements rather than being asked or watched?
- **Cost**: How much analyst and stakeholder time and money does it consume?

The heatmap shows a reasoned rating for each. These are relative and typical; how you run a technique shifts them, and you should be able to defend any rating by explaining why it follows from how the technique works.

{{svg: w04b-technique-heatmap.svg | A grid of five techniques against depth, breadth, integration, user involvement and cost, each cell labeled low, medium or high and shaded by amount. Interviews and JAD are high on depth; questionnaires and document analysis are high on breadth; JAD is high on integration and user involvement. | Technique comparison. Darker cells mean more of the quantity (for cost, more expensive).}}

Reasoning behind the cells:

- **Interviews** are deep because you can probe, but narrow because each takes an hour of one person's time. Notes from separate interviews are not reconciled until you do it yourself, so integration is low. User involvement is medium: people answer your questions but do not shape the agenda. Cost is medium because of analyst hours.
- **JAD** is deep and involves users heavily because they work on requirements themselves. It is the best at integration because disagreements surface live. Breadth is medium: more people than an interview, but only the 10 to 20 who attend. Cost is medium: many people-hours at once and a facilitator, offset by replacing many separate interviews.
- **Questionnaires** have the widest reach for the lowest cost per respondent, but depth is low and users are only answering, not collaborating.
- **Document analysis** covers the whole formal process, often years of history across all studios, at low cost. It is shallow about people's reasons and involves no users.
- **Observation** gives fairly rich insight into actual behavior, though only about what happens to occur in the observed window. Breadth is low and, for analyst time spent waiting, cost is medium.

Where information comes from also differs. Document analysis and observation describe the as-is system. Interviews, JAD and questionnaires can also ask about problems and improvements, and interviews and JAD can explore the to-be system.

### Combine, and put them in order

A plan combines techniques so that the strengths of one cover the weaknesses of another, and the order matters because early steps make later ones cheaper. A defensible sequence for Pulse Fitness, which is the kind of reasoning Assignment 2 Part A2 asks for:

{{svg: w04b-pulse-sequence.svg | A five-step vertical chain: document analysis, interviews, JAD session, questionnaire, observation, each with a one-line reason | A suggested order for PBMS, with a reason for each position.}}

1. **Document analysis first**: it costs the least, needs no one's calendar, and gives you the vocabulary and questions for the interviews.
2. **Interviews next**: depth by role, across the hierarchy.
3. **JAD**: bring the conflicts to one room (instructor flexibility versus front-desk speed).
4. **Questionnaire**: test how widespread each need is among members and staff.
5. **Observation**: confirm what you believe against real behavior at a peak shift.

There are good arguments for other orders. You might observe earlier if you suspect the documents are far from reality, or run the questionnaire first to decide where interviews should dig. What matters is that the order is reasoned, mentions cost, speed, depth or breadth, and says what each step feeds into the next.

The right plan also depends on who the users are. For a system customers use from outside the organization, as members do, a questionnaire or a prototype test with real members matters more, because you cannot put 9,000 customers in a JAD room.

Every technique also carries a specific bias risk, which you must name in Assignment 2 Part A1: loudest-voice or hierarchy bias for interviews, facilitator dependency and dominance for JAD, self-selection for questionnaires, designed-versus-actual behavior for document analysis, and the Hawthorne effect and periodic activity for observation.

## Storyboarding, prototyping and AI-assisted requirements work

### Storyboarding

A **storyboard** is a short sequence of sketches or screens that shows a user moving through a task, like a comic strip. It makes a requirement visible before any code exists. A Pulse Fitness storyboard might show a member opening the app, finding a full cycling class, tapping to join the waitlist, receiving a notification when a spot opens, and confirming. Showing it to a few members and instructors reveals missing steps quickly, for example "I would want to see my place in line." It is cheap and fast, but it shows only the path you drew.

### Prototyping

A **prototype** is an early, partial version of the system, from paper sketches and wireframes to a clickable mock-up. People who cannot describe what they want can usually tell you what is wrong with something in front of them. A paper prototype of the front-desk check-in screen, tried by two associates during a quiet hour, can expose layout and wording problems that an interview would never find. Lecture 4A covered prototyping as a development methodology; here the point is narrower: a prototype is an elicitation tool.

Cautions: a polished prototype makes stakeholders believe the system is nearly finished; people react to colors and fonts rather than function; and each reaction can sneak a new feature past your scope. Use the lowest fidelity that answers the question, say clearly what the prototype does not cover, and record every request on the requirements list or the future enhancements list.

### AI-assisted requirements work

Generative AI tools can help with several gathering techniques, particularly where there is a lot of text. Uses worth knowing:

- **Summarize** a meeting or interview transcript.
- **Extract** the questions that were asked, the questions still open, and action items.
- **Organize** findings into tables, for example a candidate requirements table with columns for statement, type, priority and source.
- **Support traceability** by linking each draft requirement to the passage that produced it.
- **Draft documents**, such as a first version of a requirements definition or an interview guide.

The same tools create new risks, and you remain accountable for the result:

- **Verify.** An AI summary can drop a qualification, smooth a disagreement into false consensus, or invent a requirement nobody stated. Imagine an assistant summarizing a front-desk interview and adding "the system shall support wallet-pass check-in" when the associate never mentioned it. Treat each AI-drafted requirement as unconfirmed until you can point to the source passage. If you cannot, delete it.
- **Protect privacy.** Transcripts contain names, opinions and sometimes member information. Use only tools your organization or course approves, remove or mask identifying detail where you can, and get consent before recording or uploading someone's words.
- **Beware of hallucinated detail.** Numbers, standards and technical claims in AI output need checking against real sources, especially performance targets.
- **Disclose.** Assignment 2 requires an AI-use note describing what you used and how you checked it.

AI speeds up the clerical work of requirements. It does not replace talking to stakeholders, watching real work, or the judgment about what matters.

## Pulse Fitness worked example

Here is one pass through the workflow for Pulse Fitness, from a raw observation to traceable requirements and a technique choice. Suppose the analyst shadows a front-desk associate at Uptown on a Saturday morning (observation) and then follows up in an interview. The associate says: "When the rush hits I call names across the lobby, because the tablet takes forever to find anyone." The analyst also reads the ClassSpot export (document analysis) and notices a free-text "notes" field where associates have typed phone numbers, a workaround for a missing field.

**Step 1: capture.** Record the quote verbatim as Q1 with its source (front-desk associate, Uptown, observation plus interview) and date. Do not classify it yet.

**Step 2: derive and classify.**

| ID | Statement | Level | Priority | Source |
|---|---|---|---|---|
| BR-1 | Members start classes on time, so check-in must not create a queue at peak. | Business | High | Q1 |
| FR-12 | An associate can find a member's booking by typing the first letters of the member's name and check the member in. | Functional | High | Q1 |
| NFR-04 | From search to confirmation, check-in takes 5 seconds or less for 95 percent of members at peak (illustrative target). | Non-functional | High | Q1, case packet check-in volumes |
| FR-13 | The system stores a member's phone number as its own field. | Functional | Moderate | ClassSpot notes field |
| FE-01 | A member earns points for attending classes. | Future enhancement | Low | Member comment; outside scope |

**Step 3: check quality.** FR-12 is singular and verifiable. NFR-04 has a measure, a percentage and a condition. The original quote said "forever", which is feeling, so the number is a proposal to confirm with the studio managers; mark it as provisional.

**Step 4: pick the next technique.** A single associate's view at a single studio is thin. A short questionnaire to all front-desk staff would test whether slow lookup is common (breadth), and a JAD session with associates and instructors would settle what information the roster should show first (integration). The plan feeds back: the numbers and wording from this step become questions in the next.

Notice what happened. One complaint produced three levels of requirement, a data requirement came from a document workaround, a nice idea went to the future list without derailing scope, and every row can be traced to a source. That decomposition is the skill Assignment 2 grades.

## Common mistakes

- Writing non-functional requirements with vague quality words ("fast", "easy", "secure") and no measure. If you cannot imagine the test, you have not written a requirement.
- Stopping stakeholders to classify what they say, or arguing over labels, instead of collecting first and sorting later.
- Putting a design decision into a requirement ("use a dropdown") or packing two requirements into one sentence, which makes testing and tracing ambiguous.
- Relying on one technique or one level of the organization, for instance only interviewing managers, which hides how work is actually done and gives you the loudest voice instead of the whole picture.
- Pasting AI-generated requirements into a document without checking each against a source, or uploading transcripts that identify people to an unapproved tool.

## Check yourself

{{check
q: Which Pulse Fitness statement is a non-functional requirement?
a: A member can join the waitlist when a class is full
a: The system sends a confirmation message when a booking is Confirmed
a: Check-in takes 5 seconds or less for 95 percent of members at peak | correct
a: An equipment coordinator can record that a treadmill is out of service
why: A measurable response-time target says how well check-in must perform. The other statements describe things the system does.
}}

{{check
q: A studio manager says, "The booking page must let members book a class and respond quickly." What is the best response from the analyst?
a: Ask the manager to decide whether it is functional or non-functional before continuing
a: Record it in the manager's words, then later split it into a booking function and a response-time requirement with a number | correct
a: Discard it because it contains the word "quickly"
a: Copy it into the requirements table as one functional requirement
why: Collect now and classify later. The statement hides two requirements, and splitting them after the meeting keeps each testable and traceable without interrupting the stakeholder.
}}

{{check
q: Instructors and front-desk staff disagree about how flexible booking rules should be. Which technique is best at resolving this directly?
a: Questionnaire sent to all staff
a: Document analysis of the ClassSpot export
a: Observation of one Saturday shift
a: A JAD session with both groups in the room and a neutral facilitator | correct
why: JAD scores highest on integration of information because conflicting views are raised and negotiated live. A questionnaire or document review cannot resolve a disagreement, and observation only shows current behavior.
}}

{{check
q: An analyst watches a front-desk associate for ten minutes, and the associate follows every step of the official procedure perfectly. What is the most likely explanation to consider first?
a: The Hawthorne effect, because the associate knows they are being watched | correct
a: The official procedure is already ideal
a: Document analysis would have shown the same behavior
a: Periodic activity, because the associate works every day
why: People often change their behavior when observed, typically by being more careful. Extend the observation, stay unobtrusive and compare it with interviews and documents.
}}

## In-class activity

**Duration:** 30 minutes. **Team size:** 4 students, each taking one Pulse Fitness stakeholder role: front-desk associate, instructor, member, equipment coordinator.

**Scenario.** PBMS is in its requirements phase. Your team must produce a first requirements table and a technique plan from the four stakeholder perspectives.

**Steps**

1. (0 to 5 minutes) Assign roles. Each person rereads the stakeholder row for their role in the case packet and jots two pain points in that person's voice.
2. (5 to 15 minutes) Each person writes two functional and two non-functional requirements for their role, giving every statement an ID, a priority (High, Moderate or Low) and a source ("Requested by"). Non-functional statements need a number and a condition.
3. (15 to 20 minutes) Swap tables clockwise. Check each statement against the quality list: singular, verifiable, free of design, necessary. Fix or flag any that fail, and move one out-of-scope wish onto a future enhancements list.
4. (20 to 27 minutes) As a team, choose a sequence of at least three of the five techniques to firm up these requirements. Write one sentence of reasoning per step referencing depth, breadth, integration, involvement or cost, and one named bias risk.
5. (27 to 30 minutes) Pick your best functional and non-functional requirement to share with the class.

**Deliverable:** One team table with 16 requirement rows (columns: ID, requirement, priority, requested by) plus a short technique strategy of three or more steps with reasons, submitted at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Statements are correctly typed, singular and testable; non-functional statements carry numbers and conditions. | 10 |
| Pulse Fitness fit | Requirements come from the case packet roles and facts, and out-of-scope items go to the future list. | 8 |
| Clarity | IDs, priorities and sources are complete; the technique plan has a reasoned order and names at least one bias risk. | 7 |

## Summary

Requirements determination turns organizational pain into statements a team can design, build and test. Functional requirements describe what the system does or holds; non-functional requirements describe how well and under what conditions; business requirements explain why. Good statements are singular, verifiable, free of design and traceable, and non-functional ones carry numbers. While gathering, collect first and classify later, and protect the project with a scope and a future enhancements list. Interviews give depth, JAD gives integration, questionnaires give breadth, document analysis shows the as-is system cheaply, and observation reveals what people actually do, subject to the Hawthorne effect and periodic activity. Plans combine techniques in a reasoned order. Storyboards and prototypes let people react to something concrete, and AI can speed up summaries and tables when every output is verified, privacy is protected and use is disclosed.

## What's next

Lecture 5A, Requirements follow-through, takes the raw findings from this week into a requirements definition document and develops traceability and the difference between the as-is and to-be systems. Before then, complete Assignment 2, due at the start of Week 5: the plan for the five techniques, five simulated quotes with derived requirements, and a table with at least ten functional requirements and three testable non-functional ones.

## Sources & further reading

- Dennis, Wixom and Tegarden, *Systems Analysis and Design: An Object-Oriented Approach with UML* (DWT): the chapter on requirements determination, for the techniques, the interview and JAD process, and the technique comparison.
- ISO/IEC/IEEE 29148, *Systems and software engineering: Life cycle processes: Requirements engineering*: the characteristics of well-formed requirements and the vocabulary used in industry.
- World Wide Web Consortium, *Web Content Accessibility Guidelines (WCAG) 2.1*: the published accessibility standard used as an example of a testable non-functional target.
- Pulse Fitness Case Packet v1.0 and Assignment 2 (Requirements Determination Plan and Findings): the facts and tasks used throughout this lecture.
