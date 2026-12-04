---
week: 1
lecture: b
title: Fundamentals: technology, systems and information systems
status: deck-based
minutes: 60
objectives: CO-11, CO-8
---

## Overview

Every later lecture in this course rests on a handful of ideas that sound simple and are easy to misuse. This lecture builds them one at a time: what a technology is, what a system is, where a system ends and its surroundings begin, and what flows across that edge. We then look at the characteristics that make real systems surprising, and at systems thinking, the habit of looking at the whole before fixing a part. Next comes the question of what an information system actually is, seen through a technological, a social and a socio-technical lens. We finish with technology integration, which is what Pulse Fitness needs most. By the end you can draw a block diagram of any system you are asked to analyze and defend where you drew its boundary.

## Why it matters

A systems analyst is hired to change a system, and you cannot change what you have not delimited. Before you can write one requirement for Pulse Booking & Membership System (PBMS), you must decide what is inside the project, what is merely connected to it, and what flows between the two. The boundary you draw decides which stakeholders you interview, which interfaces you specify and which risks land on your register. Analysts who skip this step discover the boundary later, usually during testing, when an unplanned dependency breaks. The vocabulary here (function, boundary, input, output, feedback, layer) is also the vocabulary of every diagram you will draw in Weeks 5 to 7.

## Learning objectives

- Distinguish the form of a technology from its function, and state a function as a verb-noun phrase before proposing any form. (CO-11)
- Draw a block diagram of a system with its boundary, elements, inputs and outputs, and classify each flow as matter, energy or information. (CO-8)
- Explain at least four system characteristics (emergence, hierarchy, feedback, nonlinearity, component autonomy, failure) and use them to predict how a Pulse Fitness system might behave. (CO-8)
- Contrast the technological, social and socio-technical views of an information system and say what each view would add to Pulse Fitness requirements. (CO-11)
- Describe the two meanings of technology integration, integrating technologies at different layers and integrating technology with the organization, and apply both to the three disconnected Pulse tools. (CO-8)

## Key terms

- **Form**: the material properties and physical characteristics of a technology, such as what it is made of and how it is shaped or built.
- **Function**: what a technology does, or can do, when it interacts with other objects and its environment.
- **System**: interacting elements organized into a whole that is treated as one unit with a purpose; without interaction there is only a collection.
- **System boundary**: the imagined line that separates a system from everything else; inputs and outputs are identified where flows cross it.
- **Environment**: everything outside the boundary that exchanges flows with the system, including other systems.
- **Open and closed system**: an open system exchanges flows with its environment; a closed system, an idealization, exchanges none.
- **Block diagram model**: a drawing of a technological system as a boundary around elements, with inputs flowing in, outputs flowing out and a verb-noun function label; the flows are matter, energy or information.
- **Emergence**: system behavior that arises from the interaction of elements and that no single element shows alone.
- **Feedback loop**: a path that returns part of a system's output or state to influence its own later behavior.
- **Systems thinking**: a way of understanding something by attending to its elements, interconnections, purpose, environment, inputs and outputs, and boundary together.
- **Socio-technical view**: the view that an information system emerges where a technical side and a social side interact, so both must be studied together.
- **Technology integration**: making separate technologies work together at their layers, and making technology work with the organization that uses it.

## Technology: form and function

Start with the object in your hand. A paper clip is a bent piece of steel wire. That description is its **form**: the material, the shape, the physical characteristics. Now ask what it does: it holds sheets of paper together by pinching them. That is its **function**, what the object does or can do when it interacts with other things, here paper and a person's hand. Krupczak (2024) builds the whole study of technological systems on this pair, and so will we.

Two consequences follow, and both matter to analysts.

First, **one function can be served by many forms**. Holding paper together can be done by a wire clip, a plastic clip, a staple, a binder ring or a folded corner. Second, a single form can serve several functions: a fork lifts food, but it can also hold a door ajar. The skill the course calls "connecting form with function" is the skill of moving between the two without confusing them. The old design maxim "form follows function" says which direction to start in: decide what must be done, then choose a form that does it.

### Why analysts start with function

A systems analyst who starts with form commits too early. If a Pulse studio manager says "we need a booking app," she has named a form. The function underneath is something like "let a member reserve a seat in a class and let the studio know who is coming." That function can be served by an app, a mobile web page, a phone line, a paper sheet at the door or, today, ClassSpot. Writing the function first keeps every form on the table until you know what the function demands (speed, capacity, cross-studio visibility). Weeks 4 and 5 turn this habit into formal requirements and use cases.

Technology is also often described as existing to solve a problem, so a technology's function tells you what problem it solves. A technology creates value, and sometimes the values pull in different directions. A waitlist gives members a chance at a full class, which they value. It also changes how instructors fill rooms and how the front desk handles complaints. Naming whose value each function creates, and whose it may reduce, is part of the analysis.

### Digital and non-digital technologies

Technology does not mean computers. A bicycle, a hammer and an aluminum wire are technologies, as are a database and a mobile app. The course concentrates on digital technology, but the ideas in this lecture apply equally to a spin bike in the Riverside studio and to the software that books it.

## Systems, boundaries, inputs and outputs

A **system** is a set of interacting elements organized into a whole that we choose to treat as one unit. A subway network is a system: track, stations, trains, signals and schedules working together to move people. A river system and the circulatory system are systems too. The word that does the work is *interacting*. Forty yoga mats stacked in a closet are a collection: remove one and nothing else changes. A booking record, a class schedule, a capacity rule and a confirmation email are a system, because change one and the others respond. The interactions create the system's dynamics, and the exchanges between a system and what surrounds it are how we recognize and describe it.

### The boundary

To talk about a system you must say where it stops. The **boundary** is an imagined enclosure that completely contains the system and separates it from its **environment**, the surroundings it exchanges flows with. Sometimes nature gives you a boundary, such as the skin of an organism. More often the boundary is a decision. There is no wall around "the Pulse booking system." Somebody has to designate where it ends.

A practical rule of thumb for analysts: things your project can change belong inside the boundary; things it must accept and connect to belong outside. The PBMS scope statement in the case packet draws exactly this line. Booking, membership, check-in, equipment tracking and reporting are inside. The payment gateway is outside, because Pulse keeps that relationship and PBMS integrates with it rather than rebuilding it. The environment of a technological system can also contain other technological systems, and the boundary need not be a physical object at all.

### Inputs and outputs

A system receives **inputs**, transforms them through the interaction of its elements, and delivers **outputs** within some span of time. Transforming inputs into outputs is the system's function. Inputs and outputs are found at the boundary: if it crosses the line, it is an input or an output. If it stays inside, it is an interaction among elements. If the thing itself sits outside and only trades flows with the system, it belongs to the environment.

Take the metro example and apply it to a Pulse class booking. Inputs: a member's request, the class schedule, the payment status from the gateway, and electrical power for the servers. Outputs: a confirmation, a waitlist offer, a utilization report. Notice that power is an input too. Beginners list only the visible data flows and forget that every running system consumes energy.

### Open and closed systems

An **open system** interacts with its environment; a **closed system** does not. In practice every system we analyze is open, and a perfectly closed one would be useless: a booking system that took in no requests and sent out no confirmations would have no function. Treat "closed" as an idealization that helps you see what an open system depends on. A terminology note: in thermodynamics, "closed" often means a system can exchange energy but not matter, and "isolated" means it exchanges neither. In this course we follow Krupczak and use closed for no exchange at all.

## Technological systems and the block diagram

A **technological system** is a set of interacting elements arranged to serve one or more declared purposes. The scale is flexible. A component, a device, an assembly, a factory or a structure can each be treated as a technological system, digital or not. A cell phone, a bicycle, a magnetic resonance imaging (MRI) scanner and a car assembly line are all examples. This flexibility is the point: the same method works whether you analyze a spin bike or PBMS.

The method is the **block diagram model**. Draw a rectangle for the system and label it with its function as a verb and a noun: "reserve class seat," "record check-in," "track equipment condition." Draw arrows in from the left for inputs and out to the right for outputs. Inside, show the elements and their interactions. Figure 1 does this for the booking system.

{{svg: w01b-block-diagram.svg | Block diagram of the PBMS booking system showing inputs on the left, outputs on the right, four elements inside a boundary with a feedback loop, and the environment outside | Block diagram of the booking system. Information and energy flow in, are transformed by four interacting elements, and flow out. The waitlist feeds back into the capacity check.}}

### Three kinds of flow

Krupczak sorts everything that crosses the boundary into three classes.

| Flow | What it is | Pulse Fitness example | Conserved? |
|---|---|---|---|
| Matter | Material in solid, liquid or gas form, with properties such as mass, color and shape | Lubricant and replacement parts for a spin bike; fresh towels | Yes |
| Energy | The ability to do work: force, power, electrical, kinetic and potential forms | Electricity for the servers; the rider's pedaling force | Yes |
| Information | Signals and data: patterns that carry meaning and support decisions or control | A booking request; the cadence readout on a bike console | No |

The last column deserves a sentence. In an ordinary engineering account, matter and energy are conserved: what enters either leaves or accumulates inside, and nothing is created from nothing. Information behaves differently. Copying a booking record to a report does not use up the original, and a record can be lost or invented. Information also does a second job that matter and energy do not: it **controls** the system. The resistance setting a rider chooses on a bike is a small piece of information that changes how a large amount of energy is handled.

Software systems like PBMS mostly handle information, but they are never information alone. They consume energy in the servers and in every tablet at the front desk, and they sit in rooms full of matter. When you analyze only the information flows you may miss the things that make a system fail, such as power or network equipment.

### Build one yourself

The widget below lets you do what an analyst does at a whiteboard. Sort twelve items about a Pulse system into inputs, elements, interactions, outputs and environment, tag the flows, and then flip the boundary between open and closed. Try the "software plus front desk and members" scope for the booking system and watch which flows turn into internal interactions.

{{widget: system-builder | Build the block diagram of a Pulse Fitness system: place each item, tag each flow as matter, energy or information, toggle the boundary open or closed, and move the boundary outward to see inputs and outputs change}}

The lesson of the scope switch is that **the boundary is a modeling choice**. Draw it around the software alone and the member is in the environment, and the booking request is an input. Draw it around software, front desk and members and the same request is an interaction inside the system. Neither drawing is wrong. Each answers a different question, and a good analyst can say which question the current drawing is for.

## System characteristics

Krupczak lists several characteristics of technological systems. They explain why a system built from sensible parts can still behave in ways nobody planned.

- **Emergence.** What a system does comes from the interaction of its elements rather than from any single element. This also makes unanticipated behavior possible. Suppose, as an illustration, that the reminder email, the late-cancellation rule and the waitlist promotion each work as specified, yet together they teach members to cancel at the last minute because a waitlisted friend will take the spot. No component is faulty; the behavior emerged from the combination.
- **Hierarchy.** Systems are made of subsystems, and a system can be a component of a larger one. PBMS contains five subsystems, the booking subsystem contains a capacity check and a waitlist, and PBMS itself is one part of the larger Pulse Fitness operation (Figure 2). Where you stop zooming is set by your question.
- **Dynamics.** A system transforms inputs into outputs over time. A snapshot of the schedule at 9 a.m. tells you little about how seats fill and free up through the day.
- **Feedback and homeostasis.** Many systems send part of their output back to influence their own behavior. A **balancing** loop pushes toward a target: when a booked member cancels, the freed seat triggers a waitlist promotion that moves the class back toward full. A **reinforcing** loop amplifies: a class that fills quickly looks popular, so more members try to book it. Technological systems often use feedback in automatic control.
- **Nonlinearity.** The change in output is not proportional to the change in input. Response time at a check-in console may barely change as the Monday evening rush grows, then climb sharply as load nears the limit of the hardware or network.
- **Component autonomy.** Components have complex internal structure, several modes of operation and dependencies on other systems. The payment gateway has its own release schedule, and instructors have their own habits, regardless of what PBMS assumes.
- **Failure.** Systems fail because of their internal interactions and because of forces in the environment. The ClassSpot small-business tier sunsetting in eight months is a failure scheduled by the environment.

{{svg: w01b-system-hierarchy.svg | Nested boundaries showing Pulse Fitness operations containing PBMS, PBMS containing five subsystems, and the booking subsystem expanded into capacity check, waitlist queue and notifications | Systems nest. Each box is a system at its own level and a component at the level above.}}

## Systems thinking

**Systems thinking** is a way of seeing and understanding a phenomenon by treating it as a system. Arnold and Wade (2015) give a definition of systems thinking and organize it around a small set of core ideas. As we summarize them, they are: elements, interconnections, function or purpose, environment or context, inputs and outputs, and boundary. You have now met every one. Used together, they become six questions an analyst can ask of any situation.

1. What are the elements?
2. How are they connected, and what moves along each connection?
3. What is the system for? Whose purpose is that?
4. What is the environment, and what in it changes?
5. What are the inputs and outputs at the boundary?
6. Where is the boundary, and who decided?

Here is the contrast that makes the habit worth having. Pulse's front desk fields an estimated 150 or more booking complaints a month. **Component thinking** asks "which screen is confusing?" and polishes the screens. **Systems thinking** asks what interconnections are missing. ClassSpot has no real waitlist or cross-studio visibility, FitBill and ClassSpot do not talk, and the same member is typed into two tools. The complaints are an emergent result of how the tools are (not) connected, so polishing one screen would not remove them.

Systems thinking helps at every stage of the course: it sets the project scope (boundary), anchors requirements (function, inputs and outputs), shapes models (elements and interconnections) and informs risk and installation (environment).

## Three views of an information system

An **information system** (IS) is not the same as information technology (IT). IT is the hardware and software. An information system is the larger thing in which that technology does work. Boell and Cecez-Kecmanovic (2015) ask what an information system is, and the three views below follow their paper.

| View | What an information system is | Emphasis |
|---|---|---|
| Technological | The computing equipment and programs, the manual procedures, the models used to analyze, plan, control and decide, and the database | Information technology embedded in organizations |
| Social | A social system that has information technology embedded in it; a robust system with significant technology cannot be designed without treating it as a social system | People, roles, norms, meaning |
| Socio-technical | A system that emerges when the technical and social sides interact; it is theorized and studied from both perspectives at once | The interaction itself |

{{svg: w01b-three-views.svg | Two overlapping regions labeled technological view and social view, with the overlap labeled socio-technical view, filled with Pulse Fitness examples | The three views of an information system, applied to PBMS.}}

Each view asks different questions about the same booking system, and so produces different requirements.

- **Technological:** What data does a waitlist need? What is the response time of check-in? What happens when the network drops?
- **Social:** Will instructors trust a system that moves their regulars around? Do front-desk associates, many of them part-time students with high turnover, have the time to learn it?
- **Socio-technical:** The Elite tier gives priority on the waitlist. A rule in code becomes a social fact the moment members learn of it, and the front desk will be the one explaining it. Whether it feels fair is a property of the combination, not of the code or the people alone.

An analyst who sees only the technological view builds software that works and is not used. One who sees only the social view writes policy that cannot be enforced. The socio-technical view is the discipline of holding both. It returns in Week 2 (technology and society) and Week 15 (installation, change and social informatics).

## Technology integration

The word **integration** is used in two senses, and a project needs both.

**Integrating separate technologies.** Technologies can be integrated at different layers. Here a layer means a level of the technology's structure: what users see (presentation), the rules and processing (application) and the stored records (data), sitting on a network and hardware beneath. Integration at the data layer means systems share one record of the truth. At the application layer, systems call each other through defined interfaces, for instance an application programming interface (API). At the presentation layer, the user sees one front end. These are separable choices, and the later design weeks, especially layers and coupling in Week 8 and physical architecture in Week 13, develop them.

**Integrating technology with the organization.** A technology that fits together but not with the people who run it is not integrated. This sense covers roles, procedures, training, incentives and habits. It is the socio-technical view applied to delivery.

{{svg: w01b-integration-layers.svg | Left panel shows three disconnected Pulse tools with the front desk retyping member data; right panel shows an integrated PBMS with presentation, application and data layers, an interface to the payment gateway and an organization band below | Integration at layers and integration with the organization.}}

Pulse today shows what lack of integration costs. ClassSpot, FitBill and the equipment binder are islands. The front-desk associate is the only link between booking and billing, retyping the same member into two systems. Humans are an integration layer, an expensive and error-prone one. PBMS integrates the booking, membership and equipment functions on one data layer, while still integrating with the payment gateway through an interface rather than replacing it. And because the instructors are skeptical and the front desk turns over constantly, success also depends on the second sense: training that is quick, roles that are clear and a conversion that does not lose anyone's reservation.

Integration does not mean merging everything into one product. How tightly two systems are bound is a design choice, with trade-offs you will weigh when you reach coupling.

## Pulse Fitness worked example

Task: as the systems analyst for Pulse Fitness, analyze the **check-in at the front desk** at the Riverside studio and decide how to model it. We apply the lecture in order.

**1. Function.** State it before any form: "record check-in." Today the forms are a paper sign-in or a lookup in ClassSpot. PBMS will add a check-in console. The function stays the same across all three.

**2. Boundary, two drawings.** The table shows the same flows under the two boundary choices.

| Flow | Type | Boundary around console software | Boundary around console, associate and member |
|---|---|---|---|
| Member presents ID | Information | Input | Interaction inside |
| Booking record from the booking subsystem | Information | Input | Input |
| Power for the tablet | Energy | Input | Input |
| Check-in status shown to associate | Information | Output | Interaction inside |
| Attendance record sent to reporting | Information | Output | Output |
| Front-desk associate | Person | Environment | Element |

The software-only drawing suits a testing question: what must the console accept and produce? The wider drawing suits a workflow question: how long does the whole check-in take? At about 180 check-ins per weekday per studio, the workflow question matters.

**3. Characteristics.** Feedback: a successful check-in updates the booking state, which the waitlist logic reads. Nonlinearity: at a 6 p.m. peak, delays could rise sharply rather than gradually. Failure from the environment: studio Wi-Fi was not built for a business-critical system, so a dropped connection is an input the design must handle.

**4. Three views.** Technological: response time, offline behavior. Social: associates are often part-time students, so the screen must be learned in minutes. Socio-technical: when the console says "not booked," the associate must decide whether to admit the member, so the exception rule is part of the system.

**5. Integration.** Today the associate re-keys member data between ClassSpot and FitBill. In PBMS, check-in reads one member record at the data layer. Organizationally, associates need training before go-live and a rule for the walk-in case.

## Common mistakes

- **Starting with the form.** Writing "we need an app" before stating the function. Always name the function as a verb and a noun first, then compare forms.
- **Treating the boundary as a fact.** The boundary is a decision. Drawing none, or drawing it silently, leaves stakeholders each assuming a different one. Say where it is and why.
- **Listing only information flows.** Overlooking energy and matter hides infrastructure dependencies such as power, hardware and physical records.
- **Calling closed the ideal.** Real systems are open. Planning as though the environment will hold still ignores forces such as a vendor sunset or a gateway update.
- **Equating integration with buying one product.** Integration happens at layers and in the organization. A single product can still leave teams and procedures disconnected.

## Check yourself

{{check
q: At Pulse Fitness, "let a member reserve a seat in a class" is best described as which of these?
a: A form, because it names the app
a: A function, because it says what must be done and not how | correct
a: A boundary, because it separates members from staff
why: A function says what a technology does or must do. Forms (an app, a phone line, a paper sheet) are ways to achieve it.
}}

{{check
q: A studio manager enters the class schedule that the booking system uses. With the boundary drawn around the booking software alone, what is the schedule?
a: An element inside the system
a: Part of the environment
a: An input crossing the boundary | correct
a: An output
why: The schedule comes from outside the software and crosses the boundary, so it is an input. The manager who supplies it is part of the environment.
}}

{{check
q: Which statement about flows is accurate?
a: Information is conserved the same way matter and energy are
a: Software systems have no energy inputs
a: Copying a booking record to a report does not use up the original | correct
a: Closed systems exchange inputs but not outputs
why: Matter and energy are conserved in an ordinary engineering account, but information can be copied without being used up. Software still needs power, and a closed system exchanges neither inputs nor outputs.
}}

{{check
q: Waitlist promotion moves a class back toward full after each cancellation. Which characteristic is this?
a: A balancing feedback loop | correct
a: A reinforcing feedback loop
a: Component autonomy
a: Nonlinearity
why: The loop pushes the class toward a target, which is full, so it is a balancing loop. A reinforcing loop would amplify change away from a target.
}}

{{check
q: Instructors distrust the new schedule view and the front desk invents workarounds. Which view of an information system explains this best?
a: The technological view alone
a: The socio-technical view | correct
a: None of them, because this is only a training problem
why: The behavior emerges where the software and the people interact, which is what the socio-technical view studies. The technological view alone cannot predict workarounds.
}}

## In-class activity

**Team size:** 2 students. **Time:** 30 minutes. Choose one Pulse Fitness system from this list: the front-desk check-in console, the equipment tracking that will replace the paper binder, or the instructor schedule view.

**Steps:**

1. (5 min) Write the system's function as a verb-noun phrase and name two forms that could serve it.
2. (8 min) Sketch the block diagram: draw the boundary, list at least four elements and their interactions, and place at least three inputs and three outputs, tagging each as matter, energy or information.
3. (5 min) List three things in the environment. Then say what would happen to your system if the boundary were closed.
4. (7 min) Write one sentence each for the technological, social and socio-technical views of your system, and name one value it creates.
5. (5 min) Choose one system characteristic (for example feedback or failure) and predict how it will show up. Then name one other Pulse tool your system must exchange data with, and at which layer.

**Deliverable:** one page or whiteboard photo with the block diagram, the three view sentences and the characteristic prediction, handed in with both names.

**Rubric:**

| Criterion | What full credit looks like | Points |
|---|---|---|
| Accuracy | Boundary is explicit, flows are correctly placed and tagged, inputs and outputs cross the boundary, and the views are distinguished correctly | 10 |
| Pulse Fitness fit | Uses real Pulse facts (studios, tools, staff, members) and a believable prediction | 8 |
| Clarity | Verb-noun function, readable diagram, concise sentences | 7 |

The activity counts toward the 2% in-class participation component, not the quizzes.

## Summary

Technology has a form and a function; analysts start with the function. A system is interacting elements organized into a whole, set apart from its environment by a boundary that someone chose, and defined by the inputs and outputs that cross it. A technological system is drawn as a block diagram, and what flows is matter, energy or information. Systems nest, send feedback, behave nonlinearly, have autonomous parts, show emergent behavior and fail for internal and environmental reasons. Systems thinking turns this into six questions. An information system is more than technology: it can be seen as technological, social and, most usefully, socio-technical. Technology integration means connecting technologies at their layers and connecting them to the organization.

## What's next

Lecture 2A, "Technology and society, diffusion, TOE and the hype cycle," zooms out from one system to the world around it. We ask how technologies spread through society and organizations, how the technology-organization-environment (TOE) framework predicts whether an organization adopts one, and how the Gartner Hype Cycle describes the swings in expectations around a new technology, including its Trough of Disillusionment. The environment of the system you have just learned to bound is where those forces live.

## Sources & further reading

- Krupczak, J. (2024). *Understanding Technological Systems*. Springer. Source of the form and function distinction, the block diagram model, the matter, energy and information flows, and the system characteristics.
- Arnold and Wade (2015), "A definition of systems thinking", with the subtitle "A systems approach", *Procedia Computer Science*, volume 44, pages 669 to 678. A definition of systems thinking and its core concepts.
- Boell and Cecez-Kecmanovic (2015), "What is an information system?", presented at the Hawaii International Conference on System Sciences (48th edition), pages 4959 to 4968, IEEE. Basis for the technological, social and socio-technical views.
- Dennis, A., Wixom, B. H., & Tegarden, D. (DWT). *Systems Analysis and Design: An Object-Oriented Approach with UML*, Chapter 1. Background on the analyst's role and the systems development life cycle.
