---
week: 1
lecture: b
title: Fundamentals: technology, systems and information systems
status: deck-based
minutes: 60
objectives: CO-11, CO-3
---

## Overview

Every system you will analyze in this course rests on a few ideas that sound simple and are easy to misuse: what a technology is, what a system is, and what it takes to call a set of tools an information system. This lecture builds those ideas from the ground up and tests each one against Pulse Fitness, the running case. You will separate what a technology is for (its function) from what it happens to look like (its form), and you will learn to draw a system as a block diagram with a boundary, an environment, inputs, outputs and interacting elements. You will see that technological systems move matter, energy and information, and that they share a handful of characteristics, such as emergent behavior and feedback, that explain why they surprise the people who build them. Then you will meet systems thinking, a disciplined way of looking at all those pieces together, and three views of an information system: technological, social and socio-technical. The lecture closes with technology integration, which means both linking technologies to each other and fitting technology into an organization. By the end you will be able to describe Pulse Fitness's current tools as what they really are: a collection that behaves like a system only because front-desk staff carry information between the tools by hand.

## Why it matters

The first thing a systems analyst does on any project is decide what the project is about, and that is a boundary decision. If the boundary around the Pulse Booking & Membership System (PBMS) is drawn too tight, the analyst misses the payment gateway, the instructors and the Saturday queue at the front desk. If it is drawn too wide, the project quietly swallows the whole business and never finishes. The vocabulary in this lecture is how analysts make that decision on purpose: function before form, boundary before features, flows before screens, and a socio-technical view before anyone promises that "the software will fix it." The same vocabulary will carry you through requirements in Week 4, models in Weeks 5 to 7 and architecture later in the course.

## Learning objectives

- Distinguish a technology's form from its function, and restate a Pulse Fitness need as a function that several forms could satisfy. (CO-3)
- Draw the block diagram of a system with its function, boundary, environment and elements, and classify each input and output as matter, energy or information. (CO-3)
- Explain, with a Pulse Fitness example for each, the seven characteristics of technological systems: emergence and evolution, hierarchy, dynamics, feedback, nonlinearity, component autonomy and failure. (CO-11)
- Apply the technological, social and socio-technical views to an information system, and explain why analysts work from the socio-technical view. (CO-11)
- Describe technology integration as both linking separate technologies at different layers and fitting technology into an organization. (CO-11)

## Key terms

- **Technology**: the application of scientific knowledge to a purpose, producing objects and systems that change the physical conditions in which people live.
- **Form**: the material properties and physical characteristics of a technology, such as what it is made of, its shape and its parts.
- **Function**: what a technology accomplishes when it acts on, or is used with, other objects and its surroundings; it describes the problem the technology solves.
- **System**: a set of parts whose interactions make them behave as one whole; parts that do not interact are only a collection.
- **System boundary**: the imagined enclosure that separates a system from its environment; everything that crosses it is an input or an output.
- **Technological system**: elements that interact and are arranged to serve one or more declared purposes, whether digital or not, from a single device to a whole facility.
- **Block diagram model**: a picture of a system as inputs flowing in, outputs flowing out, and a function (verb plus noun) carried out by interacting elements.
- **Emergence**: system behavior that arises from the interaction of the parts and cannot be found in any single part.
- **Feedback**: a loop in which a system's output, or a signal about it, returns to influence its later behavior.
- **Systems thinking**: a way of seeing the world as elements, interconnections, purpose, environment, inputs, outputs and boundaries, used to understand and improve systems.
- **Information system**: an arrangement of technology and people that collects, stores and delivers information; read through technological, social and socio-technical views.
- **Technology integration**: linking separate technologies so they work together, and fitting technology into the organization that uses it.

## Technology: form and function

Start with the word technology itself. In the sense this course uses, technology is the application of scientific knowledge to a purpose, and its results change the physical conditions in which people live. Notice the phrase "to a purpose." Nobody builds a technology for no reason. A treadmill exists because people want to run at a controlled pace indoors. A booking app exists because people want to claim a seat in a class without calling the front desk. The purpose is what makes something a technology rather than a pile of parts.

Two words separate the thing from the purpose. **Form** describes what the object is physically: its materials, shape, parts and other measurable characteristics. A treadmill's form includes a steel frame, a rubber belt, an electric motor and a control console. **Function** describes what the object does, or can do, when it interacts with other objects and its surroundings. The treadmill's function is to let a member sustain cardio effort at a chosen intensity. Function is also a statement of the problem being solved. If you can say what a technology does, you have said what problem it was built to address.

The relationship between the two runs in a useful direction. A specific function can usually be achieved by several different forms, and a skilled technologist connects form with function in both directions. A treadmill, a spin bike and a rowing machine are three forms that can all deliver "sustain cardio effort at a chosen intensity." A design maxim says that form follows function: decide what the thing must do, and let that guide what it looks like. Real design is messier, because cost, space and power also shape form, but the maxim still protects you from the most common analyst error, which is to start with a form and call it a requirement.

{{svg: w01b-form-function.svg | A function box reading record who is in the class, connected to four forms: a paper roster, a tablet class list, a check-in console and a self-service kiosk. Below, one form, a tablet at the desk, is connected to three functions: record attendance, show today's schedule and look up a member. | Many forms can deliver one function, and one form can serve many functions. The analyst's first question is about the function.}}

The Pulse Fitness case shows the error at work. Suppose a studio manager says, "We need a tablet at the front desk." That is a form. The function behind it might be "record who is in the class so the instructor and the front desk agree." Once the function is written down, the options open up: a paper roster, a tablet, a fixed check-in console (which is in scope for PBMS) or a self-service kiosk (the case packet budgets for front-desk tablets and kiosks). Each form has different properties. Paper needs no power and is easy to lose. A tablet is portable but depends on the studio's Wi-Fi, which the case packet warns was not built for business-critical use. A console is fast but fixed in place. Choosing among them is a design decision that comes later. Naming the function is an analysis decision that comes first.

The same logic runs the other way. One form can serve many functions, so a single tablet might record attendance, show today's schedule and look up a member. When a form serves several functions, trade-offs appear: the tablet that is perfect for check-in may be clumsy as a schedule display.

Finally, technology creates value, and sometimes the values pull against each other. A self-service kiosk speeds up check-in and frees the desk, which the studio manager values. It also removes the friendly exchange with the associate, which some long-standing members value. An analyst records both, because a technology that wins on one value and loses on another will meet resistance from the people on the losing side.

| Pulse Fitness need | Function (what must happen) | Candidate forms |
|---|---|---|
| "Members keep double-booking" | Prevent a member from holding two overlapping seats | A rule in the booking software; a warning at the front desk; a printed list checked by hand |
| "We cannot see broken equipment" | Make equipment condition visible to the people who decide | A shared database with a status per item; a weekly emailed spreadsheet; a wall chart in each studio |
| "Popular classes overfill" | Hold the number of confirmed members at or below capacity | A capacity check inside booking; a manual headcount; a hard limit on a sign-up sheet |

## Systems, boundaries, inputs and outputs

A **system** is a set of parts whose interactions make them behave as one whole. The important word is interactions. A treadmill, a class and a booking tool are all systems because their parts affect one another. Remove the interactions and what is left is only a collection: a drawer of loose parts, or, as you will see in the worked example, three software tools that cannot exchange a single record. The interactions between parts create the system's dynamics, and the exchanges between a system and the world outside it are what let you identify it at all.

To talk about "the system" you must say where it stops. The **system boundary** is an imagined enclosure that separates the system from everything else, called the **environment**. Sometimes the boundary is a physical wall, such as the casing of a treadmill. Often it is not. The boundary around PBMS is not a wall, a building or a network cable. It is a decision about which things you will analyze and design and which things you will treat as given. In many cases the boundary has to be designated by the analyst, because nature does not draw it.

That makes the boundary a choice, and different choices answer different questions. Consider class booking at Pulse Fitness:

| Boundary drawn around | What it includes | Question it answers |
|---|---|---|
| The booking software only | Booking records, capacity check, waitlist, notifications | What must the software do? |
| The software plus the front desk | The above, plus the associate and the check-in console | How fast can a Saturday queue be served? |
| The whole studio | The above, plus instructors, rooms and equipment | Why do members come back, and what makes them leave? |

None of these is wrong. Each is useful for a different purpose, and a common sign of an inexperienced analyst is a boundary that nobody can explain. A good test is that you can name every flow that crosses it. If you cannot say what enters and what leaves, you have not really drawn a boundary yet.

What crosses the boundary are **inputs** and **outputs**. A system receives inputs from its environment, transforms them through the interaction of its elements over some period of time, and delivers outputs back to the environment. Transforming inputs into outputs is what a system is for. You find them by looking at the boundary, not at the middle of the diagram. For the class-booking system, a member's booking request and a manager's capacity figure are inputs, and a confirmation message and an instructor's roster are outputs. A good way to state a system's function is a short phrase made of a verb and a noun: reserve a class place, record equipment condition, move a belt at a set speed. If you cannot say the function in verb-noun form, you probably do not yet understand what the system is for.

Systems also differ in how they relate to their environment. An **open** system interacts with its environment: things cross its boundary. A **closed** system does not interact with its environment at all. In practice, every technological system you will meet is open, because every one needs energy or information from outside to operate and delivers something to someone. A truly closed system is an idealization, useful when you want to study the inner workings alone and temporarily ignore the surroundings. Physics and chemistry courses draw finer lines (they distinguish closed from isolated systems, for example), but in this course "open" means flows cross the boundary and "closed" means none do. The widget in the next section lets you switch a boundary between the two and see what survives.

Keep one more idea in mind: the environment is not empty. It contains people, organizations and other systems, and a system's boundary defines how it deals with them. The payment gateway that Pulse Fitness uses is another company's system. It is in the environment of PBMS, and PBMS exchanges information with it across the boundary. Being outside the boundary does not mean being unimportant. It means being something the project depends on but does not build or control.

## Technological systems: matter, energy and information

A **technological system** is a group of elements that interact and are arranged to serve one or more declared purposes. The definition is deliberately wide. A single device, an assembly of devices, a factory or a structure can each be treated as a technological system, and it does not matter whether the system is digital. A treadmill is a technological system. So is the check-in console, the studio's sound system and PBMS. A technological system's boundary describes how it interacts with its environment and with other systems, and, as you saw above, that boundary often has no physical edge at all.

The **block diagram model** is the standard picture for this idea, and it is the picture you will draw several times this semester.

{{svg: w01b-block-model.svg | Block diagram. A system boundary sits inside a dashed environment. Arrows for matter, energy and information enter from the left. Inside, elements A, B and C interact to perform a function written as a verb and a noun. Arrows for matter, energy and information leave on the right. A dashed feedback arrow returns from the information output to the information input through the environment. | The block diagram model. Inputs flow in, outputs flow out, and the function is carried out by interacting elements. This is an informal block diagram, not a Unified Modeling Language (UML) diagram.}}

Read it from left to right. Inputs flow in across the boundary. Inside, the elements interact and together carry out the function. Outputs flow out across the boundary. The dashed arrow underneath is a reminder that outputs often change the next input, and that the loop usually closes through the environment: a runner sees the pace on the display and changes the speed setting.

What flows? Technological systems handle three classes of things, and learning to tell them apart is one of the most practical skills in this lecture.

| Flow | What it is | Typical forms | Pulse Fitness example |
|---|---|---|---|
| Matter | Material: solid, liquid or gas, with properties such as mass, color and shape | Parts, supplies, products | Lubricant added to a treadmill belt at a service visit |
| Energy | The ability to do work, measured as power or force | Electrical, kinetic, potential, thermal | Electricity into the motor; belt motion and heat out |
| Information | Patterns that carry meaning: signals and data | Settings, readings, records, messages | The speed a member selects; a booking confirmation |

Two details matter. First, matter and energy are conserved: whatever enters a technological system must leave, be stored or be transformed, which is why a treadmill's electricity does not simply vanish but comes out as belt motion, heat and noise. A good diagram lists the by-products, because heat and noise are outputs even though nobody asked for them. Second, information behaves differently. When you give someone a copy of a booking record, you still have it. Information can be copied, stored, lost or distorted, and it is not "used up" by being passed on. That difference is why information systems are such powerful tools and also why they fail in such odd ways, for instance when two copies of a member record disagree.

Information has a second role beyond being a thing that is processed. It also controls. A speed setting does not move the belt, but it decides how the energy is used. In most technological systems information is the steering and matter and energy are the muscle. In a pure software system the flows you draw are nearly all information, even though the machines that host the software consume electricity and occupy space. Whether you draw that hosting is, once again, a decision about the boundary.

Try it yourself. The widget below lets you build the diagram for three Pulse Fitness systems. Place each item as an input, an element, an output or part of the environment, choose the flow type, and then use the boundary switch to see what a closed boundary does.

{{widget: system-builder | Pick a system, place each item as an input, an element, an output or part of the environment, and choose matter, energy or information for each flow. Then press Check, and switch the boundary between open and closed.}}

## System characteristics

Technological systems share a set of characteristics. They explain why a system can be understood part by part and still surprise you when it runs. There are seven to know, and each has a Pulse Fitness illustration.

| Characteristic | What it means | Pulse Fitness illustration |
|---|---|---|
| Emergence and evolution | The system's behavior arises from the interaction of its parts, so it can include effects nobody planned; systems also change over time | No single tool is at fault for double-booking. It appears in the gaps: ClassSpot has no cross-studio visibility and the three tools share no records |
| Hierarchy | Every system can be viewed as a set of subsystems, and every system can be a component of a larger one | PBMS contains class booking, which contains a waitlist; PBMS is itself a component of how Pulse runs its business |
| Dynamics | A system operates over time, turning inputs into outputs as it runs | Class places are claimed all week; check-ins run at about 250 a day per studio on weekends against about 180 on weekdays |
| Feedback | Loops carry a result back to influence later behavior, often to hold something steady | When a member cancels, a seat opens and the next person in line is confirmed; reminders aim to bring the no-show rate toward 6 to 8 percent |
| Nonlinearity | Output does not change in proportion to input; small changes can have large effects and large ones small effects | The twentieth booking in a class of twenty yields a confirmation; the twenty-first yields a waitlist place, a different kind of output |
| Component autonomy | Components have their own internal structure, modes of operation and dependencies on other systems | The payment gateway follows its own rules and schedule; instructors act on their own judgment about their regulars |
| Failure | A system fails because of how its internal parts interact and because of forces in the environment | A studio's Wi-Fi drops on a busy Saturday and the check-in console cannot reach its records |

Two of these deserve extra attention because they catch beginners out.

**Emergence** means you cannot find the behavior by inspecting one component. If a member is double-booked, there is no faulty line of code to point at, because the problem lives in the gaps between the tools. This is why the case packet lists symptoms (double-booking, silent overfilling, 150 or more complaints a month) rather than a single cause, and why a fix that polishes one tool will not cure it. Emergence also works in the other direction: a system designed well can produce valuable behavior, such as cross-studio visibility, that none of its components offers alone.

**Feedback** is what lets a system steer. A waitlist is a small feedback loop: the output "class is full" triggers a place in line, and a later input, a cancellation, triggers a promotion from the waitlist. Because Pulse's current tool has no real waitlist, that loop is missing, and the packet's roughly 12 percent no-show rate is partly the result. Feedback can also reinforce. If a bad booking experience makes members cancel their memberships (the case packet says they vote with their feet), fewer members means less money to fix the experience, which can make it worse. Systems thinking, covered next, is partly the habit of looking for such loops.

{{svg: w01b-system-hierarchy.svg | Nested boxes. The outer box is Pulse Fitness the organization, containing PBMS, which contains five parts. One part, class booking, contains capacity check, waitlist and notifications. Outside the outer box, in the environment, are the payment gateway, members' phones and ClassSpot until its tier ends. | Systems inside systems. Which level you call "the system" is a choice, and each level has its own boundary, inputs and outputs.}}

The hierarchy characteristic is the reason the same words appear at every scale. At level one the system is Pulse Fitness the organization. At level two it is PBMS. At level three it is class booking, and at level four it is the waitlist. At every level you can ask the same questions: what is the function, what is inside, what crosses the boundary and what is in the environment? That repeatable pattern is what makes the vocabulary worth learning.

## Systems thinking

**Systems thinking** is a way of thinking about systems, or, more broadly, a way of seeing and understanding the world and what happens in it. Arnold and Wade (2015), in a paper that defines it, describe it as a set of analytic skills for identifying and understanding systems, predicting how they behave and working out modifications that produce a desired effect. For this course the practical content is six core concepts, and you have already met all of them:

| Core concept | Question an analyst asks | Pulse Fitness answer for class booking |
|---|---|---|
| Elements | What are the parts? | Booking records, capacity check, waitlist, notifier |
| Interconnections | How do the parts affect each other? | The capacity check reads booking records; a cancellation triggers the waitlist |
| Function or purpose | What is the system for? | Reserve a class place for a member |
| Environment or context | What surrounds it and shapes it? | Members, instructors, managers, the payment gateway, studio Wi-Fi |
| Inputs and outputs | What goes in and what comes out? | In: requests, cancellations, capacity. Out: confirmations, waitlist spots, rosters |
| Boundary | Where does the system stop? | Around the software that holds bookings and the waitlist |

Systems thinking changes the questions you ask. Linear thinking looks for one cause and one culprit: "Members are double-booked because the front-desk associate typed carelessly." Systems thinking asks what in the arrangement makes such errors likely: two tools hold the same information, nothing checks one against the other, and part-time associates with high turnover are the only link. The first view ends with a warning to an individual. The second ends with a redesign.

This is exactly why the habit belongs at the start of an analyst's work. Systems thinking helps analysis by making you describe the whole before you split it up: purpose first, then elements, then the connections between them. It helps design by showing where a change will ripple. If PBMS confirms bookings faster, who receives the extra load, the instructors who see fuller rooms or the front desk that fields more waitlist questions? And it helps development, because the system you ship is more than the sum of the modules you tested. You will lean on this habit in every later week, from the requirements lectures to testing.

## Three views of an information system

An **information system** can be defined in several ways, and the definition you pick decides what you will look at. Boell and Cecez-Kecmanovic (2015) compare ways of defining it in their paper on the question. This lecture uses three of the views they discuss.

{{svg: w01b-three-views.svg | Two boxes side by side. The technological view lists servers and database, booking and membership software, front-desk tablets and kiosks, and the link to the payment gateway, with the question does it work. The social view lists associates, instructors, members and managers, with the question do people use it. Arrows run from both boxes to a wider box below, the socio-technical view, where the information system emerges from their interaction. | The three views applied to PBMS. The socio-technical view is not a third thing added to the first two; it is what appears when they interact.}}

The **technological view** treats an information system as the computing hardware and software together with manual procedures, analytical and decision-support models, and a database. Its emphasis falls on information technology (IT) built into organizations. For PBMS this is the list of servers, software, tablets and interfaces. Its question is "does it work?"

The **social view** treats an information system as a social system that happens to have information technology embedded in it. The argument is that technology now touches so much of organizational life that nobody can design a dependable, effective system with a large technology component while ignoring its social character. For PBMS this is the front-desk associates and their turnover, the instructors and their followings, the members and their habits, and the managers and their routines. Its question is "do people use it, and how?"

The **socio-technical view** holds that an information system emerges when the technological and social sides interact, and it studies both perspectives together. For PBMS, take the Saturday-morning check-in queue. Its speed depends on how well the console is designed (technological) and on how well the associate has been trained and how much a member trusts the screen (social). Neither side alone explains the queue. Only the interaction does.

Analysts work from the socio-technical view for a practical reason. The technological view alone leads to systems that pass every test and sit unused. The social view alone leads to good intentions with no mechanism. A system that is technically sound but that instructors refuse to use, or that a new associate cannot learn in a shift, has failed, and the case packet says plainly that both of those risks are real at Pulse. The authors also discuss further ways of conceptualizing an information system. This course keeps to the three above because together they cover the two sides an analyst has to manage and the point where they meet.

## What technology integration means

Pulse Fitness has booking in ClassSpot, billing in FitBill and equipment records on paper. The word that names the desired fix is integration, and it has two distinct meanings that analysts must keep apart.

**Integrating separate technologies.** The first meaning is making technologies work together, and it happens at different layers. A typical software system has a presentation layer (what people see and touch), an application layer (the rules) and a data layer (the stored records). Later lectures treat these layers properly. For now the point is that you can integrate at any of them, and the layer you choose decides what you get.

| Layer of integration | What is shared | Pulse Fitness illustration | Trade-off |
|---|---|---|---|
| Presentation (screens) | A person sees both tools and moves information between them | An associate keys the same member details into ClassSpot and FitBill, which is how Pulse works today | Needs no technical work but is slow, error-prone and depends on staff turnover |
| Application (interfaces) | One tool calls another through a defined interface, such as an application programming interface (API) | PBMS asks the existing payment gateway to process a renewal and receives the result | Each link is built once but must be maintained, and each tool keeps its own records |
| Data (shared records) | Tools read and write the same stored records | Booking, membership and check-in all use one member record | The cleanest result, and the most work to design and to migrate into |

Notice that the situation today is integration after all, only at the presentation layer, with a human as the connector. That is the sharpest way to describe Pulse's problem: the tools are integrated, but through the slowest and most fragile layer.

Integration is also a counting problem. When tools are linked pair by pair, the number of possible links among n tools is n times (n minus 1), divided by 2. Three tools give three possible pairs. Four tools give six, and five tools give ten. This is an illustration, not a case figure, but it shows why patching tools together one pair at a time stops scaling, and why the case packet calls for a single system that can reach a fifth and eventually a sixth studio.

**Integrating technology with the organization.** The second meaning is fitting a technology into the people, roles, processes and habits of the organization that will use it. A new system changes who does what, how long tasks take, what counts as a good day and who feels in control. At Pulse Fitness, the front desk turns over often, so training must be simple and repeatable. Instructors built personal followings on the old app, so the new system must not disrupt their regulars. Active bookings must survive go-live, so conversion has to be phased or run in parallel. None of these is a technical specification. All of them decide whether the technology is integrated or merely installed.

The two meanings are linked, because they are the technological and social views again. Integration at the technical layers is the technological side of the work; integration with the organization is the social side; and a system is only really integrated when both are done. An analyst plans for both from the first week.

## Pulse Fitness worked example

**Task:** test whether Pulse Fitness's current tools form a system, using the vocabulary from this lecture. Use only facts from the case packet. Anything else is labeled as an assumption for the exercise.

**Step 1, state the function.** Written as verb and noun, the job the three tools share is "keep a member's details, bookings and payments consistent."

**Step 2, list the elements.** ClassSpot (booking), FitBill (billing), the paper binder and spreadsheet (equipment records), the front-desk associate who uses the first two and the equipment coordinator who keeps the third.

**Step 3, look for interactions.** A system needs its elements to interact, so check each pair.

| Pair of elements | Interaction today | Flow |
|---|---|---|
| ClassSpot and FitBill | None directly; an associate re-enters the same member details in both | Information, carried by hand |
| ClassSpot and the equipment binder | None | None |
| FitBill and the equipment binder | None | None |
| Associate and ClassSpot or FitBill | Typing and reading | Information |

**Verdict.** The three tools are a collection, not a system. The only interactions run through a person, and a person is a slow, error-prone and high-turnover link (the case packet says front-desk staff are mostly part-time college students). The behavior the case lists, double-booking, silent overfilling and no company-wide equipment view, is emergent. It shows up between the tools, not inside any one of them.

**Step 4, draw the boundary for the fix.** PBMS sits inside the boundary with its five capabilities: membership management, class booking, the check-in console, equipment tracking and reporting. The payment gateway stays outside, as the packet requires, and PBMS exchanges information with it. Members, instructors and managers are in the environment. The flows that cross the boundary are nearly all information: requests, cancellations, capacity, confirmations, rosters and equipment reports. Electricity and hardware are real but belong to the hosting boundary, not to this one.

**Step 5, apply the three views.** Technological: one shared member record, interfaces to the gateway, tablets and kiosks. Social: associates who must learn it in a shift, instructors who must trust it with their regulars, members who will cancel if the experience gets worse. Socio-technical: Saturday check-in speed, which depends on both.

**Step 6, name the integration work.** Technical: replace the presentation-layer link, a person's hands, with a shared member record and an interface to the gateway. Organizational: simple training, and a phased conversion so no active booking is lost. The packet's one-time budget ceiling of $310,000 and the fixed eight-month date constrain how much of this fits.

**Result.** Pulse Fitness's problem is not that it lacks software. It has three tools that interact only through people. PBMS is worth building because it turns a collection into a system, and it will succeed only if it is integrated with the organization as well as with the other technologies.

## Common mistakes

- **Treating "system" as a synonym for "computer program."** A treadmill, a paper binder, a front desk and a studio are all systems. Software is one kind of element, not the definition.
- **Describing a form and calling it a function.** "We need an app" or "put a tablet at the desk" are forms. Write the function ("let members claim a seat and see their place in line") and then compare forms.
- **Drawing a boundary nobody can defend.** If you cannot name what enters and what leaves, or you leave out the payment gateway or the instructors because they are inconvenient, the diagram will mislead. Put what you depend on but do not build in the environment, and say so.
- **Calling a collection a system.** Three tools in one building do not form a system until they interact. Look for the interactions between elements, and notice when a person is the only link.
- **Forgetting the social side.** A technically perfect check-in console that part-time associates cannot learn in a shift, or that instructors refuse to use, has failed. Keep the socio-technical view in mind from the first week.

## Check yourself

{{check
q: A studio manager asks for "a tablet at the front desk." Which restatement is a function rather than a form?
a: Buy tablets with large touch screens
a: Record who is in the class so the instructor and the front desk agree | correct
a: Use the same tablet model at all four studios
a: Print a roster and clip it to a board
why: A function says what must happen and describes the problem to be solved. The other options each name a particular form: a device, a standard model and a paper artifact.
}}

{{check
q: In the block diagram for PBMS class booking, the payment gateway is best described as:
a: An element inside the boundary
a: An output of the system
a: Part of the environment, outside the boundary, that exchanges information with PBMS across it | correct
a: A feedback loop
why: The gateway is another company's system. PBMS depends on it and exchanges information with it, but PBMS does not build or control it, so it belongs in the environment.
}}

{{check
q: Which flow is NOT used up when it is passed on, because the sender can keep a copy?
a: Matter
a: Energy
a: Information | correct
why: Matter and energy are conserved: what leaves one place has to arrive, be stored or be transformed somewhere. Information can be copied, which is why two copies of a member record can come to disagree.
}}

{{check
q: Front-desk associates skip the new check-in console because it is slower than shouting a name across the room, so bookings go unrecorded. Which view of the information system explains this best?
a: The technological view alone
a: The socio-technical view | correct
a: The view that treats the system as a closed system
why: The console may work perfectly, which is the technological side, but the outcome depends on how people actually behave with it. Only the socio-technical view looks at the interaction of the two.
}}

{{check
q: Pulse staff re-key the same member details into ClassSpot and FitBill. At which layer of integration do the two tools interact today?
a: The data layer
a: The application layer
a: The presentation layer, through a person | correct
why: A person reads one screen and types into the other, so the only connection is at the level of screens. That is why it is slow, error-prone and sensitive to staff turnover.
}}

## In-class activity

**Duration:** 30 minutes, team based.

**Team size:** 2 students.

**Scenario:** The Pulse Fitness owner has asked for a quick sketch of how the new system fits the business. Choose one system from this list: the front-desk check-in at one studio, the process of reporting and repairing a broken piece of equipment, or the signing up of a new member. Treat it as a technological system and as an information system.

**Steps:**

1. (4 min) Pick your system and write its function as a verb and a noun.
2. (6 min) Draw the block diagram. Mark the boundary, list the elements inside, and list what sits in the environment. Say whether your boundary is open or closed, and why.
3. (6 min) List at least three inputs and three outputs. Label each one as matter, energy or information.
4. (5 min) Write one sentence for each of the technological, social and socio-technical views of your system, using Pulse Fitness details.
5. (5 min) Choose two of the seven system characteristics that clearly show up in your system and explain each in one sentence. Then name one technology-to-technology integration need and one technology-to-organization integration need.
6. (4 min) Swap diagrams with another team. Find one flow that the other team missed or mislabeled, and write one sentence on how systems thinking would have caught it.

**Deliverable:** One page, submitted by the team: the block diagram, the input and output list with flow types, the three view sentences, the two characteristics, the two integration needs and the one-sentence critique.

**Rubric:**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Function is a verb-noun phrase; the boundary separates inside from environment with a stated reason; each flow has the right type; views and characteristics are used correctly | 10 |
| Pulse Fitness fit | Elements, flows and stakeholders come from the case packet, and nothing is invented beyond clearly labeled assumptions | 8 |
| Clarity | The diagram is readable, the writing is concise, and the peer critique names a specific missed flow | 7 |

## Summary

Technology is knowledge applied to a purpose. Its form is what it is made of, its function is what it does, and one function can be achieved by many forms, so analysts name the function first. A system is a set of parts whose interactions make them behave as one whole, and parts that do not interact are only a collection. A boundary, chosen on purpose, separates a system from its environment, and what crosses it is an input or an output. Technological systems move matter, energy and information, and they share seven characteristics, among them emergence, feedback and nonlinearity, that explain surprising behavior. Systems thinking turns those ideas into six questions an analyst asks. An information system can be read through technological, social and socio-technical views, and analysts work from the socio-technical one. Technology integration means linking technologies at different layers and fitting technology into an organization. At Pulse Fitness the three tools are a collection joined only by people's hands, and PBMS aims to turn them into an integrated system.

## What's next

Lecture 2A, "Technology and society, diffusion, TOE and the hype cycle," widens the lens from one system to the world around it. You have just seen that a system has an environment. Next you will see how technologies spread through that environment, why two organizations facing the same technology can make opposite decisions, and why the technology, organization, environment (TOE) framework echoes the boundary and context ideas you learned today. You will also meet the Gartner hype cycle and place a Pulse Fitness technology on it. Before then, read Chapter 1 of the course textbook and the Krupczak (2024) selection, and start Lab 00 if you have not.

## Sources & further reading

- Krupczak, J. (2024). *Understanding Technological Systems*. Springer. The source for technology as form and function, system boundaries, the block diagram model, matter, energy and information, and the characteristics of technological systems.
- Arnold, R. D., and Wade, J. P. (2015). *Procedia Computer Science*, volume 44, the paper titled "A definition of systems thinking". The definition of systems thinking and its core concepts used in this lecture.
- Boell, S. K., and Cecez-Kecmanovic, D. (2015). What is an information system? Hawaii International Conference on System Sciences. The source for the technological, social and socio-technical views of an information system.
- Dennis, A., Wixom, B. H., and Tegarden, D. (DWT), *Systems Analysis and Design: An Object-Oriented Approach with UML* (Wiley). Chapter 1 introduces the analyst's role and the development life cycle; this lecture supplies the vocabulary underneath it.
- The Pulse Fitness Case Packet (Version 1.0): the only source for every company fact and number used here, including the three disconnected tools, the four studios and the PBMS scope.
