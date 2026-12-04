# Week 01 · Lecture B script: Fundamentals: technology, systems and information systems

STATUS: deck-based
WORDS: 8082
RUNTIME: 59:44

## SEGMENT 1 [cold-open]: A booking that worked and a member who waited
### Scene 1  ·  00:00 to 01:12  ·  72 sec  ·  ~175 words
VISUAL: [slide] Title card "Fundamentals: technology, systems and information systems", then a front-desk illustration at the Riverside studio with a phone showing "Confirmed" next to a screen showing "Not found".
MOTION: Title builds in on "Pulse Fitness"; the phone and the desk screen slide in side by side on "front desk"; a question mark appears between them on "three tools".
AVATAR: Picture-in-picture bottom-right, warm and direct, a slight smile at the opening line.
CAPTION NOTES: Spell "Pulse Fitness" and "Riverside" exactly. Say "Riverside studio" the first time.
NARRATION: Imagine a Tuesday morning at the Riverside studio. A member is standing at the front desk holding her phone. She booked the six a.m. cycling class last night, and the app said confirmed. The desk screen says she is not on the list, because her booking lives in one tool and her membership status lives in another. The associate, a part-time student, retypes her details by hand, apologizes, and finds her a bike. Notice that nobody made a mistake. Every tool did exactly what it was built to do. Yet a member waited, an associate did double work, and corporate will never see the problem in a report. Pulse Fitness has four studios, about nine thousand members, and three tools that do not talk to each other. Before you can fix a situation like this, you need a way to describe it. Where does the system begin and end? What flows across that line? Who counts as part of it? Today you get that vocabulary, and you will use it in every diagram this semester.
TRANSITION: Dissolve.

## SEGMENT 2 [objectives]: What you will be able to do
### Scene 2  ·  01:12 to 02:16  ·  63 sec  ·  ~153 words
VISUAL: [slide] Five objectives appear one at a time as short verb phrases beside small icons.
MOTION: Each objective builds in as it is named, starting on "form from function".
AVATAR: Full-screen presenter, steady and encouraging.
CAPTION NOTES: Spell "socio-technical" with a hyphen. Expand PBMS on first use if shown.
NARRATION: By the end of this lecture you will be able to do five things. First, tell the form of a technology from its function, and write a function as a short verb and noun phrase before anyone proposes a solution. Second, draw a block diagram of a system, with its boundary, its parts, and the things that flow in and out, and say whether each flow is matter, energy or information. Third, explain how real systems surprise us, using ideas like emergence, feedback and failure. Fourth, describe an information system through three lenses, the technological, the social and the socio-technical, and say what each lens would add to a Pulse Fitness requirement. And fifth, explain what technology integration really means, which turns out to be two different jobs, not one. We will take them in that order, with a short pause to try things yourself in the middle and again near the end.
TRANSITION: Cut.

## SEGMENT 3 [content]: Technology: form and function
### Scene 3  ·  02:16 to 03:26  ·  70 sec  ·  ~169 words
VISUAL: [slide] A bent steel paper clip. Two labels slide in: "Form: what it is made of and shaped like" and "Function: what it does".
MOTION: The clip outline draws on "bent piece of steel wire"; the form label appears on "form"; the function label appears on "pinching".
AVATAR: Picture-in-picture bottom-right, holding up an imaginary paper clip, curious expression.
CAPTION NOTES: Spell "Krupczak" exactly. Cite as Krupczak, 2024, on screen.
NARRATION: Start with something you can hold. A paper clip is a bent piece of steel wire. That description is its form. Form means the material, the shape, and the physical characteristics of an object. Now ask what the clip does. It holds sheets of paper together by pinching them. That is its function. Function means what an object does, or can do, when it interacts with other things, here the paper and your hand. This pair of ideas comes from Krupczak, in the twenty twenty-four book on technological systems, which describes the technologist as the person who connects form with function. Why start here? Because the two are easy to blur, and analysts who blur them make expensive mistakes. When a stakeholder says we need an app, that is a statement about form. When she says we need members to reserve a seat and the studio to know who is coming, that is a statement about function. Keep those two separate and the rest of the course gets easier.
TRANSITION: Dissolve.

### Scene 4  ·  03:26 to 04:36  ·  70 sec  ·  ~169 words
VISUAL: [side-by-side] Left panel: one function, "record who attended a class", with four forms listed: clipboard, spreadsheet, kiosk, check-in console. Right panel: one form, a fork, with three functions: lift food, hold a door ajar, pin down a paper.
MOTION: Left forms build one by one on "clipboard"; right functions build one by one on "fork"; a double-headed arrow appears between the panels on "many to many".
AVATAR: Voice-only over visuals, conversational.
CAPTION NOTES: None beyond standard spelling.
NARRATION: The relationship between form and function is many to many. Take one function, record who attended a class. A front-desk associate could do it with a clipboard, with a spreadsheet, with a tablet kiosk, or with a full check-in console. Four very different forms, and one function. Now flip it. Take one form, a fork. It lifts food, but it can also prop a door open or pin down a curling sheet of paper. One form, several functions. This matters because it frees you. If you fix a function, you can compare many forms fairly. If you fix a form too early, you only discover afterward that it handles the function badly, or handles a function nobody asked for. There is an old design saying, form follows function. Read it as an instruction about order. Decide what must be done first, then choose the form that does it. For an analyst, the function is the thing you can negotiate with stakeholders, and the form is something you design later.
TRANSITION: Push.

### Scene 5  ·  04:36 to 05:43  ·  67 sec  ·  ~162 words
VISUAL: [whiteboard] A running Pulse Fitness whiteboard begins. Heading "Function first". A sentence is written: "A member reserves a seat; the studio knows who is coming." Below it, forms are listed with a strike-through on "decide now".
MOTION: The function sentence writes on "reserve a seat"; forms appear in a column on "phone line"; the words "decide later" stamp across the column on "not yet".
AVATAR: Picture-in-picture bottom-right, nodding as the sentence is written.
CAPTION NOTES: Spell "ClassSpot" as one word with two capitals. Say "verb-noun" as verb hyphen noun.
NARRATION: Here is how that plays out at Pulse Fitness. A studio manager says, we need a booking app. Notice she has named a form. Underneath it is a function, which we can write on the whiteboard as a verb and a noun. Reserve a seat. Then add what the studio needs, know who is coming. Now ask which forms could do it. An app, a mobile web page, a phone line, a paper sheet at the door, and today, ClassSpot, a consumer scheduling tool. All of them are still on the table. Only after you learn what the function demands, such as speed, class capacity, and visibility across four studios, do you narrow down. That is exactly what the next few weeks turn into formal practice. Requirements in Week four and use cases in Week five are, at heart, careful statements of function. So make a habit now. Whenever someone hands you a solution, ask what function it is meant to serve.
TRANSITION: Dissolve.

### Scene 6  ·  05:43 to 06:48  ·  66 sec  ·  ~159 words
VISUAL: [slide] Two columns: "Value for members" and "Value that may be reduced", with the waitlist as the example. Below, a photo placeholder of a spin bike next to a phone showing the booking app, captioned "Both are technologies".
MOTION: The waitlist card builds on "waitlist"; a tension arrow appears between the columns on "pull in different directions"; the bike and phone images slide in on "spin bike".
AVATAR: Full-screen presenter, thoughtful expression.
CAPTION NOTES: Define "waitlist" no further; it is a queue of members waiting for a spot.
NARRATION: Two more ideas from Krupczak before we move on. First, technology is often described as existing to solve problems, so the function of an object tells you what problem it solves. Second, technology creates value, and sometimes the values pull in different directions. A waitlist gives members a chance at a class that looks full. That is real value. But it also changes how instructors fill their rooms, and how the front desk handles complaints from members who were moved around. Naming whose value a function creates, and whose it might reduce, is part of the analysis. One last point so nobody leaves with the wrong idea. Technology does not mean computers. A hammer, a bicycle and a length of aluminum wire are technologies. So is the spin bike in the Riverside cycling room, and so is the app that books it. This course concentrates on digital technology, but the tools we are about to build work for both.
TRANSITION: Cut.

### Scene 7  ·  06:48 to 08:00  ·  71 sec  ·  ~172 words
VISUAL: [side-by-side] Left: the Harbor equipment binder with the function "record equipment condition". Right: the problem it solves and the problem it leaves, "coordinator can look up a machine" versus "corporate cannot see across studios".
MOTION: The binder slides in on "paper binder"; the solved problem appears on "solves"; the unsolved problem appears on "leaves".
AVATAR: Picture-in-picture bottom-right, curious, leaning in.
CAPTION NOTES: None.
NARRATION: Here is a quick way to use the idea that function describes the problem a technology solves. Take the paper binder that each Pulse studio uses to track equipment condition. Its function is to record what state each machine is in. What problem does that solve? The coordinator can look up a treadmill and see its history. Fine. Now ask what problem it leaves unsolved. Corporate cannot see what is broken across four studios, cannot tell what is under warranty, and members sometimes discover a broken machine before the staff do. So the binder does serve its function, at the scale of one studio and one person's memory, and the function itself needs to grow. Notice what we just did. We did not criticize the binder's form, its paper and its ring clips. We compared the function it delivers with the function the organization needs. That comparison is the first step of nearly every analysis, and it is much easier to do before anyone has fallen in love with a particular solution.
TRANSITION: Dissolve.

### Scene 8  ·  08:00 to 08:20  ·  21 sec  ·  ~50 words
ROLE: recap
VISUAL: [slide] Recap card: "Form: what it is. Function: what it does. Start with function."
MOTION: Three lines build in on "form", "function" and "start".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. Form is what a technology is made of and shaped like. Function is what it does in interaction with its surroundings. Many forms can serve one function, and one form can serve many. Analysts start with function, so every form stays on the table until the function is understood.
TRANSITION: Dissolve.

## SEGMENT 4 [content]: Systems, boundaries, inputs and outputs
### Scene 9  ·  08:20 to 09:26  ·  66 sec  ·  ~159 words
VISUAL: [side-by-side] Left: a stack of yoga mats labeled "A collection". Right: booking record, schedule, capacity rule and confirmation email connected by arrows, labeled "A system".
MOTION: The mats appear on "stacked"; the arrows draw between the four booking parts on "respond"; a label "interaction" pulses on "dynamics".
AVATAR: Picture-in-picture bottom-right, relaxed, a small gesture toward each side.
CAPTION NOTES: None.
NARRATION: Now the second big idea. A system is a set of interacting elements organized into a whole that we choose to treat as one unit. A subway network is a system. Track, stations, trains, signals and timetables work together to move people. A river system is one, and so is the circulatory system in your body. The important word is interacting. Imagine forty yoga mats stacked in a closet. Take one out and nothing else changes. That is a collection, not a system. Now consider a booking record, a class schedule, a capacity rule and a confirmation email. Change the schedule and the capacity rule responds. Change the booking and the email responds. Those elements affect one another, and that is what makes them a system. Krupczak puts it this way. The interactions between elements create the dynamics of the system, and the exchanges between a system and its surroundings are how we recognize it in the first place.
TRANSITION: Dissolve.

### Scene 10  ·  09:26 to 10:35  ·  69 sec  ·  ~166 words
VISUAL: [diagram-build] A blank canvas. A dashed rectangle is drawn around "booking records", "capacity check" and "waitlist". Outside it, "members", "payment gateway" and "studio managers" appear. The rectangle is labeled "boundary".
MOTION: The dashed rectangle draws on "imaginary enclosure"; the outside labels slide in on "environment"; a highlight ring moves from inside to outside on "a decision".
AVATAR: Voice-only over visuals, deliberate pace.
CAPTION NOTES: Spell "boundary" and "environment" exactly; they are Key terms.
NARRATION: To describe any system you have to say where it stops. The boundary is an imagined enclosure that completely contains the system and separates it from everything else, its environment. Sometimes nature supplies a boundary, like the skin of an animal. More often, it is a decision. There is no wall around the Pulse booking system. Somebody has to designate where it ends. Here is a rule of thumb that works well for analysts. Things your project can change belong inside the boundary. Things your project must accept and connect to belong outside. The PBMS scope statement draws this very line. PBMS stands for Pulse Booking and Membership System, the project this whole course follows. Booking, membership, check-in, equipment tracking and reporting are inside. The payment gateway is outside, because Pulse keeps that relationship and PBMS connects to it rather than rebuilding it. Notice that the boundary is not physical here. It is a line on a scope document, and everything that follows depends on it.
TRANSITION: Push.

### Scene 11  ·  10:35 to 11:41  ·  67 sec  ·  ~161 words
VISUAL: [diagram-build] The dashed boundary from before, now with arrows crossing it. Left arrows labeled "booking request", "class schedule", "server power". Right arrows labeled "confirmation", "utilization report". A three-way test appears in a side panel: crosses, stays inside, sits outside.
MOTION: Input arrows slide in from the left on "inputs"; output arrows slide out to the right on "outputs"; the three-way test lines appear on "crosses the line".
AVATAR: Picture-in-picture bottom-right, counting on fingers during the test.
CAPTION NOTES: None.
NARRATION: Once the boundary exists, inputs and outputs are easy to find, because they are found at the boundary. A system receives inputs, transforms them through the interaction of its elements, and delivers outputs over some span of time. That transformation is the system's function. Think of the metro. Riders and electricity go in, and rides and exhaust and noise come out. Now the booking system. Inputs are a member's request, the class schedule, the payment status from the gateway, and, easy to forget, electrical power for the servers. Outputs are a confirmation, a waitlist offer and a utilization report for corporate. Here is a three-way test. If a thing crosses the boundary, it is an input or an output. If it stays inside, it is an element or an interaction between elements. If it sits outside and only trades flows with the system, it belongs to the environment. Keep that test close. We will use it again in a few minutes.
TRANSITION: Dissolve.

### Scene 12  ·  11:41 to 12:39  ·  58 sec  ·  ~140 words
VISUAL: [side-by-side] Left: the boundary drawn with open arrows, labeled "Open: flows cross". Right: the boundary drawn as a solid thick wall with crossed-out arrows, labeled "Closed: nothing crosses".
MOTION: Arrows animate through the left boundary on "open"; the right wall thickens and the arrows are crossed out on "closed"; a small note appears on "idealization".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Say "thermodynamics" slowly: ther-mo-dy-nam-ics.
NARRATION: One more distinction. An open system interacts with its environment. A closed system does not. In practice, every system we analyze is open. Picture a closed booking system, one that received no requests and sent no confirmations. It would have no function, because transforming inputs into outputs is what a system is for. So treat closed as an idealization. It is a thought experiment that shows you what an open system depends on. Remove its inputs in your head and see what stops working. A quick vocabulary warning. In thermodynamics, closed usually means a system can exchange energy but not matter, and isolated means it exchanges neither. In this course we follow Krupczak and use closed for no exchange at all. If you meet the other usage in a physics class, you will know why the words seem to disagree.
TRANSITION: Cut.

### Scene 13  ·  12:39 to 13:49  ·  70 sec  ·  ~169 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard. Six candidates are listed with the question "Can the project change it?" and each is sorted into an Inside column or an Outside column: member booking screen, front-desk console, instructors' habits, payment gateway, studio Wi-Fi, class schedule rules.
MOTION: The candidates write on one at a time starting on "member booking screen"; each slides into a column on "inside" or "outside"; a dotted arrow marks a soft influence on "influence".
AVATAR: Picture-in-picture bottom-right, sorting with hand gestures.
CAPTION NOTES: The Wi-Fi call is an illustrative scope decision, not a case-packet fact.
NARRATION: Let us practice drawing a boundary with the rule of thumb. Ask of each candidate, can the project change it? The member booking screen, yes, so it is inside. The front-desk console, yes, inside. The class schedule rules, yes, inside, since they live in the software. The payment gateway, no. It belongs to another company, and the plan connects to it, so it sits outside. Instructors' habits are interesting. The project cannot change them directly, so they are outside, but the project can influence them through training and design, so they go in the environment with a dotted arrow. And the studio Wi-Fi? That is a judgment call. The packet says it exists but was not built for a business-critical system. As an illustration, we might place it outside and record it as an assumption. Notice that a boundary is a list of decisions, each with a reason. Write the reasons down, because later someone will ask why it was drawn that way, and you will want an answer.
TRANSITION: Push.

### Scene 14  ·  13:49 to 14:10  ·  20 sec  ·  ~49 words
ROLE: recap
VISUAL: [slide] Recap card: "System = interacting elements. Boundary = a decision. Inputs and outputs cross it."
MOTION: Lines build in on "interacting", "decision" and "cross".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. A system is interacting elements treated as one unit, and without interaction you only have a collection. The boundary separates it from its environment, and someone chooses where it goes. Inputs and outputs are what cross that line. Real systems are open, and closed is a useful idealization.
TRANSITION: Dissolve.


## SEGMENT 5 [content]: Technological systems and the block diagram
### Scene 15  ·  14:10 to 15:19  ·  69 sec  ·  ~167 words
VISUAL: [slide] Four examples in a row: cell phone, bicycle, MRI scanner, car assembly line. Under them a banner: "Digital and non-digital, small and large".
MOTION: The four icons build left to right on "cell phone"; the banner slides in on "scale"; a dotted outline appears around the whole row on "technological system".
AVATAR: Picture-in-picture bottom-right, relaxed pace.
CAPTION NOTES: Expand MRI as magnetic resonance imaging on first use.
NARRATION: Now we combine the two ideas. A technological system is a set of interacting elements arranged to serve one or more declared purposes. The scale is flexible, and that is its power. A component can be treated as a technological system. So can a device, an assembly, a factory or a building. A cell phone is one. A bicycle is one. An MRI scanner, which stands for magnetic resonance imaging, is one, and so is a car assembly line. Some are digital and some are not. The environment of a technological system can include other technological systems, which is why your phone sits inside a network and your spin bike sits inside a room with other bikes. And as we saw with the booking system, the boundary does not have to be a physical object at all. This flexibility is the point. One method will let you analyze a spin bike in the Riverside studio and the software that books it, and today you learn that method.
TRANSITION: Dissolve.

### Scene 16  ·  15:19 to 16:30  ·  71 sec  ·  ~172 words
VISUAL: [diagram-build] Builds the figure w01b-block-diagram.svg step by step: the function label first, then the boundary, then the four elements, then input arrows, then output arrows, then the feedback loop.
MOTION: The function label types in on "verb and a noun"; the elements appear on "capacity check"; the inputs slide in from the left on "flows in"; the feedback loop draws on "spot opened".
AVATAR: Voice-only over visuals, deliberate pace so the build can be followed.
CAPTION NOTES: Say "verb and noun" for verb-noun. Name the diagram "block diagram model".
NARRATION: The method is called the block diagram model. Draw a rectangle and label it with the system's function as a verb and a noun. For the booking system, that label is reserve class seat. Draw arrows coming in from the left. These are the inputs, and they flow in. Draw arrows leaving on the right. These are the outputs, and they flow out. Inside the rectangle, show the elements and how they interact. Here we have a capacity check, a store of booking records, a waitlist queue and a notifier. When a request comes in, the capacity check reads the booking records. If seats remain, the notifier sends a confirmation. If the class is full, the member goes to the waitlist. Now look at the arrow looping back. When a seat opens up, that fact returns to the capacity check, which promotes the next member. That is a feedback loop. Everything outside the rectangle is environment. Check your diagram against the three-way test, and you can read any system at a glance.
TRANSITION: Push.

### Scene 17  ·  16:30 to 17:34  ·  65 sec  ·  ~156 words
VISUAL: [side-by-side] Three columns with a spin bike at the center of each: Matter, Energy, Information. Each column lists inputs and outputs for the bike.
MOTION: The Matter column builds on "lubricant"; the Energy column builds on "pedaling force"; the Information column builds on "resistance setting".
AVATAR: Picture-in-picture bottom-right, pointing to each column in turn.
CAPTION NOTES: Spell "lubricant" exactly.
NARRATION: Krupczak sorts everything that crosses a boundary into three kinds of flow. Use the spin bike to remember them. Matter is material in solid, liquid or gas form, with properties like mass, color and shape. For the bike, lubricant and replacement parts enter at service time, and worn parts leave. Energy is the ability to do work, whether force, power, electrical, kinetic or potential. The rider's pedaling force flows in, electrical power runs the console, and the resistance you feel at the pedals flows back out, along with some waste heat. Information is signals and data, patterns that carry meaning and support decisions. The resistance setting the rider chooses flows in, and the cadence and power readout flows out. Notice how a single object handles all three at once. That is typical. When you analyze a system, ask about each kind of flow in turn, because the one you forget is often the one that fails.
TRANSITION: Dissolve.

### Scene 18  ·  17:34 to 18:44  ·  70 sec  ·  ~168 words
VISUAL: [chart] A simple balance chart. Two bars for matter and energy labeled "in equals out plus stored". A third bar labeled "information" with a copy icon showing one record becoming two.
MOTION: The balanced bars appear on "conserved"; the copy icon duplicates the record on "copying"; a small control knob icon appears on "controls".
AVATAR: Full-screen presenter, thoughtful.
CAPTION NOTES: Say "conserved" slowly. This is an ordinary engineering account, not a physics derivation.
NARRATION: There is a subtle difference between these three that the examples so far only hint at. In an ordinary engineering account, matter and energy are conserved. What goes in either comes out, or builds up inside, and nothing is created from nothing. Information behaves differently. When the booking system copies a record into a utilization report, the original is not used up. Information can be copied, lost, or invented. It also does a second job that matter and energy do not do. It controls. The resistance setting on the bike is a tiny piece of information, and it governs how a large amount of energy is handled. Technological systems process information, produce it, and use it to steer their own behavior. One more warning. Software systems like PBMS mostly handle information, but never only information. They draw power in the servers and in every tablet at the front desk, and they sit among physical things. Analysts who list only the data flows miss the dependencies that actually break.
TRANSITION: Cut.

### Scene 19  ·  18:44 to 19:52  ·  68 sec  ·  ~165 words
VISUAL: [screen-recording] The system-builder widget. The cursor selects "PBMS booking system", places the booking request as an input tagged information, places the capacity logic as an element, and then toggles the boundary to closed.
MOTION: The widget list fills on "place each item"; the scope menu switches on "software plus front desk and members"; the boundary border thickens on "closed".
AVATAR: Voice-only over visuals, guiding the viewer like a lab assistant.
CAPTION NOTES: Name the widget on screen: system-builder.
NARRATION: Now try it yourself. The lecture page has an interactive element called the system builder. Choose the booking system. You will see twelve items. For each one, choose a role. Is it an input, an element inside, an interaction, an output, or part of the environment? For inputs and outputs, also tag the flow as matter, energy or information. The diagram fills in as you go. Press check, and each row tells you why it is right or wrong. Then do two experiments. First, flip the boundary to closed and read what happens. The inputs are blocked, the outputs are blocked, and the system has no function. Second, change the scope to software plus front desk and members. Watch the member's request stop being an input and become an interaction inside the system. Nothing about the real world changed. Only the boundary moved, and with it the meaning of every flow that crossed the old line. That is why the boundary is a modeling choice.
TRANSITION: Dissolve.

### Scene 20  ·  19:52 to 20:59  ·  67 sec  ·  ~162 words
VISUAL: [side-by-side] A ladder of function labels from weak to strong. Weak: "Bookings". Vague: "Manage bookings". Good: "Reserve class seat". Each is tested against the questions "What goes in?" and "What comes out?".
MOTION: The weak label appears with a question mark on "just a noun"; the vague label wobbles on "manage"; the good label locks in with a tick on "reserve class seat".
AVATAR: Voice-only over visuals, conversational.
CAPTION NOTES: Say verb-noun as verb hyphen noun.
NARRATION: A quick word on that function label, because it is where many first diagrams go wrong. The block diagram model asks for a verb and noun phrase for a reason. Compare three labels for the same box. Bookings. That is only a noun. It names a thing, and it tells you nothing about what the box does to its inputs. Manage bookings is closer, but manage is a verb that can mean almost anything. You cannot say what goes in or what comes out. Reserve class seat is a verb with an object. You can immediately ask what goes in, a request and a schedule, and what comes out, a confirmation or a waitlist offer. A good label also lets you test the diagram. If an arrow does not help the function, it probably does not belong, and if the function cannot happen without something, it is missing an arrow. Treat the label as a small contract between you and the reader.
TRANSITION: Dissolve.

### Scene 21  ·  20:59 to 21:19  ·  20 sec  ·  ~49 words
ROLE: recap
VISUAL: [slide] Recap card: "Function label. Boundary. Inputs in, outputs out. Matter, energy, information."
MOTION: Four lines build on "label", "boundary", "flows" and "three kinds".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. A block diagram shows a verb and noun function, a boundary, elements inside, inputs flowing in and outputs flowing out. Flows are matter, energy or information. Matter and energy are conserved, information can be copied and also controls. And moving the boundary changes what counts as an input.
TRANSITION: Dissolve.

## SEGMENT 6 [pause]: Pause and try: equipment tracking as a system
### Scene 22  ·  21:19 to 23:35  ·  135 sec  ·  ~37 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] Question card with a countdown ring and a Harbor studio equipment binder illustration.
MOTION: The question text builds line by line on "Harbor studio"; the countdown ring starts on "pause".
AVATAR: Voice-only over visuals, friendly.
CAPTION NOTES: Spell "Harbor" exactly.
PAUSE: 120
QUESTION: At the Harbor studio, the equipment coordinator keeps condition notes in a paper binder, and corporate wants a company-wide view. Treat equipment tracking as a system. Write its function as a verb and a noun. Name two inputs and two outputs and tag each as matter, energy or information. Name one thing in its environment.
REVEAL: Function: track equipment condition. Inputs: inspection findings from the coordinator (information), a maintenance record when a repair is done (information), power for the tablets (energy). Outputs: a status for each machine (information), a downtime report for corporate (information). Environment: the coordinators, the corporate operations lead, and the machines themselves, whose condition arrives as information. A paper-binder version would also involve matter, the paper itself.
NARRATION: Pause the video and try this. Read the question on screen, sketch a small block diagram on paper, and tag each flow. You have two minutes. When the timer ends, I will walk through one good answer.
TRANSITION: Cut.

### Scene 23  ·  23:35 to 24:37  ·  62 sec  ·  ~151 words
VISUAL: [diagram-build] A small block diagram labeled "track equipment condition". Inputs at left, outputs at right, environment items below. The machines appear outside the boundary with a thin arrow of information coming in.
MOTION: The function label appears on "track equipment condition"; the machines slide outside the boundary on "outside"; the paper binder icon fades in on "paper itself".
AVATAR: Picture-in-picture bottom-right, encouraging.
CAPTION NOTES: None.
NARRATION: Here is one good answer. The function is track equipment condition. Inputs are information, mostly. The coordinator's inspection findings flow in, and so does a maintenance record whenever a repair is done. Power for the tablets is the energy input that people forget. Outputs are also information. A status for each machine, and a downtime report for corporate. In the environment sit the coordinators, the corporate operations lead, and an interesting one, the machines themselves. Many people draw the treadmill inside the boundary. But the tracking system does not contain the treadmill. It only receives information about its condition, so the treadmill is outside, exchanging information with the system. Where did matter go? In the tracking system, nowhere, unless you picture today's paper binder, where the information rides on paper. If your answer differed in details but kept the function, the flows and the boundary consistent, it is a good one.
TRANSITION: Dissolve.

## SEGMENT 7 [content]: System characteristics
### Scene 24  ·  24:37 to 25:43  ·  66 sec  ·  ~160 words
VISUAL: [flow-animation] Three small components, each labeled "works as specified": reminder email, late-cancellation rule, waitlist promotion. Arrows link them. A final bubble appears: "members cancel at the last minute".
MOTION: Each component lights up on "works as specified"; arrows animate between them on "together"; the bubble pops in on "emerged".
AVATAR: Picture-in-picture bottom-right, with a raised eyebrow at the surprise.
CAPTION NOTES: Say "emergence" clearly. This scenario is an illustration, not a Pulse Fitness fact.
NARRATION: Krupczak lists several characteristics of technological systems, and together they explain why a system built from sensible parts can still surprise us. The first is emergence. What a system does arises from the interaction of its elements, and no single element has to be at fault for surprising behavior to appear. Here is an illustration. Suppose a reminder email, a late-cancellation rule and a waitlist promotion each work exactly as specified. Combined, they might teach members something the designers never intended. Cancel at the last minute, because someone on the waitlist will grab the spot anyway, and the reminder only makes it feel official. Every part passed its test. The behavior came from the combination. This is why analysts cannot only verify components. They have to ask what the interactions will do, and then watch for the answer in use. Emergent behavior can be good as well. A team of strangers that becomes a regular class community is emergence too.
TRANSITION: Dissolve.

### Scene 25  ·  25:43 to 26:50  ·  67 sec  ·  ~161 words
VISUAL: [diagram-build] Builds the figure w01b-system-hierarchy.svg from the outside in: Pulse operations, then PBMS, then the five subsystems, then the booking subsystem zoomed.
MOTION: The outer boundary draws on "Pulse Fitness operations"; five subsystem boxes appear on "five subsystems"; the zoom lines open on "zoom in".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Five subsystems: membership, booking, check-in, equipment, reporting.
NARRATION: The second characteristic is hierarchy. Systems are made of subsystems, and a system can be a component of a bigger system. Look at the picture. Pulse Fitness operations is a system, made of people, studios and software. Inside it is PBMS. PBMS, as scoped in the case packet, has five subsystems, membership, booking, check-in, equipment and reporting. Open up booking, and you find a capacity check, a waitlist queue and notifications. Each of those could be opened again. So at every level, a thing is a system when you look inside it, and a component when you look up at what contains it. How far should you zoom? There is no universal answer. The depth you need is set by the question you are asking. A budget conversation with the owner needs the top level. A conversation with the developer building the waitlist needs the zoomed one. Skilled analysts move between levels without losing track of which one they are on.
TRANSITION: Push.

### Scene 26  ·  26:50 to 27:58  ·  67 sec  ·  ~163 words
VISUAL: [flow-animation] A loop around the waitlist: "booked member cancels" to "seat opens" to "waitlist promotes next member" to "class returns to full". A second, red loop beside it: "class fills quickly" to "looks popular" to "more members try to book".
MOTION: The balancing loop animates on "cancels"; a target line labeled "full" appears on "toward a target"; the second loop animates on "reinforcing".
AVATAR: Picture-in-picture bottom-right, tracing the loop with a finger.
CAPTION NOTES: Spell "homeostasis" if shown. Dynamics means change over time.
NARRATION: Systems are also dynamic. They transform inputs into outputs over time, so a snapshot of the schedule at nine in the morning tells you little about how seats fill and free up through the day. Many systems also contain feedback, a path that carries part of the output back to influence what happens next. Krupczak's term for systems that hold themselves steady this way is homeostatic. There are two flavors. A balancing loop pushes toward a target. A member cancels, a seat opens, the waitlist promotes the next person, and the class moves back toward full. Think of a thermostat. A reinforcing loop amplifies instead. A class that fills quickly looks popular, which draws more members to try to book it, which fills it faster still. Balancing loops keep things stable. Reinforcing loops cause growth, and sometimes runaway behavior. When you see a loop in a diagram, ask which kind it is, because the answer predicts how the system will behave when pushed.
TRANSITION: Dissolve.

### Scene 27  ·  27:58 to 29:02  ·  65 sec  ·  ~157 words
VISUAL: [chart] A line chart with the horizontal axis "load at the check-in console" and the vertical axis "response time", flat at first, then bending sharply upward. Beside it, a card titled "Payment gateway release schedule" and one titled "Instructor habits".
MOTION: The line draws flat on "barely change"; the curve bends on "climb sharply"; the two autonomy cards slide in on "own schedule".
AVATAR: Voice-only over visuals.
CAPTION NOTES: The chart is illustrative, with no real numbers.
NARRATION: Two more characteristics. Nonlinearity means a change in output is not proportional to a change in input. Picture the check-in console on a Monday evening. As more members arrive, response time may barely change for a while, and then climb sharply as the load nears what the hardware or the network can handle. Anyone who sized the system by simple proportions would be caught out. The chart here is only an illustration, so do not read numbers off it. Component autonomy is next. Components have complex internal structure, more than one mode of operation, and dependencies on other systems, and they behave by their own logic. The payment gateway has its own release schedule, whatever PBMS assumes. Instructors have habits built over years on the consumer booking app. When you list the elements of a system, note which ones you control and which ones merely cooperate. The second group is where integration surprises tend to come from.
TRANSITION: Cut.

### Scene 28  ·  29:02 to 30:06  ·  64 sec  ·  ~154 words
VISUAL: [timeline] An eight-month bar from kickoff to the ClassSpot sunset, with a red marker at the end labeled "environment forces failure". Under it, a small chip: "studio Wi-Fi not built for business-critical use".
MOTION: The bar draws left to right on "eight months"; the red marker drops in on "sunsets"; the Wi-Fi chip appears on "network".
AVATAR: Picture-in-picture bottom-right, serious expression.
CAPTION NOTES: ClassSpot sunsets its small-business tier in eight months, per the case packet.
NARRATION: The last characteristic is failure. Systems fail because of their internal interactions, and also because of forces in the environment. The clearest Pulse example is a scheduled one. ClassSpot is discontinuing its small-business tier in eight months, and after that date Pulse has no booking system unless it migrates. Nothing is broken inside ClassSpot. The environment changed under it. A quieter example sits in the case packet too. The Wi-Fi at the studios exists, but it was not built for a business-critical system. A design that quietly assumes a perfect network is leaning on an environment that will not cooperate. These seven characteristics are not trivia. They are prediction tools. Emergence tells you to watch combinations. Hierarchy tells you which level you are on. Feedback tells you what steadies or runs away. Nonlinearity and autonomy tell you where to test hardest. And failure tells you to study the environment as carefully as the system.
TRANSITION: Dissolve.

### Scene 29  ·  30:06 to 30:25  ·  19 sec  ·  ~45 words
ROLE: recap
VISUAL: [slide] Recap card with seven short chips: emergence, hierarchy, dynamics, feedback, nonlinearity, autonomy, failure.
MOTION: Chips build in on "emergence", "feedback" and "failure".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. Behavior emerges from interaction. Systems nest in hierarchies. They change over time and use feedback, balancing or reinforcing. Outputs can respond nonlinearly, components have minds of their own, and systems fail from inside and from their environment. Use these as prompts to predict behavior.
TRANSITION: Dissolve.


## SEGMENT 8 [content]: Systems thinking
### Scene 30  ·  30:25 to 31:32  ·  67 sec  ·  ~162 words
VISUAL: [slide] Title "Systems thinking" with six words arranged in a ring: elements, interconnections, function or purpose, environment or context, inputs and outputs, boundary. Citation line: Arnold and Wade, 2015.
MOTION: The ring builds one word at a time on "elements"; the citation appears on "twenty fifteen"; a center label "whole before parts" fades in on "whole".
AVATAR: Picture-in-picture bottom-right, warm and direct.
CAPTION NOTES: Spell "Arnold and Wade" exactly. The ring follows the way this course summarizes their article.
NARRATION: You have been doing systems thinking for the last twenty minutes, so let me name it. Systems thinking is a way of seeing and understanding the world, and the phenomena in it, as systems. Arnold and Wade, in a twenty fifteen paper, put forward a definition of systems thinking and built it around a small set of core concepts. As this course summarizes them, they are elements, interconnections, function or purpose, environment or context, inputs and outputs, and boundary. Read that list again and you will find every word came from this lecture. That is not a coincidence. These are the pieces you must be able to name before you can say you understand a system. If you are curious about the full framework, the paper is in the reading list, and I would encourage you to read it. For now, what matters is the stance. Look at the whole, and how the parts connect, before you reach into any single part.
TRANSITION: Dissolve.

### Scene 31  ·  31:32 to 32:35  ·  63 sec  ·  ~152 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard. Six question lines are written, each with a short Pulse answer: elements, connections, purpose, environment, inputs and outputs, boundary.
MOTION: Each question writes on in turn starting on "what are the elements"; the Pulse answers appear beside them on "ClassSpot"; the boundary line is circled on "who decided".
AVATAR: Voice-only over visuals, steady pace.
CAPTION NOTES: Spell "FitBill" with two capitals.
NARRATION: Turn those six concepts into six questions you can ask about any situation. One, what are the elements? At Pulse today, ClassSpot, FitBill, a paper binder, and the people who use them. Two, how are they connected, and what moves along each connection? Mostly, nothing automatic. A person moves member details between booking and billing. Three, what is the system for, and whose purpose is that? The owner wants members retained and a hard deadline met. Members want a seat. Four, what is the environment, and what is changing in it? ClassSpot is leaving small business, and a fifth studio is planned. Five, what are the inputs and outputs at the boundary? Requests, payments, schedules in, and confirmations and reports out. Six, where is the boundary, and who decided it? That last question is the one beginners skip. Writing down who decided, and why, often reveals an assumption nobody has said aloud.
TRANSITION: Push.

### Scene 32  ·  32:35 to 33:37  ·  62 sec  ·  ~151 words
VISUAL: [side-by-side] Left, "Component thinking": a single booking screen circled with a polishing cloth. Right, "Systems thinking": the three tools, the front desk and members, with missing arrows drawn dashed between them.
MOTION: The screen is polished on "which screen is confusing"; the dashed missing arrows draw on "missing interconnections"; a callout "emergent result" appears on "one hundred fifty".
AVATAR: Picture-in-picture bottom-right, shaking head slightly at the left panel, then nodding at the right.
CAPTION NOTES: The complaint count is an estimate from the case packet: more than one hundred fifty a month.
NARRATION: Here is why this habit pays for itself. The front desk at Pulse fields an estimated one hundred fifty or more booking complaints every month. Component thinking asks, which screen is confusing? It sends a designer off to polish the booking screen. That might help a little. Systems thinking asks a different question. What interconnections are missing? ClassSpot has no real waitlist and no view across studios. It does not exchange data with FitBill, so one member gets typed into two tools. Double bookings and overfilled classes are not bugs in any one screen. They are emergent results of how the pieces are, and are not, connected. Polishing a screen cannot create a waitlist or a shared member record. So the two ways of looking lead to different projects and different budgets. Neither is lazy or foolish. Component thinking is useful once you know the whole. The mistake is starting there.
TRANSITION: Dissolve.

### Scene 33  ·  33:37 to 34:42  ·  65 sec  ·  ~156 words
VISUAL: [timeline] A horizontal line of project phases with the six systems thinking concepts attached to where they pay off: boundary to scope, function and inputs and outputs to requirements, elements and interconnections to models, environment to risk and installation.
MOTION: Phase labels appear on "scope"; concept tags attach on "requirements"; the environment tag lands at the end on "installation".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Phases here are informal; the systems development life cycle is covered in Week three.
NARRATION: Where does this show up in the weeks ahead? Everywhere. At the start of a project, the boundary decides scope, and scope decides budget and risk. When you gather requirements, function and purpose tell you what the system must do, and inputs and outputs tell you what it must accept and produce. When you build models, in the weeks about use cases, classes and behavior, you are drawing elements and interconnections. When you plan installation, the environment tells you what will push back, including people who have to change how they work. Systems thinking is not a diagram, and it is not a method you apply once. It is a habit of asking where the whole is, how the parts connect, and what lies outside. If you remember one practice from today, make it the sixth question. Whenever you see a boundary, ask who drew it, and what they were trying to include or leave out.
TRANSITION: Cut.

### Scene 34  ·  34:42 to 34:57  ·  15 sec  ·  ~36 words
ROLE: recap
VISUAL: [slide] Recap card: "Elements. Interconnections. Purpose. Environment. Inputs and outputs. Boundary."
MOTION: The six words build in on "elements", "environment" and "boundary".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. Systems thinking looks at the whole through six ideas, elements, interconnections, purpose, environment, inputs and outputs, and boundary. It finds causes in connections, not only in components, and it shapes scope, requirements, models and installation.
TRANSITION: Dissolve.

## SEGMENT 9 [content]: Three views of an information system
### Scene 35  ·  34:57 to 35:58  ·  61 sec  ·  ~148 words
VISUAL: [side-by-side] Left: "Information technology" with servers, apps and a database. Right: "Information system" as a larger frame that contains the technology plus people, procedures and decisions.
MOTION: The server icons appear on "hardware and software"; the larger frame draws around them on "larger thing"; a bracket labeled "three views" appears on "Boell".
AVATAR: Picture-in-picture bottom-right, straightforward tone.
CAPTION NOTES: Spell "Boell and Cecez-Kecmanovic" exactly. Expand IT as information technology and IS as information system.
NARRATION: Now to the phrase in the course title that deserves a careful look, information system. First, an information system is not the same thing as information technology. Information technology is the hardware and software. An information system is the larger thing in which that technology does its work. Boell and Cecez-Kecmanovic, in a twenty fifteen conference paper, ask directly, what is an information system? The three views in this lecture follow that paper. The first is the technological view. It describes an information system in terms of computer hardware and software, manual procedures, models used to analyze, plan and control, and a database. The focus falls on technology that has been built into organizations. If you ask a developer to draw the system, this is the picture you will get. It is accurate as far as it goes, and it is the view most software courses live in.
TRANSITION: Dissolve.

### Scene 36  ·  35:58 to 36:58  ·  60 sec  ·  ~144 words
VISUAL: [slide] A silhouette scene of the Riverside front desk with a speech bubble from an instructor: "My regulars always have a spot." Social view definition on the right.
MOTION: The front desk scene fades in on "social system"; the speech bubble appears on "regulars"; a key phrase "cannot be designed without it" highlights on "robust".
AVATAR: Voice-only over visuals.
CAPTION NOTES: Spell "socio-technical" with a hyphen when it appears next.
NARRATION: The second is the social view. Here an information system is a social system that happens to have information technology embedded in it. The argument is that you cannot design a robust, effective information system with a significant amount of technology in an organization unless you treat it as a social system. Think about what that means at Pulse. About thirty-five instructors teach for the studios, mostly part time or on contract, and several built personal followings on ClassSpot. They worry that a new system will disrupt their regulars. None of that appears in a database schema, and all of it will decide whether the system succeeds. Front-desk associates are mostly part-time students with high turnover, so the habits, trust and training of that group are part of the system too. In the social view, the questions are about people, roles, norms and meaning.
TRANSITION: Push.

### Scene 37  ·  36:58 to 38:04  ·  67 sec  ·  ~161 words
VISUAL: [diagram-build] Builds the figure w01b-three-views.svg: the left region, the right region, then the overlap labeled socio-technical view with its example text.
MOTION: The left region draws on "technological"; the right region draws on "social"; the overlap fills in on "emerges where".
AVATAR: Picture-in-picture bottom-right, bringing two hands together at the overlap.
CAPTION NOTES: Spell "socio-technical" with a hyphen.
NARRATION: The third is the socio-technical view, and it is the one that ties the other two together. It says an information system emerges when the technical side and the social side interact, and that it should be theorized and studied with both perspectives at once. Look at the overlap in the picture. A waitlist rule lives in code, which is the technical circle. Instructors' habits and the front desk's workarounds live in the social circle. The thing you actually experience on a Tuesday morning lives in the middle, where the rule meets the habit. Notice how this connects to the idea of emergence from earlier. The behavior of the information system is not in either circle alone. It emerges from their interaction. That is why this course keeps coming back to the socio-technical view. In Week two we will see how technology and society shape each other, and in Week fifteen we will see how change management makes this view practical.
TRANSITION: Dissolve.

### Scene 38  ·  38:04 to 39:14  ·  70 sec  ·  ~170 words
VISUAL: [side-by-side] Three columns, one per view, each answering the same prompt: "Elite priority on the waitlist". Technological: data and ordering rule. Social: instructors, regulars, status. Socio-technical: members learn the rule, the desk explains it, perceived fairness.
MOTION: The prompt appears on "Elite tier"; the three columns build on "technological question", "social question" and "socio-technical question".
AVATAR: Full-screen presenter, thoughtful.
CAPTION NOTES: The Elite tier includes priority waitlist, per the case packet.
NARRATION: Let me run one feature through all three views. In the Pulse tiers, Elite members get priority on the waitlist. Technological view first. What data does a waitlist need? A position, a tier, a timestamp. In what order do we promote people, and what happens when two people qualify? Those are good questions, and they have crisp answers. Social view. Does a member in the Basic tier accept that someone paying more can be promoted ahead? Will instructors feel their regulars are treated fairly? These have no crisp answers, but they shape behavior. Now socio-technical. The moment the rule exists in code, it becomes a social fact. Members find out, compare notes, and bring their views to the front desk, which has to explain it. Whether it feels fair belongs to the combination, not to the code or to the people alone. An analyst who sees only the first view builds software that works and is not used. One who sees only the second writes policies the system cannot enforce.
TRANSITION: Cut.

### Scene 39  ·  39:14 to 39:32  ·  18 sec  ·  ~43 words
ROLE: recap
VISUAL: [slide] Recap card: "Technological. Social. Socio-technical: where they interact."
MOTION: Three lines build in on "technological", "social" and "interact".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. An information system is more than technology. The technological view looks at hardware, software, procedures and data. The social view looks at people and norms. The socio-technical view looks at what emerges when the two interact, and it needs both lenses together.
TRANSITION: Dissolve.

## SEGMENT 10 [pause]: Pause and try: which view is it?
### Scene 40  ·  39:32 to 41:45  ·  133 sec  ·  ~31 words  ·  includes 120 sec silent pause
VISUAL: [pause-card] Question card with three statements and a countdown ring.
MOTION: The three statements build one at a time on "statement one"; the countdown ring starts on "pause".
AVATAR: Voice-only over visuals, friendly.
CAPTION NOTES: None.
PAUSE: 120
QUESTION: Classify each statement as technological, social or socio-technical, and say why. One: the waitlist table stores a position number for each member. Two: instructors worry the new system will break their regulars' routines. Three: when Elite members are promoted first, the front desk spends its mornings explaining why.
REVEAL: One is technological: it describes a data structure inside the software. Two is social: it describes people's expectations and relationships, with no reference to specific technology. Three is socio-technical: a rule built into the technology produces a social reaction that the staff must handle, so the behavior lives in the interaction.
NARRATION: Pause the video and try this. Read the three statements on screen. Decide which view each one belongs to, and write one sentence of reasoning for each. You have two minutes.
TRANSITION: Cut.

### Scene 41  ·  41:45 to 42:53  ·  67 sec  ·  ~163 words
VISUAL: [side-by-side] The three statements on the left, each connected by a line to one of the three regions of the Venn diagram on the right. A caption: "Add a fact and a statement can change view."
MOTION: The first line draws on "data structure"; the second on "expectations"; the third on "interaction".
AVATAR: Picture-in-picture bottom-right, reasoning aloud.
CAPTION NOTES: None.
NARRATION: Here is how I would sort them. Statement one, the waitlist table stores a position number, is technological. It describes a data structure inside the software, and nobody's feelings appear in it. Statement two, instructors worry the new system will break their regulars' routines, is social. It describes expectations and relationships, and it would be true of any new technology. Statement three, when Elite members are promoted first, the front desk spends its mornings explaining why, is socio-technical. A rule built into the technology produces a social reaction that staff must handle. The behavior lives in the interaction. You may have argued differently on one of them, and that is fine, if your reasoning was explicit. Statements can move between views when you add facts. If statement one added, and members can see their position on their phone, it begins to enter the socio-technical zone. The skill is not memorizing categories. It is asking which side of the system is doing the explaining.
TRANSITION: Dissolve.

## SEGMENT 11 [content]: Technology integration
### Scene 42  ·  42:53 to 43:54  ·  61 sec  ·  ~148 words
VISUAL: [slide] Two cards side by side: "Integrating separate technologies, at different layers" and "Integrating technology with the organization".
MOTION: The first card builds on "separate technologies"; the second on "with the organization"; a joining bracket draws on "both".
AVATAR: Picture-in-picture bottom-right, holding up two fingers.
CAPTION NOTES: None.
NARRATION: Our last big idea is technology integration, and it is the one this project is really about. The word is used in two senses, and a project needs both. In the first sense, integration means making separate technologies work together at different layers. In the second, it means making technology work with the organization that uses it. People often hear integration and think only of the first, wiring one piece of software to another. But a perfectly connected set of systems that nobody in the organization can operate, or trusts, or has time to learn, is not integrated in any sense that matters. Notice how this follows from what we just covered. The first sense is the technological view applied to delivery, and the second is the social view. The socio-technical view says you have to do both and keep them consistent. Let us take the technology first.
TRANSITION: Dissolve.

### Scene 43  ·  43:54 to 44:58  ·  64 sec  ·  ~154 words
VISUAL: [diagram-build] The right panel of w01b-integration-layers.svg is built: presentation layer, application layer, data layer stacked, then the payment gateway attached by an interface.
MOTION: The three layers stack on "presentation"; a shared record glows on "one record of the truth"; the gateway attaches on "interface".
AVATAR: Voice-only over visuals, deliberate pace.
CAPTION NOTES: Expand API as application programming interface on first use.
NARRATION: What does it mean to integrate at different layers? A layer is a level in how a technology is structured. At the top is presentation, what users see and touch. Beneath it is application, the rules and processing. Beneath that is data, the stored records. Hardware and networks sit under all of them. You can integrate at any of these. At the data layer, systems share one record of the truth, so a member exists once. At the application layer, systems call each other through defined interfaces, for example an application programming interface, or API. At the presentation layer, the user sees one front end and does not know how many systems stand behind it. These are separate choices with different costs. The design weeks go deeper, layers and coupling in Week eight, and physical architecture in Week thirteen. For now, remember the question to ask. Integrated at which layer, and why that one?
TRANSITION: Push.

### Scene 44  ·  44:58 to 46:00  ·  62 sec  ·  ~150 words
VISUAL: [side-by-side] Left panel of w01b-integration-layers.svg: ClassSpot, FitBill and the paper binder as islands with the front desk retyping. Right: PBMS integrated with one member record and the gateway attached by an interface.
MOTION: The retyping band highlights on "front-desk associate"; the islands fade as PBMS builds on "one data layer"; the gateway link appears on "rather than replacing".
AVATAR: Picture-in-picture bottom-right, concerned expression on the left side, relieved on the right.
CAPTION NOTES: ClassSpot, FitBill, PBMS.
NARRATION: Pulse today is a case study in missing integration. ClassSpot handles booking. FitBill handles billing. Equipment condition lives in a paper binder, plus an occasionally updated spreadsheet. None of the three talks to the others. The only link between booking and billing is the front-desk associate, who retypes the same member into two systems. A human is an integration layer here, and an expensive one. It is slow, it makes typing errors, and it quits and has to be retrained. PBMS changes the picture. Booking, membership and equipment functions share one data layer, so a member exists once. Corporate gets reports across studios because the data is in one place. But PBMS does not replace everything. It connects to the existing payment gateway through an interface, rather than rebuilding payment processing. That is integration as a deliberate choice. Some things you merge, some you connect, and some you leave alone.
TRANSITION: Dissolve.

### Scene 45  ·  46:00 to 47:05  ·  66 sec  ·  ~159 words
VISUAL: [slide] The organization band from the integration diagram: "Roles, procedures, training". Three Pulse concerns appear beside it: "instructors' regulars", "front-desk turnover", "no lost reservations at go-live".
MOTION: The band draws under the layers on "organization"; the three concerns slide in on "training"; a caution tag appears on "one product".
AVATAR: Full-screen presenter, steady.
CAPTION NOTES: None.
NARRATION: Now the second sense. Integrating technology with the organization covers roles, procedures, training, incentives and habits. At Pulse, three concerns stand out. Instructors are loyal to the brand but skeptical of corporate software, so their regulars have to be protected, or at least the instructors have to believe so. Front-desk staff turn over often, so training has to be fast, and screens have to be learnable in minutes. And the project has a hard constraint that members must not lose existing reservations at go-live, so conversion must be phased or run in parallel. None of these are technical problems, yet all of them can sink the project. One warning about words. Integration does not mean merging everything into one product, and buying one product does not guarantee it. How tightly two systems are bound is a design choice, with trade-offs you will weigh when you reach coupling. Integration is a property of how things fit together, never a purchase.
TRANSITION: Cut.

### Scene 46  ·  47:05 to 48:15  ·  70 sec  ·  ~168 words
VISUAL: [flow-animation] A member's journey through three layers: she opens one app that shows both her booking and her membership status (presentation), the app asks the booking logic and the gateway interface for payment status (application), and every step reads and writes the same member record (data).
MOTION: The app screen builds on "one app"; the interface call animates on "payment status"; the shared record pulses on "same member record".
AVATAR: Picture-in-picture bottom-right, following the member's path with a finger.
CAPTION NOTES: This is an illustration of integration at three layers, not a PBMS design commitment.
NARRATION: Let me make the layers concrete by following one member through a well-integrated version of Pulse. She opens a single app. That is presentation integration. She sees her booking for tomorrow and her membership tier in the same place, without knowing how many systems are behind the screen. When she taps to book, the booking logic asks the payment gateway, through its interface, whether her membership is in good standing. That is application integration. A request goes out, an answer comes back, and neither side needs to know how the other works inside. Underneath, every step reads and writes the same member record. That is data integration. Now imagine only one layer were integrated. With only the front end combined, the data is still in two places and will drift apart. With only the data shared, staff still switch between screens. With only the interfaces, you may have moving messages and no common meaning. Integration choices are not all or nothing, and each layer solves a different problem.
TRANSITION: Dissolve.

### Scene 47  ·  48:15 to 48:31  ·  16 sec  ·  ~38 words
ROLE: recap
VISUAL: [slide] Recap card: "Integrate technologies at layers. Integrate technology with the organization. Do both."
MOTION: Lines build in on "layers", "organization" and "both".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: Recap. Integration has two senses. Technologies are integrated at layers, such as data, application and presentation. Technology is integrated with the organization through roles, procedures and training. A project needs both, and neither means buying a single product.
TRANSITION: Dissolve.


## SEGMENT 12 [example]: Pulse Fitness worked example: check-in at the front desk
### Scene 48  ·  48:31 to 49:31  ·  60 sec  ·  ~146 words
VISUAL: [whiteboard] The running Pulse Fitness whiteboard. A new heading: "Task: check-in at the Riverside front desk". Under it, the function written as "record check-in" and three forms listed: paper sign-in, a ClassSpot lookup, a PBMS console.
MOTION: The task heading writes on "front desk"; the function line appears on "record check-in"; the three forms stack on "paper sign-in".
AVATAR: Picture-in-picture bottom-right, rolling up sleeves, ready to work.
CAPTION NOTES: Spell "PBMS" and expand on first use in this segment: Pulse Booking and Membership System.
NARRATION: Time to put everything together on one task. You are the systems analyst for Pulse Fitness, and you have been asked to describe the check-in at the Riverside front desk, so the team can decide how PBMS should handle it. This is a busy place. The case packet gives us about one hundred eighty check-ins per weekday per studio, and about two hundred fifty on weekends. Step one is function first. Before we draw anything, we write the function as a verb and a noun, record check-in. Today three forms serve it. A paper sign-in sheet, a lookup in ClassSpot, and, in the plan, a check-in console that belongs to PBMS, the Pulse Booking and Membership System. The function does not change as the form changes, and that is going to keep our analysis steady. Everything else we decide will be tested against this one phrase.
TRANSITION: Dissolve.

### Scene 49  ·  49:31 to 50:36  ·  65 sec  ·  ~157 words
VISUAL: [diagram-build] A block diagram labeled "record check-in" with a tight boundary around the console software. Inputs at left: member presents ID, booking record, tablet power. Outputs at right: check-in status to the associate, attendance record to reporting. The associate and the member sit outside.
MOTION: The tight boundary draws on "console software"; the inputs slide in on "member presents ID"; the associate and member appear outside on "environment".
AVATAR: Voice-only over visuals, deliberate pace.
CAPTION NOTES: None.
NARRATION: Step two is the boundary, and we will draw it twice. First, a tight boundary around the console software alone. What crosses it? The member presents an ID, which is information flowing in. The booking record arrives from the booking subsystem, also information. The tablet needs power, and that is energy, so it goes on the diagram too. Going out, the console shows a check-in status to the associate, and it sends an attendance record to reporting. Both are information. Where are the associate and the member? Outside, in the environment, because they only exchange flows with the software. This drawing is useful for a particular question. What must the console accept, and what must it produce? It is the drawing a tester wants, and it is the drawing you would use to specify the interface to the booking subsystem. But it says nothing about how long a check-in takes, because the people are not in it.
TRANSITION: Push.

### Scene 50  ·  50:36 to 51:42  ·  66 sec  ·  ~159 words
VISUAL: [side-by-side] Left: the tight drawing. Right: a wider boundary around console, associate and member. Flows are recolored: the ID and the status become arrows inside the wider boundary.
MOTION: The wider boundary expands on "wider"; the ID arrow turns into an interior arrow on "interaction"; a timer icon appears on "how long".
AVATAR: Picture-in-picture bottom-right, sweeping a hand outward as the boundary grows.
CAPTION NOTES: None.
NARRATION: Now draw it wider. Put the console, the associate and the member inside one boundary. Watch what happens to the flows. The member presenting an ID was an input. It is now an interaction between two elements inside the system. The check-in status shown to the associate, which was an output, becomes an interaction as well. The associate, who was in the environment, is now an element. What still crosses the boundary? The booking record, the tablet's power, and the attendance record going out to reporting. Same real-world event, different classification of the flows. And this wider drawing answers a different question. How long does the whole check-in take, from the member stepping up to the associate saying you are all set? With about one hundred eighty check-ins on a weekday, the workflow question matters as much as the interface one. Neither drawing is wrong. Say which question you are answering, and keep the two from being mixed up.
TRANSITION: Dissolve.

### Scene 51  ·  51:42 to 52:46  ·  64 sec  ·  ~155 words
VISUAL: [flow-animation] Three small animations in a row. One: a check-in arrow updates the booking state from Confirmed to CheckedIn, and a feedback arrow reaches the waitlist logic. Two: a response-time curve bending at the evening peak. Three: a Wi-Fi icon flickering with the console showing a fallback message.
MOTION: The state label changes on "Confirmed to CheckedIn"; the curve bends on "evening peak"; the Wi-Fi icon flickers on "drops".
AVATAR: Voice-only over visuals.
CAPTION NOTES: The booking state names Confirmed and CheckedIn come from the booking state machine used in Lab three.
NARRATION: Step three, apply the characteristics. Feedback first. A successful check-in moves a booking from confirmed to checked in. Other parts of the system read that state. If a member never checks in, the booking ends as a no-show, and the case packet tells us the no-show rate is about twelve percent, so this loop feeds directly into the waitlist and the reports. Nonlinearity next. At a busy hour, we should not assume that response time grows in proportion to load, and we should test at peak, not average. Then failure from the environment. The case packet notes that the studio Wi-Fi was not built for a business-critical system. A console that assumes a perfect connection is leaning on an environment that will not cooperate, so the design needs a defined behavior when the connection drops. Three characteristics gave us three concrete things to ask for, and we have not yet written a line of design.
TRANSITION: Dissolve.

### Scene 52  ·  52:46 to 53:50  ·  64 sec  ·  ~155 words
VISUAL: [side-by-side] Three stacked cards on the right of the screen, one per view, each filled with a check-in concern. Technological: response time, offline behavior. Social: associates are part-time students, learn in minutes. Socio-technical: the "not booked" exception rule.
MOTION: The technological card appears on "response time"; the social card on "part-time students"; the socio-technical card on "not booked".
AVATAR: Picture-in-picture bottom-right, thoughtful.
CAPTION NOTES: Spell "socio-technical" with a hyphen.
NARRATION: Step four, the three views. Technological. What response time does check-in need, and what should the console do offline? Social. Associates are often part-time college students with high turnover, so the screen has to be learned in minutes, not days. Instructors also watch who checks in, because attendance is how they see their regulars. Socio-technical. Here is the interesting one. What happens when a member steps up and the console says not booked? The software can display that message, but it cannot decide what to do. The associate must decide whether to admit the member as a walk-in, ask them to wait, or turn them away. That decision depends on a rule, on the associate's authority, on how busy the room is, and on the member's reaction. The exception rule is part of the information system. If you leave it out, the associates will invent their own, and every studio will invent a different one.
TRANSITION: Push.

### Scene 53  ·  53:50 to 54:52  ·  62 sec  ·  ~150 words
VISUAL: [slide] A one-page "system sketch" template appears and fills: function, boundary statement, flow table, three characteristics risks, three views, integration notes. Below, a checklist of next steps.
MOTION: The template builds on "system sketch"; the integration notes highlight on "re-keys"; the checklist ticks on "training".
AVATAR: Full-screen presenter, closing the example with a nod.
CAPTION NOTES: None.
NARRATION: Step five, integration. Today the associate re-keys member data between ClassSpot and FitBill. In PBMS, the check-in console reads one member record at the data layer and the booking state through the application layer, so nothing is retyped. But integration has a second half. Associates need training before go-live, a clear rule for the walk-in case, and a reservation conversion that never loses a booking. Now see what you have produced. A function, a boundary statement with the reason for it, a flow table, three behavior risks, three views, and two kinds of integration notes. That is a one-page system sketch, and it is the kind of document a project lead can hand to stakeholders before any technical design begins. In the coming weeks, each piece of it turns into something sharper. The function becomes use cases. The elements become classes. The state of a booking becomes a state machine.
TRANSITION: Dissolve.

## SEGMENT 13 [mistakes]: Five mistakes to avoid
### Scene 54  ·  54:52 to 55:50  ·  58 sec  ·  ~140 words
VISUAL: [slide] Two mistake cards with a red tag each: "Starting with the form" and "Treating the boundary as a fact", with the repaired version in green beside each.
MOTION: The first card builds on "we need an app"; the repair swaps in on "verb and a noun"; the second card builds on "silently".
AVATAR: Picture-in-picture bottom-right, a mild warning expression.
CAPTION NOTES: None.
NARRATION: Five mistakes show up again and again, so let me name them. The first is starting with the form. Someone says we need an app, and the team spends a month on screens before anyone can say what function the app serves. The repair is simple. Write the function as a verb and a noun before you compare any forms. The second is treating the boundary as a fact of nature. When nobody says where the boundary is, every stakeholder assumes a different one. The studio manager thinks the front desk is part of the system. The developer thinks it is not. Then the requirements disagree and nobody knows why. The repair is to say where the boundary is, say why, and draw it. And when someone proposes moving it, treat that as a scope change, because it is one.
TRANSITION: Dissolve.

### Scene 55  ·  55:50 to 56:48  ·  58 sec  ·  ~140 words
VISUAL: [side-by-side] Left: a flow list with only information entries and a missing-power warning. Right: an open system compared to a "closed" system that is labeled "we assume nothing outside changes".
MOTION: The warning appears on "only information"; the power input is added on "energy and matter"; the closed system fades on "will not hold still".
AVATAR: Voice-only over visuals.
CAPTION NOTES: None.
NARRATION: The third mistake is listing only information flows. It feels natural, because we work with software, but it hides the power, the tablets, the networks and the physical records the system depends on. Many real outages are an energy or matter problem wearing a software disguise. The repair is to run through all three kinds of flow every time, and to ask what happens if each one stops. The fourth mistake is treating a closed system as the goal. Real systems are open, and they live in an environment that changes. A plan that assumes the gateway will never update, or that a vendor will keep a tier alive forever, is a plan that treats the system as closed. The repair is to list what is in the environment and decide how each item might change, or leave, or break.
TRANSITION: Push.

### Scene 56  ·  56:48 to 57:43  ·  55 sec  ·  ~132 words
VISUAL: [slide] A purchase receipt icon with a red cross beside the word "integration", and the two-sense definition repeated underneath. Then a checklist of the six systems thinking questions.
MOTION: The receipt appears on "single product"; the two senses return on "two jobs"; the checklist builds on "six questions".
AVATAR: Picture-in-picture bottom-right, summarizing.
CAPTION NOTES: None.
NARRATION: The fifth mistake is believing that integration means buying one product. A packaged system can still leave three teams working from three procedures, and a custom build can still leave data in three places. Integration is the two jobs we saw, connecting technologies at their layers and connecting technology with the organization, and neither is purchased. The repair is to ask both questions of every option. Integrated at which layers? Integrated with which roles, procedures and training? If you want a single habit that protects you from all five mistakes, use the six systems thinking questions as a checklist at the start of any analysis. Elements, connections, purpose, environment, inputs and outputs, and boundary. Fifteen minutes with those questions, honestly answered, will save you weeks later, and they cost nothing but attention.
TRANSITION: Dissolve.

## SEGMENT 14 [summary]: Summary and what comes next
### Scene 57  ·  57:43 to 58:49  ·  67 sec  ·  ~161 words
VISUAL: [slide] Summary board with seven short lines in the order of the lecture: form and function; systems and boundary; block diagram and three flows; characteristics; systems thinking; three views; integration.
MOTION: Lines build in one by one on "form and function"; the block diagram thumbnail appears on "three flows"; a final line highlights on "integration".
AVATAR: Full-screen presenter, calm and conclusive.
CAPTION NOTES: None.
NARRATION: Let us pull it together. A technology has a form and a function, and analysts start with the function. A system is interacting elements treated as one unit. The boundary separates it from its environment, someone chooses where it goes, and inputs and outputs are what cross it. A block diagram shows the function, the boundary, the elements and the flows, and every flow is matter, energy or information. Real systems show emergence, nest in hierarchies, use feedback, respond nonlinearly, contain autonomous parts and fail for reasons inside and outside. Systems thinking turns that into six questions. An information system can be seen as technological, social and socio-technical, and the last is where behavior emerges. And technology integration means connecting technologies at their layers and connecting them with the organization. Keep your block diagram handy, because you will reuse it. The discussion prompt this week asks you to pick a system you use daily, and name its boundary, inputs and outputs.
TRANSITION: Dissolve.

### Scene 58  ·  58:49 to 59:44  ·  55 sec  ·  ~133 words
VISUAL: [slide] Preview card: "Next: Lecture 2A. Technology and society, diffusion, TOE and the hype cycle." A small outline of the technology-organization-environment triangle and a hype cycle curve with the Trough of Disillusionment labeled.
MOTION: The preview title builds on "Lecture two A"; the triangle draws on "technology, organization and environment"; the curve draws on "Trough of Disillusionment".
AVATAR: Picture-in-picture bottom-right, looking ahead, a slight smile.
CAPTION NOTES: Expand TOE as technology-organization-environment. Spell "Trough of Disillusionment" with Trough.
NARRATION: Next time, in lecture two A, we zoom out from a single system to the world around it. The environment, which we have been drawing as a few labels outside a boundary, turns out to be full of forces. We will look at how technologies spread through society and organizations, a process called diffusion. We will use the technology-organization-environment framework, TOE for short, to ask why one organization adopts a technology and another waits. And we will meet the Gartner Hype Cycle, which describes the swing of expectations around a new technology, including the Trough of Disillusionment. Before then, finish the reading, complete the activity on the lecture page in your team, and take the Week one quiz when it opens. Bring your best system sketch. Thank you, and see you next time.
TRANSITION: Dissolve.

## ON-SCREEN TEXT INVENTORY
- Title card: "Fundamentals: technology, systems and information systems"
- Definitions: Form (what it is) and Function (what it does)
- Rule of thumb: "Things the project can change are inside; things it must accept are outside"
- Three-way test: crosses the boundary, stays inside, sits outside
- Flow classes: Matter, Energy, Information, with spin bike examples
- Seven characteristics: emergence, hierarchy, dynamics, feedback, nonlinearity, component autonomy, failure
- Six systems thinking concepts: elements, interconnections, function or purpose, environment or context, inputs and outputs, boundary
- Three views: technological, social, socio-technical
- Citations: Krupczak (2024); Arnold and Wade (2015); Boell and Cecez-Kecmanovic (2015)
- Pause-card questions for the equipment tracking and which-view exercises

## ASSETS NEEDED
- Export diagram w01b-block-diagram.svg from the site and animate it in build order
- Export diagrams w01b-system-hierarchy.svg, w01b-three-views.svg and w01b-integration-layers.svg
- Screen recording of the system-builder widget: choose the booking system, place items, check, toggle the boundary closed, and change the scope to software plus front desk and members
- B-roll ideas: a spin bike console close-up, a paper equipment binder, a front-desk tablet, a wide shot of a cycling studio, all as placeholder or licensed stock
- Whiteboard animation that grows across the lecture: function first, flow table for check-in, system sketch template
- Chart illustration of the nonlinear response-time curve with no numeric axis values

## CHAPTER LIST
- 00:00 Cold open: A booking that worked and a member who waited
- 01:12 What you will be able to do
- 02:16 Technology: form and function
- 08:20 Systems, boundaries, inputs and outputs
- 14:10 Technological systems and the block diagram
- 21:19 Pause and try: equipment tracking as a system
- 24:37 System characteristics
- 30:25 Systems thinking
- 34:57 Three views of an information system
- 39:32 Pause and try: which view is it?
- 42:53 Technology integration
- 48:31 Pulse Fitness worked example: check-in at the front desk
- 54:52 Five mistakes to avoid
- 57:43 Summary and what comes next

