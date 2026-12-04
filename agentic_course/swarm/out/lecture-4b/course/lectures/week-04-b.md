---
week: 4
lecture: b
title: Requirements determination
status: deck-based
minutes: 60
objectives: CO-3, CO-1
---

## Overview

Requirements determination is the work of finding out what a new system must do and how well it must do it, then writing that down so that everyone can check it. It sits between a sponsor's high-level business need and the detailed models you will draw in the weeks ahead. This lecture separates functional requirements, which describe behavior, from non-functional requirements, which describe quality, and shows what makes a single requirement good or bad. You then meet the five classic gathering techniques (interviews, Joint Application Development, questionnaires, document analysis and observation) and compare them on depth, breadth, integration, user involvement and cost. Storyboarding, prototyping and AI-assisted work round out the toolkit. Pulse Fitness and its Booking and Membership System project supply every example. By the end you should be able to plan a mix of techniques for a real project and defend the order.

## Why it matters

Nothing a team builds can be better than the requirements it was given. If a requirement is missing, the system lacks a feature. If it is vague, two people build two different things. If it is wrong, the team builds the wrong thing very well, and the cost shows up at the end, when change is most expensive. A systems analyst is the person who turns scattered complaints, habits and assumptions into statements a team can build and a tester can check. Practitioners and textbooks alike place requirements problems among the leading causes of project trouble, although you should be careful about repeating any single percentage unless you can name the study behind it. The techniques in this lecture are how an analyst earns trustworthy information. They are also what your Assignment 2 plan and findings will ask you to apply.

## Learning objectives

- Classify a requirement statement as functional, non-functional or too vague to classify, and rewrite a vague statement so a tester could check it. (CO-3)
- Apply quality checks (singular, unambiguous, testable, necessary, prioritized, identified) to a requirement and repair the ones that fail. (CO-3)
- Describe how interviews, Joint Application Development, questionnaires, document analysis and observation work, including one typical risk of each. (CO-3)
- Compare the five techniques on depth, breadth, integration, user involvement and cost, and justify a sequence of techniques for a given project. (CO-3)
- Explain how a plan-driven and an adaptive methodology change when requirements work happens, and where storyboards, prototypes and AI tools fit. (CO-1)

## Key terms

- **Requirements determination**: The work of gathering, analyzing and documenting what stakeholders need from a new system so that it can be modeled, built and tested.
- **Functional requirement**: A statement of something the system must do or information it must hold, such as placing a member on a waitlist.
- **Non-functional requirement**: A statement of how well, how fast, how safely or under what conditions the system must work, written with a measure where possible.
- **Testable requirement**: A requirement written so that a tester can say pass or fail without arguing about what it means.
- **Future enhancements list**: A recorded list of good ideas that meet a real need but fall outside the current scope.
- **Interview**: A conversation in which an analyst questions a stakeholder, either from a planned (structured) list or in an open (unstructured) style.
- **Probing question**: A follow-up that digs into an answer, such as asking for an example or the reason behind it.
- **Joint Application Development (JAD)**: A facilitated, structured working session in which users and analysts gather and decide requirements together.
- **Questionnaire**: A set of written questions, on paper or online, used to collect information from many people.
- **Document analysis**: Studying existing forms, reports, logs and manuals to learn what the current system captures and how work is really recorded.
- **Observation**: Watching people do their work in place to see what they actually do rather than what they say they do.
- **Storyboard**: A sequence of sketches or panels showing how a user moves through a task, used to get feedback before anything is built.

## What requirements determination is

A **requirement** is a statement about what the system must do or what qualities it must have. Requirements determination is the activity that produces those statements: you gather information, analyze it, and document the result in a form others can review. Notice the verbs. It is not only collecting, because raw information is full of contradictions and wishes. It is not only writing, because a document nobody agreed to has no authority.

### From business need to detailed requirement

Recall from Lecture 3A that a project begins with a system request, which names the business need in broad terms. For the Pulse Booking and Membership System (PBMS), those broad needs were membership management, class booking with real waitlists, front-desk check-in, equipment tracking and cross-studio reporting. Requirements determination converts each broad need into detailed statements that the rest of the project can use. A modeler needs them to draw use cases and classes. A designer needs them to choose an architecture. A tester needs them to know what to check. The same statement serves all three.

### Questions of "what", not "how"

Requirements answer "what" questions: what must happen, what must be stored, what standard must be met. They try to stay out of "how". "A member can see her place in the waitlist" is a requirement. "Show the place in a green badge in the top right corner" is a design decision that has sneaked in. The distinction is not absolute, because some constraints are real (the payment gateway must be used), but the habit protects you. When requirements carry hidden design choices, the designers lose room to find better solutions.

### What good requirements work gives the project

Done well, requirements determination does four jobs. It defines the **scope**, so the team knows what is in and what is out. It supports **prioritization**, because each item can be ranked against the others and against the fixed ClassSpot deadline. It supplies the information that later workflows depend on, from modeling to testing. And it improves quality and lowers risk, because mistakes found on paper cost far less than mistakes found in a finished system. Stakeholders are the source of every requirement, so the work is always about people: the associate at the desk, the instructor with regulars, the coordinator with the paper binder, and the member who has no formal power and cancels if the experience gets worse.

## Functional and non-functional requirements

Requirements come in two broad kinds, and learning to tell them apart is the first skill of this lecture.

A **functional requirement** (FR) describes something the system does or something it must hold. It has a verb a user could point to: book, cancel, check in, log, report, show. A **non-functional requirement** (NFR) describes a quality of how the system behaves: how fast, how reliable, how secure, how usable, how well it grows, how easily it can be changed. You rarely point to an NFR on a screen. You notice it when it is missing.

| Kind | Question it answers | Pulse Fitness example |
|---|---|---|
| Functional | What must the system do or know? | A member can cancel a booking before the class starts. |
| Functional | What must the system do or know? | The system shows whether a booking is Confirmed or Waitlisted. |
| Non-functional (performance) | How fast or how much? | Check-in takes 5 seconds or less for 95 percent of members at peak (illustrative target). |
| Non-functional (security) | How safe? | Member contact details are encrypted wherever they are stored. |
| Non-functional (scalability) | How well does it grow? | A fifth studio can be added without redesigning the data model. |
| Non-functional (usability) | How easy to learn or use? | A new associate completes a check-in unaided after one short training session (illustrative target). |
| Non-functional (reliability, availability) | How dependable? | The system is available for at least 99.5 percent of each studio's opening hours in a month (illustrative target). |
| Non-functional (maintainability) | How easy to change? | A new membership tier can be added without changing booking code (illustrative target). |

The course textbook groups non-functional requirements into families such as operational, performance, security, and cultural and political. Group names vary between books, so check the course textbook before you quote a list. What matters in practice is not the label but the measure.

### The same feature, two requirements

A single feature often produces both kinds. "The system sends a booking reminder to the member before class" is functional. "Reminders arrive within 1 minute of their scheduled send time" is non-functional (an illustrative target). The first says the feature must exist. The second says how well it must work. Ask yourself which sentence a tester would write a test case from, and you will often find that you need both.

### A quick test for sorting

When you meet a statement, ask two questions in order. First, does it name something the system does or holds? If yes, it is probably functional. Second, does it set a standard for how well something is done? If yes, it is non-functional. If you cannot sort a statement because it has no measure ("easy to use", "fast"), the problem is not the sorting. The statement is too vague to be a requirement yet. Try the sorter below. It has a third bin for exactly that case.

{{widget: requirement-sorter | Sort thirteen Pulse Fitness statements into functional, non-functional and too vague to test, by dragging cards or pressing the buttons on each card, then check your sorting and read why each card belongs where it does.}}

### Where the line gets blurry

Real statements are not always clean. A rule such as "only a studio manager can see cross-studio reports" describes both a protection (security) and a behavior (what the report screen shows to whom). Teams often record it as a functional rule and tag it as security-related. Do not spend a meeting arguing about the label. What a reviewer needs is that the statement is written once, clearly, and traceable to a source. Later lectures will place functional statements into use cases and carry non-functional ones into architecture and test planning.

## Requirement quality

A requirement can be on the right topic and still be useless. A short set of quality checks catches most problems before they spread into models and code. ISO/IEC/IEEE 29148, the international standard on requirements engineering, lists similar characteristics, including that a requirement should be necessary, unambiguous, singular, feasible and verifiable.

| Check | Question to ask | Failing example | Repaired |
|---|---|---|---|
| Singular | Does it say one thing? | Members can book, cancel and rebook a class and receive a confirmation. | Split into three or four statements, each with its own identifier. |
| Unambiguous | Could two readers understand it differently? | The system should handle full classes properly. | When a class is full, the system places the member on a waitlist. |
| Testable | Can a tester say pass or fail? | The booking screen must be easy to use. | A first-time member completes a booking in under 2 minutes with no help (illustrative target). |
| Necessary | Does it trace to a real need, or is it a wish? | The app should play music. | Not a requirement: log it on the future enhancements list if a stakeholder insists. |
| Feasible | Can it be built within the constraints? | The system must work with no internet at all. | Reconsider: the booking data must be shared across studios. |
| Solution-free | Does it say what, not how? | Use a drop-down menu for class type. | A member can filter the schedule by class type. |
| Prioritized | How important is it compared with others? | (No priority given.) | High, Moderate or Low, agreed with the sponsor. |
| Identified | Can it be referred to by a stable name? | Requirement about waitlists. | FR-02, never renumbered. |

### Words that warn you

Certain words nearly always signal a problem: fast, easy, user-friendly, flexible, robust, secure (alone), appropriate, as needed, and so on. Each hides a missing measure or a missing decision. Your job is not to replace them with a guess but to ask a question that produces a number, and then to confirm the number with the sponsor. Where this course gives you a number for Pulse Fitness, check whether the case packet supplied it; where it is labeled illustrative, it is a teaching placeholder that a real project would negotiate.

### The shape of a requirement row

Good teams keep requirements in a table, not in prose. A starter row has an identifier, a statement, a priority and a source (who asked, or which document). In this course, functional identifiers look like FR-01 and non-functional ones like NFR-01. Statements usually begin "The system shall" or name the actor ("A member can"). The convention matters less than consistency. Later lectures add columns for status and for the use cases and tests that deliver each row.

## Best practices for gathering

Gathering is messy, and a few habits keep it productive.

- **Collect first, sort later.** In a conversation with a business leader, do not make her say whether a point is functional or non-functional. Capture it in her words, then sort it afterwards. Interrupting to correct vocabulary costs you information and trust.
- **Record the source.** Every statement should carry who said it or which document it came from. Without a source, you cannot ask a follow-up and you cannot judge how much weight it deserves.
- **Guard the scope.** Stakeholders will raise good ideas that the project cannot afford. Write them on a future enhancements list with the name of the person who asked, rather than silently adding them or silently dropping them. At Pulse Fitness the case packet places a loyalty points program out of scope, so a request for one goes on the list as a future enhancement (FE-01), not into the requirements.
- **Prioritize against the constraints.** The ClassSpot deadline is eight months away and does not move, so anything booking cannot go live without is High. Ranking is the sponsor's decision. The analyst's job is to make the ranking visible.
- **Keep going.** Requirements work does not stop when the first document is written. It continues through analysis, and you will keep checking scope as you go.

### How methodology changes the rhythm

Lecture 4A showed that plan-driven and adaptive methodologies disagree about when to do requirements work. A plan-driven project gathers requirements deeply in one early phase and then controls change. An adaptive project (agile, for example) gathers and refines requirements in every short cycle, using a backlog and frequent contact with users. The techniques below are the same in both cases. What differs is how often you use them and how much you write down each time. At Pulse Fitness, a fixed date and a no-disruption rule argue for enough up-front gathering to settle the core, with short feedback loops for the details.

## Interviews

An **interview** is the technique most people think of first: you sit with a stakeholder and ask. Its popularity is earned, because a good interview gives depth and lets you follow a surprise wherever it leads. It is also easy to do badly.

### The five steps

1. **Select people and schedule.** Choose interviewees across the hierarchy, not only managers. At Pulse Fitness that means front-desk associates, instructors, equipment coordinators and studio managers, not just the sponsor.
2. **Design the questions.** Decide the topics and the order, and what you hope to learn from each.
3. **Prepare.** Choose a style. A *structured* interview uses a planned list of questions in a logical order, so answers are comparable between people. An *unstructured* interview follows a few topics and lets the conversation lead, which suits early exploration. Many analysts use a mixture.
4. **Conduct.** Listen more than you talk, take notes or record with permission, and follow the thread.
5. **Follow up.** Send a short written summary soon afterwards and ask the person to correct it. Misunderstandings caught in a day are cheap.

### Three kinds of question

| Type | What it does | Pulse Fitness example |
|---|---|---|
| Closed-ended | Asks for a specific fact or a short answer | How many members do you check in during the Saturday morning peak? |
| Open-ended | Invites a story, an opinion or a problem | What happens when a member says she booked a class you cannot find? |
| Probing | Follows up on an answer to go deeper | Can you give me an example from last Saturday? What did you do next? |

Closed questions are efficient but can only confirm what you already thought to ask. Open questions find surprises. Probing questions turn a vague complaint into something specific. Avoid leading questions such as "Wouldn't a waitlist fix this?", which tell the person what you want to hear.

### Top-down and bottom-up

You can also organize an interview by level. A *top-down* interview starts with broad questions and narrows them. A *bottom-up* interview starts with specific incidents and widens to the big picture. Top-down suits stakeholders who think in goals, such as managers. Bottom-up suits people who live in the detail, such as front-desk associates who remember exactly what went wrong last Saturday.

{{svg: w04b-question-levels.svg | Three stacked boxes narrowing from top to bottom: a high-level question about how check-in could run better, a medium-level question about the Saturday rush, and a low-level question about what to do when ClassSpot and the paper binder disagree, with a downward arrow labeled top-down on the left and an upward arrow labeled bottom-up on the right. | The same topic asked at three levels of detail. Top-down moves down the stack; bottom-up moves up.}}

### Strengths and risks

Interviews give depth, support improvements and the to-be system, and let the analyst adapt. They are costly in time, they reach few people, and the results depend on the interviewer. The risk to watch for is **loudest-voice bias**: if you interview only the people with authority, you hear how work is supposed to happen. The front-desk associates who fight the system daily may tell a different story.

## Joint Application Development (JAD)

**Joint Application Development (JAD)** is a facilitated working session in which the people who use the system and the analysts work out requirements together, in the same room or on the same video call. Where an interview gathers one person's view, a JAD session puts several views in front of each other, so disagreements surface and get resolved on the spot rather than months later.

### How a session is run

- **A facilitator** runs the session. This person is neutral, keeps to the agenda, draws out quiet people and stops one voice dominating. The role is demanding, and a weak facilitator is the most common cause of a failed session.
- **Scribes** record decisions, usually one or two, so the facilitator can keep the conversation moving.
- **Participants** are the users and decision makers, and the textbook describes typical sessions of roughly 10 to 20 people. A smaller company such as Pulse Fitness may run smaller sessions, provided every important role is present.
- **Planning** decides the session's success. Prepare an agenda, tell people to bring their forms or manuals, and agree ground rules in advance (one conversation at a time, no ranking by job title, decisions recorded as they are made).
- **Remote participation** is increasingly normal. Video sessions need a shared document everyone can see, and a facilitator who watches the chat as well as the room.

### What JAD is good at

JAD is the one technique in this lecture that rates high on **integration of information**: conflicting views are reconciled in front of everyone, so the output is a single agreed picture rather than a pile of separate interview notes. It also rates high on user involvement, because users help make the decisions and so are more likely to accept them later. At Pulse Fitness there is a real conflict to settle. Instructors want to keep their regulars, and front-desk staff want simple rules they can explain in seconds. Two interviews will give you two opinions. A JAD session lets both sides hear each other, and gives the sponsor's representative a way to decide.

### What can go wrong

Sessions are expensive in people's time, because many busy people must be in one place together. Senior voices can dominate, a group can drift toward the first idea that sounds good, and a session without a clear agenda turns into a complaint meeting. Even so, a well-run session often costs less than the many interviews it replaces, which is why the textbook rates its cost as low to medium.

## Questionnaires

A **questionnaire** is a set of written questions that people answer on their own, on paper or online. The technique earns its place in three situations: when you need to hear from many people, when you need both facts and opinions, and when the users are outside your organization and cannot be brought into a room. Pulse Fitness has about 9,000 members across four studios. You cannot interview them all, but you can ask a well-chosen sample.

### Designing a good one

- **Choose the sample on purpose.** Draw respondents from all four studios, from different tiers (Basic, Premium and Elite) and from both heavy and light users.
- **Mix closed and open questions.** Closed questions (rating scales, yes or no, pick one) can be counted. Open questions let people say things you did not predict. A few open questions placed at the end often provide the most useful surprises.
- **Write neutrally and simply.** One idea per question, no jargon, no leading wording. "How often did a class you wanted turn out to be full?" beats "Don't you hate full classes?"
- **Pilot first.** Test the draft on a handful of people. Confusing questions show up immediately, and you can still fix them.
- **Plan the follow-up.** Response rates are often low, so a reminder helps, and you should record how many people responded out of how many were asked.

### The weakness to remember

A questionnaire cannot probe. If a member writes "booking is a mess", you cannot ask what happened. The other problem is **self-selection**: the people who answer are not a random slice. The most annoyed members respond, and the content ones do not. Read the results as evidence from those who chose to reply, not as a vote of everyone.

## Document analysis

**Document analysis** means studying what already exists: forms, reports, logs, policy manuals, internal messages and the technical documentation of the current system. It tells you about the **as-is** system, meaning the way things work now, without taking anyone's time. Lecture 5A will build on this when it compares the as-is system with the to-be system.

### What to look for

- **What the current tools capture, and what they do not.** If the ClassSpot report has no field for waitlist position, that gap is evidence.
- **Additions people made.** A handwritten column on a printed form, a note stapled to a binder page, a spreadsheet tab added by a coordinator: each marks a need the official form does not meet.
- **Unused parts.** A field that is always blank might be a requirement nobody needs, or a sign that no one understood it.
- **Volumes and rules.** Complaint logs, policy documents and billing templates hold numbers and business rules you would otherwise have to ask for.

At Pulse Fitness the natural documents are the ClassSpot exports, the FitBill invoice templates, the paper equipment binder and its spreadsheet, whatever record the front desk keeps of the 150 or more booking complaints a month that the case packet estimates, and anything taped to the tablet.

### The limit

Documents show how work was designed or recorded, not always how it really happens, and they can be out of date. They also say nothing about why. Use document analysis early, to prepare for interviews, and pair it with observation to check what people actually do.

## Observation

**Observation** means watching people do their work where they do it. It is valuable because people forget details, skip steps they consider obvious, and describe the tidy version of their job. Observation catches the untidy truth and checks what you heard from other techniques.

### Rules of good observation

- **Stay out of the way.** The aim is to see normal work, so avoid interrupting, helping or steering.
- **Expect the Hawthorne effect.** People often behave differently when they know they are being watched, usually more carefully and by the book. Reduce it by observing for long enough that people relax, by returning more than once, and by comparing what you saw with what documents and interviews suggest.
- **Do not miss the periodic.** Some activities happen weekly, monthly or only in a crisis. A single afternoon of watching will not show month-end billing or an equipment failure.
- **Be considerate.** Tell the staff what you are doing and why, and treat anything you see about members with the same care you would want for your own data.

At Pulse Fitness the best observation is a Saturday morning at the Uptown studio, when two cycling classes start within ten minutes and the lobby fills. Standing quietly at the side of the desk, an analyst might see a tablet that is slow to find each member, an associate calling names across the room, and a sticky note used as a backup list. Nobody mentioned the sticky note in an interview, because to the associate it is just how Saturdays go. That is a requirement hiding in a habit.

### The limit

Observation is slow and shows little about the future. You see how work is done now. It tells you almost nothing about what people would want from a new system, so it pairs with interviews and prototypes.

## Comparing the techniques

No technique is best. Each trades one kind of information for another. The figure compares the five on the dimensions the textbook uses, and the table beneath spells out the same ratings in words.

{{svg: w04b-technique-heatmap.svg | A grid with five technique columns and six rows. Interviews, Joint Application Development, questionnaires, document analysis and observation are rated on types of information, depth, breadth, integration of information, user involvement and cost, with shading for low, medium and high. | The five techniques compared. Shade shows the amount, not whether it is good. Joint Application Development is the only technique rated high for integration.}}

| Technique | Types of information | Depth | Breadth | Integration | User involvement | Cost |
|---|---|---|---|---|---|---|
| Interviews | As-is, improvements, to-be | High | Low | Low | Medium | Medium |
| JAD | As-is, improvements, to-be | High | Medium | High | High | Low to medium |
| Questionnaires | As-is, improvements | Medium | High | Low | Low | Low |
| Document analysis | As-is only | Low | High | Low | Low | Low |
| Observation | As-is only | Low | Low | Low | Low | Low to medium |

### Reading the grid

- **Depth against breadth.** Interviews and JAD go deep with few people. Questionnaires and documents reach widely but stay shallow. Observation is narrow and shallow, yet it is the only way to catch what people do rather than what they say.
- **Integration.** Only JAD rates high. Every other technique produces separate fragments, and it is the analyst's job to merge them, often discovering the conflicts late.
- **Types of information.** Document analysis and observation reveal only the as-is. If they are your only sources, you risk copying today's habits into tomorrow's system. Interviews, JAD and (partly) questionnaires can reach improvements and the to-be.
- **Cost.** Cost is not a simple ranking. A questionnaire is cheap per respondent but costs a great deal to design well. JAD replaces many interviews with a few sessions, but every participant's time lands at once.

Treat these ratings as general tendencies from the course textbook rather than measurements of any one project. A skilled facilitator, a weak sample or an unusually cooperative team can all shift them.

## Choosing and combining techniques for Pulse Fitness

Because each technique has a blind spot, practitioners combine them so that one covers another's weakness. Four questions guide the choice. What do I need to learn (the as-is, improvements, the to-be)? Who can I reach, and how many? How much time and money do I have? Are stakeholders in conflict, so that I need integration?

The case packet puts requirements determination in months 2 and 3 of the project, so the plan must fit a short window. A defensible sequence for PBMS follows. The pattern is cheap and independent first, then depth, then resolution, then breadth, then a ground-truth check.

| Order | Technique | Target at Pulse Fitness | Why it goes here |
|---|---|---|---|
| 1 | Document analysis | ClassSpot exports, FitBill templates, the equipment binder, the front desk's complaint records | Cheap, no one's calendar needed, and it makes the interviews smarter. |
| 2 | Interviews | Associates, instructors, coordinators and managers at each studio | Depth on each role's real workflow and workarounds. |
| 3 | JAD session | Associates, instructors and managers together, with a decision maker present | Settles cross-role conflicts such as flexibility against simplicity. |
| 4 | Questionnaire | A sample of members, plus all associates | Breadth: how widespread are the problems the interviews found? |
| 5 | Observation | A Saturday rush at one or two studios | Ground truth before the requirements are fixed. |

Notice that the order is an argument, not a ranking. Change the constraints and the order changes. If the sponsor could not release staff for a JAD session, you would lean on interviews and a prototype to surface conflicts. If you were building a public app for a million strangers, the questionnaire would move up and JAD would not be possible.

This week's discussion prompt asks which technique you would trust least for a system used by customers outside your own company. Reason from the grid: what are you unable to do with those customers, and which techniques depend on exactly that?

## Storyboarding and prototyping

Words on a page are hard to react to. People often say "I will know it when I see it", and they mean it. Two techniques give them something to see.

A **storyboard** is a sequence of panels, like a comic strip, that shows a user moving through a task: what they see, what they do, what happens next. It costs almost nothing, and it is quick to change. A **prototype** is an early, partial version of the system or screen that people can look at or try. It can be a paper sketch, a set of linked wireframes (outline screens showing layout without styling) or a clickable demonstration. Lecture 4A separated throwaway prototypes, built to answer a question and discarded, from evolutionary prototypes, which grow into the product. Both uses matter here, because both are ways of gathering requirements through reaction.

{{svg: w04b-waitlist-storyboard.svg | A four-panel storyboard in which a member sees a full class, joins the waitlist, is promoted when another member cancels, and sees her booking change to Confirmed, with a box listing three unanswered questions. | A storyboard of the Pulse Fitness waitlist. The panels show the happy path; the box below lists what the story exposed.}}

### What the storyboard exposed

The four panels are simple, and the storyboard still turns up questions no earlier technique asked. The Booking lifecycle in the case materials moves a booking from Waitlisted to Confirmed when a spot opens and the member is next in line, so the happy path is settled. What the panels cannot answer is what happens when the promoted member is already booked into another class at that time, how the Elite tier's priority waitlist changes who counts as next in line, and how the member is told. The case packet states that Elite includes a priority waitlist, but it does not say how that interacts with the order of the list. This is a gap in the specification, not a detail to guess. It becomes an item for the JAD agenda or a question for the sponsor.

### Using them well

- **Show a story, not a feature list.** Ground each panel in one actor and one goal.
- **Keep fidelity to the question.** A paper sketch is enough to ask whether the check-in console shows the right information. A clickable prototype is needed only when the question is about interaction or speed.
- **Watch the expectation risk.** A polished prototype looks finished, and stakeholders may assume delivery is weeks away. Say clearly what it is for.
- **Do not let the screen replace the requirement.** If a prototype is accepted, write the underlying requirement down in plain words. A picture is not a testable statement.

## AI-assisted requirements work

Artificial intelligence (AI) tools, especially large language models, can help with the clerical weight of requirements work. Typical uses include summarizing a long meeting transcript, listing the questions that were asked, pulling out action items, arranging scattered notes into tables, drafting requirement statements from findings, suggesting traceability links between requirements and other items, and generating first drafts of documents. These are real time-savers for a project with dozens of interviews and a short window.

### Where the risk lies

- **Invented content.** A tool may add a plausible requirement that nobody said. If a summary of a Pulse Fitness JAD session lists "support mobile wallet payments" and no participant mentioned it, a careless analyst has just invented scope.
- **Lost nuance and dissent.** Summaries smooth over disagreement, and disagreement is often where the requirement lives.
- **Confidentiality.** Transcripts contain names, member details and business information. Use only tools your organization has approved, and remove personal details first.
- **False authority.** A fluent table looks finished. It is not evidence until it is checked.

### A working rule

Let the tool draft, and make the analyst verify. Every statement that came from AI should be traceable to a quote, a timestamp or a document, and should be confirmed with the person who said it. The skill you are developing, which is turning evidence into precise statements, does not go away. If you use AI in your coursework, the course policy asks for an AI-use note saying what you used it for and what you checked.

## Pulse Fitness worked example

This example follows one analyst through a single week of Pulse Fitness requirements work, from raw findings to requirement rows. The quotes are illustrative, written for this example, and the numbers come from the case packet unless labeled as illustrative.

**Step 1: gather from several sources.** The analyst combines four findings.

- *Observation, Uptown, Saturday at 9:15.* Two cycling classes begin within ten minutes. An associate searches a slow tablet for each arriving member, calls names across the lobby, and ticks a sticky note.
- *Interview, front-desk associate.* "I type the first few letters of a name and I want the booking right there. Right now I scroll." A probing follow-up, "What do you do when it is not there?", reveals the associate checks the member against a second system by hand.
- *Complaint records and member questionnaire.* The case packet estimates 150 or more booking complaints a month, and the front desk's records show which kinds dominate (illustrative). One free-text answer reads, "I joined the waitlist and never heard anything again."
- *Interview, instructor.* "My regulars should get first shot at a spot that opens up."

**Step 2: write the rows.** Each finding becomes a statement that passes the quality checks, with a source and a proposed priority.

| ID | Statement | Kind | Priority (proposed) | Source |
|---|---|---|---|---|
| FR-12 | An associate can find a booking by typing the first letters of a member's name and complete the check-in from the result. | Functional | High | Observation, associate interview |
| NFR-01 | Check-in takes 5 seconds or less for 95 percent of members at peak (illustrative target, to confirm with the sponsor). | Non-functional (performance) | High | Observation, associate interview |
| FR-07 | A member can always see whether a booking is Confirmed or Waitlisted. | Functional | High | Questionnaire, complaint records |
| FR-03 | When a spot opens, the next waitlisted member is promoted automatically. | Functional | High | Case packet, complaint records |
| OI-1 | Whose claim comes first when a spot opens: first in line, an instructor's regular, or an Elite member? | Open issue for the JAD session | Not ranked | Instructor interview, case packet |
| FE-01 | A loyalty points program | Future enhancement (out of scope) | None | Questionnaire |

**Step 3: justify the number.** Why 5 seconds and 95 percent? Suppose, as an illustrative assumption, that 40 members arrive in the ten minutes before two classes start. At 5 seconds each, the desk spends about 3 minutes checking them in. At 15 seconds each, it spends the full 10 minutes and a queue forms. The target is not arbitrary: it comes from asking what the Saturday rush can tolerate. Choosing 95 percent instead of 100 percent admits that a rare slow case should not fail the whole requirement. The sponsor must still approve both numbers.

**Step 4: spot the trap in the instructor's request.** The statement "next waitlisted member" in FR-03 is clear until the instructor's request and the Elite tier's priority waitlist arrive. Now "next" has three possible meanings. The analyst does not choose. She records OI-1, names the people who disagree, and puts it on the JAD agenda with the associates, the instructors and a studio manager.

**Step 5: choose techniques for what is left.** The associate's workaround was found by observation and interview, so a short member questionnaire will test whether the waitlist-silence complaint is common. A clickable waitlist prototype goes to three instructors before the JAD session so the argument is about something concrete. The loyalty idea goes to FE-01 with the member's name attached.

## Common mistakes

- Writing a design choice as a requirement ("use a drop-down for class type") instead of the need behind it ("a member can filter the schedule by class type").
- Leaving a quality word without a measure. "Fast", "easy" and "reliable" cannot be tested, and the team will discover the disagreement at acceptance time.
- Bundling several behaviors into one statement joined by "and". The row cannot be traced, tested or prioritized as a unit, so split it.
- Relying on one technique or one kind of person. Interviewing only managers gives you the official workflow, and a questionnaire alone gives you opinions from whoever chose to answer.
- Quietly absorbing a good idea that is outside scope, or quietly dropping it. Put it on the future enhancements list with the requester's name, and let the sponsor decide.

## Check yourself

{{check
q: Which statement is a non-functional requirement?
a: A member can cancel a booking before the class starts
a: The system shows whether a booking is Confirmed or Waitlisted
a: Class search results appear within 2 seconds for 95 percent of searches at peak (illustrative) | correct
a: An equipment coordinator can log an equipment issue
why: It sets a measured standard for how well a function (search) must perform. The other three each name something the system does or holds, so they are functional.
}}

{{check
q: Pulse Fitness wants to know how widespread waitlist frustration is across about 9,000 members at four studios, and members cannot be brought into a room. Which technique fits best?
a: Observation of one Saturday rush
a: A questionnaire sent to a sample of members | correct
a: A Joint Application Development session
a: A single interview with the sponsor
why: Questionnaires reach many people cheaply and suit users outside the organization. The weakness to keep in mind is self-selection, since the unhappiest members are the most likely to reply.
}}

{{check
q: Instructors and front-desk staff disagree about how freed waitlist spots should be assigned. Which technique is rated high for integration of information and best resolves a conflict like this?
a: Joint Application Development | correct
a: Document analysis
a: Observation
a: A questionnaire
why: A facilitated session puts conflicting views in front of one another so they can be reconciled and recorded, while the other techniques produce separate fragments for the analyst to merge later.
}}

{{check
q: During an observation at Uptown, associates work carefully by the book, then relax and use a sticky-note workaround after a few visits. What does this show?
a: The questionnaire results were wrong
a: Interviews are always more reliable than observation
a: The Hawthorne effect: people change behavior when watched, so observe longer and more than once | correct
a: The workaround is not a real requirement
why: Behavior shifts when people know they are watched. Staying longer and returning lets normal habits show, and the workaround may be exactly the hidden requirement you are looking for.
}}

{{check
q: A member suggests that Pulse Fitness add a loyalty points program. The case packet puts it out of scope. What should the analyst do?
a: Add it to the requirements as a Low priority item
a: Record it on the future enhancements list with the requester's name | correct
a: Ignore it, because it was not asked by the sponsor
a: Build a prototype for it before deciding
why: Good ideas outside the current scope are logged, not absorbed or discarded, so the sponsor can decide later with the idea and its source in view.
}}

## In-class activity

**Team size:** 4 students. **Duration:** 30 minutes. Bring a laptop or paper and your Assignment 2 notes if you have started.

**Scenario.** Pulse Fitness is preparing for its first requirements workshop. Each team member takes one stakeholder role: front-desk associate, member, instructor or studio manager. Your team will draft requirements from all four points of view, check their quality and decide how to gather the rest.

**Steps**

1. (0 to 5 minutes) Assign roles. Each person writes down, in role, the two biggest frustrations with booking, check-in or scheduling, using the case packet for facts.
2. (5 to 15 minutes) As a team, write 4 functional and 4 non-functional requirements that cover all four roles. Use identifiers FR-01 to FR-04 and NFR-01 to NFR-04, a statement, a priority (High, Moderate or Low) and a requested-by column.
3. (15 to 22 minutes) Quality review. Check every row for singular, unambiguous and testable. Rewrite at least two vague statements with measures, and label any number you invent as illustrative.
4. (22 to 27 minutes) Technique strategy. Choose a sequence of at least three techniques to gather the rest of the requirements. For each, name the Pulse Fitness target and say why it goes in that position.
5. (27 to 30 minutes) Swap tables with another team. Each team finds one statement that is not testable and one stakeholder the plan ignores, and reports it back.

**Deliverable:** One requirements table (4 functional rows and 4 non-functional rows), the list of rewrites you made, and a short technique plan with reasons, handed in at the end of class.

**Rubric**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Rows are correctly typed as functional or non-functional, each is singular, unambiguous and testable, and the technique reasons match the technique's real strengths and risks | 10 |
| Pulse Fitness fit | Requirements and constraints come from the case packet, all four roles are represented, and out-of-scope ideas are kept off the list | 8 |
| Clarity | Identifiers, priorities and sources are complete and consistent, and the technique plan can be followed without explanation | 7 |

## Summary

Requirements determination turns broad business needs into detailed statements of what a system must do and how well, and it works on "what" rather than "how". Functional requirements describe behavior, non-functional requirements describe measurable qualities, and a statement with no measure is too vague to sort or test. Good requirements are singular, unambiguous, testable, necessary, prioritized and identified, with a source, and out-of-scope ideas go on a future enhancements list. Five techniques gather the information. Interviews give depth, Joint Application Development integrates conflicting views and involves users, questionnaires reach many people but cannot probe, document analysis shows the as-is cheaply, and observation shows what people really do while allowing for the Hawthorne effect. Because each has a blind spot, analysts sequence and combine them, and the Pulse Fitness plan runs documents, interviews, a JAD session, a questionnaire and observation. Storyboards and prototypes let people react to something concrete, and AI tools can speed up the paperwork if every output is verified against the source. Plan-driven projects gather deeply up front, and adaptive ones keep gathering every cycle.

## What's next

Lecture 5A, Requirements follow-through: definition document, traceability and as-is vs to-be, picks up where this lecture stops. You will assemble your raw findings into a controlled requirements definition, link each requirement to the use cases that deliver it with a traceability matrix, and compare the as-is system with the to-be system to choose an analysis strategy. Keep your requirement identifiers stable, because Lecture 5A and Assignment 3 both depend on them, and bring your Assignment 2 table.

## Sources & further reading

- Dennis, Wixom and Tegarden (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML*: the requirements determination chapter (this week's reading list gives Chapter 3) covers requirements types, the five gathering techniques and the comparison used here. Confirm the exact non-functional groupings and rating labels in your edition.
- ISO/IEC/IEEE 29148, *Systems and software engineering: Life cycle processes: Requirements engineering*: the international standard whose quality characteristics for individual requirements informed the checks above.
- Pulse Fitness Case Packet v1.0 and Assignment 2 (Requirements Determination Plan and Findings): the source of every Pulse Fitness fact, requirement identifier and priority convention used in this lecture. Numbers labeled illustrative are teaching placeholders, not case facts.
